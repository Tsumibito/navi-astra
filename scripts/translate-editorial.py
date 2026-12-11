from pathlib import Path
import argparse
from concurrent.futures import ThreadPoolExecutor
import hashlib, json, os, re, time, unicodedata, urllib.error, urllib.request
from copy import deepcopy
from bs4 import BeautifulSoup, NavigableString, Comment, Doctype

root = Path('src/data/i18n')

LANGUAGES = {'fr': 'French (France), using vous', 'de': 'German (Germany), using Sie'}
languages = tuple(LANGUAGES)
pattern = re.compile(r'[A-Za-z\u00c0-\u024f\u0400-\u04ff]')
markdown_urls = re.compile(r'\]\(([^\s)]+)')

def group(fields):
    current = {}
    size = 0
    for key, value in fields:
        if current and (size + len(value) > 4300 or len(current) == 48):
            yield current
            current = {}
            size = 0
        current[key] = value
        size += len(value)
    if current:
        yield current

def studio_translation_url(path=''):
    origin = os.environ.get('NAVI_TRANSLATION_ORIGIN', 'https://studio.navi.training').rstrip('/')
    if origin != 'https://studio.navi.training' and not re.fullmatch(r'http://127\.0\.0\.1:[0-9]{1,5}', origin):
        raise ValueError('Translation origin must be Studio or an explicit loopback service')
    return origin + '/api/site-translations' + path


def request(fields, targets=languages, descriptions=LANGUAGES):
    result = {}
    for locale in targets:
        payload = {'locale': locale, 'language': descriptions[locale], 'fragments': fields}
        headers = {'Authorization': 'Bearer ' + os.environ['NAVI_TRANSLATION_TOKEN'], 'Content-Type': 'application/json'}
        query = urllib.request.Request(studio_translation_url(),
                                       data=json.dumps(payload).encode(), headers=headers)
        for attempt in range(2):
            try:
                with urllib.request.urlopen(query, timeout=250) as response:
                    translated = json.load(response)
                if set(translated) != set(fields):
                    raise ValueError('fragment count mismatch')
                result[locale] = translated
                break
            except OSError as error:
                if isinstance(error, urllib.error.HTTPError) and error.code == 422 and len(fields) > 1:
                    items = list(fields.items())
                    middle = len(items)//2
                    left = request(dict(items[:middle]), (locale,), descriptions)
                    right = request(dict(items[middle:]), (locale,), descriptions)
                    result[locale] = left[locale] | right[locale]
                    break
                if isinstance(error, urllib.error.HTTPError) and error.code not in (408, 429, 500, 502, 503, 504):
                    raise
                if attempt:
                    raise
                time.sleep(2**attempt)
    return result


def target_options(parser):
    parser.add_argument('--locale', action='append', help='Target locale code, defaults to fr and de.')
    parser.add_argument('--language', help='Language and editorial register for an unpublished locale.')
    parser.add_argument('--output', type=Path, default=root)


def target_settings(options):
    codes = tuple(dict.fromkeys(options.locale or languages))
    names = dict(LANGUAGES)
    if any(not re.fullmatch(r'[a-z]{2}', code) or code in ('en', 'ru', 'uk', 'ua') for code in codes):
        raise ValueError('invalid target locale')
    if set(codes) - names.keys():
        if len(codes) != 1 or not options.language or options.output.resolve() == root.resolve():
            raise ValueError('new locale requires one --locale, --language and a separate --output')
        names[codes[0]] = options.language
    return codes, names


