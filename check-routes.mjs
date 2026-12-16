// Read-only HTTP regression test. Run npm test first, then pass the intended origin.
import { readFileSync } from 'node:fs'
import { strict as assert } from 'node:assert'
const base = new URL(process.argv[2] || 'http://127.0.0.1:4173').origin
const paths = Array.from(readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g), m => new URL(m[1]).pathname)
const redirects = new Map(readFileSync('dist/_redirects', 'utf8').trim().split('\n')
  .filter(s => s.endsWith(' 301')).map(s => s.split(' ').slice(0, 2)))
const errors = ['/404-page', '/404-page/', '/404', '/404/', '/stg-launch-missing-example', '/cart', '/search']
const q = '?utm_source=parish&via=bulletin'
const tasks = [
  ...paths.map(path => [path, 200]),
  ...errors.map(path => [path, 404]),
  ...Array.from(redirects, ([path, dest]) => [path, 301, dest]),
  ...Array.from(redirects, ([path, dest]) => [path + q, 301, dest.replace(/(#|$)/, q + '$1')]),
]
const failures = []
const results = []
const documents = new Map()
let cursor = 0
async function run() {
  while (cursor < tasks.length) {
    const [path, expected, target] = tasks[cursor++]
    try {
      const response = await fetch(base + path, { redirect: 'manual', signal: AbortSignal.timeout(15000) })
      const to = response.headers.get('location')
      const actual = to ? new URL(to, base + path).href : ''
      const text = await response.text()
      results.push({path, expected, status: response.status, target: target || '', actual})
      assert.equal(response.status, expected, 'HTTP ' + response.status + ', wanted ' + expected)
      if (target) assert.equal(actual, base + target)
      if (expected === 200) {
        assert(text.includes('rel="canonical" href="https://www.stgeorge-nola.org' + path + '"'), 'canonical')
        assert(!text.includes('name="robots" content="noindex'), 'HTML noindex')
        documents.set(path, text)
      }
    } catch (e) {
      failures.push({path, error: e.message})
    }
  }
}
await Promise.all(Array.from({length: 4}, run))
for (const [from, dest] of redirects) {
  const [to, hash] = dest.split('#')
  if (!documents.has(to) || (hash && !documents.get(to).includes('id="' + hash + '"')))
    failures.push({path: from, error: 'missing final destination ' + dest})
}
const summary = {base, checkedAt: new Date().toISOString(), pages: paths.length, permanent: redirects.size, queries: redirects.size, errors: errors.length, failures}
console.log(JSON.stringify(process.argv.includes('--json') ? {...summary, results} : summary, null, 2))
if (failures.length) process.exitCode = 1
