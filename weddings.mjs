// The guide’s source data is shared by the printed directory, map and destination pages.
export const planningPaths = [
  [
    'second-line',
    'Plan a second line',
    'Choose a band, map your route and get the right permits.',
    'second-line',
  ],
  ['streetcar-rental', 'Charter a streetcar', 'Check your date and work out a pickup plan.', 'streetcar'],
  [
    'reception-venues',
    'Compare reception venues',
    'See how many guests can sit down for dinner or mingle at a reception.',
    'ceremony',
  ],
  ['hotels', 'Find a place to stay', 'Compare five nearby stays and plan a room block.', 'arrival'],
]
export function registerWeddingPages({ page, entry, photo, link, btn, row, guide }) {
  const places = JSON.parse(guide.match(/const places=(\[.*?\]), ranges=/)[1])
  const ranges = guide.match(/, ranges=(\[.*?\])\s*\n/)[1]
  const planner = link('/weddings/guide#timing', 'My wedding plan')
  const ceremonies = link('/weddings', 'Weddings at St. George’s')
  const streetcar = link('/weddings/streetcar-rental', 'Private streetcars')
  const parade = link('/weddings/second-line', 'Wedding second lines')
  const reception = link('/weddings/reception-venues', 'Reception venues')
  const stays = link('/weddings/hotels', 'Nearby hotels')
  const rta = 'https://www.norta.com/help-and-contacts/business-information/streetcar-charters'
  const permits = 'https://nola.gov/parades-second-line-race/'
  const tracks =
    'https://www.norta.com/help-and-contacts/business-information/reporting-obstructions-and-service-impacts/streetcar'
  const apply = rta + '/streetcar-charter-form'
  const map = link('/weddings/guide#nearby', 'See the neighborhood map')
  const credit = (isTrain) =>
    isTrain
      ? `<a href="https://commons.wikimedia.org/wiki/File:Streetcar_on_St_Charles_Avenue%2C_Uptown_New_Orleans_23_March_2026_-_9.jpg">St. Charles Avenue streetcar</a> by Infrogmation of New Orleans · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>`
      : `<a href="https://commons.wikimedia.org/wiki/File:Perfect_Gentlemen_S%26PC_with_We_Are_One_Brass_Band_7.jpg">Perfect Gentlemen S&amp;PC with We Are One Brass Band</a> by Derek Bridges · <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>`
  const more = (links, byline = '') =>
    `<section><h2>For the rest of your weekend</h2>${row(...links, planner, ceremonies)}<p id="photo-credit" class="caption dateline">Information checked December 14, 2026. Please confirm current details directly with each organizer.${byline ? '<br>Photo · ' + byline + ' · Resized for the web.' : ''}</p></section>`
  const dateCard = (
    train,
  ) => `<section class="grid planning" id="date-check"><div><h2>${train ? 'Will a streetcar run on our date?' : 'When should we apply?'}</h2>
 <p>${train ? `RTA asks for requests <b>four weeks ahead</b>. Holidays, festivals and other city events can rule out a date. We’ve included the <a href="${rta}">published blackout dates</a> through 2027, including the holiday break that ends in January 2028.` : `The <a href="${permits}">City’s permit page</a> calls for at least <b>15 days</b>. Allow six to eight weeks to plan your route and arrange the escort.`}</p>
 <p class="caption">These dates are planning reminders. Only ${train ? 'RTA can confirm a charter' : 'the City can approve a street parade'}.</p></div>
 <aside hidden class="plan-date" data-deadline="${train ? 28 : 15}" data-ranges='${train ? ranges : '[]'}'><label for="wedding-day">Wedding date in New Orleans</label><input id="wedding-day" type="date" max="2099-12-31"><div role="status">Choose a date to see when to get started.</div><p class="dateline">${planner}</p></aside></section>`
  page(
    'weddings/second-line',
    'How to Plan a New Orleans Wedding Second Line',
    'A wedding second line',
    'New Orleans weddings',
    'second-line',
    'Start at St. Charles and Cadiz. For a street procession, you’ll need a brass band, a route, a City permit and a police escort.',
    row(btn('#date-check', 'Check the timing'), link(permits, 'City permit checklist')),
    entry(
      'tradition',
      'Where the music comes from',
      `<p>A second line has deep roots in Black New Orleans and the city’s social aid and pleasure clubs. The musicians and procession lead the way. The people who dance along behind them make up the second line.</p>${link('https://hnoc.org/publishing/first-draft/where-do-second-lines-come-origins-go-back-more-200-years', 'Read the history at HNOC')}`,
    ) +
      entry(
        'route',
        'Start with the walk',
        `<p>Walk the route from church to the reception. Check curb ramps, streetcar crossings and pickup spots for guests who’d rather ride.</p><p>If dinner is too far to walk, consider a short procession followed by a ride, or have the band lead guests into the reception.</p>${row(map, reception)}`,
      ) +
      entry(
        'band',
        'Find your band',
        `<p>Local musicians such as <a href="https://neworleanskinfolk.com/cpt_news/questions-answers/">Kinfolk</a> and <a href="https://panoramalandnola.com/weddings/">Panorama</a> offer wedding second lines.</p><p>For a quote, send the date, start time, route and guest count. Ask about a grand marshal, who handles the permit and what happens if it rains or the ceremony runs late.</p>`,
      ) +
      dateCard(false) +
      entry(
        'permit',
        'For a street procession',
        `<p>New Orleans requires a parade permit, police escort and fees. The route and size of your group affect the cost. Ask for a current quote, especially for 2027, when the City has announced a fee change.</p><ol><li>Gather the date, time, headcount, route description, map and cleanup plan.</li><li>Start the master application and Supplement C. Follow the <a href="${permits}">City checklist</a> for any additional forms.</li><li>Keep a copy of each approval and confirm who will meet the band. Wait for the approved route before sending it to your guests.</li></ol>${btn('https://onestopapp.nola.gov/', 'Visit One Stop')}`,
      ) +
      entry(
        'crossing',
        'Crossing St. Charles?',
        `<p>There’s an extra step if the procession crosses the streetcar tracks or comes within 15 feet of a track’s centerline. RTA requires its own right-of-way application, separate from the City permit.</p><p>Send your route to <a href="mailto:ROWpermits@rtaforward.org">RTA’s permit team</a> early. If the weather turns, check with your band, venue and the City about moving the music indoors and any cancellation deadlines.</p>${link(tracks, 'RTA crossing requirements')}`,
      ) +
      more([streetcar, reception], credit(false)),
  )
  page(
    'weddings/streetcar-rental',
    'Private Streetcar Rental for New Orleans Weddings',
    'A streetcar of your own',
    'St. Charles Avenue',
    'streetcar',
    'The New Orleans Regional Transit Authority (RTA) offers private rides on the St. Charles line. You’ll need a date, pickup stop and destination.',
    row(btn('#date-check', 'Check your date'), link(apply, 'RTA request form')),
    dateCard(true) +
      entry(
        'price',
        'What does it cost?',
        `<p>RTA lists a starting price of <b>$1,000</b> for one point-to-point ride. If you’d like a return trip or more than one car, ask for a quote for each leg.</p><p>The charter page specifies green cars on the St. Charles line. The form also lists other lines, so confirm the route with RTA before making plans. The date is reserved once RTA confirms availability and receives your agreement and full payment.</p>${link(rta, 'Official rates and terms')}`,
      ) +
      entry(
        'stops',
        'Choose two stops',
        `<p>Walk from church to your proposed stop and from the last stop to the reception. Confirm the stops, travel time, direction and capacity per car with RTA.</p><h3>Accessibility</h3><p>Only some green cars are accessible, and the cars don’t have air conditioning. Confirm an accessible car and both boarding points. You can ask about Napoleon and St. Charles, stop 233, and arrange a backup ride for anyone who needs one.</p>${row(map, link('https://www.norta.com/ride-with-us/know-before-you-go/transit-accessibility/accessibility-for-riders', 'RTA accessibility'))}`,
      ) +
      entry(
        'request',
        'Have these details handy',
        `<ul><li>Your date, contact details, group size and number of cars requested.</li><li>Pickup and destination stops, departure time and when guests need to arrive.</li><li>Mobility needs, any return trip and a person who can gather the group on the day.</li></ul>${btn(apply, 'Request a charter from RTA')}`,
      ) +
      entry(
        'day',
        'Leave time for portraits',
        `<p>Finish your pictures before gathering at the stop. RTA gives the car only <b>five minutes</b> to wait. A missed pickup can mean losing the entire payment. Ask a friend to count everyone and share a backup ride plan.</p><p>RTA permits nonalcoholic drinks in paper or plastic containers. For inside decorations, check with RTA in advance and use string to attach them.</p>${row(link('https://www.norta.com/ride-with-us/service-alerts', 'Service alerts'), link('/welcome#arrival', 'Getting to church'))}`,
      ) +
      more([parade, stays], credit(true)),
  )
  const venuePlans = {
    1: 'The private dining room seats 18. The St. Charles porch holds 55 seated or 60 for a buffet or reception. Check minimums and whether the porch is private.',
    2: 'The front patio seats 30, the main dining room and back deck seat 36, and the backyard and pool deck hold 125 standing. Confirm indoor capacity for rain.',
    4: 'Book individual rooms downstairs or the full hotel, including the patio and porch. The full property lists up to 350 guests. Ask for a seated floor plan.',
    7: 'Use the floor plan and virtual tour to check space for the band, dancing and guest drop-off on Napoleon Avenue.',
    8: 'For a garden reception, confirm indoor seating in case of rain, vendor access and the last shuttle pickup.',
  }
  const hotelPlans = {
    2: 'The Chloe has 14 guest rooms and offers wedding buyouts with private event space.',
    3: 'This bed and breakfast is just off the avenue. Check the stairs to individual rooms, minimum stay and late arrival options.',
    4: 'For a larger group, ask about splitting a room block with its sister property, Hotel Henrietta.',
    5: 'Rooms with two double beds include a mobility-accessible option.',
    6: 'Near St. Charles Inn on the same stretch of the avenue, an option if your guests need a second hotel close by.',
  }
  function placesList(info, hotel) {
    return places
      .filter((p) => info[p.id])
      .sort((a, b) => a.miles - b.miles)
      .map((p) => {
        const copy = info[p.id],
          type = hotel ? 'hotel' : 'venue'
        const dir =
          'https://www.google.com/maps/dir/?api=1&amp;origin=' +
          encodeURIComponent((hotel ? p : places[0]).address) +
          '&amp;destination=' +
          encodeURIComponent((hotel ? places[0] : p).address)
        return entry(
          'place-' + p.id,
          p.name,
          `<p class="kicker">${p.miles.toFixed(2)} mi · ${p.address.split(',')[0]}</p><p>${copy}</p>${row(link(p.source, hotel ? 'Hotel details' : 'Venue details'), link(dir, hotel ? 'To the church' : 'From the church'), link('/weddings/guide?' + type + '=' + p.id + '#timing', 'Add to wedding plan'))}`,
        )
      })
      .join('')
  }
  const note = `<p class="caption dateline">Distances are straight lines from church. Follow the directions link for the actual route.</p>`
  page(
    'weddings/reception-venues',
    'Wedding Reception Venues Near St. George’s New Orleans',
    'Where to celebrate',
    'Uptown reception venues',
    'ceremony',
    'Compare five reception and rehearsal dinner venues within a mile of St. George’s.',
    row(btn('#compare', 'Compare spaces'), map),
    `<section id="compare"><h2>How many are coming?</h2><p>Compare five layouts at Superior Seafood and The Chloe. Ask the other three venues about capacity for your setup.</p>
 <div class="bar guestcount" hidden><label>Guests<input type="number" min="1" max="9999" step="1" placeholder="Your count" id="headcount"></label><label>Format<select id="layout"><option value="0">Seated dinner</option><option value="1">Standing reception</option></select></label></div>
 <div id="matches" role="status"></div>
 <div class="venuegrid"><table><thead><tr><th>Space</th><th>Seated</th><th>Standing</th></tr></thead><tbody>
 ${[
   [1, 'Private dining room', 18, 18],
   [1, 'St. Charles porch', 55, 60],
   [2, 'Front patio', 30, 40],
   [2, 'Main dining room & back deck', 36, 50],
   [2, 'Backyard & pool deck', null, 125],
 ]
   .map(
     ([id, name, d, s]) =>
       `<tr data-seats="${d || ''}" data-standing="${s}"><th scope="row"><a href="#place-${id}">${places[id].name}</a><br>${name}</th><td>${d || 'Ask'}</td><td>${s}</td></tr>`,
   )
   .join('')}
 </tbody></table></div><p class="caption dateline">“Ask” means we couldn’t verify capacity for that layout. ${link('#place-4', 'Explore other options')}</p>${note}</section>` +
      placesList(venuePlans, false) +
      entry(
        'quotes',
        'Compare the whole quote',
        `<p>For the same guest count and hours, request the room fee, food and beverage minimum, tax, service charges, rentals, staffing and overtime. Ask how many people can eat indoors if it rains and whether there’s a step-free way from the drop-off to the tables.</p>${link('/event-space', 'Ask about space at St. George’s')}`,
      ) +
      more([stays, parade, streetcar]),
  )
  page(
    'weddings/hotels',
    'Hotels Near St. George’s on St. Charles Avenue',
    'Where guests can stay',
    'Wedding weekend hotels',
    'arrival',
    'Compare five places to stay near St. George’s and get directions from each hotel to the church.',
    row(btn('/weddings/guide#nearby', 'Open the map'), link('#block', 'Room blocks')),
    entry(
      'block',
      'Before you hold a block',
      `<p>Estimate rooms per night. Ask whether you’ll owe anything for unused rooms, and get the rate with taxes and fees, minimum stay, booking deadline and cancellation terms in writing.</p>
      <p>Check accessible rooms, parking and early bag drop. Share the booking link and cutoff date with guests.</p>${note}`,
    ) +
      placesList(hotelPlans, true) +
      more([reception, streetcar]),
  )
}
