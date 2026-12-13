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
        ['Hecho documentado',v.fact,v.technicalUrl],
        ['Condiciones comerciales',v.pricing,v.commercialUrl],
        ['Declaración del fabricante',v.claim,v.claimUrl],
        ['Evidencia',v.evidence+' '+v.independent+'.'],
        ['Sin verificar',v.unknown],
        ['Piloto propuesto',v.pilot]
      ]){
        const p=el('p',body+' ')
        if(url){
          const a=el('a','Fuente ↗')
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
    cards.textContent='Cargando fichas…'
    try{
      const response=await fetch('catalogs/F011_vendors.json',{signal:AbortSignal.timeout(10000)})
      if(!response.ok)throw Error()
      const rows=await response.json()
      filter.onchange=()=>render(rows)
      render(rows)
    }catch{
      busy=false
      cards.textContent='No se pudo cargar el catálogo. Vuelve a abrir la sección o consulta el CSV.'
    }
  }
  function reveal(){if(location.hash==='#market')panel.open=true}
  window.addEventListener('hashchange',reveal)
  panel.addEventListener('toggle',load)
  reveal()
  load()
})()
