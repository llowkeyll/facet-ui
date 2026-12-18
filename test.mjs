import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { preview } from 'vite'
import { readFileSync } from 'node:fs'
import { transform } from 'sucrase'
const entries = JSON.parse(readFileSync('catalog.json', 'utf8'))
assert.equal(entries.length, 178)
assert.equal(entries.length, new Set(entries.map((x) => x.id)).size)
assert.equal(entries.length, new Set(entries.map((x) => x.name)).size)
const server = await preview({ preview: { host: '127.0.0.1', port: 0, open: false } })
const browser = await chromium.launch({ channel: 'chrome' })
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 960 },
    permissions: ['clipboard-read', 'clipboard-write'],
  })
  page.setDefaultTimeout(6000)
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto(server.resolvedUrls.local[0])
  await page.locator('article').first().waitFor()
  await page.evaluate(() => document.fonts.ready)
  assert.equal(await page.locator('#gallery').evaluate((el) => getComputedStyle(el).gap), '20px')
  const firstCard = page.locator('#gallery > article').first()
  await firstCard.hover()
  assert.equal(await firstCard.evaluate((el) => getComputedStyle(el).transform), 'none')
  for (let i = 0; i < Math.ceil(Math.max(0, entries.length - 40) / 18); i++) await page.locator('#more').click()
  assert.equal(await page.locator('#gallery > article').count(), entries.length)
  const recorderStage = page.locator('#gallery > article').filter({ hasText: 'Shortcut Recorder' }).locator('.stage')
  assert.equal(await recorderStage.count(), 1)
  const recorderGeometry = await recorderStage.evaluate((stage) => {
    const host = stage.querySelector('.example')
    const root = host?.shadowRoot
    const panel = root?.querySelector('.panel')
    const safe = root?.querySelector('.favorite-safe-zone')
    if (!host || !root || !panel || !safe) return null
    const stageRect = stage.getBoundingClientRect()
    const panelRect = panel.getBoundingClientRect()
    const safeRect = safe.getBoundingClientRect()
    const interactive = root.querySelectorAll('#label, #chord, #record, #clear, #reset, #status')
    const collision = [...interactive].some((element) => {
      const rect = element.getBoundingClientRect()
      return rect.left < safeRect.right && rect.right > safeRect.left &&
        rect.top < safeRect.bottom && rect.bottom > safeRect.top
    })
    return {
      panelRatio: panelRect.width / stageRect.width,
      safeWidth: safeRect.width,
      safeHeight: safeRect.height,
      collision,
      canvas: getComputedStyle(host).backgroundColor,
      dots: getComputedStyle(host).backgroundImage,
    }
  })
  assert.ok(recorderGeometry)
  assert.ok(Math.abs(recorderGeometry.panelRatio - 0.75) < 0.02)
  assert.equal(recorderGeometry.safeWidth, 48)
  assert.equal(recorderGeometry.safeHeight, 48)
  assert.equal(recorderGeometry.collision, false)
  assert.equal(recorderGeometry.canvas, 'rgb(8, 9, 12)')
  assert.ok(recorderGeometry.dots.startsWith('radial-gradient'))
  for (const theme of ['dark', 'light']) {
    if (theme === 'light') await page.locator('#theme').click()
    const problems = await page.locator('.example').evaluateAll(
      (els, t) =>
        els.flatMap((el) => {
          const r = el.getBoundingClientRect(),
            p = el.parentElement.getBoundingClientRect()
          return el.dataset.theme !== t || !r.height || r.width > p.width + 1 || r.height > p.height + 1
            ? [`${el.closest('article').innerText} (${Math.round(r.width)}x${Math.round(r.height)} / ${Math.round(p.width)}x${Math.round(p.height)})`]
            : []
        }),
      theme,
    )
    assert.deepEqual(problems, [])
  }
  const samples = entries.map((e) =>
    transform(readFileSync(e.path, 'utf8'), { transforms: ['typescript'] }).code.replace(
      'export function mount',
      'function mount',
    ),
  )
  // Exercise the exact standalone modules in a fresh isolated document.
  const demo = await browser.newPage()
  demo.on('pageerror', (e) => errors.push(e.message))
  const failures = await demo.evaluate(
    ({ sources, ids }) =>
      sources.flatMap((s, i) => {
        const host = document.createElement('div')
        document.body.append(host)
        try {
          const changes = []
          new Function('host', 'props', s + ';mount(host,props)')(host, {
            accent: '#123456',
            onChange: ['shortcut-recorder', 'inline-rename'].includes(ids[i])
              ? (value) => changes.push(value)
              : undefined,
          })
          const root = host.shadowRoot
          const el = (s) => root.querySelector(s)
          const check = (v) => {
            if (!v) throw Error('Unexpected interaction state')
          }
          if (
            ['detent-meter', 'shimmer-orbit', 'velocity-carousel', 'inline-rename'].includes(ids[i])
          ) {
            check(host.style.getPropertyValue('--facet-accent') === '#123456')
          }
          function exercise(id) {
            switch (id) {
              case 'inline-rename': {
                check(el('.text').textContent === 'Quarterly report')
                el('#name').click()
                check(el('#editor').hidden === false)
                check(el('#name').hidden === true)
                check(el('#input').value === 'Quarterly report')
                el('#input').value = '  Design   brief  '
                el('#input').dispatchEvent(new Event('input'))
                check(el('#status').textContent === 'Unsaved changes')
                el('#editor').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }))
                check(el('.text').textContent === 'Design brief')
                check(el('#status').textContent === 'Saved')
                check(changes[0] === 'Design brief')
                check(el('#count').textContent === '12 / 32')
                el('#name').click()
                el('#editor').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }))
                check(el('#status').textContent === 'Unchanged')
                check(changes.length === 1)
                el('#name').click()
                el('#input').value = '   '
                el('#editor').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }))
                check(el('#input').getAttribute('aria-invalid') === 'true')
                check(el('#status').textContent === 'Name required')
                el('#input').dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
                check(el('.text').textContent === 'Design brief')
                check(el('#status').textContent === 'Cancelled')
                check(changes.length === 1)
                break
              }
              case 'flux-launch': {
                el('button').click()
                check(el('button').ariaPressed === 'true')
                break
              }
              case 'gravity-dock': {
                el('button:last-child').click()
                check(el('output').textContent === 'Export')
                break
              }
              case 'liquid-workspace': {
                el('button').dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }))
                check(el('#t1').ariaSelected === 'true')
                break
              }
              case 'prism-inspector': {
                el('button').click()
                check(el('dialog').open)
                el('dialog').close()
                break
              }
              case 'kinetic-panorama': {
                el('.next').click()
                check(el('output').textContent === '2 of 4')
                el('div').dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft' }))
                check(el('.back').disabled)
                break
              }
              case 'postcard-stack': {
                el('.next').click()
                check(el('output').textContent === '2 of 4')
                el('div').dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft' }))
                check(el('.back').disabled)
                break
              }
              case 'signal-console': {
                el('input').value = 'tests'
                el('input').dispatchEvent(new Event('input'))
                check(root.querySelectorAll('button:not([hidden])').length === 1)
                break
              }
              case 'orbit-actions': {
                el('#trigger').click()
                check(!el('div').hidden)
                el('div button').click()
                check(el('div').hidden)
                break
              }
              case 'canvas-context-menu': {
                el('#trigger').click()
                check(!el('div').hidden)
                el('div button').click()
                check(el('div').hidden)
                break
              }
              case 'route-wizard': {
                el('.primary').click()
                check(el('label').textContent === 'Audience')
                break
              }
              case 'layer-accordion': {
                el('button').click()
                check(el('button').ariaExpanded === 'false')
                break
              }
              case 'project-tree': {
                el('[role=treeitem]').click()
                check(el('[role=group]').inert)
                break
              }
              case 'slug-check': {
                el('button').click()
                check(el('input').ariaInvalid === 'true')
                el('input').value = 'demo-name'
                el('button').click()
                check(el('input').ariaInvalid === 'false')
                break
              }
              case 'secure-phrase': {
                el('button').click()
                check(el('input').ariaInvalid === 'true')
                el('input').value = 'correct horse battery'
                el('button').click()
                check(el('input').ariaInvalid === 'false')
                break
              }
              case 'paste-code': {
                el('button').click()
                check(el('input').ariaInvalid === 'true')
                el('input').value = '123456'
                el('button').click()
                check(el('input').ariaInvalid === 'false')
                break
              }
              case 'vault-keypad': {
                el('button').click()
                check(el('output').textContent === '●○○○')
                break
              }
              case 'hint-cluster': {
                el('button').click()
                check(el('button').ariaPressed === 'true')
                break
              }
              case 'theme-capsule': {
                el('button').click()
                check(el('section').dataset.mode === 'light')
                break
              }
              case 'sprint-kanban': {
                const first = el('button').textContent
                el('button').click()
                el('button:last-child').click()
                check(el('button:last-child').textContent === first)
                break
              }
              case 'bento-reorder': {
                const first = el('button').textContent
                el('button').click()
                el('button:last-child').click()
                check(el('button:last-child').textContent === first)
                break
              }
              case 'momentum-toasts': {
                el('header button').click()
                check(root.querySelectorAll('article').length === 3)
                break
              }
              case 'exposure-stops': {
                el('input').value = '1'
                el('input').dispatchEvent(new Event('input'))
                check(el('output').textContent === '−2 EV')
                break
              }
              case 'playback-shuttle': {
                el('input').value = '1'
                el('input').dispatchEvent(new Event('input'))
                check(el('output').textContent === '0.5×')
                break
              }
              case 'type-ramp': {
                el('input').value = '1'
                el('input').dispatchEvent(new Event('input'))
                check(el('output').textContent === '14')
                break
              }
              case 'rolling-counter': {
                el('button:last-child').click()
                check(el('output').textContent === '1000')
                break
              }
              case 'split-flap-clock': {
                el('button:last-child').click()
                check(el('output').textContent === '10:00')
                break
              }
              case 'spotlight-blueprint': {
                el('button').click()
                check(el('span').textContent === 'Light pinned')
                break
              }
              case 'relay-beam': {
                el('button').click()
                check(el('div').classList.contains('off'))
                break
              }
              case 'frost-lens': {
                el('input').value = '20'
                el('input').dispatchEvent(new Event('input'))
                check(el('output').textContent === '20 px')
                break
              }
              case 'album-drawer': {
                el('.open').click()
                el('.track').click()
                check(el('#songs').hidden)
                break
              }
              case 'presence-fan': {
                el('button:last-child').click()
                check(el('output').textContent.includes('Mo'))
                break
              }
              case 'band-selector': {
                el('input').value = '95'
                el('input').dispatchEvent(new Event('input'))
                check(el('input').value === '79')
                break
              }
              case 'chroma-plane': {
                el('input').value = '90'
                el('section').dispatchEvent(new Event('input'))
                check(el('output').textContent.includes('90%'))
                break
              }
              case 'fold-receipt': {
                el('button').click()
                check(!el('#lines').inert)
                break
              }
              case 'week-navigator': {
                const t = el('output').textContent
                el('header button').click()
                check(el('output').textContent !== t)
                break
              }
              case 'time-reels': {
                el('button').click()
                check(el('output').textContent === '08:30')
                break
              }
              case 'agenda-slots': {
                el('button').click()
                el('button:last-child').click()
                check(el('output').textContent === '180 min')
                break
              }
              case 'session-rail': {
                el('button:last-of-type').click()
                check(el('button:last-of-type').ariaPressed === 'true')
                break
              }
              case 'page-curl': {
                el('button').click()
                check(el('b').textContent === 'Return')
                break
              }
              case 'stack-router': {
                el('main button').click()
                check(el('b').textContent === 'Studio')
                el('header button').click()
                check(el('b').textContent === 'Home')
                break
              }
              case 'sliding-disclosure': {
                el('button').click()
                check(!el('nav').hidden)
                break
              }
              case 'scroll-spy-reader': {
                el('main').scrollTop = 120
                el('main').dispatchEvent(new Event('scroll'))
                check(el('button:nth-of-type(2)').ariaCurrent === 'true')
                break
              }
              case 'shimmer-orbit': {
                el('#motion-toggle').click()
                check(el('#motion-toggle').ariaPressed === 'true')
                check(el('.orbit').style.animationPlayState === 'paused')
                break
              }
              case 'detent-meter': {
                el('#meter-range').value = '20'
                el('#meter-range').dispatchEvent(new Event('input'))
                check(el('#meter-value').textContent === '20%')
                break
              }
              case 'velocity-carousel': {
                el('#forward').click()
                check(el('#slide-count').textContent === '02 / 04')
                break
              }
              case 'roving-command-list': {
                el('.commands').dispatchEvent(
                  new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }),
                )
                check(el('.commands button:nth-child(2)').getAttribute('aria-selected') === 'true')
                break
              }
              case 'shake-validation-field': {
                el('#form').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }))
                check(el('#entry').getAttribute('aria-invalid') === 'true')
                break
              }
              case 'shortcut-recorder': {
                const safeZone = el('.favorite-safe-zone').getBoundingClientRect()
                check(safeZone.width === 48 && safeZone.height === 48)
                check(getComputedStyle(host).backgroundColor === 'rgb(8, 9, 12)')
                check(getComputedStyle(el('.panel')).backdropFilter === 'blur(8px)')
                el('#record').click()
                check(el('#record').getAttribute('aria-pressed') === 'true')
                el('#record').dispatchEvent(
                  new KeyboardEvent('keydown', { key: 'p', ctrlKey: true, bubbles: true }),
                )
                check(el('#chord').getAttribute('aria-label') === 'Current shortcut Ctrl + P')
                check(el('#record').getAttribute('aria-pressed') === 'false')
                check(el('#status').textContent === 'CAPTURED')
                check(changes[0] === 'Ctrl + P')
                el('#clear').click()
                check(el('#chord').getAttribute('aria-label') === 'No shortcut assigned')
                check(el('#status').textContent === 'CLEARED')
                check(changes[1] === null)
                el('#record').click()
                el('#record').dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
                check(el('#status').textContent === 'CANCELLED')
                check(el('#record').getAttribute('aria-pressed') === 'false')
                el('#record').click()
                el('#record').dispatchEvent(new KeyboardEvent('keydown', { key: 'Backspace', bubbles: true }))
                check(el('#chord').getAttribute('aria-label') === 'No shortcut assigned')
                check(changes[2] === null)
                el('#reset').click()
                check(el('#chord').getAttribute('aria-label') === 'Current shortcut Ctrl + K')
                check(changes[3] === 'Ctrl + K')
                break
              }
              case 'otp-focus-grid': {
                el('#verify').click()
                check(el('#status').textContent === 'Complete all six digits')
                break
              }
              case 'intrinsic-feature-card': {
                el('#toggle-details').click()
                check(el('details').open)
                break
              }
              case 'glitch-free-theme-switch': {
                el('#switch').click()
                check(el('.theme').classList.contains('light'))
                check(el('#switch').ariaChecked === 'true')
                break
              }
              case 'velocity-toast-stack': {
                el('#add').click()
                check(el('#toasts').children.length === 3)
                break
              }
              case 'command-palette-overlay': {
                el('#open').click()
                check(el('#dialog').open)
                el('#dialog').close()
                break
              }
              case 'dual-range-timeline': {
                el('#low').value = '90'
                el('#low').dispatchEvent(new Event('input'))
                check(el('#range-out').textContent === '64 — 72')
                break
              }
              case 'compare-reveal-slider': {
                el('#range').value = '80'
                el('#range').dispatchEvent(new Event('input'))
                check(el('#amount').textContent === '80%')
                break
              }
              // component checks
              default:
                return false
            }
            return true
          }
          if (exercise(ids[i])) return []
          const button = host.shadowRoot.querySelector('button')
          if (button && !host.shadowRoot.querySelector('input[type=file]')) button.click()
          return []
        } catch (e) {
          return [[i, String(e)]]
        } finally {
          host.remove()
        }
      }),
    { sources: samples, ids: entries.map((e) => e.id) },
  )
  assert.deepEqual(failures, [])
  await demo.close()
  {
    await page.locator('main>header input').fill('Focus Timer')
    const demo = page.locator('.example')
    await demo.getByText('Start').click()
    await demo.getByText('24:59').waitFor()
    await demo.getByText('Pause').click()
    await demo.getByText('Reset').click()
    await demo.getByText('25:00').waitFor()
    await page.locator('main>header input').clear()
  }
  {
    await page.locator('main>header input').fill('Gradient Studio')
    const demo = page.locator('.example')
    await demo.getByLabel('Angle').press('ArrowRight')
    assert.match(await demo.locator('output').innerText(), /121deg/)
    await page.locator('main>header input').clear()
  }
  {
    await page.locator('main>header input').fill('Cinema Seats')
    const demo = page.locator('.example')
    await demo.getByLabel('Seat A1').click()
    await demo.getByLabel('Seat B1').click()
    assert.equal(await demo.locator('output').innerText(), '2 · £24')
    await demo.getByText('Clear').click()
    assert.equal(await demo.locator('output').innerText(), '0 · £0')
    await page.locator('main>header input').clear()
  }
  {
    await page.locator('main>header input').fill('Bill Splitter')
    const demo = page.locator('.example')
    await demo.getByText('15%').click()
    assert.equal(await demo.locator('output').innerText(), '£23.00')
    await demo.getByLabel('People').fill('0')
    assert.equal(await demo.locator('output').innerText(), '—')
    await demo.getByLabel('People').fill('7')
    assert.equal(await demo.locator('output').innerText(), '5 × £9.86 + 2 × £9.85')
    await page.locator('main>header input').clear()
  }
  {
    await page.locator('main>header input').fill('Motion Curve')
    const demo = page.locator('.example')
    await demo.getByLabel('Ease in').press('ArrowRight')
    assert.equal(await demo.locator('output').innerText(), 'cubic-bezier(0.21, 0, 0.4, 1)')
    await demo.getByText('Replay ↗').click()
    await page.locator('main>header input').clear()
  }
  {
    await page.locator('main>header input').fill('Study Deck')
    const demo = page.locator('.example')
    await demo.locator('.deck').click()
    assert.equal(await demo.locator('.deck').getAttribute('aria-pressed'), 'true')
    await demo.getByLabel('Previous card').click()
    await demo.getByText('Typography · 3 / 3').waitFor()
    assert.equal(await demo.locator('.deck').getAttribute('aria-pressed'), 'false')
    await page.locator('main>header input').clear()
  }
  {
    await page.locator('main>header input').fill('Inline Rename')
    const demo = page.locator('.example')
    await demo.getByRole('button', { name: 'Rename Quarterly report' }).click()
    await demo.getByLabel('File name').fill('Launch notes')
    await demo.getByLabel('File name').press('Enter')
    await demo.getByText('Saved').waitFor()
    await demo.getByRole('button', { name: 'Rename Launch notes' }).waitFor()
    await demo.getByRole('button', { name: 'Rename Launch notes' }).click()
    await demo.getByLabel('File name').press('Escape')
    await demo.getByText('Cancelled').waitFor()
    assert.equal(await demo.locator('form.editor').isVisible(), false)
    await page.locator('main>header input').clear()
  }
  await page.locator('[data-cat="Buttons"]').click()
  await page.getByRole('button', { name: 'Save Shimmer Button', exact: true }).click()
  await page.locator('[data-cat="Saved"]').click()
  assert.equal(await page.locator('#gallery > article').count(), 1)
  await page.locator('button.title').click()
  await page.locator('.cm-content').waitFor()
  const frame = page.frameLocator('iframe')
  await page.locator('#palette input').first().fill('#123456')
  await page.locator('#palette input').first().dispatchEvent('change')
  await page.getByText('Draft saved locally').waitFor()
  await page.locator('#reset').click()
  await page.getByText('Reset to original').waitFor()
  await frame.getByText('Generate').click()
  await frame.getByText('Creating').waitFor()
  await page.locator('.cm-content').press('Control+a')
  await page.keyboard.insertText(
    'export function mount(host: HTMLElement) { host.textContent = "Draft preview" }',
  )
  await frame.getByText('Draft preview').waitFor()
  await page.locator('.primary').click()
  await page.getByText('Copied to clipboard').waitFor()
  await page.locator('#close').click()
  await page.locator('button.title').click()
  await frame.getByText('Draft preview').waitFor()
  await page.locator('#reset').click()
  await frame.getByText('Generate').waitFor()
  await page.keyboard.press('Escape')
  await page.locator('[data-cat="All components"]').click()
  await page.locator('main>header input').fill('day & night')
  await page.locator('.example button').click()
  assert.equal(await page.locator('.example button').getAttribute('aria-pressed'), 'true')
  await page.setViewportSize({ width: 375, height: 780 })
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 375)
  await page.locator('#menu').click()
  await page.locator('[data-cat="Footers"]').click()
  assert.ok((await page.locator('#gallery > article').count()) >= 10)
  assert.deepEqual(errors, [])
  console.log(
    entries.length +
      ' components passed gallery, theme, export, editor, persistence and responsive checks',
  )
} finally {
  await browser.close()
  server.httpServer.close()
}
