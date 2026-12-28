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
