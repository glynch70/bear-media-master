# PR #40 approved deployment and live verification

Production release: `a66b0dd72912ad25388b67852214929657c49abe`. PR #40 merged after the owner explicitly approved merging and deploying. Merge time: 9 December 2026, 02:12:41 UTC.

Vercel built main with production variables; a preview artifact was not promoted. Deployment `dpl_4XGUgnMFJymD8ddwXYr2dVR9okRd` became READY at 02:13:13 UTC and serves https://bear-media.com. Immutable deployment: https://bearmediamaster-3x4urzmgg-garrylynch70-gmailcoms-projects.vercel.app. GitHub Vercel status and the production IndexNow workflow passed.

## Live performance results

Google-hosted PageSpeed Insights API was requested for both mobile and desktop after deployment. Both requests returned HTTP 429 RESOURCE_EXHAUSTED (shared daily query quota). No Google-hosted PageSpeed score is claimed. Raw responses are preserved. Fresh Lighthouse 13.7.0 / Chromium 156 runs below target the live production domain, with default mobile simulation/desktop preset. They are lab results, not CrUX field data.

| Run | Performance | Accessibility | Best Practices | SEO | Agentic | FCP s | LCP s | TBT ms | CLS | Speed Index s |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| live-home-desktop-1 | 100 | 100 | 100 | 100 | 100 | 0.526 | 0.558 | 0 | 0 | 0.728 |
| live-home-desktop-2 | 100 | 100 | 100 | 100 | 100 | 0.502 | 0.551 | 14 | 0 | 0.744 |
| live-home-desktop-3 | 100 | 100 | 100 | 100 | 100 | 0.51 | 0.563 | 0 | 0 | 0.718 |
| live-home-mobile-1 | 97 | 100 | 96 | 100 | 100 | 1.475 | 2.204 | 138 | 0 | 2.271 |
| live-home-mobile-2 | 98 | 100 | 96 | 100 | 100 | 1.425 | 2.175 | 55.5 | 0 | 2.165 |
| live-home-mobile-3 | 99 | 100 | 96 | 100 | 100 | 1.436 | 1.886 | 58.5 | 0 | 2.142 |
| live-property-desktop | 99 | 100 | 100 | 100 | 100 | 0.501 | 0.837 | 0 | 0 | 0.595 |
| live-property-mobile | 100 | 100 | 100 | 100 | 100 | 1.399 | 1.399 | 28 | 0 | 1.399 |
| live-video-production-west-lothian-desktop | 100 | 100 | 100 | 100 | 100 | 0.473 | 0.615 | 0 | 0 | 0.629 |
| live-video-production-west-lothian-mobile | 100 | 100 | 100 | 100 | 100 | 1.403 | 1.403 | 40.5 | 0 | 1.611 |
| live-website-design-west-lothian-desktop | 100 | 100 | 100 | 100 | 100 | 0.492 | 0.692 | 0 | 0 | 0.721 |
| live-website-design-west-lothian-mobile | 100 | 100 | 100 | 100 | 100 | 1.408 | 1.408 | 31 | 0 | 1.653 |

## Homepage medians (three serial runs)

| Metric | Mobile | Desktop |
| --- | ---: | ---: |
| Performance | 98.0 | 100 |
| FCP (s) | 1.436 | 0.51 |
| LCP (s) | 2.175 | 0.558 |
| TBT (ms) | 58.5 | 0.0 |
| Speed Index (s) | 2.165 | 0.728 |
| CLS | 0.0 | 0.0 |

The homepage image and heading fixes are live. Desktop image transfer in the first live desktop run was approximately 709 KiB, compared with 1,975 KiB in the original baseline; the residual estimated opportunity is 417 KiB. Mobile Best Practices remains 96 because this environment blocks two YouTube thumbnail requests; the local poster fallback passes its fault-injection check. This was observed before release and is not a new production regression. Desktop accessibility-tree and Agentic checks now pass on production without preview sign-in/noindex artifacts. The exact pre-release comparison and remaining timing variance are preserved in PERFORMANCE.md; do not claim every timing difference is caused by these changes.

## Functional and integration verification

- All 18 stable accessibility/layout scans passed across homepage, Services, Property, Website Design, Video Production and Contact at 390/768/1440px, with no document overflow. Navigation, rails, gallery preview/zoom/Escape/focus return and local thumbnail fallback assertions passed.
- All eight-route portrait-phone/landscape-phone/desktop video mapping checks passed on live production. Services decoded 1080×1920 on phones and 1600×900 on desktop; playback advanced. No desktop/legacy montage request on phone profiles; reduced-motion mobile Services downloaded no MP4.
- Native MP4 and Mux post-release playback passed at 390px and 1440px: MP4 decoded 1280×720, advanced ~2.4s, paused and sought to 10s; Mux decoded with readyState 4 and advanced ~4.1s/mobile and ~7.7s/desktop. No media error was reported. YouTube CDN streaming remains restricted by the test environment; the provider integration is unchanged and the owner reported satisfactory production playback.
- All 48 sitemap URLs returned 200, without redirects, with matching canonicals and parseable JSON-LD. Security headers remain intact; production is not noindexed.
- Fresh production page_view, phone_click, email_click and form_start requests reached the configured G-RG6BZ50XZY collector with HTTP 204. No new tracking/consent configuration was introduced. The owner had independently verified all four business event names in the same production property at 02:02/02:08 UTC before deployment.
- The new production build includes the real Turnstile widget and analytics configuration. Automated real enquiry submission is blocked because this environment cannot reach the challenge host; security was not bypassed. The production browser suite records these form attempts as blocked, not passed or delivered. Pre-release genuine owner enquiry and preview mailbox delivery were verified separately. A new post-release owner enquiry was requested with reference BM-PR40-POST-RELEASE. Mailbox search has not yet found that reference; this particular check remains pending owner submission/receipt. No claim of a new delivered enquiry is made.

## Remaining limitations and optional improvements

Google-hosted PageSpeed remains quota-blocked. This environment also cannot verify YouTube CDN streaming or independently access the authenticated GA4 dashboard. These restrictions are not hidden by the passing local tests. The remaining image delivery/AVIF, legacy JavaScript and stricter security-policy work is optional and outside this release. Do not redesign or reduce media quality to chase a score.

## Rollback

Previous production: `5511b1a91ac020a267dce204297783d52eadac5d`, deployment `dpl_7XR4tu2nPy5ndEtw9ASAMq4bGgZC`. If a material release regression is confirmed, use Vercel Instant Rollback to that recorded deployment and follow with a reviewed Git revert of merge `a66b0dd`. No rollback is indicated by the checks so far. Do not erase evidence or change security/consent as a workaround.

## Documentation handling

This post-release record and the Development Standard update are documentation only, prepared on a separate branch from the released main commit so recording evidence does not introduce another production runtime change. The tested runtime and deployment remain the release named above.
