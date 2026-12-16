import { delivery, immutable, pageCache } from './delivery.mjs'
import { sunday } from './visit.mjs'
import { menu, pages, redirectTree, relink } from './compact.mjs'
import { btn, link, photo, arrow, phone, email, maps, live, pageantStart, pageantTime, vigilStart } from './content.mjs'
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { resolve, dirname, extname } from 'node:path'
const sundayData = JSON.stringify(JSON.parse(readFileSync('sunday.json', 'utf8'))).replaceAll(
  '<',
  '\\u003c',
)
const separateOutput = process.argv.includes('--compact')
const output = separateOutput ? 'output/compact-site' : 'dist'
const review = process.argv.includes('--review'),
  host = 'https://www.stgeorge-nola.org'
const variants = ['/oaks', '/', '/tradition']
const routes = ['/', ...Object.keys(pages)]
const redirects = redirectTree(routes)
const brand = `<a class="brand" href="/"><i class="crest" aria-hidden="true"></i><span>St. George’s<small>Episcopal Church</small></span></a>`
const glyph = (key) =>
  `<svg class="symbol" aria-hidden="true" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">${
    {
      sun: '<path d="M2 29h36M7 34h26M11 29a9 9 0 1 1 18 0M20 4v11M9 10l4 7m-10 2 5 3m23-12-4 7m10 2-5 3M16 9h8"/>',
      pin: '<path d="M33 16q0 8-13 21Q7 24 7 16a13 13 0 1 1 26 0Z"/><circle cx="20" cy="16" r="5"/>',
      cal: '<rect x="4" y="8" height="28" width="32" rx="3"/><path d="M12 4v8m16-8v8M4 16h32M11 23h2m6 0h2m6 0h2M11 29h2m6 0h2m6 0h2"/>',
      heart: '<path d="M20 35C-18 10 15-4 20 13 25-4 58 10 20 35Z"/>',
    }[key]
  }</svg>`
const christmasBanner = `<a class="christmas-banner seasonal" href="/christmas-eve">
  <svg aria-hidden="true" viewBox="0 0 32 36" fill="currentColor"><path d="m16 0 2.4 12.8 9-6.2-6.5 9L32 18l-11.1 2.4 6.5 9-9-6.2L16 36l-2.4-12.8-9 6.2 6.5-9L0 18l11.1-2.4-6.5-9 9 6.2Z"/></svg>
  <span><strong>Christmas Eve at <time datetime="${pageantStart}">${pageantTime}</time></strong> Children’s pageant <span class="extra">· No rehearsal needed</span></span>
  ${arrow}
</a>`
const header = (notice = '') => `<a class="skip" href="#main">Skip to content</a>${notice}<header class="mast"><div class="headerin">${brand}<button id="toggle" aria-expanded="false" aria-controls="nav">Menu<span></span></button><nav id="nav" aria-label="Primary">${Object.entries(
  menu,
)
  .map(
    ([title, links]) =>
      `<details><summary>${title}<span></span></summary><div class="menu">${Object.entries(links)
        .map(([label, path]) => `<a href="/${path}">${label}</a>`)
        .join('')}</div></details>`,
  )
  .join(
    '',
  )}<a href="/upcoming-events">Calendar</a><a class="join" href="/welcome">Join us Sunday ${arrow}</a></nav></div></header>`
