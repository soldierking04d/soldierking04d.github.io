import { getRateCard, registerActions, verifyClearingSeal } from './site-actions.js'
import { fx, digest, snapshotPin } from './rates.mjs'
import { quoteRails } from './openclear-seal.js'
import { initChat, approveMarket } from './chat.mjs'

const $ = id => document.getElementById(id)
const text = (id, value) => { $(id).textContent = value }
const format = (n, decimals = 2) => n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
const money = cents => '$' + format(cents / 100)
const actions = new Map()
registerActions({ register(action) {
  actions.set('website_' + action.name, action)
  for (const [tag, value] of [['dt',action.name],['dd',action.description]]) {
    const item = document.createElement(tag)
    item.textContent = value
    $('catalog').append(item)
  }
} })

async function loadGraph() {
  const [manifestBytes, graphBytes, pins] = await Promise.all(
    ['agent-manifest.json', 'ratebeacon.network.json', 'fingerprint.json'].map(async name => {
      const response = await fetch('./' + name, { redirect: 'error', credentials: 'omit', cache: 'no-store' })
      if (!response.ok) throw Error('Missing network artifact')
      return response.arrayBuffer()
    }))
  const parse = bytes => JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes))
  const manifest = parse(manifestBytes), network = parse(graphBytes), published = parse(pins)
  const hash = await digest(manifestBytes)
  if (hash !== published.manifest_sha256 || await digest(graphBytes) !== manifest.integrity.network_sha256 ||
      manifest.integrity.snapshot_sha256 !== snapshotPin || published.snapshot_sha256 !== snapshotPin ||
      manifest.actions.agentTools.length !== actions.size ||
      !manifest.actions.agentTools.every(name => actions.has('website_' + name))) throw Error('Network integrity mismatch')
  text('pin', 'Manifest SHA-256 · ' + hash)
  return { manifest, network }
}

let selected = 'EUR', card
function issue(reason) {
  $('alert').hidden = !reason
  text('alert', reason)
}
function row(labels, cls) {
  const line = document.createElement('div')
  line.className = 'row ' + cls
  labels.forEach((label, i) => {
    const cell = document.createElement('div')
    if (i >= labels.length - 2) cell.className = 'num'
    if (Array.isArray(label)) {
      const main = document.createElement('strong'), sub = document.createElement('small')
      main.textContent = label[0]
      sub.textContent = label[1]
      cell.append(main, sub)
    } else if (typeof label === 'string') cell.textContent = label
    else {
      cell.className = 'bar'
      cell.append(label)
    }
    line.append(cell)
  })
  $('comparison').append(line)
}
function chart(quote, max) {
  const svg = name => document.createElementNS('http://www.w3.org/2000/svg', name)
  const bar = svg('svg')
  const title = svg('title')
  title.textContent = 'Fee ' + money(quote.feeCents) + ' + FX markup ' + money(quote.markupCents)
  bar.append(title)
  const add = (start, amount) => {
    const rect = svg('rect')
    rect.setAttribute('x', start * 100 / max + '%')
    rect.setAttribute('width', amount * 100 / max + '%')
    rect.setAttribute('height', '100%')
    bar.append(rect)
  }
  add(0,max)
  add(0,quote.feeCents)
  add(quote.feeCents,quote.markupCents)
  return bar
}
function compare() {
  $('comparison').replaceChildren()
  if (!card) return
  const amount = $('amount').valueAsNumber
  if (!$('amount').validity.valid) {
    text('note', 'Enter $100 to $10,000,000 with up to two decimal places.')
    return
  }
  const quotes = quoteRails(card, amount).sort((a,b) => a.totalCents - b.totalCents)
  const max = Math.max(...quotes.map(q => q.totalCents))
  row(['Rail · time', 'Cost split', 'Total cost', 'Net received'], 'titles')
  for (const q of quotes) {
    row([
      [q.rail, q.hours < 1 ? (q.hours * 60) + ' min' : q.hours + ' hours'],
      chart(q, max),
      [money(q.totalCents), q.hiddenFxBps + ' bp FX'],
      [format(q.netCents / 100), selected]
    ], 'invoice')
  }
  text('note', 'Fees, FX markups and timings are illustrative. Live FX only updates the reference rate. No payments are made.')
}
function render() {
  const data = card.feed ?? card
  text('source', { live:'Live reference', snapshot:'Snapshot', fallback:'Fallback' }[data.source])
  text('stamp', (data.simulated === false || data.source === 'live' ? 'Observed' : 'Pinned sample') + ' · ' + data.asOf.slice(0,10))
  if (!card.feed) {
    text('value', String(card.rate))
    text('unit', selected)
    compare()
  } else {
    text('value', '$' + format(data.oraclePrice))
    text('unit', '')
    text('interest', '$' + format(data.openInterestUsd))
    row(['Venue', 'Hourly rate', 'Interval'], 'titles fund')
    row([['Hyperliquid', 'HL perpetual'], [format(data.hyperliquidHourly * 100, 6) + '%', 'per hour'], ['1 hour','funding']], 'fund')
    row([['Binance', 'Binance perpetual'], [format(data.binanceHourly * 100, 6) + '%', 'per hour'], [data.binanceIntervalHours + 'h','funding']], 'fund')
    text('note', 'Both funding rates use the same hourly basis. The original intervals are shown separately. Funding can change before the next interval.')
  }
  if (data.source === 'fallback') issue('Public data unavailable. Showing the complete pinned sample instead.')
}

