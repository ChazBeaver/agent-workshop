// Optional browser checks. Run with a local Playwright installation.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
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
  assert.equal(model.chapters, 14)
  assert.equal(model.main.length, 29)
  assert.equal(model.labs.length, 44)
  assert.equal(model.done, 0)
  assert.ok(model.fields.every(field => field.startsWith('agent-workshop.public.')))
  const routes = ['path', ...model.main, 'kit', 'library', ...model.labs]
  assert.equal(new Set(routes).size, 76)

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

  // Check every main lesson, including collapsed disclosures and the kit previews.
  const outside = /\b(?:EKS|AWS|Kubernetes|autoscaler|platform-engineering|PoC)\b|checkout timeouts|graduation project|proof of concept/i
  for (const id of ['path', ...model.main, 'kit']) {
    const lesson = await page.evaluate(id => {
      task(id)
      return document.querySelector('main').textContent
    }, id)
    assert.doesNotMatch(lesson, outside, id)
  }
  await page.evaluate(()=>task('library'))
  assert.doesNotMatch(await page.locator('main').textContent(), /Chapters 7 and 11/)
  const inventory = await page.evaluate(() => {
    task('path')
    task('glossary')
    const terms = document.querySelector('#terms').textContent
    task('close')
    return { terms, files:caseFiles10(), names:kitGroups11.flatMap(group=>group[2].map(([name])=>name)) }
  })
  assert.deepEqual(Object.keys(inventory.files).sort(), inventory.names.sort())
  assert.doesNotMatch(inventory.terms + JSON.stringify(inventory.files), outside)

  const open = id=>page.evaluate(id=>task(id),id)
  const act = key=>page.locator('.factory [data-action="factory:'+key+'"]').first().click()
  const done = ()=>page.evaluate(()=>!factoryPending(routeId()))
  // Routing recommends a team, asks about new scope and preserves required reviews.
  const routeButton = key=>page.locator('main [data-action="routing:'+key+'"]').first()
  const chooseRoute = key=>routeButton(key).click()
  const preview = page.locator('#rtPreview pre')
  const result = page.locator('.rtResult b')
  const current = ()=>page.evaluate(()=>routeId())
  await open('core:8')
  await page.locator('#routeEnd [data-action="core:17"]').click()
  assert.equal(await current(),'core:17')
  assert.match(await page.innerText('.routeBanner'),/Chapter 5.*Step 2 of 3/s)
  assert.equal(await page.locator('#routeEnd [data-action="pathNext"]').count(),0)
  await open('pathNext')
  assert.equal(await current(),'core:17')
  await chooseRoute('pick-2')
  assert.match(await page.innerText('#rtFeedback'),/Try again/)
  await routeButton('pick-0').press('Enter')
  await page.locator('.rtNext button').click()
  await chooseRoute('pick-1')
  assert.match(await page.innerText('#rtFeedback'),/permission/)
  await chooseRoute('pick-3')
  await page.reload()
  assert.equal(await page.locator('.rtSteps .rtDone').count(),2)
  assert.ok(await page.locator('.rtPause[aria-pressed="true"]').isVisible())
  await page.locator('.rtNext button').click()
  await chooseRoute('pick-1')
  await page.locator('.rtNext button').click()
  await chooseRoute('pick-2')
  assert.deepEqual(await page.locator('.rtTrail b').allTextContents(),['Simple','Pause','Moderate','Complex'])
  assert.equal(await page.evaluate(()=>routeCount()),0)
  await chooseRoute('build')
  assert.equal(await page.evaluate(()=>document.activeElement.id),'rtBuild')
  await page.locator('#rtPreview summary').click()
  const initial = await preview.textContent()
  assert.deepEqual(await result.allTextContents(),['One agent','Builder + reviewer'])
  await chooseRoute('rule-0-1')
  assert.deepEqual(await result.allTextContents(),['Builder + reviewer','Builder + reviewer'])
  await chooseRoute('rule-1-1')
  assert.deepEqual(await result.allTextContents(),['Builder + reviewer','Planner + specialists'])
  const tuned = await preview.textContent()
  assert.notEqual(tuned,initial)
  assert.match(tuned,/edits across files/)
  assert.match(tuned,/linked systems/)
  await page.setViewportSize({width:320,height:780})
  await page.locator('#rtUse summary').click()
  await page.locator('#rtWire summary').click()
  assert.match(await page.locator('#rtWire pre').innerText(),/\.agents\/skills\/route-task\/SKILL\.md/)
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
  let saves=0
  const track=()=>saves++
  page.on('download',track)
  const beforeRouteSave=saves
  await chooseRoute('preview')
  const routeDialog=page.getByRole('dialog',{name:'Download your routing skill?'})
  assert.ok(await routeDialog.isVisible())
  await routeDialog.getByRole('button',{name:'Cancel',exact:true}).click()
  assert.equal(saves,beforeRouteSave)
  await page.setViewportSize({width:1440,height:900})
  await page.locator('#routeEnd [data-action="pathNext"]').click()
  assert.ok(await page.evaluate(()=>isDone('core:17') && routeId()==='build:2'))
  assert.equal(await page.evaluate(()=>foundation10Config().review.required.length),3)
  await page.reload()
  await open('core:17')
  await chooseRoute('preview')
  assert.match(await routeDialog.innerText(),/linked systems/)
  const [routingZip]=await Promise.all([
    page.waitForEvent('download'),routeDialog.getByRole('button',{name:'Download',exact:true}).click()
  ])
  page.off('download',track)
  assert.equal(saves,beforeRouteSave+1)
  assert.equal(routingZip.suggestedFilename(),'route-task.zip')
  // Workshop archives use uncompressed ZIP entries. Check the saved skill and the answer key.
  const archive=await readFile(await routingZip.path(),'utf8')
  assert.ok(archive.includes('/.agents/skills/route-task/SKILL.md'+tuned))
  assert.match(archive,/5\. Moderate .*\n\n6\. Complex /)
  await open('core:17')
  assert.equal(await preview.textContent(),tuned)
  await page.evaluate(()=>clear11(false))
  assert.equal(await page.evaluate(()=>routeCount()),0)
  await open('core:17')
  assert.equal(await preview.textContent(),initial)
  assert.equal(await page.locator('.rtDone').count(),0)

  await open('build:8')
  await page.locator('main [data-action="pSkill:2"]').click()
  assert.ok(await page.evaluate(()=>routeId()==='build:1' && state.foundation10.scope===2))
  await open('core:12')
  await page.fill('#fxAnswer','Everyone')
  await act('answer')
  assert.equal(await done(), false)
  await act('fill')
  await page.fill('#fxUnknown', 'Which link helps a new reader?')
  assert.match(await page.evaluate(()=>memoText()), /Which link helps a new reader/)
  assert.equal(await done(),false)
  await act('approve')
  assert.equal(await done(), true)
  await page.locator('.factory [data-action=pathNext]').click()
  assert.ok(await page.evaluate(()=>isDone('core:12') && routeId()==='core:9'))
  await open('build:3')
  assert.match(await page.locator('.factory').textContent(), /new laptop owner/)
  await open('core:13')
  await act('trials')
  await act('release-0')
  assert.equal(await done(), false)
  await act('release-2')
  assert.equal(await done(), true)
  await act('editTrials')
  await page.locator('[name="after"]').nth(1).fill('reject, admit, reject')
  await act('manual')
  await act('release-2')
  assert.equal(await done(), false, 'One critical miss must block a pilot')
  await act('release-0')
  assert.equal(await done(), true)
  await open('core:14')
  for (const version of [0,1]) {
    if (version) await act('simplify-0')
    await act('begin')
    assert.equal(await page.evaluate(()=>document.activeElement.dataset.action),'factory:respond-0')
    if (!version) { await act('hint'); await act('respond-0') }
    for (const i of [1,0,2,1]) await act('respond-'+i)
  }
  assert.deepEqual(await page.evaluate(()=>factory().observations.map(o=>[o.misses,o.steps,o.help])),[[1,5,1],[0,4,0]])
  await act('followChoice-1')
  await page.fill('#fxNote','Reader confused inclusion and installation.')
  await act('issue-1')
  await act('follow')
  assert.equal(await done(),true)
  await page.fill('#fxNote','A new observation')
  await act('ticket')
  assert.ok(await page.locator('#fxNote').evaluate(el=>!el.validity.valid))
  await page.fill('#fxNote','Reader confused inclusion and installation.')
  await open('core:15')
  await act('place-1')
  assert.equal(await page.evaluate(()=>factory().sorted.length),0)
  for (const n of [2,7,0,4,8,1,9,5,3,6]) await act('place-'+n)
  await open('core:16')
  await page.getByText('Build along · Record this in real SQLite',{exact:true}).click()
  await page.getByText('Inspect learning.py',{exact:true}).click()
  assert.ok(await page.evaluate(()=>state.view==='kit' && state.kitFile==='learning.py'))
  await open('core:16')
  await act('rule-0')
  await act('replay')
  assert.ok(await page.isDisabled('[data-action="factory:decide-0"]'))
  await act('rule-1')
  await act('replay')
  await act('decide-0')
  await page.setViewportSize({width:320,height:780})
  assert.ok(await page.locator('.factory .wsTable').evaluate(el=>el.scrollWidth<=el.clientWidth+1))
  assert.ok(await page.locator('.fxReplay tr > :not(:first-child)').evaluateAll(cells=>
    cells.length>0 && cells.every(cell=>getComputedStyle(cell).overflowWrap==='normal'&&cell.scrollWidth<=cell.clientWidth+1)))
  await page.setViewportSize({width:1440,height:900})
  await page.reload()
  assert.ok(await page.evaluate(()=>!factoryMissing()))
  assert.deepEqual(await page.evaluate(()=>JSON.parse(lessonJSON())), JSON.parse(inventory.files['examples/lesson.json']))
  // User-chosen project names must never overwrite a proposal in the personal ZIP.
  await open('build:2')
  await page.locator('[data-f10="preset-4"]').click()
  await page.fill('[data-f10-field="project"]', 'lesson')
  const inbox = await page.evaluate(()=>kitFiles10(true))
  assert.equal(JSON.parse(inbox['inbox/projects/lesson.json']).project, 'lesson')
  assert.equal(JSON.parse(inbox['inbox/lesson.json']).topic, 'profile-claims')
  assert.match(inbox['inbox/README.md'], /inbox\/projects\/lesson\.json/)
  await open('build:10')
  assert.match(await page.evaluate(()=>report10()),/Reader confused inclusion and installation/)
  await open('core:13')
  await act('trials')
  assert.equal(await page.evaluate(()=>factory().decision),null)
  await page.evaluate(()=>clear11(false))
  assert.ok(await page.evaluate(()=>!report10().includes('Reader confused')))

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
  console.log('All 76 views, task routing, project profiles, download and saved progress passed offline.')
} finally {
  await browser.close()
}
