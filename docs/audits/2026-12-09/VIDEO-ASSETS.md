# Existing-video audit and responsive selection

Inspected all 662 files in `public` and every subfolder, using MIME identification as well as mobile/portrait/vertical/9x16 name searches. Six actual video files were found. ffprobe measured dimensions, codecs, frame rate, bitrate, duration and audio; frames at 15%, 50% and 85% were visually reviewed. Raw probes and frame sheets are in the private evidence package; compact metadata is in video-inventory.json.

| Existing file, relative to public | Actual dimensions / rate | Duration / video bitrate | Selection |
| --- | --- | --- | --- |
| assets/hero/hero-mobile-new.mp4 | 1080×1920, H.264, 25fps | 10s / 6.566 Mbps | Selected for mobile Services. Dedicated portrait montage of aerial, behind-the-scenes and bridge footage; strongest general-service portrait option. |
| assets/hero/hero-desktop.mp4 | 1600×900, H.264, 25fps | 10s / 1.985 Mbps | Retained for desktop. Previously incorrectly served to phones on Services, where a narrow/tall cover crop magnified part of the landscape image. |
| assets/hero/hero.mp4 | 1280×720, H.264, 30fps | 25.17s / 0.779 Mbps | Older landscape aerial reel; retained, not selected for mobile. Existing desktop-only CTA usage remains guarded. |
| assets/hero/mobile/content-day.mp4 | 720×720, H.264, 30fps | 4.1s / 0.481 Mbps | Unused square kitchen shot; filename/path implies mobile but actual aspect/short, lower-detail content is weaker than the dedicated portrait montage. Not selected. |
| assets/projects/david-todd/video/burnet-crescent-walkthrough.mp4 | 1280×720, H.264, 25fps | 75.16s / 1.714 Mbps | Retained as a controlled, branded client film on Property. Appropriate as a landscape film player, not a cropped background montage. Playback, pause and seek verified. |
| assets/campaigns/chatgpt-training/get-more-from-chatgpt.mp4 | 1080×1920, H.264, 30fps | 24.07s / 4.123 Mbps | Existing portrait instructional campaign; retained in Training. Strong technical format but topic-specific and unsuitable as a general video-services montage. |

The existing `assets/hero/hero-mobile-poster.jpg` is the corresponding 1080×1920 portrait aerial image and is selected as the mobile Services poster. No assets were added, deleted, overwritten, recompressed or generated.

## Mapping correction

`/services` renders `app/redesign/services/page.tsx`, whose CinematicVideo already supported mobileSrc/mobilePoster but was passed only hero-desktop.mp4. Added the existing mobile source and poster to the component props. The component withholds source elements until the viewport is known, so desktop footage is not fetched as a hydration fallback.

A shared mobile-video query also covers phone landscape: `(max-width: 767px), (max-width: 1023px) and (pointer: coarse)`. It is used consistently by CinematicVideo, ScrollCinematic and DesktopVideo/MobileImage. This prevents a rotated phone from selecting landscape desktop footage simply because its viewport exceeds 767px. Fine-pointer desktop windows retain desktop presentation; the 768/1024 design breakpoints otherwise remain unchanged.

Source review covered all local video-bearing components and the static Training landing page. Browser network checks covered `/`, `/services`, `/redesign`, `/redesign/services`, `/property`, `/video-production-west-lothian`, `/training`, `/projects/david-todd`, in portrait phone, landscape phone and desktop contexts.

Results: neither hero-desktop.mp4 nor legacy hero.mp4 was requested on either phone profile after scrolling each page. Services decoded 1080×1920 on both phone profiles and 1600×900 on desktop; currentTime advanced, muted and playsInline were true. Reduced-motion mobile Services retained the portrait poster with zero MP4 requests. These are browser emulations; physical iOS/Android autoplay policy and network quality remain client review checks. Downloads already made during a prior desktop visit cannot be undone by rotating/resizing that existing session.

## Preview and implementation

Runtime tested at `90e7613eafbfa031a0d6eabb0c17800216fe72c8`:
https://bearmediamaster-qjhdugu4e-garrylynch70-gmailcoms-projects.vercel.app/services

Production remains on `5511b1a91ac020a267dce204297783d52eadac5d`. No production promotion has occurred.
