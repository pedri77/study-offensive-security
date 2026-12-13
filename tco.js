(()=>{
  const fields=[
    ['purchase','Compra local (€)',2400,4800],
    ['watts','Potencia media (W)',100,250],
    ['hours','Horas encendido al mes',80,400],
    ['rate','Electricidad (€/kWh)',0.25,0.25],
    ['localFixed','Otros gastos locales (€/mes)',15,50],
    ['input','Entrada (millones de tokens/mes)',2,100],
    ['output','Salida (millones de tokens/mes)',0.5,20],
    ['inRate','Entrada (€/millón)',2,2],
    ['outRate','Salida (€/millón)',8,8],
    ['apiFixed','Otros gastos API (€/mes)',0,0],
    ['localReview','Revisión local (€/mes)',30,300],
    ['apiReview','Revisión API (€/mes)',30,300],
    ['accepted','Resultados aceptados/mes en cada opción',100,5000],
    ['res36','Valor residual a 3 años (€)',600,1200],
    ['res60','Valor residual a 5 años (€)',200,400]
  ]
  const preset=i=>Object.fromEntries(fields.map(f=>[f[0],f[i+2]]))
  function calculate(x){
    if(fields.some(([k])=>!Number.isFinite(x[k])||x[k]<0||x[k]>1e9)||
       x.hours>744||!Number.isInteger(x.accepted)||Math.max(x.res36,x.res60)>x.purchase)
      throw RangeError('Revisa los importes, el número entero de resultados, las horas (0–744) y el valor residual (hasta el precio de compra).')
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
  const money=n=>n===null?'N/D':n.toLocaleString('es-ES',{style:'currency',currency:'EUR',maximumFractionDigits:4})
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
      section.append(el('strong',p.months/12+' años · '+(p.difference<0?'Sobrecoste local ':'Ahorro local ')+money(Math.abs(p.difference))),
        el('p','Local · '+money(p.equipment)+' en total · '+money(p.localUnit)+' por resultado'),
        el('p','API · '+money(p.service)+' en total · '+money(p.apiUnit)+' por resultado'))
      out.append(section)
    }
    pay.textContent='Electricidad mensual '+money(r.energy)+' · Ahorro mensual local '+money(r.saving)+' · Recuperación simple '+(r.payback===null?'no alcanzable':r.payback.toLocaleString('es-ES',{maximumFractionDigits:1})+' meses')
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
