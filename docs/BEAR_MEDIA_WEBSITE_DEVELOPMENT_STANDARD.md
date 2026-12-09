# Bear Media Website Development Standard

Version 1.0 · 9 December 2026 · Applies to Bear Media and future client projects.

This standard defines the evidence needed to release a website change while protecting the client's design, media quality, accessibility, SEO and enquiries. Use it with each project's own requirements. A Lighthouse score is one source of evidence, not a release certificate.

## 1. Change control and acceptance

- Agree the business outcome and affected routes. Record non-negotiable branding, copy, layout, functionality, media and SEO requirements.
- Start from the current production commit. Use an isolated branch and a protected preview tied to a known SHA. Check repository instructions and pin the declared package manager and lockfile.
- Capture a fresh baseline before edits. Retain the production deployment ID, immutable URL and commit for rollback.
- Keep changes targeted. Do not redesign, replace assets, reduce photography quality, remove functionality or change security/analytics settings just to improve an audit score.
- A merge may automatically publish to production. Keep the PR in draft and do not merge, promote or deploy until the client explicitly approves release.

## 2. Reproducible measurement

Audit the homepage, at least three representative service/landing pages, contact form and a gallery/project page. Record date, production and preview SHAs, URL/final URL, Lighthouse/Chrome versions, OS, viewport, DPR, throttling, consent state, cache conditions and environment limitations.

Run a production build. Use at least three sequential cold Lighthouse runs for each side, alternating production/preview on the same machine. Do not overlap builds, other browser tests or media encoding. Report every value, median and range. Retain raw JSON/HTML and one trace/devtools log per side. Exclude sign-in/error pages explicitly; never select only the fastest sample. CPU benchmark variability and different production/preview environment variables must be disclosed.

Investigate changes in TBT through long tasks, script evaluation, style/layout and hydration. TBT is a lab responsiveness proxy, not a Core Web Vital. Use field LCP/INP/CLS where available. Suggested investigation triggers are a repeatable >10% LCP/Speed Index increase, >100ms TBT increase, new CLS or new failed audit. A trigger requires explanation or remediation, not an automatic quality-reducing workaround.

Targets for an established marketing site: LCP ≤2.5s, CLS ≤0.1, TBT ≤200ms under the agreed mobile lab profile, and no unexplained regressions. Performance budgets can vary by project; record approved exceptions. Never infer a causal improvement from a single noisy run.

## 3. Photography and image delivery

1. Inventory originals and preserve their resolution, colour, framing and file contents. Keep original assets in version control/storage; never overwrite them with a smaller derivative.
2. Inspect actual rendered sizes and DPR1/2/3. Use responsive srcset/sizes and a supported image optimiser. Check contain/cover behavior, crop, alt text, dimensions and layout stability.
3. Check `<picture><source>` selections: a raw original source can override a responsive Next Image and silently bypass optimisation. Verify actual browser currentSrc and network bytes.
4. Retain established quality settings unless side-by-side review supports a change. Inspect faces, fine detail, architecture, gradients and graphics with embedded text at intended display size and zoom. Metrics such as PSNR are supporting evidence, not a substitute for visual review.
5. Confirm modern format negotiation with the browser's image Accept header. Consider AVIF only after quality, cold-transform latency and cache checks. Do not universally lower quality to satisfy an estimated-savings audit.
6. Lazy-load below-fold images. Give high priority to the actual LCP image, not every image. Keep full-quality gallery/zoom assets and test them.

## 4. Video inventory, selection and responsive delivery

Before sourcing or generating footage, inspect the complete public/media tree, including all subfolders and MIME types. Search mobile/portrait/vertical/9x16 variants, but do not rely on names alone. Use ffprobe to record actual width/height, rotation, pixel format, codec, frame rate, bitrate, duration, audio and file size. Inspect several representative frames and actual playback for focus, compression, transitions, colour and suitability. Bitrate alone does not establish quality.

Prefer the strongest existing footage appropriate to the section. A branded client film or an instructional campaign is not automatically suitable as a general service montage. Preserve satisfactory desktop versions. Document selected and rejected filenames and why; do not delete originals or re-encode unnecessarily.

Create a source-to-route matrix, including hidden responsive trees, legacy components, poster images and embedded providers. Test phone portrait, phone landscape, desktop, breakpoint boundaries, orientation changes, reduced motion and autoplay denial. For Bear Media the shared mobile video query is `(max-width: 767px), (max-width: 1023px) and (pointer: coarse)`; other projects should select and document a query matching their actual layouts/devices.

A desktop source must not appear as an initial fallback that downloads before hydration selects mobile. Withhold media sources until the viewport is known. Verify network requests after scrolling the entire page: a visually hidden desktop video can still download. Assert forbidden/poor-quality assets are never requested in mobile sessions. A prior desktop download before resizing cannot be undone; distinguish that from a fresh mobile visit.

