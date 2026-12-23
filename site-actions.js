import { fx, carry, rails, readCard } from './rates.mjs'
import { quoteRails, verifySeal } from './openclear-seal.js'

const choices = values => ({ type: 'string', enum: values })
const live = { type: 'boolean' }
const amount = { type: 'number', minimum: 100, maximum: 10000000 }

// The schema subset accepted here is deliberately flat. A portable caller can
// pass a receipt as public JSON text, without any open-ended object parameters.
function read(name, description, properties, run) {
  const required = Object.keys(properties)
  return {
    name, description, effect: 'read', availability: 'bridge', callerOrigins: ['*'],
    slyData: { reads: [], writes: [] },
    inputSchema: { type: 'object', properties, additionalProperties: false, required },
    async execute(args) {
      if (!args || typeof args !== 'object' || Array.isArray(args) ||
          Object.keys(args).length !== required.length || !required.every(key => {
            if (!Object.hasOwn(args, key)) return false
            const schema = properties[key], value = args[key]
            if (typeof value !== schema.type || (schema.enum && !schema.enum.includes(value))) return false
            if (schema.type === 'number') return value >= schema.minimum && value <= schema.maximum &&
              Math.round(value * 100) / 100 === value
            if (schema.maxLength) return value.length >= schema.minLength && value.length <= schema.maxLength
            return true
          })) throw Error('Invalid arguments for public read')
      return run(args)
    }
  }
}

export const listCorridors = read('list_corridors', 'List supported USD invoice corridors, fee schedules and perpetual markets.', {},
  () => ({ base: 'USD', invoices: [...fx], perpetuals: [...carry], rails: [...rails] }))

export const getRateCard = read('get_rate_card',
  'Read one public rate card. Live requests use public market data when available. Rail fees and times are illustrative.',
  { corridor: choices([...fx, ...carry]), live }, args => readCard(args))

export const quoteSettlementRail = read('quote_settlement_rail',
  'Estimate a synthetic USD invoice. Fees are in USD cents. Net is in target currency cents. No orders.',
  { corridor: choices(fx), live, rail: choices(rails), amount },
  async ({ corridor, live, rail, amount }) => {
    const card = await readCard({ corridor, live })
    const row = quoteRails(card, amount).find(r => r.rail === rail)
    return { corridor, asOf: card.asOf, source: card.source, rate: card.rate, amount, ...row }
  })

export const verifyClearingSeal = read('verify_clearing_seal',
  'Check a public OpenClear receipt JSON string against the included public key, hash chain and financial rules.',
  { receipt: { type: 'string', minLength: 2, maxLength: 60000 } },
  async ({ receipt }) => {
    try { return { valid: await verifySeal(JSON.parse(receipt)) === true } }
    catch { return { valid: false } }
  })

export function registerActions(actions) {
  for (const action of [listCorridors, getRateCard, quoteSettlementRail, verifyClearingSeal]) actions.register(action)
}
