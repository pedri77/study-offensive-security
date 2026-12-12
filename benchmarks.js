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
  fetch('catalogs/005_benchmarks.json').then(r=>{if(!r.ok)throw Error();return r.json()}).then(data=>{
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
          el('p',b.protocol+' · n '+(b.n??'sin registrar')),a,el('p',b.origin+' · '+b.level))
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