const footer = `<footer><div class="wrap"><div class="foot">${brand}<div><a href="${maps}">4600 St. Charles Avenue<br>New Orleans, LA 70115</a></div><div>${phone}<br><a href="mailto:${email}">${email}</a></div></div><div class="footlow"><span>© St. George’s Episcopal Church</span><a href="/stgteam">Contact</a><a href="/give">Give</a><a href="/my-st-georges">Member links</a><a href="https://www.instagram.com/stgeorgenola">Instagram</a><a href="https://www.facebook.com/StGeorgeNOLA/">Facebook</a>${review ? '<a href="/options" target="_top">Compare designs</a>' : ''}</div><details class="privacy"><summary>Privacy</summary><p>We use Google Analytics cookies to count visits and actions such as opening directions or preparing an inquiry. The site prepares email drafts on your device. We don’t send the contents to Analytics. You choose when to send your message. <a href="https://policies.google.com/technologies/partner-sites">How Google uses data</a></p></details></div></footer>`
const service = `<div class="service"><div class="wrap"><a href="#first-visit">${glyph('sun')}<span><b>Sunday worship</b>8:00 am &amp; 10:30 am</span></a><a href="${maps}">${glyph('pin')}<span><b>4600 St. Charles Avenue</b>New Orleans, LA 70115</span></a><a href="/upcoming-events">${glyph('cal')}<span><b>Parish calendar</b>See what’s coming up ${arrow}</span></a></div></div>`
const action = `<div class="links">${btn('#first-visit', 'Plan your first visit')}${link('/children-and-youth', 'Kids & families')}</div>`
const slideList = [
  ['tower', 'St. Charles Avenue'],
  ['sanctuary', 'Inside the sanctuary'],
  ['choristers', 'Children’s choir'],
  ['kitchen', 'Dragon Café'],
]
const historic = `<section class="hero"><div class="slides">${slideList.map(([id, name], i) => `<div class="slide${i === 0 ? ' active' : ''}" data-name="${name}" aria-hidden="${i !== 0}">${photo(id, i === 0)}</div>`).join('')}</div><div class="wrap hero-in"><p class="loc">Uptown New Orleans</p><h1>Faith for the<br>whole family.</h1><p class="sub">Welcome to St. George’s, an Episcopal church on St. Charles Avenue where children are part of worship from the very start.</p>${action}</div>
<div class="controls" hidden><span aria-live="polite">St. Charles Avenue</span><button aria-label="Previous photograph">${arrow}</button><button aria-label="Next photograph">${arrow}</button></div></section>`
const rays = `<svg class="rays" aria-hidden="true" viewBox="0 0 100 85" stroke="currentColor" stroke-width="7" fill="none" stroke-linecap="round"><path d="m10 54 25 10M25 15l28 32M70 7l-1 29"/></svg>`
const bright = `<section class="bright-in wrap"><div><p class="loc">Uptown New Orleans</p><h1>Bring the kids.<br><span>Wiggles and all.</span></h1><p class="sub">Come to St. George’s on Sunday at 8:00 or 10:30&nbsp;am. At 10:30, kids can sit with you, play near the altar or join Sunday school.</p>${action}</div><div class="arch">${photo('choristers', true)}${rays}${glyph('heart')}</div></section>`
const quiet = `<section class="quiet-in"><div class="quietpic">${photo('sanctuary', true)}</div><div><p class="loc">New Orleans, Louisiana</p><h1>Welcome to<br>St. George’s</h1><p class="sub">An Episcopal parish on St. Charles Avenue. Join us for prayer, music and Holy Communion. Children are welcome at every service.</p>${action}</div></section>`
const home = (mode) => `${[historic, bright, quiet][mode]}${service}
<section class="wrap pairblock first" id="first-visit" tabindex="-1">
<div class="storypic">${photo(mode === 1 ? 'font' : 'choristers')}${mode === 1 ? '' : rays}</div>
<div><h2>Your first Sunday</h2><p>We’re glad you’re coming. We’ll greet you at the door and give you a bulletin so you can follow along.</p>
${sunday}<p>Come a little before 10:30 if you’d like to try the nursery or Sunday school downstairs. No sign-up needed. You’re welcome to stay with your child. Running late? Come on in.</p><p>Kids can color in the pew or play in the pray-ground. Park your stroller or wagon downstairs or take it up in the elevator.</p>
<div class="links">${btn('/welcome', 'More about Sunday')}${link('/welcome#arrival', 'Map & parking')}</div></div></section>
<section class="faith"><div class="wrap"><div><p class="loc">Between Sundays</p><h2>Faith begins with a question.</h2><p>“How do I know God hears me?” Try a way to answer together, or start with a short prayer at the dinner table.</p></div><div class="pathlist">${link('/faith-at-home/this-sunday', 'This Sunday’s Gospel for kids')}${link('/faith-at-home', 'Prayers to try at home')}${link('/explore-episcopal', 'What Episcopalians believe')}${link('/baptisms-and-confirmations', 'Baptism and confirmation')}${link('/st-georges-history#look', 'Find the dragon in the window')}</div></div></section>
<section class="wrap pairblock reverse"><div class="storypic">${photo('kitchen')}</div><div><p class="loc">Parish life</p><h2>Sunday starts in the kitchen.</h2><p>Before the choir sings, neighbors are gathering for a hot breakfast at Dragon Café. Come eat with us or lend a hand.</p>${link('/outreach-ministries', 'Meals and volunteering')}<div class="links">${link('/upcoming-events', 'Upcoming events')}${link(live, 'Livestream')}</div></div></section>
<section class="history">${photo('archive')}<div class="wrap"><p class="loc">Our parish history</p><h2>Our roots in<br>New Orleans</h2>${link('/st-georges-history', 'Read our history')}</div></section>
<section class="wrap pairblock"><div class="storypic">${photo('garden')}</div><div><h2>Weddings and gatherings</h2><p>Our sanctuary seats up to 300 for weddings. Downstairs, the parish hall and kitchen host meals, meetings and classes.</p><div class="pathlist">${link('/weddings', 'Getting married here')}${link('/weddings/guide', 'Plan a wedding weekend')}${link('/event-space', 'Events &amp; Gatherings')}${link('/event-space/kitchen', 'Ask about the kitchen')}</div></div></section>`
const compare = `<div class="wrap review"><p class="loc">St. George’s Episcopal Church</p><h1>Three ways to welcome families</h1><p>Switch between homepages at desktop or phone width. Follow links inside the preview or open a design on its own.</p><div class="bar">${['1 · Under the oaks', '2 · Wiggles and all', '3 · Sunday light'].map((s, i) => `<button data-option="${variants[i]}" aria-pressed="${i === 1}">${s}</button>`).join('')}<button id="mobile" aria-pressed="false">Phone width</button>${link('/', 'Open full page', 'textlink full')}</div><div class="frame"><iframe src="/" title="Selected website design"></iframe></div></div>`
const desc =
  'Visit St. George’s Episcopal Church in Uptown New Orleans. Sunday worship at 8 and 10:30 am, children’s programs, family prayers, weddings and event space.'
