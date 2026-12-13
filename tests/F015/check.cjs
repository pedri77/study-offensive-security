const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const read=p=>fs.readFileSync(p,'utf8')
const es=read('index.html'),en=read('en.html'),dict=JSON.parse(read('i18n/en.json'))
const terms=JSON.parse(read('catalogs/000B.json')).terms
const ids=s=>[...s.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1])
assert.deepEqual(ids(en),ids(es))
assert.equal(new Set(ids(es)).size,ids(es).length)
assert.deepEqual(dict.terms.map(t=>[t.id,t.group]),terms.map(t=>[t.id,t.group]))
assert.equal(terms.length,89)
for(const t of dict.terms)assert(t.label&&t.definition)
for(const group of ['html','js','display'])for(const [k,v] of Object.entries(dict[group]))assert(k&&v)
for(const [,file] of es.matchAll(/<script src="([\w.-]+\.js)/g)){
  for(const [,key] of read(file).matchAll(/'([^'\n]*)'/g)){
    if(/[áéíóúñÁÉÍÓÚ]|^[A-Z][a-z]+ /.test(key))assert(dict.js[key],file+' missing translation for '+key)
  }
}
for(const [file,fields] of Object.entries({
  '001_github':['area'],'003_frontier':['summary'],'004_models':['area'],
  '005_benchmarks':['area','metric','origin','protocol'],'006_agents':['focus','trial'],
  F011_vendors:['product','deployment','fact','pricing','claim','evidence','unknown','pilot','independent']
})){
  for(const row of JSON.parse(read('catalogs/'+file+'.json'))){
    for(const field of fields)assert(dict.display[row[field]],file+' missing translation for '+row[field])
  }
}
const ld=s=>JSON.parse(s.split('application/ld+json">')[1].split('</script>')[0])
const base='https://pedri77.github.io/study-offensive-security/'
const benchmarks=JSON.parse(read('catalogs/005_benchmarks.json'))
const observations=benchmarks.flatMap(b=>b.results).length
const frameworks=JSON.parse(read('catalogs/006_agents.json')).length
for(const [page,lang] of [[es,'es'],[en,'en']]){
  assert.equal(ld(page).inLanguage,lang)
  assert.equal(ld(page).url,lang==='en'?base+'en.html':base)
  assert(page.includes('rel="canonical" href="'+ld(page).url+'"'))
  for(const key of ['en','es','x-default'])assert(page.includes('hreflang="'+key+'" href="'+base+(key==='en'?'en.html':'')+'"'))
  for(const [,id] of page.matchAll(/href="#([^"]+)"/g))assert(ids(page).includes(id),id)
  for(const [,p] of page.matchAll(/(?:href|src)="([^"?#]+)(?:\?[^"]*)?"/g)){
    if(!p.includes(':'))assert(fs.existsSync(p),p)
  }
  assert.deepEqual(ld(page).description.match(/\d+/g).map(Number),[421,observations,benchmarks.length,frameworks])
  assert(page.includes(observations+' '+(lang==='es'?'resultados':'results')))
  for(const [,a] of page.matchAll(/property="og:image:alt" content="([^"]+)"/g))assert(a.includes(String(observations)))
}
assert.deepEqual(ld(en).distribution.map(r=>r.contentUrl),ld(es).distribution.map(r=>r.contentUrl))
for(const [,id] of read('README.en.md').matchAll(/en\.html#([\w-]+)/g))assert(ids(en).includes(id))
class Element{
  constructor(){this.children=[];this.value='';this.events={}}
  addEventListener(k,f){this.events[k]=f}
  add(o){this.children.push(o)}
  append(...x){this.children.push(...x)}
  replaceChildren(...x){this.children=x}
  setAttribute(){}
  scrollIntoView(){}
}
const elements=Object.fromEntries(ids(en).map(id=>[id,new Element()]))
const context=vm.createContext({document:{baseURI:base+'en.html',getElementById:id=>elements[id],createElement:()=>new Element()},
  window:new Element(),URL,AbortSignal,location:{hash:'#glossary'},fetch:async p=>({ok:true,json:async()=>JSON.parse(read(p))})})
const run=s=>vm.runInContext(s,context)
run(en.split('<script>')[1].split('</script>')[0])
run(read('dashboard.en.js'))
elements.glossary.events.toggle()
setImmediate(()=>{
  assert.equal(run('all.length'),421)
  assert.equal(run("all.filter(d=>d.type==='Frontier').length"),20)
  assert.equal(run("estimate(all.find(d=>d.id==='GPT-5.2').record,'100000','10000')"),.315)
  assert.equal(elements.gstatus.textContent,'97 of 97 terms')
  elements.gq.value='replication'
  elements.gq.oninput()
  assert(!elements.gstatus.textContent.startsWith('0 '))
  assert.match(elements.statusline.textContent,/421 of 421 entries/)
  elements.tiles.children[6].onclick()
  assert.equal(run('filtered.length'),20)
  elements.clear.onclick()
  elements.q.value='securebert'
  elements.q.oninput()
  assert(run('filtered.some(d=>d.id==="ehsanaghaei/SecureBERT")'))
  elements.clear.onclick()
  assert.equal(run('filtered.length'),421)
  console.log('PASS F015 · bilingual metadata, anchors, 421 records, English filters and 97 glossary entries')
})
const storage=new Map()
function switcher(lang,pathname,blocked=false){
  const link=new Element()
  link.hreflang=lang==='es'?'en':'es'
  const location={href:base+pathname+'?v=15#lab',pathname:'/'+pathname,hash:'#lab',search:'?v=15',replace(v){this.next=v}}
  vm.runInNewContext(read('language.js'),{location,URL,window:new Element(),
    document:{documentElement:{lang},getElementById:()=>link},
    localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>{if(blocked)throw Error();storage.set(k,v)}}})
  return {link,location}
}
const first=switcher('es','')
assert.equal(first.link.href,base+'en.html?v=15#lab')
first.link.events.click()
assert.equal(switcher('es','').location.next,first.link.href)
assert.equal(switcher('es','index.html').location.next,undefined)
const back=switcher('en','en.html')
back.link.events.click()
assert.equal(switcher('es','').location.next,undefined)
assert.equal(switcher('en','en.html',true).link.href,base+'?v=15#lab')
