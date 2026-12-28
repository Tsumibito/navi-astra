import { searchSection, type searchCopy, searchSections } from './site-search.mjs';

type Copy = (typeof searchCopy)['en'];
type SearchHit = { score: number; data(): Promise<{ url: string; meta: { title?: string }; excerpt: string }> };
type Engine = { search(query: string, options: { filters?: { section: string } }): Promise<{ results: SearchHit[] }> };
const batchSize = 12;
const indexUrl = '/pagefind/pagefind.js';

export function initSiteSearch(root: HTMLElement) {
  const copy = JSON.parse(root.dataset.copy ?? '{}') as Copy;
  const form = root.querySelector('form')!;
  const input = form.querySelector('input')!;
  const section = form.querySelector('select')!;
  const status = root.querySelector<HTMLElement>('[data-status]')!;
  const list = root.querySelector<HTMLUListElement>('[data-results]')!;
  const more = root.querySelector<HTMLButtonElement>('[data-more]')!;
  const shortcuts = root.querySelector<HTMLElement>('[data-shortcuts]')!;
  const engines = new Map<string, Engine>();
  let pending = 0;
  let loaded = 0;
  let results: SearchHit[] = [];

  async function showBatch(request: number, focus = false) {
    const items = await Promise.all(results.slice(loaded, loaded + batchSize).map((hit) => hit.data()));
    if (request !== pending) return;
    let first: HTMLAnchorElement | undefined;
    for (const item of items) {
      const row = document.createElement('li');
      const kind = document.createElement('span');
      const link = document.createElement('a');
      const excerpt = document.createElement('p');
      const category = searchSection(item.url);
      if (!category || !item.url.startsWith('/') || item.url.startsWith('//')) continue;
      kind.dataset.kind = '';
      kind.textContent = copy[category];
      link.href = item.url;
      link.textContent = item.meta.title ?? item.url;
      const snippet = document.createElement('template');
      snippet.innerHTML = item.excerpt;
      for (const fragment of snippet.content.childNodes) {
        if (fragment.nodeName === 'MARK') {
          const mark = document.createElement('mark');
          mark.textContent = fragment.textContent;
          excerpt.append(mark);
        } else {
          excerpt.append(fragment.textContent ?? '');
        }
      }
      row.append(kind, link, excerpt);
      list.append(row);
      first ??= link;
    }
    loaded += items.length;
    more.hidden = loaded >= results.length;
    if (focus) first?.focus();
  }

  async function run() {
    const request = ++pending;
    const query = input.value.trim().slice(0, input.maxLength);
    list.replaceChildren();
    loaded = 0;
    more.hidden = true;
    shortcuts.hidden = Boolean(query);
    status.textContent = query ? copy.loading : '';
    list.setAttribute('aria-busy', String(Boolean(query)));
    if (!query) return;

    try {
      const { createInstance } = await import(/* @vite-ignore */ indexUrl);
      const selected = searchSections.filter(id => !section.value || section.value === id);
      const responses = await Promise.all(selected.map(async id => {
        let engine = engines.get(id);
        if (!engine) {
          const basePath = id === 'guides' ? '/pagefind/' : '/pagefind/' + id + '/';
          engine = createInstance({basePath, baseUrl: '/'}) as Engine;
          engines.set(id, engine);
        }
        try {
          return await engine.search(query, {});
        } catch (error) {
          engines.delete(id);
          throw error;
        }
      }));
      if (request !== pending) return;
      results = responses.flatMap(response => response.results).sort((a,b) => b.score - a.score);
      await showBatch(request);
      if (request === pending) {
        status.textContent = results.length ? copy.count.replace('{count}', String(results.length)) : copy.empty;
        shortcuts.hidden = Boolean(results.length);
      }
    } catch {
      if (request === pending) status.textContent = copy.error;
    } finally {
      if (request === pending) list.setAttribute('aria-busy', 'false');
    }
  }

  function loadUrl() {
    const params = new URLSearchParams(location.hash.slice(1) || location.search);
    const value = params.get('section') ?? '';
    input.value = (params.get('q') ?? '').slice(0, input.maxLength);
    section.value = searchSections.some((id) => id === value) ? value : '';
    void run();
  }

  function submit() {
    const params = new URLSearchParams();
    if (input.value.trim()) params.set('q', input.value.trim().slice(0, input.maxLength));
    if (section.value) params.set('section', section.value);
    const target = location.pathname + (params.size ? `#${params}` : '');
    if (target !== location.pathname + location.search + location.hash) history.pushState(null, '', target);
    void run();
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    submit();
  });
  section.addEventListener('change', submit);
  more.addEventListener('click', async () => {
    const request = pending;
    more.disabled = true;
    try {
      await showBatch(request, true);
    } catch {
      if (request === pending) status.textContent = copy.error;
    } finally {
      more.disabled = false;
    }
  });
  window.addEventListener('popstate', loadUrl);
  loadUrl();
}
