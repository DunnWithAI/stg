// All dates follow the parish time zone, including on visitors’ phones.
;(() => {
  const schedule = document.querySelector('[data-sunday]')
  const fmt = (iso, options) =>
    new Date(iso + 'Z').toLocaleString('en-US', { ...options, timeZone: 'UTC' })
  const time = (iso) => fmt(iso, { hour: 'numeric', minute: '2-digit' }).toLowerCase()
  const titles = {
    spoken: 'Spoken service',
    worship: 'Holy Communion',
    school: 'Sunday school',
    coffee: 'Coffee & treats',
    eve: 'Christmas Eve worship',
    hunt: 'Egg hunt',
    family: 'Family gathering',
    choir: 'Children’s choir',
    craft: 'All Saints’ family craft',
    parents: 'Parents’ Night Out',
  }
  function localStamp(iso) {
    const d = new Date(iso + 'Z')
    const utc = d.getTime()
    const local = new Intl.DateTimeFormat('sv-SE', {
      timeZone: 'America/Chicago',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).format(d)
    return (
      new Date(utc + (utc - Date.parse(local.replace(' ', 'T') + 'Z')))
        .toISOString()
        .replace(/[-:]/g, '')
        .split('.')[0] + 'Z'
    )
  }
  function addDate(item) {
    const title = titles[item.type]
    const link = document.createElement('a')
    link.textContent = 'Add to calendar'
    link.setAttribute('aria-label', 'Add ' + title + ' at ' + time(item.start) + ' to your calendar')
    const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
    const file = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//St Georges New Orleans//Sunday//EN',
      'BEGIN:VEVENT',
      'UID:' + localStamp(item.start) + '-' + item.type + '@stgeorge-nola.org',
      'DTSTAMP:' + stamp,
      'DTSTART:' + localStamp(item.start),
      'DTEND:' + localStamp(item.end),
      'SUMMARY:' + title + ' at St. George’s',
      'LOCATION:4600 St. Charles Avenue\\, New Orleans\\, LA 70115',
      'END:VEVENT',
      'END:VCALENDAR',
      '',
    ].join('\r\n')
    link.download = 'st-georges-' + item.type + '-' + item.start.slice(0, 10) + '.ics'
    link.href = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(file)
    return link
  }
  function show(data, live) {
    if (!data?.events) return
    const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Chicago' }).format(new Date())
    const delta = (Date.parse(today) - Date.parse(data.asOf)) / 86400000
    if (delta < 0 || delta > 7) return
    const day = new Date(today + 'T12:00:00Z')
    day.setUTCDate(day.getUTCDate() + ((7 - day.getUTCDay()) % 7))
    const key = day.toISOString().slice(0, 10)
    const events = data.events.filter((e) => titles[e.type] && e.start.startsWith(key))
    const times = schedule.querySelector('[data-times]')
    times.replaceChildren()
    schedule.querySelector('[data-week]').textContent = fmt(key + 'T12:00', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
    })
    for (const e of events) {
      if (
        e.type === 'school' &&
        events.some((other) => other.type === 'worship' && other.start === e.start)
      )
        continue
      const row = document.createElement('div'),
        heading = document.createElement('h3')
      const school =
        e.type === 'worship' && events.some((other) => other.type === 'school' && other.start === e.start)
      heading.textContent = time(e.start) + ' – ' + time(e.end)
      const label = document.createElement('span')
      label.textContent = school ? 'Worship with music & Sunday school' : titles[e.type]
      row.append(heading, label)
      if (e.type !== 'coffee') row.append(addDate(e))
      times.append(row)
    }
    if (!events.some((e) => ['spoken', 'worship'].includes(e.type)))
      times.append('We’re checking this Sunday’s worship times. See the parish calendar for updates.')
    schedule.querySelector('.sunday-source').firstChild.textContent =
      (live
        ? 'Parish calendar'
        : 'Calendar as of ' + fmt(data.asOf + 'T12:00', { month: 'short', day: 'numeric' })) +
      ' · New Orleans time · '
    const special = document.querySelector('#special-events')
    if (special) {
      special.replaceChildren()
      for (const e of data.events.filter(
        (e) => !['worship', 'spoken', 'coffee', 'school'].includes(e.type) && e.start >= today,
      )) {
        const p = document.createElement('p')
        p.append(
          fmt(e.start, { weekday: 'short', month: 'long', day: 'numeric' }) +
            ' · ' +
            time(e.start) +
            ' · ' +
            titles[e.type] +
            ' ',
          addDate(e),
        )
        special.append(p)
      }
      special.hidden = !special.children.length
    }
  }
  if (schedule) {
    show(JSON.parse(document.getElementById('sunday-data').textContent), false)
    // Keep the regular schedule or snapshot on screen during a transient outage.
    async function updateSchedule(retry) {
      const r = await fetch('/api/sunday').catch(() => null)
      if (r?.ok) {
        const data = await r.json().catch(() => null)
        if (data?.events) show(data, true)
      } else if (retry && (!r || r.status >= 500)) {
        setTimeout(() => updateSchedule(false), 600)
      }
    }
    updateSchedule(true)
  }
})()
