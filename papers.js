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
link(nav,t('English','Español'),t('?lang=en','?lang=es'))
document.title=t('Bibliografía','Bibliography')+' · AI Security Observatory'
add(app,'h1',t('Bibliografía de seguridad de IA','AI safety bibliography'))
add(app,'p',t('Consulta las fichas originales y las nuevas referencias de arXiv. El contraste de metadatos no implica revisión científica.','Browse original records and new arXiv references. Metadata checks do not imply scientific review.'))
const msg=add(app,'p',t('Cargando…','Loading…'))
const names={base:t('Corte original','Original records'),metadata:t('Metadatos contrastados','Metadata checked'),pending:t('Pendientes','Pending')}
function show([base,batch]){
 const items=[...batch,...base.map(x=>({...x,status:'base'}))]
 const stats=add(app,'div','','stats')
 const published=items.filter(x=>x.status!=='pending')
 for(const [k,v] of Object.entries({total:t('En bibliografía','In bibliography'),...names})){
  add(add(stats,'div',v),'b',k==='total'?published.length:items.filter(x=>x.status===k).length)
 }
 const bar=add(app,'div','','bar')
 const q=add(add(bar,'label',t('Título o identificador','Title or ID')),'input')
 q.type='search'
 function menu(label,values){
  const el=add(add(bar,'label',label),'select')
  for(const [id,title] of values)add(el,'option',title).value=id
  return el
 }
 const mode=menu(t('Colección','Collection'),[['all',t('Bibliografía','Bibliography')],...Object.entries(names)])
 const area=menu(t('Área','Topic'),[['all',t('Todas','All')],...topics.map((v,i)=>[i,v])])
 const save=add(bar,'button',t('Descargar JSON','Download JSON'))
 const count=add(app,'p');count.id='count';count.setAttribute('role','status')
 const list=add(app,'section')
 function render(){
  const rows=(mode.value==='all'?published:items.filter(x=>x.status===mode.value)).filter(x=>(area.value==='all'||String(x.topic)===area.value)&&[x.id,x.title,x.indexed_title||''].join(' ').toLowerCase().includes(q.value.trim().toLowerCase()))
  list.replaceChildren()
  count.textContent=rows.length+t(' referencias',' references')
  save.disabled=!rows.length
  for(const r of rows){
   const card=add(list,'article')
   add(card,'small',r.id+' · '+names[r.status])
   add(card,'h2',r.title)
   add(card,'p',topics[r.topic]||t('Sin clasificar','Unclassified'))
   if(r.indexed_title)add(card,'p',t('Título del índice — ','Indexed title — ')+r.indexed_title)
   link(card,'arXiv ↗','https://arxiv.org/abs/'+r.id)
  }
  save.onclick=()=>{
   const a=document.createElement('a')
   a.href=URL.createObjectURL(new Blob([JSON.stringify({topics,rows},null,2)],{type:'application/json'}))
   a.download='F016D-'+mode.value+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
  }
 }
 q.oninput=mode.onchange=area.onchange=render
 msg.textContent=t('Las áreas se aplican al lote nuevo. Para ver candidatos sin confirmar, elige Pendientes.','Topics apply to the new batch. Select Pending to see unconfirmed candidates.')
 render()
}
Promise.all(['002_papers','F016D_papers'].map(async name=>{
 const r=await fetch('catalogs/'+name+'.json')
 if(!r.ok)throw Error(name)
 return r.json()
})).then(show).catch(()=>{msg.textContent=t('No se pudo cargar la bibliografía.','Unable to load bibliography.')})
