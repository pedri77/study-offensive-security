'use strict'
const app=document.getElementById('app')
const en=new URLSearchParams(location.search).get('lang')==='en'
const t=(a,b)=>en?b:a
document.documentElement.lang=t('es','en')
function add(parent,tag,text='',cls=''){
 const e=document.createElement(tag)
 e.textContent=text;e.className=cls;parent.append(e);return e
}
function link(p,name,url){const a=add(p,'a',name);a.href=url;return a}
const topics=en?['Multilingual safety','Privacy','Factuality and RAG','Uncertainty and abstention','Evaluation quality','Agent reliability','Fairness','Moderation']:['Seguridad multilingüe','Privacidad','Factualidad y RAG','Incertidumbre y abstención','Calidad de evaluación','Fiabilidad de agentes','Equidad','Moderación']
const nav=add(app,'nav')
link(nav,t('← Observatorio','← Observatory'),t('./','en.html'))
link(nav,t('Bibliografía','Bibliography'),t('papers.html','papers.html?lang=en'))
link(nav,t('Red científica','Research network'),t('science.html','science.html?lang=en'))
const language=link(nav,t('English','Español'),'#')
const headline=t('Inteligencia científica','Scientific intelligence')
document.title=headline+' · AI Security Observatory'
add(app,'h1',headline)
const statusText=add(app,'p',t('Cargando…','Loading…'))
statusText.id='status';statusText.setAttribute('role','status')
function btn(p,name,action){const b=add(p,'button',name);b.onclick=action;return b}
function freq(list){
 const m=new Map()
 for(const k of list)m.set(k,(m.get(k)||0)+1)
 return [...m].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]))
}
function svg(parent,name,attrs){
 const e=document.createElementNS('http://www.w3.org/2000/svg',name)
 for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v)
 parent.append(e);return e
}
function line(parent,label,n,max,action){
 const el=add(parent,'div','','row')
 if(action)btn(el,label,action);else add(el,'span',label)
 add(add(el,'div','','track'),'i').style.width=100*n/Math.max(1,max)+'%'
 add(el,'b',n)
}
async function json(path){
 const r=await fetch(path)
 if(!r.ok)throw Error(path)
 return r.json()
}
async function start(){
 const dir='data/v2/papers/',s='data/v2/science/',c=s+'coverage/'
 const [m,idx,geo,land,links,refs,oid]=await Promise.all([dir+'index.json',c+'index.json',s+'locations.json',s+'land.json',c+'edges.json',s+'citations.json',s+'orcid.json'].map(json))
 const [base,batch,extra,...vols]=await Promise.all([m.original,m.supplement,m.arxiv.path,...m.batches.map(x=>x.path)].map(x=>json(dir+x)))
 const meta=new Map((await Promise.all(idx.parts.map(k=>json(c+k)))).flat().map(x=>[x.id,x]))
 const all=[...base,...batch.filter(x=>x.status===m.supplement_status),...vols.flat()]
 const edges=links.concat(refs.edges.map(x=>[x.from,x.to]))
 const orgs=new Map(),places=geo.places
 const regions=new Intl.DisplayNames([t('es','en')],{type:'region'})
 const country=k=>regions.of(k)||k
 for(const r of all){
  r.date=String(r.year||extra[r.id].submitted.slice(-4))
  r.series=r.year?r.source.split('.')[1]:'arxiv-'+(r.topic??'other')
  r.org=[]
  for(const [name,id] of meta.get(r.id)?.openalex.institutions||[]){
   orgs.set(id,name);if(!r.org.includes(id))r.org.push(id)
  }
  r.countries=[...new Set(r.org.map(id=>places[id].country))]
 }
 const countries=[...new Set(Object.values(places).map(p=>p.country))].sort((a,b)=>country(a).localeCompare(country(b)))
 const qs=new URLSearchParams(location.search)
 const bar=add(app,'div','','flex filters')
 function select(id,title,items){
  const el=add(add(bar,'label',title),'select')
  el.id=id
  for(const [k,v] of [['',t('Todo','All')],...items])add(el,'option',v).value=k
  el.value=qs.get(id)||''
  if(el.selectedIndex<0)el.value=''
  el.onchange=render
  return el
 }
 const nameOf=k=>k.startsWith('arxiv-')?(topics[k.slice(6)]||t('arXiv sin tema','Unclassified arXiv')):k
 const options=key=>[...new Set(all.map(r=>r[key]))].sort().map(v=>[v,nameOf(v)])
 const year=select('year',t('Año','Year'),options('date'))
 const topic=select('series',t('Serie ACL o tema arXiv','ACL series or arXiv topic'),options('series'))
 const region=select('region',t('País o territorio','Country or territory'),countries.map(k=>[k,country(k)]))
 const org=select('org',t('Institución','Institution'),[...orgs].sort((a,b)=>a[1].localeCompare(b[1])))
 const fields=[year,topic,region,org]
 btn(bar,t('Restablecer','Reset'),()=>{fields.forEach(x=>x.value='');render()})
 const tools=add(app,'div','','flex')
 const printFilters=add(app,'p');printFilters.id='printFilters'
 const stats=add(app,'div','','stats');stats.id='stats'
 const layout=add(app,'div','','layout')
 const results=add(app,'section');results.id='results'
 let report
 const download=btn(tools,t('Descargar informe JSON','Download JSON report'),()=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([JSON.stringify(report,null,2)],{type:'application/json'}))
  a.download='F016D5-report.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
 })
 btn(tools,t('Imprimir / PDF','Print / PDF'),()=>window.print())
 link(tools,t('Metodología','Methods'),'https://github.com/pedri77/study-offensive-security/blob/main/docs/F016D.5_AI_SECURITY_OBSERVATORY_SCIENTIFIC_INTELLIGENCE_EXECUTIVE_DASHBOARD.md')
 function block(title){
  const el=add(layout,'section');add(el,'h2',title);return el
 }
 const shape=land.map(poly=>poly.map(r=>'M'+r.map(([x,y])=>[x+180,90-y].join(',')).join('L')+'Z').join('')).join('')
 function render(){
  const url=new URL(location.href)
  for(const f of fields)if(f.value)url.searchParams.set(f.id,f.value);else url.searchParams.delete(f.id)
  history.replaceState(null,'',url)
  url.searchParams.set('lang',t('en','es'));language.href=url.href
  printFilters.textContent=fields.map(f=>f.selectedOptions[0].textContent).join(' · ')
  const subset=all.filter(r=>(!region.value||r.countries.includes(region.value))&&(!org.value||r.org.includes(org.value))&&(!topic.value||topic.value===r.series))
  const rows=subset.filter(r=>!year.value||year.value===r.date)
  const ids=new Set(rows.map(r=>r.id))
  const internal=edges.filter(([a,b])=>ids.has(a)&&ids.has(b))
  const centres=freq(rows.flatMap(r=>r.org)),nations=freq(rows.flatMap(r=>r.countries))
  const pairs=new Map()
  for(const r of rows)for(const [i,a] of r.org.entries())for(const b of r.org.slice(i+1)){
   const key=[a,b].sort().join(' ')
   if(!pairs.has(key))pairs.set(key,[])
   pairs.get(key).push(r.id)
  }
  const dated=freq(subset.map(r=>r.date)).sort((a,b)=>a[0].localeCompare(b[0]))
  const series=freq(rows.map(r=>r.series))
  const coverage={doi:rows.filter(r=>r.doi).length,orcid:rows.filter(r=>oid.by_position[r.id]).length,ror:rows.filter(r=>r.org.length).length,multi:rows.filter(r=>r.org.length>1).length}
  const stamps=geo.observed.slice(0,10)
  statusText.textContent=stamps+' · '+rows.length+' / '+all.length+t(' publicaciones en la selección',' publications selected')
  layout.replaceChildren();stats.replaceChildren();results.replaceChildren()
  download.disabled=!rows.length
  for(const [name,n] of [[t('Publicaciones','Records'),rows.length],[t('Citas internas','Internal links'),internal.length],[t('Instituciones ROR','ROR institutions'),centres.length],[t('Pares institucionales','Institution pairs'),pairs.size]])add(add(stats,'article',name),'strong',n)
  if(!rows.length){add(results,'p',t('Sin coincidencias. Restablece los filtros.','No matches. Reset the filters.'));return}
  const map=block(t('Presencia institucional','Institutional footprint'))
  const world=svg(map,'svg',{viewBox:'0 0 360 180',role:'img','aria-label':t('Ubicaciones institucionales por ROR','Institution locations by ROR')})
  svg(world,'path',{d:shape,fill:'#304b68','fill-rule':'evenodd'})
  for(const [id,n] of centres){
   const p=places[id]
   const dot=svg(world,'circle',{cx:p.lon+180,cy:90-p.lat,r:1+Math.sqrt(n)*.65,fill:id===org.value?'#ffcd70':'#6af1d9','fill-opacity':.78,stroke:'#102441','stroke-width':.22})
   svg(dot,'title',{}).textContent=orgs.get(id)+' · '+n
   dot.onclick=()=>{org.value=id;render()}
  }
  add(map,'small',coverage.ror+' / '+rows.length+t(' registros con ubicación. Los puntos representan instituciones y su tamaño refleja el número de artículos.',' records with locations. Points represent institutions and their size reflects article count.'))
  const loc=add(map,'details')
  add(loc,'summary',nations.length+t(' países y territorios · ver todos',' countries and territories · view all'))
  for(const [k,n] of nations)line(loc,country(k),n,nations[0][1],()=>{region.value=k;render()})
  link(map,'Natural Earth ↗','https://www.naturalearthdata.com/');link(map,' · OpenAlex ↗','https://openalex.org/')
  const time=block(t('Evolución por año','Yearly distribution'))
  for(const [k,n] of dated)line(time,k,n,Math.max(...dated.map(x=>x[1])),()=>{year.value=year.value===k?'':k;render()})
  add(time,'small',t('Mantiene todos los años para comparar. ACL llega hasta 2025. En arXiv se usa la primera entrega.','All years shown for comparison. ACL ends in 2025. arXiv uses first submission.'))
  const network=block(t('Red de colaboración','Collaboration network'))
  const hub=org.value||centres[0]?.[0]
  if(hub){
   link(network,orgs.get(hub)+' ↗',hub)
   const peers=add(network,'div');peers.id='partners'
   const hits=freq(rows.filter(r=>r.org.includes(hub)).flatMap(r=>r.org.filter(x=>x!==hub)))
   for(const [id,n] of hits)line(peers,orgs.get(id),n,hits[0][1],()=>{
    showPapers(rows.filter(r=>r.org.includes(hub)&&r.org.includes(id)),orgs.get(hub)+' × '+orgs.get(id))
    btn(results,t('Volver a la selección','Back to selection'),render);results.scrollIntoView()
   })
   if(!hits.length)add(network,'p',t('Sin socios documentados','No documented partners'))
  }
  add(network,'small',t('Selecciona un socio para consultar los trabajos compartidos. Cada pareja cuenta una vez por artículo. La coincidencia de afiliaciones no acredita un acuerdo formal.','Select a partner to see shared work. Each pair counts once per paper. Co-affiliation does not imply a formal agreement.'))
  const quality=block(t('Cobertura de metadatos','Metadata coverage'))
  for(const [k,n] of Object.entries(coverage))line(quality,({doi:'DOI · ACL',orcid:'ORCID · ACL',ror:'ROR',multi:t('Varias instituciones','Multiple institutions')})[k],n,rows.length)
  add(quality,'p',t('Denominador común de ','Common denominator of ')+rows.length+t(' registros. La cobertura de metadatos no mide la calidad experimental.',' records. Metadata coverage does not measure experimental quality.'))
  add(quality,'small',t('Se cuentan citas solo si ambas publicaciones están en la selección. Los filtros geográficos incluyen todos los socios del artículo.','Citation links require both endpoints in the selection. Geographic filters include all partners on matching papers.'))
  const groups=block(t('Temas y series','Topics and series'))
  for(const [k,n] of series)line(groups,nameOf(k),n,series[0][1],()=>{topic.value=topic.value===k?'':k;render()})
  const trend=block(t('Cambios en la muestra · 2024–2025','Sample changes · 2024–2025'))
  const changes=[...new Set(subset.filter(r=>['2024','2025'].includes(r.date)).map(r=>r.series))].map(k=>{
   const counts=['2024','2025'].map(y=>subset.filter(r=>r.date===y&&r.series===k).length)
   return {series:k,counts,delta:counts[1]-counts[0]}
  }).sort((a,b)=>b.delta-a.delta)
  const comparable=changes.filter(x=>x.counts.every(n=>n>0))
  for(const item of comparable)add(trend,'p',nameOf(item.series)+' · '+item.counts.join(' → ')+' ('+(item.delta>0?'+':'')+item.delta+')')
  if(!comparable.length)add(trend,'p',t('Sin pares de años comparables','No comparable years'))
  add(trend,'small',t('Solo grupos presentes en ambos años. Ventana fija independiente del selector anual. La selección de actas puede alterar el volumen.','Groups represented in both years only. Fixed window independent of the year filter. Proceedings selection can affect counts.'))
  report={date:stamps,filters:Object.fromEntries(fields.map(x=>[x.id,x.value])),coverage,annualAcrossYears:dated,series,comparison2024to2025:comparable,countryCounts:nations,institutions:centres.map(([id,n])=>({id,name:orgs.get(id),papers:n})),pairs:[...pairs].map(([key,papers])=>({institutions:key.split(' '),papers})),internal,records:rows.map(r=>({id:r.id,title:r.title,year:r.date,source:r.arxiv||r.url}))}
  showPapers(rows,t('Publicaciones de la selección','Selected papers'))
 }
 function showPapers(items,label){
  results.replaceChildren()
  add(results,'h2',label+' · '+items.length)
  const list=add(results,'div');list.id='papers'
  for(const r of items)link(list,r.date+' · '+r.title,'science.html?lang='+t('es','en')+'&id='+encodeURIComponent(r.id))
 }
 render()
}
start().catch(e=>{statusText.textContent=t('No se pudo cargar el corte.','Unable to load snapshot.');console.error(e)})
