# PR #40 final pre-production release readiness

9 December 2026 · Draft PR: https://github.com/glynch70/bear-media-master/pull/40

**Recommendation: the implementation is a release candidate with no confirmed critical code defect outstanding. Keep production unchanged while completing GA4 property-side receipt verification, then request the owner's explicit final deployment approval.** The remaining lab timing variation, optional image/legacy-JS opportunities and this environment's YouTube streaming restriction are monitoring/verification notes, not reasons to redesign or expand the PR. Merging main can automatically deploy, so merge remains part of the approval gate.

Production baseline remains `5511b1a91ac020a267dce204297783d52eadac5d`, deployment `dpl_7XR4tu2nPy5ndEtw9ASAMq4bGgZC`. Runtime implementation tested: `90e7613eafbfa031a0d6eabb0c17800216fe72c8`, preview deployment `dpl_4vPHeEZjyg5rk1JrgtvFFYEZhkhW`:

https://bearmediamaster-qjhdugu4e-garrylynch70-gmailcoms-projects.vercel.app

Later documentation and QA-script commits do not change runtime source. Check their latest Vercel/GitHub status before release. Production has not been changed or promoted.

## Changes verified

The initial responsive-image and homepage semantic fixes remain. This verification adds a local optimised poster after third-party thumbnail failure, keyboard focus for the mobile logo scroller, a unique nested social-gallery landmark name, and a YouTube button name that includes its visible wording.

Services now uses the existing `assets/hero/hero-mobile-new.mp4` (1080×1920, 10s, 25fps, ~6.57 Mbps) on phones, with `assets/hero/hero-mobile-poster.jpg`. Desktop retains `assets/hero/hero-desktop.mp4` (1600×900, 10s, 25fps). A shared query protects portrait and landscape phones. No video/photo originals were changed, created, deleted or recompressed. See VIDEO-ASSETS.md and video-inventory.json for all six existing videos and selection rationale.

## Verification results

| Check | Result and evidence |
| --- | --- |
| Build and code checks | Production build and TypeScript passed. Targeted ESLint has no errors; the existing raw YouTube img warning remains. No package/lockfile changes. |
| Enquiry/consent unit checks | Existing consent transitions, phone/email guards, nine enquiry delivery/validation cases and OpenAI measurement tests passed. |
| Browser suite | 18 accessibility/layout scans across six routes at 390/768/1440px: no violations under the stable reduced-motion profile and no document overflow. Menu, rails, gallery navigation/zoom/Escape/focus return, thumbnail fault injection and three mocked form failure→retry→success flows passed. |
| Video mappings | Eight routes × portrait phone, landscape phone and desktop profiles checked. Neither hero-desktop.mp4 nor legacy hero.mp4 was requested on phones. Services selected/decoded the expected 1080×1920 or 1600×900 source and playback advanced. Reduced-motion mobile Services downloaded no MP4. |
| Photography | Compared the five optimised desktop assets against production at DPR1/2/3, including actual browser source dimensions/formats and screenshots. WebP responsive sizes selected correctly; framing and fine detail remain appropriate at display size. All public originals are byte-for-byte unchanged in Git. Owner visual review remains appropriate for final creative approval. |
| Visual regression | 18 production/preview pairs across six routes at 390/768/1440px. Masked-media pixel differences were zero and landmark/heading geometry matched on all routes except Contact. Contact's 95px difference is the production-only Turnstile widget. Media was reviewed separately. This broad matrix preceded the final video mapping; focused final mapping/playback/screenshots verify the intentional Services footage change. No layout/CSS/copy changed. |
| Native film playback | Property MP4 decoded 1280×720, advanced ~2.4 seconds, paused and sought to 10 seconds on mobile/desktop. No media error. |
| Mux playback | Actual decoded playback advanced with readyState 4 on mobile and desktop, without an autoplay-policy override in the confirmation run. |
| YouTube playback | Player UI loads, but googlevideo.com stream requests fail with ERR_TUNNEL_CONNECTION_FAILED. No decoded playback; an iframe URL is not counted as a pass. Existing external watch links remain. Unrestricted-network/physical-device playback remains an explicit gate. |
| Thumbnail resilience | i.ytimg.com CONNECT requests return proxy 403. On browser error, the existing local hero poster is rendered through Next Image; named play control remains usable, no repeated fallback loop, and frame height is stable. No remote asset was replaced or generated. |
| Production email delivery | Owner's genuine production form test at 01:21:23 UTC was matched to the actual inbox notification and acknowledgement, with passing DKIM/SPF/DMARC. Owner also supplied a receipt screenshot. This validates production Turnstile/form/delivery through the owner's real browser. |
| Preview email delivery | One explicitly labelled controlled preview submission at 01:24:16 UTC returned HTTP 200, success and a genuine measurement event ID. Both notification and acknowledgement were independently found in the mailbox; notification contains the QA reference. Actual delivery, not merely provider acceptance. No unrelated emails sent. |
| Telephone/email analytics | Real production interactions emitted phone_click and email_click to G-RG6BZ50XZY; Google's collection endpoint returned HTTP 204. No phone call or separate email was initiated. This establishes transport acceptance, not property-side reporting. |
| Successful-enquiry analytics | Client/server gating and mocked flows pass. Preview deliberately has no GA configuration/live-host permission. The owner's real production submission delivered, but no accessible GA4 reporting source/session was available to inspect contact_form_submit/generate_lead receipt. **Pending property-side verification; not marked passed.** |
| Desktop Agentic tree | Original invalid article/group override is corrected. Inspect agent-accessibility-tree directly; preview-protected llms.txt/ARD discovery responses can lower the aggregate without a malformed page tree. Final results are recorded in PERFORMANCE.md. |
| SEO/security | No metadata, JSON-LD, redirects, sitemap, robots or security headers changed. Original 48-URL validation retained. Preview noindex/protection remains. No CSP/COOP/Trusted Types enforcement change or security bypass. |

