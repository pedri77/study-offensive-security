const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const root='https://example.org/study-offensive-security/'
function el(){return {disabled:true,children:[],addEventListener(){},replaceChildren(...args){this.children=args},add(o){this.children.push(o);this.value??=o.value}}}
async function test(){
  const ui={api:el(),apiChoice:el(),apiCheck:el(),apiStatus:el(),apiInfo:el(),apiLinks:el()}
  let corrupt=false
  async function fetch(url){
    assert(url.href.startsWith(root+'data/v1/'))
    const bytes=fs.readFileSync(url.href.slice(root.length))
    if(corrupt&&url.href.endsWith('.csv'))bytes[0]^=1
    return {ok:true,json:async()=>JSON.parse(bytes),arrayBuffer:async()=>Uint8Array.from(bytes).buffer}
  }
  vm.runInNewContext(fs.readFileSync('static-api.js','utf8'),{fetch,document:{baseURI:root,getElementById:k=>ui[k],createElement:el},
    location:{hash:'#api'},window:el(),Option:class{constructor(label,value){this.value=value}},AbortSignal,URL,crypto:require('node:crypto').webcrypto})
  await new Promise(setImmediate)
  assert.equal(ui.apiChoice.children.length,12)
  for(const opt of ui.apiChoice.children){
    ui.apiChoice.value=opt.value
    ui.apiChoice.onchange()
    await ui.apiCheck.onclick()
    assert.match(ui.apiStatus.textContent,/huellas coinciden/)
  }
  corrupt=true
  await ui.apiCheck.onclick()
  assert.match(ui.apiStatus.textContent,/incompleta/)
  console.log('PASS 12 pairs and tampered CSV')
}
test().catch(err=>{console.error(err);process.exitCode=1})
