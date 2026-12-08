# Bear Media targeted performance and accessibility audit

Audit date: 8 December 2026. Production baseline: `5511b1a91ac020a267dce204297783d52eadac5d`.
Implementation: `969afbfb6810edc0f2ebaadfea9c3b8af872a58b` on `audit/performance-accessibility-2026-12-08`.
Preview: https://bearmediamaster-6r6vb3mhy-garrylynch70-gmailcoms-projects.vercel.app (Vercel sign-in required).
Production has not been deployed or changed. Review photography on the preview before merging.

## Prioritised findings

| Priority | Finding | Action / status |
| --- | --- | --- |
| P1 | Desktop picture sources bypass Next.js optimisation and download full originals for four social cards and the conservatory photograph. | Removed duplicate raw sources, retained original assets, existing quality 75 and contain/cover positioning. Next generates responsive WebP. Corrected desktop social sizes from 32vw to 21vw to match four columns. Desktop estimated image opportunity falls from 1,681 to 417 KiB. |
| P1 | Mobile homepage service cards jump directly from h1 to h3. | Changed those five titles to h2 and explicitly retained their CSS typography. Mobile accessibility 98 → 100. |
| P1 | Website carousel uses `<article role="group">`, an invalid role override. Desktop Agentic Browsing tree fails; website-design service page fails on both devices. | Changed slide wrappers to `<div role="group">`, retaining slide descriptions and labels. Accessibility-tree audit now passes. |
| P2 | Preview image buttons' names omit the contiguous visible text “Enlarge preview”. | Names now begin “Enlarge preview: [project]”, helping speech input. Shared fix applies on homepage and website-design pages. |
| P2 | Mobile hero LCP lacks a high fetch priority hint. | Added fetchPriority=high only to the existing priority image. |
| P2 | Two mobile YouTube thumbnails fail with ERR_TUNNEL_CONNECTION_FAILED in this test environment. | Present before and after; mobile Best Practices 96 vs supplied PSI 100. Verify from an unrestricted network. Embed launch is tested separately; successful third-party playback remains a manual check. |
| P2 | Residual image opportunity, including oversized cinematic poster (sizes=100vw), some thumbnails and images with embedded text. | Deferred for owner visual review. Avoid global quality reductions. Existing zoom previews retain quality 90; cards retain quality 85. No photo or video originals changed. |
| P3 | Approximately 14 KiB legacy JS estimate in the Next runtime chunk. | Signals include Array.at/flat/flatMap, Object.fromEntries/hasOwn and String.trimStart/trimEnd. Next 16.4.6's build/polyfills/polyfill-module.js provides these compatibility shims. No application core-js imports found. Keep framework browser support; do not patch node_modules or suppress the audit. Reassess during a supported Next upgrade with a browser support decision. |
| P3 | Five first-party render-blocking CSS files, about 50 KiB transferred; initial mobile estimated saving 60ms, desktop 0ms. | No external blocking font stylesheet or useful preconnect candidate. Fonts are self-hosted through next/font. Largest chain (~0.85s initially) ends at the manifest; it is not proof the manifest blocks LCP. CSS combines desktop/mobile components; route splitting is a separate, broader change. Avoid risky async stylesheet loading and flashes of unstyled content. |

## Scope and measurement

Fresh homepage Lighthouse 13.7.0 / Chromium 156 runs were captured before source edits, using default simulated mobile throttling and desktop preset. Unchanged production service baselines cover `/property`, `/website-design-west-lothian`, `/video-production-west-lothian`; browser checks also cover `/services` and `/contact`. Raw JSON contains viewport, throttling, timings and failed nodes. These are lab results, not CrUX field data or a re-run of Google's servers.

Initial homepage runs used independent Chromium processes concurrently; preview service tests also overlapped browser QA. CPU/network contention can vary TBT and scores. The comparison includes later serial alternating homepage runs to assess repeatability. Do not attribute every timing difference to these small source changes. Preview image caches and authentication differ from production.

Vercel previews intentionally send `X-Robots-Tag: noindex`. Lighthouse's Node-side robots fetch does not inherit this preview share cookie and sees Vercel's sign-in HTML. This gives raw preview SEO 61 and aggregate Agentic Browsing 1/2 despite a passing accessibility tree. These preview-only results must not be reported as production SEO regressions. Initial authentication-wall runs were excluded entirely. Local production-build checks provide supplementary indexing/tree evidence; their timings are not comparable with remote production.

