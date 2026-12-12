(()=>{
  function check(a,b){
    if(a.k!==b.k || (/pass@/i.test(a.metric+b.metric) && !(a.k>0))) return 'Número de intentos distinto o desconocido'
    for(const key of ['metric','unit','protocol','source','url','id','name']){
      if(!a[key] || a[key]!==b[key]) return 'Difieren la prueba, la métrica o las condiciones'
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
    const MATCH={exacta:'coincidencia exacta',version:'versión o fecha sin indicar en la fuente'}
    function canon(r){
      const extra=[r.agent&&'agente '+r.agent,r.note].filter(Boolean).join(' · ')
      if(!r.canonical)return 'Solo familia: '+r.family+'. No se agrupa con otras pruebas'+(extra?' · '+extra:'')
      const m=names[r.canonical]
      return 'Modelo: '+m.name+' ('+m.vendor+') · '+MATCH[r.match]+' · en '+seen[r.canonical]+(seen[r.canonical]===1?' prueba':' pruebas')+(extra?' · '+extra:'')
    }
    const sides=['A','B'].map((side,i)=>{
      const box=el('section',''), test=el('select',''), model=el('select',''), info=el('div','')
      test.setAttribute('aria-label','Prueba '+side)
      model.setAttribute('aria-label','Modelo '+side)
      data.forEach((b,j)=>test.add(new Option(b.area+' · '+b.name,j)))
      function update(){
        model.replaceChildren()
        data[test.value].results.forEach((r,j)=>model.add(new Option(r.model,j)))
        model.selectedIndex=i
      }
      update()
      test.onchange=()=>{update();render()}
      model.onchange=render
      box.append(el('b','Resultado '+side),test,model,info)
      document.getElementById('pair').append(box)
      return ()=>{
        const b=data[test.value], r=b.results[model.value], a=el('a',b.source+' ↗')
        a.href=b.url
        info.replaceChildren(el('strong',r.value.toLocaleString('es-ES')+' '+b.unit),
          el('p',b.metric+' · '+(b.metric==='MAD'?'menor es mejor':'mayor es mejor')),
          el('p',b.protocol+' · n '+(b.n??'sin registrar')),el('p',canon(r)),a,el('p',b.origin+' · '+b.level))
        return {...b,...r}
      }
    })
    function render(){
      const [a,b]=sides.map(read=>read()), reason=check(a,b)
      status.textContent=reason?'Comparación bloqueada. '+reason+'.':a.model===b.model?'Selecciona otro modelo.':
        'Diferencia descriptiva B − A de '+Number((b.value-a.value).toFixed(3)).toLocaleString('es-ES')+
        (a.unit==='%'?' puntos porcentuales':' puntos CVSS')+'. Misma tabla. Significación y reproducción independiente sin verificar.'
    }
    render()
  }).catch(()=>{status.textContent='Evidencia no disponible. Consulta el CSV.'})
  }
  open()
})()
