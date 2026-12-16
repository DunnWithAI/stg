"""Exercise every event path, without opening an email app or submitting requests."""
from urllib.parse import urlparse, parse_qs
import sys
from playwright.sync_api import sync_playwright

base = sys.argv[1].rstrip('/') if len(sys.argv) > 1 else 'http://127.0.0.1:4173'
with sync_playwright() as pw:
    browser = pw.chromium.launch()
    for width in [320, 390, 1280]:
        page = browser.new_page(viewport={'width': width, 'height': 844},
                                is_mobile=width < 600, has_touch=True)
        page.set_default_timeout(10000)
        page.on('response', lambda r: print('Unexpected HTTP', r.status, r.url, flush=True) if r.status >= 400 and r.request.resource_type == 'document' else None)
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        def guard(route):
            if route.request.method != 'GET':
                errors.append('Unexpected submission')
                return route.abort()
            route.continue_()
        page.route('**/*', guard)
        page.goto(base + '/')
        if width < 600:
            page.click('#toggle')
        page.locator('#nav summary').filter(has_text='Weddings & Events').click()
        page.locator('#nav a[href="/event-space"]').click()
        page.wait_for_url(base + '/event-space', wait_until='domcontentloaded')
        page.locator('.event-rooms').wait_for(state='visible')
        assert page.url == base + '/event-space'
        assert page.locator('.room-cover').count() == 3
        paths = page.locator('.event-rooms li a').evaluate_all('links => links.map(a => a.href)')
        assert len(set(paths)) == 15
        page.fill('[name=From]', 'Preview')
        page.fill('[name=Event]', 'A different idea')
        page.click('form button.btn')
        assert 'A different idea' in page.input_value('.draft textarea')
        for url in paths:
            page.goto(base + '/event-space')
            page.locator('.event-rooms li a[href="' + url[len(base):] + '"]').click()
            page.wait_for_url(url, wait_until='domcontentloaded')
            assert page.url == url
            idea = page.locator('article:target')
            name = idea.locator('h3').inner_text()
            idea.locator('[data-occasion]').click()
            assert page.url.endswith('#inquire')
            assert page.input_value('[name=Event]') == name
            assert page.locator('[name=Space]:checked').count() == 1
            room = page.locator('[name=Space]:checked').input_value()
            page.fill('[name=From]', 'Sam & Co')
            page.fill('[name=Dates]', 'Monthly on Tuesdays')
            page.fill('[name=Details]', 'Access & cleanup?')
            page.click('form button.btn')
            link = urlparse(page.get_attribute('.draft a', 'href'))
            assert link.scheme == 'mailto' and link.path == 'coordinator@stgeorge-nola.org'
            fields = parse_qs(link.query)
            assert name in fields['subject'][0]
            body = fields['body'][0]
            assert body == page.input_value('.draft textarea')
            assert all(v in body for v in [name, room, 'Sam & Co', 'Monthly on Tuesdays', 'Access & cleanup?'])
            assert 'hold' not in body and 'payment' not in body
            page.locator('[name=Space]:not(:checked)').first.check()
            assert not page.is_visible('.draft')
            page.click('form button.btn')
            assert page.input_value('.draft textarea').count('Space: ') == 2
            assert not page.evaluate('localStorage.length || sessionStorage.length')
        assert not errors, errors
        page.close()
        print(f'{width}px: directory, 15 drafts and multi-room edits passed.', flush=True)
    page = browser.new_page(java_script_enabled=False)
    page.goto(base + '/event-space/kitchen#food-trucks')
    assert page.is_visible('#food-trucks') and page.is_visible('#inquire a[href^="mailto:"]')
    assert not page.is_visible('#inquire form')
    browser.close()
