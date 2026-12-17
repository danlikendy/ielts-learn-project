import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import { spawn } from 'node:child_process'
import { once } from 'node:events'

const { chromium } = createRequire(resolve('atlas/package.json'))('playwright')
const server = spawn('python3',['-u','-m','http.server','5188','--bind','127.0.0.1','--directory','dist'])
let browser
try {
  await once(server.stdout,'data')
  browser = await chromium.launch({ args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream'] })
  const page = await browser.newPage()
  const errors = []
  page.on('pageerror',err=>errors.push(err.message))
  for (const width of [375,1280]) {
    await page.setViewportSize({width,height:812})
    await page.goto('http://127.0.0.1:5188/practice/?profile=sample')
    const links = await page.locator('section a').evaluateAll(nodes=>nodes.map(node=>node.href))
    assert.ok(links.length >= 17)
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
  assert.deepEqual(errors,[])
} finally {
  server.kill()
  await browser?.close()
}
