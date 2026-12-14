"""Check related DOIs supplied in arXiv records. No automatic edition merge."""
import json
from pathlib import Path
from coverage_d4 import get, root
from doi_pilot import norm

items = json.loads((root/'coverage/editions.json').read_bytes())
papers = json.loads(Path('catalogs/F016D_papers.json').read_bytes())
for uid, link in list(items['links'].items())[:5]:
    source = next(r for r in papers if r['id']==uid)
    data,err = get('crossref','https://api.crossref.org/works/'+link['doi'])
    d = (data or {}).get('message',{})
    title = (d.get('title') or [''])[0]
    matches = d.get('DOI','').lower()==link['doi'].lower() and norm(title)==norm(source['title'])
    print('EDITION',json.dumps(dict(id=uid,title=title,doi=d.get('DOI'),status=err or ('title_match' if matches else 'review'))))