const schema = {
  '@context': 'https://schema.org',
  '@type': 'Church',
  '@id': host + '/#church',
  name: 'St. George’s Episcopal Church',
  url: host + '/',
  image: host + '/assets/tower.webp',
  telephone: '+15048992811',
  email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: '4600 St. Charles Avenue',
    addressLocality: 'New Orleans',
    addressRegion: 'LA',
    postalCode: '70115',
    addressCountry: 'US',
  },
}
const pageantName = 'Christmas Eve Service and Children’s Christmas Pageant'
function pageantSchema(url, image) {
  return JSON.stringify({
    '@context': 'https://schema.org', '@type': 'Event', name: pageantName,
    startDate: pageantStart, url, image, description: pages['/christmas-eve'].desc,
    location: { '@type': 'Place', name: schema.name, address: schema.address },
    organizer: { '@type': 'Organization', name: schema.name, url: schema.url },
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    eventStatus: 'https://schema.org/EventScheduled',
  })
}
function pageantCalendar() {
  const stamp = date => date.toISOString().slice(0, 19).replace(/[-:]/g, '') + 'Z'
  // Only the start is confirmed. Leave the end open rather than assuming a Sunday duration.
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//St Georges New Orleans//Christmas Eve//EN',
    'BEGIN:VEVENT', 'UID:christmas-eve-' + pageantStart.slice(0, 10) + '@stgeorge-nola.org',
    'DTSTAMP:' + stamp(new Date()), 'DTSTART:' + stamp(new Date(pageantStart)),
    'SUMMARY:' + pageantName,
    'LOCATION:' + [schema.address.streetAddress, schema.address.addressLocality, schema.address.addressRegion].join('\\, '),
    'URL:' + host + '/christmas-eve', 'END:VEVENT', 'END:VCALENDAR', '',
  ].join('\r\n')
}
function render(path, files) {
  const mode = variants.indexOf(path),
    p = pages[path],
    opt = path === '/options',
    err = path === '/404',
    privatePage = opt || err || (mode >= 0 && path !== '/'),
    canonical = host + (mode >= 0 ? '/' : path)
  const title = opt
    ? 'Compare designs'
    : err
      ? 'Page not found'
      : p?.title || 'St. George’s Episcopal Church | New Orleans'
  const mast = mode < 0 ? header() : header(path === '/' ? christmasBanner : '')
    .replace('class="join" href="/welcome"', 'class="join" href="#first-visit"')
  const body = opt
    ? compare
    : err
      ? `<section class="wrap lost"><h1>We couldn’t find this page.</h1><div class="links">${btn('/', 'Go home')}${link('/visit', 'Visit')}${link('/calendar', 'Calendar')}${link('/team', 'Contact us')}</div></section>`
      : mode >= 0
        ? home(mode)
        : p.body ?? `<div class="pageintro${path === '/weddings' ? ' wedding-intro' : ''}"><div class="wrap"><div><p class="loc">${p.group}</p><h1>${p.h}</h1><p class="sub">${p.desc}</p>${p.actions}</div>${photo(p.pic, true)}</div></div><div class="wrap prose">${p.html}</div>`
  const { main, head, scripts } = files.prepare(body, path)
  // Set the no-script default at build time. Recheck before paint on cached pages.
  const until = path === '/calendar' ? vigilStart : path === '/' || path === '/christmas-eve' ? pageantStart : null
  const seasonClass = until && Date.now() < Date.parse(until) ? ' class="christmas"' : ''
  const event = path === '/christmas-eve' && seasonClass
    ? `<script type="application/ld+json" id="pageant-event">${pageantSchema(canonical, host + files.asset('assets/' + p.pic + '.webp'))}</script>`
    : ''
  const season = until ? `${event}<script>
    const upcoming = Date.now() < Date.parse('${until}')
    document.documentElement.classList.toggle('christmas', upcoming)
    if (!upcoming) document.getElementById('pageant-event')?.remove()
  </script>` : ''
  const analytics = privatePage || review ? '' : `<script src="${files.asset('analytics.js')}" defer></script>`
  return `<!doctype html><html lang="en"${seasonClass}><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title>
<meta name="description" content="${p?.desc || desc}">${privatePage ? '<meta name="robots" content="noindex">' : ''}
<link rel="canonical" href="${canonical}"><meta property="og:title" content="${title}"><meta property="og:description" content="${p?.desc || desc}"><meta property="og:url" content="${canonical}"><meta property="og:type" content="website"><meta property="og:image" content="${host}${files.asset('assets/' + (p?.pic || 'choristers') + '.webp')}">
${season}${head}
<noscript><style>#toggle,.mapgrid,#nearby .bar,#timing aside,.bar#choices{display:none}
@media(max-width:990px){.mast,.historic .mast{position:static;color:var(--ink)}.headerin,.quiet .headerin{display:block;padding:16px 0}#nav{display:block;position:static;padding:8px 0;overflow:visible;max-height:none;box-shadow:none}}</style></noscript>${scripts}${analytics}${main.includes('data-sunday') ? `<script type="application/json" id="sunday-data">${sundayData}</script>` : ''}<script type="application/ld+json">${JSON.stringify({ ...schema, image: host + files.asset('assets/tower.webp') })}</script></head>
<body id="top" class="${['historic', 'bright', 'quiet'][mode] || 'inner bright'}">${opt ? '' : mast}<main id="main">${main}${path === '/weddings' || path === '/weddings/guide' ? ' <p class="wrap caption photo-credits">Photography · <a href="/weddings/second-line#photo-credit">Derek Bridges</a> and <a href="/weddings/streetcar-rental#photo-credit">Infrogmation of New Orleans</a></p>' : ''}</main>${opt ? '' : footer}</body></html>`
}
function save(name, body) {
  const file = output + '/' + name
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, body)
}
function build() {
  rmSync(output, { recursive: true, force: true })
  mkdirSync(output, { recursive: true })
  const files = delivery(save)
  save('christmas-eve.ics', pageantCalendar())
  for (const license of ['dm-sans','newsreader','fraunces']) {
    const file = 'assets/' + license + '-OFL.txt'
    save(file, readFileSync(file))
  }
  for (const path of [
    ...routes,
    '/404',
    ...(review ? ['/options', ...variants.filter((v) => v !== '/')] : []),
  ])
    save(path === '/' ? 'index.html' : path.slice(1) + '.html', relink(render(path, files)))
  save(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map((r) => '<url><loc>' + host + r + '</loc></url>').join('')}</urlset>`,
  )
  const rules = Array.from(redirects, ([from, to]) => from + ' ' + to + ' 301\n').join('')
  save('_redirects', rules + files.finish(routes))
  save('_routes.json', JSON.stringify({ version: 1, include: ['/api/sunday', '/404', '/404/'], exclude: [] }))
  save('robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + host + '/sitemap.xml\n')
  console.log('Built', routes.length, 'public pages' + (review ? ' and comparison previews' : ''))
}
if (process.argv.includes('--serve')) {
  const mime = {
    '.webp': 'image/webp',
    '.ics': 'text/calendar',
    '.svg': 'image/svg+xml',
    '.woff2': 'font/woff2',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.xml': 'application/xml',
    '.txt': 'text/plain',
    '.html': 'text/html',
  }
  const aliases = Object.fromEntries(readFileSync(output + '/_redirects','utf8').split('\n')
    .filter(s => s.startsWith('/assets/')).map(s => s.split(' ').slice(0,2)))
  createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost')
    let path = url.pathname
    if (Object.hasOwn(aliases, path)) {
      res.writeHead(302, { Location: aliases[path] + url.search })
      return res.end()
    }
    if (redirects.has(path)) {
      const [to, id] = redirects.get(path).split('#')
      res.writeHead(301, { Location: to + url.search + (id ? '#' + id : '') })
      return res.end()
    }
    let file = resolve(
      output,
      '.' + (path === '/' ? '/index.html' : extname(path) ? path : path + '.html'),
    )
    if (
      path === '/404' ||
      !file.startsWith(resolve(output) + '/') ||
      !existsSync(file) ||
      !statSync(file).isFile()
    ) {
      file = output + '/404.html'
      res.statusCode = 404
    }
    res.setHeader('Content-Type', mime[extname(file)] || 'application/octet-stream')
    res.setHeader('Cache-Control', res.statusCode === 200 && path.startsWith('/static/') ? immutable :
      process.argv.includes('--cached') && routes.includes(path) ? pageCache : 'no-store')
    res.end(readFileSync(file))
  }).listen(Number(process.env.PORT || 4173), '127.0.0.1', () =>
    console.log('http://127.0.0.1:' + (process.env.PORT || 4173) + (separateOutput ? '/parish-life' : '/')),
  )
} else build()
