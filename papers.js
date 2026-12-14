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
link(nav,t('Red científica','Research network'),t('science.html','science.html?lang=en'))
link(nav,t('English','Español'),t('?lang=en','?lang=es'))
document.title=t('Bibliografía','Bibliography')+' · AI Security Observatory'
add(app,'h1',t('Bibliografía de seguridad de IA','AI safety bibliography'))
add(app,'p',t('Consulta las fichas originales y las referencias de arXiv y ACL Anthology. El contraste de metadatos no implica revisión científica.','Browse original records and references from arXiv and ACL Anthology. Metadata checks do not imply scientific review.'))
const msg=add(app,'p',t('Cargando…','Loading…'))
const names={acl:'ACL Anthology',base:t('Corte original','Original records'),metadata:t('Metadatos contrastados','Metadata checked'),pending:t('Pendientes','Pending')}
function show([base,batch,acl,extra]){
 const items=[...batch,...base.map(x=>({...x,status:'base'}))].map(x=>({...x,...extra[x.id]})).concat(acl)
 const stats=add(app,'div','','stats')
 const published=items.filter(x=>x.status!=='pending')
 for(const [k,v] of Object.entries({total:t('En bibliografía','In bibliography'),...names})){
  add(add(stats,'div',v),'b',k==='total'?published.length:items.filter(x=>x.status===k).length)
 }
 link(app,t('API bibliográfica v2','Bibliography API v2'),'data/v2/papers/index.json')
 const bar=add(app,'div','','bar')
 const q=add(add(bar,'label',t('Título, autor, institución o DOI','Title, author, institution or DOI')),'input')
 q.type='search'
 function menu(label,values){
  const el=add(add(bar,'label',label),'select')
  for(const [id,title] of values)add(el,'option',title).value=id
  return el
 }
 const mode=menu(t('Colección','Collection'),[['all',t('Bibliografía','Bibliography')],...Object.entries(names)])
 const series=[...new Set(acl.map(x=>x.source.split('.')[1]))].sort()
 const area=menu(t('Área','Topic'),[['all',t('Todas','All')],...topics.map((v,i)=>[i,v]),...series.map(k=>[k,'ACL · '+k])])
 const save=add(bar,'button',t('Descargar JSON','Download JSON'))
 const count=add(app,'p');count.id='count';count.setAttribute('role','status')
 const list=add(app,'section')
 function render(){
  const term=q.value.trim().toLowerCase().replace(/^https?:\/\/doi\.org\//,'')
  const exact=items.some(x=>x.id.toLowerCase()===term||x.doi?.toLowerCase()===term)
  const rows=(mode.value==='all'?published:items.filter(x=>x.status===mode.value)).filter(x=>(area.value==='all'||String(x.topic)===area.value||x.source?.split('.')[1]===area.value)&&(exact?(x.id.toLowerCase()===term||x.doi?.toLowerCase()===term):[x.id,x.title,x.indexed_title||'',x.doi,x.year,x.submitted,...(x.authors||[]),...(x.institutions||[])].join(' ').toLowerCase().includes(term)))
  list.replaceChildren()
  count.textContent=rows.length+t(' referencias',' references')
  save.disabled=!rows.length
  for(const r of rows){
   const card=add(list,'article')
   add(card,'small',r.id+' · '+names[r.status])
   add(card,'h2',r.title)
   if(r.status!=='pending')link(card,t('Ver conexiones','Explore connections'),'science.html?lang='+t('es','en')+'&id='+encodeURIComponent(r.id))
   add(card,'p',r.source||topics[r.topic]||t('Sin clasificar','Unclassified'))
   if(r.indexed_title)add(card,'p',t('Título del índice — ','Indexed title — ')+r.indexed_title)
   if(r.authors){
    const detail=add(card,'details')
    add(detail,'summary',r.authors[0]+' · '+r.authors.length+(r.authors_partial?'+ ':' ')+t('firmas','authors'))
    add(detail,'p',r.authors.join(' · '))
    if(r.institutions)add(detail,'p',r.institutions.join(' · '))
    if(r.review_source)link(detail,t('Revisión documentada a nivel de volumen','Review documented at volume level'),r.review_source)
   }
   if(r.status==='acl'){
    add(card,'p',new Intl.DateTimeFormat(document.documentElement.lang,{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(r.month+' 1, '+r.year+' UTC'))+' · '+r.license)
    link(card,'ACL ↗',r.url)
    if(r.doi)link(card,' · DOI ↗','https://doi.org/'+r.doi)
   }else{
    if(r.submitted)add(card,'p',r.submitted+' · '+r.version)
    link(card,'arXiv ↗','https://arxiv.org/abs/'+r.id)
   }
  }
  save.onclick=()=>{
   const a=document.createElement('a')
   a.href=URL.createObjectURL(new Blob([JSON.stringify({topics,rows},null,2)],{type:'application/json'}))
   a.download='F016D-'+mode.value+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
  }
 }
 q.oninput=mode.onchange=area.onchange=render
 msg.textContent=t('Los filtros distinguen áreas de arXiv y series ACL. Para ver candidatos sin confirmar, elige Pendientes.','Filters distinguish arXiv topics and ACL series. Select Pending to see unconfirmed candidates.')
 render()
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
 show([base,batch,parts.flat(),extra])
}
start().catch(()=>{msg.textContent=t('No se pudo cargar la bibliografía.','Unable to load bibliography.')})
