import assert from 'node:assert/strict'

export async function checkCrossBrowser(browserTypes, site) {
  for (const type of browserTypes) {
    const browser = await type.launch()
    try {
      const page = await browser.newPage({viewport:{width:1440,height:900}})
      const errors = []
      page.on('pageerror',err=>errors.push(err.message))
      await page.addInitScript(()=>{
        if (!localStorage.getItem('word-atlas:settings')) {
          localStorage.setItem('word-atlas:settings',JSON.stringify({
            onboarded:true, splash:false, autoplay:false, dailyNew:10, theme:'dark', ambience:'off'
          }))
        }
      })
      await page.goto(site)
      await page.waitForSelector('.academic-entry')
      const profile = page.locator('.profile-select')
      const arrow = await profile.evaluate(el=>getComputedStyle(el).backgroundImage)
      assert.notEqual(arrow,'none',type.name()+' profile arrow')
      await profile.hover()
      assert.equal(await profile.evaluate(el=>getComputedStyle(el).backgroundImage),arrow)
      for (const width of [320,390,768,1440]) {
        await page.setViewportSize({width,height:812})
        await page.evaluate(()=>document.fonts.ready)
        await page.waitForSelector('.streak-panel')
        const layout = await page.evaluate(()=>{
          const bar = document.querySelector('.topbar')
          const {clientWidth,scrollWidth} = document.documentElement
          const overflow = [...document.querySelectorAll('.topbar > *, .topbar-tools > *, .page, .page > *')]
            .map(el=>({name:el.className, right:Math.round(el.getBoundingClientRect().right)}))
            .filter(rect=>rect.right>clientWidth+1)
          return {clientWidth,scrollWidth,barWidth:bar.clientWidth,barScrollWidth:bar.scrollWidth,overflow}
        })
        assert.ok(layout.barScrollWidth <= layout.barWidth+1 && layout.scrollWidth <= layout.clientWidth+1,
          type.name()+' Atlas at '+width+': '+JSON.stringify(layout))
        await page.goto(site+'practice/?profile=cross&theme=dark&exercise=Reading/0')
        await page.waitForSelector('form')
        const answer = page.locator('select').first()
        await answer.selectOption({index:1})
        const checked = page.locator('fieldset.question input[type=checkbox]').first()
        await checked.check()
        await page.reload()
        assert.ok(await answer.inputValue())
        assert.ok(await checked.isChecked())
        await page.locator('form button').click()
        assert.match(await page.innerText('#score'),/\/ 13$/)
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+1),
          type.name()+' Reading at '+width)
        await page.goto(site)
        await page.waitForSelector('.academic-entry')
      }
      assert.deepEqual(errors,[],type.name())
      console.log('Responsive layout and answer persistence:',type.name())
    } finally {
      await browser.close()
    }
  }
}
