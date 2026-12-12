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
console.log('PASS 15 sources, CSV parity, 32 combinations, 20 invalid inputs')
