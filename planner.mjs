// Adapt the archived guide to use the same plan as the inquiry and venue tools.
const planFields = `<div id="plan-basics" hidden>
  <div class="guest-row">
    <label>Local time<input id="plan-time" type="time"></label>
    <label>Guests<input type="number" min="1" max="9999" id="plan-guests" inputmode="numeric"></label>
  </div>
  <div id="guest">
    <label>Hotel<select id="hotel"><option value="">No hotel selected</option></select></label>
    <label>Reception or dinner<select id="venue"><option value="">No venue selected</option></select></label>
    <div id="trip" class="links"></div>
  </div>
  <p class="caption" id="plan-storage">Your choices stay in this tab. Print or save a copy before you close it.</p>
  <div class="links">
    <button type="button" id="plan-print">Print or save plan</button>
    <button type="button" id="clear-plan">Clear plan</button>
  </div>
  <p role="status" id="plan-status"></p>
</div>`

export function transformGuide(html) {
  const guestStart = html.indexOf('<section id="guest">')
  const guestEnd = html.indexOf('</section>', guestStart)
  const scriptStart = html.indexOf('function guestNote()')
  const scriptEnd = html.indexOf('</script>', scriptStart)
  if (guestStart < 0 || guestEnd < guestStart || scriptStart < guestEnd || scriptEnd < scriptStart)
    throw new Error('The wedding guide source has changed. Review the planner integration.')
  return (
    html
      .slice(0, guestStart)
      .replace('<a href="#guest">Guest notes</a>', '')
      .replace(
        /Work back from the wedding<\/h2>[\s\S]*?<\/div>\s*<aside>/,
        `My wedding plan</h2>
        <p>Choose a date for streetcar and second line deadlines. Add a hotel and reception venue for directions.</p>
        <p><a href="/weddings#inquire">Ask about a date</a> · <a href="/weddings/faith-and-remarriage">Plan counseling</a> · <a href="/weddings/marriage-license">Get a marriage license</a> · <a href="/weddings/timeline">See a sample timeline</a></p>
        <h3>Transportation</h3><p>Allow six to eight weeks to plan. Check the <a href="/weddings/second-line#date-check">City permit deadline</a> and <a href="/weddings/streetcar-rental#date-check">streetcar blackout dates</a> before booking.</p></div><aside>`,
      )
      .replace('Illustrative selection without parish endorsements. Streets from the ', 'Street data from the ')
      .replace('Approximate property locations from Google Maps via Serper. This map cannot establish a parade route, venue access or streetcar boarding location.', 'Locations are approximate. Confirm parade routes and streetcar stops separately.')
      .replace('Check a date</a>', 'My wedding plan</a>')
      .replace('Pick a date for reminders and a check against the published streetcar blackout calendar.', 'Pick a date to see your deadlines.')
      .replace('Calendar days only. Check closures, processing time and updated rules before relying on these dates. No reservations are made.', 'Planning dates only. This tool doesn’t reserve a date or book transportation.')
      .replace('<div id="dates"', planFields + '<div id="dates"') +
    '<div id="print-plan" hidden></div>' +
    html
      .slice(guestEnd + '</section>'.length, scriptStart)
      .replace('No listed blackout in this snapshot.', 'No listed streetcar blackout.') +
    `for (const select of [$('#hotel'),$('#venue')]) {
      for (const opt of select.options) if (opt.value) opt.dataset.address=places[Number(opt.value)].address
    }
    ` +
    html.slice(scriptEnd)
  )
}
