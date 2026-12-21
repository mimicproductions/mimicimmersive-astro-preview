# Live website SEO comparison

Compared all 44 URLs in the current Mimic Immersive live XML sitemaps with the headless preview: 8 main pages, 30 posts and 6 categories. Both sources returned HTTP 200 for all routes. No live routes are missing from the preview. Read HTML source without executing production JavaScript or analytics; hosting logs may still record these requests.

## Fixed in this preview

- Removed inherited Mimic Minds Twitter titles on Home, Services and Tech.
- Removed unrelated Mimic Minds structured data from Services and the incorrectly named homepage LocalBusiness. Kept one homepage WebSite entity and the correct Organization and ProfessionalService with the current Potsdam address.
- Changed About SEO titles, descriptions and schema location wording from Berlin to Potsdam. Historical article text remains intact.
- Gave the Immersive Experience category its own title, distinct from the homepage.
- Corrected the cost guide's stale structured-data image and exported its existing cover diagram to a JPEG for social cards. Corrected the storytelling/spatial-computing post's wrong social-card image.
- Corrected image dimensions for changed local article assets in social cards and article schema.
- Expanded the Mimicverse structured-data list from 6 to all 27 displayed brands, using existing verified destinations. The unlinked NFT entry has no invented URL.
- Added regression checks for duplicate or missing titles/descriptions, incorrect branding, article/social image disagreement, SVG social images, duplicate homepage WebSite entities and incomplete brand schema.

## Preserved

The original 44 production URL paths and canonical URLs remain intact. Titles and descriptions matched live before the targeted corrections above. Existing article paragraphs are preserved. Every route has one H1; intentional preview improvements to the homepage headline, legal-page headings and removal of the live article's extra Table of Contents H1 remain in place. Production Wix was not changed.

## Validation

Build, SEO gate (44 routes), internal destination/fragment audit (45 HTML files), media audit (117 images and 13 videos, no repeated editorial assets, missing files or missing image descriptions) and whitespace checks passed. Inspected the exported social JPEG.

## Before production launch

The GitHub preview intentionally has noindex/nofollow and robots disallow. Do not use that configuration on the production domain. Production deployment must enable crawling/indexing, publish a sitemap with the 44 production canonical URLs and verify the resulting robots, HTTP headers and Search Console sitemap submission. Preview-hosted media URLs also need to remain accessible or move to the production asset host.

Six category pages inherit no social-card image; this is an optional sharing enhancement, not missing indexing metadata. Three inherited article titles are long; they were retained rather than rewriting established titles solely to meet a character count.

This comparison covers source metadata, URL coverage, headings, structured data, current location details, internal links and media checks. It does not measure rankings, Search Console coverage, backlinks or real-user Core Web Vitals. Passing local checks does not guarantee search rankings or rich-result eligibility.
