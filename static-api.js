(()=>{
  const by=id=>document.getElementById(id)
  const panel=by('api'),choice=by('apiChoice'),check=by('apiCheck'),status=by('apiStatus')
  const base=new URL('data/v1/latest.json',document.baseURI)
  const names={github:'GitHub',models:'Modelos HF',datasets:'Datasets',spaces:'Spaces',papers:'Artículos',
    frontier:'Frontera',specialized:'Especializados',benchmarks:'Pruebas',model_dictionary:'Diccionario de modelos',
    results:'Resultados',agents:'Frameworks',vendors:'Proveedores'}
  async function get(url){
    const res=await fetch(url,{signal:AbortSignal.timeout(15000)})
    if(!res.ok)throw Error()
    return res
  }
  let busy=false
  async function load(){
    if(!panel.open||busy)return
    busy=true
    status.textContent='Consultando manifiesto…'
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
        by('apiInfo').textContent='Edición '+data.release+' · '+r.count+' registros · Clave '+r.primary_key
        by('apiLinks').replaceChildren(...formats.map(ext=>{
          const a=document.createElement('a')
          a.href=new URL(r[ext].path,base)
          a.download=choice.value+'.'+ext
          a.textContent='Descargar '+ext.toUpperCase()+' ('+r[ext].bytes+' bytes) '
          return a
        }))
        check.onclick=async()=>{
          choice.disabled=check.disabled=true
          status.textContent='Verificando…'
          try{
            for(const ext of formats){
              const file=r[ext],buf=await (await get(new URL(file.path,base))).arrayBuffer()
              const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',buf))
              if(buf.byteLength!==file.bytes||Array.from(digest,x=>x.toString(16).padStart(2,'0')).join('')!==file.sha256)throw Error()
            }
            status.textContent='JSON y CSV verificados · tamaños y huellas coinciden.'
          }catch{status.textContent='Verificación incompleta. Revisa la conexión y el manifiesto antes de importar.'}
          finally{choice.disabled=check.disabled=false}
        }
      }
      choice.disabled=check.disabled=false
      choice.onchange()
    }catch{busy=false;status.textContent='Manifiesto no disponible o incompatible. Cierra y abre el panel para reintentar.'}
  }
  function reveal(){if(location.hash==='#api')panel.open=true}
  window.addEventListener('hashchange',reveal)
  panel.addEventListener('toggle',load)
  reveal()
  load()
})()
