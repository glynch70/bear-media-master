# Before and after comparison

All values below come from saved Lighthouse reports. Production remains unchanged.

## Homepage: initial fresh baseline and preview

| Metric | Fresh production mobile | Preview mobile | Fresh production desktop | Preview desktop |
| --- | ---: | ---: | ---: | ---: |
| performance | 94 | 91 | 100 | 100 |
| accessibility | 98 | 100 | 100 | 100 |
| best-practices | 96 | 96 | 100 | 100 |
| seo | 100 | 61 | 100 | 61 |
| agentic-browsing | 100 | 50 | 50 | 50 |
| first-contentful-paint | 1.5 s | 1.5 s | 0.6 s | 0.5 s |
| largest-contentful-paint | 2.9 s | 2.2 s | 0.6 s | 0.6 s |
| total-blocking-time | 80 ms | 330 ms | 0 ms | 0 ms |
| cumulative-layout-shift | 0 | 0 | 0 | 0 |
| speed-index | 2.6 s | 2.5 s | 0.9 s | 0.9 s |
| image-delivery-insight | Est savings of 68 KiB | Est savings of 68 KiB | Est savings of 1,681 KiB | Est savings of 417 KiB |

Preview SEO/Agentic totals reflect noindex/protected robots. Accessibility tree itself passes on every preview page. Local production-build SEO and Agentic results are listed in results.json. Desktop image transfer fell from 1,975 to 708 KiB (~64%); estimated remaining savings fell by 75%.

## Mobile homepage: three alternating repeat runs

| Metric (median) | Production | Preview |
| --- | ---: | ---: |
| Performance | 97 | 98 |
| first-contentful-paint | 1.5 s | 1.45 s |
| largest-contentful-paint | 2.54 s | 1.91 s |
| total-blocking-time | 52 ms | 132.5 ms |
| cumulative-layout-shift | 0 | 0 |
| speed-index | 2.37 s | 2.07 s |

Mobile LCP and Speed Index improved in this sample; TBT increased from 52 to 132.5ms. Individual TBT/performance values vary, and some browser QA overlapped the batch. The first preview mobile run scored 91 with 330ms TBT; it is retained above, not discarded. The small fetch-priority change does not prove a causal timing improvement. Recheck on the approved production deployment before claiming a field performance gain.

## Service-page matrix

| Route / device | Performance before → after | Accessibility before → after | Tree before → after |
| --- | ---: | ---: | --- |
| /property / mobile | 100 → 99 | 100 → 100 | 1 → 1 |
| /property / desktop | 100 → 100 | 100 → 100 | 1 → 1 |
| /website-design-west-lothian / mobile | 98 → 99 | 100 → 100 | 0 → 1 |
| /website-design-west-lothian / desktop | 100 → 100 | 100 → 100 | 0 → 1 |
| /video-production-west-lothian / mobile | 100 → 97 | 100 → 100 | 1 → 1 |
| /video-production-west-lothian / desktop | 100 → 100 | 100 → 100 | 1 → 1 |

All service-page Best Practices scores remain 100. Preview SEO totals are 61 for the documented protection reasons. The property/video mobile score changes (100→99 and 100→97) need monitoring; those pages’ runtime code is unchanged. No desktop performance regression was observed. These are single service-page samples, not service-page medians.

## Verification and remaining accessibility findings

Build, TypeScript and targeted ESLint passed (one pre-existing YouTube img warning). Existing analytics/enquiry/measurement tests plus the delegated click test passed. Browser checks completed menu/rails/embed launch, website preview navigation/zoom/Escape/focus return, project carousel/full-photo links and mocked form failure→retry→success. Six routes at 390px and 1440px had no document horizontal overflow.

The broader axe 4.14.1 scan with best-practice rules found additional issues beyond Lighthouse’s scoring: mobile homepage logo strip lacks keyboard focus; desktop homepage social-content region has a duplicate landmark name; property video link’s accessible name omits visible wording; mobile services photo captions may have insufficient contrast. These occur in unchanged source and are unresolved follow-ups. Automated contrast over photographs needs manual confirmation. Do not interpret Lighthouse 100 as complete WCAG conformance. See functional.json for exact selectors.

No real Turnstile/email/analytics provider receipt was tested. Real-device touch/VoiceOver, third-party playback, full security-policy compatibility and rich-result eligibility remain review checks.
