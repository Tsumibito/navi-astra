# Navi delivery

The production zone route navi.training/* targets navi-training-site. Leave the
proxied apex DNS record and Pages binding in place. The route is managed
independently of Wrangler. Never add wildcard subdomains. Check the route after
changing Wrangler versions. The workers.dev host is noindex.

Use npm run release:production with the encrypted production environment and
Wrangler authentication. Keep the approved Studio snapshot in sync before a
manual release. The Static Assets cap includes all HTML and Pagefind files.
Do not upload the R2 photo library or use the legacy catalogue packs.

Studio keeps its existing Cloudflare Pages production deploy hook as a CI
trigger. Only the production main checkout runs scripts/studio-worker-ci.sh.
Keep NAVI_WORKER_DEPLOY_TOKEN (Workers Scripts Edit) and
DOTENV_PRIVATE_KEY_PRODUCTION encrypted in production only. The build retrieves
the current approved Studio export and stages only those two validated snapshots
in the disposable checkout. All publication gates must pass. Check both the
Worker version and the public /.well-known/navi-release.json marker. A successful
hook response alone does not confirm publication. Pages receives only a redirect
and robots.txt after successful Worker verification.

## Recovery

Roll back the Worker to the last verified version first. For emergency return
to Pages, first restore the full Pages deployment 367b6130-604a-4574-b642-5e333a33133b
in navi-training and validate the release marker on the Pages host. Only then
remove the exact apex Worker route. Do not remove the route when Pages only
has a redirect. Keep legacy R2 packs for that deployment. Recheck homepage,
forms, media, localized URLs, sitemaps and analytics after rollback.

## Incremental rendering and delivery

Both Studio and the manual release use npm run build. A cold run saves the
five yacht and five location directories as checksummed blocks in the Astro
build cache. Keep Build cache enabled for navi-training. Check for "HTML
reused" and ten fresh controls on the next release. For a forced clean render
set NAVI_FULL_BUILD=1. A cache miss, a new runtime, a template, fleet or
curated recommendation change, or a failed control triggers a full render.
Other pages are rendered on every run. Search, sitemap and SEO audits cover
the complete site even on warm runs.

Only after validation does prepare-pages-release package the five original
HTML documents per yacht and group Pagefind fragments. Keep the Worker and
its matching assets in one deployment. Never publish the packed directory as
a plain static site. Regular releases check public HTML bytes, preview
noindex, media, links and search fragments. Roll back the entire Worker
version together if delivery fails. The script runs for yacht HTML and
search fragments and consumes Workers quota. No live database is used.
