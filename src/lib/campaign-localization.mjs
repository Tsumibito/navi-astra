import { parseFragment, serialize } from 'parse5';
import campaignCopy from '../data/pages/campaign-copy.json' with { type: 'json' };

/** Translate a Russian Webflow campaign fragment while preserving the original template and markup. */
export function localizeCampaignHtml(html, locale) {
  if (locale !== 'fr' && locale !== 'de') return html;
  const dictionary = campaignCopy[locale];
  const fragment = parseFragment(html);
  const visit = (node) => {
    if (node.tagName === 'script' || node.tagName === 'style') return;
    if (node.nodeName === '#text' && node.value.trim()) {
      const leading = node.value.match(/^\s*/)?.[0] ?? '';
      const trailing = node.value.match(/\s*$/)?.[0] ?? '';
      const source = node.value.trim();
      if (Object.hasOwn(dictionary, source)) node.value = `${leading}${dictionary[source]}${trailing}`;
    }
    if (node.attrs) {
      for (const attr of node.attrs) {
        if (['aria-label', 'alt', 'title', 'placeholder'].includes(attr.name) && Object.hasOwn(dictionary, attr.value)) attr.value = dictionary[attr.value];
        if (attr.name === 'href' && attr.value.startsWith('/ru/')) attr.value = `/${locale}/${attr.value.slice(4)}`;
      }
    }
    for (const child of node.childNodes ?? []) visit(child);
  };
  visit(fragment);
  return serialize(fragment);
}
