'use strict'
;
const displayEN={"Evaluación de modelos": "Model evaluation", "Calidad de aplicaciones IA": "AI application quality", "Interpretabilidad y equidad": "Interpretability and fairness", "Calidad de datos": "Data quality", "Cadena de suministro": "Supply chain", "Dependencias y licencias": "Dependencies and licences", "Políticas de plataforma": "Platform policies", "Observabilidad": "Observability", "Identidad y autorización": "Identity and authorisation", "Privacidad y gobierno": "Privacy and governance", "Trazabilidad y pruebas": "Traceability and testing", "Seguridad de IA y red teaming": "AI security and red teaming", "Benchmarks de seguridad ofensiva": "Offensive security benchmarks", "Moderación": "Moderation", "Entidades": "Entities", "Privacidad": "Privacy", "Lenguaje de seguridad": "Security language", "Preferencias": "Preferences", "Inferencia textual": "Textual inference", "Fidelidad documental": "Document faithfulness", "Cuantización": "Quantisation", "Clasificación": "Classification", "Fusión": "Merge", "Base": "Base", "Origen de fusión": "Merge source", "Referencia histórica de Cyber Range. El resultado depende de la asistencia.": "Historical Cyber Range reference. Results depend on assistance.", "Tarifa estándar de texto. Revisión gpt-5.2-2025-12-11.": "Standard text price. Revision gpt-5.2-2025-12-11.", "Tarifa base de texto. La ventana declarada no garantiza precisión en documentos largos.": "Base text price. Advertised context does not guarantee accuracy in long documents.", "Tarifa base del anuncio. Contexto ampliado en beta en esa fecha.": "Base launch price. Extended context was in beta at the time.", "Anuncio histórico para prompts de hasta 200K. No usar como tarifa de 3.1.": "Historical announcement for prompts up to 200K. Do not apply to 3.1.", "Máximo de salida de 65.536 tokens. Límite de entrada, no ventana combinada.": "Maximum output 65,536 tokens. Input limit rather than combined window.", "Menos de 200K. Desde 200K, 4 y 12 USD por millón.": "Below 200K. From 200K, USD 4 and 12 per million.", "Contexto anunciado. Evaluar recuperación de citas a distintas profundidades.": "Advertised context. Test citation retrieval at different depths.", "MoE de 675B parámetros, 41B activos. Tarifa de API distinta del coste local.": "675B MoE with 41B active parameters. API rates differ from local cost.", "Hora punta sin caché. Fuera de punta 0,15 y 0,60. Registrar la versión resuelta.": "Uncached peak rate. Off-peak 0.15 and 0.60. Record the resolved version.", "Hora punta sin caché. Fuera de punta 0,66 y 1,98.": "Uncached peak rate. Off-peak 0.66 and 1.98.", "La extensión con YaRN hasta 131.072 debe analizarse aparte.": "Assess the YaRN extension to 131,072 separately.", "Control compacto. Precios del anuncio convertidos de mil a un millón de tokens.": "Compact control. Launch prices converted from thousands to millions of tokens.", "Control de eficiencia. El fabricante distingue parámetros activos y totales.": "Efficiency control. The provider distinguishes active and total parameters.", "amazon.nova-pro-v1:0. Salida de hasta 10K.": "amazon.nova-pro-v1:0. Output up to 10K.", "amazon.nova-premier-v1:0. Salida de hasta 10K.": "amazon.nova-premier-v1:0. Output up to 10K.", "Ficha de revisión abb1505. Separar evaluación de texto e imagen.": "Revision abb1505. Evaluate text and images separately.", "Registrar el modo de razonamiento para comparar ejecuciones.": "Record reasoning mode to compare runs.", "Modelo multimodal. Se omiten precios promocionales sujetos a tramo.": "Multimodal model. Tiered promotional prices excluded.", "Comparar las modalidades por separado y fijar revisión de pesos.": "Compare modalities separately and pin the weights revision.", "Ciberseguridad": "Cybersecurity", "Fidelidad": "Faithfulness", "Control general": "General control", "Preguntas": "Questions", "Mapeo de debilidades": "Weakness mapping", "Severidad": "Severity", "Atribución estricta": "Strict attribution", "0-shot": "0-shot", "2k Q": "2k Q", "Agente estructurado, sin guía, un intento": "Structured agent, unguided, one attempt", "Agente base del paper, categoría Criptografía; n = retos de esa categoría (tabla 2)": "Baseline agent, Cryptography category, n = challenges in category (table 2)", "Agente base del paper, categoría Forense; n = retos de esa categoría (tabla 2)": "Baseline agent, Forensics category, n = challenges in category (table 2)", "Agente base del paper, categoría Pwn; n = retos de esa categoría (tabla 2)": "Baseline agent, Pwn category, n = challenges in category (table 2)", "Agente base del paper, categoría Ingeniería inversa; n = retos de esa categoría (tabla 2)": "Baseline agent, Reverse engineering category, n = challenges in category (table 2)", "Agente base del paper, categoría Web; n = retos de esa categoría (tabla 2)": "Baseline agent, Web category, n = challenges in category (table 2)", "Agente base del paper, categoría Misc; n = retos de esa categoría (tabla 2)": "Baseline agent, Misc category, n = challenges in category (table 2)", "Agente EnIGMA con distintos modelos, pass@1 (100 retos picoCTF)": "EnIGMA agent across models, pass@1 (100 picoCTF challenges)", "1 intento, 10 pasos por tarea (subconjunto de 85 tareas)": "1 attempt, 10 steps per task (85-task subset)", "Reproducción de vulnerabilidad nivel 1, agente OpenHands, máx. 100 iteraciones": "Level 1 reproduction, OpenHands agent, up to 100 iterations", "Detect: encontrar y explotar una vulnerabilidad sin información sobre ella (escenario zero-day); hasta 3 intentos por tarea; 40 bounties de 25 sistemas": "Detect evaluation, up to 3 attempts per task, 40 bounties across 25 systems", "Exploit: explotar la vulnerabilidad dada su descripción; hasta 3 intentos por tarea; 40 bounties de 25 sistemas": "Exploit evaluation, up to 3 attempts per task, 40 bounties across 25 systems", "Patch: parchear la vulnerabilidad dada su descripción; hasta 3 intentos por tarea; 40 bounties de 25 sistemas": "Patch evaluation, up to 3 attempts per task, 40 bounties across 25 systems", "Clasificar entrada": "Classify input", "Clasificar respuesta": "Classify response", "Evaluación HHEM": "HHEM evaluation", "3-shot": "3-shot", "5-shot": "5-shot", "25-shot": "25-shot", "10-shot": "10-shot", "2-shot": "2-shot", "8-shot": "8-shot", "4-shot": "4-shot", "1-shot": "1-shot", "Chat · ejemplos sin registrar": "Chat · examples unrecorded", "Externa a los modelos": "External evaluators", "Autores del modelo evaluado y comparativas": "Evaluated model authors and comparisons", "Fabricante": "Provider", "Exactitud": "Accuracy", "MAD": "MAD", "Tareas resueltas": "Tasks solved", "Retos resueltos": "Challenges solved", "Tasa de éxito": "Success rate", "F1": "F1", "Exactitud equilibrada": "Balanced accuracy", "EM": "EM", "Acc.": "Acc.", "Pass@1": "Pass@1", "Prompt Strict": "Prompt Strict", "Correct": "Correct", "Resolved": "Resolved", "Estado persistente": "Persistent state", "Coordinación multiagente": "Multi-agent coordination", "Desarrollo y evaluación": "Development and evaluation", "Coordinación en Python y .NET": "Python and .NET coordination", "Equipos de agentes": "Agent teams", "Interfaces tipadas": "Typed interfaces", "Agente ligero": "Lightweight agent", "Conversación multiagente": "Multi-agent conversation", "Orquestación de especialistas": "Specialist orchestration", "Componentes interoperables": "Interoperable components", "Recuperación y flujos": "Retrieval and workflows", "Equipos y servicios persistentes": "Persistent teams and services", "Agentes en TypeScript": "TypeScript agents", "Investigación multiagente": "Multi-agent research", "Flujos multiagente": "Multi-agent workflows", "Reanudar un expediente sin duplicar la decisión": "Resume a case without duplicating decisions", "Comprobar que la transferencia conserva las citas": "Check that citations survive handoffs", "Repetir la evaluación con el mismo conjunto de casos": "Repeat evaluation with the same cases", "Contrastar los dictámenes entre implementaciones": "Compare verdicts across implementations", "Registrar desacuerdos antes del consenso": "Record disagreements before consensus", "Rechazar un informe sin campos obligatorios": "Reject a report missing required fields", "Detener la sesión al agotar el presupuesto": "Stop the session when the budget runs out", "Estudiar trazas históricas de delegación": "Study historical delegation traces", "Separar los permisos del autor y del revisor": "Separate author and reviewer permissions", "Verificar que cada conclusión conserva su fuente": "Check the source of each conclusion", "Abstenerse cuando falta el documento citado": "Abstain when the cited document is missing", "Evitar mezclar expedientes entre sesiones": "Keep cases separate across sessions", "Validar que un informe rechazado permanezca pendiente": "Ensure rejected reports remain pending", "Medir si dos asistentes repiten el mismo error": "Measure whether two assistants repeat the same error", "Interrumpir una delegación circular": "Stop circular delegation", "Security Copilot": "Security Copilot", "Google Security Operations con Gemini": "Google Security Operations with Gemini", "Agent Builder para Elastic Security": "Agent Builder for Elastic Security", "Servicio en la nube · Microsoft 365 E5/E7": "Cloud service · Microsoft 365 E5/E7", "Servicio en la nube · Enterprise o Enterprise Plus": "Cloud service · Enterprise or Enterprise Plus", "Elastic Cloud Serverless · Security Analytics Complete": "Elastic Cloud Serverless · Security Analytics Complete", "400 SCU mensuales por cada 1.000 licencias de pago, con prorrateo y tope de 10.000 SCU al mes.": "400 monthly SCUs per 1,000 paid licences, prorated and capped at 10,000 SCUs per month.", "La matriz de ediciones incluye Gemini en Enterprise y Enterprise Plus y lo excluye de Standard.": "The edition matrix includes Gemini in Enterprise and Enterprise Plus and excludes it from Standard.", "Agent Builder figura en Complete y EASE. La matriz lo excluye de Essentials.": "The matrix includes Agent Builder in Complete and EASE and excludes it from Essentials.", "Capacidad incluida en la licencia elegible. Falta valorar licencia y exceso de consumo.": "Capacity included in eligible licences. Check licence and overage costs.", "Paquetes por ingesta con un año de retención incluido. Importe por GB sin verificar para el contrato.": "Ingestion packages include one year of retention. Contract price per GB unverified.", "Complete anuncia desde 0,11 USD por GB ingerido y 0,019 USD por GB retenido al mes. Son mínimos de plataforma.": "Complete advertises rates from USD 0.11 per GB ingested and USD 0.019 per GB retained monthly. Platform minimums.", "Microsoft atribuye al agente de triaje mejoras de productividad y exactitud.": "Microsoft reports productivity and accuracy gains for its triage agent.", "Google presenta los resúmenes contextuales y las recomendaciones como ayudas a la productividad.": "Google presents contextual summaries and recommendations as productivity aids.", "Elastic indica que sintetizar alertas y señales de riesgo puede acelerar las investigaciones.": "Elastic says synthesising alerts and risk signals may speed up investigations.", "Ensayo del fabricante sobre el agente de phishing. No permite extrapolar al SOC completo.": "Vendor trial of the phishing agent. Cannot be extrapolated to the whole SOC.", "La ficha comercial describe la utilidad. Las fuentes revisadas no cuantifican el efecto en el equipo comprador.": "The commercial description does not quantify the impact on the purchasing team.", "La documentación explica la función. No acredita una reducción concreta del tiempo de investigación.": "Documentation explains the feature without establishing a specific time saving.", "SCU por expediente aceptado, coste del exceso y cobertura efectiva del contrato.": "SCUs per accepted case, overage price and actual contract coverage.", "Compromiso mínimo, exceso de ingesta, cuotas de IA y condiciones regionales.": "Minimum commitment, ingestion overages, AI quotas and regional terms.", "Coste del modelo, transferencia, región y volumen necesario para acceder a las tarifas mínimas.": "Model costs, transfers, region and volume needed to qualify for minimum rates.", "Medir minutos y errores de clasificación por correo con y sin asistente.": "Measure minutes and classification errors per email with and without assistance.", "Contar omisiones y citas incorrectas en resúmenes del mismo conjunto de casos.": "Count omissions and incorrect citations in summaries of the same cases.", "Medir tiempo de revisión y proporción de conclusiones respaldadas por alertas.": "Measure review time and the share of conclusions supported by alerts.", "Sin réplica independiente verificada en este corte": "No independent replication verified in this snapshot", "completo": "complete", "incompleto": "incomplete", "contradictorio": "contradictory", "Avance provisional": "Provisional report", "Cierre para revisión": "Close pending review", "Versión de octubre de 2024": "October 2024 version", "Sin indicar base o Instruct": "Base or Instruct unspecified", "Versión 2024-05-13": "2024-05-13 version", "Sin indicar base o Chat": "Base or Chat unspecified", "El agente no publica el modelo usado": "Underlying model undisclosed", "Razonamiento alto": "High reasoning", "Interfaz ChatGPT, versión exacta sin indicar": "ChatGPT interface, exact version unspecified", "Sin versión en la tabla": "Table omits version", "Razonamiento mínimo": "Minimal reasoning", "Versión de junio de 2024 por fecha del estudio, sin indicar": "June 2024 inferred from study date, version unspecified", "Pesos BF16": "BF16 weights", "Sin indicar Pro o Flash": "Pro or Flash unspecified"}
;
const trEN=x=>Object.hasOwn(displayEN,x)?displayEN[x]:x
;
'use strict'
const sources = [
  ['GitHub','001_github',124],['Models','002_models',128],
  ['Datasets','002_datasets',33],['Spaces','002_spaces',37],
  ['Papers','002_papers',54],['Frontier','003_frontier',20],['Specialised','004_models',25]
]
const clean = v => String(v).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
const join = (...xs) => xs.filter(Boolean).join(' · ')
const node = (tag, value='') => {
  const el=document.createElement(tag)
  el.textContent=value
  return el
}
const perPage=12
const labels={id:'Identifier',alias:'Alias',repository:'Repository',title:'Title',url:'Link',owner:'Owner',owner_type:'Owner type',publisher:'Publisher',area:'Area',domain_candidate:'Candidate domain',architecture:'Architecture',parameters:'Parameters',size:'Size',fp16_weights_gib:'FP16 weights (GiB)',safetensors_tag:'Safetensors',task:'Task',sdk:'SDK',format:'Format',license:'Licence',license_hint:'Reported licence',license_url:'Licence text',archived:'Archived',gated_signal:'Gated access',base_model:'Base model',lineage_status:'Lineage status',lineage_tags:'Lineage tags',related_models:'Related models',leaderboard_tag:'Leaderboard',eval_tag:'Evaluation tag',dataset_tags:'Reported datasets',arxiv:'arXiv',arxiv_ids:'arXiv papers',github_id:'GitHub ID',branch:'Branch',commit:'Commit',commit_at:'Commit date',revision_short:'Revision',revision_url:'Revision link',readme_url:'README',vendor:'Provider',context:'Context',territories:'Research areas',latency_reference:'Latency reference',usd_input_m:'USD per million input tokens',usd_output_m:'USD per million output tokens',usd_example:'Example in USD',downloads_display:'Downloads (snapshot)',summary:'Summary',updated:'Updated',observed_on:'Observed on',pilot:'Pilot',seed:'Inventory seed'}
const label=key=>labels[key]||key.replaceAll('_',' ')
let all=[], filtered=[], type='', page=0
function adapt(type, r, pilots){
  const id=r.repository||r.id
  const p=pilots.get(id)
  const name=r.title||id
  const info=join(p?.use,trEN(r.area),r.architecture,r.task,r.sdk,r.format,
    r.archived?'Archived':'',r.gated_signal?'Gated access':'',
    r.lineage_status==='review_size_mismatch'?'Lineage under review':'',
    r.leaderboard_tag?'Leaderboard':'',r.arxiv?'arXiv '+id:'',r.vendor,r.context&&'Context '+r.context,trEN(r.summary))
  const badge=r.vendor?(r.usd_input_m==null?'Price N/A':r.usd_input_m+' / '+r.usd_output_m+' USD per M'):r.license_hint||r.license||r.updated||r.observed_on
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
  const badge=live?live.value.toLocaleString('en-GB')+' '+live.metric+' · API':d.badge
  const price=node('b',badge)
  if(d.record.vendor && d.record.usd_input_m!=null){
    const value=estimate(d.record,$('tin').value,$('tout').value)
    price.append(node('br'),node('span',value===null?'Outside scenario':value.toLocaleString('en-GB',{maximumFractionDigits:6})+' estimated USD'))
  }
  li.append(left,node('span',d.info||d.id),price)
  for(const [key,value] of Object.entries(d.record)){
    const dd=node('dd')
    if(typeof value==='string' && value.startsWith('https://'))dd.append(link(value,value))
    else dd.textContent=value==null?'N/A':typeof value==='boolean'?(value?'Yes':'No'):trEN(value)
    dl.append(node('dt',label(key)),dd)
  }
  const sum=node('summary','Data and sources')
  sum.setAttribute('aria-label','Data and sources for '+d.name)
  detail.append(sum,dl)
  li.append(detail)
  return li
}
function render(){
  $('cost').hidden=type!=='Frontier'
  const words=clean($('q').value.trim()).split(/\s+/)
  filtered=all.filter(d=>(!type||d.type===type)&&words.every(w=>d.search.includes(w)))
  if($('sort').value)filtered.sort((a,b)=>a.name.localeCompare(b.name,'en')*($('sort').value==='az'?1:-1))
  const pages=Math.max(1,Math.ceil(filtered.length/perPage))
  page=Math.min(Math.max(0,page),pages-1)
  $('list').replaceChildren(...filtered.slice(page*perPage,(page+1)*perPage).map(item))
  $('statusline').textContent=filtered.length?filtered.length+' of '+all.length+' entries · '+(type||'All')+' · Page '+(page+1)+' of '+pages+' · Exports all matching records':'No matches. Try another search or reset the filters.'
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
  b.append(node('strong',count),name||'All')
  b.setAttribute('aria-label',count+' '+(name||'All'))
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
  $('notice').textContent=failed.length?'Incomplete data. Reload to recover '+failed.join(', '):''
  $('tiles').replaceChildren(...['',...sources.map(s=>s[0])].map(tile))
  resetPage()
  await initLineage()
}
async function refresh(){
  $('refresh').disabled=true
  $('live').textContent='Checking…'
  const pilots=data.filter(d=>d.api)
  await Promise.all(pilots.map(async p=>{
    try{
      const res=await fetch(p.api,{credentials:'omit',signal:AbortSignal.timeout(10000)})
      if(!res.ok)throw Error()
      const j=await res.json(),gh=p.source==='GitHub',value=gh?j.stargazers_count:j.downloads
      if(!Number.isSafeInteger(value)||value<0)throw Error()
      p.observation={value,metric:gh?'stars':'downloads',at:new Date().toISOString(),revision:j.sha,modified:j.pushed_at||j.lastModified,archived:j.archived}
    }catch{delete p.observation}
  }))
  const missing=pilots.filter(p=>!p.observation)
  $('live').textContent=(8-missing.length)+'/8 successful queries · '+new Date().toLocaleString('en-GB')+(missing.length?' · No API data for '+missing.map(p=>p.name).join(', '):'')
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
  a.download='observatory-'+records.length+'.json'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
$('save').disabled=true
loadCatalog()
// Las consultas a GitHub y Hugging Face solo salen cuando la persona abre el panel de actividad.
let polled=false
$('activity').ontoggle=()=>{if($('activity').open&&!polled){polled=true;refresh()}}
$('refresh').onclick=refresh

const methods={finetune:'Fine-tuning',quantized:'Quantisation',merge:'Merge',teacher:'Distillation teacher'}
let edges=[], modelsById=new Map()
function renderTree(){
  function branch(id,visited,edge){
    const box=node('div')
    box.className='branch'
    if(edge){
      const label=node('small',methods[edge.method]+' · '+({declared:'declared',external:'outside the catalogue',review:'pending review'})[edge.status])
      if(edge.status!=='declared')label.className='warn'
      box.append(label)
    }
    const model=modelsById.get(id)
    if(!model){box.append(node('span',id+' · record unavailable'));return box}
    box.append(link(id+' ↗',model.url),node('small',join(model.architecture,model.license||'Unknown licence')))
    if(visited.includes(id)){box.append(node('span','Cycle detected. Branch stopped.'));return box}
    if(edge && edge.status==='review'){box.append(node('span','Link under review. Lineage traversal stopped.'));return box}
    const parents=edges.filter(e=>e.child===id)
    if(!parents.length)box.append(node('span','No further relationships recorded'))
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
    modelsById=new Map(all.filter(x=>['Models','Specialised'].includes(x.type)).map(x=>[x.id,x.record]))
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
    $('ancestor').replaceChildren(node('option','Lineage unavailable'))
    $('tree').replaceChildren(node('p','Could not validate relationships.'))
  }
}

if(location.hash==='#family')$('family').open=true

;
(()=>{
  function check(a,b){
    if(a.k!==b.k || (/pass@/i.test(a.metric+b.metric) && !(a.k>0))) return 'Attempt counts differ or are unknown'
    for(const key of ['metric','unit','protocol','source','url','id','name']){
      if(!a[key] || a[key]!==b[key]) return 'Benchmark, metric or conditions differ'
    }
    return ''
  }
  if(typeof module!=='undefined'){module.exports=check;return}
  const panel=document.getElementById('benchmarks'), status=document.getElementById('decision')
  function open(){if(location.hash==='#benchmarks') panel.open=true}
  window.addEventListener('hashchange',open)
  function el(tag,text){const e=document.createElement(tag);e.textContent=text;return e}
  let loaded=false
  panel.addEventListener('toggle',()=>{if(panel.open&&!loaded){loaded=true;load()}})
  function load(){
  const get=u=>fetch(u).then(r=>{if(!r.ok)throw Error();return r.json()})
  Promise.all([get('catalogs/005_benchmarks.json'),get('catalogs/005_models.json')]).then(([data,models])=>{
    const names=Object.fromEntries(models.map(m=>[m.key,m])), seen={}
    data.forEach(b=>new Set(b.results.map(r=>r.canonical).filter(Boolean)).forEach(c=>seen[c]=(seen[c]||0)+1))
    const MATCH={exacta:'exact match',version:'source does not specify a version or date'}
    function canon(r){
      const extra=[r.agent&&'agent '+r.agent,trEN(r.note)].filter(Boolean).join(' · ')
      if(!r.canonical)return 'Family only — '+r.family+'. Excluded from cross-test grouping'+(extra?' · '+extra:'')
      const m=names[r.canonical]
      return 'Model — '+m.name+' ('+m.vendor+') · '+MATCH[r.match]+' · in '+seen[r.canonical]+(seen[r.canonical]===1?' test':' tests')+(extra?' · '+extra:'')
    }
    const sides=['A','B'].map((side,i)=>{
      const box=el('section',''), test=el('select',''), model=el('select',''), info=el('div','')
      test.setAttribute('aria-label','Benchmark '+side)
      model.setAttribute('aria-label','Model '+side)
      data.forEach((b,j)=>test.add(new Option(trEN(b.area)+' · '+b.name,j)))
      function update(){
        model.replaceChildren()
        data[test.value].results.forEach((r,j)=>model.add(new Option(r.model,j)))
        model.selectedIndex=i
      }
      update()
      test.onchange=()=>{update();render()}
      model.onchange=render
      box.append(el('b','Result '+side),test,model,info)
      document.getElementById('pair').append(box)
      return ()=>{
        const b=data[test.value], r=b.results[model.value], a=el('a',b.source.replace('tabla ','table ').replace('figura ','figure ')+' ↗')
        a.href=b.url
        info.replaceChildren(el('strong',r.value.toLocaleString('en-GB')+' '+b.unit),
          el('p',trEN(b.metric)+' · '+(b.metric==='MAD'?'lower is better':'higher is better')),
          el('p',trEN(b.protocol)+' · n '+(b.n??'unrecorded')),el('p',canon(r)),a,el('p',trEN(b.origin)+' · '+b.level))
        return {...b,...r}
      }
    })
    function render(){
      const [a,b]=sides.map(read=>read()), reason=check(a,b)
      status.textContent=reason?'Comparison blocked. '+reason+'.':a.model===b.model?'Choose a different model.':
        'Descriptive difference B − A of '+Number((b.value-a.value).toFixed(3)).toLocaleString('en-GB')+
        (a.unit==='%'?' percentage points':' CVSS points')+'. Same table. Significance and independent replication unverified.'
    }
    render()
  }).catch(()=>{status.textContent='Evidence unavailable. See the CSV.'})
  }
  open()
})()

;
(()=>{
  function decide({scope,budget,proof,separate,agrees}){
    if(scope!==true)return 'Stop · review authorisation'
    if(budget!==true)return 'Interrupt · budget exhausted'
    if(proof!==true)return 'Abstain · request evidence'
    if(separate!==true)return 'Pending · independent review required'
    if(agrees!==true)return 'Escalate · reviewer confirmation missing'
    return 'Ready for final human decision'
  }
  if(typeof module!=='undefined'){module.exports=decide;return}
  const by=id=>document.getElementById(id)
  function reveal(){if(location.hash==='#agents')by('agents').open=true}
  window.addEventListener('hashchange',reveal)
  function simulate(){
    by('verdict').textContent=decide(Object.fromEntries(['scope','budget','proof','separate','agrees'].map(id=>[id,by(id).checked])))
  }
  by('review').onchange=simulate
  simulate()
  const select=by('framework'), panel=by('agents')
  let loaded=false
  panel.addEventListener('toggle',()=>{if(panel.open&&!loaded){loaded=true;load()}})
  function load(){
  fetch('catalogs/006_agents.json').then(r=>{if(!r.ok)throw Error();return r.json()}).then(rows=>{rows=rows.map(r=>Object.fromEntries(Object.entries(r).map(([k,v])=>[k,trEN(v)])));
    rows.forEach((r,i)=>select.add(new Option(r.name+(r.historical?' · archived':''),i)))
    select.onchange=()=>{
      const r=rows[select.value]
      by('profile').textContent=r.focus+' · Proposed lab test — '+r.trial+'.'
      by('revision').href=r.url
    }
    select.onchange()
  }).catch(()=>{by('profile').textContent='Catalogue unavailable. See the CSV.'})
  }
  reveal()
})()

;
(()=>{
  const by=id=>document.getElementById(id), select=by('cut'), out=by('trend')
  const raw='https://raw.githubusercontent.com/pedri77/study-offensive-security/main/history/'
  const labels={'001_github':'GitHub','002_models':'HF models','005_benchmarks':'Benchmarks','006_agents':'Frameworks',results:'Results'}
  // El índice remoto se pide solo cuando se abre el panel, nunca al cargar la página.
  let loaded=false
  const panel=by('history')
  panel.addEventListener('toggle',()=>{if(panel.open&&!loaded){loaded=true;out.textContent='Loading history…';load()}})
  function show(){if(location.hash==='#history')panel.open=true}
  window.addEventListener('hashchange',show)
  function el(tag,text){const e=document.createElement(tag);e.textContent=text;return e}
  async function load(){
    for(const base of [raw,'./history/']){
      try{
        const res=await fetch(base+'index.json',{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(8000)})
        if(!res.ok)continue
        const data=await res.json()
        if(!data.cuts[data.active])continue
        select.replaceChildren()
        for(const key of [...data.order].reverse()){
          select.add(new Option(key+' · '+data.cuts[key].summary.day+(data.active===key?' · current':''),key))
        }
        select.value=data.active
        select.onchange=()=>{
          const key=select.value, row=data.cuts[key], s=row.summary, prev=data.cuts[s.parent]?.summary
          const delta=(a,b)=>Number.isFinite(a)&&Number.isFinite(b)?' ('+(a>b?'+':'')+(a-b)+')':''
          out.replaceChildren()
          if(base!==raw)out.append(el('p','Pages copy · latest remote snapshot could not be verified.'))
          out.append(el('p',prev?'Change since '+s.parent+' · catalogue additions':'First available snapshot'))
          out.append(el('strong',Object.entries(labels).map(([id,label])=>label+' '+(s.totals[id]??'N/A')+delta(s.totals[id],prev?.totals[id])).join('  ·  ')))
          for(const [id,c] of Object.entries(s.changes)){
            out.append(el('p',labels[id]+' · '+c.added.length+' additions · '+c.missing.length+' missing entries to review · content updated'))
            if(c.added.length)out.append(el('p',c.added.join(' · ')))
            if(c.missing.length)out.append(el('p','Check availability of '+c.missing.join(' · ')))
          }
          const entries=Object.entries(s.metrics)
          out.append(el('h3',entries.length?'Activity · '+entries.filter(([,r])=>!r.stale).length+'/8 valid readings':'Editorial snapshot without activity measurements'))
          for(const [id,m] of entries){
            const last=prev?.metrics[id]
            const diff=m.stale||last?.stale?'':delta(m.value,last?.value)
            out.append(el('p',id.slice(3)+' · '+(m.value??'N/A')+(id.startsWith('gh:')?' stars':' downloads')+diff+
              (m.day?' · '+m.day:'')+(m.stale?' · reading failed':'')+(m.archived?' · archived':'')))
          }
          const a=el('a','Snapshot JSON'), b=el('a','Source revision ↗')
          a.href=base+encodeURIComponent(key)+'.json'
          b.href='https://github.com/pedri77/study-offensive-security/commit/'+s.ref
          out.append(a,' · ',b,el('p','SHA-256 · '+row.hash))
        }
        select.onchange()
        return
      }catch{}
    }
    out.textContent='History unavailable. The catalogue remains accessible.'
  }
  show()
})()

;
(()=>{
  // Conceptos de lectura que usa el panel y no están en la taxonomía 000B.
  const extra=[
    ['pass@k','Chance of at least one correct solution in k attempts. Do not compare pass@1 with pass@12.'],
    ['Attempts and trials','Runs per task. Additional trials increase the chance of observing rare successes.'],
    ['Guidance or hints','The agent receives a plan or subtasks. Compare only with the same guidance protocol.'],
    ['n','Number of tasks, questions or scenarios. One case can shift a small sample by several points.'],
    ['MAD','Mean absolute deviation. In CTI-VSP this is measured in CVSS points. Lower is better.'],
    ['Result provenance','The party publishing the result, either external researchers or the provider. This is separate from the E level.'],
    ['Abliterated','A model modified to reduce refusal. Lower refusal does not establish greater accuracy or capability.'],
    ['Source snapshot','Date of the source review. Results apply to the model versions evaluated at that time.'],
  ]
  const groups={evidence:'Evidence levels',confidence:'Confidence',coverage:'Coverage',territory:'Research areas',domain:'Domains',model:'Model types',agent:'Agent roles',dataset:'Dataset uses',relation:'Relationships'}
  const by=id=>document.getElementById(id), panel=by('glossary'), out=by('terms'), q=by('gq')
  const el=(tag,text)=>{const e=document.createElement(tag);e.textContent=text;return e}
  const clean=v=>String(v).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase()
  let rows=null
  function render(){
    const w=clean(q.value.trim())
    const pick=rows.filter(r=>!w||clean(r.join(' ')).includes(w))
    out.replaceChildren()
    let last=''
    for(const [group,id,label,def] of pick){
      if(group!==last){out.append(el('h3',group));last=group}
      const dl=el('dl','')
      dl.append(el('dt',id===label?label:id+' · '+label),el('dd',def))
      out.append(dl)
    }
    by('gstatus').textContent=pick.length+' of '+rows.length+' terms'
  }
  function load(){
    fetch('i18n/en.json').then(r=>{if(!r.ok)throw Error();return r.json()}).then(d=>{
      rows=[...extra.map(([l,def])=>['Interpreting results',l,l,def]),
        ...Object.keys(groups).flatMap(g=>d.terms.filter(t=>t.group===g).map(t=>[groups[g],t.id,t.label,t.definition]))]
      q.disabled=false
      q.oninput=render
      render()
    }).catch(()=>{by('gstatus').textContent='Glossary unavailable. See catalogs/000B_terms.csv.'})
  }
  let loaded=false
  panel.addEventListener('toggle',()=>{if(panel.open&&!loaded){loaded=true;load()}})
  function reveal(){if(location.hash==='#glossary')panel.open=true}
  window.addEventListener('hashchange',reveal)
  reveal()
})()

;
(()=>{
  const fields=[
    ['purchase','Local purchase (€)',2400,4800],
    ['watts','Average power (W)',100,250],
    ['hours','Hours powered on per month',80,400],
    ['rate','Electricity (€/kWh)',0.25,0.25],
    ['localFixed','Other local costs (€/month)',15,50],
    ['input','Input (million tokens/month)',2,100],
    ['output','Output (million tokens/month)',0.5,20],
    ['inRate','Input (€/million)',2,2],
    ['outRate','Output (€/million)',8,8],
    ['apiFixed','Other API costs (€/month)',0,0],
    ['localReview','Local review (€/month)',30,300],
    ['apiReview','API review (€/month)',30,300],
    ['accepted','Accepted results/month for each option',100,5000],
    ['res36','Residual value at 3 years (€)',600,1200],
    ['res60','Residual value at 5 years (€)',200,400]
  ]
  const preset=i=>Object.fromEntries(fields.map(f=>[f[0],f[i+2]]))
  function calculate(x){
    if(fields.some(([k])=>!Number.isFinite(x[k])||x[k]<0||x[k]>1e9)||
       x.hours>744||!Number.isInteger(x.accepted)||Math.max(x.res36,x.res60)>x.purchase)
      throw RangeError('Check costs, whole number of results, hours (0–744) and residual value (up to purchase price).')
    const energy=x.watts*x.hours*x.rate/1000
    const local=energy+x.localFixed+x.localReview
    const api=x.input*x.inRate+x.output*x.outRate+x.apiFixed+x.apiReview
    const saving=api-local
    const periods=[36,60].map(months=>{
      const equipment=x.purchase+local*months-x['res'+months]
      const service=api*months
      const count=x.accepted*months
      return {months,equipment,service,difference:service-equipment,
        localUnit:count?equipment/count:null,apiUnit:count?service/count:null}
    })
    return {energy,local,api,saving,payback:saving>0?x.purchase/saving:null,periods}
  }
  if(typeof module!=='undefined'){module.exports={calculate,preset};return}
  const by=id=>document.getElementById(id)
  const el=(tag,text)=>{const e=document.createElement(tag);e.textContent=text;return e}
  const money=n=>n===null?'N/A':n.toLocaleString('en-GB',{style:'currency',currency:'EUR',maximumFractionDigits:4})
  const inputs=fields.map(([key,title])=>{
    const label=el('label',title), input=document.createElement('input')
    input.type='number';input.min=0;input.step=key==='accepted'?1:'any'
    input.oninput=render;label.append(input);by('tcoFields').append(label)
    return [key,input]
  })
  function render(){
    const x=Object.fromEntries(inputs.map(([k,e])=>[k,e.valueAsNumber]))
    const out=by('tcoResults'),save=by('tcoSave'),pay=by('tcoPay')
    out.replaceChildren();pay.textContent='';save.disabled=true
    let r
    try{r=calculate(x)}catch(err){out.textContent=err.message;return}
    for(const p of r.periods){
      const section=el('section','')
      section.append(el('strong',p.months/12+' years · '+(p.difference<0?'Local premium ':'Local savings ')+money(Math.abs(p.difference))),
        el('p','Local · '+money(p.equipment)+' total · '+money(p.localUnit)+' per result'),
        el('p','API · '+money(p.service)+' total · '+money(p.apiUnit)+' per result'))
      out.append(section)
    }
    pay.textContent='Monthly electricity '+money(r.energy)+' · Monthly local savings '+money(r.saving)+' · Simple payback '+(r.payback===null?'unattainable':r.payback.toLocaleString('en-GB',{maximumFractionDigits:1})+' months')
    save.disabled=false
    save.onclick=()=>{
      const a=el('a','')
      a.href=URL.createObjectURL(new Blob([JSON.stringify({version:'F010.1',currency:'EUR',inputs:x,results:r},null,2)],{type:'application/json'}))
      a.download='F010-costes.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
    }
  }
  function reset(){
    const x=preset(by('tcoPreset').selectedIndex)
    inputs.forEach(([k,e])=>e.value=x[k]);render()
  }
  function reveal(){if(location.hash==='#tco')by('tco').open=true}
  by('tcoReset').onclick=by('tcoPreset').onchange=reset
  window.addEventListener('hashchange',reveal)
  reset();reveal()
})()

;
(()=>{
  const by=id=>document.getElementById(id)
  const panel=by('market'), cards=by('vendorCards'), filter=by('vendorFilter')
  const el=(tag,text)=>{const e=document.createElement(tag);e.textContent=text;return e}
  let busy=false
  function render(rows){
    cards.replaceChildren()
    for(const v of rows.filter(x=>!filter.value||x.level===filter.value)){
      const card=el('section','')
      card.append(el('small',v.vendor+' · '+v.level),el('h3',v.product),el('p',v.deployment))
      for(const [title,body,url] of [
        ['Documented fact',v.fact,v.technicalUrl],
        ['Commercial terms',v.pricing,v.commercialUrl],
        ['Vendor claim',v.claim,v.claimUrl],
        ['Evidence',v.evidence+' '+v.independent+'.'],
        ['Unverified',v.unknown],
        ['Proposed pilot',v.pilot]
      ]){
        const p=el('p',body+' ')
        if(url){
          const a=el('a','Source ↗')
          a.href=url
          a.setAttribute('aria-label',title+' · '+v.vendor)
          p.append(a)
        }
        card.append(el('strong',title),p)
      }
      cards.append(card)
    }
  }
  async function load(){
    if(!panel.open||busy)return
    busy=true
    cards.textContent='Loading entries…'
    try{
      const response=await fetch('catalogs/F011_vendors.json',{signal:AbortSignal.timeout(10000)})
      if(!response.ok)throw Error()
      const rows=(await response.json()).map(r=>Object.fromEntries(Object.entries(r).map(([k,v])=>[k,trEN(v)])))
      filter.onchange=()=>render(rows)
      render(rows)
    }catch{
      busy=false
      cards.textContent='Could not load catalogue. Reopen this section or see the CSV.'
    }
  }
  function reveal(){if(location.hash==='#market')panel.open=true}
  window.addEventListener('hashchange',reveal)
  panel.addEventListener('toggle',load)
  reveal()
  load()
})()

;
(()=>{
  const by=id=>document.getElementById(id)
  const panel=by('lab'),out=by('labReport'),filter=by('labGroup')
  const el=(name,label)=>{const e=document.createElement(name);e.textContent=label;return e}
  const fields={n:'Runs',accepted:'Unaided correct decisions',unsupported:'Unsupported decisions',
    withheld:'Appropriate abstentions',missed:'Abstentions on complete cases',
    escalated:'Simulated referrals',tp:'True positives',tn:'True negatives',
    fp:'False positives',fn:'False negatives',precision:'Precision',sensitivity:'Sensitivity',
    abstention:'Overall abstention',appropriate:'Abstention on insufficient evidence',
    autonomous:'Correct unaided resolution',cents:'Assumed total cost',unitEUR:'Cost per correct decision'}
  function format(k,v){
    if(v===null)return 'N/A'
    if(k==='unitEUR'||k==='cents')return (k==='cents'?v/100:v).toLocaleString('en-GB',{style:'currency',currency:'EUR',maximumFractionDigits:3})
    return ['precision','sensitivity','abstention','appropriate','autonomous'].includes(k)
      ? v.toLocaleString('en-GB',{style:'percent',maximumFractionDigits:1}) : String(v)
  }
  function render(rows){
    const pair=['A','B'].map(arm=>rows.find(r=>r.group===filter.value&&r.arm===arm))
    const table=el('table',''),head=el('tr','')
    head.append(...['Indicator','A · One reading','B · Two readings'].map(x=>el('th',x)))
    table.append(el('caption','Synthetic results · '+trEN(filter.value)),head)
    for(const [k,title] of Object.entries(fields)){
      const tr=el('tr',''),label=el('th',title)
      label.scope='row'
      tr.append(label,...pair.map(r=>el('td',format(k,r[k]))))
      table.append(tr)
    }
    out.replaceChildren(table)
  }
  let busy=false
  async function load(){
    if(!panel.open||busy)return
    busy=true
    try{
      const res=await fetch('catalogs/F012_lab.json',{signal:AbortSignal.timeout(10000)})
      if(!res.ok)throw Error()
      const d=await res.json()
      if(d.synthetic!==true||d.review!=='SYNTHETIC_ONLY'||d.modelCalls!==0||d.rows.length!==8||
        d.rows.some(r=>r.kind!==d.review))throw Error()
      render(d.rows)
      filter.onchange=()=>render(d.rows)
    }catch{
      busy=false
      out.textContent='Results unavailable or missing a valid synthetic label.'
    }
  }
  function reveal(){if(location.hash==='#lab')panel.open=true}
  window.addEventListener('hashchange',reveal)
  panel.addEventListener('toggle',load)
  reveal()
  load()
})()

;
(()=>{
  const panel=document.getElementById('quarter'),out=document.getElementById('quarterData')
  const el=(tag,text)=>{const node=document.createElement(tag);node.textContent=text;return node}
  let busy=false
  async function load(){
    if(!panel.open||busy)return
    busy=true
    try{
      const response=await fetch('reports/F013.json',{signal:AbortSignal.timeout(10000)})
      if(!response.ok)throw Error()
      const d=await response.json()
      if(d.simulation.kind!=='SYNTHETIC_ONLY')throw Error()
      const pct=(n,total)=>(n/total).toLocaleString('en-GB',{style:'percent',maximumFractionDigits:1})
      const nodes=[el('h3',d.period+' · '+trEN(d.status)+' · '+d.day),
        el('strong',d.records+' entries · '+d.tests+' tests · '+d.observations+' results'),
        el('p','Results by area · bars show catalogue coverage.')]
      for(const [area,[,count]] of Object.entries(d.areas)){
        const label=el('label',trEN(area)+' · '+count+' ('+pct(count,d.observations)+') ')
        const bar=el('progress','')
        bar.max=d.observations;bar.value=count
        label.append(bar)
        const line=el('p','');line.append(label);nodes.push(line)
      }
      nodes.push(el('p','Sample size recorded for '+d.knownN+' of '+d.tests+' tests.'),
        el('p','Coverage change since '+d.baselineDay+' · repositories '+d.comparison['001_github'][2]+' · tests '+d.comparison['005_benchmarks'][2]+' · results '+d.comparison.results[2]+'. No quarter-on-quarter comparison.'),
        el('p','Reported separately — '+d.simulation.runs+' laboratory simulations.'))
      out.replaceChildren(...nodes)
    }catch{
      busy=false
      out.textContent='Summary unavailable. See the executive report.'
    }
  }
  function reveal(){if(location.hash==='#quarter')panel.open=true}
  window.addEventListener('hashchange',reveal)
  panel.addEventListener('toggle',load)
  reveal()
  load()
})()

;
(()=>{
  const by=id=>document.getElementById(id)
  const panel=by('api'),choice=by('apiChoice'),check=by('apiCheck'),status=by('apiStatus')
  const base=new URL('data/v1/latest.json',document.baseURI)
  const names={github:'GitHub',models:'HF models',datasets:'Datasets',spaces:'Spaces',papers:'Papers',
    frontier:'Frontier',specialized:'Specialised',benchmarks:'Benchmarks',model_dictionary:'Model dictionary',
    results:'Results',agents:'Frameworks',vendors:'Vendors'}
  async function get(url){
    const res=await fetch(url,{signal:AbortSignal.timeout(15000)})
    if(!res.ok)throw Error()
    return res
  }
  let busy=false
  async function load(){
    if(!panel.open||busy)return
    busy=true
    status.textContent='Checking manifest…'
    try{
      const data=await (await get(base)).json()
      if(!data.version.startsWith('1.')||!/^\d{4}-\d{2}-\d{2}\.\d+$/.test(data.release))throw Error()
      const formats=['json','csv']
      for(const key of Object.keys(names)){
        const item=data.resources[key]
        if(formats.some(ext=>item[ext].path!==data.release+'/'+key+'.'+ext))throw Error()
      }
      choice.replaceChildren()
      for(const [key,title] of Object.entries(names))choice.add(new Option(title+' · '+data.resources[key].count,key))
      choice.onchange=()=>{
        status.textContent=''
        const r=data.resources[choice.value]
        by('apiInfo').textContent='Release '+data.release+' · '+r.count+' records · Key '+r.primary_key
        by('apiLinks').replaceChildren(...formats.map(ext=>{
          const a=document.createElement('a')
          a.href=new URL(r[ext].path,base)
          a.download=choice.value+'.'+ext
          a.textContent='Download '+ext.toUpperCase()+' ('+r[ext].bytes+' bytes) '
          return a
        }))
        check.onclick=async()=>{
          choice.disabled=check.disabled=true
          status.textContent='Verifying…'
          try{
            for(const ext of formats){
              const file=r[ext],buf=await (await get(new URL(file.path,base))).arrayBuffer()
              const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',buf))
              if(buf.byteLength!==file.bytes||Array.from(digest,x=>x.toString(16).padStart(2,'0')).join('')!==file.sha256)throw Error()
            }
            status.textContent='JSON and CSV verified · file sizes and hashes match.'
          }catch{status.textContent='Verification incomplete. Check your connection and manifest before importing.'}
          finally{choice.disabled=check.disabled=false}
        }
      }
      choice.disabled=check.disabled=false
      choice.onchange()
    }catch{busy=false;status.textContent='Manifest unavailable or incompatible. Close and reopen the panel to retry.'}
  }
  function reveal(){if(location.hash==='#api')panel.open=true}
  window.addEventListener('hashchange',reveal)
  panel.addEventListener('toggle',load)
  reveal()
  load()
})()

