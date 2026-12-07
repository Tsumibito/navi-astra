# Encyclopedia SEO contract

Each term page owns one informational entity and must answer the query before expanding it. The hub owns broad queries such as “яхтенная энциклопедия” and “яхтенные термины”; individual entries must not repeat those phrases mechanically.

## Query hierarchy

1. Primary: `что такое {термин}`, `{термин} — это`, `{термин} на яхте / в яхтинге`.
2. Practical: `для чего нужен {термин}`, `как работает {термин}`, `как использовать {термин}`.
3. Disambiguation: `{термин} и {связанный термин} разница`, `чем отличается X от Y`.
4. Safety or operation, only when supported: `ошибки`, `настройка`, `проверка`, `безопасность`.

RU, UK and EN are separate localized intents, not literal keyword substitutions. Titles should use the natural primary question when it matches the term. The first paragraph gives the concise definition; the remaining copy supplies context, application, limits and related concepts.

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
