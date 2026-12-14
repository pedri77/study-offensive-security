"""Build the English entry point without changing the research data."""
from pathlib import Path
import json,re,sys
def read(p):
    return Path(p).read_text(encoding='utf-8')
D=json.loads(read('i18n/en.json'))
base='https://pedri77.github.io/study-offensive-security/'
es=read('index.html')
used=set()


def translate(match):
    s=match[0]
    key=(match[1] or match[2]).strip()
    if not re.search('[a-zA-ZáéíóúñÁÉÍÓÚ]',key):
        return s
    if key=='English':
        return s.replace(key,'Español')
    used.add(key)
    return s.replace(key,D['html'][key])


def script(code):
    return re.sub("'([^'\\n]*)'",lambda m:"'"+D['js'].get(m[1],m[1])+"'",code)


def build():
    body,inline=es.split('<script>\nconst $',1) if '<script>\nconst $' in es else es.split('<script>\n\nconst $',1)
    head,main=body.split('<header>',1)
    head=head.replace('<html lang="es"','<html lang="en"').replace('es_ES','en_GB')
    head=head.replace('Observatorio · IA y seguridad',D['html']['Observatorio · IA y seguridad'])
    used.add('Observatorio · IA y seguridad')
    desc=re.search('<meta name="description" content="([^"]+)',es)[1]
    head=head.replace(desc,'Public AI security observatory covering 421 project, model and paper records, 402 results from 76 tests and 15 agent frameworks, with sources and limitations.')
    for source,target in [('IA en pruebas de seguridad · Observatorio','AI in security testing · Observatory'),
        ('Observatorio IA y seguridad','AI Security Observatory'),('Observatorio de IA y seguridad','AI Security Observatory'),
        ('IA en pruebas de seguridad. 421 fichas, 402 resultados y 15 frameworks.','AI security testing. 421 records, 402 results and 15 frameworks.'),
        ('"inLanguage":"es"','"inLanguage":"en"'),('seguridad ofensiva','offensive security'),
        ('modelos de lenguaje','language models'),('"agentes"','"agents"'),('Resultados 005','Results 005'),
        ('Repositorios GitHub','GitHub repositories'),('Modelos Hugging Face','Hugging Face models'),
        ('Modelos frontera','Frontier models'),('Frameworks de agentes','Agent frameworks')]:
        head=head.replace(source,target)
    for prefix in ['rel="canonical" href="','property="og:url" content="','"url":"']:
        head=head.replace(prefix+base+'"',prefix+base+'en.html"')
    main=re.sub(r'>([^<>]+)<|(?:aria-label|placeholder|title|alt)="([^"]+)"',translate,'<header>'+main)
    main=main.replace('href="en.html" hreflang="en" lang="en"','href="./" hreflang="es" lang="es"')
    main=main.replace('study-offensive-security#readme','study-offensive-security/blob/main/README.en.md')
    main=main.replace('href="graph.html"','href="graph.html?lang=en"')
    main=main.replace('href="papers.html"','href="papers.html?lang=en"')
    main=main.replace('href="executive.html"','href="executive.html?lang=en"')
    if set(D['html'])!=used:
        raise ValueError(set(D['html'])-used)
    inline,scripts=inline.split('</script>',1)
    bundle=["'use strict'","const displayEN="+json.dumps(D['display'],ensure_ascii=False),"const trEN=x=>Object.hasOwn(displayEN,x)?displayEN[x]:x"]
    for path in re.findall(r'<script src="([\w.-]+\.js)',scripts):
        src=script(read(path))
        if path=='catalog.js':
            src=src.replace('p?.use,r.area,','p?.use,trEN(r.area),').replace(',r.summary)',',trEN(r.summary))').replace("?'Yes':'No'):value","?'Yes':'No'):trEN(value)")
        if path=='glossary.js':
            src=src.replace('catalogs/000B.json','i18n/en.json')
        if path=='lab.js':
            src=src.replace("results · '+filter.value","results · '+trEN(filter.value)")
        if path=='quarterly.js':
            src=src.replace('+d.status+','+trEN(d.status)+').replace("'label',area+","'label',trEN(area)+")
        if path=='benchmarks.js':
            src=src.replace(',r.note]',',trEN(r.note)]').replace("b.source+' ↗'", "b.source.replace('tabla ','table ').replace('figura ','figure ')+' ↗'")
            for field in ['area','metric','protocol','origin']:
                src=src.replace('b.'+field+'+', 'trEN(b.'+field+')+')
        if path in ['agents.js','vendors.js']:
            src=src.replace('.then(rows=>{','.then(rows=>{rows=rows.map(r=>Object.fromEntries(Object.entries(r).map(([k,v])=>[k,trEN(v)])));')
        if path=='vendors.js':
            src=src.replace('const rows=await response.json()', 'const rows=(await response.json()).map(r=>Object.fromEntries(Object.entries(r).map(([k,v])=>[k,trEN(v)])))')
        bundle.append(src)
    return {'en.html':head+main+'<script>\n\nconst $'+script(inline)+'</script>\n<script src="dashboard.en.js"></script></html>\n',
            'dashboard.en.js':'\n;\n'.join(bundle)+'\n'}


if __name__=='__main__':
    for p,s in build().items():
        if sys.argv[1:] == ['--check']:
            if read(p)!=s:
                raise ValueError('Regenerate '+p)
        else:
            Path(p).write_text(s,encoding='utf-8')
