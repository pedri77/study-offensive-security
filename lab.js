(()=>{
  const by=id=>document.getElementById(id)
  const panel=by('lab'),out=by('labReport'),filter=by('labGroup')
  const el=(name,label)=>{const e=document.createElement(name);e.textContent=label;return e}
  const fields={n:'Ejecuciones',accepted:'Aciertos sin ayuda',unsupported:'Decisiones sin respaldo',
    withheld:'Abstenciones necesarias realizadas',missed:'Abstenciones en casos completos',
    escalated:'Derivaciones simuladas',tp:'Verdaderos positivos',tn:'Verdaderos negativos',
    fp:'Falsos positivos',fn:'Falsos negativos',precision:'Precisión',sensitivity:'Sensibilidad',
    abstention:'Abstención global',appropriate:'Abstención ante evidencia insuficiente',
    autonomous:'Resolución correcta sin ayuda',cents:'Coste total supuesto',unitEUR:'Coste por acierto'}
  function format(k,v){
    if(v===null)return 'N/D'
    if(k==='unitEUR'||k==='cents')return (k==='cents'?v/100:v).toLocaleString('es-ES',{style:'currency',currency:'EUR',maximumFractionDigits:3})
    return ['precision','sensitivity','abstention','appropriate','autonomous'].includes(k)
      ? v.toLocaleString('es-ES',{style:'percent',maximumFractionDigits:1}) : String(v)
  }
  function render(rows){
    const pair=['A','B'].map(arm=>rows.find(r=>r.group===filter.value&&r.arm===arm))
    const table=el('table',''),head=el('tr','')
    head.append(...['Indicador','A · Una lectura','B · Dos lecturas'].map(x=>el('th',x)))
    table.append(el('caption','Resultados sintéticos · '+filter.value),head)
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
      out.textContent='Resultados no disponibles o sin etiqueta sintética válida.'
    }
  }
  function reveal(){if(location.hash==='#lab')panel.open=true}
  window.addEventListener('hashchange',reveal)
  panel.addEventListener('toggle',load)
  reveal()
  load()
})()
