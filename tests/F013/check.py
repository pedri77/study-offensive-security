import csv, io, json, sys
from pathlib import Path
from datetime import date
sys.path.insert(0,str(Path.cwd()))
from scripts.quarterly import previous_end,render,snapshot,DAY,REF,FILES,DOC

for today,end in [('2027-01-01','2026-12-31'),('2027-04-02','2027-03-31'),('2028-07-01','2028-06-30'),('2026-10-01','2026-09-30')]:
    assert previous_end(date.fromisoformat(today)).isoformat()==end
d=json.loads(Path('reports/F013.json').read_text())
assert len(d['sha256'])==len(FILES)
assert sum(d['inventory'].values())==d['records']
assert sum(v[1] for v in d['areas'].values())==d['observations']
assert sum(d['levels'].values())==sum(v[0] for v in d['areas'].values())==d['tests']
assert d['knownN']<=d['tests']
assert all(a+b==c for a,c,b in d['comparison'].values())
assert d['simulation']['kind']=='SYNTHETIC_ONLY'
assert all(Path(p).read_bytes()==s.encode() for p,s in render(d).items())
rows=list(csv.DictReader(io.StringIO(Path('reports/F013.csv').read_text())))
assert all(r['commit']==REF for r in rows)
assert sum(int(r['value']) for r in rows if r['scope']=='inventory')==d['records']
assert DOC in Path('index.html').read_text()
def altered(p):
    raw=Path(p).read_bytes()
    if 'F012_lab' in p:
        lab=json.loads(raw)
        lab['synthetic']=False
        return json.dumps(lab).encode()
    return raw
try:
    snapshot(REF,DAY,altered)
except ValueError as e:
    assert 'aislamiento' in str(e)
else:
    raise AssertionError('Se aceptaron datos sin etiqueta')
print('PASS F013 · period boundaries, counts, CSV, MD, isolation')
