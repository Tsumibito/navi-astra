"""Run from charter-importer with its src and tools on PYTHONPATH. No network."""
import json
import sqlite3
import sys
import tempfile
from datetime import date
from pathlib import Path
from fleet_release_snapshot import observations, classify, scan_path, load_exclusions, encode
from fleet_seasons import NEXT_DATES

report = Path(sys.argv[1]).resolve()
site = Path(__file__).resolve().parents[1]
def read(path):
    return sqlite3.connect(path.as_uri() + "?mode=ro", uri=True)

source = read(report / "fleet-2028-private/countries/offers.sqlite")
profiles = read(report / "fleet.sqlite")
raw = observations(source)
excluded = load_exclusions()
result = {}
for path in sorted((site / "public/charter/fleet/profiles").glob("*.json")):
    for uid, entry in json.loads(path.read_text()).items():
        if uid not in raw or uid in excluded or not uid.isdigit() or entry["info"].get("product") != "Bareboat":
            continue
        row = profiles.execute("SELECT data FROM catalogue_ready WHERE id=?", (uid,)).fetchone()
        if not row:
            continue
        p = json.loads(row[0])
        if (p["yacht"] != uid or not p.get("operator") or not p.get("company")
                or p["specs"].get("Product") != "Bareboat"):
            continue
        rates = {}
        bases = set()
        for day, obs in sorted(raw[uid].items()):
            if not obs or day not in NEXT_DATES:
                continue
            _, body, stamp = obs
            r = json.loads(body)
            if (not stamp or stamp > date.today().isoformat() or stamp >= day
                    or r["operator_id"] != p["operator"] or r["operator"] != p["company"]
                    or r["yacht_id"] != uid or r["base_from"] != entry["card"]["marina"]
                    or r["base_to"] != r["base_from"] or not r["base_from"]
                    or classify(r,date.fromisoformat(day),{},excluded) != "outside_index"):
                continue
            bases.add(r["base_from_id"])
            rates[day] = float(r["price"]["amount"])
        if rates and len(bases)==1:
            result[uid] = dict(base=bases.pop(),rates=rates)
if not result:
    raise ValueError("No matching offers")
with tempfile.TemporaryDirectory() as folder:
    file = Path(folder) / "season.json"
    file.write_text(encode(result))
    if scan_path(file):
        raise ValueError("Privacy scan failed")
    (site / "src/data/charter-next-season.json").write_bytes(file.read_bytes())
print(len(result),sum(len(x["rates"]) for x in result.values()),next(iter(result)))
