import assert from 'node:assert/strict'
import { checkCrossBrowser } from './cross-browser.mjs'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { tmpdir } from 'node:os'
import { mkdtemp, symlink } from 'node:fs/promises'

const { chromium, firefox, webkit } = createRequire(resolve('atlas/package.json'))('playwright')
const root = await mkdtemp(resolve(tmpdir(),'academic-'))
const base = '/ielts-learn-project/'
await symlink(resolve('dist'),resolve(root,base.slice(1)),'dir')
const site = 'http://127.0.0.1:5188' + base
const server = spawn('python3',['-u','-m','http.server','5188','--bind','127.0.0.1','--directory',root])
let browser
try {
  server.stderr.pipe(process.stderr)
  await once(server.stdout,'data')
  browser = await chromium.launch({ args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream'] })
  const page = await browser.newPage()
  await page.addInitScript(() => {
    if (!localStorage.getItem('word-atlas:settings')) {
      localStorage.setItem('word-atlas:settings',JSON.stringify({
        onboarded:true, splash:false, autoplay:false, dailyNew:10, theme:'dark', ambience:'off'
      }))
    }
  })
  const errors = []
  page.on('pageerror',err=>errors.push(err.message))
  await page.goto(site)
  await page.waitForSelector('.streak-panel .ring-body small')
  assert.equal(await page.getAttribute('.topbar a[target="_blank"]','href'),
    'https://github.com/danlikendy/ielts-learn-project')
  assert.equal(await page.locator('.search-pill kbd').count(),2)
  // The old ghost-button hover shorthand removed the chevron's background image.
  await page.setViewportSize({width:1440,height:900})
  const profile = page.locator('.profile-select')
  const arrow = await profile.evaluate(el=>getComputedStyle(el).backgroundImage)
  assert.notEqual(arrow,'none')
  await profile.hover()
  assert.equal(await profile.evaluate(el=>getComputedStyle(el).backgroundImage),arrow)
  await profile.focus()
  assert.equal(await profile.evaluate(el=>getComputedStyle(el).backgroundImage),arrow)
  for (const width of [320,360,375,390,430,600,768,999,1000,1199,1200,1280,1440,1920]) {
    await page.setViewportSize({width,height:812})
    const layout = await page.evaluate(()=>{
      const rect = selector => document.querySelector(selector).getBoundingClientRect()
      const entry = rect('.academic-entry a')
      const ring = rect('.streak-panel .ring')
      const caption = rect('.streak-panel .ring-body small')
      return {
        entryAligned: Math.abs(entry.left - parseFloat(getComputedStyle(document.querySelector('.topbar')).paddingLeft)) < 2,
        insideRing: caption.left > ring.left + 8 && caption.right < ring.right - 8 && caption.bottom < ring.bottom - 8,
        fits: document.querySelector('.topbar').scrollWidth <= innerWidth
      }
    })
    for (const [name,ok] of Object.entries(layout)) assert.ok(ok,name+' at '+width)
  }
  for (const width of [320,375,768,1024,1440]) {
    await page.setViewportSize({width,height:812})
    await page.goto(site+'practice/?profile=layout&theme=dark&exercise=Reading/0')
    const select = page.locator('select').first()
    await select.selectOption({index:1})
    await page.reload()
    assert.ok(await select.inputValue())
    const multiple = page.locator('fieldset.question input[type=checkbox]')
    await multiple.first().check()
    await page.reload()
    assert.ok(await multiple.first().isChecked())
    await multiple.first().uncheck()
    await page.locator('form button').click()
    const score = await page.innerText('#score')
    await page.reload()
    assert.equal(await page.innerText('#score'),score)
    await page.locator('#review-errors').check()
    assert.equal(await page.locator('.question[data-correct=true]:not([hidden])').count(),0)
    await page.locator('#review-errors').uncheck()
    await page.evaluate(()=>window.scrollTo(0,0))
    for (const zoom of [1,1.25,1.5]) {
      await page.setViewportSize({width:Math.max(320,Math.round(width/zoom)),height:Math.round(812/zoom)})
      const ok = await page.evaluate(()=>{
        const rect = selector=>document.querySelector(selector).getBoundingClientRect()
        const text = rect('.passage .reading-material')
        const form = rect('form section')
        const stacked = Math.abs(form.left-text.left) < 2
        return document.documentElement.scrollWidth <= innerWidth+1 &&
          text.top >= rect('nav').bottom + 16 &&
          (stacked ? form.top > text.bottom : Math.abs(form.top-text.top) < 2)
      })
      assert.ok(ok,'Reading layout '+width+' at '+zoom)
    }
  }
  for (const width of [375,1280]) {
    await page.setViewportSize({width,height:812})
    const theme = width === 375 ? 'light' : 'dark'
    await page.goto(site+'practice/?profile=sample&theme='+theme)
    const links = await page.locator('.lesson-link').evaluateAll(nodes=>nodes.map(node=>node.href))
    assert.ok(links.length === 49)
    for (const link of links) {
      await page.goto(link)
      await page.waitForSelector('time')
      assert.ok(await page.evaluate(()=>document.body.scrollWidth <= innerWidth),link)
      if (await page.locator('form').count()) {
        await page.click('form button')
        assert.match(await page.innerText('#score'),/0 \/ /)
      } else if (link.includes('Writing')) {
        await page.fill('textarea','This is a test.')
        await page.reload()
        assert.match(await page.innerText('#status'),/^4 /)
      } else {
        await page.click('#record')
        await page.getByText('Остановить запись').click()
        await page.waitForSelector('#download')
      }
    }
  }
  const mobile = await browser.newContext({
    viewport:{width:390,height:844}, isMobile:true, hasTouch:true, deviceScaleFactor:3, colorScheme:'dark'
  })
  const touch = await mobile.newPage()
  touch.on('pageerror',err=>errors.push(err.message))
  await touch.goto(site+'practice/?profile=touch&theme=light&exercise=Reading/0')
  assert.equal(await touch.locator('html').getAttribute('data-theme'),'light')
  const choice = touch.locator('fieldset.question label').first()
  await choice.tap()
  assert.ok(await choice.locator('input').isChecked())
  await touch.reload()
  assert.ok(await choice.locator('input').isChecked())
  await touch.setViewportSize({width:844,height:390})
  assert.ok(await touch.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+1))
  await touch.goto(site+'practice/?profile=touch&theme=system&exercise=Listening/6')
  assert.equal(await touch.locator('html').getAttribute('data-theme'),'dark')
  assert.equal(await touch.locator('.map-plan td').count(),9)
  await touch.setViewportSize({width:390,height:844})
  await touch.goto(site+'practice/?profile=touch&exercise=Writing/10')
  assert.equal(await touch.locator('.line-chart circle').count(),5)
  assert.ok(await touch.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+1))
  await mobile.close()
  assert.deepEqual(errors,[])
  await browser.close()
  browser = null
  const atlasCheck = spawn(process.execPath, ['atlas/scripts/check-russian-ui.mjs',site], {stdio:'inherit'})
  const [exitCode] = await once(atlasCheck,'exit')
  assert.equal(exitCode,0,'Russian Atlas UI checks')
  await checkCrossBrowser([firefox,webkit],site)
} finally {
  server.kill()
  await browser?.close()
}
