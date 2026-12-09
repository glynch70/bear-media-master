// Run with no competing builds/browser jobs. Tools live outside the site lockfile.
const fs = require('node:fs')
const path = require('node:path')
const { spawnSync } = require('node:child_process')
const directory = process.env.QA_TOOLS_DIR || '/tmp/bear-audit-tools'
const cli = path.join(directory, 'node_modules/lighthouse/cli/index.js')
const out = process.env.QA_OUTPUT_DIR || '/tmp/bear-media-lighthouse'
const urls = { before: process.env.QA_BEFORE_URL, after: process.env.QA_AFTER_URL }
if (!urls.before || !urls.after) throw new Error('Set QA_BEFORE_URL and QA_AFTER_URL')
fs.mkdirSync(out, { recursive: true })
const results = []
function run(phase, index, desktop = false) {
  const name = `${phase}-${desktop ? 'desktop' : 'mobile'}-${index}`
  const args = [cli, urls[phase], '--quiet', '--chrome-flags=--headless --no-sandbox --disable-dev-shm-usage', '--output=json', '--output=html', '--output-path=' + path.join(out, name)]
  if (desktop) args.push('--preset=desktop')
  if (index === 1 && !desktop) args.push('--save-assets')
  if (phase === 'after' && process.env.QA_HEADERS_FILE) args.push('--extra-headers=' + process.env.QA_HEADERS_FILE)
  const processResult = spawnSync(process.execPath, args, { stdio: 'inherit' })
  if (processResult.status !== 0) throw new Error('Lighthouse failed for ' + name)
  const report = JSON.parse(fs.readFileSync(path.join(out, name + '.report.json')))
  if (report.runtimeError || new URL(report.finalDisplayedUrl).origin !== new URL(urls[phase]).origin) throw new Error('Invalid report/auth redirect: ' + name)
  results.push({ name, url: report.finalDisplayedUrl, benchmarkIndex: report.environment.benchmarkIndex, scores: Object.fromEntries(Object.entries(report.categories).map(([k, v]) => [k, v.score])), metrics: Object.fromEntries(['first-contentful-paint', 'largest-contentful-paint', 'total-blocking-time', 'cumulative-layout-shift', 'speed-index'].map(k => [k, report.audits[k].numericValue])), treePass: report.audits['agent-accessibility-tree'].score, longTasks: report.audits['long-tasks'].details?.items })
  fs.writeFileSync(path.join(out, 'summary.json'), JSON.stringify(results, null, 2))
  console.log(name + ': TBT ' + report.audits['total-blocking-time'].numericValue + ' ms')
}
for (let i = 1; i <= 3; i++) for (const phase of ['before', 'after']) run(phase, i)
for (const phase of ['before', 'after']) run(phase, 1, true)
