// Same normalized fields and exact liquidity rules as OpenClear v1.
const RATE = 10_000_000_000_000n // 10 funding decimals plus division by 8
const PRICE = 1_000_000n
const dollars = cents => Number(cents) / 100

function check(ok, reason) {
  if (!ok) throw new Error(reason)
}

function fields(value, keys) {
  check(value && Object.getPrototypeOf(value) === Object.prototype &&
    Object.keys(value).length === keys.length && keys.every(k => Object.hasOwn(value, k)),
  'Missing or unexpected fields')
}

// Reject excess precision instead of rounding binary floats into the contract.
function units(value, scale, min, max, label) {
  const n = Math.round(value * Number(scale))
  check(typeof value === 'number' && value >= min && value <= max &&
    Number.isSafeInteger(n) && n / Number(scale) === value, 'Invalid ' + label)
  return BigInt(n)
}

function validateFeed(input, feed) {
  fields(feed, ['asset', 'source', 'simulated', 'asOf', 'markPrice', 'oraclePrice',
    'volume24h', 'openInterestUsd', 'hyperliquidHourly', 'binanceHourly', 'binanceIntervalHours'])
  check(feed.asset === input.asset && (input.source === 'live'
    ? ['live', 'fallback'].includes(feed.source) : feed.source === 'snapshot') &&
    feed.simulated === (feed.source !== 'live'), 'Mismatched market data')
  check(typeof feed.asOf === 'string' && Number.isFinite(Date.parse(feed.asOf)) &&
    new Date(feed.asOf).toISOString() === feed.asOf, 'Invalid market timestamp')
  check([1, 2, 4, 8].includes(feed.binanceIntervalHours), 'Invalid funding interval')
  units(feed.markPrice, PRICE, 1, 10_000_000, 'mark price')
  units(feed.oraclePrice, PRICE, 1, 10_000_000, 'oracle price')
  units(feed.volume24h, 100n, 0, 10_000_000_000_000, 'volume')
  units(feed.openInterestUsd, 100n, 0, 10_000_000_000_000, 'open interest')
  units(feed.hyperliquidHourly, RATE, -0.005, 0.005, 'Hyperliquid funding')
  units(feed.binanceHourly, RATE, -0.1, 0.1, 'Binance funding')
  return feed
}

// Only known public fields ever leave the discovery agent.
function decimal(value) {
  check((typeof value === 'number' && Number.isFinite(value)) ||
    (typeof value === 'string' && /^-?\d{1,14}(\.\d{1,13})?$/.test(value)), 'Invalid market decimal')
  return Number(value)
}

// Hyperliquid's volume and open interest strings can have more significant
// digits than a double. Compare thresholds using conservatively floored cents.
function liquidityTicks(value) {
  check(['string', 'number'].includes(typeof value) && /^\d{1,14}(\.\d{1,13})?$/.test(String(value)),
    'Invalid liquidity data')
  const [whole, fraction = ''] = String(value).split('.')
  return BigInt(whole + fraction.padEnd(13, '0'))
}

export function normalize(input, meta, rates, source, asOf) {
  const [{ universe }, contexts] = meta
  const index = universe.findIndex(a => a.name === input.asset)
  check(index >= 0 && !universe[index].isDelisted && contexts.length === universe.length,
    'Asset unavailable')
  const ctx = contexts[index]
  const [, venues] = rates.find(([asset]) => asset === input.asset)
  const hl = venues.find(([venue]) => venue === 'HlPerp')?.[1]
  const bin = venues.find(([venue]) => venue === 'BinPerp')?.[1]
  check(!hl || hl.fundingIntervalHours === undefined || hl.fundingIntervalHours === 1,
    'Unexpected Hyperliquid interval')
  // Require a reported interval. Never assume every contract funds every 8h.
  const interval = bin?.fundingIntervalHours
  check([1, 2, 4, 8].includes(interval), 'Unavailable Binance interval')
  const markPrice = decimal(ctx.markPx)
  const mark = units(markPrice, PRICE, 1, 10_000_000, 'mark price')
  const oi = liquidityTicks(ctx.openInterest)
  const volume = liquidityTicks(ctx.dayNtlVlm)
  return validateFeed(input, {
    asset: input.asset, source, simulated: source !== 'live', asOf,
    markPrice, oraclePrice: decimal(ctx.oraclePx),
    volume24h: dollars(volume * 100n / RATE),
    openInterestUsd: dollars(oi * mark * 100n / (RATE * PRICE)),
    hyperliquidHourly: decimal(hl?.fundingRate ?? ctx.funding),
    binanceHourly: decimal(bin.fundingRate) / interval,
    binanceIntervalHours: interval
  })
}

