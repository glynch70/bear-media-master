// Optional QA tooling: NODE_PATH=/path/to/qa-tools/node_modules node scripts/qa-browser.cjs
// Defaults to a local production build. Always mocks enquiry delivery.
const { chromium } = require('playwright')
const AxeBuilder = require('@axe-core/playwright').default
const fs = require('node:fs')
const assert = require('node:assert/strict')
const base = process.env.QA_BASE_URL || 'http://localhost:3000'
const output = process.env.QA_OUTPUT || '/tmp/bear-media-browser-qa.json'
const extraHTTPHeaders = process.env.QA_HEADERS_FILE ? JSON.parse(fs.readFileSync(process.env.QA_HEADERS_FILE, 'utf8')) : {}

;(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/chromium', args: ['--no-sandbox'] })
  const results = []
  try {
    for (const width of [390, 768, 1440]) {
      const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' })
      // Preview authentication headers belong only to the audited origin, never media/analytics providers.
      const cookie = Object.entries(extraHTTPHeaders).find(([key]) => key.toLowerCase() === 'cookie')?.[1]
      if (cookie) await context.addCookies(cookie.split(';').filter(value => value.includes('=')).map(value => {
        const separator = value.indexOf('=')
        return { name: value.slice(0, separator).trim(), value: value.slice(separator + 1).trim(), url: new URL(base).origin }
      }))
      const scopedHeaders = Object.fromEntries(Object.entries(extraHTTPHeaders).filter(([key]) => key.toLowerCase() !== 'cookie'))
      if (Object.keys(scopedHeaders).length) await context.route(url => url.origin === new URL(base).origin,
        route => route.continue({ headers: { ...route.request().headers(), ...scopedHeaders } }))
      await context.addInitScript(() => {
        localStorage.setItem('bear-media-site-analytics-v1', 'declined')
        localStorage.setItem('bear-media-ad-measurement-v1', 'declined')
      })
      const page = await context.newPage()
      for (const route of ['/', '/services', '/property', '/website-design-west-lothian', '/video-production-west-lothian', '/contact']) {
        await page.goto(base + route, { waitUntil: 'domcontentloaded' })
        await page.evaluate(() => document.fonts.ready)
        await page.waitForTimeout(600)
        assert.equal(new URL(page.url()).origin, new URL(base).origin, 'Unexpected redirect or authentication wall')
        const scan = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze()
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)
        results.push({ width, route, overflow, violations: scan.violations.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.map(n => n.target) })) })
      }
      await page.goto(base + '/website-design-west-lothian', { waitUntil: 'networkidle' })
      const preview = page.getByRole('button', { name: 'Enlarge preview: Colin Canines', exact: true })
      await preview.click()
      const dialog = page.getByRole('dialog')
      await dialog.getByRole('button', { name: 'Next preview', exact: true }).click()
      await dialog.getByRole('button', { name: 'Zoom in', exact: true }).click()
      await page.keyboard.press('Escape')
      assert.equal(await dialog.isVisible(), false)
      assert(await preview.evaluate(e => e === document.activeElement), 'Dialog restores opener focus')
      if (width === 390) {
        await page.route('https://i.ytimg.com/**', route => route.abort())
        await page.goto(base, { waitUntil: 'networkidle' })
        const logos = page.getByRole('region', { name: 'Client logos', exact: true })
        await logos.focus()
        const before = await logos.evaluate(e => e.scrollLeft)
        await page.keyboard.press('ArrowRight')
        await page.waitForTimeout(400)
        assert(await logos.evaluate(e => e.scrollLeft) > before, 'Logo rail scrolls with keyboard')
        const play = page.getByRole('button', { name: 'Play Bright kitchen extension', exact: true })
        await play.scrollIntoViewIfNeeded()
        await page.waitForTimeout(600)
        assert(await play.locator('img').evaluate(e => e.complete && e.naturalWidth > 0 && e.currentSrc.includes('_next/image')), 'Failed remote thumbnail falls back to local optimised poster')
        const box = await play.boundingBox()
        await play.click()
        const frame = page.locator('iframe').filter({ visible: true }).first()
        assert((await frame.getAttribute('src')).includes('youtube-nocookie.com/embed/'))
        const after = await frame.boundingBox()
        assert(Math.abs(box.height - after.height) < 1, 'Video fallback keeps its frame height')
        await page.goto(base, { waitUntil: 'networkidle' })
        await page.locator('main summary[aria-label="Open navigation"]').click()
        assert(await page.locator('main details[open]').count())
        await page.locator('main summary[aria-label="Open navigation"]').click()
        await page.getByRole('button', { name: 'Next services', exact: true }).click()
        await page.getByRole('button', { name: 'Previous services', exact: true }).click()
      }
      // No real submission: intercept every request before filling the form.
      let requests = 0
      await page.route('**/api/contact', async route => {
        requests++
        await route.fulfill({ status: requests === 1 ? 500 : 200, contentType: 'application/json', body: JSON.stringify(requests === 1 ? { error: 'QA simulated delivery error' } : { success: true, measurementEventId: 'qa-mocked-delivery' }) })
      })
      await page.goto(base + '/contact', { waitUntil: 'networkidle' })
      await page.locator('#name').fill('QA Example')
      await page.locator('#business').fill('Example business')
      await page.locator('#email').fill('qa@example.test')
      await page.locator('#service').selectOption('property')
      await page.locator('#message').fill('A mocked property media enquiry for QA. No real delivery.')
      await page.waitForTimeout(3100)
      const submit = page.locator('form button[type="submit"]')
      if (await submit.isDisabled()) {
        results.push({ width, form: 'Blocked by real Turnstile; no bypass attempted' })
      } else {
        await submit.click()
        await page.getByText('QA simulated delivery error', { exact: true }).waitFor().catch(async error => { fs.writeFileSync(output + '.failure.json', JSON.stringify({ width, requests, text: await page.locator('form').innerText() }, null, 2)); throw error })
        await submit.click()
        await page.getByText('Thanks for reaching out.', { exact: true }).waitFor()
        assert.equal(requests, 2)
        results.push({ width, form: 'Mocked failure, retry and success passed' })
      }
      await context.close()
      fs.writeFileSync(output, JSON.stringify(results, null, 2))
    }
    assert(!results.some(r => r.overflow || r.violations?.length), 'See output for accessibility or layout failures')
    console.log('Browser QA passed; results at ' + output)
  } finally { await browser.close() }
})().catch(error => { console.error(error); process.exitCode = 1 })
