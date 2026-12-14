"""Bounded public DOI sample. Run from repository root without credentials."""
import json, re, time, urllib.request, urllib.error, unicodedata
from pathlib import Path


def norm(s):
    return ''.join(x for x in unicodedata.normalize('NFKC', s).casefold() if x.isalnum())


def sample():
    seen = set()
    for path in sorted(Path('data/v2/papers').glob('batch-*.json')):
        for row in json.loads(path.read_bytes()):
            if row['source'] not in seen and row['doi']:
                seen.add(row['source'])
                yield row


def resolve(row, provider, data):
    cr = provider == 'crossref'
    d = data['message'] if cr else data
    doi = (d.get('DOI' if cr else 'doi') or '').lower().removeprefix('https://doi.org/')
    title = (d.get('title') or [''])[0] if cr else d.get('title') or ''
    year = d.get('published', {}).get('date-parts', [[None]])[0][0] if cr else d.get('publication_year')
    if doi != row['doi'].lower() or norm(title) != norm(row['title']) or year != row['year']:
        return dict(status='review',doi=doi,title=title,year=year)
    out = dict(status='match',doi=doi,title=title,year=year)
    if cr:
        out['references'] = d.get('reference-count')
        out['internal_dois'] = sorted(set(r['DOI'].lower() for r in d.get('reference',[]) if r.get('DOI','').lower().startswith('10.18653/v1/')))
    else:
        out['work'] = d.get('id')
        out['citations'] = d.get('cited_by_count')
        out['references'] = d.get('referenced_works_count')
        out['institutions'] = sorted({(inst['display_name'],inst['ror']) for a in d.get('authorships',[]) for inst in a.get('institutions',[]) if inst.get('ror')})
    return out


if __name__ == '__main__':
    stopped = set()
    for row in list(sample())[:24]:
        doi = row['doi']
        if not re.fullmatch(r'10\.18653/v1/[a-z0-9.-]+',doi):
            raise ValueError(doi)
        for provider, base in [('crossref','https://api.crossref.org/works/'),('openalex','https://api.openalex.org/works/https://doi.org/')]:
            if provider in stopped:
                continue
            req = urllib.request.Request(base+doi,headers={'User-Agent':'ObservatoryMetadata/1.0 (https://github.com/pedri77/study-offensive-security)'})
            try:
                with urllib.request.urlopen(req,timeout=10) as res:
                    result = resolve(row,provider,json.loads(res.read(4000000)))
            except urllib.error.HTTPError as e:
                result = dict(status='http_'+str(e.code))
                if e.code != 404:
                    stopped.add(provider)
            except (OSError,ValueError,TypeError,KeyError,IndexError):
                result = dict(status='unavailable')
                stopped.add(provider)
            print('D3ROW',json.dumps(dict(id=row['id'],provider=provider,**result)),flush=True)
            time.sleep(0.65)
