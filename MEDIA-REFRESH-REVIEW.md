Subsequent layout and media-ownership changes: [HOME-SCENES-REVIEW.md](HOME-SCENES-REVIEW.md). Current counts are in `media-review.json`.

# Media and design review

Scope: Mimic Immersive headless preview only. No other Wix website was changed in this pass.

The original built site had 368 editorial image placements and 44 reused asset identities. A second comparison found the same pictures uploaded under different Wix filenames. Those aliases are now recorded in `scripts/media-aliases.json`, so future builds reject their reuse too.

The final build has 122 editorial images and 13 videos, each with one placement. Shared branding and partner logos are the explicit exception. All 30 article covers are distinct. Journal, category and related-story links use text instead of repeating cover photographs.

Added 12 original concept illustrations, two explanatory SVG diagrams and four original six-second code-generated motion studies. The new motion appears in the Tech hero, homepage Art/Tech section, homepage enquiry background and real-time production article. These are visual studies, not footage of completed client projects. Concept labels and image descriptions identify illustrative material.

The homepage film gallery now uses a responsive grid, with one lead film and four supporting scenes. Services use alternating wide scenes and pairs. The Doha photograph stays with its article; a text project card links to it from the homepage. Removed a repeated character collage and three old diagrams with poor lettering.

Validation:

- Built all 45 HTML files. SEO/content checks passed for 44 routes, including 30 posts and six categories.
- Opened every content route at 1440px and 390px. No broken images, page errors or horizontal overflow. Scoped checks found one H1 per route, current Potsdam footer address, no old-address references, no pause-motion buttons and no full-screen media without text.
- Inspected image contact sheets against their descriptions, duplicate pairs and full-page layout sheets. Rechecked changed Services, Mimicverse, About and article layouts after final adjustments.
- Compared 118 raster images with perceptual hashes after cleanup: zero candidates at the review threshold. Four SVGs reviewed separately. Perceptual checks are a review aid, not proof that future unrelated uploads cannot be similar.
- Played all four new MP4s in Chrome. Each is H.264, 960 × 540, 24fps, six seconds, without audio. Time advanced during playback; all paused when reduced motion was enabled. Checked frames at 0, 2 and 4 seconds.
- All internal destinations and fragments resolve across 45 HTML files.
- All 30 articles retain their previous paragraphs and headings; image figures were removed or reassigned.
- Browser request interception was installed before navigation, service workers blocked. Network evidence records blocked Wix BI, GA, GTM, Meta, Clarity and Hotjar probes. No enquiry was submitted. CDN and server logs may still record asset requests. Restricted playback checks deliberately blocked form initialization; the broader page checks allowed existing Wix form-schema initialization.

Evidence is in the workspace under `outputs/review/media-refresh`, `outputs/review/media-refresh-scoped` and `work/media-refresh`. The maintained release checklist is `WEBSITE-QUALITY-CHECKLIST.md`. `npm run check:media` is now a required deployment check, alongside `check:seo`.

The earlier address, privacy-policy, scanning/motion-capture, AR navigation, Doha and cinema-image corrections remain in this preview. Other Wix sites remain outside the confirmed scope.
