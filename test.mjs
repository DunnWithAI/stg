import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { pages as standardPages } from './content.mjs'
import { pages, redirects, menu } from './compact.mjs'
const output = process.argv.includes('--compact') ? 'output/compact-site' : 'dist'
const paths = ['/', ...Object.keys(pages)],
  titles = new Set(),
  audit = new Set()
const get = (path) => readFileSync(output + '/' + (path === '/' ? 'index' : path.slice(1)) + '.html', 'utf8')
const sitemap = readFileSync(output + '/sitemap.xml', 'utf8')
const preview = existsSync(output + '/options.html')
const headers = readFileSync(output + '/_headers', 'utf8')
assert(headers.includes('/static/*\n  Cache-Control: public, max-age=31536000, immutable'))
assert(!headers.includes('/api') && !headers.includes('/parish-review'))
const assets = new Set()
for (const route of paths) assert(headers.includes('\n' + route + '\n  Cache-Control: public, max-age=60, must-revalidate'))
{
  const rules = readFileSync(output + '/_redirects', 'utf8')
  for (const old of Object.keys(standardPages)) {
    if (pages[old]) continue
    const target = redirects[old]
    assert(target && rules.includes(old + ' ' + target + ' 301\n'), old)
    const [dest, id] = target.split('#')
    assert(pages[dest] && (!id || get(dest).includes('id="' + id + '"')), target)
  }
}
for (const group of Object.values(menu)) {
  for (const value of Object.values(group)) assert(pages['/' + value.split('#')[0]], value)
}
for (const path of ['/parish-life','/team','/families','/faith-at-home/this-sunday',
  '/weddings/second-line','/weddings/streetcar-rental','/weddings/hotels','/weddings/reception-venues']) {
  assert(pages[path], 'Missing guide or landing page ' + path)
}
let links = 0
for (const path of [...paths, ...(preview ? ['/oaks', '/tradition', '/options'] : []), '/404']) {
  const text = get(path),
    title = text.match(/<title>([^<]*)<\/title>/)[1]
  assert.equal((text.match(/<h1>/g) || []).length, 1, path)
  assert(!text.includes('undefined'), path)
  assert.match(text, /<link rel="icon" [^>]*href="\/static\/[a-f0-9]{20}\/favicon\.svg">/, path)
  if (path !== '/options') {
    assert.equal((text.match(/class="crest" aria-hidden="true"/g) || []).length, 2, path)
    assert.match(text, /url\(\/static\/[a-f0-9]{20}\/mark\.svg\)/, path)
  }
  if (path.startsWith('/weddings')) {
    const main = text.split('<main id="main">')[1].split('</main>')[0]
    assert(!/A note (?:for your guests|for your photographer|you can send)|A room request you can adapt|Please pause your travel plans|\[number\] guests/i.test(main), path)
  }
  if (path === '/team' || path === '/history') {
    const main = text.match(/<main id="main">([\s\S]*?)<\/main>/)[1]
    for (const [, href] of main.matchAll(/href="([^"]+)"/g))
      assert(!href.startsWith('#') && !href.startsWith(path + '#'), 'Unnecessary jump: '+href)
    for (const anchor of path === '/team' ? ['staff','families','vestry'] : ['wooden-church','maps','cadiz','school','remembrance','letter','katrina','look','organ'])
      assert(main.includes('id="' + anchor + '"'), 'Keep bookmark ' + path + '#' + anchor)
    if (path === '/history') {
      for (const [year,sheet] of [[1896,'189603/?sp=70'],[1909,'190905/?sp=66']]) {
        assert(main.includes('href="https://www.loc.gov/resource/g4014nm.g03376' + sheet + '"'))
        assert.match(main, new RegExp('href="/static/[a-f0-9]{20}/sanborn-' + year + '[.]webp"'))
      }
      const letter = 'https://exhibits.lgbtran.org/exhibits/show/upstairs-lounge-fire/item/64'
      assert(main.includes('<blockquote cite="' + letter + '">') && main.includes('href="' + letter + '"'))
      assert(main.includes('datetime="1973-06-28"'))
    }
    if (path === '/team') {
      assert(main.includes('tel:+15048992811') && main.includes('mailto:coordinator@stgeorge-nola.org'))
      assert(!main.includes('Meet the vestry') && !main.includes('gate.webp'))
    }
  }
  if (path.startsWith('/weddings')) {
    assert(!/weddings#calendar|id="calendar"|date hold|payment schedule|deadline-download|\$250 deposit|deposit refund|90.day payment/i.test(text), path)
    if (path === '/weddings' || path === '/weddings/ceremony') {
      assert(text.includes('.pdf#page=3') && !text.includes('Compare services'), path)
    }
    if (path === '/weddings/details') assert(!text.includes('$500'), path)
    if (path === '/weddings') {
      assert(text.includes('From $3,000') && !text.includes('$2,000'), path)
      assert(text.includes('id="preferred-date" type="date" required'))
      assert(!text.includes('class="intake"'))
      assert(!text.includes('proposed-terms') && !text.includes('Proposed terms'))
      const terms = text.match(/<aside id="wedding-terms"[\s\S]*?<\/aside>/)?.[0] || ''
      for (const phrase of ['$500 deposit', '60 days before the wedding', '$2,500 to pay', '90 days’ notice', 'half your deposit ($250)', 'nonrefundable'])
        assert(terms.includes(phrase), 'Missing wedding term: ' + phrase)
      assert(text.includes('id="wedding-faq"') && text.includes('#Can_I_19_3'))
    }
  }
  assert(!/(?:drive|docs|forms)\.google\.com|forms\.gle/.test(text), path + ' links to a hosted document')
  if (
    [
      '/',
      '/visit',
      '/families',
      '/episcopal',
      '/weddings',
      '/weddings/guide',
      '/event-space',
    ].includes(path)
  ) {
    assert(text.includes('elevator') && !/confirmed entrance|ask before you visit/i.test(text), path)
    if (path !== '/weddings/guide') assert(text.includes('stroller or wagon'), path)
  }
  const ids = Array.from(text.matchAll(/\sid="([^"]+)"/g), (m) => m[1])
  assert.equal(ids.length, new Set(ids).size, path + ' duplicate IDs')
  if (paths.includes(path)) {
    assert(!titles.has(title) && title.length <= 60, title)
    titles.add(title)
    assert(sitemap.includes(path + '</loc>'))
    assert(text.includes('rel="canonical" href="https://www.stgeorge-nola.org' + path + '"'))
    const data = Array.from(text.matchAll(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs), m => JSON.parse(m[1]))
    const churches = data.filter(item => item['@type'] === 'Church')
    assert.equal(churches.length, 1, path)
    const events = data.filter(item => item['@type'] === 'Event')
    if (path === '/christmas-eve' && text.includes('<html lang="en" class="christmas">')) {
      assert.equal(events.length, 1)
      assert.equal(events[0].url, 'https://www.stgeorge-nola.org/christmas-eve')
      assert.equal(events[0].startDate, '2026-12-24T16:00:00-06:00')
      assert.equal(events[0].location.name, churches[0].name)
      assert.deepEqual(events[0].location.address, churches[0].address)
    } else assert.equal(events.length, 0, path)
  } else assert(text.includes('noindex') && !sitemap.includes(path + '</loc>'))
  for (const [, href] of text.matchAll(/\s(?:href|src)="([/#][^"]*)"/g)) {
    const [to, hash] = href.split('#'),
      dest = to.split('?')[0] || path
    if (/\.\w+$/.test(dest)) {
      assert(existsSync(output + dest), href)
      continue
    }
    assert(
      dest === path ||
        paths.includes(dest) ||
        (preview && ['/options', '/oaks', '/tradition'].includes(dest)),
      path + ' to ' + href,
    )
    if (hash) assert(get(dest).includes('id="' + hash + '"'), path + ' missing ' + href)
    if (path !== dest && paths.includes(path)) audit.add(dest)
    links++
  }
  assert(!text.includes('rel="stylesheet"'), 'Unexpected blocking CSS on ' + path)
  for (const [asset, digest] of text.matchAll(/\/static\/([a-f0-9]{20})\/[\w.-]+/g)) {
    if (assets.has(asset)) continue
    assert.equal(createHash('sha256').update(readFileSync(output+asset)).digest('hex').slice(0,20), digest)
    assets.add(asset)
  }
  for (const [tag] of text.matchAll(/<img\b[^>]*>/g)) {
    assert(tag.includes('width="') && tag.includes('height="') && tag.includes('srcset="/static/'), tag)
  }
  if (path === '/team' || path === '/history')
    assert(!text.includes('/wedding-tools.js') && !text.includes('/visit.js'))
}
for (const path of paths) assert(audit.has(path), 'No link to ' + path)
console.log(
  'Checked',
  paths.length,
  'public pages, metadata, image files,',
  links,
  'internal links and anchors.',
)

