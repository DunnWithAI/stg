import { extract, source } from '../calendar.mjs'

const headers = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' }

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url)
    if (url.pathname !== '/api/sunday' || request.method !== 'GET') {
      return new Response('Not found', { status: 404, headers })
    }
    // Use one cache key. Never forward visitor headers, cookies or search parameters.
    const key = new Request('https://www.stgeorge-nola.org/api/sunday')
    try {
      const cached = await caches.default.match(key)
      if (cached) return new Response(cached.body, { headers: { ...headers, 'Content-Type': 'application/json' } })
      const result = await fetch(source, { signal: AbortSignal.timeout(8000) })
      if (!result.ok || Number(result.headers.get('content-length')) > 8_000_000) {
        throw Error('Calendar unavailable')
      }
      const reader = result.body.getReader()
      const decoder = new TextDecoder()
      let size = 0, ics = ''
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        size += value.length
        if (size > 8_000_000) {
          await reader.cancel()
          throw Error('Calendar too large')
        }
        ics += decoder.decode(value, { stream: true })
      }
      const data = extract(ics + decoder.decode())
      ctx.waitUntil(caches.default.put(key, Response.json(data, {
        headers: { 'Cache-Control': 'public, max-age=900' },
      })))
      return Response.json(data, { headers })
    } catch {
      console.error(JSON.stringify({ event: 'calendar_unavailable' }))
      return Response.json({ error: 'unavailable' }, { status: 503, headers })
    }
  },
}
