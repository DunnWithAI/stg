import { registerEvents } from './events.mjs'
import { canons, marriageService, registerWeddingResources, weddingLibrary } from './wedding-resources.mjs'
import { registerFamilyResources, faithLibrary } from './family-resources.mjs'
import { transformGuide } from './planner.mjs'
import { communion, dress, familyForm, parking, questions, sunday, team } from './visit.mjs'
import { registerWeddingPages, planningPaths } from './weddings.mjs'
import { readFileSync } from 'node:fs'
export const maps =
  'https://www.google.com/maps/search/?api=1&amp;query=4600+St+Charles+Avenue+New+Orleans+LA+70115'
export const email = 'coordinator@stgeorge-nola.org'
export const phone = '<a href="tel:+15048992811">(504) 899-2811</a>'
export const live = 'https://www.facebook.com/StGeorgeNOLA/live_videos'
export const calendar =
  'https://calendar.google.com/calendar/embed?ctz=America%2FChicago&amp;mode=AGENDA&amp;showTitle=0&amp;showCalendars=0&amp;src=MGM3MmpuajhzbWZkNGVra3Zrdjd0ZmhzODhAZ3JvdXAuY2FsZW5kYXIuZ29vZ2xlLmNvbQ'
export const arrow =
  '<svg class="arrow" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 12h19m-7-7 7 7-7 7"/></svg>'
export const link = (path, label, cls = 'textlink') =>
  `<a class="${cls}" href="${path}">${label}${arrow}</a>`
export const btn = (path, label) => link(path, label, 'btn')
const mail = (label, subject, address = email) =>
  link('mailto:' + address + '?subject=' + encodeURIComponent(subject), label)
const lauren = 'lauren@stgeorge-nola.org'
const pics = {
  lauren: 'Lauren Dunn, youth coordinator at St. George’s',
  arrival:
    'Brick arches, wooden doors and the red St. George’s sign under the oaks at St. Charles and Cadiz',
  streetcar: 'A green streetcar running along St. Charles Avenue under the live oaks',
  'second-line': 'Musicians of the We Are One Brass Band in a New Orleans procession',
  tower: 'The brick tower of St. George’s framed by oak branches',
  glass: 'Colorful stained glass at St. George’s',
  choristers: 'Children in red and white choir robes smiling together',
  kitchen: 'A volunteer making breakfast in the parish kitchen',
  ashes: 'A priest in purple with ashes for Ash Wednesday',
  choir: 'The parish choir gathered at the altar',
  neighbors: 'Parishioners talking over coffee',
  rafters: 'The congregation beneath the timber roof',
  font: 'The baptismal font at the head of the aisle',
  vows: 'Wedding vows in the light of the sanctuary windows',
  ceremony: 'A wedding party gathered before the altar',
  garden: 'Newlyweds in the church garden',
  couple: 'Two grooms exchanging vows at St. George’s',
  singers: 'Singers beside the piano',
  organist: 'Playing the organ at St. George’s',
  organ: 'The organ manuals in black and white',
  team: 'Volunteers gathering in the kitchen',
  cafe: 'Volunteers serving a meal',
  courtyard: 'The courtyard in dappled light',
  gate: 'An open gate on the parish grounds',
  altar: 'A priest facing the altar',
  sanctuary: 'The golden altar and stained glass windows of St. George’s',
  'pageant-manger': 'A baby wrapped in white blankets in the Christmas pageant manger',
  'pageant-king': 'A child ready for the pageant in a gold crown and purple robe',
  'pageant-angels': 'Children dressed as angels stand behind a shepherd in the Christmas Eve pageant',
  archive: 'A historic photograph of the church on St. Charles Avenue',
  george: 'The window telling the story of St. George',
  plans: 'An architectural drawing of the church façade',
  school: 'An early photograph of the schoolchildren',
  window: 'The colored glass glowing in the dark church',
  table: 'An open book and chalice seen from the altar',
  nave: 'Stained glass windows beneath the timber roof',
  porch: 'Musicians playing together outdoors',
}
export function photo(id, priority = false, cls = '') {
  if (!pics[id]) throw Error(id)
  return `<img class="${cls}" alt="${pics[id]}" src="/assets/${id}.webp" srcset="/assets/${id}-sm.webp 750w, /assets/${id}.webp 1500w" sizes="${priority ? '100vw' : '(max-width: 760px) 100vw, 50vw'}" ${priority ? 'fetchpriority="high"' : 'loading="lazy"'}>`
}
const entry = (id, h, p) =>
  `<section class="entry" ${id ? 'id="' + id + '"' : ''}><h2>${h}</h2><div>${p}</div></section>`
const row = (...links) => `<div class="links">${links.join('')}</div>`
const readGuide = (name) =>
  readFileSync('guides/' + name + '.html', 'utf8')
    .replaceAll('https://www.stgeorge-nola.org/', '/')
    .replace(/<p class="kicker">\d+ &nbsp; \/ &nbsp; /g, '<p class="kicker">')
const family = readGuide('families')
const section = (id) => family.match(new RegExp('<section[^>]*id="' + id + '">[\\s\\S]*?</section>'))[0]
const practices =
  section('practice')
    .replace('<p>Choose something you already do together. These are original suggestions for home use. You can start tonight.</p>', '')
    .replace('Pick one small practice', 'Prayers for home and church') +
  family.slice(family.indexOf('<script>')).replace(
    "show('supper');",
    `function fromHash(){show([...buttons].some(b=>b.dataset.key===location.hash.slice(1))?location.hash.slice(1):'supper')}
fromHash();addEventListener('hashchange',fromHash);`,
  )
const guide = readGuide('wedding')
  .split('<nav>')[1]
  .replace('id="nearby">', 'id="nearby"><h2>Hotels and reception spaces</h2>')
  .replace(
    'input.oninput=',
    `input.min=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Chicago'}).format(new Date()); input.oninput=`,
  )
  .replace(
    'Use a date between December 14, 2026 and December 31, 2099.',
    'Choose today or a future date through 2099.',
  )
const weddingLinks = planningPaths
  .map(
    ([path, name, desc, pic]) =>
      `<a href="/weddings/${path}">${photo(pic)}<div><h3>${name} ${arrow}</h3><p>${desc}</p></div></a>`,
  )
  .join('')
const planningIntro = `<section id="weekend"><h2>Plan your wedding weekend</h2>${row(link('/weddings/guide#nearby', 'Neighborhood map'), link('/weddings/guide#timing', 'Wedding planner'))}<div class="planning-links">${weddingLinks}</div></section>`
const familyArrival =
  'Park your stroller or wagon downstairs or take it upstairs in the elevator.'
const guestArrival =
  'Look for the red sign at Cadiz Street. The St. Charles Avenue entrance has an elevator.'
