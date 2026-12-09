# Bear Media Website Development Standard — analytics addendum

9 December 2026 · Applies to Bear Media, Connor Malcolm, Scottish Footage and future approved client projects, including the proposed pharmacies. Read with [the website development standard](BEAR_MEDIA_WEBSITE_DEVELOPMENT_STANDARD.md).

## Audit before adding

Inventory providers from source, environment-variable names, live scripts, cookies and network calls. Distinguish a provider bootstrap/runtime pair from duplicate installations. Check client and server events, existing campaign links, consent categories and external-account access. Keep a working provider; do not add GTM, another analytics package or a paid reporting connector merely to centralise code already present.

Record production SHA/deployment, test environment, time, consent, viewport and actual measurement ID. Use an isolated branch/preview. Production and preview environment variables can differ. An explicit production-host guard must not be removed to make preview analytics appear to work.

## Define genuine business outcomes

Use Google's `generate_lead` for a successful enquiry only after backend validation and acceptance of the owner notification. Button presses, form starts, validation errors, honeypots, spam acknowledgements and provider failures do not qualify. Keep an existing legacy submission event if reports depend on it, but never sum both as two leads. Protect against repeat submission; prove failure/retry/success behaviour.

Phone, email and Let's Talk clicks measure intent. Portfolio interaction, service visits and requested video loads measure engagement. Do not label these as completed enquiries, connected calls, sent emails, video completion or business revenue. Cross-origin iframe load is not observed playback; do not add SDKs or pretend to know private player state.

Use the chosen service plus the originating page to understand enquiries. Use fixed labels and approved published paths. Do not send names, email addresses, phone numbers supplied by users, free-text messages, health information, contact IDs, raw query strings, fragments or arbitrary link text to analytics. A public business contact destination may be a fixed constant. Do not add visitor fingerprinting.

## Consent and privacy

Retain explicit prior opt-in for optional analytics, session recordings and advertising unless a separately reviewed lawful design says otherwise. Do not assume an analytics exception covers recordings or ad measurement. Keep choices separate where purposes differ, allow rejection without loss of enquiries, provide later withdrawal, and clear related optional attribution storage on withdrawal. Test scripts, cookies and network traffic; checking a banner alone is insufficient.

Mask enquiry forms in any existing recording provider. Check URL/referrer/query treatment as well as DOM masking. Declare a fixed POST form action so default GET submission cannot put enquiry values in a URL. Review automatic enhanced measurement, third-party player telemetry, tag configuration, processor/transfer terms, cookie durations and account retention. A technical test does not establish unseen account settings or provider-side deletion.

For pharmacy sites, use a separate project-specific assessment before enabling any optional measurement. Keep patient/clinical services and any health enquiry or logged-in journey out of generic marketing events and session recordings; a service category or page URL can itself disclose health interests. Do not copy Bear Media's advertising pixel, Clarity project or service taxonomy into a pharmacy. Connor Malcolm and Scottish Footage also need their own service vocabulary, property IDs, consent information and processor review.

## Attribution without personal data

Preserve approved campaign source, medium, campaign and content labels through the consented enquiry journey. Separate analytics-only attribution from advertising consent. Reject unknown arbitrary values; maintain an explicit campaign register as new campaigns launch. Preserve an external referrer's origin for acquisition, and approved internal paths for navigation; strip arbitrary queries/fragments. Distinguish native session attribution from custom UTM event dimensions.

Measure each route visit once, including Next.js navigation, back/forward and consent granted in-page. Do not combine automatic and manual page views without proving no duplicates with the real tag. For Bear Media, `NEXT_PUBLIC_GA_MANUAL_PAGEVIEWS` stays off until the GA4 web stream’s history-based page-view setting is disabled and the paired configuration is tested. `send_page_view:false` alone does not stop enhanced history page views. Explicitly test real Next.js navigation and back/forward: full reload tests are insufficient. Test query-bearing URLs with synthetic private markers. Use one analytics script and no pre-consent pings in this site's consent design.

## Evidence and reusable checks

Record each event as property-confirmed, transport-accepted, locally verified or access-required. HTTP 204 proves collection transport, not property reporting or key-event configuration. Console calls and code presence prove neither. Use labelled QA/debug traffic; do not send fabricated leads to production analytics. Intercept synthetic form submissions and corresponding lead events locally.

Run from the repo root:

```sh
node scripts/check-analytics-pages.cjs
node scripts/test-site-analytics.cjs
node scripts/test-conversion-clicks.cjs
node --test scripts/check-campaign-enquiries.cjs
node --experimental-strip-types scripts/test-openai-measurement.mjs
npx --yes pnpm@10.34.9 exec tsc --noEmit
npx --yes pnpm@10.34.9 build
```

With optional QA tooling installed outside the site's lockfile, run `scripts/qa-browser.cjs` against the production build/preview at 390/768/1440px. It intercepts enquiry delivery. `scripts/qa-analytics.cjs` exercises the production-host guard against a local production build only; it intercepts all GA collection by default. Explicit `QA_GA_TRANSPORT=1` permits labelled real Google transport for engagement events while still intercepting every synthetic enquiry and lead event, and blocking Clarity/advertising collection. Its Google receipt evidence is transport evidence, never proof of property reporting. `scripts/qa-analytics-navigation.cjs` separately tests Next.js links and back navigation, and fails while the documented GA4 automatic-history query privacy gap remains. Do not mark that known failing privacy check as passed because the full-document tests pass. Exercise consent none/accept/reject/withdraw/reaccept, real SDK loading, SPA and full navigation, approved/unknown campaigns, external referrers, phone/email/CTA, each player type and gallery controls. Test blocked scripts and unavailable storage; measurement must not break navigation, playback or enquiries.

Register only useful low-cardinality custom dimensions in the existing GA4 account. Review internal/developer filters, history measurement and redaction before account edits. Keep an account change log; Git cannot roll back account settings. Confirm new events in Realtime/DebugView, then processed reports after their delay. Use Google Search Console's existing verified property; public DNS/robots/sitemap checks do not replace private indexing/performance review.

Review first-party JS payload size and existing build/browser checks. Compare performance with the same consent state and environment. Add no SDK, dependency, paid plan or high-frequency handler without a demonstrated need. Do not redesign or sacrifice media quality for analytics.

## Monthly reporting and release

Report acquisition by source/medium and landing page, organic search clicks/impressions/CTR, and genuine enquiries by service/origin. Separate intent and engagement from leads, and qualified/won work from raw form notifications. Exclude documented QA/spam and describe consent/ad-blocking gaps. Use consistent date ranges, timezone, filters and denominators; do not call absent data zero demand.

Release only with the owner's approval. Keep raw sanitised evidence, unresolved account/receipt questions, deployment SHA, preview URL and rollback instructions. After release, verify the real environment, consent, a controlled genuine enquiry and destination-account receipt. Keep personal enquiry/email evidence outside public code repositories. Do not mark a pending manual delivery check complete using a mocked test.

The first implementation and limitations are documented in [the Bear Media audit](audits/2026-12-09-analytics/REPORT.md).
