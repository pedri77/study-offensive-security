import json,sys
from copy import deepcopy
from pathlib import Path
sys.path.insert(0,str(Path.cwd()))
from scripts.static_api import BASE,RELEASE,validate,cell,sha

folder=BASE/RELEASE
m=json.loads((BASE/'latest.json').read_bytes())
files={p.name:p.read_bytes() for p in folder.iterdir() if p.name!='manifest.json'}
validate(m,files)
assert len(files)==24
assert (BASE/'latest.json').read_bytes()==(folder/'manifest.json').read_bytes()
doc=Path('docs/F014_AI_SECURITY_OBSERVATORY_STATIC_DATA_API.md').read_text()
for key,r in m['resources'].items():
    assert f"| {key} | {r['count']} | {r['primary_key']} |" in doc
    assert all(r[ext]['path'] in doc for ext in ['json','csv'])
assert sum(m['resources'][k]['count'] for k in ['github','models','datasets','spaces','papers','frontier','specialized'])==421
assert sum(r['canonical'] is None for r in json.loads(files['results.json']))==50
for value in ['=2+2',' +3','-1','@test','\tfoo','\nfoo','\rbar','＝x',"'x",r'\N']:
    assert cell(value)=="'"+value
assert cell(None)==r'\N' and cell('')=='' and cell(-2)=='-2'
def reject(manifest,payloads):
    try:
        validate(manifest,payloads)
    except ValueError:
        return
    raise AssertionError('Accepted tampered data')
reject(m,{**files,'agents.json':b'[]'})
bad=deepcopy(m)
bad['resources']['agents']['count']+=1
reject(bad,files)
bad=deepcopy(m)
bad['resources']['models']['json']['path']='../models.json'
reject(bad,files)
csv=files['agents.csv'].replace(b'LangGraph',b'Changed')
assert csv!=files['agents.csv']
bad=deepcopy(m)
bad['resources']['agents']['csv'].update(bytes=len(csv),sha256=sha(csv))
reject(bad,{**files,'agents.csv':csv})
print('PASS F014 · manifest, 24 files, safe CSV, counts, tamper detection')
