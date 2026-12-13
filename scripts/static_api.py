"""Static API v1. Standard library only, run from repository root."""
import csv, hashlib, io, json, re, subprocess, sys
from pathlib import Path

REF = "fe7a84a3dc6927c44e6624e90ac8015636492aa0"
RELEASE = '2026-12-13.1'
BASE = Path('data/v1')
SOURCES = {
    'github': ('001_github','github_id'),
    'models': ('002_models','id'),
    'datasets': ('002_datasets','id'),
    'spaces': ('002_spaces','id'),
    'papers': ('002_papers','id'),
    'frontier': ('003_frontier','id'),
    'specialized': ('004_models','id'),
    'benchmarks': ('005_benchmarks','id'),
    'model_dictionary': ('005_models','key'),
    'agents': ('006_agents','repo'),
    'vendors': ('F011_vendors','id'),
}
KEYS = {k:v[1] for k,v in SOURCES.items()}
KEYS['results']='result_id'


def canonical(value):
    return json.dumps(value,ensure_ascii=False,sort_keys=True,separators=(',',':'),allow_nan=False)


def encode(value):
    return (canonical(value)+'\n').encode()


def sha(data):
    return hashlib.sha256(data).hexdigest()


def cell(v):
    if v is None:
        return r'\N'
    if not isinstance(v,str):
        return canonical(v)
    # Excel formula introducers, including leading control characters.
    if v.startswith(("'",'\\','\t','\r','\n')) or re.match(r'^[\s\ufeff]*[=+@\-＝＋＠－]',v):
        return "'"+v
    return v


def projection(rows,cols):
    return [[cell(r[k]) for k in cols] for r in rows]


def export(rows,cols):
    buf=io.StringIO(newline='')
    writer=csv.writer(buf,quoting=csv.QUOTE_ALL,lineterminator='\r\n')
    writer.writerow(cols)
    writer.writerows(projection(rows,cols))
    return buf.getvalue().encode()


def generate(reader):
    datasets={}
    inputs={}
    for name,(stem,key) in SOURCES.items():
        path='catalogs/'+stem+'.json'
        raw=reader(path)
        inputs[path]=sha(raw)
        datasets[name]=json.loads(raw)
    results=[]
    for b in datasets['benchmarks']:
        for i,row in enumerate(b.pop('results'),1):
            results.append(dict(row,benchmark_id=b['id'],result_id=f"{b['id']}-{i:03d}"))
    datasets['results']=results
    manifest=dict(version='1.0.0',release=RELEASE,date=RELEASE[:10],source_commit=REF,inputs=inputs,resources={})
    files={}
    for name,rows in datasets.items():
        key=KEYS[name]
        cols=[key]+sorted(set().union(*(row.keys() for row in rows))-{key})
        if not rows or len(set(r[key] for r in rows))!=len(rows) or any(r[key] in ('',None) for r in rows):
            raise ValueError(name)
        rows=[{k:r.get(k) for k in cols} for r in sorted(rows,key=lambda x:str(x[key]))]
        resource=dict(count=len(rows),primary_key=key,columns=cols)
        for ext,raw in [('json',encode(rows)),('csv',export(rows,cols))]:
            file=name+'.'+ext
            resource[ext]=dict(path=RELEASE+'/'+file,bytes=len(raw),sha256=sha(raw))
            files[file]=raw
        manifest['resources'][name]=resource
    return manifest,files


def validate(m,files):
    if set(m['resources'])!=set(KEYS) or m['release']!=RELEASE or m['source_commit']!=REF:
        raise ValueError('manifest')
    keys={}
    for name,r in m['resources'].items():
        for ext in ['json','csv']:
            file=name+'.'+ext
            raw=files[file]
            if r[ext]!=dict(path=RELEASE+'/'+file,bytes=len(raw),sha256=sha(raw)):
                raise ValueError(file)
        rows=json.loads(files[name+'.json'])
        cols=r['columns']
        table=list(csv.reader(io.StringIO(files[name+'.csv'].decode(),newline=''),strict=True))
        if table!=[cols]+projection(rows,cols):
            raise ValueError('parity '+name)
        keys[name]={row[KEYS[name]] for row in rows}
        if len(keys[name])!=len(rows) or len(rows)!=r['count'] or r['primary_key']!=KEYS[name]:
            raise ValueError('identity '+name)
    for row in json.loads(files['results.json']):
        if row['benchmark_id'] not in keys['benchmarks'] or (row['canonical'] and row['canonical'] not in keys['model_dictionary']):
            raise ValueError('orphan result')


def run(mode,reader):
    m,files=generate(reader)
    validate(m,files)
    folder=BASE/RELEASE
    outputs={folder/k:v for k,v in files.items()}
    outputs[folder/'manifest.json']=encode(m)
    if mode=='generate':
        folder.mkdir(parents=True,exist_ok=True)
        for p,v in outputs.items():
            if p.exists() and p.read_bytes()!=v:
                raise ValueError('Use a new release: '+str(p))
        for p,v in outputs.items():
            p.write_bytes(v)
        tmp=BASE/'latest.tmp'
        tmp.write_bytes(encode(m))
        tmp.replace(BASE/'latest.json')
    elif mode!='check':
        raise ValueError(mode)
    outputs[BASE/'latest.json']=encode(m)
    for p,v in outputs.items():
        if p.read_bytes()!=v:
            raise ValueError('drift '+str(p))
    print('PASS v1',len(KEYS),'resources',len(files),'payloads')


if __name__=='__main__':
    run(sys.argv[1],lambda path:subprocess.check_output(['git','show',REF+':'+path]))