const buttons = [...document.querySelectorAll('#markets button, #refresh')]
async function load(corridor, live = false) {
  if ($('refresh').disabled) return
  buttons.forEach(button => { button.disabled = true })
  card = null
  selected = corridor
  const invoice = fx.includes(selected)
  for (const button of buttons) if (button.dataset.code) button.setAttribute('aria-pressed', button.dataset.code === selected)
  $('legend').hidden = $('amountbox').hidden = !invoice
  $('open').hidden = invoice
  $('comparison').replaceChildren()
  text('provider', invoice ? 'Public FX via Frankfurter. No amounts shared.' : 'Public funding data via Hyperliquid.')
  text('reference', invoice ? '1 USD equals' : selected + ' oracle')
  text('costs', invoice ? 'Rail comparison' : 'Hourly funding')
  text('source', 'Checking…')
  text('stamp', live ? 'Reading public reference…' : 'Verifying local SHA-256…')
  text('unit','')
  text('value','—')
  text('interest','—')
  text('note','')
  issue('')
  try {
    card = await getRateCard.execute({ corridor, live })
    render()
  } catch {
    card = null
    text('source', 'Unavailable')
    text('stamp', 'Integrity check incomplete')
    issue('Could not verify the rate card. No comparison is available.')
  } finally { buttons.forEach(button => { button.disabled = false }) }
}
$('markets').onclick = e => {
  const corridor = e.target.dataset.code
  if (corridor) load(corridor)
}
$('reset').onclick = () => {
  $('amount').value = '10000'
  load('EUR')
}
$('refresh').onclick = () => load(selected, approveMarket(selected))
$('amount').oninput = () => { if (fx.includes(selected)) compare() }
$('upload').onclick = () => $('file').click()
$('file').onchange = async event => {
  const [file] = event.target.files
  event.target.value = ''
  if (!file) return
  $('upload').disabled = true
  let valid = false
  try {
    if (file.size <= 60000) valid = (await verifyClearingSeal.execute({ receipt: await file.text() })).valid
  } catch { /* Fail closed, without rendering untrusted text. */ }
  $('valid').hidden = false
  $('valid').classList.toggle('good', valid)
  text('valid', valid ? 'Integrity verified. This does not establish identity or payment.' :
    'Verification failed. Choose a signed OpenClear JSON file under 60 kB.')
  $('upload').disabled = false
}
const graph = loadGraph()
graph.catch(() => { text('pin', 'Network integrity check failed. Chat unavailable.') })
initChat(graph, actions)
load(selected)
