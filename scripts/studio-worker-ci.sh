#!/bin/bash
# Keep Studio's existing Pages deploy hook. Only production may publish a Worker.
set -euo pipefail
test "${CF_PAGES:-}" = 1 && test "${CF_PAGES_BRANCH:-}" = main || exit 1
test "$(git rev-parse HEAD)" = "${CF_PAGES_COMMIT_SHA:?}"
: "${NAVI_WORKER_DEPLOY_TOKEN:?}" "${DOTENV_PRIVATE_KEY_PRODUCTION:?}"
deploy_key="$NAVI_WORKER_DEPLOY_TOKEN"
unset NAVI_WORKER_DEPLOY_TOKEN
export NODE_OPTIONS=--max-old-space-size=6144
npm run verify:release-clean
npx --yes --package=@dotenvx/dotenvx@2.15.1 dotenvx run -q -f .env.production -- npm run sync:studio
unset DOTENV_PRIVATE_KEY_PRODUCTION
# Record the validated, approved Studio export in this ephemeral checkout.
git add -- src/data/payload-content.json src/data/payload-certificates.json
playwright install chromium --only-shell
npm run build
npm test
npm run check
node scripts/audit-route-ownership.mjs > /dev/null
npm run verify:release-clean
NAVI_STATIC_WORKER=1 node scripts/prepare-pages-release.mjs
CLOUDFLARE_ACCOUNT_ID=4b346ab1bf81ca8d2b610edfd3c5ddb0 CLOUDFLARE_API_TOKEN="$deploy_key" wrangler deploy -c wrangler.site.jsonc
unset deploy_key
node scripts/verify-pages-release.mjs https://navi-training-site.alex-mon-navi.workers.dev
node scripts/verify-pages-release.mjs
# Pages only hosts the old *.pages.dev redirect. Never upload the catalogue twice.
mv dist .worker-output
mkdir dist
printf '%s\n' '/* https://navi.training/:splat 302' > dist/_redirects
printf '%s\n' 'User-agent: *' 'Disallow: /' > dist/robots.txt
# Pages auto-detects /functions even for a redirect-only output. These handlers
# have already been bundled by the project Wrangler into the verified Worker.
mv functions .worker-output/.worker-functions
du -sh node_modules/.astro/navi-* || true
