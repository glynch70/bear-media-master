# Analytics audit — verification and release hold

## Recommendation

Keep [PR #42](https://github.com/glynch70/bear-media-master/pull/42) in draft. Do not deploy these analytics changes to production yet. Core enquiry tracking is working; the remaining substantive issue is GA4 automatic-history URL/query handling and the account configuration needed to finish the privacy change. Private GA4/Search Console/Clarity checks and new-event property receipt remain open.

The branch defaults to existing automatic page views and does **not** add manual page views on top. `NEXT_PUBLIC_GA_MANUAL_PAGEVIEWS` remains unset/off in the existing production and preview environments. Do not enable it until the matching GA4 stream history setting is changed and verified. Changing that account setting in isolation can affect the currently live site's SPA tracking; coordinate the pair with owner approval.

## Environments and evidence

| Evidence | Environment / version | Result |
| --- | --- | --- |
| Existing lead, contact, phone and email property receipt | Owner's Bear media GA4 screenshots, 9 December 02:02/02:08 UTC | Confirmed names inside the property; production email delivery confirmed separately. Not proof of each later code version's reporting. |
| Fresh pre-change consent/tag/click check | Production `a66b0dd`, `dpl_4XGUgnMFJymD8ddwXYr2dVR9okRd` | No optional analytics scripts before consent; real Google 204s; no duplicate tag installation; withdrawal removed cookies. Found previous-URL query leakage. |
| Functional build and static checks | Local production build, pinned pnpm 10.34.9; runtime account gate at `9dde9d8` | Build and TypeScript pass. Targeted ESLint has no errors. Existing remote-thumbnail img warning remains. The dedicated training scan also records an unchanged portrait-card label mismatch; it is not an analytics regression. |
| Enquiry backend and advertising safety | Existing executable checks | Nine backend tests and the consent/live-host/event-ID advertising test pass. Spam/failures cannot create a successful lead ID. |
| Full-document Google SDK test | Isolated local production build, automatic default, 390/1440px | 26 event records accepted by the real collector; 4 synthetic contact/lead records intercepted locally. Four route page views per width, no full-document duplicate views; approved native and event campaign labels received. No page errors. |
| SPA history/account conflict | Isolated real tag; actual Next.js link then back | Intermediate manual mode produced 5 views for 3 visits. Final default produces exactly 3 views; automatic history still includes the synthetic query. `navigation*.json` retains both results. This privacy finding is **open**, not a passing audit. |
| Layout/accessibility/form/gallery | Local build and authenticated runtime preview `604cba8`, `dpl_13mKHarNUkYcW7qZ79Fm1ZQQ1122` | 18 route/viewport scans at each environment; no tested axe violations or overflow. Main navigation, gallery preview/zoom/Escape/focus, fallback and mocked form failure/retry/success pass. |
| Dedicated training enquiry | Authenticated runtime preview `9dde9d8`, 390/1440px | Explicit form masking and fixed POST action verified; intercepted failure/retry/success passes with analytics declined and no production tracking scripts. One existing portrait-card accessible-label mismatch is recorded separately; no overflow. |
| Production continuity | Vercel production alias rechecked during audit | Still `a66b0dd` / `dpl_4XGUgnMFJymD8ddwXYr2dVR9okRd`. No production deployment or account-setting change performed. |

The new tracking code was exercised with an isolated browser routing only its own Bear Media requests to a local server. It used the real Google script/collector with debug/internal QA labels for transport checks; it did not alter live DNS or production code. Synthetic enquiries were always intercepted, and their successful-lead events were never sent to Google. Collector HTTP 204s are not being presented as property-confirmed receipt.

## Preview

Runtime preview for the account gate and explicit training-form mask:

https://bearmediamaster-l4m5c8msk-garrylynch70-gmailcoms-projects.vercel.app

Deployment `dpl_6Q9FnYjCZ58x3YJATWVwLG2HXiLA`, runtime SHA `9dde9d81782d231717fce4bf8180c146864b24cc`, Vercel READY. It requires Vercel authentication. Temporary review credentials are kept outside Git. QA authentication cookies are scoped to the preview origin and are not sent as global headers to third-party media or analytics hosts.

Production analytics is intentionally excluded from previews by both host guard and production-only GA environment configuration. Preview absence is not a tracking failure. Use the labelled isolated build or an authorised production/test-stream check for real SDK evidence.

## Performance and scope

First-party script URLs in homepage HTML: **11 before / 11 after**. Gzip-9 estimate: **225,364 → 227,583 bytes**, **+2,219 bytes (+0.98%)**. This is a consistent compression estimate, not measured CDN Brotli transfer or a live Lighthouse/INP comparison. No new dependency, lockfile change, provider, paid plan, media asset, branding, layout, security header or SEO change. Added events reuse existing listeners and scripts; background video loops do not count as engagement. Live performance/functionality should be rechecked only after an approved deployment; no production performance improvement is claimed for an undeployed branch.

## Account actions before sign-off

1. Owner/editor review of GA4 history measurement and redaction. Validate the paired manual-mode configuration with real Next.js navigation, back/forward and consent changes; close the query privacy check before claiming the privacy objective complete.
2. Confirm new `service_page_view`, `portfolio_view`, `portfolio_engagement`, `showreel_interaction` and their dimensions inside GA4, allowing for QA filters/reporting delay. Existing core event receipts do not establish new custom-dimension reporting.
3. Inspect private Search Console search performance/indexing/sitemap status, GA4 acquisition/filter/retention/ads settings, and Clarity masking/query/retention settings. DNS and code do not prove these account settings.
4. Preserve `generate_lead` as genuine notification-accepted form activity. Review existing click key-event designations without disrupting advertising; do not equate aggregate key-event totals with genuine customer enquiries.

Rollback and monthly reporting are documented in [REPORT.md](REPORT.md); reusable checks are in [the analytics development standard](../../BEAR_MEDIA_ANALYTICS_STANDARD.md).

The reusable navigation privacy monitor currently exits non-zero for the confirmed account-level query exposure. Build/functional test success does not override this release hold. See `navigation-monitor.json`.
