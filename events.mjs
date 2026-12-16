// The directory, room pages and inquiry suggestions share the same list of occasions.
const rooms = [
  {
    id: 'sanctuary',
    name: 'Sanctuary',
    photo: 'singers',
    cover: 'rafters',
    intro:
      'Our upstairs sanctuary seats up to 300 for worship. We also welcome inquiries about concerts, recitals and talks.',
    setup:
      'For performances, seating depends on the space your musicians and instruments need. Include a stage layout if you have one.',
    example:
      'Planning a reception after the concert? You can request the sanctuary for music and the parish hall downstairs for refreshments.',
    related: ['/event-space/parish-hall', 'Explore the parish hall'],
    ideas: [
      [
        'concerts',
        'Concerts & recitals',
        'Include the number of performers, instruments and time needed for rehearsal or a sound check.',
        'Ensemble size, instruments, rehearsal and sound needs',
      ],
      [
        'talks',
        'Talks & lectures',
        'How many speakers will need microphones? Include time for audience questions or refreshments downstairs.',
        'Speakers, microphones, audience questions and refreshments',
      ],
      [
        'ceremonies',
        'Services & ceremonies',
        'For a blessing or memorial, tell us who you’d like to take part. A priest can help plan the service.',
        'Occasion, participants and music',
        ['/weddings', 'Planning a wedding'],
        ['/funerals', 'Planning a funeral'],
      ],
    ],
  },
  {
    id: 'parish-hall',
    name: 'Parish hall',
    photo: 'neighbors',
    cover: 'cafe',
    intro:
      'Our downstairs hall hosts meals, meetings and family celebrations. The elevator connects it to the sanctuary.',
    setup:
      'We’ll check the layout against your guest count. Include space for a buffet, presentation, dancing or children’s activities.',
    example:
      'Let us know if food will arrive ready to serve or if you’ll need the kitchen for cooking and cleanup.',
    related: ['/event-space/kitchen', 'Explore the kitchen'],
    ideas: [
      [
        'suppers',
        'Parish dinners & community suppers',
        'Who will cook? Will everyone sit down together or arrive throughout the evening?',
        'Serving style, cooks, volunteers and cleanup',
      ],
      [
        'memorials',
        'Memorial receptions & funeral meals',
        'Call even if you don’t know the time or guest count yet. We can help with the funeral and meal or just the meal.',
        'Service location, approximate timing and help your family needs',
        ['/funerals', 'Talk with the parish about a funeral'],
      ],
      [
        'retreats',
        'Church retreats & catered lunches',
        'Include group sizes, lunch plans and any time you’d like in the sanctuary.',
        'Session times, group sizes, lunch and worship plans',
      ],
      [
        'meetings',
        'Nonprofit meetings & luncheons',
        'For recurring meetings, include your preferred day, frequency and table layout.',
        'Seating, presentation needs, meals and recurring dates',
      ],
      [
        'offsites',
        'Team off-sites & workshops',
        'Include setup time, breakout groups, equipment and meal deliveries.',
        'Breakout groups, equipment, deliveries and setup time',
      ],
      [
        'celebrations',
        'Showers, birthdays & anniversaries',
        'Let us know if you need tables for gifts and cake or space for family photos.',
        'Tables, decorations, food, music and time to set up',
      ],
      [
        'receptions',
        'Receptions & fundraisers',
        'Specify seated or standing, and mention plans for tickets, a bar, music or dancing.',
        'Seated or standing, catering, alcohol, tickets and music',
        ['/weddings/reception-venues', 'Compare nearby reception venues'],
      ],
    ],
  },
  {
    id: 'kitchen',
    name: 'Commercial kitchen',
    photo: 'kitchen',
    cover: 'team',
    intro:
      'Dragon Café volunteers cook Sunday breakfast here. We also consider requests for classes, catering and food businesses.',
    setup:
      'We’ll review your schedule around parish meals and check equipment, storage, permits and insurance for your use.',
    example:
      'For a business inquiry, include your business name, a typical batch size and any licensing deadlines. Please wait for written approval before listing St. George’s as your business address or commissary.',
    related: ['/outreach-ministries', 'Meet the Dragon Café volunteers'],
    ideas: [
      [
        'classes',
        'Cooking classes & workshops',
        'Include the recipe, number of cooks and whether you need demonstration space, hands-on stations or seating for a tasting.',
        'Menu, hands-on stations, equipment and tasting plans',
      ],
      [
        'onsite',
        'Food for an event here',
        'What arrives ready to serve? What needs refrigeration, heating or cooking? Include your caterer’s arrival time.',
        'Caterer, delivery time, food preparation and cleanup',
        ['/event-space/parish-hall', 'Explore the parish hall'],
      ],
      [
        'caterers',
        'Hourly kitchen rental for caterers',
        'For one shift or recurring hours, include your menu, crew, equipment and plans for cooling, packing and transport.',
        'Prep shifts, crew, menu, equipment and transport',
      ],
      [
        'food-trucks',
        'Food truck commissary inquiries',
        'List the services you need, including prep, storage, dishwashing, water and waste disposal.',
        'Truck type, visit frequency, water, waste, storage and washing',
      ],
      [
        'meal-prep',
        'Meal prep, baking & packaged foods',
        'Include your batch size, packaging, sales locations and cold or dry storage needs between shifts.',
        'Products, batch size, packaging, storage and delivery plans',
      ],
    ],
  },
]

