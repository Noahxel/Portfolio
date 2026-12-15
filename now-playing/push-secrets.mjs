// Sends the three Spotify secrets from .env to the Worker, through stdin, so they are never typed or pasted.
// Usage: npm run secrets
import { spawnSync } from 'node:child_process'

const NAMES = ['SPOTIFY_CLIENT_ID', 'SPOTIFY_CLIENT_SECRET', 'SPOTIFY_REFRESH_TOKEN']
const missing = NAMES.filter((name) => !process.env[name])
if (missing.length) {
  console.error(`Missing in now-playing/.env: ${missing.join(', ')}${missing.includes('SPOTIFY_REFRESH_TOKEN') ? ' (run npm run authorize first)' : ''}`)
  process.exit(1)
}

for (const name of NAMES) {
  const run = spawnSync('npx', ['wrangler', 'secret', 'put', name], { input: process.env[name], stdio: ['pipe', 'inherit', 'inherit'] })
  if (run.status !== 0) process.exit(run.status ?? 1)
}
console.log('Secrets sent. Next: npm run deploy')
