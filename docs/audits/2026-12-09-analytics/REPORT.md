# Bear Media analytics and conversion tracking audit

9 December 2026 · Production baseline: `a66b0dd72912ad25388b67852214929657c49abe` · GA4 `G-RG6BZ50XZY`.

## Outcome and scope

The existing enquiry tracking is working. Owner-supplied GA4 Realtime screenshots at 02:02 and 02:08 UTC independently show `contact_form_submit`, `generate_lead`, `phone_click` and `email_click` in the Bear media property. A real production enquiry reached the inbox, as confirmed by the owner and the earlier mailbox verification. This establishes form and core event receipt; it does not establish the number of qualified customers, their revenue or the attribution accuracy of historical reports.

This branch adds missing engagement/context measurement and hardens initial URLs and custom event payloads without adding a provider, dependency, subscription or redesign. A confirmed GA4 automatic-history URL privacy issue still requires an account setting change before the full privacy objective can be signed off. The branch keeps automatic page views as its default and does not add manual page views on top. Production remains unchanged by this audit. PR #40 is already merged; this is a separate analytics change. The earlier post-release-specific manual enquiry remains unconfirmed; this audit has not sent another real enquiry or claimed new mailbox delivery.

Evidence levels throughout this report:

1. **Property receipt:** an event is visible inside the destination account.
2. **Transport accepted:** Google's real collection endpoint returned HTTP 204. This proves transport, not reporting, filtering, key-event configuration or account processing.
3. **Local verified:** source execution, consent, payload and form logic tested with intercepted requests. This is not external receipt or email delivery.
4. **Access required:** private settings/reports cannot be established from public HTML, DNS or script presence.

## Existing providers

| Provider | Existing implementation and evidence | Audit result |
| --- | --- | --- |
| GA4 | One Google tag; production-only public ID; loaded after site-analytics opt-in. Live production page views, telephone, email and CTA events returned 204 during this audit. Four core events have prior owner-confirmed property receipt. | Keep. Do not add GTM or another GA wrapper. Private traffic reports/settings still require access. |
| Search Console | Public DNS contains Google site-verification. `robots.txt` and the 48-URL sitemap return 200 and advertise the canonical sitemap. No HTML token or public environment token is configured, which is consistent with DNS verification. | Verification evidence exists; property ownership status, indexing, clicks, impressions, CTR, queries and positions require private account access. Ahrefs' connected GSC route was unavailable because its account plan is insufficient; no upgrade was purchased. |
| Vercel Web Analytics | Package is installed but there is no mounted Analytics component or production collector. Privacy policy explicitly says it is not running. | Deliberately inactive. Leave inactive; duplicating GA4 is unnecessary. The dedicated Vercel Analytics API confirms historical data: 29 page views / 17 reported visitors in the 9 November–9 December query, all page views dated 9–11 November; daily rows from 12 November onward are zero. Custom-event count is zero. This is stale/incomplete telemetry, not current website traffic. No collector was re-enabled. |
| Microsoft Clarity | Existing consent-controlled bootstrap plus its runtime script; these are two parts of one provider, not duplicate installations. Enquiry form has explicit `data-clarity-mask`. | Keep existing provider. Enquiry forms receive explicit masking. Session receipt, project masking, URL/query treatment, retention and provider terms require account review. |
| OpenAI Pixel | Existing separate advertising opt-in; production-only SDK. `lead_created` limited to server-accepted training enquiries, with event-ID deduplication. | Existing tests pass; no change or new advertising campaign. Advertising-platform receipt was not verified in this audit. |
| Mux / YouTube | Existing user-activated embedded players; background MP4s are separate presentation assets. | No additional player SDK. Measure explicit load requests, not unobservable playback/completion inside cross-origin players. |

## Findings, prioritised

### P1 — Previous-page URLs could expose arbitrary query text to GA4

The live baseline loaded `/services?audit_private=private-test-marker`. Its initial page view correctly omitted the query, but the following `/contact` page view sent the entire previous URL in `dr`. An arbitrary query could contain personal information even though ordinary form values were not being sent by application events.

**Implemented:** published-route allowlist; canonical initial page location; initial internal referrers limited to approved paths and external referrers limited to their origin. Custom event fields remain sanitised. Manual page views are implemented behind `NEXT_PUBLIC_GA_MANUAL_PAGEVIEWS=true`, **off by default**.

