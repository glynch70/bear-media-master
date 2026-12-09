const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const ts = require('typescript')
const commands = []
let listener, consent = true, live = true
class Element {
  constructor(href) { this.href = href; this.textContent = 'Contact Bear Media' }
  closest() { return this }
  getAttribute() { return this.href }
}
const context = {
  exports: {}, Element, window: { location: { search: '' }, gtag: (...args) => commands.push(args) },
  document: { addEventListener: (_, fn) => { listener = fn }, removeEventListener() {} },
  require: id => ({
    '@/lib/site-analytics': { gaId: 'test-only', analyticsAllowed: () => consent, isBearMediaHost: () => live },
    react: { useEffect: fn => fn() }, 'next/navigation': { usePathname: () => '/' },
    '@/lib/campaign-attribution': { rememberCampaign: () => ({}) },
  })[id],
}
vm.createContext(context)
vm.runInContext(ts.transpileModule(fs.readFileSync('components/analytics/conversion-tracker.tsx', 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS },
}).outputText, context)
context.exports.ConversionTracker()
listener({ target: new Element('tel:+447879011860') })
listener({ target: new Element('mailto:info@bear-media.com?subject=Private') })
assert.deepEqual(commands.map(x => x[1]), ['phone_click', 'email_click'])
assert.equal(commands[1][2].link_url, 'mailto:info@bear-media.com')
consent = false
listener({ target: new Element('tel:+447879011860') })
consent = true; live = false
listener({ target: new Element('mailto:info@bear-media.com') })
assert.equal(commands.length, 2, 'No events without consent or on previews')
console.log('Phone/email delegated clicks and consent/preview guards passed; no external events sent')
