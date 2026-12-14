"""Build the F016D.1 static API from a local ACL Anthology data/xml directory."""
import hashlib
import json
import re
import sys
import unicodedata
import xml.etree.ElementTree as ET
from pathlib import Path
from difflib import SequenceMatcher

REV = '210a43ee64016b45011ce2e965c1751ca7b20ed1'
SOURCES = ["2025.trustnlp","2024.trustnlp","2023.trustnlp","2025.fever","2024.fever","2025.privatenlp","2025.uncertainlp","2025.blackboxnlp","2024.privatenlp","2024.uncertainlp","2024.genbench","2024.blackboxnlp","2023.fever","2023.genbench","2023.blackboxnlp","2022.fever","2022.privatenlp","2022.trustnlp","2022.blackboxnlp","2021.fever","2021.privatenlp","2021.trustnlp","2021.blackboxnlp","2021.nlp4if"]
OUT = Path('data/v2/papers')
OUT.mkdir(parents=True, exist_ok=True)
root = Path(sys.argv[1])
rows, sources, excluded, pairs = [], [], [], []
seen, dois, ids = {}, set(), set()


def norm(text):
    return ''.join(c for c in unicodedata.normalize('NFKC', text).casefold() if c.isalnum())


def clean(node):
    return ' '.join(''.join(node.itertext()).split()) if node is not None else ''


def write(name, data):
    raw = (json.dumps(data, ensure_ascii=False, separators=(',', ':'))+'\n').encode()
    file = OUT / name
    if '--check' in sys.argv:
        if file.read_bytes() != raw:
            raise ValueError(name)
    else:
        file.write_bytes(raw)
    return dict(path=name, count=len(data), sha256=hashlib.sha256(raw).hexdigest())


for file in ['002_papers', 'F016D_papers']:
    for x in json.loads(Path('catalogs/'+file+'.json').read_bytes()):
        seen[norm(x['title'])] = x['id']
        if x.get('indexed_title'):
            seen[norm(x['indexed_title'])] = x['id']

for name in SOURCES:
    raw = (root / (name+'.xml')).read_bytes()
    doc = ET.fromstring(raw)
    assert doc.get('id') == name
    sources.append(dict(name=name, sha256=hashlib.sha256(raw).hexdigest(),
                        url=f'https://github.com/acl-org/acl-anthology/blob/{REV}/data/xml/{name}.xml'))
    for volume in doc.findall('volume'):
        meta = volume.find('meta')
        assert meta.findtext('publisher') == 'Association for Computational Linguistics'
        key = name+'-'+volume.get('id')
        review = key in ('2024.blackboxnlp-1','2023.blackboxnlp-1')
        for p in volume.findall('paper'):
            uid = key+'.'+p.get('id')
            title = clean(p.find('title'))
            doi = p.findtext('doi') or None
            if uid in ids or norm(title) in seen or (doi and doi.lower() in dois):
                excluded.append(dict(id=uid, title=title, match=seen.get(norm(title))))
                continue
            authors, institutions = [], []
            for a in p.findall('author'):
                person = ' '.join(filter(None,[clean(a.find('first')),clean(a.find('last'))]))
                assert person, uid
                authors.append(person)
                for aff in a.findall('affiliation'):
                    text = clean(aff)
                    if text.lower() not in ('','na','none','n/a','unknown','-') and text not in institutions:
                        institutions.append(text)
            k = norm(title)
            for other, old in seen.items():
                if min(len(k),len(other)) >= .82*max(len(k),len(other)):
                    sim = SequenceMatcher(None,k,other,autojunk=False)
                    if sim.quick_ratio() >= .91 and sim.ratio() >= .91:
                        pairs.append([old,uid])
            seen[k] = uid
            ids.add(uid)
            if doi:
                dois.add(doi.lower())
            rows.append(dict(id=uid,title=title,source=name,url='https://aclanthology.org/'+uid+'/',
                 year=int(meta.findtext('year')),month=meta.findtext('month'),authors=authors,
                 institutions=institutions or None,doi=doi,license='CC-BY-4.0',license_basis='ACL policy',
                 review_source='https://aclanthology.org/'+key+'.0.pdf' if review else None,
                 peer_reviewed=None,status='acl',observed_on='2026-12-14'))

chunks=[write(f'batch-{i//100+1:02}.json',rows[i:i+100]) for i in range(0,len(rows),100)]
counts = {k:sum(bool(r[k]) for r in rows) for k in ('authors','institutions','doi','review_source','peer_reviewed')}
print(len(rows),counts,excluded,pairs)
extra = json.loads((OUT/'arxiv.json').read_bytes())
assert len(extra)==137 and set(extra)<=set(seen.values())
arxiv = write('arxiv.json',extra)
write('index.json',dict(arxiv=arxiv,total=len(rows)+len(extra),revision=REV,sources=sources,batches=chunks,counts=counts,excluded=excluded,
     candidates=pairs,license_policy='https://aclanthology.org/faq/copyright/',
     original='../../../catalogs/002_papers.json',supplement='../../../catalogs/F016D_papers.json',
     supplement_status='metadata',acl_count=len(rows)))
