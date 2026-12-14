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
const nav=add(app,'nav')
link(nav,t('← Bibliografía','← Bibliography'),t('papers.html','papers.html?lang=en'))
link(nav,t('Datos de citas','Citation data'),'data/v2/science/citations.json')
const lang=link(nav,t('English','Español'),'#')
document.title=t('Red científica','Research network')+' · AI Security Observatory'
add(app,'h1',t('Red científica','Research network'))
const message=add(app,'p',t('Cargando…','Loading…'))
const params=new URLSearchParams(location.search)
function button(parent,text,fn){
 const b=add(parent,'button',text)
 b.onclick=fn
 return b
}
function show(rows,refs,tests){
 const byId=new Map(rows.map(r=>[r.id,r]))
 const edges=refs.edges
 const cited=id=>edges.filter(x=>x.to===id)
 const cites=id=>edges.filter(x=>x.from===id)
 const year=r=>String(r.year||r.submitted.slice(-4))
 const evidence=r=>tests.filter(x=>x.url.match(/arxiv\.org\/(?:html|pdf|abs)\/(\d{4}\.\d{5})/)?.[1]===r.id)
 message.textContent=t('Cobertura parcial. Las cifras cuentan citas localizadas dentro del catálogo. Una ausencia indica que no se ha documentado el vínculo.','Partial coverage. Counts reflect citations located within the catalogue. Missing links remain unconfirmed.')
 const stats=add(app,'div','','stats')
 for(const [label,n] of [[t('Publicaciones','Records'),rows.length],[t('Citas internas','Internal citations'),edges.length],[t('Con afiliación','With affiliation'),rows.filter(r=>r.institutions?.length).length],[t('Con DOI','With DOI'),rows.filter(r=>r.doi).length]])add(add(stats,'div',label),'b',n)
 const years=[...new Set(rows.map(year))].sort()
 const counts=years.map(y=>rows.filter(r=>year(r)===y).length)
 add(app,'small',t('Año de primera entrega en arXiv o de publicación en ACL','First arXiv submission or ACL publication year'))
 const timeline=add(app,'div')
 timeline.id='timeline'
 years.forEach((y,i)=>{
  const slot=add(timeline,'span',y+' · '+counts[i])
  add(slot,'i').style.width=100*counts[i]/Math.max(...counts)+'%'
 })
 const bar=add(app,'div','','bar')
 const q=add(add(bar,'label',t('Título, ID, firma o institución','Title, ID, author or institution')),'input')
 q.type='search'
 const filter=add(add(bar,'label',t('Cobertura','Coverage')),'select')
 for(const [id,title] of [['all',t('Todo','All')],['citations',t('Con citas internas','With internal links')],['evidence',t('Con pruebas vinculadas','Linked evaluations')],['acl','ACL'],['arxiv','arXiv']])add(filter,'option',title).value=id
 const pick=add(add(app,'label',t('Publicación seleccionada','Selected record')),'select')
 pick.id='paper'
 const info=add(app,'p')
 info.setAttribute('role','status')
 const network=add(app,'div')
 network.id='network'
 const related=add(app,'div')
 related.id='connections'
 function go(id){
  q.value='';filter.value='all';refresh(id);pick.focus()
 }
 function neighbors(key,value){
  related.replaceChildren()
  const matching=rows.filter(r=>r[key]?.includes(value))
  const heading=add(related,'h2',value+' · '+matching.length)
  heading.tabIndex=-1;heading.style.overflowWrap='anywhere'
  for(const r of matching)button(related,r.title,()=>go(r.id))
  heading.focus()
 }
 function draw(){
  network.replaceChildren();related.replaceChildren()
  const r=byId.get(pick.value)
  const url=new URL(location.href)
  if(r)url.searchParams.set('id',r.id)
  else url.searchParams.delete('id')
  history.replaceState(null,'',url)
  url.searchParams.set('lang',t('en','es'));lang.href=url.href
  info.textContent=pick.length+t(' resultados. Los vínculos incluyen todo el catálogo.',' matches. Links span the entire catalogue.')
  if(!r)return
  function side(incoming){
   const links=incoming?cited(r.id):cites(r.id)
   const box=add(network,'div','','box')
   add(box,'h2',(incoming?t('Citan este trabajo →','Citing works →'):t('→ Trabajos citados','→ Cited works'))+' · '+links.length)
   if(!links.length)add(box,'p',t('Sin vínculos documentados','No documented links'))
   for(const e of links){
    const target=byId.get(incoming?e.from:e.to)
    button(box,target.title,()=>go(target.id))
    add(box,'small',e.to+(e.locator?' · ['+e.locator+']':''))
    link(box,t('Ver fuente v1 ↗','View source v1 ↗'),'https://arxiv.org/html/'+e.from+'v1')
    add(box,'hr')
   }
  }
  side(true)
  const center=add(network,'div','','box')
  add(center,'small',year(r)+' · '+r.id+(r.version?' · '+r.version:''))
  add(center,'h2',r.title)
  link(center,t('Ficha original ↗','Source record ↗'),r.arxiv||r.url)
  if(r.doi)link(center,'DOI ↗','https://doi.org/'+r.doi)
  const benchmarks=evidence(r)
  if(benchmarks.length){
   add(center,'h3',t('Pruebas vinculadas','Linked evaluations'))
   for(const b of benchmarks)link(center,b.id+' · '+b.name+' · '+b.level,b.url)
  }
  for(const [k,name] of [['authors',t('Firmas','Authors')],['institutions',t('Instituciones','Institutions')]]){
   const items=r[k]||[]
   const panel=add(center,'details')
   add(panel,'summary',name+' · '+(items.length||'ND')+(k==='authors'&&r.authors_partial?'+':''))
   for(const v of items)button(panel,v,()=>neighbors(k,v))
  }
  side(false)
 }
 function refresh(id){
  const term=q.value.toLowerCase().trim()
  pick.replaceChildren()
  for(const r of rows){
   if(filter.value==='acl'&&!r.doi&&!r.year||filter.value==='arxiv'&&r.year||filter.value==='citations'&&!cited(r.id).length&&!cites(r.id).length||filter.value==='evidence'&&!evidence(r).length)continue
   if(![r.title,r.id,r.doi,...r.authors,...(r.institutions||[])].join(' ').toLowerCase().includes(term))continue
   add(pick,'option',r.title).value=r.id
  }
  if([...pick.options].some(o=>o.value===id))pick.value=id
  draw()
 }
 pick.onchange=draw
 q.oninput=filter.onchange=()=>refresh(pick.value)
 refresh(params.get('id')||'2406.18495')
 add(app,'p',t('Pulsa una firma o institución para localizar coincidencias literales. Un mismo nombre puede representar personas diferentes. Las afiliaciones corresponden al artículo.','Select an author or institution to find exact label matches. Names may refer to different people. Affiliations apply to the paper.'))
}
async function json(path){
 const r=await fetch(path)
 if(!r.ok)throw Error(path)
 return r.json()
}
async function start(){
 const dir='data/v2/papers/'
 const m=await json(dir+'index.json')
 const [base,batch,extra,...parts]=await Promise.all([m.original,m.supplement,m.arxiv.path,...m.batches.map(x=>x.path)].map(x=>json(dir+x)))
 const rows=[...base,...batch.filter(x=>x.status===m.supplement_status)].map(x=>({...x,...extra[x.id]})).concat(parts.flat())
 const [refs,tests]=await Promise.all(['data/v2/science/citations.json','catalogs/005_benchmarks.json'].map(json))
 show(rows,refs,tests)
}
start().catch(()=>{msg.textContent=t('No se pudo cargar la bibliografía.','Unable to load bibliography.')})
