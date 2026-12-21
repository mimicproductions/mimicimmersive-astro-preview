# Website quality checklist

Use this before calling a website ready. A successful generation, build or image-loading test is not a visual review.

## Feedback and scope

- [ ] Turn every owner/reviewer note into a specific acceptance check. Keep its page, expected result and verification evidence together.
- [ ] Confirm the exact site and preview being changed. Keep other sites outside the task.
- [ ] Recheck earlier accepted fixes after design or content changes.

## Images and video

- [ ] Give every content image and video one editorial placement across the site. Maintain an asset-to-page ledger. Shared brand and partner logos are the explicit exception.
- [ ] Check original media IDs, URL variants and identical local files. Different crops, filenames or export sizes do not make a repeated image new.
- [ ] Compare near-duplicate candidates visually. Look at contact sheets and full-size images, including hands, faces, screens and spatial logic.
- [ ] Match each image to its exact heading and surrounding copy. Check scanning, motion capture, VR, AR, holography and projection mapping separately.
- [ ] Use real project photographs for project claims. Keep generated concepts and code-generated motion studies identified in alternative text and the source ledger. The owner requested no small visible generation captions.
- [ ] Keep article covers out of teaser cards and related-story lists when the owner requires no site-wide repetition.
- [ ] Watch motion clips at the start, middle and end. Check the loop boundary, poster match, unwanted flashes, text and compression.
- [ ] Videos are muted, inline and lazy-loaded. Reduced motion shows a still; changing the preference pauses playback. Hidden and offscreen videos pause.
- [ ] Retain original source assets; ship optimized media and descriptive alternative text.

## Whole-page design

- [ ] Inspect complete desktop and mobile pages, not just isolated generated images.
- [ ] Check title hierarchy, long headings, contrast, captions, spacing, content density and section rhythm.
- [ ] Avoid repeated full-screen sections with the same composition or subject.
- [ ] Check mobile, tablet and desktop widths. No clipped text, horizontal overflow or overlapping controls.
- [ ] Check navigation, keyboard focus, journal search and article contents links.

## Content and operation

- [ ] Verify street, postcode, phone, email links, company identity and structured data across every page and post.
- [ ] Check the privacy policy against the services actually used by this site. All enquiry forms link to it.
- [ ] Preserve article paragraphs and meaningful internal links when changing media.
- [ ] Check one H1 per page, title/description metadata, internal routes, fragments and preview noindex.
- [ ] Check form labels and status messages without submitting production test enquiries.

## Evidence and release

- [ ] Install analytics blocking before automated navigation; disable service workers and verify blocked network probes. Keep production tracking unchanged.
- [ ] Run `npm run build`, `npm run check:seo`, `npm run check:media` and the relevant local browser checks.
- [ ] Inspect screenshots and media contact sheets manually after automated checks pass.
- [ ] Confirm the deployment for the exact reviewed commit and verify the published preview.
- [ ] Report what was checked and any remaining issue. Do not mark an unchecked page or asset as reviewed.

Hosting/CDN and server-side logs may still record review requests.

## Mobile performance

- [ ] Run `npm run check:performance` and protected Lighthouse mobile audits. Report lab results separately from real-user Core Web Vitals.
- [ ] Confirm one font download, responsive image candidates, lazy article-body images in source HTML, and no offscreen video sources or parser-discovered posters.
- [ ] Verify mobile navigation, journal search, deferred contact initialization, reduced motion and Save-Data without submitting a lead.
- [ ] Preserve original media and editorial identity when shipping responsive derivatives. Inspect full desktop/mobile layouts after optimization.
