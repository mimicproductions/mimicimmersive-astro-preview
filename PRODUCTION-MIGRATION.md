# Mimic Immersive production migration

Approved frontend baseline: 4b7d73b269c0d46f13743b6a1f0005f61778b63d.

The Wix production branch uses the native Astro hosting adapter and the existing parent site's Blog and Forms. Domain: https://www.mimicimmersive.com/.

## Pre-release checks

- All 44 unique existing URLs returned HTTP 200 on the Wix migration host.
- Titles, descriptions, one canonical per page, social metadata, structured data and original blog paragraphs passed comparison with the reviewed baseline.
- All staging pages remained noindex. Production host detection uses Wix's authoritative forwarded public URL; production pages are index, follow.
- Eight representative mobile pages passed checks for overflow, H1 count and visible images. Analytics scripts and collection were blocked before navigation, with seven network probes and service workers disabled. Wix's inline tracking callback produces an expected trackEvent error because its analytics dependency was deliberately blocked; no application errors were found.
- Published Blog SDK reads use Wix managed ambient authentication. Failed backend requests return 503, unknown resources return 404.
- An unkeyed legacy LocalBusiness and duplicate WebSite schema injected by Wix are removed after native script injection. Reviewed keyed entities, verification, consent and tracking remain intact.
- The standalone /404 route was removed from the page registry. The catch-all renders the same 404 response, preventing a not-found page from entering the native sitemap.
- Native Wix robots and sitemap endpoints are retained. The child host has no Blog app, so Blog sitemap coverage must be checked after the parent release.

## Recovery

Use Wix's native migration management rather than DNS changes. The production frontend source is stored in Wix with each release and in the wix-production Git branch. Preserve the parent site, domain, business data and tracking. Never replace this server build with a plain static upload.

## Evidence

Workspace outputs/review/production-cutover contains source comparisons, native mobile screenshots and the analytics network block log. Production verification is recorded there after release.
