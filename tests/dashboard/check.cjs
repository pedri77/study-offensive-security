// Offline integration test with minimal UI doubles. Run from repository root.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const read=file=>fs.readFileSync(file,'utf8')
const html=read('index.html')
class Element {
  constructor(){this.children=[];this.value=''}
  append(...args){this.children.push(...args)}
  setAttribute(){}
  scrollIntoView(){}
  replaceChildren(...args){this.children=args}
}
const elements=Object.fromEntries([...html.matchAll(/id="(\w+)"/g)].map(m=>[m[1],new Element()]))
let fail=false
const context=vm.createContext({
  document:{getElementById:id=>elements[id],createElement:()=>new Element()},
  location:{hash:"#family"},AbortSignal,setImmediate,fetch:async url=>({ok:!fail||!url.includes('002_models'),json:async()=>url.startsWith('./')?JSON.parse(read(url)):{downloads:0,stargazers_count:0}})
})
const run=s=>vm.runInContext(s,context)
run(html.split('<script>')[1].split('</script>')[0])
run(read('catalog.js'))
setImmediate(async()=>{
  const total=run('sources.reduce((n,s)=>n+s[2],0)')
  assert.equal(run('all.length'),total)
  assert.equal(total,400)
  assert.equal(elements.family.open,true)
  assert.equal(run("modelsById.size"),153)
  assert.equal(run("edges.length"),60)
  assert.equal(elements.ancestor.children.length,58)
  const treeText=e=>typeof e==='string'?e:String(e.textContent||'')+e.children.map(treeText).join(' ')
  assert(treeText(elements.tree).includes('fuera del catálogo'))
  assert(treeText(elements.tree).includes('eren23/'))
  elements.ancestor.value='allenai/OLMo-2-1124-13B-Instruct-RLVR1'
  elements.ancestor.onchange()
  assert(treeText(elements.tree).includes('pendiente de revisión'))
  elements.ancestor.value='distilbert/distilbert-base-uncased'
  elements.ancestor.onchange()
  assert(treeText(elements.tree).includes('Maestro de destilación'))
  assert.equal(run('all.filter(d=>d.type==="Frontera").length'),20)
  assert.equal(run('estimate(all.find(d=>d.id==="GPT-5.2").record,"100000","10000")'),.315)
  assert.equal(run('estimate(all.find(d=>d.id==="GPT-5.2").record,"100001","10000")'),null)
  assert.equal(run('estimate(all.find(d=>d.id==="Nova Pro v1").record,"100","100")'),null)
  assert.equal(run('all.filter(x=>x.pilot).length'),14)
  assert.equal(run('all.filter(x=>x.pilot?.observation).length'),0,'no third-party calls before the activity panel opens')
  elements.activity.open=true
  elements.activity.ontoggle()
  await run('new Promise(r=>setImmediate(r))')
  assert.equal(run('all.filter(x=>x.pilot?.observation).length'),8)
  assert.equal(elements.list.children.length,12)
  elements.next.onclick()
  assert.equal(run('page'),1)
  for(const tile of elements.tiles.children){
    tile.onclick()
    assert.equal(run('filtered.length'),tile.children[0].textContent)
  }
  elements.clear.onclick()
  elements.q.value='securebert'
  elements.q.oninput()
  assert(run('filtered.some(d=>d.id==="ehsanaghaei/SecureBERT")'))
  elements.q.value='zzzzz-no-match'
  elements.q.oninput()
  assert.equal(elements.save.disabled,true)
  elements.clear.onclick()
  fail=true
  await run('loadCatalog()')
  assert.equal(run('all.length'),total-128)
  assert(elements.notice.textContent.includes('Modelos'))
  console.log('PASS',total,'records, 14 pilots, 8 APIs, filters, pagination, missing batch')
})