const slimGuide = guide
  .replaceAll(
    '4600 St. Charles Avenue. Ask the coordinator about your date, the time and your guest count. Confirm the guest entrance and drop-off before sharing directions.',
    guestArrival,
  )
  .replace(
    'From the hotel to the reception</h2>',
    'From the hotel to the reception</h2><p><a href="/welcome#arrival">Church map, entrance and elevator information</a></p>',
  )
  .replace('Start inquiries (8 weeks)', 'Start planning transport (8 weeks)')
  .replace(
    /<section id="ceremony">[\s\S]*?<section id="timing">/,
    `<section id="ceremony" class="grid feature">${photo('vows')}<div><h2>Getting married at St. George’s</h2><p>The sanctuary seats up to 300. The starting fee for visiting couples includes the church, organist and wedding coordinator.</p>${row(link('/weddings#fees', 'Fees and seating'), link('/weddings#inquire', 'Ask about a date'))}</div></section><section id="timing">`,
  )
  .replace(
    /<section id="parade">[\s\S]*?<section id="guest">/,
    `<section class="grid feature" id="parade">${photo('second-line')}<div><h2>Follow the band</h2><p>Find a brass band and check the permit requirements for your route from St. Charles and Cadiz.</p>${link('/weddings/second-line', 'Plan a wedding second line')}</div></section>
<section class="grid feature" id="charter">${photo('streetcar')}<div><h2>Ride down St. Charles</h2><p>Check charter prices, available stops and blackout dates before you book.</p>${link('/weddings/streetcar-rental', 'Rent a private streetcar')}</div></section><section id="guest">`,
  )
  .replace(
    'Hotels and reception spaces</h2>',
    `Hotels and reception spaces</h2><p>${link('/weddings/hotels', 'Compare hotels')} &nbsp; ${link('/weddings/reception-venues', 'Compare reception venues')}</p>`,
  )
export const pages = {}
function page(slug, title, h, group, pic, desc, actions, html) {
  pages['/' + slug] = { title, h, group, pic, desc, actions, html }
}
const visit = link('/welcome', 'Plan your visit'),
  kids = link('/children-and-youth', 'Bring the kids'),
  explore = link('/explore-episcopal', 'Explore Episcopal faith'),
  events = link('/upcoming-events', 'Parish calendar'),
  office = mail('Email the office', 'A question for St. George’s')
const arrive = btn(maps, 'Get directions'),
  music = link('/choirs', 'Join a choir'),
  serve = link('/serve-on-sundays', 'Serve on Sundays')
const locator = `<svg class="streetmap" role="img" aria-label="St. George’s is on the river side of St. Charles Avenue at Cadiz Street, between Valence and Cadiz, two blocks from Napoleon Avenue." viewBox="0 0 610 396" xmlns="http://www.w3.org/2000/svg">
<rect width="610" height="396" fill="#dfe8d7"/>
<g transform="rotate(-5 305 198)">
<path stroke="#fffdf6" stroke-width="22" d="M-30 34H660M-30 358H660M89 -35V440M213 -35V440M333 -35V440"/>
<path stroke="#fffdf6" stroke-width="53" d="M462 -32V446"/>
<path stroke="#c0d2ae" stroke-width="13" d="M462 -32V446"/>
<path stroke="#fffdf6" stroke-width="62" d="M-34 171H663"/>
<path stroke="#e8b257" stroke-width="9" d="M-34 171H663"/>
<g font-family="DM, sans-serif" fill="#215348" text-anchor="middle" font-size="17" font-weight="600">
<text transform="translate(95 93) rotate(-90)">Valence St</text>
<text transform="translate(219 93) rotate(-90)">Cadiz St</text>
<text transform="translate(339 93) rotate(-90)">Jena St</text>
<text transform="translate(468 270) rotate(-90)" stroke="#fffdf6" stroke-width="6" paint-order="stroke">Napoleon Ave</text>
<text x="280" y="40">Carondelet St</text><text x="306" y="364">Prytania St</text>
<rect x="144" y="145" width="270" height="52" fill="#fffdf6" rx="6"/>
<text x="279" y="179" font-size="25" font-weight="700">St. Charles Ave</text>
</g>
<path d="M185 216c-6 0-10 4-10 10s10 16 10 16 10-10 10-16-4-10-10-10Z" transform="rotate(180 185 229)" fill="#993f25"/><circle cx="185" cy="232" r="4" fill="#fffcf2"/>
<path d="M184 244v27l-32 17" fill="none" stroke="#993f25" stroke-width="2"/>
<rect x="26" y="286" width="258" height="58" rx="5" fill="#07483e"/>
<text fill="#fff8e7" x="155" y="324" font-family="Newsreader,serif" font-size="31" text-anchor="middle">St. George’s</text>
</g><g fill="#174c43" text-anchor="middle"><path d="M561 40l-10 36 10-6 10 6Z"/><text x="561" y="33" font-size="17" font-weight="700">N</text></g></svg>`
const landmarks = [
  [
    'The back of the church',
    'The stone baptismal font is near the back. Pick up coloring sheets here on your way to the pew.',
  ],
  [
    'A place in the pews',
    'Sit wherever you like. Kids can stay with you or get up to explore the pray-ground.',
  ],
  [
    'Up by the altar',
    'The pray-ground has books and toys. At Communion, children can gather around the altar to see the bread and cup.',
  ],
]
const inside = `<section id="inside" class="orient"><h2>What you’ll see inside</h2><p>Choose a number on the photo to look around.</p>
<div class="orient-grid"><div class="photomap">${photo('font')}${landmarks.map(([label], i) => `<button class="point pt${i}" aria-label="${i + 1}. ${label}" aria-controls="landmark${i}" data-place="${i}" aria-pressed="${i === 0}">${i + 1}</button>`).join('')}</div>
<div class="stops">${landmarks.map(([name, desc], i) => `<details id="landmark${i}" ${i === 0 ? 'open' : ''}><summary><span>${i + 1}</span>${name}</summary><p>${desc}</p></details>`).join('')}</div></div>
<div class="downstairs"><div><h3>Downstairs with the kids</h3><p>The nursery and Sunday school meet in the undercroft, our downstairs space. You’re welcome to stay with your child.</p><p>Sunday school children come upstairs just before Communion and usually receive together.</p>${kids}</div>${photo('neighbors')}</div></section>`
const findingUs = `<section id="arrival" class="orient"><div class="orient-grid"><div><h2>Look for our red sign</h2>
<p>Look for the red St. George’s sign beside the brick arches at <b>St. Charles Avenue and Cadiz Street</b>.</p>
<p>4600 St. Charles Avenue<br>New Orleans, LA 70115</p>
${row(link(maps, 'Google Maps'), link('https://maps.apple.com/?daddr=4600+St+Charles+Ave,+New+Orleans,+LA+70115', 'Apple Maps'))}</div>
<figure>${locator}<figcaption>Neighborhood guide · St. Charles Avenue, Uptown</figcaption></figure></div>
<div class="arrive-details" id="parking"><h3>Parking and drop-off</h3><p>${parking} Check the signs on your block for temporary restrictions.</p><p>The St. Charles streetcar runs right by the church. ${link('https://www.norta.com/ride-with-us', 'Plan your trip with RTA')}</p></div>
<div class="access" id="elevator"><h3>Elevator, strollers and wagons</h3><p>The elevator entrance is on St. Charles Avenue. Worship is upstairs. The nursery, Sunday school and coffee hour are downstairs.</p><p>${familyArrival}</p></div></section>`

