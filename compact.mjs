// Public routes, navigation and redirects. The source sections in content.mjs also supply the legacy URL inventory.
import { pages as original, link, btn, email, phone, photo } from './content.mjs'

export const menu = {
  Visit: {
    'Your first Sunday': 'visit',
    'Directions & parking': 'visit#arrival',
    'Worship & livestream': 'visit#sunday',
  },
  Families: {
    'Sunday with kids': 'families',
    'This Sunday’s Gospel': 'faith-at-home/this-sunday',
    'Faith at home': 'faith-at-home',
    'Baptism & confirmation': 'baptism',
  },
  'Parish Life': {
    'Meals, music & volunteering': 'parish-life',
    'Care & funerals': 'care',
    'Member links': 'parish-life#members',
  },
  About: {
    'Episcopal faith & membership': 'episcopal',
    'Clergy, staff & vestry': 'team',
    'Our history': 'history',
  },
  'Weddings & Events': {
    'Church weddings': 'weddings',
    'Wedding inquiry': 'weddings#inquire',
    'Wedding weekend guide': 'weddings/guide',
    'Event spaces': 'event-space',
  },
}

export const redirects = {
  '/home': '/',
  '/im-new': '/visit',
  '/ministries': '/baptism',
  '/music-1': '/parish-life#music',
  '/13cb0170-46ab-4c73-ba5a-7c5977e17a51': '/team',
  '/welcome': '/visit',
  '/children-and-youth': '/families',
  '/baptisms-and-confirmations': '/baptism',
  '/explore-episcopal': '/episcopal',
  '/becoming-a-member': '/episcopal#joining',
  '/upcoming-events': '/calendar',
  '/stgteam': '/team',
  '/meet-the-vestry': '/team#vestry',
  '/pastoral-care-ministries': '/care',
  '/funerals': '/care#funerals',
  '/st-georges-history': '/history',
  '/our-pipe-organ': '/history#organ',
  '/parish-life-ministries': '/parish-life',
  '/outreach-ministries': '/parish-life',
  '/serve-on-sundays': '/parish-life#sundays',
  '/about-stg-music': '/parish-life#music',
  '/choirs': '/parish-life#music',
  '/my-st-georges': '/parish-life#members',
  '/concerts': '/calendar#concerts',
  '/benefitconcert': '/calendar#benefit',
  '/weddings/music': '/weddings/details#music',
  '/weddings/flowers': '/weddings/details#flowers',
  '/weddings/photography': '/weddings/details#photography',
  '/weddings/destination': '/weddings/planning#destination',
  '/weddings/timeline': '/weddings/planning#timeline',
  '/weddings/weather': '/weddings/planning#weather',
}
// Every legacy URL goes straight to a canonical page, including final slashes.
export function redirectTree(routes) {
  const tree = new Map()
  for (const [from, to] of Object.entries(redirects)) {
    if (routes.includes(from) || !routes.includes(to.split('#')[0])) throw Error('Invalid redirect ' + from)
    tree.set(from, to)
    tree.set(from + '/', to)
  }
  for (const path of routes) if (path !== '/') tree.set(path + '/', path)
  return tree
}
export function relink(html) {
  // Preserve query strings and existing section links from the original guides.
  return html.replace(/href="(\/[^"?#]*)(\?[^"#]*)?(#[^"]*)?"/g, (match, path, query='', hash='') => {
    if (!Object.hasOwn(redirects, path)) return match
    const [to, section] = redirects[path].split('#')
    const anchor = hash || (section ? '#' + section : path === '/outreach-ministries' ? '#breakfast' : '')
    return 'href="' + to + query + anchor + '"'
  })
}

const row = (...links) => `<div class="links">${links.join('')}</div>`
const entry = (id, heading, body) => `<section class="entry" id="${id}"><h2>${heading}</h2><div>${body}</div></section>`
const jump = (items) => `<nav class="quicklinks" aria-label="On this page">${items.map(([id,title]) => link('#'+id,title)).join('')}</nav>`
const feature = (id, heading, image, body) =>
  `<section class="grid feature ministry" id="${id}">${photo(image)}<div><h2>${heading}</h2>${body}</div></section>`
