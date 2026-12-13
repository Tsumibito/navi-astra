# Navi Astro infrastructure contract

This is the compact source of truth for releases. Design details live in `design.md`; operational checklists live in `docs/ENGINEERING_STANDARD.md`.

## Content boundary

Payload is the editorial source. Astro builds from generated snapshots so builds remain deterministic and do not depend on a waking database. Snapshots must never be edited manually.

`npm run build` is intentionally offline. Manual production releases use `npm run release:production`. Studio deploy hooks use `npm run build:cloudflare`. Both refresh the Studio snapshots and use `npm run prepare:cloudflare` for the static build, tests, SEO gates, Pagefind packaging and the Pages asset budget. Manual releases require the synchronized snapshots to match the committed versions. The Studio hook builds the newly approved snapshot directly. Local builds keep the standard Pagefind file layout.

The public marker retains the Studio release ID as `release` and adds the source `commit` and `build` identifier for Pages deployments. Manual deployment verifies all three values on the live domain.

Photos and illustrations under `public/media` are published through the existing `navi-site` R2 bucket. Keep the existing public paths. Non-image assets such as the GeoJSON marina map are ordinary Pages files. Run `npm run stage:media` after adding or replacing a managed image. The staging command uses one authenticated Wrangler connection and uploads only missing content-addressed objects before updating the manifest. The build remains offline, compares local image checksums with the staged manifest, and rejects unstaged images. Preview and production checks verify R2 responses. Keep old R2 keys for existing deployments and rollbacks.

## Analytics and consent

Every public layout loads, in order:

1. `ZarazLoader` — same-origin `/cdn-cgi/zaraz/i.js` fallback when edge injection is absent;
2. `ZarazConsentBootstrap` — shared analytics banner, consent-mode mapping and native fallback;
3. `AnalyticsBootstrap` — page and lead events.

This trio is an architectural dependency, not optional page decoration. Tests must fail if any public layout drops or reorders it. The nonblocking banner uses the Zaraz consent API. The native fallback initially focuses `Accept All` when needed. It must not repeatedly steal focus after the user starts navigating.

## SEO and routes

Published URLs are immutable. A changed route requires a permanent redirect, a canonical/hreflang update, and route-parity coverage. Draft and query pages remain noindex and outside sitemap. Production release fails on unexpected route loss, canonical conflicts, or sitemap drift.

## Secrets

Use encrypted dotenvx files for repository-managed runtime configuration and Cloudflare/Coolify secrets only where the platform must inject a key. Never introduce 1Password, plaintext credentials, or secret values in logs and generated snapshots.

## Release verification

Before deployment the release command runs content sync, tests, Astro check, build validation, and SEO audit. After deployment verify:

- newest article and canonical legacy routes return 200;
- sitemap contains the expected public routes only;
- `/cdn-cgi/zaraz/i.js` and `/cdn-cgi/zaraz/s.js` load;
- the consent banner leaves navigation and forms accessible and remembers refusal;
- a consented pageview is sent once and withdrawal stops further analytics;
- Payload-backed navigation, team, posts, tags, and certificates have not regressed.
