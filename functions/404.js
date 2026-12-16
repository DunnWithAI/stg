// Pages can serve /404.html at its extensionless address with HTTP 200.
export async function onRequest({ env, request }) {
  const missing = new URL('/missing-page', request.url)
  const page = await env.ASSETS.fetch(missing.href)
  return new Response(page.body, {
    status: 404,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'X-Robots-Tag': 'noindex',
      'Cache-Control': 'no-store',
    },
  })
}