## Four accessibility follow-ups

1. Logo strip: confirmed keyboard failure, fixed with a named focusable region. Browser ArrowRight test confirms it scrolls.
2. Desktop social region: nested carousel and parent section had the same accessible name. Gave the carousel the unique name “Social content gallery”.
3. Property YouTube control: visible “Allow YouTube & load video (may use cookies)” was omitted/differently worded in aria-label. Accessible name now starts with that exact visible wording.
4. Services captions: offscreen scroll-driven reveal opacity produced a spurious low-contrast result. At each caption's normal reading position, computed text is #62645b with figure opacity 1 and axe contrast passes; reduced motion also passes. No branding/styling change made. A raw offscreen animation sample can still report this warning, so record the reading position rather than claiming exhaustive WCAG conformance.

## TBT investigation

See PERFORMANCE.md for the exact original and final paired run values, medians, ranges, CPU indexes and long-task evidence. The original initial mobile sample rose from 82 to 329ms (rounded Lighthouse display: 80 to 330ms), and the earlier three-run medians were 52 to 132.5ms. Those runs overlapped other work and are retained, not discarded. Final verification uses serial alternating runs after browser/build jobs completed. No library, polyfill or functionality was removed to chase TBT. Report field responsiveness separately from these lab runs.

## Manual-test environment and repeated preview verification

The owner explicitly confirmed that the satisfactory manual photography, video playback and email-delivery checks were on **production at https://bear-media.com**. The supplied email screenshot matches the 01:21:23 UTC production notification and acknowledgement. These checks must not be labelled manual approval of the PR preview.

The relevant automated checks were repeated on the current a63a9bb PR preview: all 18 stable accessibility/layout scans, menus, galleries/zoom/focus, three mocked form failure/retry/success flows, forced thumbnail failure, and the eight-route portrait/landscape/desktop video source/playback matrix passed. Existing separate preview mailbox-delivery and DPR1/2/3 photography evidence remains applicable because the API/media source is unchanged. No additional real messages were needed for that repeat.