## SEO and structured data

All 48 production sitemap URLs returned 200 without redirect, exactly one matching canonical, and parseable JSON-LD. `robots.txt` allows public pages, disallows `/api/` and declares the canonical sitemap. Checked homepage LocalBusiness, Person, WebSite and WebPage relationships and service/project schemas, absolute URLs and canonical host. Existing redirects, metadata, JSON-LD, sitemap and robots content were not edited. JSON parsing and source review do not establish Google rich-result eligibility; use Rich Results Test / Search Console for Google's supported types and indexing after any approved release. LocalBusiness has regional address data, not a complete street address; do not invent business details to chase eligibility.

## Semantic and interaction review

Visible responsive homepage has one main/h1 at each tested viewport; CSS hides the alternate homepage tree. Navigation, named carousel regions, native links/buttons/details, image alternatives and gallery dialogs were reviewed. No new ARIA controls were added where native HTML already works. Gallery preview dialog, zoom, previous/next, Escape and return focus were exercised. Mobile rail controls, menu and video embed launch were exercised. Project image galleries use a carousel and full-photograph links rather than the older unused lightbox component.

Local production build at 390×844 (DPR3) and 1440×1000 (DPR1) showed no document horizontal overflow or uncaught JavaScript errors across six routes. Photography and social graphics were also inspected at desktop DPR2. Originals, copy, cropping, layout and branding are retained. Final owner approval of photography quality is still required, including large screens and zoom.

## Analytics and enquiries

Existing delegated `phone_click` and `email_click` tracking covers both layouts. Mail query strings are excluded. GA events require configured NEXT_PUBLIC_GA_ID, an accepted analytics preference and a live Bear Media host; previews are intentionally excluded. Successful owner-notification delivery returns a measurementEventId; only then does the browser emit contact_form_submit/generate_lead (and training-specific events). Honeypot acknowledgements do not count as leads.

Ran consent transitions, delegated phone/email guards, nine mocked enquiry delivery/validation tests and the existing OpenAI measurement test. No real email or conversion was generated. Browser form tests use intercepted API responses for error then success. These validate client/server logic, not Resend deliverability, real Turnstile challenges, GA receipt, GA key-event designation, or reporting dashboards. Those require an approved controlled live lead and an operator checking provider logs/GA DebugView. No analytics configuration or consent behavior changed.

## Security header compatibility review

Existing CSP is `frame-ancestors 'none'; object-src 'none'; base-uri 'self'`; HSTS, nosniff, DENY, referrer and permissions policies remain intact. No header changes were made.

A strict script CSP would need to account for Next inline hydration and JSON-LD plus consent-loaded Google Analytics, Clarity and OpenAI measurement, Cloudflare Turnstile and YouTube embeds/media. A nonce policy could change static rendering/caching. Inventory all consent and video paths, then trial a scoped report-only policy before enforcement. Do not add unsafe broad allowances to silence reports.

COOP same-origin can change popup/opener behavior and third-party flows; review Turnstile and external new-tab paths before choosing same-origin vs same-origin-allow-popups. Trusted Types enforcement affects framework DOM/script sinks and dynamically created analytics script URLs; compatibility has not been established across dependencies. Trial report-only and audit violations first. Existing security headers were not weakened to optimise scores.

## Additional accessibility follow-ups

Broader axe scans found four issues in unchanged source: a non-focusable mobile logo scroller, a duplicate desktop social-content landmark name, a property link whose accessible name omits visible words, and possible low-contrast mobile services captions over photographs. These are not fixed in this branch; see COMPARISON.md and functional.json. Contrast needs visual confirmation before choosing a minimal styling adjustment.

## Open risks and release gate

Review the residual image opportunity and photography quality, third-party playback and unrestricted-network thumbnail availability. Timing variance and preview indexing restrictions are disclosed in the comparison. No real mail/provider receipt test was performed. Desktop performance was already excellent; the main verified gains are delivered image bytes and accessibility semantics.

Do not merge/deploy to production until the owner has reviewed the Vercel preview, comparison and remaining limitations. The preview build is tied to the implementation commit; subsequent audit documentation/tests do not change runtime source.
