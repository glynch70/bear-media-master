const assert = require('node:assert/strict')
const vm = require('node:vm')
const fs = require('node:fs')
const ts = require('typescript')

// Exercise consent transitions without loading any third-party service.
const commands = []
const scripts = []
let choice = null
const campaign = '?utm_source=chatgpt&utm_medium=paid&utm_campaign=ai_training_jan_2027&utm_content=a_9pm_quotes'
const context = {
  URL, URLSearchParams,
  exports: {}, process: { env: { NEXT_PUBLIC_GA_ID: 'test-only' } },
  location: { hostname: 'bear-media.com', origin: 'https://bear-media.com', pathname: '/training', search: campaign + '&email=private@example.test' },
  localStorage: { getItem: () => choice },
  document: { cookie: '', createElement: () => ({}), head: { appendChild: s => scripts.push(s.src) } },
  window: {},
}
// Test the actual consent-aware campaign modules without sending any network traffic.
function load(id) {
  assert.match(id, /^@\/lib\/[a-z-]+$/)
  const mod = { ...context, exports: {}, require: load }
  const source = fs.readFileSync(id.slice(2) + '.ts', 'utf8')
  vm.runInNewContext(ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText, mod, { filename: id })
  return mod.exports
}
context.exports = load('@/lib/site-analytics')
context.exports.syncAnalytics()
assert.equal(scripts.length, 0, 'No analytics script before consent')
choice = 'accepted'
context.exports.syncAnalytics()
assert.equal(scripts.length, 2, 'Consent loads the configured analytics providers')
const config = context.window.dataLayer.find(command => command[0] === 'config')
assert.equal(config[2].page_location, 'https://bear-media.com/training' + campaign, 'Keep only approved January campaign tags')
context.window.gtag = (...args) => commands.push(args)
choice = 'declined'
context.exports.syncAnalytics()
assert.equal(context.window['ga-disable-test-only'], true)
assert.equal(commands.at(-1)[2].analytics_storage, 'denied')
choice = 'accepted'
context.exports.syncAnalytics()
assert.equal(context.window['ga-disable-test-only'], false)
assert.equal(commands.at(-1)[2].analytics_storage, 'granted')
assert.equal(scripts.length, 2, 'Changing preferences does not duplicate scripts')
console.log('Analytics consent: initial, accept, withdraw and reaccept passed')
