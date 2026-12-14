const assert=require('node:assert/strict')
const edges=require('../../catalogs/004_lineage.json')
const tests=require('../../catalogs/005_benchmarks.json')
async function run(){
 const browser=await require('playwright-core').chromium.launch({executablePath:process.env.CHROME_BIN})
 try{
  for(const lang of ['es','en'])for(const width of [360,768,1440]){
   const page=await browser.newPage({viewport:{width,height:900}})
   const errors=[]
   page.on('pageerror',e=>errors.push(e.message))
   await page.goto('http://127.0.0.1:8123/graph.html?lang='+lang)
   await page.waitForSelector('tbody tr',{timeout:6000})
   const rows=page.locator('tbody tr')
   assert.equal(await rows.count(),edges.length)
   assert.equal(await page.locator('html').getAttribute('lang'),lang)
   const checked=await page.evaluate(()=>{
    const result=[]
    for(let i=0;i<document.querySelectorAll('tbody tr').length;i++){
     const row=document.querySelectorAll('tbody tr')[i]
     const url=row.querySelector('a').href
     row.querySelector('button').click()
     result.push([...Array.from(document.querySelectorAll('#path button'),b=>b.textContent),document.querySelector('#path a').href,url])
    }
    return result
   })
   assert.deepEqual(checked,edges.map(r=>[r.parent,r.child,r.url,r.url]))
   await page.selectOption('#status','review')
   assert.equal(await rows.count(),6)
   await page.locator('#path button').first().click()
   assert(await page.locator('#related button').count()>0)
   await page.locator('#related button').first().click()
   await page.selectOption('#status','external')
   assert.equal(await rows.count(),1)
   await page.reload()
   await page.waitForSelector('tbody tr')
   assert.equal(await rows.count(),1)
   await page.fill('#query','zzzz-missing')
   assert.equal(await rows.count(),0)
   await page.locator('.bar button').click()
   await page.click('summary')
   await page.selectOption('#B',tests.at(-1).id)
   assert((await page.innerText('#comparison')).includes(tests.at(-1).name))
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
   await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')})
   const scan=await page.evaluate(async()=>{
    const r=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}})
    return {violations:r.violations.map(v=>[v.id,v.nodes[0].target]),incomplete:r.incomplete.map(v=>v.id)}
   })
   console.log('graph',lang,width,JSON.stringify(scan))
   assert.deepEqual(scan.violations,[])
   assert.deepEqual(errors,[])
   await page.close()
  }
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
