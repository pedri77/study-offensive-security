"""Generate the quarterly brief using only versioned repository inputs."""
from collections import Counter
from datetime import date, datetime, timedelta, timezone
from pathlib import Path
import csv, hashlib, io, json, re, subprocess, sys

REF = "9e5f3b7e161b9f8f0bcfc9666cefb60a6ef3df1e"
DAY = date(2026, 12, 13)
DOC = "docs/F013_AI_SECURITY_OBSERVATORY_QUARTERLY_INTELLIGENCE_REPORT.md"
FILES = ["catalogs/001_github.json","catalogs/002_models.json","catalogs/002_datasets.json","catalogs/002_spaces.json","catalogs/002_papers.json","catalogs/003_frontier.json","catalogs/004_models.json","catalogs/005_benchmarks.json","catalogs/006_agents.json","catalogs/F011_vendors.json","catalogs/F012_lab.json","history/index.json"]
LABELS = ['GitHub','Modelos HF','Datasets','Spaces','Artículos','Modelos frontera','Especializados']
URL = 'https://github.com/pedri77/study-offensive-security'


def git(*args):
    return subprocess.check_output(['git', *args])


def previous_end(today):
    return date(today.year, 3*((today.month-1)//3)+1, 1)-timedelta(days=1)


def snapshot(ref, day, reader):
    if not re.fullmatch('[a-f0-9]{40}', ref):
        raise ValueError('Se requiere una revisión inmutable')
    raw = {p:reader(p) for p in FILES}
    data = [json.loads(v) for v in raw.values()]
    for rows, key in zip(data[:10], ['github_id']+['id']*7+['repo','id']):
        if not rows or len(set(r[key] for r in rows)) != len(rows):
            raise ValueError('Identidad repetida o catálogo vacío')
    inventory = dict(zip(LABELS,map(len,data[:7])))
    bench, agents, vendors, lab, history = data[7:]
    if lab['synthetic'] is not True or lab['review']!='SYNTHETIC_ONLY' or lab['modelCalls']!=0:
        raise ValueError('Laboratorio sin aislamiento')
    totals = [r for r in lab['rows'] if r['group']=='total']
    if (any(r['kind']!=lab['review'] for r in lab['rows']) or
        sum(r['n'] for r in totals)!=lab['runs'] or sorted(r['arm'] for r in totals)!=['A','B']):
        raise ValueError('Lote sintético inválido')
    areas = Counter(b['area'] for b in bench)
    results = Counter(b['area'] for b in bench for r in b['results'])
    if any(not b['results'] for b in bench):
        raise ValueError('Prueba sin resultados')
    active = history['active']
    baseline = history['cuts'][active]['summary']
    if date.fromisoformat(baseline['day'])>day:
        raise ValueError('Base posterior al informe')
    current = {'001_github':inventory['GitHub'],'002_models':inventory['Modelos HF'],
               '005_benchmarks':len(bench),'results':sum(results.values()),'006_agents':len(agents)}
    base = baseline['totals']
    return dict(period=f'{day.year}-T{(day.month-1)//3+1}',day=day.isoformat(),
        status='Cierre para revisión' if previous_end(day+timedelta(days=1))==day else 'Avance provisional',
        commit=ref,sha256={p:hashlib.sha256(v).hexdigest() for p,v in raw.items()},
        inventory=inventory,records=sum(inventory.values()),tests=len(bench),observations=sum(results.values()),
        areas={a:[areas[a],results[a]] for a in sorted(areas)},
        levels=Counter(b['level'] for b in bench),knownN=sum(b['n'] is not None for b in bench),
        providers=len({r['vendor'] for r in data[5]}),frameworks=len(agents),
        vendors=Counter(r['level'] for r in vendors),baseline=active,baselineDay=baseline['day'],
        comparison={k:[base[k],v,v-base[k]] for k,v in current.items()},
        simulation=dict(kind=lab['review'],cases=lab['cases'],runs=lab['runs'],
                        arms={r['arm']:[r['unsupported'],r['escalated']] for r in totals}))


def render(d):
    def counts(values):
        return ' · '.join(f'{k} ({v})' for k,v in sorted(values.items()))
    def table(values):
        return '\n'.join('| '+' | '.join(map(str,[k,*v]))+' |' for k,v in values.items())
    sim=d['simulation']
    n=d['knownN']
    cyber=d['areas']['Ciberseguridad'][1]
    pct=lambda x,y: f'{100*x/y:.1f}'.replace('.',',')+' %'
    link=URL+'/tree/'+d['commit']
    report=f"""# F013 · Informe trimestral de inteligencia sobre IA y seguridad

**{d['period']} · {d['status']} · Corte del {d['day']}**

[Panel](https://pedri77.github.io/study-offensive-security/#quarter) · [Revisión congelada]({link}) · [JSON y huellas](../reports/F013.json) · [Indicadores CSV](../reports/F013.csv)

## Decisión para dirección

El observatorio reúne **{d['records']} fichas** y **{d['observations']} resultados publicados**. De estos, {cyber} ({pct(cyber,d['observations'])}) corresponden a pruebas clasificadas como ciberseguridad. La cobertura incluye cuestionarios y tareas de laboratorio. No permite estimar una probabilidad de acceso a sistemas reales.

**CISO.** Antes de comparar productos, priorizar la recuperación de los tamaños de muestra ausentes en {d['tests']-n} pruebas. Exigir el mismo protocolo, presupuesto y criterio de éxito. Un resultado externo original y una reproducción independiente tienen distinto valor probatorio.

**Dirección financiera.** Pedir ofertas sobre el mismo volumen de casos aceptados. Documentar coste de revisión y errores antes de atribuir ahorros. Los precios de ejemplo de [F010]({link}/docs/F010_AI_SECURITY_OBSERVATORY_HARDWARE_AND_COSTS.md) y el ejercicio sintético quedan fuera de cualquier estimación de retorno real.

## Cobertura acumulada al corte

{counts(d['inventory'])}.

Las fichas de frontera cubren {d['providers']} proveedores. Se cuentan registros editoriales, con posibles coincidencias de una misma familia entre catálogos. Los {d['frameworks']} frameworks y las ofertas comerciales se registran aparte.

| Área | Pruebas y variantes | Resultados |
|---|---:|---:|
{table(d['areas'])}

Cada resultado es una observación de modelo y prueba. La distribución por nivel de evidencia de las pruebas es {counts(d['levels'])}. El tamaño de muestra consta en {n} de {d['tests']} ({pct(n,d['tests'])}). Un campo vacío indica falta de registro en el catálogo, incluso cuando la publicación original pueda contenerlo.

## Evolución respecto al histórico

La referencia es el [corte {d['baseline']}]({link}/history/{d['baseline']}.json) del {d['baselineDay']}, activo en el índice congelado. La variación mide cobertura editorial entre dos estados. No se dispone aquí de una comparación intertrimestral validada. Las cifras de portada son acumuladas.

| Catálogo | Referencia | Actual | Diferencia |
|---|---:|---:|---:|
{table(d['comparison'])}

## Mercado y calidad de evidencia

Distribución de las afirmaciones revisadas en [F011]({link}/catalogs/F011_vendors.json) por nivel de evidencia del producto y tarea evaluados — {counts(d['vendors'])}. La selección es intencional. No mide cuota de mercado ni evalúa todas las capacidades de cada plataforma.

## Laboratorio separado · SOLO SIMULACIÓN

[F012]({link}/catalogs/F012_lab.json) contiene {sim['cases']} casos y {sim['runs']} ejecuciones sintéticas. A usa la primera lectura. B requiere coincidencia. Las derivaciones son simuladas y no representan revisiones humanas observadas.

| Regla | Decisiones sin respaldo | Derivaciones |
|---|---:|---:|
{table(sim['arms'])}

La reducción de decisiones sin respaldo en el ejemplo va acompañada de más derivaciones. En un piloto real conviene medir conjuntamente ambos indicadores, el tiempo de revisión y la calidad final.

## Reproducción y cierre

Desde la raíz del repositorio con historial Git completo, ejecutar `python3 scripts/quarterly.py check`. El generador lee los archivos de la revisión congelada y compara Markdown, CSV y JSON byte a byte. El JSON registra SHA-256 por entrada. El CSV distingue las unidades de recuento y los datos sintéticos.

El primer día de enero, abril, julio y octubre a las 07:25 UTC, el flujo selecciona el último commit de la línea principal anterior al comienzo del trimestre en UTC y genera un paquete de cierre para revisión. El responsable editorial debe comprobar los límites, contrastar las conclusiones y decidir su publicación. El avance público se conserva hasta que se apruebe una edición posterior.
"""
    out=io.StringIO()
    writer=csv.writer(out,lineterminator='\n')
    writer.writerow(['period','cut','commit','scope','metric','unit','value'])
    def row(scope,key,unit,value):
        writer.writerow([d['period'],d['day'],d['commit'],scope,key,unit,value])
    for key,v in d['inventory'].items():
        row('inventory',key,'records',v)
    for k in ['records','tests','observations','knownN','providers','frameworks']:
        row('summary',k,'tests' if k=='knownN' else k,d[k])
    for a,(t,r) in d['areas'].items():
        row('area',a,'tests',t)
        row('area',a,'observations',r)
    for scope in ['levels','vendors']:
        for k,v in sorted(d[scope].items()):
            row(scope,k,'tests' if scope=='levels' else 'offers',v)
    for k,(_,_,v) in d['comparison'].items():
        row('change',k,'difference',v)
    for k in ['cases','runs']:
        row(sim['kind'],k,k,sim[k])
    for k,(u,e) in sim['arms'].items():
        row(sim['kind'],k,'unsupported',u)
        row(sim['kind'],k,'escalated',e)
    return {DOC:report,'reports/F013.json':json.dumps(d,ensure_ascii=False,indent=2)+'\n','reports/F013.csv':out.getvalue()}


def main(mode):
    ref,day=REF,DAY
    if mode=='close':
        day=previous_end(datetime.now(timezone.utc).date())
        limit=(day+timedelta(days=1)).isoformat()+'T00:00:00Z'
        ref=git('rev-list','--first-parent','-1','--before='+day.isoformat()+'T23:59:59Z','HEAD').decode().strip()
        if not ref:
            raise ValueError('Sin corte previo a '+limit)
    elif mode not in ('check','generate'):
        raise ValueError(mode)
    data=snapshot(ref,day,lambda p:git('show',ref+':'+p))
    for path,s in render(data).items():
        target=Path(path)
        if mode=='check':
            if target.read_bytes()!=s.encode():
                raise ValueError('Diferencia en '+path)
        else:
            target.parent.mkdir(exist_ok=True,parents=True)
            target.write_bytes(s.encode())
    print('PASS',data['period'],ref,mode)


if __name__=='__main__':
    main(sys.argv[1])