## Release gates versus optional improvements

**Outstanding evidence gate:** confirm phone_click, email_click, contact_form_submit and generate_lead in the correct GA4 property, correlated with the controlled test time, consent and filters. Phone/email collection responses were 204 and genuine enquiry delivery is proved, but these do not establish GA4 dashboard receipt. The requested reporting connection is unavailable here and the shared browser cannot start. The owner is checking the mobile GA4 event list. This is an uncompleted verification step, not a diagnosed application defect. Do not fabricate a lead, alter consent or enable live preview tracking to force a result.

**Mandatory release control:** obtain the owner's explicit final approval after the evidence review. Positive feedback/manual production testing is not authorisation to deploy the changed site. PR remains unmerged.

**Non-blocking notes and optional follow-up:**

- Native MP4 and Mux playback pass on preview; the owner confirms production playback is satisfactory. YouTube's preview player loads, but this proxy blocks its video CDN. The provider integration is unchanged. This environment restriction is not established as a site regression; include YouTube in the approved post-release live check.
- Final mobile TBT median is 55→54ms, within the audit's 200ms working target. Mobile Speed Index median is 2.131→2.493s (~17% slower) with variable individual runs; median performance is 98 on both sides. Record and monitor this timing warning; do not claim an overall speed improvement or change functional/media quality solely to chase it.
- The selected original portrait montage is ~8.22 MB. It is deferred near the section and omitted for reduced motion. No new derivative or quality reduction is proposed in this PR.
- Remaining image-delivery savings, AVIF evaluation, legacy JavaScript (~14 KiB) and additional security-policy hardening are optional separate work, not release blockers.
- Chromium emulation does not certify all physical-device autoplay, VoiceOver or full-screen behavior. Record the owner's manual production checks separately and use the preview for final creative acceptance.

## Approved deployment and post-release checks — pending

No deployment has occurred and no post-release result is claimed. After explicit approval, confirm the production deployment SHA, run fresh mobile/desktop Google PageSpeed results where the service is available and sequential Lighthouse checks on the homepage and key service pages, then repeat navigation, gallery, responsive video, contact delivery and consented analytics checks. Append actual live results to this report and the Website Development Standard's project evidence record. Use the rollback procedure if a material regression is confirmed.

## Rollback instructions — do not execute during audit

Before an approved release, record the immutable currently live deployment and the release SHA. The current previous-production URL is:
https://bearmediamaster-1rbibm15i-garrylynch70-gmailcoms-projects.vercel.app

If an approved release materially breaks enquiries, navigation, media, rendering or tracking:

1. Use Vercel's Instant Rollback to deployment `dpl_7XR4tu2nPy5ndEtw9ASAMq4bGgZC` (or the actual immediately previous production deployment if it has changed before release). Confirm bear-media.com points to the intended previous SHA.
2. Verify homepage, Services, Property, Contact, navigation and the affected integration; perform a controlled delivery test only when authorised.
3. Create a reviewed Git revert of the actual release commit on a new branch. For a merge commit use the appropriate mainline parent; for a squash release revert the squash commit. Do not reset/force-push main. This prevents a later deployment from restoring the regression.
4. Keep the failed immutable preview/production deployment and evidence for diagnosis; do not delete original assets or disable protection/security.

## GitHub / Vercel checks

The tested runtime head is mergeable, with Vercel READY/success and Vercel Preview Comments passed. The production-only IndexNow workflow is intentionally skipped on preview deployments; it was not run against production. No failing check was reported. Local build/type/lint and browser/unit checks are separate evidence, since this repository does not currently run the full QA suite as a PR workflow. Verify the documentation-only head deployment after this report commit; final status is recorded in PLATFORM-CHECKS.md.

The reusable methodology is now [Bear Media Website Development Standard](../../BEAR_MEDIA_WEBSITE_DEVELOPMENT_STANDARD.md). It includes repeatable browser, responsive-video and Lighthouse scripts and evidence requirements for future client projects.
