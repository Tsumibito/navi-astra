# Encyclopedia SEO contract

Each term page owns one informational entity and must answer the query before expanding it. The hub owns broad queries such as “яхтенная энциклопедия” and “яхтенные термины”; individual entries must not repeat those phrases mechanically.

## Query hierarchy

1. Primary: `что такое {термин}`, `{термин} — это`, `{термин} на яхте / в яхтинге`.
2. Practical: `для чего нужен {термин}`, `как работает {термин}`, `как использовать {термин}`.
3. Disambiguation: `{термин} и {связанный термин} разница`, `чем отличается X от Y`.
4. Safety or operation, only when supported: `ошибки`, `настройка`, `проверка`, `безопасность`.

Write for the question a sailor asks in each of RU, UA, EN, FR and DE. Keep a short, technically precise definition in the definition field. Put the explanation in the body and use the accepted local sailing term. Keep the existing canonical route when revising an entry.

## Editorial standard

Give the reader enough to recognize the subject and understand what it does. Pick the questions that matter for that term:

- Where would a reader find it on board, and what should they look for?
- What does it do, and how does it differ from a similar part, line or manoeuvre?
- When do boats, rigs or conditions change the answer?
- What real observation or example helps the reader apply the distinction?

For Forestay, the attachment height distinguishes a masthead rig from a fractional rig. The reader can follow the stay from the bow to the mast, distinguish it from the jib halyard and furling foil, and see why sag matters to headsail shape. A visible check at the bow does not establish the condition of a stay hidden inside the foil. The maker’s instructions govern tension and inspection.

Use manufacturer manuals, training organisations or other primary references that support the specific claims. Save direct links with clear titles and page or section references where useful. Qualify advice that depends on equipment, conditions or experience. Avoid universal settings, numeric limits and inspection guarantees. Place related links where they help the reader follow an explanation and check that they reach the published page in the same language where available.

Use an illustration when it explains location, geometry or a practical distinction. Check hardware, attachment points, orientation and continuity against a reference. Record provenance and usage rights. Provide localised alt text and a caption with an instructional purpose.

Choose the depth and structure for the question. A short entry is enough when it answers the question accurately and supports the practical distinction. Use subsections for entries that the reader needs to scan. Keep FAQ questions that add information.

## Review of published entries

Apply the same standard to the live catalogue. Review by concept and compare all published languages. Use automated checks for missing fields, sources, illustrations, related links or translations to select entries for review. Read the actual text before judging its quality.

Prioritise factual or safety corrections, then frequently read entries and short articles where an important distinction or practical example is missing. For the first rigging group, start with Forestay, Backstay, Turnbuckle and Stay. For the first mooring and anchoring group, review Chafe Protection, Spring Line and Anchor Scope. Check safety-sensitive advice against its specific source even if the entry is already long.

Save a revised edition for review. Record the change in meaning, the sources checked and the language versions that need the same update. Update the translations from the approved revision and verify their illustrations, internal links and alternate language links. Check the full visible page for obsolete advice, including `usageNotes`, authored and generated FAQ answers, illustration captions and corresponding structured data. Update or remove legacy notes that repeat or contradict the revised entry. Publish the approved revisions in small batches and verify the full rendered page in each released language.

## FAQ rules

- Use 2–4 questions that add retrieval value; do not restate the same definition four times.
- Prefer authored CMS `faqs`. A deterministic fallback may only combine existing definition, usage notes and verified related entities.
- Never invent numeric limits, regulations, safety advice or comparisons.
- Render visible accordions and matching `FAQPage` JSON-LD. Structured data must contain exactly the visible questions and answers.
- Link to the encyclopedia hub, 2–4 genuinely related terms, and relevant blog/tag pages when present. Avoid orphan entries and mass exact-match anchors.

## Publication gate

Every localized entry needs a unique title, description, canonical, reciprocal hreflang, definition, useful body, source provenance and direct internal links. FAQ generation cannot make a thin entry publishable by itself.

Use the [encyclopedia illustration guide](encyclopedia-illustration-guide.md) for entries that benefit from an educational diagram.

## Links for newly prepared entries

Choose one published article or term in the same language that explains the new entry in practice. In Studio, put a Markdown link with a descriptive label on its own paragraph in the body. Use the canonical path with a trailing slash. For example, an entry about bearings can end with `[Taking a bearing with a marine compass](/en/blog/kompas-na-yahte-kak-polzovatsya-morskim-kompasom-i-dlya-chego-on-nuzhen-yahtsmenam/)`.

Astro reads this choice and adds the new term under related terms on the source page. A normal inline citation does not create that backlink. Before approving a new batch, refresh from the current release and run `node scripts/check-encyclopedia-backlinks.mjs path/to/draft-batch.json`. The file uses the Studio concept draft array format. The command checks that each source is published and in the same language. After release, check both rendered links.

## Search intent and CTR

For every new or revised guide, glossary term or article, follow the [search intent and CTR checklist](search-intent.md) before release and record the follow-up dates.
