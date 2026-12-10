import { parseFragment, serialize } from 'parse5';
import { geographyHref, geographyText } from './localized-geography.mjs';

const textAttributes = new Set(['alt', 'title', 'aria-label', 'data-loading', 'data-failure', 'data-map-detail-label']);
const schemaTextKeys = new Set(['name', 'headline', 'description', 'caption']);
const preservedElements = new Set(['script', 'style', 'svg', 'code']);

function mapValues(value, transform, key = '') {
  if (Array.isArray(value)) return value.map(item => mapValues(item, transform, key));
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([field, item]) => [field, mapValues(item, transform, field)]));
  }
  return transform(value, key);
}

export function localizedGeographySchema(schema, locale) {
  return mapValues(schema, (value, key) => {
    if (key === 'inLanguage') return locale;
    if (schemaTextKeys.has(key)) return geographyText(value, locale);
    return geographyHref(value, locale);
  });
}

export function localizeGeographyMarkup(markup, locale) {
  const fragment = parseFragment(markup, { scriptingEnabled: false });
  function visit(node) {
    if (preservedElements.has(node.tagName)) return;
    if (node.nodeName === '#text' && node.value.trim()) {
      const match = /^(\s*)(.*?)(\s*)$/s.exec(node.value);
      node.value = match[1] + geographyText(match[2], locale) + match[3];
    }
    for (const attr of node.attrs ?? []) {
      if (textAttributes.has(attr.name)) attr.value = geographyText(attr.value, locale);
      if (attr.name === 'data-copy') {
        attr.value = JSON.stringify(mapValues(JSON.parse(attr.value), value => geographyText(value, locale)));
      }
      if (attr.name === 'data-locale' && attr.value === 'en') attr.value = locale;
      if (attr.name === 'data-nearby-url' && attr.value === '/map-data/en.json') attr.value = `/map-data/${locale}.json`;
      if (attr.name === 'href') attr.value = geographyHref(attr.value, locale);
    }
    const href = node.attrs?.find(attr => attr.name === 'href')?.value;
    if (node.tagName === 'a' && /^(?:https:\/\/navi\.training)?\/en\//.test(href ?? '') && !node.attrs.some(attr => attr.name === 'hreflang')) {
      node.attrs.push({ name: 'hreflang', value: 'en' });
    }
    for (const child of node.childNodes ?? []) visit(child);
    for (const child of node.content?.childNodes ?? []) visit(child);
  }
  visit(fragment);
  return serialize(fragment);
}
