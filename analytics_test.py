"""Exercise the canonical hostname using local assets only. No traffic reaches Google."""
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

site = 'https://www.stgeorge-nola.org'
root = Path('dist').resolve()

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page()
    tag_requests, errors = [], []
    page.on('pageerror', lambda error: errors.append(str(error)))

    def local(route):
        u = urlsplit(route.request.url)
        if u.hostname == 'www.googletagmanager.com':
            tag_requests.append(u.query)
            return route.fulfill(status=200, content_type='text/javascript', body='')
        if u.hostname not in ('www.stgeorge-nola.org', 'example.pages.dev'):
            return route.abort()
        file = (root / (u.path.lstrip('/') or 'index.html')).resolve()
        if not file.suffix:
            file = file.with_suffix('.html')
        if root in file.parents and file.is_file():
            return route.fulfill(path=file)
        return route.fulfill(status=404,body='')

    page.route('**/*', local)
    page.goto('https://example.pages.dev/weddings')
    assert not tag_requests
    for path,kind in [('/weddings','wedding'),('/event-space','event')]:
        page.goto(site + path + '?secret=never-send&utm_source=parish#also-private')
        page.fill('input[name=From]', 'Sensitive Visitor')
        page.fill('input[name=Dates]', '2029-09-12')
        if kind == 'event':
            page.fill('input[name=Event]', 'Birthday')
        page.fill('textarea[name=Details]', 'unshared@example.com')
        page.click('#inquire form button.btn')
        assert page.locator('.draft').is_visible()
        data = page.evaluate('window.dataLayer.map(arr => Array.from(arr))')
        assert [args[1] for args in data if args[0]=='event'] == ['page_view', kind + '_inquiry_draft']
        config = data[1][2]
        assert config['page_location'] == site + path and config['campaign_source'] == 'parish'
        for private in ['never-send','also-private','Sensitive Visitor','2029-09-12','Birthday','unshared@example.com']:
            assert private not in str(data)
    assert tag_requests == ['id=G-XRXV4WHL33'] * 2 and not errors, (tag_requests, errors)
    browser.close()
    print('Passed local-only GA4 tag, hostname, query, fragment and email draft checks.')
