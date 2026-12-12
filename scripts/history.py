"""Public metadata only. Run from repository root."""
import hashlib, json, os, re, sys, urllib.request
from datetime import date
from pathlib import Path

ROOT = Path("history")
BASE = ROOT / "index.json"
FILES = ["001_github", "002_models", "005_benchmarks", "006_agents"]


def encode(obj):
    return (json.dumps(obj, ensure_ascii=False, sort_keys=True, separators=(",", ":"), allow_nan=False)+"\n").encode()


def digest(raw):
    return hashlib.sha256(raw).hexdigest()


def write(path, data):
    tmp = path.with_suffix(".tmp")
    tmp.write_bytes(data)
    tmp.replace(path)


def read():
    index = json.loads(BASE.read_bytes())
    assert_valid = index["active"] in index["cuts"]
    if not assert_valid or len(index["cuts"]) != len(index["order"]) or set(index["order"]) != set(index["cuts"]):
        raise ValueError("Índice inconsistente")
    for key in index["order"]:
        data = (ROOT / (key+".json")).read_bytes()
        if digest(data) != index["cuts"][key]["hash"] or json.loads(data)["summary"] != index["cuts"][key]["summary"]:
            raise ValueError("Integridad "+key)
    return index


def restore(key):
    index = read()
    if key not in index["cuts"]:
        raise ValueError(key)
    index["active"] = key
    write(BASE, encode(index))


def get(name):
    gh = name.startswith("gh:")
    base = "https://api.github.com/repos/" if gh else "https://huggingface.co/api/models/"
    ident = name[3:]
    if not re.fullmatch(r"[\w.-]+/[\w.-]+", ident):
        raise ValueError(ident)
    req = urllib.request.Request(base+ident, headers={"User-Agent":"observatory-007"})
    with urllib.request.urlopen(req, timeout=12) as res:
        item = json.loads(res.read(4000000))
    if item["full_name" if gh else "id"].lower() != ident.lower():
        raise ValueError("identidad")
    value = item["stargazers_count" if gh else "downloads"]
    if type(value) is not int or value < 0:
        raise ValueError("métrica")
    row = {"value":value}
    if gh:
        if type(item["archived"]) is not bool:
            raise ValueError("archivo")
        row["archived"] = item["archived"]
    return row


def capture(key, day, ref, reader=get, bootstrap=False):
    if not re.fullmatch(r"[0-9A-Za-z-]+",key) or not re.fullmatch("[a-f0-9]{40}",ref):
        raise ValueError("Identidad del corte")
    date.fromisoformat(day)
    idx = {"cuts":{}, "order":[], "active":None} if bootstrap and not BASE.exists() else read()
    if key in idx["cuts"]:
        return
    parent = idx["active"]
    old = json.loads((ROOT/(parent+".json")).read_bytes()) if parent else {}
    names = FILES[:3] if key=="005" and bootstrap else FILES
    raw = {n:Path("catalogs",n+".json").read_bytes() for n in names}
    data = {n:json.loads(v) for n,v in raw.items()}
    groups = {}
    for n,field in zip(names,["repository","id","id","repo"]):
        ids = sorted(r[field] for r in data[n])
        if not ids or len(ids)!=len(set(ids)):
            raise ValueError("Catálogo inválido "+n)
        groups[n] = ids
    pilots = ["gh:"+r["repository"] for r in data[names[0]] if r["seed"]]+["hf:"+r["id"] for r in data[names[1]] if r["pilot"]]
    if len(pilots)!=8:
        raise ValueError("Revisar cobertura piloto")
    metrics = {}
    if not bootstrap:
        for name in pilots:
            try:
                metrics[name] = dict(reader(name), day=day, stale=False)
            except (OSError,ValueError,TypeError,KeyError):
                metrics[name] = dict(old.get("summary",{}).get("metrics",{}).get(name,{}), stale=True)
    changes = {}
    hashes = {n:digest(v) for n,v in raw.items()}
    if parent:
        for n,ids in groups.items():
            prior = set(old["groups"].get(n,[]))
            if hashes[n]!=old["hashes"].get(n):
                changes[n] = {"added":sorted(set(ids)-prior),"missing":sorted(prior-set(ids))}
    totals = {n:len(v) for n,v in groups.items()}
    totals["results"] = sum(len(b["results"]) for b in data["005_benchmarks"])
    summary = dict(day=day, ref=ref, parent=parent, totals=totals, metrics=metrics, changes=changes)
    blob = encode(dict(groups=groups, hashes=hashes, summary=summary))
    write(ROOT/(key+".json"),blob)
    idx["cuts"][key] = dict(hash=digest(blob),summary=summary)
    idx["order"].append(key)
    idx["active"] = key
    write(BASE,encode(idx))


if __name__=="__main__":
    if len(sys.argv)==3 and sys.argv[1]=="restore":
        restore(sys.argv[2])
    else:
        today = date.today().isoformat()
        capture(today,today,os.environ["GITHUB_SHA"])
