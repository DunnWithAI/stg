// Use the same index on the ceremony and weekend pages.
const labels = {
  'marriage-license': 'Orleans Parish marriage license',
  'faith-and-remarriage': 'Faith, prior marriages and preparation',
  ceremony: 'The service, vows and readings',
  music: 'Music for the ceremony',
  flowers: 'Flowers and decorations',
  photography: 'Photography and video',
  timeline: 'A sample wedding day',
  destination: 'Planning from out of town',
  weather: 'Weather and date changes',
  gallery: 'Weddings in pictures',
}
const path = (key) => '/weddings/' + key
const index = (keys) =>
  `<div class="pathlist">${keys.map((k) => `<a class="textlink" href="${path(k)}">${labels[k]}<span aria-hidden="true">→</span></a>`).join('')}</div>`
export const weddingLibrary = `<section id="resources"><h2>Planning your church wedding</h2>
<div class="grid"><div><p class="kicker">First decisions</p>${index(['gallery', 'destination', 'faith-and-remarriage', 'marriage-license', 'weather'])}</div>
<div><p class="kicker">The day itself</p>${index(['timeline', 'ceremony', 'music', 'flowers', 'photography'])}</div></div></section>`

const agency = 'https://ldh.la.gov/vital-records/how-to-obtain-an-orleans-parish-marriage-license'
const application = 'https://ldh.la.gov/assets/oph/Center-RS/vitalrec/OrleansMarriageApplication.pdf'
export const canons = 'https://extranet.generalconvention.org/staff/files/download/31954'
const diocese = 'https://www.edola.org/celebration-and-blessing-of-a-marriage/'
const consent = 'https://www.edola.org/wp-content/uploads/2023/01/Application-for-Consent-to-Remarry-Section-21-REVISED-January-2023.pdf'
const rites = 'https://www.episcopalcommonprayer.org/existing-liturgies1.html'
// Page 3 begins the service, after the title and directions for clergy.
export const marriageService =
  'https://www.episcopalcommonprayer.org/uploads/1/2/9/8/129843103/authorized_for_use_marriage_rites_for_inclusion_in_the_book_of_common_prayer__first_reading_.pdf#page=3'
const alerts = 'https://ready.nola.gov/stay-connected/emergency-alerts/'

