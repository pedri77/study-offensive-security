"""Collect institutional locations by exact ROR in a separate review snapshot."""
import json
from urllib.parse import urlencode
from datetime import datetime, timezone
from coverage_d4 import get, out, calls

index = json.loads((out/'index.json').read_bytes())
ids = sorted({ror for part in index['parts'] for row in json.loads((out/part).read_bytes())
              for _,ror in row['openalex'].get('institutions',[])})
assert len(ids)==387
places = {}
issues = {}
for i in range(0,len(ids),30):
    group = ids[i:i+30]
    for field in ['ror','ids.ror']:
        query = urlencode(dict(filter=field+':'+'|'.join(group),per_page=50,select='id,ror,display_name,country_code,geo'))
        data,err = get('openalex','https://api.openalex.org/institutions?'+query)
        if err!='http_400':
            break
    if err:
        print(err)
        break
    for ror in group:
        matches = [r for r in data['results'] if r.get('ror')==ror]
        if len(matches)!=1:
            issues[ror]='missing' if not matches else 'ambiguous'
            continue
        r = matches[0]
        geo = r.get('geo') or {}
        places[ror]=dict(id=r['id'],country=r.get('country_code'),city=geo.get('city'),
                         lat=geo.get('latitude'),lon=geo.get('longitude'))
print(len(places),calls)
assert places
(out.parent/'locations.json').write_text(json.dumps(dict(observed=datetime.now(timezone.utc).isoformat(),
    calls=calls['openalex'],places=places,issues=issues),ensure_ascii=False,separators=(',',':'))+'\n')
