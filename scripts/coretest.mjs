import puppeteer from 'puppeteer-core'
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const browser = await puppeteer.launch({ executablePath: '/usr/bin/chromium', headless: 'new', args: ['--no-sandbox','--disable-gpu','--autoplay-policy=no-user-gesture-required'] })
const page = await browser.newPage()
await page.setViewport({ width: 390, height: 844, isMobile: true })
page.on('dialog', d => d.accept())
const errors = []
page.on('pageerror', e => errors.push(e.message))
const clickText = async (t, w = 900) => {
  const ok = await page.evaluate((tt) => { const b=[...document.querySelectorAll('button')].find(x=>x.textContent.includes(tt)||(x.getAttribute('aria-label')||'').includes(tt)); if(!b) return false; b.click(); return true }, t)
  if (!ok) throw new Error('click fail ' + t)
  await sleep(w)
}
const check = async (t, w) => {
  const ok = await page.waitForFunction((tt) => document.body.innerText.toLowerCase().includes(tt.toLowerCase()), { timeout: 9000 }, t).then(() => true).catch(() => false)
  if (!ok) throw new Error(`MISSING "${t}" at ${w}`)
  console.log(`  ok ${w}`)
}
const back = async () => {
  await page.evaluate(() => document.querySelector('button[aria-label="Back to the world"]')?.click())
  await page.waitForFunction(() => document.body.innerText.includes('Happy Birthday'), { timeout: 4000 })
  await sleep(300)
}
const seed = async (o) => {
  await page.evaluate((o) => {
    sessionStorage.setItem('exit-wait-shown', '1')
    const base = { stars: [], secrets: [], lettersOpened: [], quizCompleted: false, quizPerfect: false, wifeMode: false, muted: false, journeyCompleted: false, distanceVisited: false, noticesRead: [], jarNotes: [] }
    localStorage.setItem('small-world-for-wife-v1', JSON.stringify({ ...base, ...o }))
  }, o)
  await page.reload({ waitUntil: 'domcontentloaded' })
  await sleep(400)
}
const unlock = async (p) => {
  const hasLock = await p.evaluate(() => !!document.querySelector('input[aria-label="day"]'))
  if (!hasLock) return
  await p.evaluate(() => {
    const set = (label, value) => {
      const el = document.querySelector(`input[aria-label="${label}"]`)
      const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set
      setter.call(el, value)
      el.dispatchEvent(new Event('input', { bubbles: true }))
    }
    set('day', '14')
    set('month', '08')
    set('year', '2009')
  })
  await sleep(200)
  const ok = await p.evaluate(() => { const b=[...document.querySelectorAll('button')].find(x=>x.textContent.includes('Open your birthday world')); if(!b) return false; b.click(); return true })
  if (!ok) throw new Error('unlock click fail')
  await sleep(1500)
}
const enter = async (p = page) => {
  await unlock(p)
  await clickText('Light up your birthday world', 1500)
  await clickText('Enter our little world', 1200)
  await p.waitForFunction(() => document.body.innerText.includes('Happy Birthday'), { timeout: 5000 })
}
const goTo = async (title, w = 1300, p = page) => {
  for (let i = 0; i < 20; i++) {
    const found = await p.evaluate((tt) => {
      const b = [...document.querySelectorAll('button')].find(x => x.textContent.includes(tt) || (x.getAttribute('aria-label') || '').includes('Go to: ' + tt))
      if (b) { b.click(); return true }
      return false
    }, title)
    if (found) { await sleep(w); return }
    const nextOk = await p.evaluate(() => {
      const b = document.querySelector('button[aria-label="Next place"]')
      if (!b) return false
      b.click(); return true
    })
    if (!nextOk) throw new Error(`goTo: cannot navigate deck to "${title}"`)
    await sleep(450)
  }
  throw new Error(`goTo: never reached "${title}"`)
}
let pass = true
try {
  // 1. reduced-motion boot: enter works without animation
  const rmPage = await browser.newPage()
  await rmPage.setViewport({ width: 390, height: 844, isMobile: true })
  await rmPage.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }])
  await rmPage.goto('http://localhost:4173/', { waitUntil: 'domcontentloaded' })
  await rmPage.evaluate(() => localStorage.clear())
  await rmPage.reload({ waitUntil: 'domcontentloaded' })
  await unlock(rmPage)
  await rmPage.evaluate(() => [...document.querySelectorAll('button')].find(b => b.textContent.includes('Light up your birthday world'))?.click())
  await rmPage.waitForFunction(() => document.body.innerText.includes('world stood still'), { timeout: 8000 })
  await rmPage.evaluate(() => [...document.querySelectorAll('button')].find(b => b.textContent.includes('Enter our little world'))?.click())
  await rmPage.waitForFunction(() => document.body.innerText.includes('Happy Birthday'), { timeout: 8000 })
  console.log('  ok reduced-motion boot to hub')
  await rmPage.close()

  await page.goto('http://localhost:4173/', { waitUntil: 'domcontentloaded' })
  await page.evaluate(() => localStorage.clear())
  await page.reload({ waitUntil: 'domcontentloaded' })

  // 2. stars persistence
  await seed({})
  await enter()
  await goTo('The Star Garden', 1200)
  const tapStar = await page.evaluate(() => {
    const b = [...document.querySelectorAll('button')].find(x => x.textContent.includes('Tap them slowly'))
    if (b) { b.click(); return true }
    const any = document.querySelector('button[aria-label*="star" i], button[role="button"]')
    return !!any
  })
  if (!tapStar) throw new Error('no star found')
  await page.evaluate(() => {
    const cands = [...document.querySelectorAll('button')]
    for (const b of cands) {
      const lbl = (b.getAttribute('aria-label') || b.textContent || '').toLowerCase()
      if (lbl.includes('star') || /star-\d/.test(lbl)) { b.click(); return }
    }
    for (const b of cands) { if (b.textContent && b.textContent.trim()) { b.click(); return } }
  })
  await sleep(800)
  const starCount = await page.evaluate(() => JSON.parse(localStorage.getItem('small-world-for-wife-v1') || '{}').stars?.length || 0)
  if (starCount < 1) throw new Error('star not persisted')
  console.log(`  ok stars persist (${starCount} collected)`)
  await back()

  // 3. final letter unlock + Golden Brown
  await seed({
    stars: Array.from({ length: 24 }, (_, i) => `star-${String(i + 1).padStart(2, '0')}`),
    lettersOpened: ['letter-miss', 'letter-sad', 'letter-overthink'],
    quizCompleted: true, quizPerfect: true,
    distanceVisited: true,
  })
  await enter()
  await goTo('The Final Letter')
  await check('The Birthday Letter', 'final unlocked')
  await clickText('Open your birthday letter', 700)
  await check('happy birthday ishu', 'letter visible')
  await clickText('now make a wish', 600)
  await page.evaluate(() => {
    const candles = [...document.querySelectorAll('button')].filter((b) =>
      (b.getAttribute('aria-label') || '').startsWith('blow out candle'),
    )
    candles.forEach((b) => b.click())
  })
  await sleep(1200)
  await check('17th Birthday', 'birthday reveal')
  await clickText('one last thing', 800)
  await check('The end', 'finish stage')
  const ls = await page.evaluate(() => JSON.parse(localStorage.getItem('small-world-for-wife-v1') || '{}'))
  if (!ls.journeyCompleted) throw new Error('journey not completed')
  console.log('  ok final letter opens + journey completes')
  await back()

  // 4. wife mode
  await seed({ secrets: ['secret-moon','secret-flower','secret-footer-star','secret-hold-heart','secret-idle','secret-repeat','secret-photo','secret-page-title'] })
  await enter()
  await goTo('Something is glowing', 800)
  await check('Wife mode activated', 'wife mode toast')
  await sleep(600)
  const wife = await page.evaluate(() => JSON.parse(localStorage.getItem('small-world-for-wife-v1') || '{}').wifeMode)
  if (!wife) throw new Error('wifeMode not saved')
  console.log('  ok wife mode activates + persists')

  // 5. no horizontal overflow anywhere
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  if (overflow > 1) throw new Error(`horizontal overflow: ${overflow}px`)
  console.log('  ok no horizontal overflow')

  console.log('\n=== CORE FLOW: ALL PASSED ===')
  if (errors.length) { console.log('page errors:', errors); pass = false }
} catch (err) {
  console.error('FAILED:', err.message)
  if (errors.length) console.log('page errors:', errors)
  pass = false
} finally {
  await browser.close()
}
process.exitCode = pass ? 0 : 1
