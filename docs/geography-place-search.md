# Place search

GeographyHero provides one local search field. The first two normalized letters
load a static file for the current language. All matching happens in the browser.
Do not submit terms, add query parameters, pre-render results as links, or
register place-index files in the route catalogue. Keep X-Robots-Tag on these files.

The map catalogue is the source for published place names and localized URLs.
The Greek country overview is included separately because it has no marker.
Membership is a set of row references in the same edition. Never reuse these
numbers between builds. Region, country and coast membership are independent.
A country's other coastlines do not become parents of a harbour. The Mediterranean
is a separate cruising area from the Atlantic in search. Preserve the atlas
navigation tree and public breadcrumbs.

When adding a new route family, attach its parents in place-index.mjs, verify
local and nonlocal matches, and test the actual translated routes. Run
node --test test/place-search.test.mjs after building. Check a query with
multiple groups on mobile and desktop, keyboard selection, clearing, and
unchanged URL. No script is needed to follow the normal atlas links.
