// Only the canonical parish website reports visits. No preview, error or draft data.
;(() => {
  const origin = 'https://www.stgeorge-nola.org'
  if (location.origin !== origin || navigator.globalPrivacyControl || navigator.doNotTrack === '1') return
  const canonical = document.querySelector('link[rel="canonical"]')?.href
  if (canonical !== origin + location.pathname) return

  const id = 'G-XRXV4WHL33'
  window.dataLayer = window.dataLayer || []
  function gtag() {
    window.dataLayer.push(arguments)
  }
  const config = {
    page_location: canonical,
    page_referrer: document.referrer ? new URL(document.referrer).origin : '',
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    send_page_view: false,
  }
  // Do not send arbitrary query strings, fragments, addresses or email links.
  const query = new URLSearchParams(location.search)
  for (const key of ['source', 'medium', 'campaign']) {
    const value = query.get('utm_' + key)
    if (/^[a-z][a-z0-9_-]{0,47}$/i.test(value || '')) {
      config['campaign_' + (key === 'campaign' ? 'name' : key)] = value
    }
  }
  gtag('js', new Date())
  gtag('config', id, config)
  const measure = name => gtag('event', name, { send_to: id })
  measure('page_view')
  const tag = document.createElement('script')
  tag.async = true
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id
  document.head.append(tag)

  document.addEventListener('click', event => {
    const a = event.target.closest('a[href]')
    if (!a) return
    if (a.download?.endsWith('.ics')) measure('calendar_save')
    if (a.hostname === 'maps.apple.com' ||
        (a.hostname === 'www.google.com' && a.pathname.startsWith('/maps/'))) measure('directions_click')
    if (a.hostname === 'onrealm.org' && a.pathname.includes('/form/give/')) measure('giving_click')
  })
  document.addEventListener('submit', event => {
    const form = event.target
    if (event.defaultPrevented && form.matches('.inquiry form') && form.querySelector('.draft:not([hidden])')) {
      measure(form.elements.namedItem('Event') ? 'event_inquiry_draft' : 'wedding_inquiry_draft')
    }
  })
})()
