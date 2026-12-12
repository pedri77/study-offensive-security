(()=>{
  const by=id=>document.getElementById(id), select=by('cut'), out=by('trend')
  const raw='https://raw.githubusercontent.com/pedri77/study-offensive-security/main/history/'
  const labels={'001_github':'GitHub','002_models':'Modelos HF','005_benchmarks':'Pruebas','006_agents':'Frameworks',results:'Resultados'}
  // El índice remoto se pide solo cuando se abre el panel, nunca al cargar la página.
  let loaded=false
  const panel=by('history')
  panel.addEventListener('toggle',()=>{if(panel.open&&!loaded){loaded=true;out.textContent='Cargando histórico…';load()}})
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
          select.add(new Option(key+' · '+data.cuts[key].summary.day+(data.active===key?' · vigente':''),key))
        }
        select.value=data.active
        select.onchange=()=>{
          const key=select.value, row=data.cuts[key], s=row.summary, prev=data.cuts[s.parent]?.summary
          const delta=(a,b)=>Number.isFinite(a)&&Number.isFinite(b)?' ('+(a>b?'+':'')+(a-b)+')':''
          out.replaceChildren()
          if(base!==raw)out.append(el('p','Copia de Pages · no se pudo comprobar el último corte remoto.'))
          out.append(el('p',prev?'Variación respecto a '+s.parent+' · incorporación al catálogo':'Primer corte disponible'))
          out.append(el('strong',Object.entries(labels).map(([id,label])=>label+' '+(s.totals[id]??'N/D')+delta(s.totals[id],prev?.totals[id])).join('  ·  ')))
          for(const [id,c] of Object.entries(s.changes)){
            out.append(el('p',labels[id]+' · '+c.added.length+' altas · '+c.missing.length+' ausencias por revisar · contenido actualizado'))
            if(c.added.length)out.append(el('p',c.added.join(' · ')))
            if(c.missing.length)out.append(el('p','Revisar disponibilidad de '+c.missing.join(' · ')))
          }
          const entries=Object.entries(s.metrics)
          out.append(el('h3',entries.length?'Actividad · '+entries.filter(([,r])=>!r.stale).length+'/8 lecturas válidas':'Corte editorial sin mediciones de actividad'))
          for(const [id,m] of entries){
            const last=prev?.metrics[id]
            const diff=m.stale||last?.stale?'':delta(m.value,last?.value)
            out.append(el('p',id.slice(3)+' · '+(m.value??'N/D')+(id.startsWith('gh:')?' estrellas':' descargas')+diff+
              (m.day?' · '+m.day:'')+(m.stale?' · lectura fallida':'')+(m.archived?' · archivado':'')))
          }
          const a=el('a','Corte JSON'), b=el('a','Revisión fuente ↗')
          a.href=base+encodeURIComponent(key)+'.json'
          b.href='https://github.com/pedri77/study-offensive-security/commit/'+s.ref
          out.append(a,' · ',b,el('p','SHA-256 · '+row.hash))
        }
        select.onchange()
        return
      }catch{}
    }
    out.textContent='Histórico no disponible. El catálogo sigue accesible.'
  }
  show()
})()
