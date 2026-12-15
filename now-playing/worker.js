// Cloudflare Worker: tells the portfolio what Noah is listening to on Spotify.
// Personal-tier app. Only two endpoints of the Personal Web API spec are used:
//   GET /me/player/currently-playing  (scope user-read-currently-playing)
//   GET /me/player/recently-played    (scope user-read-recently-played)
// Secrets stay here (Worker secrets + KV), never in the site's code.
//
// GET / -> 200 { now, recent, fetchedAt }
//       -> 503 { error, retryAfter? }   error: quota | rate_limited | reauthorize | forbidden | config | unavailable

const TOKEN_URL = 'https://accounts.spotify.com/api/token'
const API = 'https://api.spotify.com/v1'
const FRESH_MS = 30_000 // one Spotify read per 30 s at most, whatever the traffic
const MAX_RETRIES = 3
const MAX_INLINE_WAIT_S = 5 // longer Retry-After values are honoured by pausing, not by holding the request

class SpotifyError extends Error {
  constructor(code, { status = null, retryAfter = null, detail = '' } = {}) {
    super(`${code}${detail ? `: ${detail}` : ''}`)
    this.code = code
    this.status = status
    this.retryAfter = retryAfter
  }
}

// State kept between requests of the same isolate.
let token = { value: '', expires: 0 }
let snapshot = { at: 0, body: '' }
let pausedUntil = 0
let pauseCode = ''

const readRetryAfter = (res) => {
  const seconds = Number(res.headers.get('Retry-After') ?? NaN)
  return Number.isFinite(seconds) && seconds >= 0 ? seconds : null
}

// Spotify may hand out a new refresh token when we refresh; the old one then stops working,
// so the latest one is kept in KV. The secret is only the starting value.
async function storedRefreshToken(env) {
  return (await env.TOKENS?.get('refresh_token')) || env.SPOTIFY_REFRESH_TOKEN
}

async function refreshAccessToken(env) {
  const refreshToken = await storedRefreshToken(env)
  let res
  try {
    res = await fetch(TOKEN_URL, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${btoa(`${env.SPOTIFY_CLIENT_ID}:${env.SPOTIFY_CLIENT_SECRET}`)}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: refreshToken }),
    })
  } catch (e) {
    throw new SpotifyError('unavailable', { detail: `token endpoint unreachable (${e.message})` })
  }

  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    // invalid_grant: refresh token expired (6 months), revoked or replaced. Retrying won't help.
    if (body.error === 'invalid_grant') throw new SpotifyError('reauthorize', { status: res.status, detail: body.error_description })
    // invalid_client: wrong Client ID or secret. A configuration problem, not the user's.
    if (body.error === 'invalid_client') throw new SpotifyError('config', { status: res.status, detail: body.error_description })
    // Network trouble, 429 or 5xx: the refresh token may still be valid, try again later.
    throw new SpotifyError(res.status === 429 ? 'rate_limited' : 'unavailable', { status: res.status, retryAfter: readRetryAfter(res) })
  }

  const data = await res.json()
  if (data.refresh_token && data.refresh_token !== refreshToken) await env.TOKENS?.put('refresh_token', data.refresh_token)
  token = { value: data.access_token, expires: Date.now() + data.expires_in * 1000 }
  return token.value
}

async function accessToken(env) {
  if (token.value && Date.now() < token.expires - 60_000) return token.value
  return refreshAccessToken(env)
}

// One Web API call, following Spotify's guidance:
// 401 -> refresh once and retry; 429 QUOTA_EXCEEDED -> stop; 429 otherwise -> wait Retry-After, a few times at most.
async function callApi(path, env) {
  let refreshed = false
  for (let attempt = 0; ; attempt++) {
    const res = await fetch(`${API}${path}`, { headers: { Authorization: `Bearer ${await accessToken(env)}` } })

    if (res.status === 401) {
      if (refreshed) throw new SpotifyError('reauthorize', { status: 401, detail: `${path} still unauthorized after a refresh` })
      token = { value: '', expires: 0 }
      refreshed = true
      continue
    }

    if (res.status === 403) {
      // Personal apps: the owner needs Premium, the user must be on the allowlist, and the scope must have been granted.
      const body = await res.json().catch(() => ({}))
      throw new SpotifyError('forbidden', {
        status: 403,
        detail: `${path}: ${body.error?.message ?? 'forbidden'} (check Spotify Premium on the app owner's account, User Management, and the scopes)`,
      })
    }

    if (res.status === 429) {
      const retryAfter = readRetryAfter(res)
      const body = await res.json().catch(() => ({}))
      if (body.error?.reason === 'QUOTA_EXCEEDED') throw new SpotifyError('quota', { status: 429, retryAfter, detail: path })
      if (attempt >= MAX_RETRIES || (retryAfter ?? 1) > MAX_INLINE_WAIT_S)
        throw new SpotifyError('rate_limited', { status: 429, retryAfter, detail: path })
      await new Promise((resolve) => setTimeout(resolve, (retryAfter ?? 1) * 1000))
      continue
    }

    return res
  }
}

