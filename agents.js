(()=>{
  function decide({scope,budget,proof,separate,agrees}){
    if(scope!==true)return 'Detener · revisar autorización'
    if(budget!==true)return 'Interrumpir · presupuesto agotado'
    if(proof!==true)return 'Abstenerse · solicitar evidencia'
    if(separate!==true)return 'Pendiente · se requiere revisión independiente'
    if(agrees!==true)return 'Escalar · falta conformidad del revisor'
    return 'Apto para decisión humana final'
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
  fetch('catalogs/006_agents.json').then(r=>{if(!r.ok)throw Error();return r.json()}).then(rows=>{
    rows.forEach((r,i)=>select.add(new Option(r.name+(r.historical?' · archivado':''),i)))
    select.onchange=()=>{
      const r=rows[select.value]
      by('profile').textContent=r.focus+' · Prueba propuesta para el laboratorio — '+r.trial+'.'
      by('revision').href=r.url
    }
    select.onchange()
  }).catch(()=>{by('profile').textContent='Catálogo no disponible. Consulta el CSV.'})
  }
  reveal()
})()