**Confirmed account blocker:** the real tag has enhanced history page views enabled. A separate genuine Next.js navigation/back test found that `send_page_view:false` does not disable these history events: an intermediate manual implementation produced five page views for three visits, and the automatic events retained the synthetic private query. That overlapping implementation is not the branch default. Do not infer SPA safety from the earlier full-document navigation tests.

The final default retains automatic page views and emits no extra manual views. This prevents introducing duplicates, but **automatic SPA/history URL/query handling remains unresolved in the account**. Complete the privacy change by coordinating the web stream’s history-based page-view measurement with the manual flag on the reviewed deployment, then retest initial load, Next.js links, back/forward and in-page consent. Do not switch the account setting off in isolation while the live site still relies on automatic history views. Prefer validating the paired configuration on an existing test stream first, with owner access. This must be coordinated with the owner; no GA4 setting or production environment variable has been changed. Retained evidence: `navigation-manual-conflict.json` and the final navigation record.

The contact form now declares a fixed POST action `/api/contact` and a stable form ID. Its JavaScript submission flow is unchanged. This avoids default GET submission of form values and prevents enhanced form measurement deriving its destination from a query-bearing contact URL. The final built-site Google test verifies the form destination as `https://bear-media.com/api/contact`, even when the contact page has a synthetic private query.

**Boundary:** this is not proof that every third-party provider redacts every conceivable URL. Clarity and OpenAI SDK URL handling, GA4 enhanced-measurement settings and account redaction controls require separate account/provider review. Do not describe a code-level payload audit as a complete UK GDPR assessment.

### P1 — Enquiry origin and service context were incomplete

`generate_lead` already included selected service and limited campaign information, but most forms did not retain the page that prompted contact. General CTA/phone/email events lacked a consistent service category. Existing campaign persistence depended on advertising consent, which prevented analytics-only visitors' approved campaign labels being carried through the funnel.

**Implemented:** `originating_page`, safe page context and `service_category`; selected service takes priority for successful enquiries. A contact CTA saves its originating page and service in consent-controlled tab storage; service-page visits provide a fallback. An embedded form uses its own page. No arbitrary URL, name, email, business, message, user ID or free-text label is copied into custom events. Mixed/unknown service context is `unspecified`, rather than a guessed classification.

Analytics campaign storage is separate from advertising storage. It uses the existing approved social campaign vocabulary plus the existing training test campaign. It works with analytics accepted and advertising declined. Withdrawal clears analytics attribution. The advertising campaign/email flow remains separately consent-controlled.

### P2 — Service, portfolio and showreel interest lacked dedicated coverage

**Implemented:** service-page visits, portfolio route views, deliberate gallery interactions and video interactions using existing event delegation/React handlers. These are engagement signals, not genuine enquiries or new key events. No scroll-depth stream or background-loop playback is counted as a lead. The current implementation measures explicit gallery controls and previews; it does not record every swipe or infer attention from an autoplaying hero.

### P2 — Aggregate key-event totals can overstate genuine enquiries

Owner screenshots show phone, email, CTA and `generate_lead` among key events. A telephone click does not establish a connected call, and a mailto click does not establish a sent email. `contact_form_submit` and `generate_lead` describe the same accepted form action and must not be added together as separate leads.

**Recommendation, account access required:** use `generate_lead` as the principal website enquiry metric. Keep contact intent and engagement separate in reporting. Review existing advertising links/bidding before changing current key-event designations; no account configuration has been changed here.

### P2 — Existing training-page accessibility follow-up (outside this analytics change)

The extra training-page scan reports `label-content-name-mismatch` on the existing portrait flip-card button (`Show training benefits`): its accessible name does not include its visible wording. `app/training/portrait-card.tsx` is unchanged from production. This is a speech-control/accessibility follow-up, not an analytics regression or a redesign request. It is not included in the clean 18-scan result for the six previously tested routes. Do not describe the entire website as having zero accessibility findings.

### P2 — Business effectiveness cannot be quantified from screenshots alone

No authorised GA4 acquisition/landing-page export or Search Console performance report is available in this session. Therefore this audit does not invent traffic, channel conversion rates, rankings, qualified-lead counts or revenue figures. The event structure enables those reports; the account review below is necessary to establish the business results.

## Event coverage and receipt

