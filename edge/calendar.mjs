import ICAL from 'ical.js'

export const source =
  'https://calendar.google.com/calendar/ical/0c72jnj8smfd4ekkvkv7tfhs88%40group.calendar.google.com/public/basic.ics'
const timezone = 'America/Chicago'
const format = new Intl.DateTimeFormat('sv-SE', {
  timeZone: timezone,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})
const stamp = (time) =>
  time.timezone === 'UTC' || time.zone.tzid === 'UTC'
    ? format.format(time.toJSDate()).replace(' ', 'T')
    : time.toString().slice(0, 16)
// Publish only the classes below, never calendar descriptions, people, locations or private booking details.
function category(s) {
  if (/^rite i service\b/i.test(s)) return 'spoken'
  if (
    /^(in person and online (jazz )?service with holy communion|holy eucharist|mardi gras service|interactive family eucharist|palm sunday in person|easter sunday.*service)/i.test(
      s,
    )
  )
    return 'worship'
  if (/^sunday school$/i.test(s)) return 'school'
  if (/^coffee hour( following service)?$/i.test(s)) return 'coffee'
  if (/^christmas eve (service|pageant)/i.test(s)) return 'eve'
  if (/^egg hunt$/i.test(s)) return 'hunt'
  if (/^family hangout$/i.test(s)) return 'family'
  if (/^children.s choir( rehearsal)?$/i.test(s)) return 'choir'
  if (/^all saints day family craft$/i.test(s)) return 'craft'
  if (/^parents night out$/i.test(s)) return 'parents'
}
export function extract(ics, now = new Date()) {
  const today = format.format(now).slice(0, 10)
  const last = new Date(Date.parse(today) + 35 * 86400000).toISOString().slice(0, 10)
  if (!ics.includes('BEGIN:VCALENDAR') || !ics.includes('END:VCALENDAR')) throw Error('Invalid calendar')
  // Keep exceptions with their parent series. Replacing the title can remove an instance.
  const byId = new Map(),
    out = new Map()
  for (const [block] of ics.matchAll(/BEGIN:VEVENT[\s\S]*?END:VEVENT/g)) {
    const id = block.match(/^UID:(.*)/m)?.[1]?.trim()
    if (!id) continue
    if (!byId.has(id)) byId.set(id, [])
    byId.get(id).push(block)
  }
  for (const blocks of byId.values()) {
    if (!blocks.some((b) => category(b.match(/^SUMMARY:(.*)/m)?.[1]?.trim() || ''))) continue
    const parts = blocks.map((b) => new ICAL.Component(ICAL.parse(b)))
    const main = parts.find((b) => !b.hasProperty('recurrence-id'))
    if (!main || main.getFirstPropertyValue('status') === 'CANCELLED') continue
    const event = new ICAL.Event(main, { exceptions: parts.filter((b) => b !== main) })
    if (event.startDate.isDate || !['floating', timezone, 'UTC'].includes(event.startDate.zone.tzid))
      continue
    const iterator = event.iterator()
    for (let n = 0; n < 1500; n++) {
      const t = iterator.next()
      if (!t || stamp(t).slice(0, 10) > last) break
      const hit = event.getOccurrenceDetails(t)
      if (hit.item.component.getFirstPropertyValue('status') === 'CANCELLED') continue
      const type = category((hit.item.summary || '').trim())
      const start = stamp(hit.startDate),
        end = stamp(hit.endDate)
      if (
        type &&
        start >= today &&
        start.slice(0, 10) < last &&
        end > start &&
        start.slice(0, 10) === end.slice(0, 10)
      )
        out.set(type + start, { type, start, end })
    }
  }
  return { asOf: today, events: [...out.values()].sort((a, b) => a.start.localeCompare(b.start)) }
}