const mail = (title, subject, to = email) => link('mailto:'+to+'?subject='+encodeURIComponent(subject),title)
export const pages = Object.fromEntries(Object.entries(original).filter(([path]) => !redirects[path]))
for (const path of ['/welcome','/children-and-youth','/baptisms-and-confirmations','/explore-episcopal',
                    '/upcoming-events','/stgteam','/st-georges-history']) {
  pages[redirects[path]] = { ...original[path] }
}

pages['/parish-life'] = {
  title: 'Parish Life | Meals, Music & Service at St. George’s',
  h: 'Parish life', group: 'St. George’s in New Orleans', pic: 'neighbors',
  desc: 'Come for breakfast, carry the cross on Sunday or try a choir rehearsal. You’re welcome to join in before you decide whether to become a member.',
  actions: jump([['breakfast','Meals & outreach'],['sundays','Serve on Sundays'],['music','Music & choirs'],['members','Member links']]),
  html: feature('breakfast','A seat at the table','kitchen',
    `<h3>Dragon Café</h3><p>Every Sunday, volunteers cook a hot breakfast for anyone who needs it. Come as you are. We’re confirming the serving time.</p>
    ${row(link('/visit#arrival','Find the entrance'), mail('Help with breakfast','Dragon Café'))}
    <h3 id="morning">Morning Call</h3><p>On Mondays and Tuesdays from 9 to 10:30 am, stop by the parish hall for coffee, a light breakfast or a place to rest. There are restrooms and a place to charge your phone. Ask about food, clothing and housing resources.</p>
    ${row(mail('Help set up or clean up','Morning Call'),link('https://a.co/9WuUFd2','Morning Call wish list'))}
    <div id="families"><h3 id="teens">Can our family volunteer together?</h3><p>Kids can pick out clothing, pantry items or toiletries from the wish list. For teens, tell us their age, when they’re free and whether an adult can come. We’ll help you find a shift and explain who will be there.</p>${row(mail('Ask about a family shift','Family and teen volunteering'),link('/faith-at-home/serving','More ways to help'))}</div>`) +
    entry('sundays','Serve on Sundays',
      `<p>Welcome people at the door, read Scripture or help prepare for Communion. We’ll show you what to do. Tell us which service you attend and how often you’d like to help.</p>
      <p>At 10:30, older children can learn to carry the cross in the procession and help the priest at the altar. We call these helpers acolytes.</p>
      ${row(mail('Try a Sunday role','Worship ministry','info@stgeorge-nola.org'), link('/families#participate','Sunday with kids'))}`) +
    feature('music','Music & choirs','singers',
      `<p>Come sing with us at 10:30 on Sundays. Youth and adults also sing together on holy days and at Evensong, a service of sung evening prayer. Ryan Celestin can help you visit a rehearsal.</p>
      <p>In our seasonal children’s choir, kids in grades 1–5 learn songs through games. Carla Waterfield can share the next rehearsal and service dates.</p>
      ${row(mail('Children’s choir','Children’s choir','carlasmusikgarten@gmail.com'),mail('Youth and adult choir','Joining choir','ryan@stgeorge-nola.org'))}
      ${row(link('/calendar#concerts','Concerts'),link('/history#organ','Our painted organ pipes'))}`) +
    entry('members','Member links',
      `<p>Sign in to Realm, make a pledge or complete the checklist after an evening event.</p>
      ${row(btn('https://e.onrealm.org','Realm login'),link('/give','Gifts and pledges'),link('https://form.jotform.com/243165152103141','Exit checklist'))}
      <p>For a flower dedication, send the office your preferred date and the name or occasion you’d like to remember.</p>
      ${row(mail('Dedicate flowers','Flower dedication'),link('/team','Parish contacts'), link('/episcopal#joining','Become a member'))}`),
}
pages['/care'] = {
  title:'Pastoral Care & Funerals | St. George’s New Orleans',
  group:'Prayer and support', h:'Care & funerals', pic:'glass',
  desc:'When someone is ill, a baby arrives or someone you love dies, we’re here to listen. Call the parish office and ask to speak with a priest.',
  actions:row(btn('tel:+15048992811','Call (504) 899-2811'),link('#funerals','Planning a funeral')),
  html:entry('prayer','Prayer & meals',
    `<p>Leave your name and a way to reach you. You can save the details for a private conversation with a priest.</p>
    <p>If meals would help after a birth, illness or surgery, ask for the meal ministry.</p>${mail('Volunteer to bring meals','Meal ministry')}`) +
    entry('funerals','Planning a funeral',
      `<p>${original['/funerals'].desc}</p><p>Call ${phone}. A priest can help you choose readings and music, talk through the burial service and find ways for family and friends to take part.</p>
      ${row(original['/funerals'].actions,link('/event-space/parish-hall#memorials','A meal after the service'))}`),
}
pages['/calendar'].html += entry('concerts','Concerts',
  `<p>Interested in performing here? Tell us about your ensemble and possible dates.</p>
  ${link('/event-space/sanctuary#concerts','Host a concert')}
  <h3 id="benefit">October 25, 2026 · Benefit concert</h3><p>Our sanctuary concert and refreshments downstairs supported the parish feeding ministry.</p>
  ${row(link('/parish-life#breakfast','Help with breakfast'),link('/give','Make a gift'))}`)
