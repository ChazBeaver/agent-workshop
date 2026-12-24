// Optional browser checks. Run with a local Playwright installation.
import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const pageURL = new URL('../index.html', import.meta.url).href
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined })
try {
  const page = await browser.newPage({ offline: true, acceptDownloads: true })
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()) })
  page.on('websocket', () => errors.push('Unexpected WebSocket'))
  page.on('request', request => {
    if (request.url() !== pageURL && !/^(data|blob):/.test(request.url())) {
      errors.push('Unexpected external resource')
    }
  })
  await page.goto(pageURL)
  const model = await page.evaluate(() => ({
    chapters: chapters.length,
    main: routeSteps.map(item => item.action),
    labs: labSteps.map(item => item.action),
    done: routeCount(),
    fields: [key, capKey, wsKey]
  }))
  assert.equal(model.chapters, 11)
  assert.equal(model.main.length, 23)
  assert.equal(model.labs.length, 44)
  assert.equal(model.done, 0)
  assert.ok(model.fields.every(field => field.startsWith('agent-workshop.public.')))
  const routes = ['path', ...model.main, 'kit', 'library', ...model.labs]
  assert.equal(new Set(routes).size, 70)

  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    for (const action of routes) {
      const result = await page.evaluate(id => {
        task(id)
        return {
          content: document.querySelector('main').innerText.trim().length,
          overflow: document.documentElement.scrollWidth - innerWidth
        }
      }, action)
      assert.ok(result.content > 0 && result.overflow <= 1, action + ' at ' + width)
    }
  }

  // Compare the profiles authored in the UI with the ones the CLI actually receives.
  await page.evaluate(() => task('build:2'))
  for (const i of [0, 1, 2, 3]) {
    await page.locator('[data-f10="preset-' + i + '"]').click()
    const pair = await page.evaluate(() => {
      const profile = foundation10Config()
      return [profile, JSON.parse(caseFiles10()['projects/' + profile.project + '.json'])]
    })
    assert.deepEqual(pair[0], pair[1])
  }

  const [zip] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'Download Python kit', exact: true }).first().click()
  ])
  assert.equal(zip.suggestedFilename(), 'agent-orchestrator.zip')
  assert.equal(await zip.failure(), null)
  await page.evaluate(() => task('path'))
  await page.locator('.pathHero .primary').click()
  await page.locator('#routeEnd .primary').click()
  await page.reload()
  assert.equal(await page.evaluate(() => routeCount()), 1)
  assert.deepEqual(errors, [])
  console.log('All 70 views, project profiles, download and saved progress passed offline.')
} finally {
  await browser.close()
}
