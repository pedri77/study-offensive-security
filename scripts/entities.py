"""Reconcile ACL signatures and frozen DOI observations without network calls."""
import hashlib
import json
import re
import sys
import xml.etree.ElementTree as ET
from collections import defaultdict, Counter
from pathlib import Path
from doi_pilot import norm, sample

ROOT = Path('data/v2/papers')
OUT = Path('data/v2/science')
manifest = json.loads((ROOT/'index.json').read_bytes())
papers = {r['id']:r for b in manifest['batches'] for r in json.loads((ROOT/b['path']).read_bytes())}


def valid(oid):
    if not re.fullmatch(r'(?:\d{4}-){3}\d{3}[\dX]',oid):
        return False
    total = 0
    for v in oid.replace('-','')[:-1]:
        total = (total+int(v))*2
    return '0123456789X'[(12-total%11)%11] == oid[-1]


def signatures(folder):
    ids, errors = defaultdict(dict), []
    for src in manifest['sources']:
        xml = (folder/(src['name']+'.xml')).read_bytes()
        assert hashlib.sha256(xml).hexdigest()==src['sha256']
        for v in ET.fromstring(xml).findall('volume'):
            for p in v.findall('paper'):
                uid = src['name']+'-'+v.get('id')+'.'+p.get('id')
                authors = papers[uid]['authors']
                assert len(authors)==len(p.findall('author'))
                for i,a in enumerate(p.findall('author')):
                    oid = a.get('orcid')
                    if not oid:
                        continue
                    label = ' '.join(''.join(n.itertext()) for n in a if n.tag in ('first','last'))
                    assert norm(label)==norm(authors[i])
                    if valid(oid):
                        ids[uid][str(i)] = oid
                    else:
                        errors.append([uid,i])
    return dict(revision=manifest['revision'],by_position=ids,invalid=errors)


def audit(obj):
    assert obj['revision']==manifest['revision']
    names, orcids = defaultdict(set), defaultdict(set)
    for uid,positions in obj['by_position'].items():
        for i,oid in positions.items():
            assert valid(oid) and int(i)>=0
            name = papers[uid]['authors'][int(i)]
            names[name].add(oid)
            orcids[oid].add(name)
    print(len(names),len(orcids),len(obj['by_position']),sum(map(len,obj['by_position'].values())),len(obj['invalid']))
    print('ambiguous',sum(len(v)>1 for v in names.values()),'aliases',sum(len(v)>1 for v in orcids.values()))
    assert not valid('0000-0000-0000-0000')


if __name__=='__main__':
    dest = OUT/'orcid.json'
    if len(sys.argv)>1:
        data = signatures(Path(sys.argv[1]))
        audit(data)
        raw = json.dumps(data,ensure_ascii=False,sort_keys=True,indent=2)+'\n'
        if '--check' in sys.argv:
            assert dest.read_text()==raw
        else:
            dest.write_text(raw)
    else:
        audit(json.loads(dest.read_bytes()))

    from doi_pilot import resolve
    observations = json.loads((OUT/'providers.json').read_bytes())['observations']
    expected = {(r['id'],p) for r in sample() for p in ('crossref','openalex')}
    assert len(observations)==len(expected)==46
    assert {(x['id'],x['provider']) for x in observations}==expected
    for x in observations:
        r = papers[x['id']]
        assert x['status']=='match' and r['doi'].lower()==x['doi']
        assert norm(r['title'])==norm(x['title']) and r['year']==x['year']
        if x['provider']=='openalex':
            assert re.fullmatch(r'https://openalex.org/W[0-9]+',x['work'])
            for label,ror in x['institutions']:
                assert label and re.fullmatch(r'https://ror.org/0[a-z0-9]{6}[0-9]{2}',ror)
    assert len({x['work'] for x in observations if 'work' in x})==23
    fixture = dict(doi='10.1/test',title='Test title',year=2024)
    for k,v in [('doi','10.1/other'),('title','test'),('publication_year',2023)]:
        record = dict(doi='https://doi.org/10.1/test',title='TEST Title',publication_year=2024)
        assert resolve(fixture,'openalex',record)['status']=='match'
        record[k]=v
        assert resolve(fixture,'openalex',record)['status']=='review'
