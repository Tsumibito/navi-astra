#!/usr/bin/env python3
"""Build FR/DE visible-copy dictionaries from rendered English geography pages.

Run from the Astro project root. Supply canonical English URL paths, e.g.:
  python scripts/translate-geography.py /en/sailing-regions/ ...
"""
from __future__ import annotations

import argparse
import importlib.util
import json
import re
import sys
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path
from typing import Any
from bs4 import BeautifulSoup, Comment, Doctype

ROOT = Path(__file__).resolve().parents[1]
ATTRS = (
    'alt', 'title', 'aria-label', 'data-loading', 'data-failure',
    'data-map-detail-label',
)
JSONLD_KEYS = {'name', 'headline', 'description', 'caption'}


def canonical(path: str) -> str:
    if not path.startswith('/'):
        raise ValueError(f'Expected canonical URL path beginning with /: {path}')
    if not path.endswith('/'):
        path += '/'
    if not path.startswith('/en/'):
        raise ValueError(f'Expected English URL path beginning /en/: {path}')
    return path


def add_string(value: Any, strings: set[str]) -> None:
    if isinstance(value, str):
        value = value.strip()
        if value:
            strings.add(value)


def jsonld_strings(obj: Any, strings: set[str]) -> None:
    if isinstance(obj, dict):
        for key, value in obj.items():
            if key in JSONLD_KEYS:
                if isinstance(value, str):
                    add_string(value, strings)
                elif isinstance(value, list):
                    for item in value:
                        if isinstance(item, str):
                            add_string(item, strings)
                        else:
                            jsonld_strings(item, strings)
                elif isinstance(value, dict):
                    jsonld_strings(value, strings)
            else:
                jsonld_strings(value, strings)
    elif isinstance(obj, list):
        for item in obj:
            jsonld_strings(item, strings)


def copy_json(value: Any, strings: set[str]) -> None:
    if isinstance(value, str):
        add_string(value, strings)
    elif isinstance(value, list):
        for item in value:
            copy_json(item, strings)
    elif isinstance(value, dict):
        for item in value.values():
            copy_json(item, strings)


def extract(path: str) -> set[str]:
    html_path = ROOT / 'dist' / path.lstrip('/') / 'index.html'
    if not html_path.is_file():
        raise FileNotFoundError(f'No rendered page for {path}: {html_path}')
    soup = BeautifulSoup(html_path.read_text(encoding='utf-8'), 'html.parser')
    region = soup.select_one('.geo-page')
    if region is None:
        raise ValueError(f'{path} does not contain .geo-page')
    strings: set[str] = set()

    # Rendered visible text; keep <noscript> text and omit executable/style source.
    for node in region.find_all(string=True):
        if isinstance(node, (Comment, Doctype)):
            continue
        if node.parent and node.parent.name in {'script', 'style', 'svg', 'path'}:
            continue
        add_string(str(node), strings)

    for tag in region.find_all(True):
        for attr in ATTRS:
            if tag.has_attr(attr):
                value = tag.get(attr)
                if isinstance(value, list):
                    for item in value:
                        add_string(item, strings)
                else:
                    add_string(value, strings)
        if tag.has_attr('data-copy'):
            raw = tag.get('data-copy')
            try:
                copy_json(json.loads(raw), strings)
            except (TypeError, json.JSONDecodeError) as exc:
                raise ValueError(f'Invalid data-copy JSON in {path}') from exc

    if soup.title:
        add_string(soup.title.get_text(' ', strip=True), strings)
    for meta in soup.find_all('meta'):
        name = (meta.get('name') or '').lower()
        prop = (meta.get('property') or '').lower()
        if name == 'description' or prop == 'og:image:alt':
            add_string(meta.get('content'), strings)

    for tag in soup.find_all('script', attrs={'type': 'application/ld+json'}):
        try:
            jsonld_strings(json.loads(tag.string or tag.get_text()), strings)
        except json.JSONDecodeError:
            print(f'Warning: ignored malformed JSON-LD in {path}', file=sys.stderr)
    return strings


