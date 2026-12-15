# Mimic Immersive preview

Separate Astro design preview of Mimic Immersive, inspired by the media-led layouts of Phormatik and teamLab. The production domain remains on the current Wix frontend.

The preview includes all 44 existing indexed routes: eight main pages, 30 complete articles and six category archives. Content and media references were captured from the current public website on 15 December 2026. No reference-site artwork is reused. Existing Wix-hosted images and videos remain on their original CDN.

## Run locally

```sh
npm ci
npm run dev
npm run build
npm run check:seo
```

For GitHub Pages:

```sh
PREVIEW_BASE=/mimicimmersive-astro-preview npm run build
npm run check:seo
```

GitHub Actions checks the SEO baseline before publishing. No custom production domain is configured.

## SEO and content

All original page titles, descriptions, canonical URLs, social metadata and JSON-LD are retained. Every preview page has `noindex, nofollow`; robots.txt disallows indexing. Original `/post/` and `/blog/categories/` paths are retained. Internal navigation follows the configured preview base. Existing content errors in metadata, including some references to Mimic Minds, are recorded in the baseline rather than silently rewritten.

The pages and journal are pre-rendered snapshots of the existing site. Wix dashboard changes do not automatically update this GitHub preview. A future production migration needs a fresh content sync and production indexing configuration. No production migration or domain cutover is performed by this project.

The original privacy-policy page has no policy body in its published HTML. The preview keeps its metadata and provides the existing studio contact address for privacy enquiries; it does not invent a policy.

## Forms

The homepage and About surfaces use their existing Wix form IDs and published schemas. The official Wix Forms store handles validation and submissions. A public Wix visitor client obtains anonymous visitor authorization; no API key, owner token or secret is in the source. The form reads the current schema before enabling submission. Tests allow authorization and read-only schema requests and block real submissions. No test enquiries are sent.

## Design and accessibility

Original logo; self-hosted Inter with its licence; dark neutral surfaces; neutral typography; full-screen video hero; six large video panels; scroll-driven scene transitions; readable article layouts; category links; local journal search; mobile navigation; visible focus indicators; explicit motion controls; reduced-motion support. GSAP ScrollTrigger controls parallax, media scaling and caption reveals. Native sticky scenes keep scrolling under the visitor’s control. Only the active gallery video plays; other scenes pause. Reduced-motion mode uses an ordinary static media layout. Media also pauses when the tab is hidden.

Some imagery on the current website is concept imagery. Capability panels are presented as capabilities rather than invented completed client projects. The Doha International Book Fair story links to its existing article.

## Review protection

An isolated browser context installs request interception before any public-site navigation, blocks service workers, and verifies tracker blocking with synthetic tracker requests before visiting the source site. External requests on local-preview checks are deny-by-default, with only original media, anonymous visitor authorization and read-only form schema requests permitted. Production tracking is unchanged. Hosting/CDN logs and server-side systems can still record requests.
