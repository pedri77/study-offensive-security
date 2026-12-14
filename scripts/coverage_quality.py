"""Describe coverage and candidate institution aliases without merging names."""
from pathlib import Path
from collections import defaultdict, Counter
import json
from doi_pilot import norm
from coverage_d4 import papers, out


def report():
    original = {p['id']:p for p in papers}
    index = json.loads((out/'index.json').read_bytes())
    rows = [r for f in index['parts'] for r in json.loads((out/f).read_bytes())]
    stats = {k:dict(Counter(r[k]['status'] for r in rows)) for k in ('crossref','openalex')}
    stats['dual'] = sum(r['crossref']['status']==r['openalex']['status']=='match' for r in rows)
    stats['cached'] = sum(bool(r['crossref'].get('cached_on')) for r in rows)
    stats['ror_papers'] = sum(bool(r['openalex'].get('institutions')) for r in rows)
    stats['openalex_citations'] = sum(r['openalex'].get('citations') or 0 for r in rows)
    stats['openalex_references'] = sum(r['openalex'].get('references') or 0 for r in rows)
    stats['crossref_reference_counts_present'] = sum(r['crossref'].get('references') is not None for r in rows)
    stats['crossref_references'] = sum(r['crossref'].get('references') or 0 for r in rows)
    names = defaultdict(set)
    rors = defaultdict(set)
    residual = []
    matches = Counter()
    for r in rows:
        labels = original[r['id']]['institutions'] or []
        for name,ror in r['openalex'].get('institutions',[]):
            names[norm(name)].add(ror)
            rors[ror].add(name)
            state = ('exact' if name in labels else 'normalized' if norm(name) in map(norm,labels)
                     else 'review' if labels else 'no_acl_label')
            matches[state]+=1
            if state!='exact':
                residual.append([r['id'],ror,state])
    stats['institution_pairs'] = dict(matches)
    stats['ror_count'] = len(rors)
    stats['ambiguous_labels'] = sum(len(v)>1 for v in names.values())
    stats['multiple_labels'] = sum(len(v)>1 for v in rors.values())
    return dict(stats=stats,exceptions=residual)


if __name__=='__main__':
    data=report()
    print(data['stats'])
    (out/'quality.json').write_text(json.dumps(data,ensure_ascii=False,separators=(',',':'))+'\n')
