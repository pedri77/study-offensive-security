(()=>{
'use strict'
const en=document.documentElement.lang==='en'
const t=(es,english)=>en?english:es
const home=t('index.html','en.html'),suffix=en?'?lang=en':''
const root=document.getElementById('languageLink')
const fresh=t('freshness.html','freshness.en.html')
const current=location.pathname.split('/').pop()||'index.html'
function el(p,tag,text='',cls=''){
 const e=document.createElement(tag);e.className=cls;e.textContent=text;p.append(e);return e
}
function link(p,title,url){const a=el(p,'a',title);a.href=url;return a}
const top=document.createElement('nav')
top.id='portalTop';top.setAttribute('aria-label',t('Navegación principal','Main navigation'))
document.body.prepend(top)
const routes=[
 ['◈ AI SECURITY',home],[t('Catálogo','Catalogue'),home+'#tiles'],
 [t('Resumen','Overview'),'executive.html'+suffix],[t('Biblioteca','Library'),'papers.html'+suffix],
 [t('Red científica','Research network'),'science.html'+suffix],[t('Linaje','Lineage'),'graph.html'+suffix],
 [t('Vigencia','Freshness'),fresh]]
for(const [title,url] of routes){
 const a=link(top,title,url)
 if(url.split('?')[0]===current)a.setAttribute('aria-current','page')
}
if(!root){
 const a=link(top,t('Portal y búsqueda','Portal and search'),home+'#globalQuery')
 if(current.startsWith('freshness'))a.remove()
 if(current.startsWith('freshness'))link(top,t('English','Español'),t('freshness.en.html','freshness.html'))
 return
}
top.append(root)
document.body.classList.add('portal-home')
const main=document.querySelector('main')
const heading=main.querySelector('h1')
const portal=document.createElement('div')
portal.id='portal';main.prepend(portal)
const hero=el(portal,'div','','hero')
hero.insertAdjacentHTML('beforeend','<svg class="orbit" aria-hidden="true" viewBox="0 0 300 260" fill="none"><g stroke="#70d5d5" opacity=".45"><circle cx="170" cy="118" r="104"/><circle cx="170" cy="118" r="74"/><circle cx="170" cy="118" r="40"/><path d="M66 118L134 53 246 47 210 118 130 118 150 153 240 195 246 47M134 53L130 118 173 222 240 195 210 118 134 53M66 118L173 222"/></g><g fill="#88edda"><circle cx="66" cy="118" r="5"/><circle cx="134" cy="53" r="7"/><circle cx="246" cy="47" r="4"/><circle cx="210" cy="118" r="9"/><circle cx="130" cy="118" r="5"/><circle cx="173" cy="222" r="5"/></g><circle cx="240" cy="195" r="7" fill="#ffc876"/></svg>')
const intro=el(hero,'div','','intro')
el(intro,'small',t('OBSERVATORIO  /  INTELIGENCIA Y EVIDENCIA','OBSERVATORY  /  RESEARCH AND EVIDENCE'))
intro.append(heading)
el(intro,'p',t('Consulta modelos, proyectos y publicaciones. Sigue cada dato hasta su fuente.','Explore models, projects and papers. Trace the data back to its source.'))
const finder=el(hero,'div','','finder')
finder.setAttribute('role','search');finder.setAttribute('aria-label',t('Búsqueda global','Global search'))
const q=el(finder,'input')
q.id='globalQuery';q.type='search';q.placeholder=t('Nombre, DOI, autor, ORCID o institución','Name, DOI, author, ORCID or institution')
q.setAttribute('aria-label',q.placeholder)
const kind=el(finder,'select');kind.id='globalKind';kind.setAttribute('aria-label',t('Colección global','Global collection'))
const types={all:t('Todo el portal','All collections'),catalog:t('Catálogo','Catalogue'),paper:t('Publicaciones','Publications'),org:t('Instituciones','Institutions'),test:t('Pruebas','Evaluations'),agent:t('Agentes','Agents'),market:t('Proveedores','Vendors'),source:t('Fuentes','Sources'),module:t('Módulos','Modules')}
for(const [id,label] of Object.entries(types))el(kind,'option',label).value=id
const clear=el(finder,'button',t('Limpiar','Clear'))
const msg=el(hero,'p',t('Cargando los índices…','Loading indexes…'))
msg.id='portalMessage';msg.setAttribute('role','status')
const results=el(hero,'div');results.id='portalResults'
const tiles=el(portal,'div','','tiles')
const signals=el(portal,'div','','signal')
const health=link(signals,t('Comprobando fuentes…','Checking sources…'),fresh)
const quality=el(signals,'span')
const date=el(signals,'span')
el(portal,'h2',t('Explorar el observatorio','Explore the observatory'))
const paths=el(portal,'div','','paths')
const modules=[
 [t('Mapa y colaboración','Map and collaboration'),'executive.html'+suffix],
 [t('Bibliografía científica','Research library'),'papers.html'+suffix],
 [t('Red de citas','Citation network'),'science.html'+suffix],
 [t('Linaje de modelos','Model lineage'),'graph.html'+suffix],
 [t('Pruebas y resultados','Tests and results'),'#benchmarks'],
 [t('Agentes','Agents'),'#agents'],[t('Modelos frontera','Frontier models'),'#frontier'],
 [t('Costes y hardware','Costs and hardware'),'#tco'],[t('Proveedores','Vendors'),'#market'],
 [t('Laboratorio','Lab'),'#lab'],[t('Histórico','History'),'#history'],
 [t('Informe trimestral','Quarterly report'),'#quarter'],[t('Fuentes y vigencia','Sources and freshness'),fresh],
 [t('API y descargas','API and downloads'),'#api'],[t('Glosario','Glossary'),'#glossary'],
 [t('Evidencias y límites','Evidence and limits'),'#evidence'],[t('Árbol de derivados','Derivative tree'),'#family'],
 [t('Metodología','Methods'),document.querySelector('header a').href]]
const fold=v=>String(v).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
const index=[]
function add(type,name,url,fields=[],id=''){
 index.push({type,name,url,id,search:fold([name,id,...fields].join(' '))})
}
function openSection(){
 const target=document.getElementById(location.hash.slice(1))
 if(!target)return
 for(let e=target;e;e=e.parentElement)if(e.tagName==='DETAILS')e.open=true
 if(target.tagName==='DETAILS')target.scrollIntoView()
}
window.addEventListener('hashchange',openSection)
portal.addEventListener('click',event=>{
 const a=event.target.closest('a')
 if(a?.getAttribute('href')?.startsWith('#'))setTimeout(openSection,0)
})
openSection()
for(const [name,url] of modules){const a=link(paths,name,url);el(a,'span','↗').setAttribute('aria-hidden','true');add('module',name,url)}
const title=el(portal,'h2',t('Catálogo de recursos','Resource catalogue'))
title.id='catalogue'
function metric(name,url){
 const a=link(tiles,'',url);const n=el(a,'strong','—');el(a,'span',name);return n
}
const items=metric(t('Fichas del catálogo','Catalogue records'),'#tiles')
const publications=metric(types.paper,'papers.html'+suffix)
const institutions=metric(t('Instituciones ROR','ROR institutions'),'executive.html'+suffix)
const citations=metric(t('Citas internas','Internal citations'),'science.html'+suffix)
let ready=false,failures=0,limit=12
function render(){
 results.replaceChildren()
 const words=fold(q.value.trim()).split(/\s+/)
 const message=!ready?t('Cargando…','Loading…'):failures?t('Cobertura parcial · ','Partial coverage · '):''
 if(!q.value.trim()&&kind.value==='all'){msg.textContent=message+t('Las 54 publicaciones del catálogo se incluyen una sola vez en la búsqueda.','The 54 catalogue papers appear only once in search.');return}
 const found=index.filter(x=>(kind.value==='all'||kind.value===x.type)&&words.every(w=>x.search.includes(w)))
 msg.textContent=message+found.length+t(' resultados',' results')
 for(const x of found.slice(0,limit)){
  const a=link(results,x.name,x.url)
  el(a,'small',types[x.type])
  if(x.type==='catalog')a.onclick=()=>{
   document.getElementById('clear').click()
   const local=document.getElementById('q');local.value=x.id;local.dispatchEvent(new Event('input',{bubbles:true}))
  }
 }
 if(found.length>limit){
  const more=el(results,'button',t('Mostrar más','Show more'))
  more.onclick=()=>{const last=limit;limit+=12;render();results.children[last]?.focus()}
 }
}
q.oninput=kind.onchange=()=>{limit=12;render()}
clear.onclick=()=>{q.value='';kind.value='all';q.focus();render()}
async function json(path){
 const r=await fetch(path,{signal:AbortSignal.timeout(12000)})
 if(!r.ok)throw Error(path)
 return r.json()
}
const cat=name=>json('catalogs/'+name+'.json')
async function loadCatalogue(){
 const data=await Promise.all(['001_github','002_models','002_datasets','002_spaces','003_frontier','004_models'].map(cat))
 for(const r of data.flat()){
  const id=r.repository||r.id
  add('catalog',id,'#tiles',[r.vendor,r.owner,r.publisher,r.license,r.title,r.task],id)
 }
 const original=await cat('002_papers')
 items.textContent=data.flat().length+original.length
}
async function loadPapers(){
 const d='data/v2/papers/',s='data/v2/science/'
 const m=await json(d+'index.json')
 const [base,supp,extra,oids,...parts]=await Promise.all([json(d+m.original),json(d+m.supplement),json(d+m.arxiv.path),json(s+'orcid.json'),...m.batches.map(x=>json(d+x.path))])
 const papers=base.concat(supp.filter(x=>x.status===m.supplement_status),parts.flat())
 if(papers.length!==m.total||new Set(papers.map(x=>x.id)).size!==papers.length)throw Error('papers')
 for(const r of papers){
  const x={...r,...extra[r.id]}
  add('paper',x.title,'science.html?lang='+t('es','en')+'&id='+encodeURIComponent(x.id),[x.id,x.doi,x.indexed_title,...x.authors,...(x.institutions||[]),...Object.values(oids.by_position[x.id]||{})])
 }
 publications.textContent=papers.length
 quality.textContent=papers.filter(x=>x.doi).length+t(' registros con DOI',' records with DOI')
}
async function loadNetwork(){
 const s='data/v2/science/'
 const [m,g]=await Promise.all([json(s+'coverage/index.json'),json(s+'locations.json')])
 const names=new Map()
 const rows=(await Promise.all(m.parts.map(p=>json(s+'coverage/'+p)))).flat()
 for(const r of rows)for(const [name,id] of r.openalex.institutions||[])names.set(id,name)
 for(const [id,name] of names){
  const p=g.places[id]
  add('org',name,'executive.html?lang='+t('es','en')+'&org='+encodeURIComponent(id),[id,p?.city,p?.country])
 }
 institutions.textContent=names.size
 date.textContent=t('Metadatos · ','Metadata · ')+m.start.slice(0,10)
}
async function loadHealth(){
 try{
  const [registry,history]=await Promise.all([cat('000C_sources'),json('history/index.json')])
  const data=freshness(registry,history,new Date().toISOString().slice(0,10))
  const active=data.rows.filter(r=>r.status!=='disabled')
  health.textContent=(data.counts.current||0)+' / '+active.length+t(' fuentes en plazo',' sources current')
  for(const r of registry)add('source',r.name,fresh,[r.source_id,r.publisher])
 }catch(e){health.textContent=t('Vigencia sin verificar','Freshness unknown');throw e}
}
async function init(){
 const tasks=[loadHealth(),loadCatalogue(),loadPapers(),loadNetwork(),
 Promise.all([json('data/v2/science/citations.json'),json('data/v2/science/coverage/edges.json')]).then(([a,b])=>{citations.textContent=a.edges.length+b.length}),
 cat('005_benchmarks').then(rows=>rows.forEach(r=>add('test',r.name,'#benchmarks',[r.id,r.source]))),
 cat('006_agents').then(rows=>rows.forEach(r=>add('agent',r.name,'#agents',[r.repo]))),
 cat('F011_vendors').then(rows=>rows.forEach(r=>add('market',r.vendor+' · '+r.product,'#market')))]
 const done=await Promise.allSettled(tasks)
 failures=done.filter(r=>r.status==='rejected').length
 index.sort((a,b)=>a.name.localeCompare(b.name,t('es','en')))
 ready=true
 render()
 portal.dataset.state=failures?'partial':'ready'
}
init()
})()
