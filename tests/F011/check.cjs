const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const rows=require('../../catalogs/F011_vendors.json')
const read=p=>fs.readFileSync(p,'utf8')
const doc=read('docs/F011_AI_SECURITY_OBSERVATORY_MARKET_AND_VENDOR_INTELLIGENCE.md')
const csv=read('catalogs/F011_vendors.csv').trimEnd().split('\n')
assert.equal(rows.length,3)
assert.equal(new Set(rows.map(r=>r.vendor)).size,3)
assert.equal(csv.length,4)
assert.equal(csv[0],Object.keys(rows[0]).join(','))
rows.forEach((r,i)=>{
  assert.equal(csv[i+1],Object.values(r).map(x=>JSON.stringify(x)).join(','))
  for(const key of ['fact','pricing','claim','level','unknown','evidence','pilot','technicalUrl','commercialUrl','claimUrl']){
    assert(r[key]&&doc.includes(r[key]),key)
    if(key.endsWith('Url'))assert.equal(new URL(r[key]).protocol,'https:')
  }
  assert(r.independent.includes('Sin réplica'))
})
const html=read('index.html')
const elements={}
function element(){
  return {children:[],value:'',append(...nodes){this.children.push(...nodes)},replaceChildren(){this.children=[]},setAttribute(){},addEventListener(){}}
}
for(const id of ['market','vendorCards','vendorFilter']){
  assert.equal(html.split('id="'+id+'"').length,2)
  elements[id]=element()
}
assert(html.includes('src="vendors.js"'))
const ctx={AbortSignal,window:element(),location:{hash:'#market'},document:{createElement:element,getElementById:id=>elements[id]},
  fetch:async url=>({ok:true,json:async()=>JSON.parse(read(url))})}
vm.runInNewContext(read('vendors.js'),ctx)
setImmediate(()=>{
  assert(elements.market.open)
  for(const [level,n] of [['',3],['E1',2],['E3',1]]){
    elements.vendorFilter.value=level
    elements.vendorFilter.onchange()
    assert.equal(elements.vendorCards.children.length,n)
  }
  console.log('PASS F011 · 3 vendors, sources, CSV, study and filters')
})
