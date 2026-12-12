"""Validate 000B offline. --export regenerates derived CSVs from JSON."""
import csv
import io
import json
import sys
from copy import deepcopy
from itertools import product
from pathlib import Path

root = Path(__file__).resolve().parents[2]
base = root / "catalogs"
ref = json.loads((root / "tests/000A/catalog.json").read_text(encoding="utf-8"))
tax = json.loads((base / "000B.json").read_text(encoding="utf-8"))
fields = ["territory", "domain", "status", "reviewer", "date", "reference", "reason", "level"]


def check(ok, message):
    if not ok:
        raise ValueError(message)


def validate(data):
    terms = data["terms"]
    ids = {x["id"]: x["group"] for x in terms}
    check(len(ids) == len(terms), "duplicate term")
    check(all(set(t) == {"group", "id", "label", "definition"} and
              all(v.strip() for v in t.values()) for t in terms), "term fields")
    expected = {}
    for group, prefix, count in [
        ("territory","T",20), ("domain","D",30), ("model","M",9),
        ("agent","A",5), ("dataset","S",5), ("relation","R",5), ("confidence","C",5)
    ]:
        expected.update({f"{prefix}{i:02}": group for i in range(1, count+1)})
    expected.update({f"E{i}": "evidence" for i in range(6)})
    expected.update({c: "coverage" for c in "UNYX"})
    check(ids == expected, "vocabulary")
    kinds = {"GitHub": "project", "Hugging Face": "model", "Investigación": "paper"}
    entities = data["entities"]
    check(len(entities) == len(ref) == 14 and
          {e["id"]: e["kind"] for e in entities} ==
          {e["id"]: kinds[e["source"]] for e in ref}, "entity mismatch")
    for e in entities:
        tags = e["tags"]
        check(len(tags) == len(set(tags)), "duplicate tag")
        check(all(ids.get(k) in {"territory", "domain", e["kind"]} for k in tags),
              "invalid tag")
        check(any(ids[k] == "territory" for k in tags), "missing territory")
    return sorted(product(sorted(k for k in ids if ids[k] == "territory"),
                          sorted(k for k in ids if ids[k] == "domain")))


def matrix(rows, pairs):
    check(len(rows) == len(pairs) == 600 and
          sorted((r["territory"], r["domain"]) for r in rows) == pairs, "grid")
    for row in rows:
        check(set(row) == set(fields), "columns")
        check(row["status"] == "U" and all(row[k] == "" for k in fields[3:]),
              "unreviewed baseline")


def export(name, headers, rows):
    stream = io.StringIO()
    writer = csv.DictWriter(stream, headers, lineterminator="\n")
    writer.writeheader()
    writer.writerows(rows)
    path = base / name
    if sys.argv[1:] == ["--export"]:
        path.write_bytes(stream.getvalue().encode())
    check(path.read_text(encoding="utf-8") == stream.getvalue(), "CSV mismatch " + name)


def reject(call, reason):
    try:
        call()
    except ValueError as exc:
        check(str(exc) == reason, "unexpected rejection")
        return
    raise RuntimeError(reason)


pairs = validate(tax)
rows = [dict.fromkeys(fields, "") for _ in pairs]
for row, (t, d) in zip(rows, pairs):
    row.update(territory=t, domain=d, status="U")
matrix(rows, pairs)
bad = deepcopy(tax)
bad["terms"].append(bad["terms"][0])
reject(lambda: validate(bad), "duplicate term")
bad = deepcopy(tax)
bad["entities"][0]["tags"].append("D99")
reject(lambda: validate(bad), "invalid tag")
reject(lambda: matrix(rows[:-1], pairs), "grid")
reject(lambda: matrix(rows[:-1] + rows[:1], pairs), "grid")
reject(lambda: matrix([dict(rows[0], status="Y")] + rows[1:], pairs), "unreviewed baseline")
export("000B_terms.csv", ["group", "id", "label", "definition"], tax["terms"])
export("000B_matrix.csv", fields, rows)
print("PASS 000B | 89 terms | 14 entities | 600 unique U | 5 negative controls")
