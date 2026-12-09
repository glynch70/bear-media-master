# Final performance and TBT verification

Lighthouse 13.7.0 / Chromium 156. Three sequential cold mobile runs per side, alternating unchanged production and the final runtime preview (90e7613), after other browser/build jobs finished. Default simulated mobile throttling; a fresh Chrome process per sample. Consent starts unset; no consented third-party analytics is loaded. Production has GA/Turnstile environment variables that preview intentionally lacks. Chrome CPU benchmark indexes are retained. Authentication-wall samples are excluded explicitly.

## Exact original measurements

| Batch | Production TBT (ms) | Preview TBT (ms) | Median before → after |
| --- | --- | --- | --- |
| Initial 8 December sample | 82 | 329 | 82 → 329 |
| Earlier three-run batch | 121.5, 52, 51 | 132.5, 64, 133 | 52 → 132.5 |

Earlier prose used Lighthouse’s rounded display values of 80 and 330ms. The numeric values above are exact. Those earlier batches overlapped other work; their complete records remain in the 8 December evidence.

## Final serial verification

| Run | Side | Performance | FCP (s) | LCP (s) | TBT (ms, exact) | Speed Index (s) | CLS | CPU index |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| before-mobile-1 | Production | 94 | 1.415 | 2.99 | 85 | 2.06 | 0 | 2835 |
| after-mobile-1 | Preview | 98 | 1.466 | 2.217 | 47 | 2.233 | 0 | 2791 |
| before-mobile-2 | Production | 98 | 1.539 | 2.214 | 55 | 2.407 | 0 | 2782.5 |
| after-mobile-2 | Preview | 98 | 1.478 | 2.158 | 54 | 2.493 | 0 | 2838 |
| before-mobile-3 | Production | 99 | 1.426 | 2.101 | 52 | 2.131 | 0 | 2766 |
| after-mobile-3 | Preview | 97 | 1.47 | 1.92 | 135.5 | 2.824 | 0 | 2768.5 |
| before-desktop-1 | Production | 100 | 0.559 | 0.612 | 0 | 0.817 | 0 | 2812.5 |
| after-desktop-1 | Preview | 100 | 0.553 | 0.695 | 0 | 0.868 | 0 | 2326 |

| Mobile median | Production | Preview |
| --- | ---: | ---: |
| FCP (s) | 1.426 | 1.47 |
| LCP (s) | 2.214 | 2.158 |
| TBT (ms) | 55.0 | 54.0 |
| Speed Index (s) | 2.131 | 2.493 |

Final TBT medians are **55 → 54ms**, a 1ms difference with no meaningful evidence of a median regression or improvement. Production range: 52–85ms. Preview range: 47–135.5ms. The preview’s worst observed sample remains 50.5ms above the production maximum, so variability is disclosed rather than hidden; every final sample remains below the 200ms mobile lab target used for this audit. Desktop TBT remains 0ms and performance remains 100.

A separate warning remains: mobile median Speed Index increased from 2.131 to 2.493s (+0.362s, about 17%). Final mobile performance medians are 98 on both sides and ranges overlap, but this timing increase must not be labelled an improvement or silently ignored. Desktop LCP moved from 0.612 to 0.695s in the single desktop pair with a lower preview CPU benchmark index. These lab differences require monitoring/recheck on an unrestricted comparable environment before claiming a performance gain; no image quality or functionality was reduced to chase them.

## Long-task investigation

The original increase cannot be assigned conclusively to an individual source change from the earlier overlapping runs. The final high-preview sample also demonstrates variability without concurrent QA, so concurrency alone is not a sufficient explanation.

Final first-pair script evaluation totals: production ~586ms, preview ~479ms; style/layout ~288 vs ~286ms. Preview run 3 had ~495ms script evaluation and ~264ms style/layout, yet higher TBT because of task grouping and which portions fall in the FCP-to-interactive measurement window. The largest reported tasks in that sample were attributed to a CSS request (~141ms), the document (~126ms) and an existing shared script (~122ms). These are audit attributions, not proof that the named network request itself blocked for that duration.

Saved traces and long-task tables point to bundled framework/shared application execution, document processing and style/layout. No new analytics/video provider or library was added to initial-load execution, and no dependency, polyfill or feature was removed. Production source maps are not available here to establish a precise function-level cause; avoid claiming one. The poor-quality desktop montage is now excluded from phone requests by separate network assertions, and the selected mobile video is deferred near its section.

The evidence supports keeping the targeted changes and monitoring repeated lab/field responsiveness, rather than weakening photography or functionality to chase a small score difference.

## Agentic Browsing and preview protection

Production desktop agent-accessibility-tree fails on `<article role="group">`. Final preview agent-accessibility-tree passes (“All audits passed”). Preview aggregate remains 1/2 because its protected llms.txt/discovery and ARD checks receive Vercel sign-in HTML: missing Markdown H1/links and malformed JSON starting with `<`. Production treats those optional resources as absent/not applicable. This is distinct from a malformed accessibility tree.

Preview SEO 61 reflects X-Robots-Tag:noindex and an unauthenticated robots fetch seeing sign-in HTML. No production indexing work was changed. Do not remove preview protection or invent manifests to fix those aggregate scores.

## Evidence

performance-results.json contains exact metrics, scores, CPU indexes and long tasks. Private evidence includes JSON/HTML for all eight final runs plus first-pair traces/devtools logs. Share-session cookies must be redacted before distribution.
