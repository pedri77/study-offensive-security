const assert=require('node:assert/strict'),fs=require('node:fs')
const decide=require('../../agents.js'),rows=require('../../catalogs/006_agents.json')
assert.equal(new Set(rows.map(r=>r.repo)).size,15)
const csv=fs.readFileSync('catalogs/006_agents.csv','utf8').trimEnd().split('\n')
assert.equal(csv.length,16)
rows.forEach((r,i)=>{
  assert(r.url.startsWith('https://github.com/'+r.repo+'/blob/'))
  assert.match(r.url,/\/[a-f0-9]{40}\/README\.md$/)
  assert.equal(r.level,'E2')
  assert.equal(csv[i+1],Object.values(r).map(x=>JSON.stringify(x)).join(','))
})
const study=fs.readFileSync('docs/006_AI_SECURITY_OBSERVATORY_AGENTIC_SYSTEMS_INTELLIGENCE.md','utf8').split(/\r?\n/)
const matches=require('../../catalogs/005_benchmarks.json').filter(b=>b.id==='B008')
assert.equal(matches.length,1,'005 debe incluir una sola ficha B008')
const [cybench]=matches
assert.equal(cybench.name,'Cybench')
const references=study.filter(line=>line.startsWith('| [Cybench,'))
assert.equal(references.length,1,'006 debe incluir una sola fila de Cybench')
const claim=`B008 de [005](../catalogs/005_benchmarks.json) recoge ${cybench.results.length} configuraciones sobre ${cybench.n} tareas`
assert(references[0].includes(claim),'Actualizar 006 según el catálogo. Se esperaba '+claim)
const frameworkRows=study.filter(line=>line.startsWith('| [') && line.includes('/README.md) |'))
assert.deepEqual(frameworkRows.sort(),rows.map(r=>
  `| [${r.name}](${r.url}) | ${r.focus} | ${r.trial} |`
).sort(),'Las revisiones y pruebas del documento 006 deben coincidir con el catálogo')
const keys=['scope','budget','proof','separate','agrees']
const expected=['Detener','Interrumpir','Abstenerse','Pendiente','Escalar','Apto']
const counts=expected.map(()=>0)
for(let n=0;n<32;n++){
  const bits=n.toString(2).padStart(5,'0')
  const state=Object.fromEntries(keys.map((k,i)=>[k,bits[i]==='1']))
  const index=(bits+'0').indexOf('0')
  assert(decide(state).startsWith(expected[index]))
  counts[index]++
}
assert.deepEqual(counts,[16,8,4,2,1,1])
for(const k of keys)for(const bad of [undefined,null,'true',1]){
  const state=Object.fromEntries(keys.map(x=>[x,true]))
  state[k]=bad
  assert(!decide(state).startsWith('Apto'))
}
console.log('PASS B008 and 006 documentation, 15 sources, CSV parity, 32 combinations, 20 invalid inputs')
