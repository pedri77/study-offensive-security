function freshness(sources,index,today){
  function day(s){
    if(typeof s!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(s)||new Date(s).toISOString().slice(0,10)!==s)throw Error('Fecha inválida')
    return Date.parse(s)/86400000
  }
  const now=day(today),cut=index.cuts[index.active].summary
  const age=now-day(cut.day)
  if(age<0)throw Error('Corte futuro')
  const ids=new Set(),pending=new Set(Object.keys(cut.metrics))
  const rows=sources.map(s=>{
    const id=s.source_id
    if(!/^SRC\d{3}$/.test(id)||ids.has(id))throw Error('ID inválido o duplicado')
    ids.add(id)
    const row={id,name:s.name,owner:s.owner,review:s.reviewed_on,mode:s.mode}
    if(s.mode==='disabled')return {...row,status:'disabled'}
    const auto=s.mode==='browser'
    if(!auto&&(s.mode!=='manual'||s.cadence!=='monthly'))throw Error('Revisar calendario')
    let last=s.reviewed_on,failed=false
    if(auto){
      if(!['GH','HF'].includes(s.profile))throw Error('Perfil inválido')
      const key=s.profile.toLowerCase()+':'+s.entity_id
      if(!pending.delete(key))throw Error('Identidad sin conciliar '+id)
      const m=cut.metrics[key]
      if(typeof m.stale!=='boolean')throw Error('Estado inválido')
      failed=m.stale
      last=m.day??null
      if(!last&&!failed)throw Error('Éxito sin fecha')
      if(last&&(day(last)>day(cut.day)||!Number.isSafeInteger(m.value)||m.value<0))throw Error('Métrica inválida')
      row.attempt=cut.day
      row.value=m.value??null
      row.unit=s.profile==='GH'?'stars':'downloads'
    }
    const days=last?now-day(last):null
    if(days!==null&&days<0)throw Error('Fecha futura')
    const limit=auto?7:30
    return {...row,last,days,limit,status:failed?'failed':days===null?'unknown':days>limit?'overdue':'current'}
  })
  if(pending.size)throw Error('Métrica huérfana')
  const counts={}
  for(const r of rows)counts[r.status]=(counts[r.status]||0)+1
  return {today,active:index.active,cut_day:cut.day,age,counts,rows}
}
if(typeof module!=='undefined')module.exports=freshness
