// Portable ES module. No dependencies, network access on import or execution of
// receipt text. A seal proves local integrity, not signer identity or a payment.
const currencies = ['EUR', 'GBP', 'SGD']
const assets = ['BTC', 'ETH', 'SOL']
const rails = ['SWIFT', 'Wise-SEPA', 'Card-Processor', 'Stablecoin USDC']
const utf8 = new TextEncoder()
const hex = bytes => Array.from(new Uint8Array(bytes), n => n.toString(16).padStart(2, '0')).join('')
const decode = str => Uint8Array.from(str.match(/../g), byte => parseInt(byte, 16))
const curve = {name: 'ECDSA', namedCurve: 'P-256'}
const algorithm = {name: 'ECDSA', hash: 'SHA-256'}
const requireRule = (ok, rule = 'OC-SCHEMA') => {
  if (!ok) throw Error(rule + ' · FAIL-CLOSED')
}

function exact(record, keys) {
  requireRule(record && typeof record === 'object' && Object.getPrototypeOf(record) === Object.prototype)
  // Unrecognized instructions, metadata and free text have no role in a quote.
  // Reject by shape regardless of language, escaping or particular wording.
  for (const key of Object.keys(record)) {
    requireRule(keys.includes(key), typeof record[key] === 'string' ? 'OC-INJECTION' : 'OC-SCHEMA')
  }
  requireRule(keys.every(key => Object.hasOwn(record, key)))
}

function decimal(value, scale, min, max) {
  const rounded = Math.round(value * scale)
  requireRule(typeof value === 'number' && Number.isSafeInteger(rounded) &&
    value >= min && value <= max && rounded / scale === value, 'OC-BOUNDS')
  return BigInt(rounded)
}

const cents = amount => decimal(amount, 100, 1, 10_000_000)
const bps = value => decimal(value, 1, 0, 10_000)
function timestamp(date) {
  requireRule(typeof date === 'string' && Number.isFinite(Date.parse(date)) &&
    new Date(date).toISOString() === date)
}

function validateFeed(feed, corridor) {
  exact(feed, ['asset','source','simulated','asOf','markPrice','oraclePrice','volume24h',
    'openInterestUsd','hyperliquidHourly','binanceHourly','binanceIntervalHours'])
  requireRule(feed.asset === corridor && ['snapshot','live','fallback'].includes(feed.source) &&
    feed.simulated === (feed.source !== 'live') && [1,2,4,8].includes(feed.binanceIntervalHours))
  timestamp(feed.asOf)
  decimal(feed.markPrice, 1e6, 1, 1e7)
  decimal(feed.oraclePrice, 1e6, 1, 1e7)
  decimal(feed.volume24h, 100, 0, 1e13)
  decimal(feed.openInterestUsd, 100, 0, 1e13)
  decimal(feed.hyperliquidHourly, 1e13, -0.005, 0.005)
  decimal(feed.binanceHourly, 1e13, -0.1, 0.1)
}

export function validateCard(card, corridor) {
  requireRule(card?.corridor === corridor, 'OC-CORRIDOR')
  if (assets.includes(corridor)) {
    exact(card, ['corridor','feed'])
    validateFeed(card.feed, corridor)
  } else {
    requireRule(currencies.includes(corridor), 'OC-CORRIDOR')
    exact(card, ['corridor','asOf','source','rate','rails'])
    requireRule(['snapshot','fallback','live'].includes(card.source))
    requireRule(typeof card.asOf === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(card.asOf))
    timestamp(card.asOf + 'T00:00:00.000Z')
    decimal(card.rate, 1e8, 0.01, 100)
    requireRule(Array.isArray(card.rails) && card.rails.length === rails.length)
    const seen = new Set()
    for (const row of card.rails) {
      exact(row, ['rail','fixedCents','feeBps','hiddenFxBps','hours'])
      requireRule(rails.includes(row.rail) && !seen.has(row.rail), 'OC-RAIL')
      seen.add(row.rail)
      decimal(row.fixedCents, 1, 0, 1e7)
      bps(row.feeBps)
      bps(row.hiddenFxBps)
      decimal(row.hours, 100, 0, 8760)
    }
  }
  return card
}