export function registerEvents({
  page,
  photo,
  link,
  btn,
  row,
  entry,
  arrow,
  inquiry,
  parking,
  familyArrival,
}) {
  const base = '/event-space'
  const path = (room) => base + '/' + room.id
  const shortcuts = rooms.map((room) => `<a href="#${room.id}">${room.name}</a>`).join('')
  const directory = rooms
    .map(
      (room) => `<article id="${room.id}">
    <a class="room-cover" href="${path(room)}">${photo(room.photo)}<h3>${room.name} ${arrow}</h3></a>
    <ul>${room.ideas.map(([id, name]) => `<li><a href="${path(room)}#${id}">${name}</a></li>`).join('')}</ul>
  </article>`,
    )
    .join('')
  const arrival = entry(
    'arrival',
    'Getting here',
    `<p>Look for the red sign at 4600 St. Charles Avenue, at Cadiz. The elevator connects the hall and sanctuary.</p>
    <p>${parking} ${familyArrival}</p>${row(link('/welcome#arrival', 'Map and entrance'), link('/upcoming-events', 'Parish calendar'))}`,
  )
  const form = (room) =>
    inquiry(false, {
      rooms: rooms
        .map(
          (r) =>
            `<label><input type="checkbox" name="Space" value="${r.name}"${r === room ? ' checked' : ''}>${r.name}</label>`,
        )
        .join(''),
      ideas: rooms
        .flatMap((r) => r.ideas.map(([, name]) => `<option value="${name}"></option>`))
        .join(''),
    })
  page(
    'event-space',
    'Events & Gatherings | St. George’s New Orleans',
    'Events &amp; Gatherings',
    'Uptown New Orleans',
    'courtyard',
    'Choose a space on St. Charles Avenue for your concert, family celebration, meeting or cooking class.',
    row(btn('#spaces', 'Explore the spaces'), link('#inquire', 'Start an inquiry')),
    `<section id="spaces"><h2>What are you planning?</h2><nav class="room-shortcuts" aria-label="Jump to a space">${shortcuts}</nav><div class="event-rooms">${directory}</div></section>` +
      entry(
        'meetings',
        'One room or several?',
        `<p>You can request the sanctuary, parish hall and kitchen together. Include setup and cleanup time.</p>
       <p id="receptions">For receptions, tell us the guest count, whether guests will sit or stand, and who’s providing food.</p>
       ${row(link('/weddings', 'Wedding ceremonies'), link('/funerals', 'Funeral arrangements'))}`,
      ) +
      form() +
      arrival,
  )
  for (const room of rooms) {
    const ideas = room.ideas
      .map(
        ([id, name, copy, hint, ...related]) =>
          `<article id="${id}"><h3>${name}</h3><p>${copy}</p>${row(
            `<a class="textlink" href="#inquire" data-occasion="${name}" data-hint="${hint}" aria-label="Start an inquiry about ${name}">Start an inquiry ${arrow}</a>`,
            ...related.map((args) => link(...args)),
          )}</article>`,
      )
      .join('')
    page(
      'event-space/' + room.id,
      room.name + ' | St. George’s New Orleans',
      'The ' + room.name.toLowerCase(),
      'Events &amp; Gatherings',
      room.cover,
      room.intro,
      row(btn('#inquire', 'Start an inquiry'), link(base, 'All spaces')),
      `<section class="event-ideas" id="setup"><div><h2>${room.id === 'kitchen' ? 'Kitchen access' : 'Planning your gathering'}</h2>
        <p>${room.setup}</p>${photo(room.photo)}<p>${room.example}</p>${link(...room.related)}</div>
        <div>${ideas}</div></section>` +
        form(room) +
        arrival,
    )
  }
}
