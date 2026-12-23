// Same Chat Completions wire as OpenClear, restricted to the three presets.
export class Stop extends Error {}
export function check(ok, reason) {
  if (!ok) throw new Stop(reason);
}
export const presets = Object.freeze({
  openai: { label: "OpenAI", router: "https://api.openai.com/v1", model: "gpt-5.4-mini" },
  otari: { label: "Mozilla Otari", router: "https://api.otari.ai/api/v1", model: "alibaba/qwen3.8-flash" },
  openrouter: { label: "OpenRouter", router: "https://openrouter.ai/api/v1", model: "google/gemma-4-31b-it:free" }
});
export function publicOnly(text) {
  check(!/sly_?data|invoiceRef|beneficiaryAccount|internalMaxBpsCap/i.test(text), "Blocked a private field in public data.");
}

export function parse(text, definition = false) {
  try {
    return JSON.parse(text, (name, value) => {
      check(!["__proto__", "constructor", "prototype"].includes(name), "Unsupported field in public data.");
      // A peer may declare allow.sly_data. This caller never passes private context.
      if (!definition) publicOnly(name);
      return value;
    });
  } catch (error) {
    if (error instanceof Stop) throw error;
    throw new Stop("Invalid JSON. No result verified.");
  }
}

// Bound decoded data even without Content-Length. JSON and SSE have the same cap.
export async function* packets(response, definition = false) {
  check(response.ok && response.body, "Request failed (HTTP " + response.status + ").");
  const sse = /text\/event-stream/i.test(response.headers.get("content-type"));
  const reader = response.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let size = 0, pending = "";
  try {
    while (true) {
      const { value, done } = await reader.read();
      size += value?.length || 0;
      check(size <= 262144, "Response exceeds 256 KiB.");
      pending += decoder.decode(value, { stream: !done });
      if (sse) {
        const frames = pending.split(/\r?\n\r?\n/);
        pending = done ? "" : frames.pop();
        for (const frame of frames) {
          const data = frame.split(/\r?\n/).filter(s => s.startsWith("data:"))
            .map(s => s.slice(5).trimStart()).join("\n").trim();
          if (data === "[DONE]") return;
          if (data) yield parse(data);
        }
      }
      if (done) break;
    }
    if (!sse) yield parse(pending, definition);
  } finally {
    await reader.cancel().catch(() => {});
  }
}

// Only Chat Completions fields go on the wire. Action effects, bridge permissions,
// execution callbacks and the desk state are never provider extensions.
export function chatBody(profile, messages, tools) {
  const cap = [presets.otari.router, presets.openrouter.router].includes(profile.router) ?
    "max_tokens" : "max_completion_tokens";
  check(messages[0]?.role === "system" && messages[1]?.role === "user" &&
    messages.slice(0, 2).every(m => typeof m.content === "string" && m.content.trim()), "Missing public prompt.");
  const pending = new Set();
  for (const item of messages.slice(2)) {
    if (item.role === "assistant") {
      check(!pending.size && item.tool_calls?.length, "Missing tool responses.");
      for (const call of item.tool_calls) {
        check(call.type === "function" && typeof call.id === "string" && call.id && !pending.has(call.id) &&
          tools.some(tool => tool.function.name === call.function.name) && typeof call.function.arguments === "string",
          "Invalid tool invocation.");
        pending.add(call.id);
      }
    } else {
      check(item.role === "tool" && typeof item.content === "string" && pending.delete(item.tool_call_id),
        "Unmatched tool response.");
    }
  }
  check(!pending.size, "Missing tool responses.");
  const body = JSON.stringify({
    model: profile.model, messages, stream: true, [cap]: 1536,
    ...(tools.length ? { tools } : {})
  });
  check(body.length <= 100000 && !body.includes(profile.key), "Message too large or contains the private key.");
  publicOnly(body);
  return body;
}

// Accumulate fragmented function names and arguments. No tool runs on partial data.
export async function completion(profile, messages, tools, signal) {
  const body = chatBody(profile, messages, tools);
  const response = await fetch(profile.router + "/chat/completions", {
    method: "POST", body, signal, redirect: "error", credentials: "omit", referrerPolicy: "no-referrer",
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + profile.key }
  });
  const calls = [];
  let text = "", reason;
  for await (const packet of packets(response)) {
    const choice = packet.choices?.[0];
    if (!choice) continue;
    reason = choice.finish_reason ?? reason;
    const part = choice.delta ?? choice.message;
    text += part?.content ?? "";
    for (const [i, chunk] of (part?.tool_calls ?? []).entries()) {
      const index = chunk.index ?? i;
      check(Number.isSafeInteger(index) && index >= 0 && index < 4, "Too many tool calls in one response.");
      const call = calls[index] ??= { id: "", type: "function", function: { name: "", arguments: "" } };
      call.id += chunk.id ?? "";
      call.function.name += chunk.function?.name ?? "";
      call.function.arguments += chunk.function?.arguments ?? "";
    }
  }
  check(reason === (calls.length ? "tool_calls" : "stop") && (calls.length || text.trim()),
    "Model response incomplete. No pending tools were called.");
  check(!text.includes(profile.key) && !JSON.stringify(calls).includes(profile.key), "Blocked private data in model response.");
  if (!calls.length) return { role: "assistant", content: text };
  const ids = new Set();
  for (const call of calls) {
    check(call?.id && !ids.has(call.id), "Missing or duplicate tool call identifier.");
    ids.add(call.id);
  }
  return { role: "assistant", content: text || null, tool_calls: calls };
}

