(()=>{
  // Conceptos de lectura que usa el panel y no están en la taxonomía 000B.
  const extra=[
    ['pass@k','Probabilidad de obtener al menos una solución correcta en k intentos. pass@1 y pass@12 no son comparables entre sí.'],
    ['Intentos y ensayos','Número de ejecuciones por tarea. Con más ensayos aumenta la ocasión de observar un éxito infrecuente.'],
    ['Con guía o pistas','Condición en la que el agente recibe un plan o subtareas. Es otro protocolo y no se compara con la condición sin guía.'],
    ['n','Número de tareas, preguntas o escenarios de la prueba. Con n pequeño, un solo caso cambia varios puntos.'],
    ['MAD','Error absoluto medio. En CTI-VSP mide la desviación en puntos CVSS: menor es mejor.'],
    ['Origen del resultado','Quién publica la cifra: autores externos a los modelos o el propio fabricante. Es independiente del nivel E.'],
    ['Abliterado','Modelo modificado para reducir el rechazo. Menos rechazo no implica más exactitud ni más capacidad.'],
    ['Corte documental','Fecha de la revisión de fuentes. Los resultados describen las versiones evaluadas en ese momento.'],
  ]
  const groups={evidence:'Niveles de evidencia',confidence:'Confianza',coverage:'Cobertura',territory:'Territorios',domain:'Dominios',model:'Tipos de modelo',agent:'Funciones de agente',dataset:'Usos de datasets',relation:'Relaciones'}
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
    by('gstatus').textContent=pick.length+' de '+rows.length+' términos'
  }
  function load(){
    fetch('catalogs/000B.json').then(r=>{if(!r.ok)throw Error();return r.json()}).then(d=>{
      rows=[...extra.map(([l,def])=>['Lectura de resultados',l,l,def]),
        ...Object.keys(groups).flatMap(g=>d.terms.filter(t=>t.group===g).map(t=>[groups[g],t.id,t.label,t.definition]))]
      q.disabled=false
      q.oninput=render
      render()
    }).catch(()=>{by('gstatus').textContent='Glosario no disponible. Consulta catalogs/000B_terms.csv.'})
  }
  let loaded=false
  panel.addEventListener('toggle',()=>{if(panel.open&&!loaded){loaded=true;load()}})
  function reveal(){if(location.hash==='#glossary')panel.open=true}
  window.addEventListener('hashchange',reveal)
  reveal()
})()
