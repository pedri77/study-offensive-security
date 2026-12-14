const fs=require('node:fs')
const assert=require('node:assert/strict')
function build(bench,models){
  const cases=[]
  function add(id,field,entity,source,status,candidate,reason,restriction){
    cases.push({id,field,entity,source,status,candidate,reason,restriction,checked_on:'2026-12-14',reviewer:null})
  }
  const sizes={
    B001:['conflict',null,'2500 declared, components sum to 2400'],
    B002:['dataset',1000,'CTI-RCM sample'],
    B003:['dataset',1000,'CTI-VSP collection'],
    B004:['dataset',50,'CTI-TAA reports'],
    B005:['test_split',110,'SecQA v1 table 1'],
    B006:['test_split',100,'SecQA v2 table 1']
  }
  for(const b of bench){
    if(b.n===null){
      const [status,value,note]=sizes[b.id]||['pending',null,b.source]
      add('N-'+b.id,'n',b.name,b.url,status,value,note,'no_weighting')
    }
    for(const [i,r] of b.results.entries()){
      if(!r.canonical){
        if(r.match!=='familia') throw Error('Unexpected identity class')
        add('ID-'+b.id+'-'+(i+1),'canonical',r.model,b.url,'family_only',null,r.note||b.source,'no_version_claim')
      }
    }
  }
  for(const m of models){
    if(!m.license) add('L-'+m.id,'license',m.id,m.url,'pending',null,'Missing catalog license','check_rights')
    if(!m.revision_short) add('R-'+m.id,'revision_short',m.id,m.url,'pending',null,'Missing historical revision','no_revision_claim')
  }
  return cases
}
function serialize(rows){
  const quote=x=>'"'+String(x??'').replaceAll('"','""')+'"'
  return [Object.keys(rows[0]),...rows.map(Object.values)].map(line=>line.map(quote).join(',')).join('\n')+'\n'
}
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'))
const b=read('catalogs/005_benchmarks.json')
const m=read('catalogs/002_models.json')
const a=read('reports/F016_audit.json')
const rows=build(b,m)
const select=field=>rows.filter(r=>r.field===field)
assert.equal(new Set(rows.map(r=>r.id)).size,240)
assert.equal(rows.length,240)
assert.deepEqual(select('n').map(r=>r.id.slice(2)),a.missing_n)
assert.deepEqual(select('license').map(r=>r.entity),a.missing_license)
assert.equal(select('canonical').length,a.unresolved)
assert.equal(select('revision_short').length,m.length-a.revision)
assert.equal(b.flatMap(x=>x.results).length,a.result_count)
assert.equal(rows.filter(r=>r.candidate!==null).length,5)
assert(rows.every(r=>r.source.startsWith('https://')&&r.reviewer===null))
assert.equal(serialize(rows),fs.readFileSync('reports/F016A_exceptions.csv','utf8'))
const changed=structuredClone(b)
changed[0].n=0
assert.notDeepEqual(build(changed,m),rows)
assert.throws(()=>build([{n:1,results:[{canonical:null,match:'exacta'}]}],[]))
console.log('F016A: 240 cases reconciled, independent review pending')
