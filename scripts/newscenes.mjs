import puppeteer from 'puppeteer-core'
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const browser = await puppeteer.launch({ executablePath: '/usr/bin/chromium', headless: 'new', args: ['--no-sandbox','--disable-gpu','--autoplay-policy=no-user-gesture-required'] })
const page = await browser.newPage()
await page.setViewport({ width: 390, height: 844, isMobile: true })
const errors = []
const audioFails = []
page.on('pageerror', e => errors.push('pageerror: ' + e.message))
page.on('console', m => { if (m.type()==='error') errors.push('console: ' + m.text()) })
page.on('requestfailed', r => {
  if (r.url().includes('/audio/') && r.failure()?.errorText !== 'net::ERR_ABORTED') {
    audioFails.push(r.url() + ' (' + (r.failure()?.errorText || '') + ')')
  }
})
page.on('dialog', d => d.accept())
const clickText = async (t, w = 900) => {
  const ok = await page.evaluate((tt) => {
    const b = [...document.querySelectorAll('button')].find(x => x.textContent.includes(tt) || (x.getAttribute('aria-label') || '').includes(tt))
    if (!b) return false
    b.click(); return true
  }, t)
  if (!ok) throw new Error(`click "${t}" failed`)
  await sleep(w)
}
const closeModal = async () => {
  await page.evaluate(() => document.querySelector('button[aria-label="Close"]')?.click())
  await page.waitForFunction(() => !document.querySelector('[role="dialog"]'), { timeout: 3000 }).catch(() => {})
  await sleep(300)
}
const back = async () => {
  await page.evaluate(() => document.querySelector('button[aria-label="Back to the world"]')?.click())
  await page.waitForFunction(() => document.body.innerText.includes('Happy Birthday'), { timeout: 4000 })
  await sleep(300)
}
const has = (t) => page.evaluate((tt) => document.body.innerText.toLowerCase().includes(tt.toLowerCase()), t)
const check = async (t, w) => {
  const ok = await page
    .waitForFunction(
      (tt) => document.body.innerText.toLowerCase().includes(tt.toLowerCase()),
      { timeout: 9000 },
      t,
    )
    .then(() => true)
    .catch(() => false)
  if (!ok) throw new Error(`MISSING "${t}" at ${w}`)
  console.log(`  ok ${w}`)
}
const unlock = async () => {
  const hasLock = await page.evaluate(() => !!document.querySelector('input[aria-label="day"]'))
  if (!hasLock) return
  await page.evaluate(() => {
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
  await clickText('Open your birthday world', 1500)
}
const enter = async () => {
  await unlock()
  await clickText('Light up your birthday world', 1500)
  await clickText('Enter our little world', 1200)
  await page.waitForFunction(() => document.body.innerText.includes('Happy Birthday'), { timeout: 5000 })
}
const seed = async (obj) => {
  await page.evaluate((o) => {
    sessionStorage.setItem('exit-wait-shown', '1')
    const base = { stars: [], secrets: [], lettersOpened: [], quizCompleted: false, quizPerfect: false, wifeMode: false, muted: false, journeyCompleted: false, distanceVisited: false, noticesRead: [], jarNotes: [] }
    localStorage.setItem('small-world-for-wife-v1', JSON.stringify({ ...base, ...o }))
  }, obj)
  await page.reload({ waitUntil: 'domcontentloaded' })
  await sleep(400)
}
const readLS = (k) => page.evaluate((key) => (JSON.parse(localStorage.getItem('small-world-for-wife-v1') || '{}')[key] ?? []), k)
const goTo = async (title, w = 1300) => {
  for (let i = 0; i < 20; i++) {
    const found = await page.evaluate((tt) => {
      const b = [...document.querySelectorAll('button')].find(x => x.textContent.includes(tt) || (x.getAttribute('aria-label') || '').includes('Go to: ' + tt))
      if (b) { b.click(); return true }
      return false
    }, title)
    if (found) { await sleep(w); return }
    const nextOk = await page.evaluate(() => {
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
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle0' })
  await page.evaluate(() => localStorage.clear())
  await page.reload({ waitUntil: 'networkidle0' })
  await unlock()
  await check('A little world, wrapped for the day you were born', 'opening')
  await enter()
  const hubTitles = new Set()
  for (let i = 0; i < 30; i++) {
    const t = await page.evaluate(() => document.querySelector('button[aria-label^="Go to:"]')?.getAttribute('aria-label')?.replace('Go to: ', '') ?? '')
    if (t) hubTitles.add(t)
    await page.evaluate(() => document.querySelector('button[aria-label="Next place"]')?.click())
    await sleep(350)
    const counter = await page.evaluate(() => document.body.innerText.match(/\d+ \/ \d+/)?.[0] ?? '')
    if (counter === '1 / 1' || (counter && counter.split(' / ')[0] === '1' && i > 0 && hubTitles.size > 1)) break
  }
  for (const t of ['Things You Don’t Know I Notice','The Places You Exist in My Life','The Version of the Future I Keep Imagining','Your Husband’s Emergency Kit','The 100 Tiny Reasons','How You Changed My World','If I Were There Right Now…','Her Digital Garden']) {
    if (!hubTitles.has(t)) throw new Error('hub missing: ' + t)
  }
  console.log('  ok hub lists all new scenes')

  await goTo('Things You Don’t Know I Notice')
  await check('I notice', 'notebook page 1')
  for (let i = 0; i < 3; i++) await clickText('Next page', 600)
  if ((await readLS('noticesRead')).length < 4) throw new Error('notices not persisting')
  console.log('  ok notebook pages persist + flowers')
  await back()

  await goTo('Your Husband’s Emergency Kit')
  await clickText('Virtual hug', 800)
  await check('Wrapped around you right now', 'kit hug')
  if (!(await readLS('secrets')).includes('secret-emergency')) throw new Error('emergency secret missing')
  console.log('  ok emergency kit item opens')
  await closeModal(); await back()

  await goTo('The 100 Tiny Reasons')
  await clickText('Draw a reason from the jar', 800)
  if ((await readLS('jarNotes')).length !== 1) throw new Error('jar note not saved')
  await check('reason', 'jar note shown')
  console.log('  ok jar draws + persists')
  await back()

  await goTo('The Version of the Future I Keep Imagining')
  await clickText('Sitting together, doing nothing', 800)
  await check('favourite plan', 'future note')
  console.log('  ok future card opens')
  await closeModal(); await back()

  await goTo('The Places You Exist in My Life')
  await clickText('Home', 800)
  await check('Maybe home was never a place', 'places home reveal')
  if (!(await readLS('secrets')).includes('secret-places')) throw new Error('places secret missing')
  console.log('  ok places home bubble + secret')
  await closeModal(); await back()

  await goTo('If I Were There Right Now…')
  await clickText('Open the door', 1200)
  await check('I would stay', 'door open')
  await check('Until I can do that for real', 'door end')
  if (!(await readLS('secrets')).includes('secret-door')) throw new Error('door secret missing')
  console.log('  ok door opens + lines + secret')
  await back()

  await goTo('How You Changed My World')
  for (let i = 0; i < 30; i++) { await page.mouse.wheel({ deltaY: 500 }); await sleep(110) }
  await sleep(800)
  if (!(await readLS('secrets')).includes('secret-seed')) throw new Error('seed secret missing')
  console.log('  ok seed grows + secret')
  await back()

  await goTo('Our Little Museum')
  await clickText('The song we shared', 1000)
  await check('Good Looking', 'museum song memory')
  const served = await page.evaluate(async () => (await fetch('/audio/good-looking.mp3')).status === 200)
  if (!served) throw new Error('good-looking.mp3 not served')
  console.log('  ok museum song memory + good-looking served')
  await closeModal(); await back()

  await seed({ lettersOpened: ['letter-birthday','letter-miss','letter-sad','letter-overthink','letter-smile','letter-unloved','letter-sleep','letter-remember','letter-husband'] })
  await enter()
  await goTo('Open When…')
  await check('a little more honest', 'scared letter unlocked')
  await clickText('Open when you need the honest one', 900)
  await check('I was scared to write', 'scared letter opens')
  if (!(await readLS('secrets')).includes('secret-scared-letter')) throw new Error('scared letter secret missing')
  console.log('  ok scared letter unlocks after all 9 + secret')
  await closeModal(); await back()

  await goTo('The Distance')
  for (let i = 0; i < 22; i++) { await page.mouse.wheel({ deltaY: 500 }); await sleep(90) }
  await sleep(600)
  await check('REMOVE DISTANCE', 'remove distance button')
  await clickText('REMOVE DISTANCE', 150)
  await check('Calculating', 'step calculating')
  await check('Trying very hard', 'step trying')
  await check('Still illegal', 'step illegal')
  await check('Until then, I made this', 'step until')
  await check('The distance is real', 'distance end line')
  await check('8 october', 'distance dates')
  if (!(await readLS('secrets')).includes('secret-distance')) throw new Error('distance secret missing')
  console.log('  ok REMOVE DISTANCE sequence + secret')
  await back()

  await goTo('Her Digital Garden')
  await check('flowers', 'garden flowers')
  console.log('  ok garden renders')
  await back()

  await seed({ journeyCompleted: true })
  await enter()
  await goTo('Her Digital Garden')
  await check('grew because you explored', 'garden complete')
  if (!(await readLS('secrets')).includes('secret-garden')) throw new Error('garden secret missing')
  console.log('  ok garden blooms after journey + secret')
  await back()

  if (!(await has('Welcome back, birthday girl'))) throw new Error('welcome back toast missing')
  console.log('  ok welcome back toast on return')

  console.log('\n=== NEW SCENES: ALL PASSED ===')
  if (errors.length) { console.log('errors:', errors); pass = false }
  if (audioFails.length) { console.log('audio load failures:', audioFails); pass = false }
} catch (err) {
  console.error('FAILED:', err.message)
  const dump = await page.evaluate(() => ({
    text: document.body.innerText.slice(0, 500),
    ls: localStorage.getItem('small-world-for-wife-v1'),
  })).catch(() => ({ text: '(page gone)', ls: null }))
  console.log('PAGE TEXT:', JSON.stringify(dump.text))
  if (dump.ls) {
    const s = JSON.parse(dump.ls)
    console.log('LS lettersOpened:', s.lettersOpened?.length, 'secrets:', s.secrets?.length, 'notices:', s.noticesRead?.length)
  }
  if (errors.length) console.log('errors:', errors)
  pass = false
} finally {
  await browser.close()
}
process.exitCode = pass ? 0 : 1
