const {chromium}=require('playwright-core')
const assert=require('node:assert/strict')
const base='http://127.0.0.1:8123/'
async function run(){
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN})
 const failures=[]
 try{
 for(const lang of ['es','en'])for(const width of [360,1440]){
 const en=lang==='en'
 const home=en?'en.html':'index.html'
 for(const [path,selector] of [[home,'#portal[data-state=ready]'],[en?'freshness.en.html':'freshness.html','#list tr'],...Object.entries({papers:'article',executive:'#papers a',science:'#network h2',graph:'tbody tr'}).map(([k,v])=>[k+'.html?lang='+lang,v])]){
  const page=await browser.newPage({viewport:{width,height:900}})
  page.setDefaultTimeout(7500)
  page.on('pageerror',err=>failures.push([path,err.message]))
  await page.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort())
  try{
   await page.goto(base+path)
   await page.waitForSelector(selector)
   assert.equal(await page.locator('html').getAttribute('lang'),lang)
   assert(await page.locator('#portalTop a').count()>=7)
   const measure=await page.evaluate(()=>({ms:Math.round(performance.now()),overflow:document.documentElement.scrollWidth>innerWidth}))
   assert(!measure.overflow)
   await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')})
   const scan=await page.evaluate(async()=>{
    const r=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}})
    return {violations:r.violations.map(v=>[v.id,v.nodes[0].target]),incomplete:r.incomplete.map(x=>x.id)}
   })
   console.log('F016E_VIEW',JSON.stringify({lang,width,path,...measure,...scan}))
   if(scan.violations.length)failures.push([path,scan.violations])
   if(path===home){
    assert.deepEqual(await page.locator('#portal .tiles strong').allTextContents(),['421','623','387','347'])
    assert.equal(await page.locator('#portal .paths a').count(),18)
    assert(await page.evaluate(()=>Array.from(document.querySelectorAll('#portal a[href^="#"]')).every(a=>document.getElementById(a.hash.slice(1)))))
    const search=page.locator('#globalQuery')
    const links=page.locator('#portalResults a')
    for(const [term,route] of [['10.18653/v1/2025.trustnlp-main.1','science.html'],['0000-0003-3479-2774','science.html'],['01kd65564','executive.html'],['SecureBERT','#tiles']]){
     await search.fill(term)
     assert((await links.first().getAttribute('href')).includes(route))
    }
    await links.first().click()
    assert.equal((await page.locator('#q').inputValue()).toLowerCase().includes('securebert'),true)
    await page.locator('#portal a[href="#lab"]').click()
    await page.waitForFunction(()=>document.querySelector('#lab').open)
    await search.fill('missingnoresultxyz')
    assert.equal(await links.count(),0)
    await search.fill('')
    await page.selectOption('#globalKind','paper')
    assert((await page.innerText('#portalMessage')).includes('623'))
    const p95=await page.evaluate(()=>{
     const q=document.querySelector('#globalQuery')
     const times=[]
     for(let i=0;i<55;i++){
      q.value=['trust','safety','acl','2307.09288','none1234'][i%5]
      const start=performance.now()
      q.dispatchEvent(new Event('input'))
      document.querySelector('#portalResults').getBoundingClientRect()
      if(i>=5)times.push(performance.now()-start)
     }
     return times.sort((a,b)=>a-b)[47]
    })
    console.log('F016E_SEARCH',lang,width,p95)
    assert(p95<300)
    await page.route('**/data/v2/papers/index.json',r=>r.abort())
    await page.reload()
    await page.waitForSelector('#portal[data-state=partial]')
    await search.fill('SecureBERT')
    assert(await links.count()>0)
   }
  }catch(e){failures.push([path,e.message.slice(0,200)])}
  finally{await page.close()}
 }
 }
 }finally{await browser.close()}
 console.log('F016E_ERRORS',JSON.stringify(failures))
 assert.equal(failures.length,0)
}
run().catch(e=>{console.error(e);process.exitCode=1})
