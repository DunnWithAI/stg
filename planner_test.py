"""Playwright checks for the public wedding plan. Never transmit a request."""
from pathlib import Path
import os
import sys
from playwright.sync_api import sync_playwright

BASE = sys.argv[1].rstrip('/') if len(sys.argv) > 1 else 'http://127.0.0.1:4173'
SCREENSHOTS = os.environ.get('STG_SCREENSHOTS')


def test(browser, width):
    context = browser.new_context(viewport={'width': width, 'height': 844},
                                  timezone_id='America/Chicago', has_touch=True,
                                  is_mobile=width < 600)
    errors = []
    page = context.new_page()
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.clock.set_fixed_time('2026-12-14T12:00:00Z')
    page.set_default_timeout(7500)

    def go(path):
        assert page.goto(BASE + path).status == 200
        page.evaluate('document.fonts.ready')

    def shot(name, selector):
        if SCREENSHOTS:
            page.locator(selector).first.evaluate("e=>e.scrollIntoView({behavior:'instant'})")
            page.wait_for_timeout(100)
            page.screenshot(path=str(Path(SCREENSHOTS) / f'{name}-{width}.png'))

    def verify_clear():
        if page.locator('.draft').count():
            assert not page.is_visible('.draft')
            assert not page.input_value('.draft textarea')
            assert not page.get_attribute('.draft a.action', 'href')

    def no_overflow():
        assert page.evaluate("document.body.scrollWidth <= innerWidth"), page.url

    go('/weddings#inquire')
    page.fill('[name=From]', 'Test Couple')
    page.fill('#preferred-date', '2027-10-02')
    page.fill('[name=Time]', '4 pm')
    page.fill('[name=Guests]', '120')
    page.click('#inquire button.btn')
    assert '2027-10-02' in page.input_value('.draft textarea')
    page.fill('#preferred-date', '2027-10-09')
    verify_clear()
    assert page.input_value('[name=From]') == 'Test Couple'
    no_overflow()
    go('/weddings/guide#timing')
    assert page.input_value('#date') == '2027-10-09'
    assert page.input_value('#plan-time') == '16:00'
    assert page.input_value('#plan-guests') == '120'
    assert not page.locator('#note, #note-tools, #plan-link, a[href="#guest"]').count()
    assert 'Guest notes' not in page.inner_text('main')
    shot('weekend', '#timing')
    for slug in ('second-line', 'streetcar-rental'):
        go('/weddings/' + slug)
        assert page.input_value('#wedding-day') == '2027-10-09'
    page.fill('#wedding-day', '2027-10-16')
    go('/weddings/reception-venues')
    assert page.input_value('#headcount') == '120'
    assert not page.locator('tr.fits').count()
    page.select_option('#layout', '1')
    assert page.locator('tr.fits').count() == 1
    page.click('a[href*="?venue=2"]')
    page.wait_for_load_state()
    assert page.input_value('#date') == '2027-10-16'
    go('/weddings/hotels')
    page.click('a[href*="?hotel=6"]')
    page.wait_for_load_state()
    assert 'The Chloe' in page.inner_text('#venue option:checked')
    assert 'Hampton Inn' in page.inner_text('#hotel option:checked')
    page.select_option('#hotel', '5')
    page.fill('#date', '2027-10-23')
    page.fill('#plan-time', '14:30')
    assert not page.locator('#deadline-download').count()
    assert 'Sep 25, 2027' in page.inner_text('#dates')
    page.reload()
    assert page.input_value('#hotel') == '5'
    assert page.input_value('#venue') == '2'
    assert page.input_value('#date') == '2027-10-23'
    assert page.input_value('#plan-time') == '14:30'
    assert page.locator('#trip a').count() == 2
    no_overflow()
    shot('locations', '#guest')
    assert 'Test Couple' not in page.evaluate('JSON.stringify(sessionStorage)')
    page.emulate_media(media='print')
    page.evaluate("window.dispatchEvent(new Event('beforeprint'))")
    assert page.is_visible('#print-plan')
    printed = page.inner_text('#print-plan')
    assert 'October 23, 2027' in printed and '2:30 pm' in printed
    assert 'St. Charles Inn' in printed and 'The Chloe' in printed
    assert 'Guest note' not in printed
    assert 'deposit' not in page.inner_text('#print-plan')
    page.emulate_media(media='screen')
    go('/weddings#inquire')
    assert '2027-10-23' == page.input_value('[name=Dates]')
    assert page.input_value('[name=Time]') == '2:30 pm'
    recipient = browser.new_page()
    recipient.clock.set_fixed_time('2026-12-14T12:00:00Z')
    recipient.goto(BASE + '/weddings/guide?plan=1&venue=2&hotel=5&date=2027-10-23&time=14:30#guest')
    assert 'The Chloe' in recipient.inner_text('#guest')
    assert 'St. Charles Inn' in recipient.inner_text('#guest')
    assert not recipient.locator('#note, #plan-fields, #plan-basics').count()
    assert not recipient.evaluate('sessionStorage.getItem("stg.wedding.v1")')
    assert len(recipient.locator('#trip a').all()) == 3
    go('/weddings/guide#timing')
    page.click('#clear-plan')
    page.reload()
    assert not page.input_value('#date')
    assert not page.input_value('#venue')
    assert not page.input_value('#plan-time')
    recipient.close()
    context.close()
    assert not errors, errors
    print(width, 'OK', flush=True)


with sync_playwright() as play:
    browser = play.chromium.launch()
    for w in (390, 1280, 320):
        test(browser, w)
    browser.close()
