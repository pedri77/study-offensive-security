const assert=require('node:assert/strict'),fs=require('node:fs')
const check=require('../../benchmarks.js'),data=require('../../catalogs/005_benchmarks.json'),models=require('../../catalogs/005_models.json')
assert.equal(new Set(data.map(b=>b.id)).size,76)
const lines=fs.readFileSync('catalogs/005_results.csv','utf8').trimEnd().split('\n')
const keys=lines.shift().split(',')
assert.equal(lines.length,402)
for(const b of data){
  assert.equal(b.level,'E3')
  assert.ok(b.url.startsWith('https://') && b.results.length>=2)
  assert.equal(new Set(b.results.map(r=>r.model)).size,b.results.length)
  assert.equal(check(b,b),'')
  for(const r of b.results){
    assert.ok(Number.isFinite(r.value)&&r.value>=0&&r.value<=(b.unit==='%'?100:10))
    assert.equal(lines.shift(),keys.map(k=>JSON.stringify(({...b,...r})[k]??'')).join(','))
  }
}
assert.equal(lines.length,0)
const canon=new Set(models.map(m=>m.key)),used=new Set()
assert.equal(canon.size,62)
for(const b of data)for(const r of b.results){
  assert.ok(['exacta','version','familia'].includes(r.match))
  if(r.match==='familia'){assert.equal(r.canonical,null);assert.ok(r.family)}
  else{assert.ok(canon.has(r.canonical));used.add(r.canonical)}
}
assert.equal(used.size,canon.size)
const mlines=fs.readFileSync('catalogs/005_models.csv','utf8').trimEnd().split('\n')
assert.equal(mlines.length,models.length+1)
const a=data.find(b=>b.metric==='Pass@1')
assert.ok(check(a,{...a,k:12,metric:'Pass@12'}))
for(const key of ['k','unit','source','protocol','metric','id','url','name'])assert.ok(check(a,{...a,[key]:null}))
assert.ok(check(data[6],data[7]))
assert.equal(data[7].results[1].value,12.5)
assert.equal(data[2].results[2].value,1.09)
console.log('PASS 76 tests, 402 observations, 62 canonical models, CSV parity and comparison gates')