const redirectsFile = readFileSync(output + '/_redirects', 'utf8').trim().split('\n')
const permanent = redirectsFile.filter(line => line.endsWith(' 301')).map(line => line.split(' '))
assert.equal(new Set(permanent.map(([from]) => from)).size, permanent.length)
const tree = new Map(permanent.map(([from,to]) => [from,to]))
for (const [from, to] of tree) {
  const [path, anchor] = to.split('#')
  assert(!paths.includes(from) && paths.includes(path), from + ' must reach a canonical page')
  if (anchor) assert(get(path).includes('id="' + anchor + '"'), to)
  if (!from.endsWith('/')) assert.equal(tree.get(from + '/'), to)
}
for (const path of paths) {
  if (path !== '/') assert.equal(tree.get(path + '/'), path)
  const html = get(path)
  assert(!/class="intake"|Try the signup|Test online request|Preview only|class="register"/i.test(html))
  if (!preview) assert.equal((html.match(/\/analytics\.js"/g) || []).length, 1)
}
assert(!tree.has('/404-page') && !tree.has('/404'))
assert.equal(tree.get('/home/'), '/')
assert.equal(tree.get('/im-new'), '/visit')
assert.equal(tree.get('/music-1'), '/parish-life#music')
assert.equal(tree.get('/benefitconcert'), '/calendar#concerts')
assert.equal(tree.get('/ministries'), '/baptism')
assert.equal(tree.get('/13cb0170-46ab-4c73-ba5a-7c5977e17a51'), '/team')
for (const path of ['/calendar', '/event-space/sanctuary'])
  assert(!/id="benefit"|#benefit\b|October 25, 2026|Our benefit concert/i.test(get(path)), path + ' references the retired concert')
assert(get('/calendar').includes('href="/event-space/sanctuary#concerts"'))
assert(get('/').includes('<h1>Bring the kids.<br><span>Wiggles and all.</span></h1>'))
assert(get('/').includes('class="christmas-banner seasonal" href="/christmas-eve"'))
for (const path of ['/families', '/calendar', '/faith-at-home/seasons'])
  assert(get(path).includes('href="/christmas-eve"'), path)
for (const path of ['/', '/calendar', '/christmas-eve']) {
  assert(get(path).includes('datetime="2026-12-24T16:00:00-06:00"'), path)
  if (path !== '/') assert(get(path).includes('Children’s Christmas Pageant'), path)
}
const invite = readFileSync(output + '/christmas-eve.ics', 'utf8')
assert(invite.includes('\r\nDTSTART:20261224T220000Z\r\n'))
assert(invite.includes('URL:https://www.stgeorge-nola.org/christmas-eve\r\n'))
assert(!/DTEND:|DURATION:/.test(invite))
assert(get('/families').includes('Email Lauren for family updates'))
console.log('Checked', tree.size, 'one-hop 301 redirects and production form settings.')