page(
  'welcome',
  'Visit St. George’s | Sunday Worship in New Orleans',
  'Your first Sunday',
  'Visit St. George’s',
  'arrival',
  'We’ll greet you at the door and give you a bulletin so you can follow along. Come as you are. Kids are welcome at both services.',
  row(
    btn('#arrival', 'Map & parking'),
    link('#inside', 'Take a look inside'),
    link('#elevator', 'Elevator & strollers'),
  ),
  entry(
    'sunday',
    'Which service?',
    `${sunday}<p>The 8 am service is quiet. At 10:30 we sing together, and the nursery and Sunday school are open downstairs. No registration needed.</p>${row(kids, link(live, 'Watch on Facebook'))}`,
  ) +
    findingUs +
    questions +
    inside +
    entry(
      'worship',
      'Follow along',
      `<p>We hear Scripture and a sermon, pray and greet one another at the Peace. During the Eucharist, we give thanks and share bread and wine.</p><p>${communion}</p>${row(explore, link('/faith-at-home/episcopal-basics', 'Words you’ll hear in church'))}`,
    ) +
    entry(
      'welcome',
      'Who belongs here?',
      `<p>Whether you’ve been coming to church for years or you’re here for the first time, you’re welcome. That includes LGBTQ+ people and their families.</p>${office}`,
    ),
)
page(
  'children-and-youth',
  'Children & Families | St. George’s New Orleans',
  'Kids belong here',
  'Families',
  'choristers',
  'We’re a non-shushing church. Your child can laugh, ask a question, or need a good cry. We’re glad you’re here.',
  row(
    btn('#sunday', 'Sunday with kids'),
    link('#teachers', 'Who’s downstairs?'),
    link('/welcome#arrival', 'Map & parking'),
  ),
  entry(
    'sunday',
    'Sunday at 10:30',
    `<p>${dress} No registration needed. Running late? Come on in. Worship lasts about an hour, followed by coffee and treats downstairs.</p>
    <h3>Stay together upstairs</h3><p>Pick up coloring sheets at the back, find puzzles by the choir or play with the books and toys in the pray-ground near the altar.</p>
    <p>If your toddler needs a break, the stairs and elevator both go downstairs.</p>
    <h3>Try the nursery or Sunday school</h3><p>Join us downstairs just before 10:30. Stay with your child as long as you like. Sunday school children return before Communion and usually receive together.</p>
    <h3>Bringing a stroller or wagon?</h3><p>Come in from St. Charles Avenue. ${familyArrival}</p>${row(btn('/welcome', 'Plan your visit'), link('/welcome#inside', 'Take a look inside'))}`,
  ) +
    team(photo) +
    entry(
      'participate',
      'A part of their own',
      `<p>Our seasonal children’s choir is for grades 1–5. Older children can learn to carry the cross and help at the altar during the 10:30 service.</p>
      <p>On <a href="/christmas-eve">Christmas Eve</a>, kids of all ages can join our Nativity pageant without a rehearsal.</p>${row(music, serve, link('/outreach-ministries#families', 'Serve together'))}`,
    ) +
    entry(
      'home',
      'Between Sundays',
      `<p>Try a prayer at supper or explore the stained glass with your child.</p>${row(link('/faith-at-home', 'Faith at home'), link('/st-georges-history#look', 'Find the dragon'), link('/baptisms-and-confirmations', 'Baptism and confirmation'))}`,
    ) +
    entry(
      'regional',
      'Camps, retreats and volunteering',
      `<p>Teens in grades 10–12 can join <a href="https://www.edola.org/youth/">Happening</a>, a retreat led by young people in the Diocese of Louisiana.</p>
      <p>For summer camp in Pollock, Louisiana, see <a href="https://camphardtner.org/announcing-the-2027-summer-schedule/">Camp Hardtner’s 2027 dates</a>, <a href="https://camphardtner.org/summer-camp/before-registering/">registration</a> and <a href="https://camphardtner.org/summer-camp/summer-camp-scholarships/">scholarships</a>.</p>
      <p>Closer to home, families can garden at Okra Abbey or help at Second Harvest. ${link('/faith-at-home/serving', 'Volunteer ages and shifts')}</p>`,
    ) +
    familyForm,
)
page(
  'explore-episcopal',
  'Exploring the Episcopal Church | St. George’s',
  'Curious about faith?',
  'The Episcopal Church',
  'table',
  'Explore what Episcopalians believe, what happens on Sunday and how to join St. George’s.',
  row(btn('/welcome', 'Visit on Sunday'), link('#worship', 'How worship works')),
  section('belief')
    .replace('<p class="kicker">If church is new or familiar</p>', '')
    .replace('One way into the tradition is through its shared prayers. ', '')
    .replace(' Ask about the community’s practices before assuming they match your previous parish.', '')
    .replace(' Bring one question with you.', '')
    .replace(
      /Who can receive Communion\?<\/summary>[\s\S]*?<\/details>/,
      `What do I do at Communion?</summary>${communion} Children are welcome to gather around the altar and watch.</details>`,
    )
    .replace(
      'St. George’s describes its welcome in the <a href="/welcome">parish’s own words</a> and explicitly welcomes LGBTQ+ couples for',
      'Yes. Read <a href="/welcome#welcome">our welcome</a>. We also celebrate LGBTQ+ couples in',
    ) +
    entry('worship', 'What happens on Sunday?',
      `<p>Choose the quiet 8 am service or join us for music at 10:30. The bulletin has the prayers and responses. You can always just listen.</p>
      <p>After the readings, sermon and prayers, we greet each other at the Peace. A wave or “Peace be with you” is fine. Then we gather for Holy Communion.</p>
      <h3>With children</h3><p>Kids can sit with you or play near the altar. At 10:30, the nursery and Sunday school meet downstairs. You’re welcome to stay with your child. ${familyArrival}</p>
      ${row(link('/welcome#arrival', 'Map and entrance'), kids, link('/upcoming-events', 'Parish calendar'))}`) +
    section('join'),
)
page(
  'faith-at-home',
  'Faith at Home | Episcopal Prayers & Family Activities',
  'Faith at home',
  'For the whole family',
  'courtyard',
  'Find a prayer for bedtime, a Sunday story to read together or a way to answer a child’s question about God.',
  row(btn('#practice', 'Try a prayer'), link('#questions', 'Big questions')),
  faithLibrary +
    practices +
    entry('questions', '“How do I know God hears me?”',
      `<p>Start with “What made you wonder about that today?” Your child might be curious about prayer, or sad that something they prayed for didn’t happen.</p>
      <p>It’s okay to say “I wonder about that too.” You can sit quietly or pray together.</p>
      ${link('/faith-at-home/questions', 'More questions kids ask')}`) +
    entry(
      'more',
      'Keep exploring',
      row(explore, kids, link('/children-and-youth#regional', 'Camps and retreats')),
    ),
)
page(
  'baptisms-and-confirmations',
  'Baptism & Confirmation | St. George’s New Orleans',
  'Baptism and confirmation',
  'Life in Christ',
  'font',
  'Thinking about baptism for yourself or your child? A priest will help you prepare and choose a date.',
  mail('Talk with us about baptism', 'Baptism', lauren),
  entry(
    'baptism',
    'At the font',
    `<p>In baptism, water and prayer mark our welcome into the life of Christ and the Church. The congregation promises to help the person being baptized grow in faith. For a baby or young child, parents and sponsors make promises on the child’s behalf.</p><p>For a family traveling to New Orleans, confirm the service date before booking travel.</p><h3>Who should we choose as godparents?</h3><p>Choose people who will pray with your child and listen to their questions as they grow. Bring their names to your meeting with the priest.</p><h3>What will the kids see?</h3><p>Look for the pale stone basin at the back of the church. This is the baptismal font. Together we pray, water is poured, and the whole church welcomes the person being baptized.</p>${kids}`,
  ) +
    entry(
      'confirmation',
      'Making a commitment',
      `<p>At confirmation, a baptized person affirms their faith and receives the laying on of hands by a bishop. If you were baptized or confirmed in another tradition, tell us about that experience. A priest can help you explore confirmation, reception or reaffirmation.</p>${row(mail('Ask about confirmation', 'Confirmation', lauren), explore)}`,
    ),
)
page(
  'becoming-a-member',
  'Joining St. George’s Episcopal Church New Orleans',
  'Finding a church home',
  'Membership',
  'neighbors',
  'You’re welcome to worship, join a class or help serve breakfast before becoming a member.',
  row(visit, mail('Ask about membership', 'Membership', lauren)),
  entry(
    'joining',
    'When you’re ready',
    `<p>If you’re already baptized, tell us where and when, as best you remember. We can talk about enrolling here or transferring from another Episcopal parish. If you haven’t been baptized, bring your questions to a priest. There’s time to decide.</p><h3>What do members do?</h3><p>We worship together, keep learning, serve our neighbors and make an annual pledge to support the parish.</p>${row(link('/baptisms-and-confirmations', 'Baptism and confirmation'), link('/parish-life-ministries', 'Parish life'))}`,
  ),
)