// Both fee percentages apply to the gross USD principal. Each debit rounds up
// separately to a US cent. Only the remaining balance converts, rounded down.
const up = (value, divisor) => (value + divisor - 1n) / divisor
export function quoteRails(card, amountUsd) {
  validateCard(card, card?.corridor)
  requireRule(currencies.includes(card.corridor), 'OC-CORRIDOR')
  const principal = cents(amountUsd)
  const rate = decimal(card.rate, 1e8, 0.01, 100)
  return card.rails.map(({rail,fixedCents,feeBps,hiddenFxBps,hours}) => {
    const fee = principal * bps(feeBps)
    const fx = principal * bps(hiddenFxBps)
    const variable = up(fee, 10000n)
    const markup = up(fx, 10000n)
    const fees = BigInt(fixedCents) + variable
    const total = fees + markup
    const remaining = principal - total
    requireRule(remaining > 0n && remaining + fees + markup === principal, 'OC-BALANCE')
    const gross = remaining * rate
    const net = gross / 100000000n
    const ceilOK = (n, q) => (q - 1n) * 10000n < n && n <= q * 10000n
    requireRule(ceilOK(fee, variable) && ceilOK(fx, markup) &&
      net * 100000000n <= gross && gross < (net + 1n) * 100000000n, 'OC-ROUNDING')
    requireRule(net > 0n, 'OC-BALANCE')
    return {
      rail, feeCents: Number(fees), hiddenFxBps, markupCents: Number(markup),
      totalCents: Number(total), totalBps: Number(up(total * 10000n, principal)),
      netCents: Number(net), hours
    }
  })
}

// Break equal-cost ties by speed, then by a fixed rail order independent of
// the order of rows supplied by the peer.
export function bestQuote(quotes) {
  return [...quotes].sort((a,b) => a.totalCents - b.totalCents ||
    a.hours - b.hours || rails.indexOf(a.rail) - rails.indexOf(b.rail))[0]
}

export function canonical(value) {
  return JSON.stringify(value, (_, item) => {
    requireRule(item !== undefined && (typeof item !== 'number' || Number.isFinite(item)))
    return item && typeof item === 'object' && !Array.isArray(item)
      ? Object.fromEntries(Object.keys(item).sort().map(key => [key, item[key]]))
      : item
  })
}
const equal = (a,b) => requireRule(canonical(a) === canonical(b), 'OC-RECONCILE')

// Independently reconstruct the v1 quantities at the specified ticks. This
// keeps a copied seal.js self-contained, including carry verification.
function auditCarry(input, feed, result) {
  const budget = cents(input.amount)
  const oracle = decimal(feed.oraclePrice, 1e6, 1, 1e7)
  const quantity = budget * 10n ** 12n / oracle
  const usdCents = quantity * oracle / 10n ** 12n
  requireRule(usdCents > 0n && usdCents <= budget, 'OC-BALANCE')
  const hl = decimal(feed.hyperliquidHourly, 1e13, -0.005, 0.005)
  const bin = decimal(feed.binanceHourly, 1e13, -0.1, 0.1)
  const spread = hl >= bin ? hl - bin : bin - hl
  const charge = x => 4n * up(usdCents * decimal(x, 100, 0, 100), 1000000n)
  const fee = charge(input.feeBps)
  const slip = charge(input.slippageBps)
  const cost = fee + slip
  requireRule(cost <= 2n * budget, 'OC-BALANCE')
  const carryMicros = usdCents * spread / 1000000000n
  const flags = []
  if (Number(usdCents * 1000n) / 100 > feed.volume24h) flags.push('Low liquidity')
  if (Number(usdCents * 100n) / 100 > feed.openInterestUsd) flags.push('High concentration')
  if (!carryMicros) flags.push('No measurable carry')
  const leg = (venue, side) => ({
    venue, side, quantity: Number(quantity) / 1e8, notionalUsd: Number(usdCents) / 100
  })
  equal(result, {
    mode: 'carry',
    risk: {
      hourlySpread: Number(spread) / 1e13,
      spreadAprPct: Number(spread * 876n) / 1e10,
      hourlyCarryUsd: Number(carryMicros) / 1e6,
      feesUsd: Number(fee) / 100, slippageUsd: Number(slip) / 100, roundTripUsd: Number(cost) / 100,
      breakevenHours: carryMicros ? Number(up(cost * 1000000n, carryMicros)) / 100 : null,
      flags,
      legs: [leg('Hyperliquid', hl >= bin ? 'short' : 'long'), leg('Binance', hl >= bin ? 'long' : 'short')],
      ledger: {
        openingCents: Number(2n * budget), remainingCents: Number(2n * budget - cost),
        feeCents: Number(fee), slippageCents: Number(slip)
      }
    }
  })
}

