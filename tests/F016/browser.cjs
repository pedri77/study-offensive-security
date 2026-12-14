const {chromium}=require('playwright-core')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const os=require('node:os')
async function audit(){
  const browser=await chromium.launch({executablePath:process.env.CHROME_BIN})
  console.log('F016 environment',browser.version(),os.cpus()[0].model,os.platform(),process.env.GITHUB_SHA)
  try{
    for(const lang of ['index','en'])for(const width of [360,768,1440]){
      const page=await browser.newPage({viewport:{width,height:900}})
      const errors=[]
      page.on('pageerror',err=>errors.push(err.message))
      await page.route('**/*',route=>route.request().url().startsWith('http://127.0.0.1:8123/')?route.continue():route.abort())
      await page.goto('http://127.0.0.1:8123/'+lang+'.html')
      await page.waitForFunction(()=>document.querySelector('#statusline').textContent.includes('421'))
      const ready=await page.evaluate(()=>Math.round(performance.now()))
      await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')})
      const scan=await page.evaluate(async()=>{
        const result=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}})
        return {overflow:document.documentElement.scrollWidth>innerWidth,
          findings:result.violations.map(v=>[v.id,v.impact,v.nodes.length,v.nodes[0].target]),incomplete:result.incomplete.length}
      })
      const q=page.locator('#q')
      await q.focus()
      await page.keyboard.type('securebert')
      await page.keyboard.press('Tab')
      const focus=await page.evaluate(()=>document.activeElement.id)
      assert.match(await page.locator('#list').innerText(),/SecureBERT/i)
      const download=page.waitForEvent('download')
      await page.locator('#save').click()
      const rows=JSON.parse(fs.readFileSync(await (await download).path(),'utf8'))
      assert(rows.some(r=>r.id==='ehsanaghaei/SecureBERT'))
      await page.locator('#clear').click()
      // Isolated browser test. The additional rows only exist in this page.
      const perf=await page.evaluate(()=>{
        const original=all
        all=Array.from({length:5000},(_,i)=>original[i%original.length])
        const times=[]
        for(let i=0;i<55;i++){
          document.querySelector('#q').value=['securebert','data','model','notfoundxyz',''][i%5]
          const t=performance.now()
          render()
          document.querySelector('#list').getBoundingClientRect()
          if(i>=5)times.push(performance.now()-t)
        }
        all=original
        render()
        return times.sort((a,b)=>a-b)[47]
      })
      console.log('F016 measurement',JSON.stringify({lang,width,ready,focus,download:rows.length,p95:perf,errors,...scan}))
      assert.deepEqual(errors,[])
      assert.equal(scan.overflow,false)
      assert(!scan.findings.some(([id])=>id==='link-in-text-block'))
      assert(perf<=300)
      assert.equal(focus,'sort')
      await page.close()
    }
  }finally{await browser.close()}
}
audit().catch(e=>{console.error(e);process.exitCode=1})