Test currentSrc, decoded videoWidth/videoHeight, advancing currentTime, mute, playsInline, pause and seek; an iframe URL alone does not prove playback. Check native MP4, embedded providers and external watch links separately. Reduced motion should retain the appropriate poster without an unnecessary video download. On thumbnail failure keep a stable frame, a local quality poster and usable named controls. On blocked playback keep a useful watch link and disclose the limitation. Do not weaken CSP, remove consent or bypass security to make a test pass.

## 5. Accessibility and semantics

- Check one visible main/h1, logical heading order, unique named landmarks, native navigation/links/buttons and labelled forms. Use valid ARIA roles only where necessary. Accessible names must include visible control wording.
- Test keyboard access to horizontal scrollers, focus visibility, dialog focus management/return, Escape, arrows and touch/swipe. Check collapsed menus and disabled controls.
- Run axe/WCAG checks across the route and viewport matrix, plus Lighthouse's Agentic Browsing accessibility-tree audit. A 100 score does not mean complete WCAG conformance.
- Investigate animation-related contrast reports at normal reading positions and with reduced motion. Record computed opacity and actual colours. Do not change valid branding because an offscreen reveal was sampled mid-animation. Unresolved real contrast problems need a minimal accessible adjustment.
- Include manual real-device, screen-reader and zoom checks before an accessibility conformance claim. Record tests that could not be completed.

## 6. SEO, dependencies and security

Fetch robots and the sitemap, then check every submitted URL returns 200 without redirect, has exactly one matching canonical and uses the intended production hostname. Validate JSON-LD syntax, identifiers, entity relationships and relevant required fields. Keep established metadata and redirects. Use Google's Rich Results Test and Search Console for eligibility/indexing; JSON parsing alone is insufficient.

Keep preview noindex and protection enabled. Lighthouse SEO/Agentic aggregates may fail because protected robots requests encounter a login page. Inspect individual audit IDs, response headers and final URLs; verify the page tree separately. Never remove preview safeguards to improve scores.

Review critical request chains, CSS, fonts, third-party connections and runtime polyfills. Do not remove browser compatibility shims or async-load critical CSS without proving supported-browser behavior and absence of styling flashes.

Before CSP, COOP or Trusted Types changes, inventory inline Next hydration/JSON-LD, dynamic scripts, consent transitions, Turnstile, video/media and popup/opener flows. Trial report-only policies and inspect violations. Assess nonce effects on static caching. Preserve existing headers until compatibility is demonstrated.

## 7. Enquiries, analytics and privacy

Default automated form tests must intercept/mock delivery. Exercise invalid input, empty fields, limits, honeypot, provider failure, retry, duplicate protection and success. No lead event should follow a failed notification or spam acknowledgement. Validate escaping, attribution allowlists and absence of personal message contents in analytics.

A real test requires explicit authorisation, a controlled recipient, a unique QA reference and a log of the expected messages/events. Submit through the actual browser form. Verify success in the client, genuine provider acceptance and mailbox receipt of both owner notification and acknowledgement. Preserve security challenges; request a human completion when a challenge or network blocks automation. Do not disable Turnstile or treat a mock response as delivery evidence.

For analytics, test consent default, acceptance, withdrawal and preview exclusion. Verify telephone/email controls emit the intended events without starting a call or sending a separate email. Verify successful-enquiry events only after real delivery. Record the measurement ID, event name, timestamp and collection response. HTTP 204 demonstrates collection endpoint acceptance, not GA4 report visibility or key-event configuration. Confirm receipt independently in the correct GA4 property/Realtime/DebugView, respecting processing delay, filters and consent. Never fabricate a successful lead just to populate a dashboard.

Record production-only environment differences: previews may intentionally lack GA/Turnstile configuration. Do not enable live tracking on previews as a shortcut. Use a separate controlled real-site test, without deploying changes, for production integrations.

## 8. Visual and functional regression

Compare production and preview at 390px, 768px and 1440px, phone landscape and relevant DPRs. Freeze animations consistently, wait for fonts/images and use the same consent state. Record geometric differences and screenshots. Mask only dynamic media/frames for layout comparisons, disclose the masks, and review media quality separately. Zero difference in a masked screenshot is not proof that every asset is identical.

Exercise menus, all key links, CTAs, carousels, gallery previews, zoom, forms, playback, full-screen behavior and external destinations. Investigate every unexpected geometry/pixel difference; expected production-only Turnstile height is an environment difference, not permission to ignore unrelated shifts.

## 9. Release evidence and rollback

The release report must identify the exact tested implementation SHA, preview/deployment and production baseline; list changes, numeric before/after results, tests, evidence paths, environment restrictions, unresolved issues and regression risk. Clearly mark pass, fail, blocked and not-tested. Preserve authentication/session secrets outside Git and redact them from traces, screenshots and shared artifacts.

