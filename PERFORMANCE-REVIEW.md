# Mobile performance review

The headless preview was measured locally with Lighthouse 13.9.1 and Chrome, using a 390 × 844 mobile viewport, DPR 2 and Lighthouse simulated mobile throttling. Each navigation used an isolated page with interception installed first, service-worker bypass and blocked registration. Network probes confirmed blocking for Wix BI, GA, GTM, Meta, Clarity, Hotjar and Visitor Analytics. Only local assets and Wix image/video delivery were allowed. No live analytics code or Wix pages were changed. Hosting logs may still record source requests.

## Before and after

Seven representative templates were audited before and after the changes. Home and Services had three final runs; their medians are shown. Other rows have one before and one final run. Scores and bytes vary with device, network, CDN and video timing; these are lab observations, not production guarantees.

| Page | Mobile score before → after | LCP before → after | Download before → after |
|---|---:|---:|---:|
| Home | 63 → 100 | 1.21s → 1.20s | 8.68 MB → 1.40 MB |
| Services | 100 → 100 | 1.35s → 1.35s | 5.18 MB → 1.17 MB |
| Tech | 100 → 100 | 1.36s → 1.37s | 5.16 MB → 1.70 MB |
| About | 98 → 100 | 1.22s → 1.35s | 2.99 MB → 1.09 MB |
| Journal | 99 → 100 | 1.36s → 1.35s | 0.32 MB → 0.17 MB |
| Mimicverse | 89 → 100 | 3.68s → 1.43s | 0.64 MB → 0.25 MB |
| AR wayfinding article | 75 → 100 | 12.15s → 1.43s | 2.34 MB → 0.21 MB |

All final template runs measured CLS 0. Final total blocking time was 0–37ms. Homepage download weight fell by about 84%. Its initial JavaScript transfer fell from about 196 KB to about 10 KB, and two copies of the same font became one. No claim of an equivalent INP improvement is made: TBT is a lab diagnostic, not INP.

## Changes

- Added responsive, quality-84 WebP derivatives for 22 local images, preserving originals and editorial identities. The image CDN now negotiates AVIF/WebP for remote images; response headers were checked to confirm AVIF delivery.
- Added srcset and sizes for content media and article covers. Article-body images have lazy loading and asynchronous decoding in the generated HTML, instead of waiting for JavaScript to change them after discovery.
- Removed parser-discovered video posters. Only visible videos receive a source after initial loading; mobile uses the existing 480p rendition where available. The responsive sibling image remains visible until playback.
- Videos pause offscreen and when hidden or reduced motion is requested. Save-Data and 2G connections keep the still image.
- Deferred the enquiry client until the contact section approaches or receives focus. Text entered during loading is retained. No real test enquiry was submitted.
- Deferred decorative desktop GSAP effects; mobile keeps the films and navigation without downloading the desktop parallax library.
- Removed mobile header blur and isolated the open navigation paint, avoiding repainting the covered article. Matched the CSS logo mask URL to its image URL to avoid a second logo fetch.
- Matched the font preload URL to the stylesheet's bundled font, avoiding the duplicate download.
- Added a deployment gate for missing responsive assets, eager video sources/posters, lazy article images and matching font preloads.

## Scope and limits

Core Web Vitals are real-user LCP, INP and CLS assessed at the 75th percentile. These local lab runs do not establish a CrUX/Search Console pass or provide real-user INP. See [Google's thresholds explanation](https://web.dev/articles/defining-core-web-vitals-thresholds).

The local static server does not reproduce GitHub CDN compression, cache headers, internet document latency or a visitor's hardware. Lighthouse includes the local directory redirect for extensionless inner-page paths. The mobile speed gains are verified on the same server/profile before and after. Recheck field data after production launch when enough real traffic exists.

The full throttled mobile sweep checked 44 routes: every menu worked, visible images loaded, offscreen videos stayed unloaded, one font downloaded, and CLS was 0. One article recorded a 4.14s LCP in its first run and 1.83s/1.94s on two repeats; retain that variation when assessing results. Three first-menu samples initially took 280–600ms. After the mobile paint fix, the affected article menu samples took 80–184ms, with working open/close controls. The previously slower article then recorded 1.52s LCP. Interaction timings from synthetic menu clicks are diagnostics, not real-user INP.

Some diagnostics remain for shared CSS, image dimensions and hosting cache policy. Shared CSS is small once compressed; many media frames already reserve their geometry. GitHub Pages cache headers are hosting-controlled. These warnings were not hidden or used to justify changing unrelated page designs.

Desktop checks on the seven templates found no broken images, video errors, horizontal overflow or JavaScript errors. Fresh mobile screenshots were inspected. Mocked form responses verified client initialization and retained typed text, with zero submission requests. Reduced motion, resuming motion, Save-Data and one-at-a-time gallery playback passed.

Raw Lighthouse JSON/HTML, request-blocking evidence and mobile checks are in the workspace at outputs/review/performance.
