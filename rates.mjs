// Fixed public market reads only. Never build a provider URL or POST body from
// the caller's data. Even the selected market is filtered here in this origin.
import { normalize } from './funding.mjs'
import { validateCard } from './openclear-seal.js'

export const snapshotPin = 'ed1fb262c930a97c0d958f19462289da586511283f7df0f58a2e2e51ee7b0770'
export const fx = Object.freeze(['EUR', 'GBP', 'SGD'])
export const carry = Object.freeze(['BTC', 'ETH', 'SOL'])
export const rails = Object.freeze(['SWIFT', 'Wise-SEPA', 'Card-Processor', 'Stablecoin USDC'])
const sources = [
  'https://api.frankfurter.dev/v1/latest?base=USD&symbols=EUR,GBP,SGD',
  'https://api.frankfurter.app/latest?from=USD&to=EUR,GBP,SGD'
]
const market = 'https://api.hyperliquid.xyz/info'
const options = { cache: 'no-store', credentials: 'omit', redirect: 'error', referrerPolicy: 'no-referrer' }

export async function digest(bytes) {
  const value = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))
  return Array.from(value, v => v.toString(16).padStart(2, '0')).join('')
}

export async function readSnapshot(fetchImpl = fetch) {
  const res = await fetchImpl(new URL('./data/rate-cards.json', import.meta.url),
    { ...options, signal: AbortSignal.timeout(4000) })
  if (!res.ok) throw Error('Reference card unavailable')
  const bytes = await res.arrayBuffer()
  if (await digest(bytes) !== snapshotPin) throw Error('Snapshot SHA-256 mismatch')
  return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes))
}

async function funding(corridor, live, saved, fetchImpl) {
  const input = { asset: corridor, source: live ? 'live' : 'snapshot' }
  if (live) {
    try {
      const [meta, rates] = await Promise.all(['metaAndAssetCtxs', 'predictedFundings'].map(async type => {
        const res = await fetchImpl(market, {
          ...options, method: 'POST', signal: AbortSignal.timeout(4500),
          headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type })
        })
        if (!res.ok) throw Error('Funding unavailable')
        return res.json()
      }))
      return normalize(input, meta, rates, 'live', new Date().toISOString())
    } catch { /* Never combine a partial response with a snapshot. */ }
  }
  return normalize(input, saved.metaAndAssetCtxs, saved.predictedFundings, live ? 'fallback' : 'snapshot', saved.asOf)
}

async function invoice(corridor, live, saved, fetchImpl) {
  if (!live) return saved
  for (const url of sources) {
    try {
      // The legacy .app endpoint may redirect to .dev. Restrict both via CSP
      // and accept a redirect only if it ends at the published v1 endpoint.
      const res = await fetchImpl(url, {
        ...options, redirect: url === sources[1] ? 'follow' : 'error', signal: AbortSignal.timeout(2800)
      })
      if (!res.ok || (res.redirected && !res.url.startsWith('https://api.frankfurter.dev/v1/latest?'))) continue
      const { amount, base, date, rates } = await res.json()
      if (base !== 'USD' || (amount !== undefined && amount !== 1) || typeof date !== 'string' ||
          !/^\d{4}-\d{2}-\d{2}$/.test(date) || new Date(date).toISOString().slice(0,10) !== date ||
          Date.parse(date) > Date.now() || Date.now() - Date.parse(date) > 7 * 86400000) continue
      const card = { ...saved, asOf: date, source: 'live', rate: rates[corridor] }
      validateCard(card, corridor)
      return card
    } catch { /* Try the second source, then fall back to the entire pinned card. */ }
  }
  return { ...saved, source: 'fallback' }
}

export async function readCard({ corridor, live }, { fetchImpl = fetch } = {}) {
  if (![...fx, ...carry].includes(corridor) || typeof live !== 'boolean') throw Error('Unsupported rate request')
  const saved = await readSnapshot(fetchImpl)
  const card = fx.includes(corridor)
    ? await invoice(corridor, live, saved.fx[corridor], fetchImpl)
    : { corridor, feed: await funding(corridor, live, saved.carry, fetchImpl) }
  validateCard(card, corridor)
  return card
}
