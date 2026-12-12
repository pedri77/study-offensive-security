"""Offline reconciliation for 003. Python 3.10+."""
import csv
import io
import json
import sys
from decimal import Decimal
from pathlib import Path

root = Path(__file__).resolve().parents[2]
doc = (root / "docs/003_AI_SECURITY_OBSERVATORY_FRONTIER_MODELS_INTELLIGENCE.md").read_text(encoding="utf-8")


def check(ok, label):
    if not ok:
        raise ValueError(label)


def load(kind, n):
    path = root / ("catalogs/003_" + kind + ".json")
    rows = json.loads(path.read_text(encoding="utf-8"))
    check(len(rows) == n, kind)
    out = io.StringIO()
    writer = csv.DictWriter(out, list(rows[0]), lineterminator="\n")
    writer.writeheader()
    writer.writerows(rows)
    target = path.with_suffix(".csv")
    if sys.argv[1:] == ["--export"]:
        target.write_bytes(out.getvalue().encode())
    check(target.read_text(encoding="utf-8") == out.getvalue(), "CSV")
    for x in rows:
        check(x["url"].startswith("https://") and x["url"] in doc, "source")
        check(x["observed_on"] == "2026-12-12", "cut")
    return rows


rows = load("frontier", 20)
ids = {r["id"] for r in rows}
check(len(ids) == 20 and len({r["vendor"] for r in rows}) == 14, "identity")
prices = 0
for r in rows:
    a,b,c = (r[k] for k in ("usd_input_m","usd_output_m","usd_example"))
    check(r["id"] in doc, "name")
    if a is None:
        check(b is None and c is None, "missing")
    else:
        check(min(a,b) >= 0 and Decimal(str(a))/10 + Decimal(str(b))/100 == Decimal(str(c)), "cost")
        prices += 1
check(prices == 9, "prices")
lat = load("latency", 5)
check(len({(r["model"],r["mode"],r["endpoint"]) for r in lat})==5, "latency IDs")
check(all(r["model"] in ids and r["seconds"] > 0 for r in lat), "latency")
ev = load("evidence", 6)
check({x["origin"] for x in ev} == {"Externa","Fabricante"}, "origin")
check(all(x["result"] in doc and x["limit"] in doc for x in ev), "evidence")
print("PASS 003 | 20 models | 14 vendors | 9 prices | 5 latency | 6 evidence")
