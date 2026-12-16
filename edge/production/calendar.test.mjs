import test from 'node:test'
import assert from 'node:assert/strict'
import worker from './index.mjs'
import {onRequestGet} from '../../functions/api/sunday.js'
import {extract} from '../calendar.mjs'

const origin = 'https://www.stgeorge-nola.org'
const endpoint = origin + '/api/sunday'
test('Pages passes only a fixed calendar request to the private Worker', async () => {
  assert.equal((await onRequestGet({env:{}})).status,503)
  const env = {CALENDAR: {fetch: async input => {
    assert.equal(input, endpoint)
    return Response.json({events:[]})
  }}}
  const r = await onRequestGet({env, request:new Request(endpoint + '?guest=abc')})
  assert.equal(r.status,200)
  for (const req of [new Request(origin + '/api/requests'),new Request(endpoint,{method:'POST'})]) {
    assert.equal((await worker.fetch(req)).status,404)
  }
})
test('calendar converts UTC to New Orleans time and omits exceptions and private details', () => {
  const ics = `BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
UID:worship@example.test
SUMMARY:Holy Eucharist
DESCRIPTION:Unpublished text
DTSTART:20261220T163000Z
DTEND:20261220T173000Z
RRULE:FREQ=WEEKLY;COUNT=3
EXDATE:20261227T163000Z
END:VEVENT
BEGIN:VEVENT
UID:bookings@example.test
SUMMARY:Private booking
DTSTART:20261220T170000Z
DTEND:20261220T180000Z
END:VEVENT
END:VCALENDAR`
  assert.deepEqual(extract(ics, new Date('2026-12-15T02:00:00Z')), {
    asOf: '2026-12-14',
    events: [
      { type: 'worship', start: '2026-12-20T10:30', end: '2026-12-20T11:30' },
      { type: 'worship', start: '2027-01-03T10:30', end: '2027-01-03T11:30' },
    ],
  })
})
