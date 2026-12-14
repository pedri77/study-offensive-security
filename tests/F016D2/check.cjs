const assert=require('node:assert/strict')
const refs=require('../../data/v2/science/citations.json')
const arxiv=require('../../data/v2/papers/arxiv.json')
assert.equal(refs.edges.length,152)
assert.equal(new Set(refs.edges.map(x=>x.from+'>'+x.to)).size,152)
for(const e of refs.edges)assert(e.from!==e.to&&arxiv[e.from]&&arxiv[e.to]&&refs.attempted.includes(e.from))
async function run(){
 const browser=await require('playwright-core').chromium.launch({executablePath:process.env.CHROME_BIN})
 try{
  for(const lang of ['es','en'])for(const width of [360,1440]){
   const page=await browser.newPage({viewport:{width,height:900}})
   await page.goto('http://127.0.0.1:8123/science.html?lang='+lang)
   await page.waitForSelector('#network h2',{timeout:8000})
   const n=()=>page.locator('#paper option').count()
   assert.equal(await n(),623)
   assert.equal(await page.locator('#network>div:last-child button').count(),4)
   await page.locator('#network>div:last-child button').first().click()
   assert.equal(await page.inputValue('#paper'),'2209.07858')
   await page.locator('#network>div:first-child button').first().click()
   await page.locator('summary').first().click()
   await page.locator('details button').first().click()
   assert(await page.locator('#connections button').count()>0)
   const select=page.locator('select').first()
   for(const [key,count] of [['acl',486],['arxiv',137],['citations',88],['evidence',5]]) {
    await select.selectOption(key)
    assert.equal(await n(),count)
   }
   await page.fill('input','noresultsxyz')
   assert.equal(await n(),0)
   await page.fill('input','2406.18495')
   assert.equal(await n(),1)
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
   await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')})
   const ids=await page.evaluate(async()=>(await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>v.id))
   assert.deepEqual(ids,[])
   await page.close()
  }
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
