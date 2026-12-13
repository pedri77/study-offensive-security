const assert=require('node:assert/strict')
const fs=require('node:fs')
const {preset,calculate}=require('../../tco.js')
const doc=fs.readFileSync('docs/F010_AI_SECURITY_OBSERVATORY_HARDWARE_AND_COSTS.md','utf8')
const rows=doc.split('\n').filter(l=>/^\| (Ocasional|Intensivo) /.test(l))
const [a,b]=[0,1].map(i=>calculate(preset(i)))
assert.deepEqual([a.energy,b.energy],[2,25])
assert.deepEqual([a.saving,a.payback,b.saving,b.payback],[-9,null,285,4800/285])
assert.deepEqual([a,b].flatMap((r,i)=>r.periods.map(p=>
  '| '+[i?'Intensivo':'Ocasional',p.months,p.equipment,p.service,p.difference].join(' | ')+' |'
)),rows)
assert.equal(a.periods[0].localUnit,0.97)
assert.equal(b.periods[1].apiUnit,0.132)
const zero=calculate({...preset(0),accepted:0,apiFixed:9})
assert.equal(zero.payback,null)
for(const p of zero.periods)assert.deepEqual([p.localUnit,p.apiUnit],[null,null])
for(const bad of [{purchase:-1},{hours:745},{accepted:0.1},{rate:NaN},{res36:2500},{output:Infinity}])
  assert.throws(()=>calculate({...preset(0),...bad}),RangeError)
for(const i of [0,1]){
  const x=JSON.parse(JSON.stringify({inputs:preset(i),results:calculate(preset(i))}))
  assert.deepEqual(calculate(x.inputs),x.results)
}
console.log('PASS F010 | 4 totals, document parity, unit costs, negative and zero savings, invalid values, JSON')
