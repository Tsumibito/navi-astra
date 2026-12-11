"""Generate review files for a language without registering public pages."""
import argparse
import importlib.util
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import urllib.request

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('locale')
parser.add_argument('language')
parser.add_argument('--limit', type=int, default=20, help='Documents and new guides per pass.')
args = parser.parse_args()
if not re.fullmatch(r'[a-z]{2}', args.locale) or args.locale in {'fr', 'de', 'en', 'ru', 'ua', 'uk'}:
    parser.error('Choose a new two-letter locale')
if not args.language.strip() or len(args.language) > 160 or not 1 <= args.limit <= 200:
    parser.error('Supply the language, preferred register and a batch limit from 1 to 200')

uri = Path(__file__).with_name('translate-editorial.py')
spec = importlib.util.spec_from_file_location('translate_editorial', uri)
assert spec and spec.loader
helper = importlib.util.module_from_spec(spec)
spec.loader.exec_module(helper)

out = Path('.astro/new-locale') / args.locale
out.mkdir(parents=True, exist_ok=True)
# Use the approved existing French interface pack as the structural template.
# Its URLs and file IDs are preserved for review when wiring the new locale.
shell = subprocess.check_output(['node', '--input-type=module', '-e', '''
import * as forms from './src/data/i18n/forms.mjs';
import * as shell from './src/data/i18n/shell.mjs';
console.log(JSON.stringify(Object.fromEntries(
  Object.entries({...forms, ...shell}).map(([key, value]) => [key, value.fr])
)));
'''], text=True)
interface = json.loads(shell)
interface['pages'] = json.loads((helper.root / 'core-fr.json').read_text())
query = urllib.request.Request('https://studio.navi.training/api/site-translations/templates',
                               headers={'Authorization': 'Bearer ' + os.environ['NAVI_TRANSLATION_TOKEN']})
with urllib.request.urlopen(query, timeout=30) as response:
    interface['emails'] = json.load(response)
fragments = {}


def extract(value, key=''):
    if isinstance(value, dict):
        return {k: extract(v, k) for k, v in value.items()}
    if isinstance(value, list):
        return [extract(v, key) for v in value]
    if isinstance(value, str) and key not in {'href', 'route', 'src', 'icon', 'id', 'slug', 'path'} and helper.pattern.search(value):
        return (str(fragments.setdefault(value, len(fragments))),)
    return value


def render(value):
    if isinstance(value, dict):
        return {k: render(v) for k, v in value.items()}
    if isinstance(value, list):
        return [render(v) for v in value]
    return translated[value[0]] if isinstance(value, tuple) else value


template = extract(interface)
translated = {}
for batch in helper.group((str(i), text) for text, i in fragments.items()):
    translated.update(helper.request(batch, (args.locale,), {args.locale: args.language})[args.locale])
(out / 'interface.json').write_text(json.dumps(render(template), ensure_ascii=False, indent=2) + '\n')

options = ['--locale', args.locale, '--language', args.language, '--output', str(out),
           '--workers', '4', '--limit', str(args.limit)]
subprocess.run([sys.executable, str(uri), *options], check=True)
subprocess.run([sys.executable, str(uri.with_name('translate-geography.py')), '--discover', *options], check=True)
