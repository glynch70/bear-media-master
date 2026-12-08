# Monitoring checklist

Retain the existing monitoring system. Add these checks to its release gate and scheduled checks; no new production automation was enabled by this audit.

## Every change / preview

1. Record baseline SHA, preview SHA, date, Lighthouse version, Chrome version, viewport, throttling and consent state. Use a production build, not next dev. Pin pnpm to packageManager (10.34.9); newer pnpm 11 ignores package.json overrides and cannot reproduce this frozen lockfile.
2. Run `npx --yes pnpm@10.34.9 install --frozen-lockfile`, `npx --yes pnpm@10.34.9 build`, `npx tsc --noEmit`, and targeted ESLint. This audit had no lint errors; the existing raw YouTube thumbnail img warning remains.
3. Run `node scripts/test-site-analytics.cjs`, `node scripts/test-conversion-clicks.cjs`, `node scripts/check-campaign-enquiries.cjs`, `node scripts/test-openai-measurement.mjs`. These mock providers and do not send real leads.
4. Run Lighthouse sequentially, three times on each target; use medians, retain JSON/HTML and verify finalDisplayedUrl. Never accept an auth wall as a valid sample. Audit `/`, `/property`, `/website-design-west-lothian` and `/video-production-west-lothian` on mobile and desktop. Use identical settings for before/after.

Example (install Lighthouse in a separate tools directory to avoid changing the site lockfile):

```sh
npm install --prefix /tmp/bear-audit-tools lighthouse@13.7.0
/tmp/bear-audit-tools/node_modules/.bin/lighthouse https://bear-media.com \
  --chrome-flags='--headless --no-sandbox --disable-dev-shm-usage' \
  --output=json --output=html --output-path=./mobile
```

Add `--preset=desktop` for desktop. For protected previews use an authorised temporary share session; keep cookies out of Git and reports. Check final URL and page title before interpreting scores. Preserve noindex and access protection. If robots is blocked by preview auth, verify the unchanged robots content locally and production indexing separately. Do not disable production safeguards to improve a preview score.

5. Require accessibility 100 on the changed homepage, no invalid role or heading-order failures, no new console errors, no layout shift. Inspect each failed audit rather than relying on category totals. Warn on >10% repeated LCP/Speed Index increase or >100ms TBT increase; reproduce without competing jobs before accepting a regression. Target mobile LCP ≤2.5s, CLS ≤0.1, TBT ≤200ms, desktop performance ≥95. Field CWV needs separate real-user data.
6. Check image-delivery items and actual network bytes, not just a synthetic score. Ensure responsive srcset is selected, desktop source elements do not bypass Next, below-fold images are lazy, hero is not lazy and only the true LCP image receives high priority. Check WebP Content-Type using an image Accept header. Keep originals and inspect social text, faces, architecture and fine detail at DPR1/DPR2/3. Retain quality 90 for zoom previews; consider AVIF only after side-by-side quality, cache and cold-transform latency checks.
7. Test at 390px, 768px and 1440px, plus a real iOS/Android device: menu open/close and route links, tel/mail hrefs, rail swipe/arrows, keyboard navigation, dialog zoom/Escape/focus return, galleries and full-photo links, video launch and actual playback. Check reduced motion, no horizontal document overflow and no hidden duplicate landmarks exposed. The 768px breakpoint deserves explicit monitoring because desktop and mobile home implementations coexist.
8. Exercise empty/invalid form, provider failure, retry and success with intercepted/mock delivery on a local production build. Require no duplicate request and no lead event on failure. Separately approve and label any real delivery test; confirm Turnstile, owner notification, acknowledgement, provider receipt and consented GA DebugView/key events. Never send personal form contents in analytics.

## Weekly and after an approved release

Fetch robots.txt and sitemap.xml; ensure every sitemap URL is canonical, indexable and returns 200. Parse every JSON-LD block, check absolute IDs/URLs, service relationships, article dates and project VideoObject fields. Use Google Rich Results Test on representative supported types and Search Console for coverage; valid JSON alone is insufficient. Check www/legacy redirects and canonical production hostname. Never index preview URLs.

Repeat the four-page Lighthouse matrix on the production deployment after approval, then compare medians with this audit and monitor field CWV where available. Check external thumbnail/video availability from an unrestricted network. Log alerts with URL, device, audit ID, release SHA and raw artifact; distinguish infrastructure failures from application regressions.

## Before any security-header change

Inventory inline Next/JSON-LD, Turnstile, consented/declined/revoked GA/Clarity/OpenAI, images, video and external-window flows. Trial scoped CSP/Trusted Types report-only, collect violations and test legitimate paths before enforcement. Assess static caching and nonce implications. Verify COOP popup/opener behavior. Keep existing security headers until compatibility is demonstrated. Re-run forms, playback and analytics in every consent state after any header change.
