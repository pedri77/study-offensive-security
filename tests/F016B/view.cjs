const assert=require('node:assert/strict')
async function run(){
 const browser=await require('playwright-core').chromium.launch({executablePath:process.env.CHROME_BIN})
 try{
  for(const width of [360,1440]){
   const page=await browser.newPage({viewport:{width,height:900}})
   await page.goto('http://127.0.0.1:8123/freshness.html')
   await page.waitForSelector('#stats article')
   for(const [mode,count] of [['',34],['browser',8],['manual',21],['disabled',5]]){
    await page.selectOption('#filter',mode)
    assert.equal(await page.locator('#list tr').count(),count)
   }
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
   await page.close()
  }
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
