'use strict'
const params=new URLSearchParams(location.search), en=params.get('lang')==='en'
const t=(es,english)=>en?english:es
document.documentElement.lang=t('es','en')
const title=t('Grafo de evidencia','Evidence graph')
document.title=title+' · AI Security Observatory'
const $=id=>document.getElementById(id)
function add(parent,tag,text='',cls=''){
 const e=document.createElement(tag)
 e.textContent=text
 if(cls)e.className=cls
 parent.append(e)
 return e
}
function button(parent,text,action){
 const b=add(parent,'button',text)
 b.onclick=action
 return b
}
function link(parent,text,url){
 const a=add(parent,'a',text)
 a.href=url
 return a
}
function source(parent,text,url){
 if(new URL(url).protocol!=='https:')throw Error('URL')
 return link(parent,text+' ↗',url)
}
function select(parent,label,id,options){
 const input=add(add(parent,'label',label),'select')
 input.id=id
 for(const [key,name] of options)add(input,'option',name).value=key
 return input
}
const app=$('app'),nav=add(app,'nav')
link(nav,'← '+t('Observatorio','Observatory'),t('./','en.html'))
const language=link(nav,t('English','Español'),'#')
language.lang=t('en','es')
add(app,'h1',title)
add(app,'p',t('Explora el origen de cada modelo y comprueba qué fuente respalda la relación.','Explore model origins and check the source behind each relationship.'))
const msg=add(app,'p',t('Cargando…','Loading…'))
msg.setAttribute('role','status')
const labels={declared:t('Declarada','Declared'),review:t('En revisión','Under review'),external:t('Externa','External'),teacher:t('Profesor','Teacher'),finetune:t('Ajuste fino','Fine-tuning'),merge:t('Fusión','Merge'),quantized:t('Cuantización','Quantization'),card:t('Ficha del modelo','Model card'),hub_tag:t('Etiqueta del Hub','Hub tag')}
const model=t('Modelo','Model'),parentLabel=t('Origen','Origin'),statusLabel=t('Estado','Status'),methodLabel=t('Método','Method'),proof=t('Fuente','Source')
async function load(file){
 const r=await fetch('catalogs/'+file+'.json')
 if(!r.ok)throw Error(file)
 return r.json()
}
function start([edges,tests]){
 msg.textContent=''
 const stats=add(app,'div','','stats')
 const nodes=new Set(edges.flatMap(r=>[r.parent,r.child]))
 for(const [name,n] of [[t('Modelos','Models'),nodes.size],[t('Declaradas','Declared'),edges.filter(r=>r.status==='declared').length],[labels.review,edges.filter(r=>r.status==='review').length],[labels.external,edges.filter(r=>r.status==='external').length]]){
  add(add(stats,'div',name),'b',n)
 }
 const filters=add(app,'div','','bar')
 const q=add(add(filters,'label',t('Buscar modelo u origen','Search model or origin')),'input')
 q.id='query';q.type='search'
 function filter(field,label){
  return select(filters,label,field,[['',t('Todos','All')],...Array.from(new Set(edges.map(r=>r[field])),k=>[k,labels[k]])])
 }
 const method=filter('method',methodLabel),status=filter('status',statusLabel)
 const reset=button(filters,t('Limpiar','Reset'),()=>{q.value=method.value=status.value='';render()})
 const heading=add(app,'h2')
 heading.tabIndex=-1
 heading.setAttribute('aria-live','polite')
 const path=add(app,'div')
 path.id='path'
 const notice=add(app,'p')
 notice.id='notice'
 const related=add(app,'div')
 related.id='related'
 const sub=add(app,'h2',t('Tabla de relaciones','Relationship table'))
 const scroll=add(app,'div','','scroll')
 scroll.tabIndex=0;scroll.setAttribute('role','region');scroll.setAttribute('aria-label',sub.textContent)
 const table=add(scroll,'table'),head=add(add(table,'thead'),'tr')
 for(const h of [model,parentLabel,methodLabel,statusLabel,proof])add(head,'th',h)
 const body=add(table,'tbody')
 let chosen=edges.find(r=>JSON.stringify([r.child,r.parent,r.method])===params.get('edge'))
 function sync(){
  const url=new URL(location.href)
  for(const [key,v] of Object.entries({q:q.value,status:status.value,method:method.value,edge:chosen&&JSON.stringify([chosen.child,chosen.parent,chosen.method])})){
   if(v)url.searchParams.set(key,v)
   else url.searchParams.delete(key)
  }
  history.replaceState(null,'',url)
  url.searchParams.set('lang',t('en','es'))
  language.href=url.href
 }
 function focusEdge(r){
  chosen=r;render();heading.focus()
 }
 function inspect(id){
  const touching=edges.filter(r=>r.child===id||r.parent===id)
  related.replaceChildren()
  const h=add(related,'h2',id+' · '+touching.length)
  h.tabIndex=-1
  h.style.overflowWrap='anywhere'
  for(const r of touching)button(related,r.parent+' → '+r.child,()=>{
   q.value=method.value=status.value=''
   focusEdge(r)
  })
  h.focus()
 }
 function render(){
  const rows=edges.filter(r=>(!method.value||r.method===method.value)&&(!status.value||r.status===status.value)&&(r.child+' '+r.parent).toLowerCase().includes(q.value.trim().toLowerCase()))
  if(!rows.includes(chosen))chosen=rows[0]
  sync()
  body.replaceChildren();path.replaceChildren();related.replaceChildren()
  notice.textContent=''
  heading.textContent=rows.length+' / '+edges.length+' '+t('relaciones','relationships')
  path.style.display=chosen?'grid':'none'
  if(!chosen){notice.textContent=t('Sin resultados. Prueba a limpiar los filtros.','No results. Try clearing filters.');return}
  const r=chosen
  for(const [label,id] of [[parentLabel,r.parent],[model,r.child],[proof,r.url]]){
   if(path.children.length)path.insertAdjacentHTML('beforeend','<svg aria-hidden="true" viewBox="0 0 54 24"><path d="M0 12H51M42 3L51 12L42 21" fill="none" stroke="currentColor" stroke-width="2"/></svg>')
   const node=add(path,'div','','box node')
   add(node,'small',label)
   if(label===proof)source(node,labels[r.source],id)
   else button(node,id,()=>inspect(id))
  }
  notice.textContent=labels[r.method]+' · '+labels[r.status]+' — '+(r.status==='review'?t('Pendiente de contraste independiente.','Independent review pending.'):r.status==='external'?t('El origen queda fuera del catálogo.','The parent is outside the catalogue.'):t('La fuente declara la relación. No acredita rendimiento.','The source reports this link. It does not establish performance.'))
  for(const item of rows){
   const tr=add(body,'tr','',item===r?'active':'')
   button(add(tr,'td'),item.child,()=>focusEdge(item)).setAttribute('aria-pressed',String(item===r))
   for(const value of [item.parent,labels[item.method],labels[item.status]])add(tr,'td',value)
   source(add(tr,'td'),labels[item.source],item.url)
  }
 }
 q.value=params.get('q')||''
 for(const el of [method,status])el.value=params.get(el.id)||''
 for(const el of [q,method,status])el.oninput=render
 render()
 const panel=add(app,'details')
 add(panel,'summary',t('Comparar evidencia científica','Compare scientific evidence'))
 add(panel,'p',t('Compara dos protocolos del catálogo científico. El linaje no atribuye resultados a un modelo.','Compare two protocols from the research catalogue. Lineage does not assign results to a model.'))
 const fields=add(panel,'div','','grid')
 const choices=tests.map(b=>[b.id,b.id+' · '+b.name])
 const pair=['A','B'].map(k=>select(fields,t('Prueba ','Test ')+k,k,choices))
 pair[1].selectedIndex=1
 const cards=add(panel,'div','','grid')
 cards.id='comparison'
 function compare(){
  cards.replaceChildren()
  for(const input of pair){
   const b=tests.find(x=>x.id===input.value),card=add(cards,'div','','box')
   add(card,'small',b.id+' · '+b.level)
   add(card,'h2',b.name)
   add(card,'p',t('Muestra','Sample')+' · '+(b.n??t('Sin dato','Unknown')))
   add(card,'p',t('Resultados','Results')+' · '+b.results.length)
   add(card,'p',t('Sin clave canónica','Without canonical ID')+' · '+b.results.filter(x=>!x.canonical).length)
   add(card,'p',t('Unidad','Unit')+' · '+b.unit+' · k = '+(b.k??'—'))
   source(card,proof,b.url)
  }
 }
 pair.forEach(el=>el.onchange=compare)
 compare()
}
Promise.all([load('004_lineage'),load('005_benchmarks')]).then(start).catch(e=>{
 msg.textContent=t('Error de carga. Vuelve a abrir la página.','Loading failed. Please reload.')
 console.error(e)
})
