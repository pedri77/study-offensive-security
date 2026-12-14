const assert=require('node:assert/strict')
const batch=require('../../catalogs/F016D_papers.json')
const base=require('../../catalogs/002_papers.json')
const all=[...base,...batch]
assert.equal(batch.length,100)
for(const fn of [r=>r.id,r=>r.title.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')])
 assert.equal(new Set(all.map(fn)).size,154)
for(const r of all){
 assert.match(r.id,/^\d{4}\.\d{4,5}$/)
 assert.equal(r.arxiv,'https://arxiv.org/abs/'+r.id)
 assert(r.title.trim())
}
assert(batch.every(r=>['metadata','pending'].includes(r.status)&&r.license===null&&Number.isInteger(r.topic)&&r.topic>=0&&r.topic<8))
assert.equal(batch.filter(r=>r.indexed_title).length,8)
async function run(){
 const browser=await require('playwright-core').chromium.launch({executablePath:process.env.CHROME_BIN})
 try{
  for(const lang of ['es','en'])for(const width of [360,1440]){
   const page=await browser.newPage({viewport:{width,height:900}})
   await page.goto('http://127.0.0.1:8123/papers.html?lang='+lang)
   await page.waitForSelector('article',{timeout:5000})
   const list=page.locator('article')
   assert.equal(await list.count(),623)
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
   const selects=page.locator('select')
   for(const [k,n] of [['acl',486],['base',54],['pending',17],['metadata',83]]){
    await selects.first().selectOption(k)
    assert.equal(await list.count(),n)
   }
   await selects.last().selectOption('0')
   assert.equal(await list.count(),batch.filter(r=>r.topic===0&&r.status==='metadata').length)
   await selects.last().selectOption('all')
   await page.fill('input','2406.19314')
   assert.equal(await list.count(),1)
   const download=page.waitForEvent('download')
   await page.click('button')
   const data=JSON.parse(require('node:fs').readFileSync(await (await download).path()))
   assert.equal(data.rows.length,1)
   assert.equal(data.rows[0].id,'2406.19314')
   assert(data.rows[0].authors.includes('Colin White'))
   await selects.first().selectOption('acl')
   await page.fill('input','10.18653/v1/2025.trustnlp-main.1')
   assert.equal(await list.count(),1)
   await page.fill('input','Ryan Pavlich')
   assert(await list.count()>0)
   await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')})
   const ids=await page.evaluate(async()=>(await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>v.id))
   assert.deepEqual(ids,[])
   await page.close()
  }
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
