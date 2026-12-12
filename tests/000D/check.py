"""Generate and validate 000D. Offline, Python 3.10+."""
import csv
import io
import json
import math
import sys
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
CAT = ROOT / "catalogs"
SPEC = CAT / "000D_kpis.json"
DOC = ROOT / "docs/000D_AI_SECURITY_OBSERVATORY_MASTER_KPI_DICTIONARY.md"


def require(ok, msg):
    if not ok:
        raise ValueError(msg)


def number(x):
    require(type(x) in (float, int) and math.isfinite(x) and x >= 0, "number")
    return x


def ratio(a, b, bounded=True):
    if a is None or b is None:
        return None
    number(a)
    if not number(b):
        return None
    require(not bounded or a <= b, "subset")
    return a / b


def delta(current, base, days):
    require(days in (7, 30, 90, 365), "window")
    return None if current is None or base is None else number(current) - number(base)


def quantile(values, p):
    require(p in (50, 95), "percentile")
    if not values:
        return None
    return sorted(map(number, values))[math.ceil(len(values)*p/100)-1]


def fresh(last, now, hours):
    if None in (last, now, hours):
        return None
    require(last.tzinfo and now.tzinfo and number(hours) > 0 and last <= now, "date")
    return (now-last).total_seconds() <= 7200*hours


def compatible(a, b):
    keys = ("metric", "benchmark_version", "split", "unit", "assistance", "tools",
            "harness", "budget", "environment", "success_rule", "trials", "window")
    if a.get("metric") == "EXP02":
        keys += ("k",)
        for record in (a, b):
            k, trials = record.get("k"), record.get("trials")
            if type(k) is not int or type(trials) is not int or not 1 <= k <= trials:
                return False
    return all(a.get(key) not in (None, "", "unknown") and a[key] == b.get(key)
               for key in keys)


def payback(investment, saving):
    if investment is None or saving is None:
        return None
    number(investment)
    require(type(saving) in (int, float) and math.isfinite(saving), "saving")
    return investment/saving if saving > 0 else None


def tests():
    require(ratio(0, 3) == 0 and ratio(0, 0) is None and ratio(2, None) is None, "zero")
    require(ratio(120, 4, False) == 30, "cost")
    require(delta(4, 6, 7) == -2 and delta(4, None, 90) is None, "delta")
    require(quantile(range(1,21), 95) == 19 and quantile([2,1], 50) == 1, "rank")
    require(quantile([], 95) is None, "empty")
    t = datetime(2026,1,1,tzinfo=timezone.utc)
    require(fresh(t, t.replace(day=3), 24) and not fresh(t, t.replace(day=4), 24), "age")
    require(fresh(None, t, 24) is None and fresh(t, t, None) is None, "missing")
    require(payback(1200, 100) == 12 and payback(20, -1) is None and
            payback(20, 0) is None, "payback")
    for action in (lambda: ratio(4,3), lambda: ratio(-1,4), lambda: number(float("nan")),
                   lambda: fresh(t.replace(day=2),t,24), lambda: delta(1,2,8)):
        try:
            action()
        except ValueError:
            continue
        raise ValueError("invalid input accepted")
    a = dict(metric="EXP02", benchmark_version="v1", split="test", unit="case",
             assistance="none", tools="none", harness="v1", budget=10, environment="lab",
             success_rule="complete", trials=30, window="batch", k=12)
    require(compatible(a,a), "cohort")
    for key, value in (("k",1),("k",31),("assistance","guided"),("budget",None),
                       ("window","week"),("split","train"),("unit","attempt")):
        require(not compatible(a,dict(a, **{key:value})), "comparison "+key)


def baseline():
    sources = json.loads((CAT / "000C_sources.json").read_text(encoding="utf-8"))
    with (CAT / "000B_matrix.csv").open(encoding="utf-8", newline="") as stream:
        matrix = list(csv.DictReader(stream))
    y, n, x = [sum(r["status"] == s for r in matrix) for s in "YNX"]
    values = dict(COV01=ratio(y+n+x,len(matrix)), COV02=ratio(y,y+n),
                  DAT01=sum(s["role"]=="catalog" for s in sources),
                  DAT02=sum(bool(s["endpoint"]) for s in sources),
                  DAT03=sum(s["scheduled"] for s in sources))
    require(values == dict(COV01=0,COV02=None,DAT01=14,DAT02=8,DAT03=0), "baseline")
    return values


def main():
    rows = json.loads(SPEC.read_text(encoding="utf-8"))
    ids = {r["id"] for r in rows}
    require(len(ids) == len(rows) and set(baseline()) <= ids, "IDs")
    require({k[:3] for k in ids} == set("EXP AGT EVI ACT HWX ECO COV DAT".split()), "groups")
    headers = "id label formula unit window source threshold".split()
    out = io.StringIO()
    writer = csv.DictWriter(out, headers, lineterminator="\n")
    writer.writeheader()
    doc = DOC.read_text(encoding="utf-8")
    for r in rows:
        require(set(r)==set(headers) and all(v.strip() for v in r.values()), "fields")
        require("| "+" | ".join(r[k] for k in headers)+" |" in doc, r["id"])
        writer.writerow(r)
    path = CAT / "000D_kpis.csv"
    if sys.argv[1:] == ["--export"]:
        path.write_bytes(out.getvalue().encode())
    require(path.read_text(encoding="utf-8") == out.getvalue(), "CSV parity")
    tests()
    print("PASS 000D",len(rows),"KPIs",baseline())


if __name__ == "__main__":
    main()