Check latest-head GitHub statuses and Actions, mergeability and Vercel READY/build logs. A skipped production-only workflow on a preview is expected and must not be described as a failed check or a passed execution. Do not trigger production indexing jobs for a preview. A later documentation-only commit may reuse runtime evidence, but still verify its deployment status and state that the SHA differs.

Release gate: no unexplained critical regression, all relevant mandatory tests completed or explicitly accepted as a release risk, client visual/media review, verified enquiry delivery and tracking evidence, successful platform checks, approved rollback plan and explicit client release approval. If an essential check remains blocked, recommend holding release and name the exact completion step. Approval is not implied by positive feedback.

Rollback plan: record the prior immutable production deployment before release. If the approved release causes material enquiry, navigation, rendering or tracking failures, use Vercel's Instant Rollback to that recorded deployment, then verify the affected paths and delivery. Follow with a reviewed Git revert of the release commit so the next deployment cannot silently restore the regression. Do not force-push or rewrite main. Decide whether a merge commit or squash commit must be reverted from the actual release history. Rollback is an instruction for an authorised incident response, not an action to perform during audit.

## 10. Reusable Bear Media checks

Install optional browser/audit tools outside the application lockfile:

```sh
npm install --prefix /tmp/bear-audit-tools playwright@1.65.2 @axe-core/playwright@4.14.1 lighthouse@13.7.0
```

Use the project's declared package manager for build and type/lint checks. For this repository:

```sh
npx --yes pnpm@10.34.9 install --frozen-lockfile
npx --yes pnpm@10.34.9 build
npx tsc --noEmit
node scripts/test-site-analytics.cjs
node scripts/test-conversion-clicks.cjs
node scripts/check-campaign-enquiries.cjs
node scripts/test-openai-measurement.mjs
```

Run browser QA and responsive-video assertions against a local production build or an authorised preview. These scripts do not send real enquiries:

```sh
NODE_PATH=/tmp/bear-audit-tools/node_modules QA_BASE_URL=http://localhost:3000 node scripts/qa-browser.cjs
NODE_PATH=/tmp/bear-audit-tools/node_modules QA_BASE_URL=http://localhost:3000 node scripts/qa-video-mappings.cjs
```

`CHROME_PATH` overrides `/usr/bin/chromium`; `QA_OUTPUT` chooses evidence paths. For protected previews, `QA_HEADERS_FILE` points to an untracked temporary share-session header JSON. Wait for share-link propagation, confirm the returned cookie is a session cookie rather than only an SSO nonce, and confirm the page title/origin before testing. Do not commit cookies.

Run the performance matrix only after other browser/build jobs finish:

```sh
QA_TOOLS_DIR=/tmp/bear-audit-tools QA_BEFORE_URL=https://bear-media.com QA_AFTER_URL=https://YOUR-PREVIEW.vercel.app QA_OUTPUT_DIR=/tmp/bear-lighthouse node scripts/qa-performance.cjs
```

Keep raw traces private until redacted. Browser/route assertions here are Bear Media-specific examples; adapt named controls, form fields and expected assets for each client, retaining the same evidence requirements. Incorporate the checklist into the existing monitoring process. Repeat key-page production measurements and enquiry/analytics monitoring after an approved release, and review sitemap, external dependencies, field performance and accessibility periodically.

## 11. Applying this standard to the next client projects

Use this standard as the release process for **Connor Malcolm**, **Scottish Footage**, and the **proposed pharmacy websites**. Their individual briefs still define the scope, design, copy, integrations and acceptance criteria; this audit does not authorise changes to those projects.

| Project | Apply the standard to |
| --- | --- |
| Connor Malcolm | Establish its own production/new-build baseline, approved brand/layout/content, media inventory, enquiry routing and analytics property. Reuse the measurement, accessibility, forms, visual comparison and approval gates with that site's actual routes and controls. |
| Scottish Footage | Prioritise the existing footage inventory, source quality, portrait/landscape mappings, posters, playback and mobile downloads. Verify any approved licensing/download/enquiry workflows that are in its brief; do not add new workflows merely because this standard mentions them. |
| Proposed pharmacy websites | Establish a separate approved service-page/navigation/contact baseline for each site. Verify opening-hours/contact links and any booking or external-service links included in the brief. Apply the same accessibility, enquiry delivery, consent, analytics and release/rollback evidence requirements; do not expand the brief into additional clinical or transactional functionality. |

For each project, retain a project-specific release report and evidence register. Identify manual checks by environment: an owner test of production does not establish that a new preview change was manually approved. Repeat necessary tests on the actual release candidate and record whether they are automated, owner-confirmed, blocked or not tested.

