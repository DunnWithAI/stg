from playwright.sync_api import sync_playwright
import os,sys
from urllib.parse import parse_qs,urlparse
from pathlib import Path
base=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:4173'
D=Path(os.environ["STG_SCREENSHOTS"]) if os.getenv("STG_SCREENSHOTS") else None
errs=[]
with sync_playwright() as pw:
 b=pw.chromium.launch()
 for w in [390,1280,320]:
  page=b.new_page(viewport=dict(width=w,height=865),timezone_id='America/Chicago',has_touch=True,is_mobile=w<500)
  page.clock.set_fixed_time("2026-12-14T16:00:00Z")
  page.on('pageerror',lambda e:errs.append(str(e)))
  page.set_default_timeout(7000)
  def go(path):
   assert page.goto(base+path).status==200
   page.evaluate('document.fonts.ready')
   assert not page.locator('[href*="docs.google"],[href*="drive.google"]').count()
  def shot(name,sel):
   if w==320 or not D:return
   page.locator(sel).evaluate("e=>e.scrollIntoView()");page.wait_for_timeout(100)
   page.screenshot(path=str(D/(name+str(w)+'.png')))
  go('/visit#arrival')
  assert "stroller or wagon" in page.inner_text('#elevator')
  shot('arrival','#arrival')
  for i in [2,1,0]:
   page.locator('.point').nth(i).tap()
   assert page.locator('#landmark'+str(i)+' p').is_visible()
  shot('inside','#inside')
  requests=[]
  page.on('request', lambda req:requests.append(req.url) if req.method=='POST' else None)
  go('/weddings')
  assert not page.locator('#calendar, .datebox, .intake, #payments, #hold').count()
  assert page.locator('.wedding-steps li').count()==4
  assert 'sacrament' in page.inner_text('.pageintro')
  assert page.locator('.wedding-intro a').count()==1
  assert page.get_attribute('.wedding-intro a','href')=='#inquire'
  assert page.locator('.wedding-nav a').count()==5
  assert page.locator('.wedding-nav').evaluate('''nav=>{
   const links=[...nav.children].map(a=>a.getBoundingClientRect())
   return nav.scrollWidth<=nav.clientWidth && links.every((r,i)=>r.height>=44 &&
    r.top===links[0].top && (!i || r.left-links[i-1].right>=10))
  }''')
  shot('checklist','#ceremony')
  faq=page.locator('#wedding-faq details')
  assert faq.count()==9
  for item in faq.all():
   item.locator('summary').tap()
   assert item.locator('p').is_visible()
   assert page.evaluate('document.body.scrollWidth <= innerWidth')
  assert '60 days' in page.inner_text('#wedding-faq')
  assert 'approve another qualified person' in page.inner_text('#wedding-faq')
  assert page.locator('#wedding-faq a[href$="#Can_I_18_3"]').count()==1
  assert 'member rates' in page.inner_text('#fees') and 'rector' in page.inner_text('#fees')
  assert page.locator('#fees [href="tel:+15048992811"]').count()
  terms=page.inner_text('#wedding-terms').lower()
  assert all(v in terms for v in ['signed agreement','$500 deposit','60 days','90 days','$250','$2,500'])
  assert 'proposed' not in terms and 'parish review' not in terms
  shot('terms','#wedding-terms')
  assert 'authorized by the Episcopal Church' in page.inner_text('#services')
  service=page.get_attribute('#services a[href*=".pdf"]','href')
  assert service.startswith('https://www.episcopalcommonprayer.org/') and service.endswith('.pdf#page=3')
  assert page.locator('#services a[href$="#Can_I_18_1"]').count()==1
  assert 'From $3,000' in page.inner_text('#fees') and not page.locator('#fees dl').count()
  assert 'organist and a wedding coordinator' in page.inner_text('#fees')
  shot('service','#services')
  page.click('main a[href="#inquire"]')
  shot('interest','#inquire')
  page.fill('[name=From]','Test & Partner')
  for value in ('','2026-12-13'):
   page.fill('#preferred-date',value)
   page.click('#inquire button.btn')
   assert not page.is_visible('.draft')
  page.fill('#preferred-date','2027-10-02')
  page.click('#inquire button.btn')
  msg=page.input_value('.draft textarea')
  assert 'Test & Partner' in msg and 'Preferred date: 2027-10-02' in msg
  assert all(token not in msg.lower() for token in ['hold','deposit','payment'])
  mail=urlparse(page.get_attribute('.draft a','href'))
  assert mail.scheme=='mailto' and mail.path=='coordinator@stgeorge-nola.org'
  assert parse_qs(mail.query)=={'subject':['Wedding inquiry'],'body':[msg]}
  page.fill('#preferred-date','2027-10-09')
  assert not page.is_visible('.draft') and not page.get_attribute('.draft a','href')
  assert not requests,requests
  go('/weddings/faith-and-remarriage#previous')
  assert 'one calendar year' in page.inner_text('#previous') and 'third or later' in page.inner_text('#previous')
  go('/weddings/ceremony#choices')
  assert 'Civil Marriage' in page.inner_text('#choices')
  assert service==page.get_attribute('.pageintro a.btn','href')
  go('/weddings/details#music')
  assert '$500' not in page.inner_text('#players')
  go('/weddings/guide#timing')
  assert page.input_value('#date') == '2027-10-09'
  assert 'Start planning transport' in page.inner_text('#dates')
  go('/weddings/reception-venues')
  page.fill('#headcount','75')
  assert not page.locator('tr.fits').count()
  page.select_option('#layout','1')
  assert page.locator('tr.fits').count()==1
  page.click('[href="/weddings/guide?venue=1#timing"]')
  page.wait_for_url('**/weddings/guide?venue=1#timing',wait_until='domcontentloaded')
  assert 'Church to reception' in page.inner_text('#trip')
  assert 'Superior Seafood' in page.inner_text('#venue option:checked')
  go('/weddings/hotels')
  page.click('[href="/weddings/guide?hotel=6#timing"]')
  page.wait_for_url('**/weddings/guide?hotel=6#timing',wait_until='domcontentloaded')
  assert 'Hampton Inn' in page.inner_text('#hotel option:checked')
  for slug in ['second-line','streetcar-rental']:
   go('/weddings/'+slug)
   page.fill('#wedding-day','2027-02-09')
   assert ('blackout' in page.inner_text('.plan-date'))==(slug=='streetcar-rental')
   if w==1280:shot(slug,'header')
  print(w,'OK',flush=True)
  page.close()
 b.close()
assert not errs,errs