// Only music tracks: podcasts, ads and unknown items are left out. Metadata is passed on unchanged.
function toTrack(item) {
  if (!item || item.type !== 'track') return null
  const images = item.album?.images ?? []
  return {
    id: item.id,
    title: item.name,
    artists: item.artists.map((a) => a.name).join(', '),
    album: item.album?.name ?? '',
    cover: (images[1] ?? images[0])?.url ?? null,
    url: item.external_urls?.spotify ?? `https://open.spotify.com/track/${item.id}`,
  }
}

async function read(env) {
  const nowRes = await callApi('/me/player/currently-playing', env)
  const recentRes = await callApi('/me/player/recently-played?limit=20', env)

  let now = null
  if (nowRes.status === 200) {
    const data = await nowRes.json()
    const track = toTrack(data.item)
    // Position and length let the site run a live progress bar and start listeners at the same point.
    if (track) now = { ...track, playing: Boolean(data.is_playing), progressMs: data.progress_ms ?? 0, durationMs: data.item.duration_ms ?? 0 }
  } else if (nowRes.status !== 204) {
    throw new SpotifyError('unavailable', { status: nowRes.status, detail: '/me/player/currently-playing' })
  }

  if (!recentRes.ok) throw new SpotifyError('unavailable', { status: recentRes.status, detail: '/me/player/recently-played' })
  // The last ten different tracks, most recent first.
  const recent = []
  const seen = new Set(now ? [now.id] : [])
  for (const entry of (await recentRes.json()).items ?? []) {
    const track = toTrack(entry.track)
    if (!track || seen.has(track.id)) continue
    seen.add(track.id)
    recent.push({ ...track, playedAt: entry.played_at })
    if (recent.length === 10) break
  }

  return { now, recent, fetchedAt: new Date().toISOString() }
}

function json(body, status, cors) {
  return new Response(typeof body === 'string' ? body : JSON.stringify(body), {
    status,
    headers: { ...cors, 'Content-Type': 'application/json', 'Cache-Control': status === 200 ? 'public, max-age=30' : 'no-store' },
  })
}

export default {
  async fetch(request, env) {
    const allowed = (env.ALLOWED_ORIGINS ?? '').split(',').map((o) => o.trim()).filter(Boolean)
    const origin = request.headers.get('Origin') ?? ''
    const cors = {
      'Access-Control-Allow-Origin': allowed.includes(origin) ? origin : (allowed[0] ?? '*'),
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      Vary: 'Origin',
    }
    if (request.method === 'OPTIONS') return new Response(null, { headers: { ...cors, 'Access-Control-Max-Age': '86400' } })
    if (request.method !== 'GET') return new Response('Method not allowed', { status: 405, headers: cors })

    // While Spotify asks us to wait (quota or rate limit), don't call it at all.
    if (Date.now() < pausedUntil) {
      return json({ error: pauseCode, retryAfter: Math.ceil((pausedUntil - Date.now()) / 1000) }, 503, cors)
    }
    if (Date.now() - snapshot.at < FRESH_MS) return json(snapshot.body, 200, cors)

    try {
      snapshot = { at: Date.now(), body: JSON.stringify(await read(env)) }
      return json(snapshot.body, 200, cors)
    } catch (e) {
      const err = e instanceof SpotifyError ? e : new SpotifyError('unavailable', { detail: e.message })
      // Visible with `npx wrangler tail`: the reason is for Noah, visitors only get the code.
      console.error(`[now-playing] ${err.message}`)
      if (err.code === 'quota' || err.code === 'rate_limited') {
        pauseCode = err.code
        pausedUntil = Date.now() + (err.retryAfter ?? (err.code === 'quota' ? 3600 : 30)) * 1000
      }
      return json({ error: err.code, retryAfter: err.retryAfter ?? undefined }, 503, cors)
    }
  },
}
