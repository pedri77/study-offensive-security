"""Offline reconciliation and transition tests. Python 3.10+."""
import csv
import io
import json
import re
import sys
from datetime import datetime
from pathlib import Path

root = Path(__file__).resolve().parents[2] / "catalogs"


def load(name):
    return json.loads((root / name).read_text(encoding="utf-8"))


def check(ok, reason):
    if not ok:
        raise ValueError(reason)


def reconcile(last, incoming):
    if incoming is None:
        return dict(last), "stale"
    check(incoming["github_id"] == last["github_id"], "identity")
    events = []
    for field in ("repository", "archived", "commit"):
        if incoming[field] != last[field]:
            events.append(field)
    return dict(incoming), "+".join(events) or "unchanged"


def validate(rows):
    ids = {x["github_id"] for x in rows}
    check(len(ids) == len(rows) == 124, "duplicate or missing ID")
    check(len({x["repository"].lower() for x in rows}) == len(ids), "duplicate slug")
    check(len({x["owner"] for x in rows}) == 100, "owners")
    tax = load("000B.json")
    terms = {x["id"] for x in tax["terms"]}
    tags = {x["id"]: set(x["tags"]) for x in tax["entities"]}
    seeds = {x["provider_id"]: x["entity_id"] for x in load("000C_sources.json")
             if x["profile"] == "GH"}
    check({x["github_id"]: x["repository"] for x in rows if x["seed"]} == seeds, "seeds")
    for x in rows:
        check(x["github_id"].isdigit() and type(x["archived"]) is bool, "metadata")
        check(x["url"] == "https://github.com/" + x["repository"] and
              x["repository"].split("/")[0] == x["owner"], "owner")
        check(re.fullmatch("[0-9a-f]{40}", x["commit"]) and
              x["revision_url"] == x["url"]+"/commit/"+x["commit"], "revision")
        dt = datetime.fromisoformat(x["commit_at"].replace("Z","+00:00"))
        check(dt.tzinfo and dt.date().isoformat() <= x["observed_on"], "date")
        for field in ("license_url", "readme_url"):
            if x[field]:
                check(x[field].startswith(x["url"]+"/blob/"+x["commit"]+"/"), "file")
        t = set(x["territories"].split())
        check("T01" in t and t <= terms and x["domain_candidate"] in terms and
              x["domain_candidate"].startswith("D"), "taxonomy")
        if x["seed"]:
            check(t == tags[x["repository"]], "seed tags")
    manifests = load("001_python.json")
    check(len(manifests) == 5 and {m["github_id"] for m in manifests} == set(seeds), "manifest IDs")
    for m in manifests:
        r = next(x for x in rows if x["github_id"] == m["github_id"])
        check(m["url"] == r["url"]+"/blob/"+r["commit"]+"/pyproject.toml", "manifest URL")
        check(m["dependencies"] and m["python"], "manifest content")
    check(sum(len(m["dependencies"]) for m in manifests) == 161, "requirements")


rows = load("001_github.json")
validate(rows)
for r in rows[:5]:
    check(r["seed"], "pilot")
    check(reconcile(r, r)[1] == "unchanged", "replay")
    check(reconcile(r, None) == (r, "stale"), "missing")
    check(reconcile(r, dict(r, repository="fixture/renamed"))[1] == "repository", "rename")
    check(reconcile(r, dict(r, archived=not r["archived"]))[1] == "archived", "archive")
    check(reconcile(r, dict(r, commit="0"*40))[1] == "commit", "new revision")
    try:
        reconcile(r, dict(r, github_id="0"))
    except ValueError as exc:
        check(str(exc) == "identity", "wrong error")
    else:
        raise ValueError("ID substitution accepted")
buf = io.StringIO()
writer = csv.DictWriter(buf, list(rows[0]), lineterminator="\n")
writer.writeheader()
writer.writerows(rows)
path = root / "001_github.csv"
if sys.argv[1:] == ["--export"]:
    path.write_bytes(buf.getvalue().encode())
check(path.read_text(encoding="utf-8") == buf.getvalue(), "CSV mismatch")
print("PASS 001 | 124 IDs | 5 seeds x 6 checks | 161 declarations | CSV OK")