const digestHex = value => typeof value === 'string' && /^[a-f0-9]{64}$/.test(value)
function checkPayload(payload) {
  exact(payload, ['version','issuedAt','mandateId','manifest_sha256','input','card','result'])
  const {version, issuedAt, mandateId, manifest_sha256, input, card, result} = payload
  requireRule(version === 2 && typeof mandateId === 'string' &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(mandateId))
  timestamp(issuedAt)
  requireRule(digestHex(manifest_sha256) || (manifest_sha256 === null && input.live === false), 'OC-PIN')
  validateCard(card, input.corridor)
  const source = card.feed?.source ?? card.source
  requireRule(input.live === (source !== 'snapshot'), 'OC-SOURCE')
  if (card.feed) {
    exact(input, ['corridor','amount','live','feeBps','slippageBps'])
    auditCarry(input, card.feed, result)
  } else {
    exact(input, ['corridor','amount','live'])
    const quotes = quoteRails(card, input.amount)
    equal(result, {mode:'invoice', quotes, selected:bestQuote(quotes)})
  }
}

// Four links commit in order to the normalized public input, peer observation,
// reconciled figures and one local confirmation. There is no external ledger.
export async function sealChain(payload, publicKey) {
  checkPayload(payload)
  const {version,input,manifest_sha256,card,result,mandateId,issuedAt} = payload
  const chain = []
  let previous = '0'.repeat(64)
  for (const [stage, value] of [
    ['IntakeNormalizerAgent', {version, input}],
    ['CrossRailQuoteAgent', {manifest_sha256, card}],
    ['InvariantFirewallAgent', result],
    ['MandateSettlementAgent', {mandateId, issuedAt, publicKey}]
  ]) {
    const bytes = utf8.encode(canonical({stage,previous,value}))
    const sha256 = hex(await crypto.subtle.digest('SHA-256',bytes))
    chain.push({stage,previous,sha256})
    previous = sha256
  }
  return chain
}

export async function verifySeal(receipt) {
  try {
    const copy = structuredClone(receipt)
    exact(copy, ['payload','sha256','chain','publicKey','signature'])
    const {payload,sha256,chain,publicKey,signature} = copy
    requireRule(typeof publicKey === 'string' && /^04[a-f0-9]{128}$/.test(publicKey))
    requireRule(typeof signature === 'string' && /^[a-f0-9]{128}$/.test(signature))
    requireRule(digestHex(sha256) && Array.isArray(chain) && chain.length === 4 &&
      chain.at(-1).sha256 === sha256)
    equal(chain, await sealChain(payload, publicKey))
    const key = await crypto.subtle.importKey('raw', decode(publicKey), curve, false, ['verify'])
    return await crypto.subtle.verify(algorithm, key, decode(signature), decode(sha256))
  } catch {
    return false
  }
}

if (globalThis.customElements && !customElements.get('openclear-seal')) {
  customElements.define('openclear-seal', class extends HTMLElement {
    static observedAttributes = ['src']
    #version = 0
    #label
    constructor() {
      super()
      const shadow = this.attachShadow({mode:'open'})
      const css = `
        :host { display:inline-block; max-width:100% }
        span { display:inline-block; border:1px solid currentColor; border-radius:999px;
          padding:.4em .8em; font:600 12px/1.35 system-ui; background:#eff3f7; color:#35465b }
        [data-state="valid"] { color:#00604c; background:#e0f9ef }
        [data-state="invalid"] { color:#91282e; background:#ffedec }
      `
      if ('adoptedStyleSheets' in shadow && globalThis.CSSStyleSheet?.prototype.replaceSync) {
        const sheet = new CSSStyleSheet()
        sheet.replaceSync(css)
        shadow.adoptedStyleSheets = [sheet]
      }
      this.#label = document.createElement('span')
      this.#label.setAttribute('role','status')
      this.#label.textContent = 'OpenClear · No receipt'
      shadow.append(this.#label)
    }
    attributeChangedCallback(name, before, src) {
      if (before !== src) this.#inspect(src ? async () => {
        const response = await fetch(src, {credentials:'omit', referrerPolicy:'no-referrer', redirect:'error',
          cache:'no-store', signal:AbortSignal.timeout(6000)})
        if (!response.ok) throw Error()
        return response.json()
      } : null)
    }
    set receipt(value) {
      this.#inspect(value == null ? null : () => structuredClone(value))
    }
    async #inspect(load) {
      const current = ++this.#version
      this.#label.dataset.state = 'idle'
      this.#label.textContent = load ? 'OpenClear · Checking…' : 'OpenClear · No receipt'
      if (!load) return
      let valid = false
      try { valid = await verifySeal(await load()) } catch {}
      if (current !== this.#version) return
      this.#label.dataset.state = valid ? 'valid' : 'invalid'
      this.#label.textContent = valid ? '✓ OpenClear · Verified' : '✕ OpenClear · Invalid'
      this.#label.title = 'Self-signed receipt integrity and arithmetic only. No funds moved.'
      this.dispatchEvent(new CustomEvent('verified', {detail:{valid}}))
    }
  })
}
