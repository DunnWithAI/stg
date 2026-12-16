import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { basename } from 'node:path'

const text = file => readFileSync(file, 'utf8')
const hash = bytes => createHash('sha256').update(bytes).digest('hex')
const manifest = JSON.parse(text('assets/responsive/images.json'))
export const immutable = 'public, max-age=31536000, immutable'
export const pageCache = 'public, max-age=60, must-revalidate'

// The browser only gets long-lived URLs for the exact bytes in that URL.
// The previous unversioned photo links stay usable through temporary redirects.
export function delivery(save) {
  const names = new Map()
  const aliases = new Map()
  function asset(file) {
    if (names.has(file)) return names.get(file)
    const bytes = readFileSync(file)
    const digest = hash(bytes)
    if (file.startsWith('assets/') && manifest[basename(file)] && manifest[basename(file)].digest !== digest)
      throw Error('Photo changed. Run node optimize-photos.mjs before publishing ' + file)
    const url = '/static/' + digest.slice(0, 20) + '/' + basename(file)
    save(url.slice(1), bytes)
    names.set(file, url)
    if (/^assets\/[^/]+$/.test(file)) aliases.set('/' + file, url)
    return url
  }

  const styles = new Map()
  function css(file) {
    if (!styles.has(file)) {
      const source = text(file).replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g,' ')
        .replace(/url\(\/(assets\/[\w.-]+)\)/g, (_, file) => 'url(' + asset(file) + ')')
      styles.set(file, source)
    }
    return styles.get(file)
  }
  function photo(tag, file, route, first) {
    const info = manifest[file]
    if (!info) throw Error('No responsive image metadata for ' + file)
    const original = asset('assets/' + file)
    const candidates = info.widths.map(w => [w, asset('assets/responsive/' + w + '-' + file)])
    // The homepage uses this photo as a shaded backdrop. Keep the original
    // available for the History feature and for direct links.
    const backdrop = route === '/' && file === 'archive.webp'
    if (!backdrop || !candidates.length) candidates.push([info.width, original])
    const srcset = candidates.map(([w, url]) => url + ' ' + w + 'w').join(', ')
    const lazy = tag.includes('loading="lazy"')
    let sizes = tag.match(/\ssizes="([^"]+)"/)?.[1] || '100vw'
    if (first && route === '/') sizes = '(max-width: 760px) 84vw, (max-width: 1600px) 40vw, 625px'
    else if (route === '/christmas-eve' && !lazy)
      sizes = '(max-width: 760px) 44vw, (max-width: 990px) 40vw, (max-width: 1600px) 19vw, 304px'
    else if (backdrop) sizes = '100vw'
    else if (first && route === '/history') sizes = '(max-width: 950px) min(86vw, 680px), min(45vw, 596px)'
    else if (route === '/team') sizes = '(max-width: 900px) 42vw, min(21vw, 270px)'
    else if (first && !['/tradition','/oaks'].includes(route))
      sizes = '(max-width: 760px) 100vw, (max-width: 1600px) 43vw, 688px'
    if (lazy) sizes = 'auto, ' + sizes
    const rest = tag.replace(/\s(?:src|srcset|sizes|width|height|fetchpriority)="[^"]*"/g, '').slice(0,-1)
    return `${rest} width="${info.width}" height="${info.height}" src="${original}" srcset="${srcset}" sizes="${sizes}"${first ? ' fetchpriority="high"' : ''}>`
  }
  function prepare(body, route) {
    let preload = ''
    const main = body.replace(/<img\b[^>]*\ssrc="\/assets\/([\w-]+\.webp)"[^>]*>/g, (tag,file) => {
      const first = !preload && !tag.includes('loading="lazy"')
      const result = photo(tag,file,route,first)
      if (first) {
        const set = result.match(/ srcset="([^"]+)"/)[1]
        const sizes = result.match(/ sizes="([^"]+)"/)[1]
        preload = `<link rel="preload" as="image" imagesrcset="${set}" imagesizes="${sizes}" fetchpriority="high">`
      }
      return result
    }).replace(/href="\/(assets\/[\w-]+\.webp)"/g, (_, file) => 'href="' + asset(file) + '"')

    // Inline the small compressed style bundle to avoid a network round trip
    // before first paint. Keep the order of the authored cascade.
    const files = ['tokens.css','site.css','compact.css']
    if (route === '/' || route === '/calendar' || route === '/christmas-eve') files.push('christmas.css')
    if (route === '/team' || route === '/history') files.push('about.css')
    files.push('visit.css')
    if (route === '/weddings') files.push('ceremony.css')
    if (route.startsWith('/event-space')) files.push('rooms.css')
    if (route === '/weddings/guide') files.push('planner.css')
    const fonts = ['dm-sans', route === '/weddings' ? 'newsreader' : 'fraunces']
    const head = preload + fonts.map(f => `<link rel="preload" as="font" href="${asset('assets/'+f+'.woff2')}" type="font/woff2" crossorigin>`).join('') +
      `<link rel="icon" type="image/svg+xml" sizes="any" href="${asset('assets/favicon.svg')}"><style>${files.map(css).join('\n')}</style>`
    const scripts = ['site.js']
    if (main.includes('data-sunday'))
      scripts.push('visit.js')
    if (main.includes('id="preferred-date"') || main.includes('id="plan-basics"') ||
        main.includes('class="plan-date"') || main.includes('id="headcount"'))
      scripts.push('wedding-tools.js')
    return { main, head, scripts: scripts.map(file => `<script src="${asset(file)}" defer></script>`).join('') }
  }
  function finish(routes) {
    const headers = ['/static/*\n  Cache-Control: ' + immutable,
      ...routes.map(path => path + '\n  Cache-Control: ' + pageCache)]
    headers.push(
      '/*\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Content-Type-Options: nosniff',
      'https://:project.pages.dev/*\n  X-Robots-Tag: noindex, nofollow, noarchive',
      'https://:branch.:project.pages.dev/*\n  X-Robots-Tag: noindex, nofollow, noarchive',
    )
    save('_headers', headers.join('\n') + '\n')
    return [...aliases].map(([old, url]) => old + ' ' + url + ' 302\n').join('')
  }
  return { prepare, finish, asset }
}
