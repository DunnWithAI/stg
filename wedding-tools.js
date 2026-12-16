;(() => {
  const get = (id) => document.getElementById(id)
  const today = () => new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Chicago' }).format(new Date())
  const display = (date, offset = 0, extra = {}) =>
    new Date(Date.parse(date + 'T12:00:00Z') - offset * 86400000).toLocaleDateString('en-US', {
      timeZone: 'UTC',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      ...extra,
    })
  const rta = (date, ranges) =>
    ranges.some(([from, to]) => from <= date && date <= (to || from))
      ? 'RTA lists a streetcar charter blackout on this date. This only affects the ride.'
      : date > '2027-12-31'
        ? 'This is beyond our complete streetcar calendar. Check with RTA.'
        : 'No RTA blackout is listed for this date. Please confirm charter availability with RTA.'
  // Keep only structured planning choices in this tab. Never persist the inquiry.
  if (!document.querySelector('#preferred-date, #plan-basics, .plan-date, #headcount')) return
  const key = 'stg.wedding.v1'
  const checks = {
    date: (v) =>
      /^\d{4}-\d\d-\d\d$/.test(v) &&
      v >= today() &&
      v <= '2099-12-31' &&
      Number.isFinite(Date.parse(v)) &&
      new Date(v).toISOString().startsWith(v + 'T'),
    time: (v) => /^([01]\d|2[0-3]):[0-5]\d$/.test(v),
    guests: (v) => /^[1-9]\d{0,3}$/.test(v),
    hotel: (v) => /^[23456]$/.test(v),
    venue: (v) => /^[12478]$/.test(v),
    layout: (v) => /^[01]$/.test(v),
  }
  const normalize = (data) =>
    Object.fromEntries(
      Object.entries(checks).map(([k, check]) => [
        k,
        typeof data?.[k] === 'string' && check(data[k]) ? data[k] : '',
      ]),
    )
  function read() {
    try {
      return normalize(JSON.parse(sessionStorage.getItem(key)))
    } catch {
      return normalize({})
    }
  }
  const params = new URLSearchParams(location.search)
  const guestView = get('plan-basics') && params.get('plan') === '1'
  let plan = read()
  function save(changes) {
    plan = normalize({ ...plan, ...changes })
    if (guestView) return
    try {
      sessionStorage.setItem(key, JSON.stringify(plan))
    } catch {
      if (get('plan-storage'))
        get('plan-storage').textContent =
          'Storage is off in this browser. Print your plan before leaving the page.'
    }
  }
  // A guest link must never overwrite an existing plan on the recipient’s device.
  if (guestView) {
    plan = normalize(
      Object.fromEntries(['date', 'time', 'hotel', 'venue'].map((k) => [k, params.get(k)])),
    )
  } else if (get('plan-basics') && !history.state?.appliedPlan) {
    const incoming = {}
    for (const attr of ['date', 'hotel', 'venue']) {
      if (params.has(attr)) incoming[attr] = params.get(attr)
    }
    save(incoming)
    history.replaceState({ ...history.state, appliedPlan: true }, '')
  }
  const validValue = (field) => (field.validity.valid ? field.value : '')
  function localTime(v) {
    if (!v) return ''
    const [h, m] = v.split(':')
    return (Number(h) % 12 || 12) + ':' + m + (+h < 12 ? ' am' : ' pm')
  }
  function parseTime(v) {
    const parts = v
      .trim()
      .toLowerCase()
      .match(/^(\d{1,2})(?::([0-5]\d))?\s*([ap])?\.?m?\.?$/)
    if (!parts) return ''
    const [, h, m, period] = parts
    if (period ? +h < 1 || +h > 12 : !m || +h > 23) return ''
    return (
      String(period ? (+h % 12) + (period === 'p' ? 12 : 0) : +h).padStart(2, '0') + ':' + (m || '00')
    )
  }
  const listeners = []
  // History restoration may bring back a page with a stale copy of the plan.
  window.addEventListener('pageshow', (e) => {
    if (!e.persisted || guestView) return
    plan = read()
    for (const restore of listeners) restore()
  })
  function bind(restore) {
    listeners.push(restore)
    restore()
  }
  if (get('plan-basics')) {
    get('plan-basics').hidden = false
    const trip = get('trip')
    const choice = (key) => get(key).selectedOptions[0]
    const place = (option) => (option.value ? option.textContent + ', ' + option.dataset.address : '')
    function renderDirections() {
      const hotel = choice('hotel'), venue = choice('venue')
      trip.replaceChildren()
      const church = '4600 St Charles Ave, New Orleans, LA 70115'
      function route(label, origin, destination) {
        const link = document.createElement('a')
        link.textContent = label + ' ↗'
        link.href =
          'https://www.google.com/maps/dir/?' + new URLSearchParams({ api: '1', origin, destination })
        trip.append(link)
      }
      if (hotel.value) route('Hotel to church', hotel.dataset.address, church)
      if (venue.value) route('Church to reception', church, venue.dataset.address)
    }
    const fields = {
      date: 'date',
      'plan-time': 'time',
      'plan-guests': 'guests',
      hotel: 'hotel',
      venue: 'venue',
    }
    function hydrate() {
      for (const [id, k] of Object.entries(fields)) get(id).value = plan[k]
      get('date').oninput()
      renderDirections()
    }
    bind(hydrate)
    if (guestView) {
      // Existing shared links still show the itinerary without changing the visitor's plan.
      const guest = get('guest')
      const summary = document.createElement('div')
      const details = [
        plan.date && display(plan.date, 0, { weekday: 'long' }),
        plan.time && localTime(plan.time) + ' New Orleans time',
        'St. George’s Episcopal Church, 4600 St. Charles Avenue',
        place(choice('hotel')),
        place(choice('venue')),
      ]
      for (const detail of details.filter(Boolean)) {
        const line = document.createElement('p')
        line.textContent = detail
        summary.append(line)
      }
      guest.replaceChildren(summary, trip)
      const churchMap = document.createElement('a')
      churchMap.textContent = 'Directions to church ↗'
      churchMap.href =
        'https://www.google.com/maps/search/?api=1&query=4600+St+Charles+Avenue+New+Orleans+LA+70115'
      trip.prepend(churchMap)
      get('timing').replaceChildren(guest)
      return
    }
    for (const [id, k] of Object.entries(fields)) {
      const field = get(id)
      field.addEventListener(field.tagName === 'SELECT' ? 'change' : 'input', () => {
        save({ [k]: validValue(field) })
        get('plan-status').textContent = ''
        if (k === 'hotel' || k === 'venue') renderDirections()
      })
    }
    get('clear-plan').onclick = () => {
      save(normalize({}))
      hydrate()
      get('plan-status').textContent = 'Plan cleared.'
    }
    const sheet = get('print-plan')
    document.body.append(sheet)
    function printSheet() {
      sheet.replaceChildren()
      function add(tag, copy) {
        const el = document.createElement(tag)
        el.textContent = copy
        sheet.append(el)
      }
      add('h2', 'Our wedding at St. George’s')
      add('p', '4600 St. Charles Avenue · New Orleans, LA 70115')
      add('h3', 'Ceremony plans')
      add(
        'p',
        [
          plan.date && display(plan.date, 0, { weekday: 'long' }),
          plan.time && localTime(plan.time) + ' New Orleans time',
          plan.guests && plan.guests + ' guests',
        ]
          .filter(Boolean)
          .join(' · '),
      )
      add(
        'p',
        'Confirm the date, officiant, counseling, rehearsal and fees with the parish before booking travel. This page is a planning aid.',
      )
      add('h3', 'Planning reminders')
      if (plan.date) add('p', get('dates').innerText)
      if (plan.hotel || plan.venue) add('h3', 'Addresses')
      if (plan.hotel) add('p', 'Hotel · ' + place(choice('hotel')))
      if (plan.venue) add('p', 'Reception · ' + place(choice('venue')))
      sheet.classList.add('ready')
    }
    window.addEventListener('beforeprint', printSheet)
    get('plan-print').onclick = () => window.print()
  }
  const dateCard = document.querySelector('.plan-date')
  if (dateCard) {
    dateCard.hidden = false
    const input = get('wedding-day'),
      output = dateCard.querySelector('[role=status]'),
      initial = output.textContent
    const days = Number(dateCard.dataset.deadline)
    input.min = today()
    input.oninput = () => {
      const v = input.value
      save({ date: validValue(input) })
      if (!v || !input.validity.valid) {
        output.textContent = v ? 'Please choose today or a future date.' : initial
        return
      }
      const late =
        new Date(Date.parse(v + 'T12:00:00Z') - days * 86400000).toISOString().slice(0, 10) < today()
      output.innerHTML =
        '<p><b>' +
        display(v, 0, { weekday: 'long' }) +
        '</b></p>' +
        (days === 28 ? '<p>' + rta(v, JSON.parse(dateCard.dataset.ranges)) + '</p>' : '') +
        '<p>Suggested start · ' +
        display(v, 56) +
        '<br>' +
        (days === 28 ? 'Four-week RTA mark' : '15-day City mark') +
        ' · ' +
        display(v, days) +
        '</p>' +
        (late
          ? '<p>The listed lead time has passed. Please call the organizer before making plans.</p>'
          : '')
    }
    bind(() => {
      input.value = plan.date
      input.oninput()
    })
  }
  if (get('headcount')) {
    const field = get('headcount'),
      layout = get('layout')
    field.closest('.guestcount').hidden = false
    field.oninput = layout.onchange = () => {
      const valid = field.value && field.validity.valid
      save({ guests: validValue(field), layout: layout.value })
      let count = 0
      for (const tr of document.querySelectorAll('[data-seats]')) {
        const max = Number(layout.value === '0' ? tr.dataset.seats : tr.dataset.standing)
        const match = !!valid && max > 0 && max >= field.valueAsNumber
        tr.classList.toggle('fits', match)
        if (match) count++
      }
      get('matches').textContent = !valid
        ? field.value
          ? 'Enter a whole guest count from 1 to 9,999.'
          : ''
        : count
          ? count +
            ' listed ' +
            (count === 1 ? 'space has' : 'spaces have') +
            ' a published limit high enough for your group. Confirm the exact setup.'
          : 'No verified fit in these five layouts. Compare the other venues below for larger groups.'
    }
    bind(() => {
      field.value = plan.guests
      layout.value = plan.layout || '0'
      field.oninput()
    })
  }
  const date = get('preferred-date')
  if (date) {
    const time = date.form.elements.namedItem('Time')
    const guests = date.form.elements.namedItem('Guests')
    date.addEventListener('input', () => save({ date: validValue(date) }))
    time.addEventListener('input', () => save({ time: parseTime(time.value) }))
    guests.addEventListener('input', () => save({ guests: validValue(guests) }))
    bind(() => {
      date.min = today()
      date.value = plan.date
      if (plan.time || parseTime(time.value)) time.value = localTime(plan.time)
      guests.value = plan.guests
      // Discard a restored email if another page changed the plan.
      date.dispatchEvent(new Event('input', { bubbles: true }))
    })
  }
})()