| Requirement | Existing baseline | Proposed branch / evidence |
| --- | --- | --- |
| Successful enquiry | `generate_lead` and legacy `contact_form_submit` only after API success plus a server-generated notification-acceptance ID; honeypot/spam acknowledgements do not qualify. | Retained, with originating page/service. Prior **property receipt + genuine email delivery** confirmed. New context verified with intercepted local form/GA requests; no fabricated lead sent to Google. The dedicated training form retains its existing `generate_lead`/`training_enquiry_submitted`; its fixed `form_name=training` is preserved. The unconfigured-delivery mailto fallback records email intent, never a successful lead. |
| Telephone click | Delegated `phone_click`; correct native call destination confirmed by owner. | Retained, contextualised; fresh production and isolated-build **Google 204**; prior **property receipt**. Only the known public business phone is eligible. |
| Email click | Delegated `email_click`; correct native composer confirmed by owner. | Retained, contextualised; fresh production and isolated-build **Google 204**; prior **property receipt**. Only the known public business address is eligible; no subject/body is sent. |
| Let's Talk / contact CTA | Existing `cta_click` for relative contact links, plus separate training events. | Expanded to absolute internal contact links and local enquiry anchors; `cta_label=lets_talk` is a fixed label, not raw text. Fresh production and isolated-build `cta_click` **Google 204** at both widths; the fixed Let’s Talk label and anchor routing are locally tested. |
| Service enquiry | Selected service on `generate_lead`; training-specific legacy events retained. | Approved selected service plus originating service/page. **Local payload verification**, with existing core lead **property receipt**. |
| Showreel/video interest | No dedicated application event; automatic/embedded events are not reliable coverage for every player. | `showreel_interaction`: `load` for Mux/YouTube requests; native controlled-video `play`, `pause`, `complete`; ignores background autoplay. Mux load **Google 204** at both viewports; other handlers tested locally. Load is not a claim that playback succeeded or completed. |
| Portfolio engagement | Page views and some `demo_visit` tracking, but no consistent gallery engagement event. | `portfolio_view` on project routes; `portfolio_engagement` for preview, gallery controls and case-study visits; legacy `demo_visit` retained. **Google 204** for portfolio views and gallery preview engagement at both widths. Other interactions locally verified. |
| Service-page visits | General GA4 page views. | `service_page_view`, including service index, category and approved attribution. **Google 204** for website-design visits at both widths. One route page view per visit remains separate; do not add this event to page-view totals. |

New engagement event **property visibility** and custom-dimension availability remain **access required**. The real-tag transport tests used an isolated local production build served only inside the QA browser, with debug/internal QA labels. Full-document navigation did not reveal the separate history problem; the dedicated SPA/back test did, and the final default avoids manual overlap. It did not change or deploy production. Its transport evidence must not be described as preview/production user activity or account-confirmed processing.

## Privacy and consent checks

- Before consent: no GA4, Clarity or OpenAI analytics SDK loaded in the live production check.
- Site analytics and advertising have separate unticked choices. Decline-all and save-selected controls exist. Users can enquire with both off and reopen Measurement settings.
- Live withdrawal set `ga-disable-G-RG6BZ50XZY=true` and removed visible GA/Clarity cookies. Branch withdrawal additionally cleared analytics campaign/origin storage at both tested widths. Provider-side deletion of already collected data is not implied.
- No cookieless pre-consent Google pings or new consent platform added. Google advertising storage/signals/personalisation remain denied in the existing configuration.
- The contact form retains explicit recording masking; the dedicated training form now also has explicit `data-clarity-mask` and a stable form ID. Custom event fields are restricted to fixed labels, known services, approved campaign values and published routes. Synthetic private name/email/message/query markers were absent from captured application-event URLs and payloads.
- Observed Chrome cookies: GA cookies capped at about 400 days, `_clck` about 365 days, `_clsk` about one day. Browser limits and renewal affect expiry. Privacy wording now explains cookie periods and analytics attribution storage; preference storage remains until changed/cleared.
- UK technical approach remains prior opt-in for optional analytics, recordings and advertising, with withdrawal and data minimisation. Do not assume a statistical-measurement exception covers session recording or advertising. Owner review still needs actual GA4/Clarity retention, processors/transfers, withdrawal behaviour in destination accounts and the separate OpenAI pixel.
- Consent means these reports cover consenting, unblocked visitors. Missing data is not zero demand. Search Console can complement acquisition analysis without adding a client-side tracking script.