pages['/episcopal'].html = pages['/episcopal'].html.replace(/<section id="join">[\s\S]*$/, '') +
  entry('joining','Becoming a member',
    `<div id="join"><p>${original['/becoming-a-member'].desc}</p>
    <p>If you’re baptized, tell us where and when, as best you remember. We can help you enroll, transfer from another parish or explore confirmation. If you’re new to baptism, we can start there.</p>
    <p>Members worship together, keep learning, serve our neighbors and make an annual pledge to support the parish.</p>
    ${row(mail('Ask about membership','Membership','lauren@stgeorge-nola.org'),link('/baptism','Baptism and confirmation'),link('/parish-life','Parish life'))}</div>`)


// Preserve the useful details and old section IDs. Give each guide just one
// introduction, one topic index and one return to the planner.
function collection(slug, h, title, pic, desc, chapters) {
  const body = chapters.map(([id, label]) => {
    const part = original['/weddings/'+id]
    const text = part.html.split('<section><h2>Back to your plans')[0]
      .replaceAll('<section ', '<div ').replaceAll('</section>', '</div>')
      .replaceAll('class="entry"', 'class="topic"')
      .replaceAll('<h2>', '<h3>').replaceAll('</h2>', '</h3>')
    return `<section id="${id}" class="entry chapter"><div><h2>${label}</h2><p>${part.desc}</p>
      ${id === 'music' ? link('/history#organ','About our pipe organ') : ''}
      ${id === 'weather' ? link('https://ready.nola.gov/stay-connected/emergency-alerts/','NOLA Ready alerts') : ''}</div>
      <div>${text}</div></section>`
  }).join('')
  pages['/weddings/'+slug] = {
    title, h, pic, desc, group:'St. George’s weddings', actions:jump(chapters),
    html:body + entry('more','Back to your plans',row(link('/weddings#resources','All wedding guides'),
      link('/weddings/guide','Wedding weekend planner'),link('/weddings#inquire','Ask about a date'))),
  }
}
collection('details','Ceremony details','Wedding Music, Flowers & Photography | St. George’s','vows',
  'What’s included and what to confirm with the parish before booking musicians, ordering flowers or arranging photography.',
  [['music','Music'],['flowers','Flowers'],['photography','Photos & video']])
collection('planning','Planning the day','Wedding Day Timeline & Travel | St. George’s','garden',
  'See how a 4 pm wedding could fit into four hours at St. George’s, from setup to the last pickup.',
  [['timeline','Sample timeline'],['destination','Travel plans'],['weather','Weather']])

for (const route of ['/weddings','/weddings/guide']) {
  const p = pages[route]
  const list = items => '<div class="pathlist">' + items.map(([key, title]) => link('/weddings/'+key,title)).join('') + '</div>'
  const directory = `<section id="resources"><h2>Planning your church wedding</h2><div class="grid">
  <div><p class="kicker">Getting started</p>${list([['gallery','Weddings in pictures'],['faith-and-remarriage','Faith, preparation & prior marriages'],['marriage-license','Orleans Parish marriage license']])}</div>
  <div><p class="kicker">The day itself</p>${list([['ceremony','The service, vows & readings'],['details','Music, flowers & photography'],['planning','Timeline, travel & weather']])}</div></div></section>`
  pages[route] = { ...p, html:p.html.replace(/<section id="resources">[\s\S]*?<\/section>/,directory) }
}
