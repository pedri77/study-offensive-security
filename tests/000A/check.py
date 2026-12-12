"""Offline acceptance checks. Run with Python 3.10+ and jsonschema 4.18+."""
import hashlib
import json
import re
from copy import deepcopy
from pathlib import Path
from tempfile import TemporaryDirectory

from jsonschema import Draft202012Validator, FormatChecker, ValidationError

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
catalog = json.loads((HERE / "catalog.json").read_text(encoding="utf-8"))
schema = json.loads((ROOT / "schemas/000A.schema.json").read_text(encoding="utf-8"))
Draft202012Validator.check_schema(schema)
validators = {k: Draft202012Validator(v, format_checker=FormatChecker())
              for k, v in schema["$defs"].items()}


def require(ok, reason):
    if not ok:
        raise ValueError(reason)


def encode(data):
    return json.dumps(data, ensure_ascii=False, sort_keys=True,
                      separators=(",", ":"), allow_nan=False).encode()


def digest(raw):
    return hashlib.sha256(raw).hexdigest()


def check_catalog():
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    rows = re.findall(r"^\[([012]),'([^']+)','([^']+)','([^']+)'\]", html, re.M)
    expected = []
    for group, key, name, use in rows:
        n = int(group)
        base = ["https://github.com/", "https://huggingface.co/", "https://arxiv.org/abs/"][n]
        api = ["https://api.github.com/repos/", "https://huggingface.co/api/models/", None][n]
        expected.append(dict(id=key, name=name, use=use, url=base + key,
                             source=["GitHub", "Hugging Face", "Investigación"][n],
                             api=api and api + key))
    require(expected == catalog, "catalog mismatch")
    require([sum(e["source"] == s for e in catalog)
             for s in ("GitHub", "Hugging Face", "Investigación")] == [5, 3, 6], "counts")


def validate(data):
    require(set(data) == {"entities", "observations"}, "keys")
    entities = {}
    for e in data["entities"]:
        validators["entity"].validate(e)
        require(e["id"] not in entities, "duplicate")
        entities[e["id"]] = e
    allowed = {e["id"]: "stars" if e["source"] == "GitHub" else "downloads"
               for e in entities.values() if e["api"]}
    seen = set()
    for row in data["observations"]:
        validators["observation"].validate(row)
        key = row["entity_id"]
        require(key in allowed, "reference")
        require(key not in seen and row["metric"] == allowed[key], "observation")
        seen.add(key)
    require(data["entities"] == catalog and seen == set(allowed), "incomplete")


def build(at, prior=None, unavailable=None):
    old = {r["entity_id"]: r for r in prior["observations"]} if prior else {}
    rows = []
    for i, e in enumerate(catalog):
        if not e["api"]:
            continue
        key = e["id"]
        if key == unavailable:
            rows.append(dict(old[key], stale=True))
        else:
            rows.append(dict(entity_id=key, observed_at=at, stale=False,
                             metric="stars" if e["source"] == "GitHub" else "downloads",
                             value=i + int(bool(prior))))
    return dict(entities=deepcopy(catalog), observations=rows)


def read(folder, key):
    raw = (folder / key / "manifest.json").read_bytes()
    require(digest(raw) == key, "manifest hash")
    m = json.loads(raw)
    validators["manifest"].validate(m)
    payload = (folder / key / "payload.json").read_bytes()
    require(digest(payload) == m["sha256"], "payload hash")
    data = json.loads(payload)
    validate(data)
    for field in ("entities", "observations"):
        require(len(data[field]) == m[field], "manifest count")
    return data


def activate(folder, key):
    read(folder, key)
    tmp = folder / "next"
    tmp.write_text(key, encoding="ascii")
    tmp.replace(folder / "latest")


def save(folder, data, at, previous=None):
    validate(data)
    payload = encode(data)
    manifest = encode(dict(schema_version="000A.1", synthetic=True, as_of=at,
                           previous_id=previous, entities=len(data["entities"]),
                           observations=len(data["observations"]), sha256=digest(payload)))
    key = digest(manifest)
    path = folder / key
    if not path.exists():
        path.mkdir()
        (path / "payload.json").write_bytes(payload)
        (path / "manifest.json").write_bytes(manifest)
    activate(folder, key)
    return key


def reject(action, expected):
    try:
        action()
    except (ValueError, ValidationError) as error:
        require(expected in str(error), "unexpected error")
        return
    raise RuntimeError("invalid input accepted")


def run(folder):
    check_catalog()
    t1, t2 = "2026-01-01T00:00:00Z", "2026-01-02T00:00:00Z"
    first = build(t1)
    a = save(folder, first, t1)
    require(save(folder, first, t1) == a, "replay")
    second = build(t2, read(folder, a), catalog[0]["id"])
    require(second["observations"][0] == dict(first["observations"][0], stale=True),
            "lost prior observation")
    b = save(folder, second, t2, a)
    require(a != b and read(folder, b) == second, "second snapshot")
    latest = folder / "latest"
    for reason in ("duplicate", "reference", "minimum"):
        bad = deepcopy(second)
        if reason == "duplicate":
            bad["entities"].append(bad["entities"][0])
        elif reason == "reference":
            bad["observations"][0]["entity_id"] = "missing"
        else:
            bad["observations"][0]["value"] = -1
        reject(lambda: save(folder, bad, t2, a), reason)
        require(latest.read_text() == b, "unexpected promotion")
    activate(folder, a)
    require(read(folder, latest.read_text()) == first, "restore")
    (folder / b / "payload.json").write_bytes(b"corrupt")
    reject(lambda: activate(folder, b), "payload hash")
    require(latest.read_text() == a, "corrupt promotion")
    print("PASS 000A | 14 entities | 8 observations per snapshot | restored A")
    print("A", a)
    print("B", b)


if __name__ == "__main__":
    with TemporaryDirectory() as tmp:
        run(Path(tmp))