def prepare(record, term=False):
    fields = []
    changes = []
    def add(value, assign):
        if isinstance(value, str) and pattern.search(value) and not re.fullmatch(r'https?://\S+', value.strip()):
            key = str(len(fields))
            fields.append((key,value))
            changes.append((key,assign))
    def html_field(data, assign):
        original = data.get('filtered') or data.get('html') or ''
        # A plain-text-only export is uncommon, but preserve it if present.
        if not original and data.get('text'):
            from html import escape
            original = '<p>' + escape(data['text']) + '</p>'
        template = BeautifulSoup(original, 'html.parser')
        operations = []
        def item(value, descriptor):
            add(value, lambda _, translated: descriptor.__setitem__(1, translated))
            operations.append(descriptor)
        nodes = [n for n in template.find_all(string=True) if not isinstance(n,(Comment,Doctype)) and n.parent.name not in ('script','style','pre','code')]
        for index,node in enumerate(nodes):
            if node.strip():
                item(str(node).strip(), [('text',index),None])
        for index,tag in enumerate(template.find_all(True)):
            for attr in ('alt','title','aria-label'):
                if tag.get(attr):
                    item(tag[attr], [('attribute',index,attr),None])
        def build():
            parsed = BeautifulSoup(original, 'html.parser')
            elements = parsed.find_all(True)
            text_nodes = [n for n in parsed.find_all(string=True) if not isinstance(n,(Comment,Doctype)) and n.parent.name not in ('script','style','pre','code')]
            for descriptor, value in operations:
                if value is None:
                    continue
                kind,index,*attribute = descriptor
                if kind == 'text':
                    node = text_nodes[index]
                    match = re.fullmatch(r'(\s*)(.*?)(\s*)',str(node),re.S)
                    node.replace_with(NavigableString(match[1]+value.strip()+match[3]))
                else:
                    elements[index][attribute[0]] = value
            rendered = str(parsed)
            return {'format':'markdown','html':rendered,'filtered':rendered,'text':parsed.get_text(' ',strip=True)}
        finals.append((assign, build))
    finals = []
    text_keys = ('term','definition','usageNotes','imageAlt','seoTitle','seoDescription') if term else ('name','summary','imageAlt','position','bioSummary')
    for key in text_keys:
        add(record.get(key), lambda row,v,k=key: row.__setitem__(k,v))
    if term:
        for index, paragraph in enumerate((record.get('content') or '').split('\n\n')):
            add(paragraph, lambda row,v,i=index: row['_paragraphs'].__setitem__(i,v))
        for index, value in enumerate(record.get('aliases') or []):
            add(value, lambda row,v,i=index: row['aliases'].__setitem__(i,v))
    else:
        for key in ('title','meta_description','focus_keyphrase','link_keywords'):
            add((record.get('seo') or {}).get(key), lambda row,v,k=key: row['seo'].__setitem__(k,v))
        for key in ('content','bio'):
            if isinstance(record.get(key),dict):
                html_field(record[key], lambda row,v,k=key: row.__setitem__(k,v))
    for index, faq in enumerate(record.get('faqs') or []):
        add(faq.get('question'),lambda row,v,i=index: row['faqs'][i].__setitem__('question',v))
        answer = faq.get('answer')
        assign = lambda row,v,i=index: row['faqs'][i].__setitem__('answer',v)
        if isinstance(answer,dict):
            html_field(answer,assign)
        else:
            add(answer,assign)
    return fields,changes,finals

def source_version(record):
    serialized = json.dumps(record, sort_keys=True, ensure_ascii=False)
    return hashlib.sha256(serialized.encode()).hexdigest()

def material_key(row):
    if 'canonicalKey' in row:
        return ('term', row['canonicalKey'])
    return (row['kind'], row['id'])


def source_editions(snapshot):
    entries = [row for row in snapshot['entries'] if row['kind'] in {'post', 'tag', 'author', 'team'}]
    terms = snapshot['encyclopedia']
    selected = {}
    for locale in ('en', 'uk', 'ua', 'ru'):
        for rows, term in ((entries, False), (terms, True)):
            for row in rows:
                if row['locale'] == locale:
                    selected.setdefault(material_key(row), (row, term))
    return list(selected.values())


