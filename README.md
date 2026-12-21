# Mimic Immersive, live Wix Headless source

Production: https://www.mimicimmersive.com/

This `wix-production` branch backs up the live Astro frontend, including its source, lockfile, local media, reviewed content and Wix hosting configuration. The `main` branch remains the separate GitHub Pages design preview. Do not deploy this server build through GitHub Pages.

## Build and restore

Use Node 24 (24.22.1 or newer for the Wix CLI) and npm. Run `npm ci`. Restore the production environment from Wix with `npx -y @wix/cli@latest env pull`, then run `npm run build`. Environment files and credentials are intentionally excluded from Git.

Release the complete native Wix Astro build (`dist` and `.wix/build-metadata.json`) to the existing site. Do not upload only `dist/client` or replace it with a static website. Source is also stored with each Wix deployment.

- Wix site: `0fc4382a-f3ec-4e8d-8a96-33462c901d80`
- Wix app: `21acf780-6f71-4412-bc41-4236579efadb`
- Dashboard: https://manage.wix.com/dashboard/0fc4382a-f3ec-4e8d-8a96-33462c901d80

## What the frontend preserves

All 44 existing URL paths, production canonicals, reviewed metadata, article paragraphs and image replacements are retained. Published Blog reads and Forms use the existing Wix site. Original Blog content stays in Wix; reviewed article presentation and media are also stored here. New or updated posts are read from Wix.

Native Wix supplies robots, sitemaps, consent and tracking. Production pages are indexable; other hosts remain noindex. Unknown paths return 404. The supplied cream Mimic mark is `public/favicon-mimic.png`; legacy injected icon links are removed so it is the favicon on every page.

See `PRODUCTION-MIGRATION.md` for the verified migration and performance results. Use `WEBSITE-QUALITY-CHECKLIST.md` before publishing further changes. Keep real visitor tracking enabled; block analytics before any automated live browser test.
