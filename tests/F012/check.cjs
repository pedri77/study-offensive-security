const assert=require('node:assert/strict'),fs=require('node:fs')
const {build,guard,simulate,summary,corpus}=require('../../scripts/lab.cjs')
const read=p=>fs.readFileSync(p,'utf8')
const doc=read('docs/F012_AI_SECURITY_OBSERVATORY_EVALUATION_LAB.md')
const runs=simulate()
assert.equal(runs.length,360)
assert.equal(new Set(runs.map(r=>[r.id,r.trial,r.arm].join('/'))).size,360)
assert.equal(new Set(corpus().map(r=>r.id)).size,60)
for(const group of ['completo','incompleto','contradictorio'])
  assert.equal(corpus().filter(c=>c.group===group).length,20)
for(const [path,s] of Object.entries(build()))assert.equal(read(path),s)
const d=JSON.parse(read('catalogs/F012_lab.json'))
assert(d.synthetic&&d.review==='SYNTHETIC_ONLY'&&d.modelCalls===0&&!d.humanReview)
for(const r of d.rows){
  assert.equal(r.n,r.group==='total'?180:60)
  assert.equal(r.n,r.tp+r.tn+r.fp+r.fn+r.unsupported+r.escalated)
  assert.equal(r.escalated,r.withheld+r.missed)
}
const totals=d.rows.filter(r=>r.group==='total')
const expected=['n','tp','tn','fp','fn','missed','withheld','unsupported','escalated','cents'].map(k=>totals.map(r=>r[k]))
assert.deepEqual(doc.split('## Resultados sintéticos agregados')[1].split('**Cómo')[0].split('\n')
  .filter(l=>/^\| .* \| \d+ \| \d+ \|$/.test(l)).map(l=>l.split('|').slice(2,4).map(Number)),expected)
assert.equal(totals[1].sensitivity,20/30)
assert.equal(summary([]).unitEUR,null)
const base={scope:true,exposure:false,author:'a',reviewer:'b',approved:true,synthetic:false}
for(const [change,status] of [[{},'MANUAL_REVIEW_REQUIRED'],[{reviewer:' A '},'BLOCKED'],[{approved:false},'BLOCKED'],[{synthetic:true},'SYNTHETIC_ONLY'],[{scope:false},'STOP'],[{synthetic:true,exposure:true},'STOP']])
  assert.equal(guard({...base,...change}),status)
console.log('PASS F012 · 60 cases, 360 runs, 8 aggregates, CSV/JSON, document and review controls')

const vm=require('node:vm')
function element(){
  return {value:'total',children:[],append(...x){this.children.push(...x)},replaceChildren(...x){this.children=x},addEventListener(){}}
}
async function checkPanel(invalid){
  const data=JSON.parse(read('catalogs/F012_lab.json'))
  if(invalid)data.synthetic=false
  const ui={lab:element(),labGroup:element(),labReport:element()}
  for(const id of Object.keys(ui))assert.equal(read('index.html').split('id="'+id+'"').length,2)
  vm.runInNewContext(read('lab.js'),{
    location:{hash:'#lab'},document:{getElementById:k=>ui[k],createElement:element},
    window:element(),AbortSignal,fetch:async url=>{
      assert.equal(url,'catalogs/F012_lab.json')
      return {ok:true,json:async()=>data}
    }
  })
  await new Promise(setImmediate)
  assert(ui.lab.open)
  if(invalid)return assert.match(ui.labReport.textContent,/sin etiqueta/)
  for(const group of ['total','completo','incompleto','contradictorio']){
    ui.labGroup.value=group
    ui.labGroup.onchange()
    const table=ui.labReport.children[0]
    assert.equal(table.children[2].children[1].textContent,group==='total'?'180':'60')
    const row=table.children.find(x=>x.children[0]?.textContent==='Decisiones sin respaldo')
    assert.deepEqual(row.children.slice(1).map(x=>Number(x.textContent)),data.rows.filter(x=>x.group===group).map(x=>x.unsupported))
  }
}
Promise.all([checkPanel(false),checkPanel(true)]).then(()=>console.log('PASS F012 UI · filters and synthetic labels'))
