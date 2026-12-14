"""Public metadata only. Writes a review snapshot, never modifies the pilot."""
import json, re, time, urllib.error, urllib.parse, urllib.request
from datetime import datetime, timezone
from pathlib import Path
from doi_pilot import resolve, norm
from html import unescape

root = Path('data/v2/science')
out = root/'coverage'
out.mkdir(exist_ok=True)
papers = [r for f in sorted(Path('data/v2/papers').glob('batch-*.json')) for r in json.loads(f.read_bytes()) if r['doi']]
assert len(papers)==len({r['doi'] for r in papers})==468
assert all(re.fullmatch(r'10\.18653/v1/[a-z0-9.-]+',r['doi']) for r in papers)
pilot = json.loads((root/'providers.json').read_bytes())
cache = {(x['id'],x['provider']):x for x in pilot['observations']}
stopped = set()
calls = dict(openalex=0,crossref=0)


def get(provider,url):
    if provider in stopped:
        return None,'stopped'
    for attempt in range(2):
        if calls[provider] >= (25 if provider=='openalex' else 470):
            return None,'limit'
        calls[provider]+=1
        time.sleep(1.1 if provider=='openalex' else .26)
        req = urllib.request.Request(url,headers={'User-Agent':'ObservatoryMetadata/1.1 (https://github.com/pedri77/study-offensive-security)'})
        try:
            with urllib.request.urlopen(req,timeout=18) as res:
                return json.loads(res.read(16000000)),None
        except urllib.error.HTTPError as e:
            if e.code in (401,403,429):
                stopped.add(provider)
            status = 'http_'+str(e.code)
            if e.code<500:
                break
        except (OSError,ValueError):
            status = 'unavailable'
        if not attempt:
            time.sleep(3)
    return None,status


def write(name,obj):
    (out/name).write_text(json.dumps(obj,ensure_ascii=False,separators=(',',':'))+'\n')


def collect():
    records = {r['id']:dict(id=r['id']) for r in papers}
    observed = datetime.now(timezone.utc).isoformat()
    links = {}
    for i in range(0,len(papers),25):
        group = papers[i:i+25]
        query = urllib.parse.urlencode(dict(filter='doi:'+'|'.join(r['doi'] for r in group),
            per_page=25,select='id,doi,title,publication_year,authorships,cited_by_count,referenced_works_count,referenced_works'))
        data,err = get('openalex','https://api.openalex.org/works?'+query)
        for r in group:
            matches = [d for d in (data or {}).get('results',[]) if (d.get('doi') or '').lower().removeprefix('https://doi.org/')==r['doi']]
            result = dict(status=err or ('ambiguous' if matches else 'missing'))
            if len(matches)==1:
                result = resolve(r,'openalex',matches[0])
                if result['status']=='match':
                    links[r['id']] = matches[0].get('referenced_works') or []
            records[r['id']]['openalex'] = result
    print('OpenAlex',calls,len(links),flush=True)
    bywork = {v['openalex']['work']:k for k,v in records.items() if v['openalex']['status']=='match'}
    edges = sorted({(k,bywork[w]) for k,refs in links.items() for w in refs if w in bywork and bywork[w]!=k})
    write('edges.json',edges)
    for i,r in enumerate(papers):
        prev = cache.get((r['id'],'crossref'))
        if prev:
            result = {k:v for k,v in prev.items() if k not in ('provider','id')}
            result['cached_on'] = pilot['observed_on']
        else:
            data,err = get('crossref','https://api.crossref.org/works/'+r['doi'])
            result = dict(status=err) if err else resolve(r,'crossref',data)
        if (result['status']=='review' and result['doi']==r['doi'] and result['year']==r['year']
                and norm(unescape(result['title']))==norm(r['title'])):
            result.update(status='match',initial_status='review',normalization='html_unescape')
        records[r['id']]['crossref'] = result
        if i%50==0:
            print('Crossref',i,calls,flush=True)
    rows = list(records.values())
    files = []
    for i in range(0,len(rows),40):
        files.append(f'part-{i//40:02}.json')
        write(files[-1],rows[i:i+40])
    write('index.json',dict(start=observed,end=datetime.now(timezone.utc).isoformat(),calls=calls,parts=files,edges=len(edges)))
    print('Completed',calls,len(edges))


if __name__=='__main__':
    collect()
