"""Verify the frozen scientific metadata snapshot without network access."""
import json
from html import unescape
from collections import Counter
from pathlib import Path
import sys
sys.path.insert(0,str(Path.cwd()/'scripts'))
from doi_pilot import norm
from coverage_d4 import papers, out, cache


def read(name):
    return json.loads((out/name).read_bytes())


idx = read('index.json')
records = [row for name in idx['parts'] for row in read(name)]
catalog = {p['id']:p for p in papers}
assert len(records)==len(catalog)==468
assert {r['id'] for r in records}==set(catalog)
assert idx['calls']['crossref']<=470 and idx['calls']['openalex']<=25
works = {}
for r in records:
    p = catalog[r['id']]
    for key in ('crossref','openalex'):
        entry = r[key]
        if entry['status']=='match':
            assert norm(unescape(entry['title']))==norm(p['title'])
            assert entry['doi']==p['doi'].lower() and entry['year']==p['year']
            if key=='openalex':
                assert entry['work'].startswith('https://openalex.org/W')
                assert entry['work'] not in works
                works[entry['work']]=r['id']
                assert all(url.startswith('https://ror.org/') for name,url in entry['institutions'])
            if entry.get('cached_on'):
                old=cache[r['id'],key]
                assert all(old[k]==v for k,v in entry.items() if k!='cached_on')
    assert r['crossref']['status'] not in ('stopped','limit')
edges = read('edges.json')
assert len(edges)==idx['edges']==len(set(map(tuple,edges)))
assert all(a!=b and a in works.values() and b in works.values() for a,b in edges)
ed = read('editions.json')
assert set(ed['checked'])==set(json.loads(Path('data/v2/papers/arxiv.json').read_bytes()))
assert len(ed['links'])==5 and set(ed['links'])<=set(ed['checked'])
assert all(v['doi'].startswith('10.') and not v['doi'].startswith('10.48550/') for v in ed['links'].values())
print('F016D.4',len(records),len(works),len(edges))

from coverage_quality import report
assert report()==read('quality.json')
assert len(works)==468 and len(edges)==195
assert report()['stats']['dual']==468
assert sum(r['crossref'].get('initial_status')=='review' for r in records)==1
assert norm('A &amp; B')!=norm('A & B')
assert norm(unescape('A &amp; B'))==norm('A & B')
for uid,v in ed['links'].items():
    source = next(p for p in json.loads(Path('catalogs/F016D_papers.json').read_bytes()) if p['id']==uid)
    assert v['crossref']['doi'].lower()==v['doi'].lower()
    assert norm(v['crossref']['title'])==norm(source['title'])
