import { presets, completion, parse, check, Stop } from './transport.mjs'

const $ = id => document.getElementById(id)

export function approveMarket(code) {
  const destination = ['BTC','ETH','SOL'].includes(code)
    ? 'https://api.hyperliquid.xyz/info for market contexts and predicted funding'
    : 'https://api.frankfurter.dev for USD reference rates, with https://api.frankfurter.app as backup'
  return confirm('Contact ' + destination + '?\nOnly public market queries leave this tab. Decline to use the pinned snapshot.')
}

// Model tool lists come solely from the pinned graph and the four local reads.
// Raw settings, local file contents and the amount input never enter this path.
export async function runChat({profile, question, graph, actions, signal,
  onTool = () => {}, approve = () => false}) {
  check(question.trim() && !question.includes(profile.key), 'Enter a public question without your key.')
  const { manifest, network } = await graph
  const nodes = new Map(network.tools.map(node => [node.name, node]))
  const path = []
  let budget = Math.min(network.max_steps, 8)
  async function run(name, input) {
    const agent = nodes.get(name)
    check(agent?.instructions && !path.includes(name), 'Unrecognized agent or circular delegation.')
    path.push(name)
    const tools = agent.tools.map(ref => {
      const node = nodes.get(ref)
      if (node?.function) return { type: 'function', function: { name: ref, ...node.function } }
      const action = actions.get(node?.toolbox)
      check(action?.effect === 'read' && node.toolbox === ref, 'This capability is unavailable.')
      return { type: 'function', function: { name: ref, description: action.description, parameters: action.inputSchema } }
    })
    const messages = [{ role: 'system', content: agent.instructions }, { role: 'user', content: input }]
    while (budget-- > 0) {
      signal.throwIfAborted()
      const reply = await completion(profile, messages, tools, signal)
      if (!reply.tool_calls) {
        path.pop()
        return reply.content
      }
      messages.push(reply)
      for (const call of reply.tool_calls) {
        signal.throwIfAborted()
        const ref = call.function.name, args = parse(call.function.arguments)
        check(agent.tools.includes(ref), 'Tool unavailable to this agent.')
        onTool(ref)
        const action = actions.get(ref)
        let result
        if (action) {
          if (args?.live === true && await approve(args.corridor) !== true) args.live = false
          signal.throwIfAborted()
          result = await action.execute(args)
        } else {
          check(typeof args?.request === 'string' && Object.keys(args).length === 1, 'Invalid delegation.')
          result = await run(ref, args.request)
        }
        messages.push({ role: 'tool', tool_call_id: call.id, content: JSON.stringify(result) })
      }
    }
    throw new Stop('Reached the model request limit.')
  }
  return run(manifest.networks[0].front_man, question)
}

export function initChat(graph, actions) {
  let profile, controller
  function clear() {
    controller?.abort()
    profile = null
    $('ns-key').value = $('answer').textContent = $('trace').textContent = ''
    $('status').textContent = 'No key saved. All rate cards work without a key.'
  }
  $('forget').onclick = clear
  window.addEventListener('pagehide', clear)
  let provider = $('provider-choice').value
  $('provider-choice').onchange = () => {
    if (provider === $('provider-choice').value) return
    provider = $('provider-choice').value
    clear()
    $('model').value = presets[$('provider-choice').value].model
  }
  $('model').oninput = clear
  $('ns-key').oninput = () => {
    if (!profile) return
    const next = $('ns-key').value
    clear()
    $('ns-key').value = next
  }
  $('settings').onsubmit = event => {
    event.preventDefault()
    const { router } = presets[$('provider-choice').value]
    const model = $('model').value.trim(), key = $('ns-key').value.trim()
    clear()
    if (!/^[!-~]{6,1024}$/.test(key) || model.includes(key) || router.includes(key)) {
      $('status').textContent = 'Enter a valid key for this provider.'
      return
    }
    profile = { router, model, key }
    $('status').textContent = 'Key in memory only. Send permits up to 8 requests to ' + router + ' for this question.'
  }
  $('stop').onclick = () => controller?.abort()
  $('ns-input').onkeydown = e => {
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
      e.preventDefault()
      $('question').requestSubmit()
    }
  }
  $('question').onsubmit = async event => {
    event.preventDefault()
    if (controller) return
    if (!profile) {
      $('status').textContent = 'Apply your provider settings before sending a question.'
      return
    }
    const active = profile
    controller = new AbortController()
    const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(90000)])
    $('ns-send').disabled = true
    $('stop').hidden = false
    $('answer').textContent = 'Waiting for RateBeacon…'
    $('trace').textContent = ''
    try {
      const trace = []
      const answer = await runChat({
        profile:active, question:$('ns-input').value, graph, actions, signal,
        approve:approveMarket,
        onTool:ref => {trace.push(ref); $('trace').textContent = trace.join(' → ')}
      })
      signal.throwIfAborted()
      $('answer').textContent = answer
    } catch (error) {
      if (active === profile) $('answer').textContent = signal.aborted ? 'Request stopped.' :
        error instanceof Stop ? error.message : 'Could not verify a result. Check your model settings and public arguments.'
    } finally {
      controller = null
      $('ns-send').disabled = false
      $('stop').hidden = true
    }
  }
}