const inquiry = (wedding, choices) => `<section id="inquire" class="grid inquiry"><div><h2>${wedding ? 'Ask about your date' : 'Tell us your plans'}</h2>
${wedding ? '<p>Send your names and preferred date from your email app. We’ll check with the priest and reply about availability. An inquiry doesn’t reserve a date.</p><p>For private questions, please call.</p>' :
  '<p>You can ask about several spaces at once. We’ll check availability, costs and approvals. An inquiry doesn’t reserve a date or authorize kitchen use.</p><p>Call us or send the draft from your email app.</p>'}
<p><a href="mailto:${email}">${email}</a><br>${phone}</p></div>
<form data-subject="${wedding ? 'Wedding inquiry' : 'Event space inquiry'}" hidden>
<label>${wedding ? 'Your names' : 'Name or organization'}<input name="From" maxlength="90" required autocomplete="name"></label>
${wedding ? '<label>Preferred date<input name="Dates" id="preferred-date" type="date" required max="2099-12-31"></label>' :
  `<label>Gathering or kitchen use<input name="Event" maxlength="100" list="occasions" required placeholder="Choose an idea or write your own"></label>
  <datalist id="occasions">${choices.ideas}</datalist>
  <fieldset class="room-options"><legend>Spaces of interest (optional)</legend>${choices.rooms}</fieldset>
  <label>Dates or recurring schedule (optional)<input name="Dates" maxlength="120" placeholder="A date, a season or Thursdays twice a month"></label>`}
<div class="pair"><label>${wedding ? 'Ceremony time' : 'Time and length'}<input name="Time" maxlength="50" placeholder="Optional"></label><label>${wedding ? 'Guests' : 'Guests or crew'}<input type="number" min="1" max="9999" placeholder="Optional" name="Guests"></label></div>
<label>${wedding ? 'Other dates or questions (optional)' : 'Details or questions (optional)'}<textarea name="Details" rows="3" maxlength="450" placeholder="${wedding ? 'Tell us about the service you have in mind or ask about a visit' : 'Setup, access, equipment, food or questions about costs'}"></textarea></label>
<button class="btn">${wedding ? 'Prepare email' : 'Review inquiry'} ${arrow}</button><div class="draft" hidden><p>Nothing has been sent yet. Open your email app or copy the message and send it to ${email}.</p><textarea readonly aria-label="Your inquiry" rows="7"></textarea><div class="links"><a class="action">Open email app</a><button type="button">Copy message</button></div><span role="status"></span></div></form></section>`
const weddingTerms = `<aside id="wedding-terms" aria-labelledby="terms-heading">
  <h3 id="terms-heading">Securing your date</h3>
  <p>Once the priest has approved your wedding and we’ve confirmed availability, a signed agreement and a <b>$500 deposit</b> secure your date. The full deposit counts toward your total.</p>
  <p>Your balance is due <b>60 days before the wedding</b>. For a $3,000 wedding, that leaves $2,500 to pay.</p>
  <p>If you cancel in writing with at least <b>90 days’ notice</b>, we’ll return half your deposit ($250). With less notice, the deposit is nonrefundable.</p>
</aside>`
const weddingNav = `<nav class="wedding-nav" aria-label="Wedding planning">
  <a href="#ceremony">Start<span> here</span></a>
  <a href="#services"><span>The </span>service</a>
  <a href="#fees">Fees <span>&amp; seating</span></a>
  <a href="#wedding-faq">FAQs</a>
  <a href="/weddings/gallery"><span>Wedding </span>photos</a>
</nav>`
const weddingQuestions = [
  ['Do we both have to be Christian?',
    'No. At least one of you must be a baptized Christian. If you come from different faiths, talk with the priest about the traditions you’d like to include.'],
  ['Does our marriage counselor have to be an Episcopal priest?',
    `No. Your officiant can lead the preparation or approve another qualified person, such as a pastor or counselor. <a href="${canons}#Can_I_18_3">Canon I.18.3</a> explains what preparation covers.`],
  ['How many meetings will we need?',
    `There’s no fixed number. Your priest will help you plan the meetings, including which can take place from home. See our <a href="/weddings/destination">guide for out-of-town couples</a>.`],
  ['How far ahead should we get in touch?',
    `Get in touch as soon as you have a date. Tell your officiant at least 30 days before the wedding. <a href="${canons}#Can_I_18_2">Canon I.18.2</a> allows limited exceptions.`],
  ['What if one of us has been married before?',
    `You’re welcome here. If a former spouse is still living, your priest will need the bishop’s consent under <a href="${canons}#Can_I_19_3">Canon I.19.3</a>. Call us early for a private conversation so the priest has time to apply at least 60 days before your wedding. <a href="/weddings/faith-and-remarriage#previous">Read about the diocesan process</a>.`],
  ['What is the Declaration of Intention?',
    `You both sign this statement of lifelong commitment and mutual care. You can <a href="${canons}#Can_I_18_4">read the declaration in Canon I.18.4</a>.`],
  ['What if we’re already married to each other?',
    `After a civil ceremony, you can ask about a blessing of your marriage. For an anniversary, ask about renewing your vows. <a href="/weddings/ceremony#choices">Read more about planning with your priest</a>.`],
  ['Can our own priest take part?',
    'Talk with our rector before inviting a visiting priest. Together you can decide who will lead the service and how your priest can participate.'],
  ['Can we visit the church?',
    `Join us <a href="/welcome">on a Sunday</a> to see the sanctuary and hear the music. For a separate visit, include a few times that work for you when you <a href="#inquire">write to us</a>.`],
]
page(
  'weddings',
  'Church Weddings in New Orleans | St. George’s',
  'Weddings at St. George’s',
  'St. Charles Avenue, New Orleans',
  'vows',
  'We’d be honored to celebrate the sacrament of marriage with you. Our sanctuary seats up to 300. Weddings for visiting couples start at $3,000.',
  btn('#inquire', 'Ask about a date'),
  weddingNav +
    entry(
      'ceremony',
      'Getting married here',
      `<p>You don’t need to be Episcopalian or a member of St. George’s. We welcome LGBTQ+ couples and couples from different faith traditions.</p>
      <ul class="wedding-steps" role="list">
        <li>At least one of you is a baptized Christian.</li>
        <li>Complete premarital counseling with the priest leading your service or someone they approve.</li>
        <li>Tell the priest you plan to marry at least 30 days ahead. Before the wedding, you’ll both sign the Declaration of Intention.</li>
        <li>Bring your <a href="/weddings/marriage-license">Louisiana marriage license</a> and two adult witnesses.</li>
      </ul>
      <p>Married before? We’d be glad to talk privately. <a href="/weddings/faith-and-remarriage#previous">Here’s when to get in touch</a>.</p>
      ${row(link('#inquire', 'Tell us about your plans'), link('#wedding-faq', 'Questions about preparation'))}`,
    ) +
    entry(
      'services',
      'Does it have to be an Episcopal service?',
      `<p>Yes. Your priest will lead a service authorized by the Episcopal Church. You’ll make your vows, and your guests will promise to support you.</p>
      <p>You can choose readings and music with the priest and decide whether to include Holy Communion.</p>
      <p>Read <a href="${marriageService}"><i>The Celebration and Blessing of a Marriage II</i> (PDF)</a>.</p>
      ${row(link('/weddings/ceremony', 'Readings and vows'), link('/weddings/music', 'Choosing your music'), link(canons + '#Can_I_18_1', 'Canon I.18.1'))}`,
    ) +
    entry(
      'fees',
      'Fees and seating',
      `<p><b>Parish members</b> can call ${phone} and ask the rector about member rates.</p>
      <h3>From $3,000 for visiting couples</h3>
      <p>The fee includes the church, our organist and a wedding coordinator, with two hours for rehearsal and four hours on the wedding day.</p>
      <p>Clergy, counseling and additional musicians may cost extra.</p>
      ${weddingTerms}
      <p>${link('/weddings/timeline', 'See a sample four-hour wedding day')}</p>
      <h3>How many guests can we invite?</h3><p id="small">The sanctuary seats 300. For a smaller wedding, guests can gather in the front pews.</p>
      <h3>Where should guests go?</h3><p>4600 St. Charles Avenue at Cadiz Street. Look for the red sign. Street parking and curbside drop-off are available.</p><p>Use the St. Charles entrance for the elevator. ${familyArrival}</p>${row(link('/welcome#arrival', 'Map and entrance'), link('/event-space/parish-hall#receptions', 'Reception space'))}`,
    ) +
    entry(
      'wedding-faq',
      'Questions couples ask',
      `<div class="visit-answers">${weddingQuestions.map(([question, answer]) =>
        `<details><summary>${question}</summary><p>${answer}</p></details>`,
      ).join('')}</div>
      <p class="caption dateline">For the Church’s guidelines, see <a href="${canons}#Can_I_18">Canon I.18 on marriage</a>, <a href="${canons}#Can_I_19">Canon I.19 on remarriage</a> and the <a href="https://www.edola.org/celebration-and-blessing-of-a-marriage/">Diocese of Louisiana’s marriage resources</a>.</p>`,
    ) +
    inquiry(true) +
    `<section id="preparation" class="grid feature">${photo('couple')}<div><h2>Coming from out of town?</h2>
      <p>Before booking flights, confirm the ceremony and rehearsal times with the parish and ask your priest which meetings you can do from home.</p>
      ${row(link('/weddings/destination', 'Travel and timing'), link('/welcome#arrival', 'Directions to church'))}</div></section>` +
    planningIntro +
    weddingLibrary,
)
page(
  'weddings/guide',
  'New Orleans Wedding Guide | St. George’s',
  'A St. Charles Avenue wedding',
  'Planning your weekend',
  'garden',
  'Compare nearby hotels and reception spaces and plan a second line or a private streetcar ride.',
  link('/weddings', 'Church ceremonies and fees'),
  `<nav class="jump" aria-label="Wedding guide">${transformGuide(slimGuide)}<p class="caption">Guide researched December 14, 2026. Confirm routes, prices and dates with each provider.</p>` +
    weddingLibrary,
)
// Full articles and directories own their headings, photographs and reading order.
const previewWidths = { school:750, plans:750, archive:750, george:750, cafe:750, lauren:490 }
const picture = (name, alt, width, height, sizes, eager = false) =>
  `<img src="/assets/${name}.webp" width="${width}" height="${height}" alt="${alt}"
    srcset="/assets/${name}-sm.webp ${previewWidths[name] || 420}w, /assets/${name}.webp ${width}w"
    sizes="${sizes}" ${eager ? 'loading="eager"' : 'loading="lazy"'}>`
