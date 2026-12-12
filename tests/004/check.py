"""Offline acceptance of 004. Python >= 3.10."""
import csv
import io
import json
import sys
from pathlib import Path

root = Path(__file__).resolve().parents[2] / "catalogs"


def require(ok, msg):
    if not ok:
        raise ValueError(msg)


def read(name):
    return json.loads((root / (name+".json")).read_text(encoding="utf-8"))


def parity(name, rows):
    buf = io.StringIO()
    out = csv.DictWriter(buf, list(rows[0]), lineterminator="\n")
    out.writeheader()
    out.writerows(rows)
    path = root / (name + ".csv")
    if sys.argv[1:] == ["--export"]:
        path.write_bytes(buf.getvalue().encode())
    require(path.read_text(encoding="utf-8") == buf.getvalue(), "CSV")


def validate(rows, edges):
    nodes = {r["id"]:r for r in rows}
    require(len(nodes) == len(rows), "duplicate ID")
    graph = {key: set() for key in nodes}
    for e in edges:
        c,p = e["child"],e["parent"]
        require(c in nodes and p and p != c, "endpoint")
        require(e["url"] == nodes[c]["url"], "source")
        require(e["method"] in {"teacher","merge","finetune","quantized"}, "method")
        require(e["status"] in {"declared","review","external"}, "status")
        require((p not in nodes) == (e["status"] == "external"), "unknown parent")
        require(p not in graph[c], "duplicate edge")
        graph[c].add(p)
    done = set()

    def visit(key, path):
        require(key not in path, "cycle")
        if key in done:
            return
        for parent in graph.get(key, ()):
            visit(parent, path | {key})
        done.add(key)

    for node in graph:
        visit(node, set())
    return graph


def negative(rows, edges, expected):
    try:
        validate(rows, edges)
    except ValueError as exc:
        require(str(exc) == expected, str(exc))
    else:
        raise AssertionError(expected)


old = read("002_models")
new = read("004_models")
edges = read("004_lineage")
models = old + new
graph = validate(models,edges)
require(len(new)==25 and len(graph)==153 and len(edges)==60, "counts")
require(sum(bool(x) for x in graph.values())==58, "children")
require(sum(len(x)>1 for x in graph.values())==2, "multiple parents")
require(sum(e["status"]=="review" for e in edges)==6, "review")
require(sum(e["status"]=="external" for e in edges)==1, "external")
for m in models:
    for tag in (m.get("lineage_tags") or "").split():
        if ":" in tag:
            method, parent = tag.split(":",1)
            require(any(e["child"]==m["id"] and e["parent"]==parent and
                        e["method"]==method for e in edges), "tag")
for m in new:
    require(m["url"]=="https://huggingface.co/"+m["id"], "URL")
    if m["parameters"]:
        require(abs(float(m["parameters"][:-1])*2e6/2**30-m["fp16_weights_gib"])<.00501, "FP16")
    else:
        require(m["fp16_weights_gib"] is None, "absent")
e = edges[0]
by_id = {m["id"]:m for m in models}
reverse = dict(e, child=e["parent"], parent=e["child"], url=by_id[e["parent"]]["url"])
negative(models, edges+[reverse], "cycle")
negative(models, edges+[e], "duplicate edge")
negative(models, [dict(e,parent="absent")], "unknown parent")
negative(models, [dict(e,parent=e["child"])], "endpoint")
negative(models+[models[0]], edges, "duplicate ID")
parity("004_models", new)
parity("004_lineage", edges)
print("PASS 004 | 153 models | 60 edges | 2 merges | 6 review | 1 external | 5 negatives")