def main():
    parser = argparse.ArgumentParser(description='Translate public approved editorial exports from the Astro project root.')
    parser.add_argument('--workers', type=int, default=12)
    parser.add_argument('--limit', type=int, default=20, help='Maximum changed documents in one run.')
    target_options(parser)
    options = parser.parse_args()
    targets, descriptions = target_settings(options)
    options.output.mkdir(parents=True, exist_ok=True)
    source = json.loads(Path('src/data/payload-content.json').read_text())
    approved = {lang: {} for lang in targets}
    for lang in targets:
        guides = root / f'editorial-{lang}.json'
        if guides.exists():
            approved[lang].update({v['source']: v['slug'] for v in json.loads(guides.read_text())})
    existing = {lang: {} for lang in targets}
    for lang in targets:
        path = options.output / f'translated-editorial-{lang}.json'
        if path.exists():
            edition = json.loads(path.read_text())
            for row in edition['entries'] + edition['encyclopedia']:
                approved[lang][row['sourceRoute']] = row['route'].split('/')[3]
                existing[lang][material_key(row)] = row
    wanted = source_editions(source)
    keys = {row['route']: material_key(row) for row, _ in wanted}
    versions = {row['route']: source_version(row) for row, _ in wanted}

    def current(lang, route):
        return existing[lang].get(keys[route], {}).get('sourceVersion') == versions[route]

    wanted.sort(key=lambda item: 0 if all(material_key(item[0]) not in existing[lang] for lang in targets) else 1)
    changes = [(row, term) for row, term in wanted if not all(current(lang, row['route']) for lang in targets)]
    prepared = [(row, term, *prepare(row, term)) for row, term in changes[:max(1, options.limit)]]
    tasks = [(r['route'],part) for r,t,f,c,b in prepared for part in group(f)]
    out = {}
    failures = set()
    print(f'{len(wanted)} documents, {len(tasks)} requests',flush=True)
    with ThreadPoolExecutor(max_workers=options.workers) as pool:
        from concurrent.futures import as_completed
        futures = {pool.submit(request, part, tuple(lang for lang in targets if not current(lang, route)), descriptions): route
                   for route, part in tasks}
        for n,f in enumerate(as_completed(futures),1):
            route = futures[f]
            try:
                translated = f.result()
                if route not in out:
                    out[route] = {l:{} for l in targets}
                for lang, values in translated.items():
                    out[route][lang].update(values)
            except Exception as e:
                failures.add(route)
                print('FAILED',route,type(e).__name__,getattr(e,'code',''),flush=True)
            if n % 25 == 0:
                print(f'{n}/{len(tasks)} requests',flush=True)
    if not prepared:
        print('The current source is fully translated.', flush=True)
        return
    generated = {row['route']: (fields, changes, finals) for row, _, fields, changes, finals in prepared}
    for lang in targets:
        entries, terms = [], []
        used = {f'/{lang}/{en.split("/")[2]}/{slug}/' for en,slug in approved[lang].items()}
        for original, term in wanted:
            route = original['route']
            if current(lang, route) or route not in generated or route in failures:
                previous = existing[lang].get(keys[route])
                if previous:
                    (terms if term else entries).append(previous)
                continue
            fields, changes, finals = generated[route]
            row = deepcopy(original)
            if term:
                row['_paragraphs'] = (row.get('content') or '').split('\n\n')
            for key,assign in changes:
                assign(row, out[original['route']][lang][key])
            for assign,build in finals:
                assign(row,build())
            if term:
                row['content'] = '\n\n'.join(row.pop('_paragraphs'))
            row['locale'] = lang
            row['sourceRoute'] = original['route']
            row['sourceVersion'] = versions[route]
            section = original['route'].split('/')[2]
            previous = existing[lang].get(keys[route])
            slug = previous['route'].split('/')[3] if previous else approved[lang].get(route)
            if not slug:
                title = (row.get('term') or row.get('name') or '').lower().replace('ß','ss').replace('œ','oe').replace('æ','ae')
                slug = re.sub(r'[^a-z0-9]+','-',unicodedata.normalize('NFKD',title).encode('ascii','ignore').decode()).strip('-')
                slug = '-'.join(slug[:100].rsplit('-',1)[:1]) if len(slug)>100 else slug
                slug = slug or original['route'].strip('/').rsplit('/',1)[-1]
                if f'/{lang}/{section}/{slug}/' in used:
                    slug += f"-{row['id']}"
            row['route'] = f'/{lang}/{section}/{slug}/'
            used.add(row['route'])
            # Related documents are resolved from the shared registry at rendering time.
            if not term:
                row['tags'] = [{'value': {'id': tag['value']['id']}} for tag in row.get('tags') or []
                               if isinstance(tag.get('value'), dict) and 'id' in tag['value']]
                row['authors'] = [{'value': {'id': author['value']['id'], 'name': author['value']['name']}}
                                  for author in row.get('authors') or []
                                  if isinstance(author.get('value'), dict) and {'id', 'name'} <= author['value'].keys()]
                if row.get('seo'):
                    row['seo']['json_ld'] = None
            (terms if term else entries).append(row)
        path = options.output / f'translated-editorial-{lang}.json'
        print(lang, len(entries), len(terms), flush=True)
        path.write_text(json.dumps({'entries': entries, 'encyclopedia': terms}, indent=2, ensure_ascii=False) + '\n')
    if failures:
        raise SystemExit('Some documents failed. Existing editions were retained for retry.')

if __name__ == '__main__':
    main()
