const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const base = process.env.QA_BASE_URL || 'http://localhost:3000'
const output = process.env.QA_OUTPUT || '/tmp/bear-media-video-qa.json'
const extraHTTPHeaders = process.env.QA_HEADERS_FILE ? JSON.parse(fs.readFileSync(process.env.QA_HEADERS_FILE, 'utf8')) : {}
const portrait = '/assets/hero/hero-mobile-new.mp4'
const desktop = '/assets/hero/hero-desktop.mp4'
;(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/chromium', args: ['--no-sandbox'] })
  const results = []
  try {
    for (const device of [{ name: 'phone', width: 390, height: 844, touch: true }, { name: 'phone-landscape', width: 844, height: 390, touch: true }, { name: 'desktop', width: 1440, height: 1000, touch: false }]) {
      const context = await browser.newContext({ viewport: { width: device.width, height: device.height }, isMobile: device.touch, hasTouch: device.touch, extraHTTPHeaders })
      await context.addInitScript(() => { localStorage.setItem('bear-media-site-analytics-v1', 'declined'); localStorage.setItem('bear-media-ad-measurement-v1', 'declined') })
      const page = await context.newPage()
      for (const route of ['/', '/services', '/redesign', '/redesign/services', '/property', '/video-production-west-lothian', '/training', '/projects/david-todd']) {
        const requests = []
        const listener = request => { if (/\.(mp4|webm)(\?|$)/.test(request.url())) requests.push(new URL(request.url()).pathname) }
        page.on('request', listener)
        await page.goto(base + route, { waitUntil: 'domcontentloaded' })
        await page.waitForTimeout(600)
        await page.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 650) { scrollTo(0, y); await new Promise(r => setTimeout(r, 65)) } })
        if (route.endsWith('/services')) {
          const video = page.locator('video').first()
          await video.scrollIntoViewIfNeeded()
          await page.waitForFunction(() => { const v = document.querySelector('video'); return v && v.readyState >= 2 && v.currentTime > 0 }, null, { timeout: 20000 })
          const state = await video.evaluate(v => ({ source: new URL(v.currentSrc).pathname, width: v.videoWidth, height: v.videoHeight, time: v.currentTime, muted: v.muted, inline: v.playsInline }))
          assert.equal(state.source, device.touch ? portrait : desktop)
          assert.equal(state.width, device.touch ? 1080 : 1600)
          assert.equal(state.height, device.touch ? 1920 : 900)
          const start = state.time
          await page.waitForTimeout(1200)
          const end = await video.evaluate(v => v.currentTime)
          assert(end !== start, 'Playback must advance')
          results.push({ device: device.name, route, playback: state, endTime: end })
          await page.screenshot({ path: output + '.' + device.name + route.replaceAll('/', '-') + '.png' })
        }
        if (device.touch) {
          assert(!requests.includes(desktop), 'Desktop montage must not download on mobile: ' + route)
          assert(!requests.includes('/assets/hero/hero.mp4'), 'Legacy desktop montage must not download on mobile: ' + route)
        }
        results.push({ device: device.name, route, requests: [...new Set(requests)] })
        page.off('request', listener)
        fs.writeFileSync(output, JSON.stringify(results, null, 2))
      }
      await context.close()
    }
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce', extraHTTPHeaders })
    const page = await context.newPage()
    const requests = []
    page.on('request', r => { if (r.url().endsWith('.mp4')) requests.push(r.url()) })
    await page.goto(base + '/services', { waitUntil: 'networkidle' })
    const video = page.locator('video').first()
    await video.scrollIntoViewIfNeeded()
    await page.waitForTimeout(600)
    assert.equal(requests.length, 0, 'Reduced motion keeps a poster without downloading video')
    assert.equal(await video.getAttribute('poster'), '/assets/hero/hero-mobile-poster.jpg')
    results.push({ device: 'phone-reduced-motion', route: '/services', requests, poster: await video.getAttribute('poster') })
    fs.writeFileSync(output, JSON.stringify(results, null, 2))
    console.log('Responsive video sources, playback and reduced-motion checks passed')
  } finally { await browser.close() }
})().catch(error => { console.error(error); process.exitCode = 1 })