export function registerWeddingResources({ page, entry, photo, btn, link, row }) {
  const go = (k, label = labels[k]) => link(path(k), label)
  const fees = link('/weddings#fees', 'Church fees and seating')
  const date = link('/weddings#inquire', 'Ask about a date')
  const guide = link('/weddings/guide', 'Weekend planner')
  const overview = link('/weddings', 'Getting married here')
  const plan = link('/weddings#resources', 'All wedding guides')
  const notice = `Let the priest know you intend to marry <b>at least 30 days before the wedding</b>. Please speak with the priest directly, even if you’ve already asked the office about a date.`
  const add = (slug, title, heading, image, description, actions, body) =>
    page(
      'weddings/' + slug,
      title,
      heading,
      'St. George’s weddings',
      image,
      description,
      actions,
      body + `<section><h2>Back to your plans</h2>${row(overview, plan, guide, date)}</section>`,
    )
  add(
    'marriage-license',
    'Orleans Parish Marriage License | St. George’s',
    'Getting your marriage license',
    'tower',
    'Plan a weekday visit to Benson Tower in downtown New Orleans. For a Saturday wedding, aim for Thursday morning.',
    row(btn('#documents', 'Packing list'), link(application, 'State application (PDF)')),
    entry(
      'when',
      'When should we go?',
      `<p>Louisiana ordinarily requires <b>24 hours</b> between getting your license and the ceremony. Your license is <a href="https://www.legis.la.gov/legis/LawPrint.aspx?d=107076">valid for 30 days from issuance</a>. Limited waivers of the wait are possible. Plan around the full wait unless a waiver is confirmed.</p>
    <p>Louisiana requires <a href="https://legis.la.gov/legis/LawPrint.aspx?d=107105">two competent adult witnesses</a>. Ask them to stay after the service to sign the paperwork.</p>
    <p>Check for state holidays before booking flights. If your date changes beyond the expiration, you’ll need a new license.</p>
    <p>${notice} ${link(canons + '#Can_I_18_2', 'Church rules, Canon I.18')}</p>`,
    ) +
      entry(
        'office',
        'Where do we apply?',
        `<p><b>Orleans Parish Marriage License Office</b><br>Benson Tower, 1450 Poydras Street, Suite 407<br>New Orleans, Louisiana</p>
    <p>Monday through Friday, 8:15 am to 3:15 pm, except state holidays. Plan to go together. If one of you can’t attend, check the state’s notarization rules before you go.</p>
    <p>The state lists a nonrefundable $27.50 license fee and $5 per certified certificate copy, plus mailing charges where applicable. Bring exact change if paying cash.</p>
    ${row(link('https://www.google.com/maps/search/?api=1&amp;query=Benson+Tower+1450+Poydras+Street+New+Orleans+LA', 'Directions to Benson Tower'), link('https://ldh.la.gov/assets/oph/Center-RS/vitalrec/REQUIREMENTSFOR-OBTAININGA-MARRIAGELICENSE.pdf', 'State requirements and fees (PDF)'))}`,
      ) +
      entry(
        'documents',
        'What to bring',
        `<p>For two adults applying together, start with these items for each person.</p>
    <ul><li>A current driver’s license, state ID or passport.</li><li>A certified birth certificate or birth card. Include a translation for a certificate in another language.</li>
    <li>Your Social Security number if born in the United States. If born outside the U.S. and its territories, check the state’s passport or visa and I-94 requirements and any birth record waiver procedure.</li>
    <li>If previously divorced, a certified final divorce decree. If widowed, a certified death certificate showing you as surviving spouse.</li></ul>
    <p>Keep these records with you. Please leave them out of our wedding inquiry form. You can fill in the state application ahead of your visit.</p>
    ${row(link(application, 'Download the application (PDF)'), go('faith-and-remarriage', 'Church preparation'))}
    <p class="caption dateline">Checked December 14, 2026. See the <a href="${agency}">Louisiana Department of Health instructions</a> for updates, waiver conditions, exceptions and requirements for minors.</p>`,
      ),
  )

  add(
    'faith-and-remarriage',
    'Faith and Remarriage | St. George’s New Orleans',
    'Questions before you set a date',
    'couple',
    'You’re welcome to talk privately with a priest about faith, a previous marriage or a civil ceremony.',
    row(btn('#preparation', 'How to prepare'), link('#previous', 'Married before?')),
    entry(
      'faith',
      'Do we both have to be Episcopalian?',
      `<p>No. At least one of you needs to be a baptized Christian. Neither of you has to belong to St. George’s. We welcome LGBTQ+ couples.</p>
    <p>An Episcopal priest leads the service. If you’d like to include another tradition or faith leader, talk with your priest before extending an invitation.</p>
    ${go('ceremony')}`,
    ) +
      entry(
        'previous',
        'What if I’ve been married before?',
        `<p>If a former spouse is still living, a wedding may be possible after divorce or civil annulment. Speak privately with your priest before you commit to a date.</p>
    <h3>What the Church requires</h3>
    <p>The priest must verify the final civil decree, discuss continuing care for former spouses and children, and obtain the bishop’s consent before the wedding. If another diocese grants consent, the bishop here must affirm it. All the usual wedding requirements still apply.</p>
    <h3>What the Diocese of Louisiana asks</h3>
    <p>Plan for your priest to apply <b>at least 60 days before the wedding</b>. Start earlier so you have time to meet in person and begin counseling. The application asks whether <b>one calendar year</b> has passed since each divorce became final.</p>
    <p>It also asks about any other priests consulted, your readiness, care for family, settlement of property and custody, and support from a congregation. It asks whether at least one of you is baptized and attending an Episcopal church.</p>
    <p>For a third or later marriage, the form asks for counseling with a trained, certified professional and a letter from the therapist addressing the earlier marriages and readiness to marry again.</p>
    <p>Your priest explains any “no” answers to the bishop, who decides whether to grant consent.</p>
    <p>If your spouse died, widowhood alone doesn’t trigger the living former spouse rule. See the license guide for the death certificate requirement.</p>
    <p>Ask for a private conversation by phone. Please leave family history and documents out of the inquiry form.</p>
    ${row(link(canons + '#Can_I_19_3', 'Canon I.19.3'), link(consent, 'Diocesan application for clergy (PDF)'), link(diocese, 'Diocesan guidance'), go('marriage-license'))}`,
      ) +
      entry(
        'preparation',
        'What do we do first?',
        `<p>${notice}</p>
    <p>A priest may shorten the notice period for a serious reason if one of you belongs to that priest’s congregation or you both provide satisfactory evidence of the need. The priest must report the exception immediately to the bishop in writing. Clergy may decline to perform or bless a marriage.</p>
    <h3>Before the wedding</h3>
    <ol><li>Confirm your date and Episcopal priest with St. George’s. Both of you must have the legal right to marry and freely consent, without deception, pressure, mistaken identity or hidden reservations.</li>
    <li>Complete marriage preparation together. Under <a href="${canons}#Can_I_18_3">Canon I.18.3</a>, the officiant can guide you or approve another qualified person. If you’d like to work with a pastor or counselor where you live, ask the officiant before you start.</li>
    <li>Both of you sign the Declaration of Intention, affirming the lifelong, faithful commitment you’re making and the support you’ll give each other.</li>
    <li>Obtain your civil license. Arrange for at least two competent adult witnesses to attend and sign the church register with you and the priest.</li></ol>
    ${row(link(canons + '#Can_I_18', 'Episcopal Canons I.18 and I.19'), go('destination'), go('ceremony', 'Already married to each other?'))}`,
      ),
  )

  add(
    'ceremony',
    'Episcopal Wedding Ceremony & Vows | St. George’s',
    'What happens during the service?',
    'ceremony',
    'You’ll make your vows in front of family and friends. They’ll be asked to support you in your marriage, too.',
    row(btn(marriageService, 'Read the wedding service (PDF)'), link('#readings', 'Find a reading'), link('#vows', 'About the vows')),
    entry(
      'choices',
      'Planning with your priest',
      `<p>You and your priest choose Scripture readings, readers and music for the service. One option is <i>The Celebration and Blessing of a Marriage II</i>.</p>
      <p>You can celebrate with or without Communion. If you include it, the readings include a Gospel passage and the priest leads the Eucharistic prayer. Everyone can join in worship. The Church requires baptism to receive Communion.</p>
      <p>Already married in a civil ceremony? Ask your priest about <i>The Blessing of a Civil Marriage</i>. You’ll affirm the promises you’ve already made and receive the Church’s blessing.</p>
      ${row(link(rites, 'Authorized Episcopal services'), link(canons + '#Can_I_18', 'Canon I.18 on marriage'))}`,
    ) +
    entry(
      'service',
      'From the aisle to the blessing',
      `<ol><li><b>Arriving.</b> At rehearsal, decide who walks together and where everyone sits or stands.</li>
    <li><b>Gathering.</b> The priest welcomes everyone, speaks about marriage and asks whether you both freely choose to marry.</li>
    <li><b>Listening.</b> Family and friends can help read Scripture. The priest may offer a short reflection.</li>
    <li><b>Making promises.</b> You turn toward each other, say your vows and exchange rings if you’re using them. The priest declares the marriage.</li>
    <li><b>Praying together.</b> The congregation prays for you, and the priest blesses your marriage. Some couples include Holy Communion.</li></ol>
    ${go('timeline')}`,
    ) +
      entry(
        'readings',
        'Scripture readings',
        `<p>Four readings suggested on page 426 of the Book of Common Prayer.</p>
    <ul><li><b>Song of Solomon 2:10–13 and 8:6–7</b> · A love poem filled with spring flowers, birdsong and water.</li>
    <li><b>1 Corinthians 13:1–13</b> · The patience and kindness love asks of us.</li>
    <li><b>Colossians 3:12–17</b> · Forgiving one another and living with gratitude.</li>
    <li><b>John 15:9–12</b> · Jesus connects joy with the way we love one another.</li></ul>
    <p>Give each reader the text in large print and a chance to practice at the lectern.</p>`,
      ) +
      entry(
        'vows',
        'Do we write our own vows?',
        `<p>No. The vows are part of the Episcopal service. Your priest will go over the words with you before the wedding.</p>
    ${row(go('music'), link(diocese, 'Marriage services and resources'))}`,
      ),
  )

  add(
    'music',
    'Wedding Music in New Orleans | St. George’s',
    'Music for your wedding',
    'organist',
    'The wedding fee for visiting couples includes our organist for the service. Rehearsal and other musicians may cost extra.',
    row(btn('#choices', 'Build a music list'), link('/our-pipe-organ', 'Meet the organ')),
    entry(
      'choices',
      'Choosing the music',
      `<p>Plan these selections with your priest and music director.</p>
    <ul><li><b>Prelude.</b> One option is Bach’s “Jesu, Joy of Man’s Desiring.”</li><li><b>Procession.</b> Use one piece for everyone or change the music for your entrance.</li>
    <li><b>Hymns.</b> Consider “Love Divine, All Loves Excelling” or a family favorite.</li>
    <li><b>Recessional.</b> If a brass band will meet you outside, decide who cues the band as the organ finishes.</li></ul>${link('/weddings/second-line', 'Plan a second line')}`,
    ) +
      entry(
        'players',
        'Guest musicians',
        `<p>Before hiring a singer or instrumentalist, confirm the music, rehearsal time, equipment and fees with the music director.</p>
    <p>Give the coordinator and musicians a list of pieces and the entrance cues.</p>
    ${row(fees, link('/about-stg-music', 'Music at St. George’s'))}`,
      ) +
      `<section class="grid feature">${photo('organ')}<div><h2>Hear the organ in person</h2><p>Join us at 10:30 on Sunday to hear the organ and choir.</p>${link('/welcome', 'Visit on Sunday')}</div></section>`,
  )

  add(
    'flowers',
    'Wedding Flowers & Decorations | St. George’s',
    'Flowers in the church',
    'vows',
    'Check with the parish before ordering flowers, candles or aisle decorations.',
    row(btn('#brief', 'Plan with your florist'), go('gallery')),
    entry(
      'brief',
      'What to send your florist',
      `<p>Send a photo of the church and your budget. Ask for separate prices for personal flowers, altar arrangements and aisle decorations, including setup and removal.</p>
    <p>If you’ll reuse flowers at the reception, arrange transport and check which containers need to go back.</p>${go('photography')}`,
    ) +
      entry(
        'placement',
        'What the parish needs',
        `<p>Bring a sketch showing sizes, stands and attachments. Check the following with the parish.</p>
    <ul><li>Altar placement and seasonal decorations already in place.</li><li>Permission for pew markers, candles, runners, petals and send-offs.</li><li>Clear aisles, exits and elevator access.</li><li>Floor protection and cleanup within your reserved time.</li></ul>
    ${go('timeline')}`,
      ),
  )

  add(
    'photography',
    'Wedding Photography & Video | St. George’s',
    'The photographs you’ll keep',
    'garden',
    'Check which parts of the service can be photographed or recorded before you hire a photographer.',
    row(btn('#portraits', 'Plan your portraits'), go('gallery')),
    entry(
      'portraits',
      'Family portraits',
      `<p>List the names in each group. Photograph anyone who needs a seat or an early ride first. Ask a relative to gather the next group.</p>
    <p>Allow time to get everyone to the streetcar or second line after photos.</p>
    ${row(go('timeline'), link('/weddings/streetcar-rental', 'Streetcar pickup planning'))}`,
    ) +
      entry(
        'crew',
        'Camera positions',
        `<p>Check with the priest and coordinator about flash, movement during prayers, camera positions near the altar and garden access. Choose an indoor spot for portraits in case of rain.</p>`,
      ) +
      entry(
        'video',
        'If you’re recording',
        `<p>Confirm permission to stream or record, including music rights. Ask about power, sound connections and time for a test before guests arrive.</p>
    <p>Keep tripods and cables clear of the aisles and elevator route.</p>`,
      ),
  )

  add(
    'timeline',
    'Sample Church Wedding Timeline | St. George’s',
    'A Saturday wedding at four',
    'ceremony',
    'A 4 pm ceremony fits into this sample four-hour schedule. Confirm the service length and access times with your priest and coordinator.',
    row(btn('#times', 'See the schedule'), fees),
    entry(
      'rehearsal',
      'The rehearsal',
      `<p>You have a separate two-hour rehearsal. Bring the readings, music cues and procession order. Practice entrances, including any elevator access, and decide who brings the rings and license.</p>${go('ceremony')}`,
    ) +
      entry(
        'times',
        'Sample 2:30–6:30 pm window',
        `<p><b>2:30 pm · Setup.</b> Vendors set up flowers, cameras and sound.</p>
    <p><b>3:00 pm · Early portraits.</b> First look or family portraits.</p>
    <p><b>3:30 pm · Guests arrive.</b> The prelude begins.</p>
    <p><b>4:00 pm · Ceremony.</b> Allow extra time if you’re including Communion.</p>
    <p><b>4:45 pm · Signatures and portraits.</b> Meet your witnesses, then gather for group photos.</p>
    <p><b>5:30 pm · Depart.</b> Allow time to walk to your pickup point or meet the band.</p>
    <p><b>6:30 pm · All clear.</b> Vendors finish cleanup and remove equipment.</p>
    ${row(go('photography'), link('/welcome#arrival', 'Directions for guests'))}`,
      ),
  )

  add(
    'destination',
    'Destination Weddings in New Orleans | St. George’s',
    'Planning from out of town',
    'arrival',
    'Wait for written confirmation of the church, priest and rehearsal time before booking travel.',
    row(btn('/weddings#inquire', 'Ask about a date'), go('gallery')),
    entry(
      'travel',
      'Planning from home',
      `<p>Send us your home city, possible dates and guest count. Tell us if you’d like your own priest to take part.</p>
    <p>Tell your officiant at least 30 days before the wedding. Ask which meetings need to be in person and whether you can do marriage preparation with a local pastor or counselor.</p>
    ${row(go('faith-and-remarriage'), fees)}`,
    ) +
      entry(
        'visit',
        'Visiting the church',
        `<p>Come to worship on Sunday, or include your travel dates in your inquiry to request a walkthrough. Ask about a video visit if you can’t make the trip.</p>
    <p>Check the route between your hotel, the church and reception, including drop-off points for guests who need the elevator.</p>
    ${row(link('/weddings#inquire', 'Start an inquiry'), link('/welcome#arrival', 'Find the entrance'))}`,
      ) +
      entry(
        'arrive',
        'For your wedding trip',
        `<p>Allow a weekday for your marriage license. For a Saturday service, a Thursday morning visit to the office leaves room for the usual 24-hour wait. Check state holidays first.</p>
    ${row(go('marriage-license'), link('/weddings/hotels', 'Compare nearby stays'))}`,
      ),
  )

  add(
    'weather',
    'Wedding Rain Plans & Hurricanes | New Orleans',
    'If the weather changes',
    'gate',
    'If you’re planning a second line, ask your band and reception venue where the music can move indoors.',
    link(alerts, 'NOLA Ready alerts'),
    `<p id="rain"><b>Rain.</b> Pick a covered spot for photos and arrange a ride for guests who planned to walk.</p>
    <p id="storm"><b>Severe weather.</b> Check with the parish and venue about closures before guests leave home.</p>
    <p id="change"><b>Changing the date.</b> Before you rebook, confirm the new date with the parish and ask your vendors which payments carry over.</p>`,
  )

  const picture = (id, heading, caption, action) =>
    `<section class="grid feature"><a href="/assets/${id}.webp" aria-label="Open full photograph of ${heading.toLowerCase()}">${photo(id)}</a><div><h2>${heading}</h2><p>${caption}</p>${action}</div></section>`
  add(
    'gallery',
    'Wedding Photos | St. George’s Church, New Orleans',
    'Weddings at St. George’s',
    'tower',
    'Select a photograph for a full-size view of the sanctuary or garden.',
    row(btn('/weddings#inquire', 'Ask about a visit'), fees),
    picture(
      'ceremony',
      'The wedding party',
      'The steps beneath the arch show where attendants can stand.',
      go('timeline'),
    ) +
      picture(
        'vows',
        'The view toward the altar',
        'The view from the aisle shows the altar flowers against the stained glass.',
        go('flowers'),
      ) +
      picture(
        'couple',
        'The exchange of vows',
        'Two grooms exchange vows with the priest at the altar.',
        go('ceremony'),
      ) +
      picture(
        'garden',
        'A garden portrait',
        'Ask about garden access for your date and an indoor location in case of rain.',
        go('photography'),
      ),
  )
}
