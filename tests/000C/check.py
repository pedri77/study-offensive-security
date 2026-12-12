"""Offline checks for the frozen 000C registry. Python 3.10+."""
import csv
import json
import sys
from collections import Counter
from copy import deepcopy
from datetime import date
from pathlib import Path
from urllib.parse import urlsplit

root = Path(__file__).resolve().parents[2]


def read(path):
    return json.loads((root / path).read_text(encoding="utf-8"))


catalog = read("tests/000A/catalog.json")
tax = read("catalogs/000B.json")
sources = read("catalogs/000C_sources.json")
terms = {t["id"] for t in tax["terms"] if t["group"] == "territory"}
tags = {e["id"]: [t for t in e["tags"] if t in terms] for e in tax["entities"]}
fields = "source_id entity_id name publisher provider_id url endpoint profile role territories reviewed_on last_panel_success scope mode cadence fields limit policy rights owner cost scheduled".split()


def require(ok, message):
    if not ok:
        raise ValueError(message)


def validate(rows):
    require(len(rows) == 34 and {x["source_id"] for x in rows} ==
            {f"SRC{i:03}" for i in range(1,35)}, "identity")
    require(len({x["url"] for x in rows}) == len(rows), "duplicate URL")
    require(Counter(x["role"] for x in rows) ==
            dict(catalog=14, citation=4, candidate=14, pending=2), "roles")
    for x in rows:
        require(set(x) == set(fields), "columns")
        for key in ("url", "endpoint", "policy"):
            if x[key] is not None:
                u = urlsplit(x[key])
                require(u.scheme == "https" and u.hostname and not u.username
                        and not u.password and not u.query, "url")
        require(x["scheduled"] is False, "schedule")
        require(x["territories"] and set(x["territories"].split()) <= terms, "territory")
        require(all(x[k] for k in ("name","publisher","scope","fields","limit",
                                   "rights","owner","cost","cadence")), "governance")
        if x["role"] == "pending":
            require(x["mode"] == "disabled" and x["reviewed_on"] is None, "pending")
        else:
            date.fromisoformat(x["reviewed_on"])
        if x["role"] != "catalog":
            require(x["endpoint"] is None and x["entity_id"] is None and
                    x["mode"] in ("manual","disabled"), "scope")
        require((x["mode"] == "browser") == bool(x["endpoint"]), "mode")
        if x["endpoint"]:
            require(date.fromisoformat(x["last_panel_success"]) <=
                    date.fromisoformat(x["reviewed_on"]), "reading")
        else:
            require(x["last_panel_success"] is None, "reading")
    by_id = {x["entity_id"]: x for x in rows if x["role"] == "catalog"}
    require(len(by_id) == len(catalog) == 14, "reconciliation")
    for e in catalog:
        x = by_id.get(e["id"])
        require(x and (x["name"],x["url"],x["endpoint"]) ==
                (e["name"],e["url"],e["api"]), "mapping")
        require(x["territories"].split() == tags[e["id"]], "tags")
        require(x["profile"] == {"GitHub":"GH","Hugging Face":"HF",
                                  "Investigación":"PAPER"}[e["source"]], "profile")
    gh = [x["provider_id"] for x in rows if x["profile"] == "GH"]
    require(len(set(gh)) == 5 and all(i.isdigit() for i in gh), "github IDs")
    require(len({x["endpoint"] for x in rows if x["endpoint"]}) == 8, "endpoints")


validate(sources)
for index, key, value, reason in [
    (1,"source_id","SRC001","identity"), (0,"territories","T99","territory"),
    (0,"endpoint","https://example.org/","mapping"), (14,"scheduled",True,"schedule"),
    (33,"mode","manual","pending"), (9,"last_panel_success","2026-12-12","reading")
]:
    bad = deepcopy(sources)
    bad[index][key] = value
    try:
        validate(bad)
    except ValueError as exc:
        require(str(exc) == reason, "unexpected rejection")
    else:
        raise RuntimeError(reason)

path = root / "catalogs/000C_sources.csv"
if sys.argv[1:] == ["--export"]:
    with path.open("w", newline="", encoding="utf-8") as out:
        writer = csv.DictWriter(out, fields, lineterminator="\n")
        writer.writeheader()
        writer.writerows(sources)
with path.open(encoding="utf-8", newline="") as stream:
    expected = [{k: "" if v is None else str(v) for k,v in x.items()} for x in sources]
    require(list(csv.DictReader(stream)) == expected, "CSV parity")
print("PASS 000C | 34 sources | 14 mapped | 8 dynamic | 6 rejections | CSV OK")
