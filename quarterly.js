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
      const pct=(n,total)=>(n/total).toLocaleString('es-ES',{style:'percent',maximumFractionDigits:1})
      const nodes=[el('h3',d.period+' · '+d.status+' · '+d.day),
        el('strong',d.records+' fichas · '+d.tests+' pruebas · '+d.observations+' resultados'),
        el('p','Resultados por área · las barras representan cobertura del catálogo.')]
      for(const [area,[,count]] of Object.entries(d.areas)){
        const label=el('label',area+' · '+count+' ('+pct(count,d.observations)+') ')
        const bar=el('progress','')
        bar.max=d.observations;bar.value=count
        label.append(bar)
        const line=el('p','');line.append(label);nodes.push(line)
      }
      nodes.push(el('p','Tamaño de muestra registrado en '+d.knownN+' de '+d.tests+' pruebas.'),
        el('p','Cambio de cobertura frente a '+d.baselineDay+' · repositorios '+d.comparison['001_github'][2]+' · pruebas '+d.comparison['005_benchmarks'][2]+' · resultados '+d.comparison.results[2]+'. Sin comparación intertrimestral.'),
        el('p','Se contabilizan aparte '+d.simulation.runs+' simulaciones de laboratorio.'))
      out.replaceChildren(...nodes)
    }catch{
      busy=false
      out.textContent='Resumen no disponible. Consulta el informe para dirección.'
    }
  }
  function reveal(){if(location.hash==='#quarter')panel.open=true}
  window.addEventListener('hashchange',reveal)
  panel.addEventListener('toggle',load)
  reveal()
  load()
})()
