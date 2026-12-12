"""Offline integrity checks. Python >=3.10, no external dependencies."""
import csv
import io
import json
import re
import sys
from pathlib import Path

root = Path(__file__).resolve().parents[2] / "catalogs"


def require(condition, reason):
    if not condition:
        raise ValueError(reason)


def validate(rows, prefix):
    ids = {x["id"].casefold() for x in rows}
    require(len(ids) == len(rows), "duplicate")
    for x in rows:
        require(x["url"] == "https://huggingface.co/" + prefix + x["id"], "URL")
        require(x["observed_on"] == "2026-12-12", "cut")
        if prefix == "papers/":
            require(re.fullmatch(r"\d{4}\.\d{4,5}", x["id"]) and x["title"], "paper")
            require(x["arxiv"] == "https://arxiv.org/abs/" + x["id"], "arxiv")
        else:
            require(x["publisher"] and x["updated"], "metadata")
            require(x["license"] is None or x["license"].strip(), "license")


def lineage(rows):
    by_id = {x["id"]: x for x in rows}
    for x in rows:
        seen = set()
        key = x["id"]
        while key:
            require(key in by_id, "missing parent")
            require(key not in seen, "cycle")
            seen.add(key)
            key = by_id[key]["base_model"]


def rejected(fn, expected):
    try:
        fn()
    except ValueError as exc:
        require(str(exc) == expected, str(exc))
    else:
        raise AssertionError(expected)


data = {}
for kind, prefix, count in [("model","",128), ("dataset","datasets/",33),
                            ("space","spaces/",37), ("paper","papers/",54)]:
    path = root / ("002_" + kind + "s.json")
    rows = json.loads(path.read_text(encoding="utf-8"))
    data[kind] = rows
    validate(rows, prefix)
    require(len(rows) == count, kind)
    buf = io.StringIO()
    writer = csv.DictWriter(buf, list(rows[0]), lineterminator="\n")
    writer.writeheader()
    writer.writerows(rows)
    csv_path = path.with_suffix(".csv")
    if sys.argv[1:] == ["--export"]:
        csv_path.write_bytes(buf.getvalue().encode())
    require(csv_path.read_text(encoding="utf-8") == buf.getvalue(), "CSV "+kind)

models = data["model"]
lineage(models)
sources = json.loads((root / "000C_sources.json").read_text(encoding="utf-8"))
pilot = {x["entity_id"]:x["url"] for x in sources if x["profile"] == "HF"}
require(len(pilot) == 3 and pilot == {x["id"]:x["url"] for x in models if x["pilot"]}, "pilot")
for x in models:
    if x["pilot"]:
        require(re.fullmatch("[a-f0-9]{7}", x["revision_short"]), "revision")
    if x["parameters"]:
        require(x["parameters"].endswith("M"), "scale")
        expect = float(x["parameters"][:-1])*2e6/2**30
        require(abs(x["fp16_weights_gib"]-expect) <= .005001, "weights")
    else:
        require(x["fp16_weights_gib"] is None, "unknown")
for paper in data["paper"]:
    links = [x["id"] for x in models if paper["id"] in (x["arxiv_ids"] or "").split()]
    require(links == (paper["related_models"] or "").split(), "paper link")
require(sum(x["license"] is None for x in models) == 3, "missing licenses")
require([x["id"] for x in models if x["lineage_status"] == "review_size_mismatch"] ==
        ["allenai/OLMo-2-1124-13B-Instruct-RLVR1"], "lineage review")
require(sum(bool(x["base_model"]) for x in models) == 45, "parent count")
x = models[0]
rejected(lambda: validate(models + [x], ""), "duplicate")
rejected(lambda: validate([dict(x,url="https://example.org")], ""), "URL")
rejected(lambda: lineage([dict(x,base_model="unknown")]), "missing parent")
rejected(lambda: lineage([dict(x,base_model=x["id"])]), "cycle")
rejected(lambda: validate([dict(x,license="")], ""), "license")
print("PASS 002 | 252 records | 3 pilots | 45 links | 4 CSV | 5 negative controls")
