// nsdeploy-actions-v1. Only the frame parent (or the popup opener) can bind
// this one-time channel. The ready announcement carries no application data.
import { registerActions } from '../site-actions.js'
const protocol = 'nsdeploy-actions-v1'
export function serveBridge(host) {
  const caller = host.parent !== host ? host.parent : host.opener
  if (!caller) return
  const ready = () => caller.postMessage({ protocol, type: 'ready' }, '*')
  const interval = setInterval(ready, 250)
  const timeout = setTimeout(() => cleanup(), 12000)
  const cleanup = () => {
    clearInterval(interval)
    clearTimeout(timeout)
    host.removeEventListener('message', connect)
  }
  function connect(event) {
    if (event.source !== caller || !/^https?:\/\//.test(event.origin) ||
        event.data?.protocol !== protocol || event.data.type !== 'connect' || event.ports.length !== 1) return
    cleanup()
    const [port] = event.ports
    const reads = new Map(), catalog = [], used = new Set()
    registerActions({ register({ execute, ...action }) {
      if (action.effect !== 'read' || action.availability !== 'bridge' ||
          !action.callerOrigins.some(origin => origin === '*' || origin === event.origin)) return
      reads.set(action.name, execute)
      catalog.push(action)
    } })
    let busy = false
    port.onmessage = async ({ data }) => {
      const id = data?.id
      if (!Number.isSafeInteger(id)) return
      const refuse = () => port.postMessage({ id, ok: false, error: 'Read unavailable, repeated or invalid.' })
      if (data.type === 'catalog' && Object.keys(data).length === 2) {
        port.postMessage({ id, ok: true, value: catalog })
        return
      }
      const request = data.requestId
      if (busy || data.type !== 'execute' || !reads.has(data.name) ||
          typeof request !== 'string' || !request || request.length > 200 ||
          used.has(request) || used.size >= 64 ||
          Object.keys(data).some(key => !['id', 'type', 'name', 'requestId', 'slyData', 'args'].includes(key)) ||
          (data.slyData !== undefined && (!data.slyData || Object.getPrototypeOf(data.slyData) !== Object.prototype ||
            Object.keys(data.slyData).length !== 0))) return refuse()
      busy = true
      try {
        used.add(request)
        const value = await reads.get(data.name)(data.args)
        port.postMessage({ id, ok: true, value })
      } catch { refuse() }
      finally { busy = false }
    }
    host.addEventListener('pagehide', () => port.close(), { once: true })
  }
  host.addEventListener('message', connect)
  host.addEventListener('pagehide', cleanup, { once: true })
  ready()
}

if (typeof window !== 'undefined') serveBridge(window)
