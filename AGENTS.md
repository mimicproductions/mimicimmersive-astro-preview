# Mimic Immersive headless preview

Work only on this preview unless the owner explicitly expands scope. Do not change Digital Fashion or other Wix websites as part of this project.

Before release, follow WEBSITE-QUALITY-CHECKLIST.md. The owner requires no repeated content images or videos anywhere on this website. Branding/partner logos are the only shared-media exception. Article teaser links use text. Never satisfy this requirement by renaming or recropping the same picture.

Run the built-output media audit with `npm run check:media`. It fails on repeated editorial asset identities, identical local image files, missing local media and missing image descriptions. Keep `media-review.json` as the current placement ledger. The deployment workflow runs this check before publication.

Check image subjects visually against their exact sections, then inspect complete desktop/mobile layouts. Passing image loading or build checks alone does not prove visual quality. Keep generated concepts and code-generated motion studies identified in descriptive alternative text and source documentation. The owner requested removal of small visible generation captions. Preserve real project photographs and existing article paragraphs.

Prefer local previews for browser checks. Install request blocking before navigation and block service workers. Verify with network evidence, preserve production tracking, and never send test leads as routine QA.

The owner requested plain text buttons and links without decorative arrow icons. Do not reintroduce diagonal or scroll arrows inside links, including brand and article teaser links.

Do not add decorative small taglines, eyebrow labels or section counters. The owner removed the hero footline (“Digital imagination. Physical presence.” / “Step inside”) and similar labels. Keep functional navigation, form labels and contact information.

Do not list Motion Capture on the Services page. Its opening paragraph uses the full content width. Keep the homepage studio character collage blended into the section background, with the Mimic Productions name linked to its website.

Production branch: the owner explicitly authorized the live-domain Wix Headless migration on 21 December 2026. Preserve the existing 44 URL paths, parent Blog/Forms data, analytics configuration and production canonical host. Release to the migration child and verify before finalizing the parent. The GitHub preview remains separate and noindex.
