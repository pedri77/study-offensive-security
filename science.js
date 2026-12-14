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
function show(rows,refs,tests,ids,providers){
 const observed=providers.observations
 for(const r of rows){
  r.orcid=ids.by_position[r.id]||{}
  r.edition=providers.editions[r.id]
  r.oa=observed.find(x=>x.id===r.id&&x.provider==='openalex'&&x.status==='match')
  r.cr=observed.find(x=>x.id===r.id&&x.provider==='crossref'&&x.status==='match')
 }
 const byId=new Map(rows.map(r=>[r.id,r]))
 const edges=refs.edges
 const cited=id=>edges.filter(x=>x.to===id)
 const cites=id=>edges.filter(x=>x.from===id)
 const year=r=>String(r.year||r.submitted.slice(-4))
 const evidence=r=>tests.filter(x=>x.url.match(/arxiv\.org\/(?:html|pdf|abs)\/(\d{4}\.\d{5})/)?.[1]===r.id)
 message.textContent=t('Cobertura parcial. Las cifras cuentan citas localizadas dentro del catálogo. Una ausencia indica que no se ha documentado el vínculo.','Partial coverage. Counts reflect citations located within the catalogue. Missing links remain unconfirmed.')
 const stats=add(app,'div','','stats')
 for(const [label,n] of [[t('Publicaciones','Records'),rows.length],[t('Citas internas','Internal citations'),edges.length],[t('Con afiliación','With affiliation'),rows.filter(r=>r.institutions?.length).length],[t('Con DOI','With DOI'),rows.filter(r=>r.doi).length]])add(add(stats,'div',label),'b',n)
 const summary=add(app,'p')
 summary.id='coverage'
 const verified=rows.filter(r=>r.cr&&r.oa).length
 const identified=rows.filter(r=>r.oa?.institutions.length).length
 summary.textContent=t('DOI contrastados con ambos proveedores','DOIs matched to both providers')+' · '+verified+' / '+rows.filter(r=>r.doi).length+'   |   ROR · '+identified+'   |   '+t('Citas por fuente','Citation sources')+' · arXiv '+refs.original+' / OpenAlex '+(edges.length-refs.original)
 link(app,t('Datos de cobertura','Coverage data'),'data/v2/science/coverage/index.json')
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
 const q=add(add(bar,'label',t('Título, ID, firma, ORCID o ROR','Title, ID, author, ORCID or ROR')),'input')
 q.type='search'
 const filter=add(add(bar,'label',t('Cobertura','Coverage')),'select')
 for(const [id,title] of [['all',t('Todo','All')],['citations',t('Con citas internas','With internal links')],['evidence',t('Con pruebas vinculadas','Linked evaluations')],['pilot',t('DOI contrastado','DOI cross-check')],['pending',t('DOI sin doble confirmación','DOI awaiting confirmation')],['edition',t('Versión editorial propuesta','Proposed publication link')],['orcid','ORCID'],['ror','ROR'],['acl','ACL'],['arxiv','arXiv']])add(filter,'option',title).value=id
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
    if(e.provider==='openalex')link(box,'OpenAlex ↗',byId.get(e.from).oa.work)
    else link(box,t('Ver fuente v1 ↗','View source v1 ↗'),'https://arxiv.org/html/'+e.from+'v1')
    add(box,'hr')
   }
  }
  side(true)
  const center=add(network,'div','','box')
  add(center,'small',year(r)+' · '+r.id+(r.version?' · '+r.version:''))
  add(center,'h2',r.title)
  link(center,t('Ficha original ↗','Source record ↗'),r.arxiv||r.url)
  if(r.doi)link(center,'DOI ↗','https://doi.org/'+r.doi)
  if(r.edition){
   add(center,'small',t('DOI y título coincidentes · versión pendiente de revisión','DOI and title match · version pending review'))
   link(center,r.edition.doi+' ↗','https://doi.org/'+r.edition.doi)
  }
  if(r.doi&&!(r.cr&&r.oa)){
   add(center,'small',t('Verificación parcial','Partial match')+' · Crossref '+providers.status[r.id].crossref+' / OpenAlex '+providers.status[r.id].openalex)
   if(r.oa)link(center,'OpenAlex ↗',r.oa.work)
  }
  const benchmarks=evidence(r)
  if(benchmarks.length){
   add(center,'h3',t('Pruebas vinculadas','Linked evaluations'))
   for(const b of benchmarks)link(center,b.id+' · '+b.name+' · '+b.level,b.url)
  }
  for(const [k,name] of [['authors',t('Firmas','Authors')],['institutions',t('Instituciones','Institutions')]]){
   const items=r[k]||[]
   const panel=add(center,'details')
   add(panel,'summary',name+' · '+(items.length||'ND')+(k==='authors'&&r.authors_partial?'+':''))
   for(const [i,v] of items.entries()){
    button(panel,v,()=>neighbors(k,v))
    if(k==='authors'&&r.orcid[i]){
     const oid=r.orcid[i]
     link(panel,'ORCID '+oid+' ↗','https://orcid.org/'+oid)
     button(panel,t('Obras con este ORCID','Works with this ORCID'),()=>{filter.value='all';q.value=oid;refresh(r.id);pick.focus()})
    }
   }
  }
  if(r.cr&&r.oa){
   const box=add(center,'div')
   box.id='providers'
   add(box,'h3',t('DOI, título y año coincidentes','DOI, title and year match'))
   add(box,'small',providers.observed_on)
   link(box,'Crossref ↗','https://api.crossref.org/works/'+r.doi)
   link(box,'OpenAlex ↗',r.oa.work)
   add(box,'p',t('Referencias registradas','Indexed references')+' · Crossref '+(r.cr.references??'ND')+' / OpenAlex '+(r.oa.references??'ND'))
   add(box,'p',t('Citas recibidas en OpenAlex','Citations in OpenAlex')+' · '+(r.oa.citations??'ND'))
   add(box,'small',t('Fuentes externas con cobertura diferente. Un cero puede indicar ausencia de datos.','External sources differ in coverage. Zero may indicate missing data.'))
   if(r.oa.institutions.length){
    add(box,'h3',t('Instituciones según OpenAlex','Institutions from OpenAlex'))
    for(const [name,ror] of r.oa.institutions){
     link(box,name+' · ROR ↗',ror)
     button(box,t('Buscar este ROR','Find this ROR'),()=>{filter.value='all';q.value=ror;refresh(r.id);pick.focus()})
    }
   }
  }
  side(false)
 }
 function refresh(id){
  const term=q.value.toLowerCase().trim()
  pick.replaceChildren()
  for(const r of rows){
   if(filter.value==='pending'&&(!r.doi||r.cr&&r.oa)||filter.value==='edition'&&!r.edition)continue
   if(filter.value==='pilot'&&!(r.cr&&r.oa)||filter.value==='orcid'&&!Object.keys(r.orcid).length||filter.value==='ror'&&!r.oa?.institutions.length)continue
   if(filter.value==='acl'&&!r.doi&&!r.year||filter.value==='arxiv'&&r.year||filter.value==='citations'&&!cited(r.id).length&&!cites(r.id).length||filter.value==='evidence'&&!evidence(r).length)continue
   if(![r.title,r.id,r.doi,r.edition?.doi,r.oa?.work,...Object.values(r.orcid),...(r.oa?.institutions.flat()||[]),...r.authors,...(r.institutions||[])].join(' ').toLowerCase().includes(term))continue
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
 const baseDir='data/v2/science/coverage/'
 const [ids,index,edges,editions]=await Promise.all([json('data/v2/science/orcid.json'),json(baseDir+'index.json'),json(baseDir+'edges.json'),json(baseDir+'editions.json')])
 const snapshot=(await Promise.all(index.parts.map(file=>json(baseDir+file)))).flat()
 const providers={observed_on:index.start.slice(0,10),observations:[],status:{},editions:editions.links}
 for(const r of snapshot){
  providers.status[r.id]={}
  for(const provider of ['openalex','crossref']){
   providers.observations.push({...r[provider],id:r.id,provider})
   providers.status[r.id][provider]=r[provider].status
  }
 }
 refs.original=refs.edges.length
 refs.edges.push(...edges.map(([from,to])=>({from,to,provider:'openalex'})))
 show(rows,refs,tests,ids,providers)
}
start().catch(()=>{msg.textContent=t('No se pudo cargar la bibliografía.','Unable to load bibliography.')})