## 12. Post-deployment verification record

Production deployment requires a separate explicit approval. Preparation, positive feedback and successful preview checks do not constitute that approval.

After the approved deployment is READY and the production domain serves the release SHA:

1. Confirm the live deployment/SHA, then run fresh mobile and desktop PageSpeed/Lighthouse tests sequentially on the homepage and key service pages. Preserve all runs, settings and raw reports; identify Google PageSpeed service results separately from local Lighthouse runs.
2. Repeat live navigation, responsive rendering, gallery, selected video source/playback and contact-form checks. Confirm desktop montage exclusions on fresh phone sessions.
3. Verify consented phone/email and successful-enquiry event receipt in the intended analytics property. Use a labelled authorised enquiry for any real delivery test; avoid repeated unlabelled test messages.
4. Compare with the recorded preview and pre-release production baseline. Classify an actual functional/SEO/accessibility regression separately from noisy timing variation or optional optimisation.
5. Append the deployment date, production SHA, exact measurements, provider/mailbox/analytics evidence, owner acceptance and any rollback decision to the project's final report. Until deployment occurs, mark this section **pending deployment**, never complete it with preview results.

For Bear Media PR #40, approval was subsequently given and the release deployed on 9 December 2026. The actual post-deployment record is linked in section 14; earlier production manual checks and preview results remain separately labelled pre-release evidence.

## 13. Bear Media PR #40 pre-release verification outcome

Completed 9 December 2026. All four required production events were independently observed in the Bear media Google Analytics property through owner-supplied mobile Realtime screenshots: phone_click, email_click, contact_form_submit and generate_lead. This followed HTTP 204 collection evidence, genuine mailbox receipt and verified phone/email destination prompts. The property screenshots closed the evidence gap; a collection response alone had not been treated as sufficient.

The owner confirmed satisfactory photography, video playback and email delivery on production. The PR preview was checked separately through the recorded browser, responsive-video, gallery, accessibility, form and photography tests. The final TBT medians were 55→54ms; the Speed Index variation remains a monitoring note. No assets were created/deleted/recompressed, and no redesign or tracking/consent change was made. See the project release report for the exact sample results, constraints and rollback plan.

Pre-release recommendation: safe to merge/release with explicit owner approval. Production deployment and post-deployment PageSpeed/functionality results remain pending; do not describe these pre-release findings as live release results. Apply the same environment/evidence distinction to Connor Malcolm, Scottish Footage and the proposed pharmacy projects.

## 14. Bear Media PR #40 approved release and live results

The owner explicitly approved merging and production deployment. PR #40 merged as `a66b0dd72912ad25388b67852214929657c49abe` at 02:12:41 UTC on 9 December 2026. Vercel production deployment `dpl_4XGUgnMFJymD8ddwXYr2dVR9okRd` became READY at 02:13:13 UTC with production environment variables. GitHub Vercel status and the production IndexNow workflow passed. A preview-built artifact was not promoted.

Twelve fresh Lighthouse reports targeted the actual live domain: three homepage samples per device plus mobile/desktop samples for Property, Website Design and Video Production. Homepage medians: mobile performance 98, FCP 1.44s, LCP 2.18s, TBT 58.5ms, Speed Index 2.16s, CLS 0; desktop performance 100, FCP 0.51s, LCP 0.56s, TBT 0ms, Speed Index 0.73s, CLS 0. All twelve reports scored accessibility and SEO 100; the live desktop Agentic accessibility tree passes. Mobile homepage Best Practices remains 96 because of environment-blocked YouTube thumbnail requests; the local poster fallback was verified.

Live browser checks passed 18 stable accessibility/layout scans, navigation/gallery/focus and thumbnail-fallback assertions, all eight-route portrait/landscape/desktop video mapping checks, reduced-motion video exclusion, native MP4/Mux decoded playback and all 48 sitemap/canonical/JSON-LD checks. Fresh production phone/email collection requests returned 204 to the intended measurement ID.

Limitations are part of the final record: Google's hosted PageSpeed API returned 429 daily quota errors for both strategies, so no hosted PageSpeed score was invented; local Lighthouse results are labelled separately. This environment cannot complete the real Turnstile challenge, so the automated new live enquiry was blocked and a labelled owner submission was requested. Earlier genuine email/GA4 property receipts are not presented as a new post-release enquiry. Do not disable security or fabricate a success to close a reporting gap.

The complete [post-deployment report](audits/2026-12-09/POST-DEPLOYMENT.md), exact per-run metrics, integration evidence, optional findings and previous-deployment rollback reference form the project evidence record. This documentation-only update is kept separate from runtime changes. Reuse the process and evidence standards, not these site's scores or assumptions, for Connor Malcolm, Scottish Footage and the proposed pharmacy websites.
