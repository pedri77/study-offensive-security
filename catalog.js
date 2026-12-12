'use strict'
const sources = [
  ['GitHub','001_github',103],['Modelos','002_models',128],
  ['Datasets','002_datasets',33],['Spaces','002_spaces',37],
  ['Artículos','002_papers',54],['Frontera','003_frontier',20],['Especializados','004_models',25]
]
const clean = v => String(v).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
const join = (...xs) => xs.filter(Boolean).join(' · ')
const node = (tag, value='') => {
  const el=document.createElement(tag)
  el.textContent=value
  return el
}
const perPage=12
const labels={id:'Identificador',alias:'Alias',repository:'Repositorio',title:'Título',url:'Enlace',owner:'Propietario',owner_type:'Tipo de propietario',publisher:'Publicador',area:'Área',domain_candidate:'Dominio candidato',architecture:'Arquitectura',parameters:'Parámetros',size:'Tamaño',fp16_weights_gib:'Pesos FP16 (GiB)',safetensors_tag:'Safetensors',task:'Tarea',sdk:'SDK',format:'Formato',license:'Licencia',license_hint:'Licencia indicada',license_url:'Texto de la licencia',archived:'Archivado',gated_signal:'Acceso condicionado',base_model:'Modelo base',lineage_status:'Estado del linaje',lineage_tags:'Etiquetas de linaje',related_models:'Modelos relacionados',leaderboard_tag:'Tabla de resultados',eval_tag:'Etiqueta de evaluación',dataset_tags:'Datasets declarados',arxiv:'arXiv',arxiv_ids:'Artículos arXiv',github_id:'ID de GitHub',branch:'Rama',commit:'Commit',commit_at:'Fecha del commit',revision_short:'Revisión',revision_url:'Enlace a la revisión',readme_url:'README',vendor:'Proveedor',context:'Contexto',territories:'Territorios',latency_reference:'Referencia de latencia',usd_input_m:'USD por M tokens de entrada',usd_output_m:'USD por M tokens de salida',usd_example:'Ejemplo en USD',downloads_display:'Descargas (corte)',summary:'Resumen',updated:'Actualizado',observed_on:'Observado el',pilot:'Piloto',seed:'Semilla del inventario'}
const label=key=>labels[key]||key.replaceAll('_',' ')
let all=[], filtered=[], type='', page=0
function adapt(type, r, pilots){
  const id=r.repository||r.id
  const p=pilots.get(id)
  const name=r.title||id
  const info=join(p?.use,r.area,r.architecture,r.task,r.sdk,r.format,
    r.archived?'Archivado':'',r.gated_signal?'Acceso condicionado':'',
    r.lineage_status==='review_size_mismatch'?'Linaje en revisión':'',
    r.leaderboard_tag?'Tabla de resultados':'',r.arxiv?'arXiv '+id:'',r.vendor,r.context&&'Contexto '+r.context,r.summary)
  const badge=r.vendor?(r.usd_input_m==null?'Tarifa N/D':r.usd_input_m+' / '+r.usd_output_m+' USD por M'):r.license_hint||r.license||r.updated||r.observed_on
  return {type,id,name,info,badge,record:r,pilot:p,search:clean([name,info,p?.name,...Object.values(r)].join(' '))}
}
function link(text,url){
  const a=node('a',text)
  if(/^https:\/\//.test(url))a.href=url
  return a
}
function item(d){
  const li=node('li'), left=node('div'),detail=node('details'),dl=node('dl')
  left.append(node('small',d.type.toUpperCase()),node('br'),link(d.name+' ↗',d.record.url))
  const live=d.pilot?.observation
  const badge=live?live.value.toLocaleString('es-ES')+' '+live.metric+' · API':d.badge
  const price=node('b',badge)
  if(d.record.vendor && d.record.usd_input_m!=null){
    const value=estimate(d.record,$('tin').value,$('tout').value)
    price.append(node('br'),node('span',value===null?'Fuera del escenario':value.toLocaleString('es-ES',{maximumFractionDigits:6})+' USD estimados'))
  }
  li.append(left,node('span',d.info||d.id),price)
  for(const [key,value] of Object.entries(d.record)){
    const dd=node('dd')
    if(typeof value==='string' && value.startsWith('https://'))dd.append(link(value,value))
    else dd.textContent=value==null?'N/D':typeof value==='boolean'?(value?'Sí':'No'):value
    dl.append(node('dt',label(key)),dd)
  }
  const sum=node('summary','Datos y fuentes')
  sum.setAttribute('aria-label','Datos y fuentes de '+d.name)
  detail.append(sum,dl)
  li.append(detail)
  return li
}
function render(){
  $('cost').hidden=type!=='Frontera'
  const words=clean($('q').value.trim()).split(/\s+/)
  filtered=all.filter(d=>(!type||d.type===type)&&words.every(w=>d.search.includes(w)))
  if($('sort').value)filtered.sort((a,b)=>a.name.localeCompare(b.name,'es')*($('sort').value==='az'?1:-1))
  const pages=Math.max(1,Math.ceil(filtered.length/perPage))
  page=Math.min(Math.max(0,page),pages-1)
  $('list').replaceChildren(...filtered.slice(page*perPage,(page+1)*perPage).map(item))
  $('statusline').textContent=filtered.length?filtered.length+' de '+all.length+' fichas · '+(type||'Todas')+' · Página '+(page+1)+' de '+pages+' · Se exporta la selección completa':'Sin coincidencias. Prueba otra búsqueda o restablece los filtros.'
  $('pager').hidden=!filtered.length
  $('page').textContent=(page+1)+' / '+pages
  $('prev').disabled=!page
  $('next').disabled=page===pages-1
  $('save').disabled=!filtered.length
  for(const b of $('tiles').children)b.setAttribute('aria-pressed',String(b.value===type))
}
function estimate(r,input,output){
  if(!/^\d+$/.test(input)||!/^\d+$/.test(output)||r.usd_input_m==null)return null
  const i=Number(input),o=Number(output)
  if(i>100000||o>10000)return null
  return (i*r.usd_input_m+o*r.usd_output_m)/1e6
}
$('tin').oninput=$('tout').oninput=render
function resetPage(){page=0;render()}
function tile(name){
  const b=node('button')
  b.value=name
  const count=all.filter(d=>!name||d.type===name).length
  b.append(node('strong',count),name||'Todas')
  b.setAttribute('aria-label',count+' '+(name||'Todas'))
  b.onclick=()=>{type=name;resetPage()}
  return b
}
async function loadCatalog(){
  const pilots=new Map(data.map(p=>[p.id,p]))
  const batches=await Promise.allSettled(sources.map(async ([name,file,count])=>{
    const response=await fetch('./catalogs/'+file+'.json',{signal:AbortSignal.timeout(15000)})
    if(!response.ok)throw Error(file)
    const group=(await response.json()).map(r=>adapt(name,r,pilots))
    if(group.length!==count||new Set(group.map(d=>d.id)).size!==count||group.some(d=>!d.id||!d.record.url))throw Error(file)
    return group
  }))
  const failed=batches.flatMap((b,i)=>b.status==='rejected'?[sources[i][0]]:[])
  all=batches.flatMap(b=>b.status==='fulfilled'?b.value:[])
  $('notice').textContent=failed.length?'Carga incompleta. Recarga para recuperar '+failed.join(', '):''
  $('tiles').replaceChildren(...['',...sources.map(s=>s[0])].map(tile))
  resetPage()
  await initLineage()
}
async function refresh(){
  $('refresh').disabled=true
  $('live').textContent='Consultando…'
  const pilots=data.filter(d=>d.api)
  await Promise.all(pilots.map(async p=>{
    try{
      const res=await fetch(p.api,{credentials:'omit',signal:AbortSignal.timeout(10000)})
      if(!res.ok)throw Error()
      const j=await res.json(),gh=p.source==='GitHub',value=gh?j.stargazers_count:j.downloads
      if(!Number.isSafeInteger(value)||value<0)throw Error()
      p.observation={value,metric:gh?'estrellas':'descargas',at:new Date().toISOString(),revision:j.sha,modified:j.pushed_at||j.lastModified,archived:j.archived}
    }catch{delete p.observation}
  }))
  const missing=pilots.filter(p=>!p.observation)
  $('live').textContent=(8-missing.length)+'/8 consultas correctas · '+new Date().toLocaleString('es-ES')+(missing.length?' · Sin datos de API: '+missing.map(p=>p.name).join(', '):'')
  $('refresh').disabled=false
  if(all.length)render()
}
$('q').oninput=$('sort').onchange=resetPage
$('clear').onclick=()=>{type='';$('tin').value='100000';$('tout').value='10000';$('q').value='';$('sort').value='';resetPage()}
for(const [id,n] of [['prev',-1],['next',1]])$(id).onclick=()=>{page+=n;render();$('statusline').scrollIntoView();$('list').focus?.({preventScroll:true})}
$('save').onclick=()=>{
  const records=filtered.map(d=>({type:d.type,...d.record,...(d.record.vendor?{scenario:{input:$('tin').value,output:$('tout').value,usd:estimate(d.record,$('tin').value,$('tout').value)}}:{}),annotation:d.pilot?.use,live:d.pilot?.observation||null}))
  const a=node('a')
  a.href=URL.createObjectURL(new Blob([JSON.stringify(records,null,2)],{type:'application/json'}))
  a.download='observatorio-'+records.length+'.json'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
$('save').disabled=true
loadCatalog()
// Las consultas a GitHub y Hugging Face solo salen cuando la persona abre el panel de actividad.
let polled=false
$('activity').ontoggle=()=>{if($('activity').open&&!polled){polled=true;refresh()}}
$('refresh').onclick=refresh

const methods={finetune:'Ajuste',quantized:'Cuantización',merge:'Fusión',teacher:'Maestro de destilación'}
let edges=[], modelsById=new Map()
function renderTree(){
  function branch(id,visited,edge){
    const box=node('div')
    box.className='branch'
    if(edge){
      const label=node('small',methods[edge.method]+' · '+({declared:'declarado',external:'fuera del catálogo',review:'pendiente de revisión'})[edge.status])
      if(edge.status!=='declared')label.className='warn'
      box.append(label)
    }
    const model=modelsById.get(id)
    if(!model){box.append(node('span',id+' · ficha no disponible'));return box}
    box.append(link(id+' ↗',model.url),node('small',join(model.architecture,model.license||'Licencia sin identificar')))
    if(visited.includes(id)){box.append(node('span','Ciclo detectado. Rama detenida.'));return box}
    if(edge && edge.status==='review'){box.append(node('span','Vínculo en revisión. Se detiene la inferencia de linaje.'));return box}
    const parents=edges.filter(e=>e.child===id)
    if(!parents.length)box.append(node('span','Sin más relaciones registradas'))
    for(const parent of parents)box.append(branch(parent.parent,[...visited,id],parent))
    return box
  }
  $('tree').replaceChildren(branch($('ancestor').value,[]))
}
async function initLineage(){
  try{
    const response=await fetch('./catalogs/004_lineage.json',{signal:AbortSignal.timeout(15000)})
    if(!response.ok)throw Error()
    edges=await response.json()
    if(edges.length!==60)throw Error()
    modelsById=new Map(all.filter(x=>['Modelos','Especializados'].includes(x.type)).map(x=>[x.id,x.record]))
    const ids=[...new Set(edges.map(e=>e.child))].filter(id=>modelsById.has(id)).sort()
    if(!ids.length)throw Error()
    const select=$('ancestor')
    select.replaceChildren(...ids.map(id=>{const el=node('option',id);el.value=id;return el}))
    select.value=ids.includes('paulml/OGNO-7B')?'paulml/OGNO-7B':ids[0]
    select.disabled=false
    select.onchange=renderTree
    renderTree()
  }catch{
    $('ancestor').disabled=true
    $('ancestor').replaceChildren(node('option','Linaje no disponible'))
    $('tree').replaceChildren(node('p','No se pudo validar el inventario de relaciones.'))
  }
}

if(location.hash==='#family')$('family').open=true
