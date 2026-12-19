import intents from '../data/search-intents.json' with { type: 'json' };

// Exact localized paths only. Never copy a pilot to another language or a child URL.
export function searchIntent(path) {
  return Object.hasOwn(intents, path) ? intents[path] : undefined;
}
