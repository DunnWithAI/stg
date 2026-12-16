"""Test the public calendar and local email drafts without submitting any inquiries."""
from playwright.sync_api import sync_playwright
import os,sys,json
from pathlib import Path
from urllib.parse import unquote
base=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:4173'
out=os.getenv('STG_SCREENSHOTS')
with sync_playwright() as pw:
    b=pw.chromium.launch()
    for width in [390,1260]:
        p=b.new_page(viewport=dict(width=width,height=890),timezone_id="America/Chicago",is_mobile=width<600,has_touch=True)
        p.set_default_timeout(8500)
        errors=[]
        p.on("response",lambda r:print("SUNDAY",r.status,flush=True) if r.url.endswith("/api/sunday") else None)
        p.on("pageerror",lambda e:errors.append(str(e)))
        def go(path):
            assert p.goto(base+path).status==200
            assert p.locator('html').get_attribute('data-intake')!='live'
            p.evaluate('document.fonts.ready')
        def screenshot(id):
            if not out:return
            p.locator(id).first.evaluate("e=>e.scrollIntoView()")
            p.wait_for_timeout(100)
            p.screenshot(path=str(Path(out)/(id[1:]+str(width)+'.png')))
        def unexpected(route):
            errors.append('Unexpected form transmission')
            route.abort()
        p.route('**/api/requests',unexpected)
        go('/')
        p.click('.service a[href="#first-visit"]')
        if base.startswith('https:'):p.wait_for_function("""()=>document.querySelector('.sunday-source').innerText.startsWith('Parish calendar')""")
        print(width,p.inner_text('[data-week]'),p.inner_text('[data-times]')[:134],flush=True)
        if "DECEMBER 20" in p.inner_text('[data-week]'):
            assert 'DTSTART:20261220T163000Z' in unquote(p.locator('[data-times] a').nth(1).get_attribute('href'))
        screenshot('#first-visit')
        go('/visit')
        assert 'drop' in p.inner_text('#parking')
        assert 'sports jerseys' in p.inner_text('#first-questions')
        assert 'other families' not in p.inner_text('main')
        screenshot('#first-questions')
        go('/families')
        screenshot('#teachers')
        assert not p.locator('.register').count()
        assert p.locator('#updates a[href^="mailto:"]').is_visible()
        go('/faith-at-home/this-sunday')
        screenshot('#story')
        for path in ['/weddings','/event-space']:
            go(path)
            form=p.locator('#inquire form')
            for name,val in dict(From="Sample",Dates='2028-05-20' if path=='/weddings' else 'Summer 2027',Time='4 pm',Guests='92').items():
                form.locator('[name='+name+']').fill(val)
            if path=='/event-space':form.locator('[name=Event]').fill('Meeting')
            form.locator('button.btn').first.click()
            assert 'temporary hold' not in p.input_value('.draft textarea')
            assert not form.locator('.intake, [type=email]').count()
            assert form.locator('.draft a').get_attribute('href').startswith('mailto:coordinator@stgeorge-nola.org?')
            form.locator('[name=Dates]').fill('2028-06-01' if path=='/weddings' else 'April 2027')
            assert not p.is_visible('.draft')
        # Simulate a transient failure without contacting the upstream calendar.
        attempts = []
        today = p.evaluate("new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Chicago'}).format(new Date())")
        def delayed_calendar(route):
            attempts.append(1)
            if len(attempts)==1:
                return route.fulfill(status=503, json={'error':'unavailable'})
            route.fulfill(json={'asOf':today,'events':[]})
        p.route('**/api/sunday',delayed_calendar)
        go('/')
        p.wait_for_function("()=>document.querySelector('.sunday-source').innerText.startsWith('Parish calendar')")
        assert len(attempts)==2

        # Sunday stays front and center. Only the banner and dated details expire at 4 pm Central.
        p.route('https://calendar.google.com/**', lambda route:route.fulfill(body=''))
        p.clock.set_fixed_time('2026-12-24T21:59:00Z')
        go('/')
        assert 'Wiggles and all.' in p.inner_text('h1')
        assert p.is_visible('.bright-in a[href="#first-visit"]')
        assert 'Christmas Eve at 4 pm' in p.inner_text('.christmas-banner')
        p.click('.christmas-banner')
        p.wait_for_url(base+'/christmas-eve')
        assert 'Christmas Eve with kids in New Orleans' in p.inner_text('h1')
        intro = p.inner_text('.christmas-intro')
        assert 'December 24, 2026 at 4 pm' in intro
        assert 'No rehearsal' in intro
        assert 'full Christmas Eve Mass with Holy Communion' in intro
        assert 'Silent Night' in intro and 'candlelight' in intro
        assert all(word in p.inner_text('#pageant') for word in ['costumes', 'pew', 'pray-ground', 'toys'])
        photos = p.locator('.pageant-portraits img, #pageant img')
        assert photos.count() == 3
        photos.last.scroll_into_view_if_needed()
        photos.evaluate_all('images => Promise.all(images.map(img => img.decode()))')
        angels = photos.last.bounding_box()
        assert abs(angels['height'] - angels['width'] * 519 / 565) < 1
        if width == 390:
            assert p.locator('#pageant h3').first.bounding_box()['y'] >= angels['y'] + angels['height'] + 16
        assert '4600+St+Charles' in p.get_attribute('.christmas-intro .btn', 'href')
        with p.expect_download() as download:
            p.click('a[download]')
        assert 'DTSTART:20261224T220000Z' in Path(download.value.path()).read_text()
        p.click('a[href="/calendar#christmas"]')
        p.wait_for_url(base+'/calendar#christmas')
        assert '4 pm' in p.inner_text('#christmas') and '11:30 pm' in p.inner_text('#christmas')
        assert p.locator('#concerts a').count()==1
        p.click('#concerts a')
        p.wait_for_url(base+'/event-space/sanctuary#concerts')
        assert p.is_visible('#concerts [data-occasion]')

        p.clock.set_fixed_time('2026-12-24T22:00:00Z')
        go('/')
        assert 'Bring the kids' in p.inner_text('h1') and 'Christmas Eve' not in p.inner_text('h1')
        assert not p.is_visible('.christmas-banner')
        p.click('a.btn[href="#first-visit"]')
        assert p.url.endswith('/#first-visit')
        go('/christmas-eve')
        assert 'once it’s confirmed' in p.inner_text('main')
        assert '4 pm' not in p.inner_text('main') and not p.is_visible('a[download]')
        assert not p.locator('#pageant-event').count()
        go('/calendar')
        assert '11:30 pm' in p.inner_text('#christmas')
        p.clock.set_fixed_time('2026-12-25T05:30:00Z')
        go('/calendar')
        assert '11:30 pm' not in p.inner_text('#christmas')
        assert p.is_visible('#christmas a[href="/christmas-eve"]')
        assert p.is_visible('#christmas a[href="/visit#arrival"]')
        assert not errors,errors
        p.close()
    b.close()