def load_helper():
    helper_path = ROOT / 'scripts' / 'translate-editorial.py'
    spec = importlib.util.spec_from_file_location('translate_editorial', helper_path)
    assert spec and spec.loader
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def discover():
    dist = ROOT / 'dist'
    for section in ('sailing-regions', 'greece-sailing', 'yacht-charter', 'yacht-routes'):
        for file in sorted((dist / 'en' / section).rglob('index.html')):
            if b'class="geo-page' in file.read_bytes():
                yield '/' + file.parent.relative_to(dist).as_posix() + '/'


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('paths', nargs='*', help='Canonical English URL paths')
    parser.add_argument('--workers', type=int, default=16)
    parser.add_argument('--discover', action='store_true', help='Find rendered English geography routes.')
    parser.add_argument('--limit', type=int, default=20, help='Maximum additional routes per run.')
    helper = load_helper()
    helper.target_options(parser)
    args = parser.parse_args()
    targets, descriptions = helper.target_settings(args)
    if not args.paths and not args.discover:
        parser.error('specify English paths or --discover')
    requested_paths = [canonical(path) for path in args.paths]
    if args.discover:
        requested_paths.extend(discover())
    previous = {}
    for lang in targets:
        target = args.output / f'geography-{lang}.json'
        previous[lang] = json.loads(target.read_text(encoding='utf-8')) if target.exists() else {'pages': [], 'copy': {}}
    paths = list(dict.fromkeys(canonical(path) for lang in targets for path in previous[lang].get('pages', [])
                              if (ROOT / 'dist' / path.lstrip('/') / 'index.html').is_file()))
    new_paths = sorted(set(requested_paths) - set(paths), key=lambda path: (path.count('/'), path))
    paths.extend(new_paths[:max(1, args.limit)])
    all_strings: set[str] = set()
    for path in paths:
        page_strings = extract(path)
        all_strings.update(page_strings)
        print(f'{path}: {len(page_strings)} source strings', flush=True)

    translated: dict[str, dict[str, str]] = {
        lang: {source: value for source, value in previous[lang].get('copy', {}).items()
               if source in all_strings and isinstance(value, str) and value.strip()}
        for lang in targets
    }
    eligible = sorted(
        s for s in all_strings
        if helper.pattern.search(s) and not re.fullmatch(r'https?://\S+', s.strip())
        and any(s not in translated[lang] for lang in targets)
    )
    print(f'{len(paths)} pages; {len(all_strings)} strings; translating {len(eligible)} unique strings', flush=True)

    batches = [(lang, batch) for lang in targets for batch in helper.group(
        (str(index), value) for index, value in enumerate(eligible) if value not in translated[lang])]
    with ThreadPoolExecutor(max_workers=args.workers) as pool:
        futures = {pool.submit(helper.request, batch, (lang,), descriptions): (lang, batch)
                   for lang, batch in batches}
        for number, future in enumerate(as_completed(futures), 1):
            lang, batch = futures[future]
            result = future.result()[lang]
            for key, original in batch.items():
                translated[lang][original] = result[key]
            if number % 25 == 0:
                print(f'{number}/{len(batches)} translation batches complete', flush=True)

    for lang in targets:
        missing = [s for s in all_strings if helper.pattern.search(s) and not re.fullmatch(r'https?://\S+', s.strip()) and s not in translated[lang]]
        if missing:
            raise RuntimeError(f'{lang} is missing {len(missing)} translations')
        output = {'pages': paths, 'copy': {source: translated[lang][source] for source in sorted(translated[lang]) if source in all_strings}}
        target = args.output / f'geography-{lang}.json'
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(json.dumps(output, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
        print(f'Wrote {target.name} ({len(output["copy"])} strings)', flush=True)


if __name__ == '__main__':
    main()
