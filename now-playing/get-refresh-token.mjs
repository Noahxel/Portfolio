// One-time authorization (again every 6 months, when Spotify's refresh token expires).
// Usage: npm run authorize   (reads SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET from .env)
// Opens Spotify's consent page, catches the answer on 127.0.0.1:8888 and writes
// SPOTIFY_REFRESH_TOKEN into .env, so the token never has to be copied by hand.
import { createServer } from 'node:http'
import { exec } from 'node:child_process'
import { randomBytes } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'

const ENV_FILE = new URL('./.env', import.meta.url)
const { SPOTIFY_CLIENT_ID: id, SPOTIFY_CLIENT_SECRET: secret } = process.env
if (!id || !secret) {
  console.error('Fill in SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET in now-playing/.env first.')
  process.exit(1)
}

// Must match, character for character, the Redirect URI added in the app's settings on the Dashboard.
const REDIRECT = 'http://127.0.0.1:8888/callback'
// Only what the Worker reads.
const SCOPES = 'user-read-currently-playing user-read-recently-played'
const state = randomBytes(12).toString('hex')
const authorize = `https://accounts.spotify.com/authorize?${new URLSearchParams({
  client_id: id,
  response_type: 'code',
  redirect_uri: REDIRECT,
  scope: SCOPES,
  state,
})}`

function saveRefreshToken(value) {
  const lines = readFileSync(ENV_FILE, 'utf8').split('\n').filter((l) => !l.startsWith('SPOTIFY_REFRESH_TOKEN='))
  while (lines.length && lines.at(-1) === '') lines.pop()
  lines.push(`SPOTIFY_REFRESH_TOKEN=${value}`, '')
  writeFileSync(ENV_FILE, lines.join('\n'))
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url, REDIRECT)
  if (url.pathname !== '/callback') return res.writeHead(404).end()
  const done = (status, text) => {
    res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8' }).end(text)
    server.close()
  }

  if (url.searchParams.get('error')) return done(400, `Spotify refused: ${url.searchParams.get('error')}. Run the script again.`)
  if (url.searchParams.get('state') !== state || !url.searchParams.get('code')) return done(400, 'Invalid answer. Run the script again.')

  const tokenRes = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString('base64')}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({ grant_type: 'authorization_code', code: url.searchParams.get('code'), redirect_uri: REDIRECT }),
  })
  const data = await tokenRes.json().catch(() => ({}))
  if (!data.refresh_token) {
    // Never print the secret; only the error code Spotify returned.
    console.error(`Spotify did not return a refresh token (${tokenRes.status} ${data.error ?? ''}).`)
    if (data.error === 'invalid_client') console.error('Check the Client ID and Client secret in now-playing/.env.')
    return done(500, 'No refresh token, see the terminal.')
  }
  saveRefreshToken(data.refresh_token)
  console.log('Done: SPOTIFY_REFRESH_TOKEN written to now-playing/.env. Next: npm run secrets')
  done(200, 'Done, you can close this tab.')
})

server.listen(8888, '127.0.0.1', () => {
  console.log('Opening Spotify… If nothing opens, visit:\n' + authorize)
  exec(`${process.platform === 'darwin' ? 'open' : 'xdg-open'} "${authorize}"`)
})
