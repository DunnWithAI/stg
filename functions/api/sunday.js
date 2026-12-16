// The calendar is private to the Pages project. Pass no visitor information.
export async function onRequestGet({ env }) {
  if (!env.CALENDAR) return Response.json({ error: 'unavailable' }, {
    status: 503, headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' },
  })
  return env.CALENDAR.fetch('https://www.stgeorge-nola.org/api/sunday')
}