## Account access and report setup still needed

No passwords, paid connectors or subscriptions are required for these checks. Use the owner's existing accounts or read-only reports for analysis; settings edits need the appropriate account role.

1. **GA4:** verify web stream ID, property timezone, internal/developer traffic filters, enhanced measurement/history and URL/email redaction, data retention, Google Signals/ads links, referral exclusions, cross-domain settings and linked Search Console. Check current key-event designations before changing any.
2. **GA4 reporting:** register event-scoped `originating_page`, `service_category`, `cta_label`, `interaction` and `video_provider` where useful. Do not register personal or high-cardinality IDs. Standard page path comes from the canonical page URL. Custom dimensions are generally prospective; adding them will not repair old data.
3. **Receipt:** inspect the new events in DebugView/Realtime using the labelled QA run, then check processed reports after the normal delay. If internal/developer filters exclude QA, use a test property or documented temporary testing arrangement; do not infer failure solely from filtered Realtime.
4. **Search Console:** open the DNS-verified property; check sitemap acceptance, indexing/manual actions and 28/90-day comparisons by query, page and mobile/desktop device. DNS presence is not proof these private checks pass.
5. **Clarity/OpenAI:** review project ownership, masking, query-string handling, retention and real receipt. No request to introduce more advertising or recording was inferred from this audit.
6. **Vercel:** confirm Web Analytics stays inactive in the existing project dashboard if desired. Hosting request logs are not unique customer visits and should not be substituted for a marketing analytics report.

## Reusable business report

Monthly, compare the last 28 days with the preceding 28 days, annotating launches and campaigns. Use GA4 sessions by session source/medium and landing page, engaged sessions, `generate_lead`, and sessions with a genuine form enquiry divided by eligible measured sessions. Show telephone/email/CTA intent separately. Break down leads by service and originating page. Use Search Console clicks, impressions, CTR and position to explain organic attraction; inspect mobile separately. Use video/portfolio engagement as supporting evidence, not a lead KPI.

Reconcile genuine form notifications with the inbox, removing authorised QA and spam. Separately mark which enquiries became qualified conversations, quotes and won work using existing business records; do not upload contact details to GA4. Do not divide consent-limited GA4 leads by unrelated all-visitor counts without clearly stating the denominator.

## Validation and release conditions

- Production build, TypeScript, targeted ESLint, URL/consent/campaign/preview tests and existing nine backend enquiry checks pass. One pre-existing remote-thumbnail `<img>` lint warning remains; no lint errors.
- Browser QA: 390/768/1440px; homepage, services, property, website design, video production and contact. All 18 scans had no tested axe violations or horizontal overflow. Navigation, gallery dialog/zoom/focus, thumbnail fallback and intercepted form failure/retry/success passed.
- The dedicated training preview form was also checked at 390/1440px: explicit mask, fixed POST destination, mocked failure/retry/success with analytics declined, and no analytics scripts. Its separate pre-existing portrait-card label mismatch is recorded above and in `training-preview.json`.
- Real Google tag: full-document visits at 390/1440px, approved campaign attribution and engagement transport as recorded in `built-site.json`; no page errors in the successful run. Initial/referrer sanitisation and a fixed form destination pass. The separate SPA/back test exposes account-level automatic query handling; this remains open and must not be labelled a passing privacy check.
- Preview deployment and final checks: recorded in `RELEASE-CHECKS.md` when complete. Previews intentionally exclude production analytics; absence of a live GA event there is not a bug or proof of failed production tracking.
- **Release hold:** coordinate the GA4 history setting/manual-mode transition and verify private account privacy/receipt checks. The default code does not introduce manual duplicates, but the full URL privacy objective is not yet met.
- No production merge/deploy is authorised by this audit request. Review code, account privacy settings and outstanding receipt checks before release. Do not claim all analytics/business reporting is verified while account checks remain open.

Rollback: revert the analytics PR's eventual merge commit and redeploy through the normal Vercel production build, or restore the prior known-good deployment `dpl_4XGUgnMFJymD8ddwXYr2dVR9okRd` / SHA `a66b0dd72912ad25388b67852214929657c49abe`. Account changes, if later authorised, require their own before/after record and rollback; a Git revert does not undo GA4 configuration. Never remove or replace production media as part of this rollback.