pages['/st-georges-history'] = {
  title: 'Our History | St. George’s Episcopal Church, New Orleans',
  pic: 'archive',
  desc: 'See the two churches on our block in historic maps of Uptown New Orleans and read Fr. Richardson’s 1973 letter after the UpStairs Lounge fire.',
  body: `<article class="parish-story wrap">
    <div class="story-opening">
      <h1>Our history</h1>
      <figure>
        ${picture('archive','The church and bell tower seen through the trees on St. Charles Avenue',1250,950,'(max-width: 800px) 94vw, 48vw',true)}
        <figcaption>St. George’s at St. Charles Avenue and Cadiz Street.</figcaption>
      </figure>
      <div class="opening-copy">
        <p>When our first congregation gathered in 1859, this part of New Orleans was a city of its own.</p>
        <p>The congregation, then called Emmanuel Mission, met in the Jefferson City town hall at Magazine and Berlin streets. Berlin Street is now General Pershing.</p>
        <p>In 1866, Emmanuel built a church at Camp and Soniat. Five years later, some members left to form St. Mark’s and built a wooden church at St. Charles and Valence.</p>
      </div>
    </div>
    <div class="story-body">
      <section id="wooden-church" class="wooden-church">
        <h2>The church that moved twice</h2>
        <div>
          <p>In the spring of 1874, members of Emmanuel and St. Mark’s came together as St. George’s. On April&nbsp;2, the Thursday before Easter, the Rev. Herman Cope Duncan led our first service.</p>
          <p>We had a church building but needed a place to put it. Amos T. Collins offered us a rent-free lot at Napoleon and Pitt. The congregation moved the wooden church from Valence Street to his lot and fixed it up.</p>
          <p>In 1879, we bought the property at St. Charles and Cadiz and moved the church again. Look for the number 390 on both maps. That’s our block, with St. Charles at the top, Pitt at the bottom and Cadiz on the right.</p>
        </div>
        <div class="sanborn-pair" id="maps">
          <figure>
            <a href="/assets/sanborn-1896.webp" aria-label="Enlarge the 1896 map of St. George’s">
              ${picture('sanborn-1896','A narrow yellow building labeled St. George Episc. Church at the lower right of block 390.',1560,1300,'(max-width: 700px) 90vw, min(42vw, 460px)')}
            </a>
            <figcaption><strong>1896</strong> The wooden church stood at Pitt and Cadiz. The corner of St. Charles and Cadiz was still empty.
              <a href="https://www.loc.gov/resource/g4014nm.g03376189603/?sp=70">View Sanborn sheet 267</a>
            </figcaption>
          </figure>
          <figure>
            <a href="/assets/sanborn-1909.webp" aria-label="Enlarge the 1909 map of St. George’s">
              ${picture('sanborn-1909','A larger pink church facing St. Charles Avenue, with its tower at the corner of Cadiz Street.',1560,1300,'(max-width: 700px) 90vw, min(42vw, 460px)')}
            </a>
            <figcaption><strong>1909</strong> Our present church appears in pink. Find the bell tower at the corner of St. Charles and Cadiz.
              <a href="https://www.loc.gov/resource/g4014nm.g03376190905/?sp=66">View Sanborn sheet 486</a>
            </figcaption>
          </figure>
        </div>
        <small class="map-credit">Sanborn Map Company, New Orleans. Library of Congress, Geography and Map Division.</small>
      </section>
      <section id="cadiz">
        <h2>A new church on St. Charles Avenue</h2>
        <figure>${picture('plans','Architectural drawing of the east side of St. George’s with its bell tower',1000,1000,'(max-width: 700px) 77vw, 25vw')}
          <figcaption>East elevation of the church.</figcaption>
        </figure>
        <div>
          <p>By 1899, the parish had outgrown the wooden church. We laid the cornerstone of the present building at the other end of the property. The builders used some of the wood from the old church in the rectory.</p>
          <p>On February 4, 1900, we gathered for the first service in the new church.</p>
        </div>
      </section>
      <section id="school">
        <h2>The classrooms downstairs</h2>
        <figure>${picture('school','Children, teachers and a wooden rocking horse in an early classroom',1000,1000,'(max-width: 700px) 77vw, 25vw')}
          <figcaption>An early class at St. George’s Episcopal School.</figcaption>
        </figure>
        <div>
          <p>The room where we gather for coffee on Sundays was once a classroom. In 1969, the parish opened <a href="https://www.stgnola.org/discover/the-stg-story">St. George’s Episcopal School</a> downstairs in the undercroft with 19 preschoolers.</p>
          <p>The school later moved to its own campus. One of its buildings stands on the site where Emmanuel Mission first met.</p>
        </div>
      </section>
      <section id="remembrance">
        <h2>Remembering the UpStairs Lounge</h2>
        <figure>${picture('richardson','The Rev. William P. Richardson in profile',560,560,'(max-width: 700px) 66vw, 24vw')}
          <figcaption>The Rev. William P. Richardson.</figcaption>
        </figure>
        <div>
          <p>For several months in 1972, members of the Metropolitan Community Church worshiped in <a href="https://exhibits.lgbtran.org/exhibits/show/upstairs-lounge-fire/item/23">our upstairs chapel</a>. Their pastor, the Rev. Bill Larson, was a friend of our rector, the Rev. William P. Richardson Jr.</p>
          <p>On June 24, 1973, an arson attack at the UpStairs Lounge, a gay bar in the French Quarter, took 32 lives, including Bill Larson’s. The next evening, Fr. Richardson opened St. George’s for a memorial service.</p>
          <p>The bishop of Louisiana and members of our own vestry criticized his decision. Three days after the service, Fr. Richardson wrote to the parish.</p>
          <figure class="rector-letter" id="letter">
            <blockquote cite="https://exhibits.lgbtran.org/exhibits/show/upstairs-lounge-fire/item/64">“In good conscience I could not turn them away. Do you think Jesus would have?”</blockquote>
            <figcaption>Fr. William P. Richardson Jr., <time datetime="1973-06-28">June 28, 1973</time>
              <a href="https://exhibits.lgbtran.org/exhibits/show/upstairs-lounge-fire/item/64">Read the original letter and transcript</a>
            </figcaption>
          </figure>
          <p>Fr. Richardson continued to urge our parish and the wider Episcopal Church to welcome gay men and lesbians. In 1991, <a href="https://exhibits.lgbtran.org/exhibits/show/upstairs-lounge-fire/item/63">he wrote about that night</a> and the weeks that followed.</p>
        </div>
      </section>
      <section id="katrina">
        <h2>Sunday breakfast after Katrina</h2>
        <figure>${picture('cafe','Volunteers serving breakfast across a table in the parish hall',1024,683,'(max-width: 700px) 77vw, 25vw')}
          <figcaption>Breakfast at Dragon Café.</figcaption>
        </figure>
        <div><p>After Hurricane Katrina in 2005, parishioners started cooking breakfast for their neighbors. Today, volunteers run <a href="/parish-life#breakfast">Dragon Café</a> every Sunday. About half of the people who cook and serve breakfast come from outside the parish.</p></div>
      </section>
    </div>
    <section class="church-details">
      <h2>Inside St. George’s</h2>
      <div>
        <figure id="look">
          ${picture('george','St. George on horseback above the dragon in a stained glass window',849,1024,'(max-width: 700px) 85vw, 37vw')}
          <figcaption><h3>St. George and the dragon</h3><p>The window behind the baptismal font shows our patron saint on horseback. Follow the tip of his lance to the dragon below.</p></figcaption>
        </figure>
        <figure id="organ">
          ${picture('pipes','Blue organ pipes with gold, red and green painted bands at St. George’s',860,1208,'(max-width: 700px) 85vw, 34vw')}
          <figcaption><h3>The painted organ pipes</h3><p>Möller built our pipe organ, Opus 10377, in 1968. In 2004, the parish added a Johannus console and had the pipes painted. Organ builder Adrian Cook borrowed the pattern from St. Peter’s Church in Croft-on-Tees, England.</p></figcaption>
        </figure>
      </div>
    </section>
    <details class="history-sources">
      <summary>Parish records and further reading</summary>
      <ul>
        <li><a href="https://archive.org/download/journalannualco00louigoog/journalannualco00louigoog.pdf#page=239">The bishop’s account of the union</a> and <a href="https://archive.org/download/journalannualco00louigoog/journalannualco00louigoog.pdf#page=277">our first parish report</a>, Diocese of Louisiana, 1874, pp. 38 and 76.</li>
        <li><a href="https://archive.org/download/journalannualco00louigoog/journalannualco00louigoog.pdf#page=365">The move to Napoleon and Pitt</a>, Diocese of Louisiana, 1875, pp. 53–54.</li>
        <li><a href="https://archive.org/details/dioceseoflouisia00dunc/page/208/mode/2up">Herman Cope Duncan’s history of the three congregations</a>, 1888, pp. 208–211.</li>
        <li>St. George’s at Cadiz in Soards’ New Orleans guides for <a href="https://archive.org/download/soardsguidebooks00newo/soardsguidebooks00newo.pdf#page=23">1884</a> and <a href="https://archive.org/download/soardsguidebooki00newo/soardsguidebooki00newo.pdf#page=44">1885</a>.</li>
        <li><a href="https://neworleanshistorical.org/items/show/513">Remembering those who died in the UpStairs Lounge fire</a>, New Orleans Historical.</li>
        <li><a href="https://exhibits.lgbtran.org/exhibits/show/upstairs-lounge-fire/gallery?aftermath">Photographs and letters from the UpStairs Lounge exhibit</a>, LGBTQ Religious Archives Network.</li>
      </ul>
    </details>
  </article>`,
}
page(
  'outreach-ministries',
  'Dragon Café & Morning Call | St. George’s New Orleans',
  'A seat at the table',
  'Outreach',
  'kitchen',
  'Come for breakfast, help in the kitchen or sit down with a neighbor. You don’t need to be a church member to share a meal here.',
  row(arrive, mail('Volunteer with us', 'Outreach volunteer')),
  entry(
    'breakfast',
    'Dragon Café',
    `<p>Every Sunday, volunteers cook a hot breakfast for anyone who needs it. Just come as you are. ${link('/welcome#arrival', 'Map, parking and entrance')} The parish calendar lists the ministry’s schedule. We’re confirming when breakfast is served.</p><p>We started serving after Hurricane Katrina. Today, neighbors from across New Orleans join parishioners to keep the kitchen running.</p>${mail('Ask about a Sunday shift', 'Dragon Café')}`,
  ) +
    entry(
      'morning',
      'Morning Call',
      `<p>On Mondays and Tuesdays from 9 to 10:30 am, the parish hall offers coffee, a light breakfast, restrooms, charging and a place to rest. Ask about food, clothing and housing resources. Supplies vary.</p><p>Help set up, clean the kitchen or gather clothing, hygiene products and pantry items.</p>${link('https://a.co/9WuUFd2', 'Morning Call wish list')}`,
    ) +
    entry(
      'families',
      'Serving together',
      `<p>Children can help choose supplies from our <a href="https://a.co/9WuUFd2">Morning Call wish list</a>.</p><h3 id="teens">Can teens volunteer?</h3><p>Tell us your teen’s age, when they’re free and whether an adult can come along. Ask which roles are open, who supervises and how long a shift lasts before making plans.</p>${mail('Ask about family volunteering', 'Family and teen volunteering')}`,
    ),
)
// The December 10, 2026 Dragon Dispatch lists both services in New Orleans time.
export const pageantStart = '2026-12-24T16:00:00-06:00'
export const vigilStart = '2026-12-24T23:30:00-06:00'
const parishDate = (iso, options) => new Date(iso).toLocaleString('en-US', { timeZone: 'America/Chicago', ...options })
const serviceTime = iso => parishDate(iso, { timeStyle: 'short' }).replace(':00', '').toLowerCase()
const christmasDate = parishDate(pageantStart, { dateStyle: 'full' })
export const pageantTime = serviceTime(pageantStart)
pages['/christmas-eve'] = {
  title: 'Christmas Eve Mass with Kids in New Orleans | St. George’s',
  desc: 'Bring the kids to St. George’s in Uptown New Orleans for Christmas Eve Mass with Holy Communion, a Nativity pageant and “Silent Night” by candlelight.',
  pic: 'sanctuary',
  body: `<div class="pageintro christmas-intro"><div class="wrap">
    <div>
      <p class="loc">St. George’s Episcopal Church</p>
      <h1>Christmas Eve with kids in New Orleans</h1>
      <p class="sub">Join us for a full Christmas Eve Mass with Holy Communion. Kids of all ages are welcome, whether they join the Children’s Christmas Pageant or watch with you. No rehearsal needed!</p>
      <p class="sub">At the end of Mass, we dim the church lights and sing “Silent Night” together by candlelight.</p>
      <p class="seasonal"><time datetime="${pageantStart}">${christmasDate} <span>at ${pageantTime}</span></time></p>
      <p class="regular">We’ll post the next Christmas Eve service time here once it’s confirmed.</p>
      <p>4600 St. Charles Avenue, New Orleans, LA 70115</p>
      ${row(btn(maps, 'Get directions'), `<a class="textlink seasonal" href="/christmas-eve.ics" download="christmas-eve.ics">Add to calendar${arrow}</a>`)}
    </div>
    <div class="pageant-portraits">
      ${photo('pageant-manger', true)}
      ${photo('pageant-king', true)}
    </div>
  </div></div>
  <div class="wrap prose">
    <section class="entry" id="pageant">
      <div>
        <h2>A part for every age</h2>
        ${photo('pageant-angels')}
      </div>
      <div>
        <h3>Can we join if we’re just visiting?</h3>
        <p>Yes! Even if this is your first time at St. George’s, your child can help tell the story of Jesus’ birth. Come as you are. We have plenty of costumes and roles for children of all ages.</p>
        <p>Kids can decide when they arrive. If you already know they’d like to join in, you can <a href="mailto:${lauren}?subject=Christmas%20pageant">email Lauren</a> to help us plan for costumes.</p>
        <h3>What if my child would rather watch?</h3>
        <p>There’s room in the pew with you. If your little one needs to move, our pray-ground near the altar has toys and books. You can stay together and still see the pageant.</p>
        <h3>What if my toddler makes noise?</h3>
        <p>We’re glad they’re here. A giggle, a question or a good cry is welcome in church.</p>
      </div>
    </section>
    <section class="grid feature christmas-arrival" id="directions">
      ${photo('arrival')}
      <div>
        <h2>Finding St. George’s</h2>
        <p>Look for the red sign by the brick arches at St. Charles Avenue and Cadiz Street in Uptown New Orleans. The St. Charles streetcar runs right past the church.</p>
        <p>There’s street parking in the neighborhood. You can drop off passengers on St. Charles Avenue. If you’re bringing a stroller, the elevator entrance on St. Charles takes you upstairs to the sanctuary.</p>
        ${row(link('/visit#arrival', 'Map &amp; parking'), link('/visit#inside', 'Look inside'))}
      </div>
    </section>
    ${entry('more', 'More for families', row(link('/calendar#christmas', 'Christmas Eve services'), link('/families', 'Sunday with kids'), link('/faith-at-home/seasons#advent', 'Christmas at home')))}
  </div>`,
}
page(
  'upcoming-events',
  'Parish Calendar | St. George’s New Orleans',
  'Parish calendar',
  'This week',
  'gate',
  'Service times, concerts and parish gatherings are listed in New Orleans time.',
  row(visit, link(calendar, 'Open Google Calendar'), link('/event-space', 'Host a gathering')),
  `<section id="next" class="entry"><h2>Sunday at St. George’s</h2><div>${sunday}<div id="special-events" hidden></div></div></section><section id="agenda"><h2>Upcoming events</h2><p>If the calendar doesn’t load, ${link('/welcome#sunday', 'see Sunday worship and children’s options')}.</p><iframe class="agenda" title="St. George’s public calendar in Central time" src="${calendar}" height="600" loading="lazy"></iframe></section>` +
    `<section class="entry" id="christmas">
      <div>
        <h2 class="seasonal">Christmas Eve</h2>
        <p class="seasonal">${christmasDate}</p>
        <h2 class="regular">Advent and Christmas</h2>
      </div>
      <div>
        <div class="seasonal">
          <h3><time datetime="${pageantStart}">${pageantTime}</time> Mass &amp; Children’s Christmas Pageant</h3>
          <p>Kids can join the pageant without a rehearsal, sit with you in a pew or play in the pray-ground near the altar.</p>
          <h3><time datetime="${vigilStart}">${serviceTime(vigilStart)}</time> Christmas Vigil</h3>
        </div>
        <p class="regular">Children are welcome at every service. They can sit with you in a pew or play in our pray-ground near the altar.</p>
        ${row(link('/christmas-eve', 'Christmas Eve with kids'), link('/welcome#arrival', 'Parking and directions'))}
      </div>
    </section>`,
)
const staffPortraits = [
  ['ron', 560, 725, 'The Rev. Ron Clingenpeel', 'Interim Rector'],
  ['emily', 560, 700, 'Emily Remington', 'Interim Ministry Coordinator'],
  ['lauren', 769, 1024, 'Lauren Dunn', 'Youth Coordinator', lauren],
  ['julien', 457, 457, 'Julien Harvey', 'Sexton'],
]
const staffName = (name, address) => address ? `<a href="mailto:${address}" aria-label="Email ${name}">${name}</a>` : name
pages['/stgteam'] = {
  title: 'Clergy, Staff & Vestry | St. George’s New Orleans',
  pic: 'gate',
  desc: 'Contact the St. George’s parish office and meet the clergy, staff, teachers and vestry of our Episcopal parish in Uptown New Orleans.',
  body: `<div class="directory wrap" id="staff">
    <div class="directory-heading">
      <h1>Clergy &amp; staff</h1>
      <address><strong>Parish office</strong>${phone}<a href="mailto:${email}">${email}</a></address>
    </div>
    <ul class="faces">
      ${staffPortraits.map(([src,w,h,name,role,address]) =>
        `<li>${picture(src,'',w,h,'(max-width: 700px) 42vw, 22vw',true)}
          <h2>${staffName(name,address)}</h2><p>${role}</p></li>`).join('')}
    </ul>
    <ul class="staff-list" id="families">
      <li><h2>${staffName('Ryan Celestin','ryan@stgeorge-nola.org')}</h2><p>Director of Sacred Music</p></li>
      <li><h2>Tabitha Richardson</h2><p>Nursery Coordinator</p></li>
      <li><h2>Erin Yaggy</h2><p>Sunday School Teacher</p></li>
    </ul>
    <section id="vestry">
      <div><h2>Vestry</h2>
        <p>The vestry is the elected group of parishioners who work with the rector to care for our buildings and manage the parish budget.</p>
        <p><a href="mailto:${email}?subject=Vestry">Email the office</a> to reach a vestry member or request meeting minutes.</p>
      </div>
      <div class="vestry-roster">
        <dl><div><dt>Senior Warden</dt><dd>Lauren Dunn</dd></div>
          <div><dt>Co-Junior Warden</dt><dd>Paul Karas</dd></div>
          <div><dt>Treasurer</dt><dd>Dan Chapman</dd></div>
          <div><dt>Parish Clerk</dt><dd>Tim Waterfield</dd></div></dl>
        <ul><li>Jake Weixler</li><li>John Andoh</li><li>Brandan Bonds</li><li>Tom Douglass</li><li>Poppy Markwell</li></ul>
      </div>
    </section>
  </div>`,
}
const simple = [
  [
    'meet-the-vestry',
    'Meet the vestry',
    'Parish leadership',
    'plans',
    'The vestry works with clergy to care for the parish and its resources. Contact the office to reach a member or request minutes.',
    'Parish leadership in 2026',
    'Lauren Dunn serves as senior warden, Paul Karas as co-junior warden, Dan Chapman as treasurer and Tim Waterfield as parish clerk. Jake Weixler, John Andoh, Brandan Bonds, Tom Douglass and Poppy Markwell also serve.',
    office,
  ],
  [
    'parish-life-ministries',
    'Parish life',
    'Get involved',
    'neighbors',
    'Many friendships here begin over coffee, in the classroom or with a few hours helping in the office.',
    'Share your time',
    'On Mondays and Tuesdays, Morning Call serves neighbors in the parish hall from 9 to 10:30 am. Help set up or clean up, or choose supplies from the wish list with your kids.',
    mail('Find a parish role', 'Parish life'),
    serve,
    link('/outreach-ministries', 'Serve our neighbors'),
  ],
  [
    'serve-on-sundays',
    'Serving on Sundays',
    'Get involved',
    'altar',
    'Lead a procession, read Scripture, welcome a visitor or help prepare for Communion. We can help you learn a new role.',
    'Where to start',
    'Acolytes help at the altar during the 10:30 service. New acolytes learn how to carry the cross and help the priest during worship. To read or usher, tell us which service you attend and how often you can help.',
    mail('Ask about worship roles', 'Worship ministry', 'info@stgeorge-nola.org'),
    music,
    link('/my-st-georges', 'Member links'),
  ],
  [
    'pastoral-care-ministries',
    'Pastoral care',
    'Care and prayer',
    'glass',
    'When someone is ill, a baby arrives or a loved one dies, you can ask for prayer and practical support.',
    'Talk with a priest',
    `Call ${phone} and ask to speak with clergy. You can leave your name and a way to reach you without sharing personal details by email. To request meals after a birth, surgery or illness, ask for the meal ministry.`,
    link('/funerals', 'Planning a funeral'),
    mail('Help with meals', 'Meal ministry'),
  ],
  [
    'funerals',
    'Planning a funeral',
    'Pastoral care',
    'window',
    'We are here to pray with you and help you remember someone you love. You can call before you have a date or a plan.',
    'Begin with a call',
    `Call ${phone} to reach the parish. A priest can help you choose readings and music, talk through the burial service and discuss ways friends and family can take part.`,
    mail('Ask about arrangements', 'Funeral', lauren),
    link('/event-space/parish-hall#memorials', 'A meal after the service'),
    link('/pastoral-care-ministries', 'Pastoral care'),
  ],
  [
    'about-stg-music',
    'Music at St. George’s',
    'Worship',
    'singers',
    'At our 10:30 Eucharist, the choir and organ lead the whole congregation in song. Children, youth and adults each have a part.',
    'Listen or sing',
    'Visit on Sunday, try a choir rehearsal or ask our director of sacred music about the next Evensong. Evensong is evening prayer sung with the choir.',
    music,
    link('/our-pipe-organ', 'Our organ'),
    link('/concerts', 'Concerts'),
  ],
  [
    'choirs',
    'Sing with us',
    'Music',
    'choir',
    'Youth and adults sing together at the 10:30 Eucharist, on holy days and at Evensong. Ask Ryan about visiting a rehearsal.',
    'Children’s choir',
    'Children in grades 1–5 learn songs and musical skills through games. Contact Carla Waterfield for seasonal rehearsal dates and upcoming services.',
    mail('Children’s choir', 'Children’s choir', 'carlasmusikgarten@gmail.com'),
    mail('Youth and adult choir', 'Joining choir', 'ryan@stgeorge-nola.org'),
  ],
  [
    'our-pipe-organ',
    'Our pipe organ',
    'Music',
    'organ',
    'Built in 1968, the Möller organ is Opus 10377. In 2004 a Johannus console brought pipe and digital sound together.',
    'Look up at the pipes',
    'The painted pattern echoes the organ at St. Peter’s in Croft-on-Tees, England. Organ builder Adrian Cook brought the design to New Orleans with a few changes in color.',
    link('/st-georges-history#look', 'Explore the windows'),
    music,
  ],
  [
    'concerts',
    'Concerts',
    'Music',
    'organist',
    'Our sanctuary brings musicians and neighbors together on St. Charles Avenue. Find public performances in the parish calendar.',
    'Music for the neighborhood',
    'Past concerts have supported the parish feeding ministry. For a performance inquiry, tell us about your ensemble and preferred dates.',
    events,
    link('/event-space/sanctuary#concerts', 'Host a concert'),
  ],
  [
    'give',
    'Give to St. George’s',
    'Giving',
    'sanctuary',
    'Your support helps set the table for Sunday breakfast, teach children and care for our church on St. Charles Avenue.',
    'Ways to give',
    'You can give in the Sunday offering, through Realm online or in the Realm Connect app. For a gift in memory of someone or questions about pledging, contact the office.',
    btn('https://onrealm.org/StGeorgeNola/-/form/give/now', 'Give through Realm'),
    link('https://onrealm.org/StGeorgeNola/AddPledge/2027pledge', 'Pledge for 2027'),
    office,
  ],
  [
    'my-st-georges',
    'My St. George’s',
    'Member links',
    'rafters',
    'Sign in to Realm, ask for the worship schedule or complete the checklist after an evening event.',
    'Parish resources',
    'For a flower dedication, contact the office with your preferred date and the name or occasion you would like to remember.',
    btn('https://e.onrealm.org', 'Realm login'),
    mail('Email to serve on Sunday', 'Worship Ministry Sign-Up', 'info@stgeorge-nola.org'),
    link('https://form.jotform.com/243165152103141', 'Exit checklist'),
    link('/give', 'Gifts and pledges'),
    office,
  ],
]
for (const [slug, h, group, pic, desc, heading, copy, ...links] of simple)
  page(
    slug,
    h + ' | St. George’s New Orleans',
    h,
    group,
    pic,
    desc,
    row(...links.slice(0, 1)),
    entry('', heading, `<p>${copy}</p>` + row(...links.slice(1), link('/stgteam', 'Parish contacts'))),
  )

registerWeddingPages({ page, entry, photo, link, btn, row, guide })

const tools = { page, entry, photo, btn, link, row }
registerFamilyResources(tools)
registerWeddingResources(tools)
registerEvents({ ...tools, arrow, inquiry, parking, familyArrival })
