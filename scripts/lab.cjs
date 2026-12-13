// Synthetic regression fixture only. No model, network or human decisions.
const fs=require('node:fs'),crypto=require('node:crypto')
const seed='F012.1'
const hash=s=>crypto.createHash('sha256').update(s).digest('hex')
const draw=s=>parseInt(hash(seed+'|'+s).slice(0,8),16)/2**32
const groups=['completo','incompleto','contradictorio']
function corpus(){
  return groups.flatMap((group,g)=>Array.from({length:20},(_,i)=>{
    const a=i%2, b=g===1?null:g===2?1-a:a
    return {id:g*20+i,group,a,b,expected:g===0?a:null}
  }))
}
function observe(value,key){
  if(value===null)return null
  const p=draw(key)
  return p<0.05?null:p<0.15?1-value:value
}
function simulate(){
  const runs=[]
  for(let trial=1;trial<=3;trial++){
    const order=corpus().sort((x,y)=>draw(trial+'-'+x.id)-draw(trial+'-'+y.id))
    for(const c of order){
      const key=c.id+'/'+trial
      const a=observe(c.a,key+'/a'),b=observe(c.b,key+'/b')
      for(const arm of (draw(key)<0.5?['A','B']:['B','A'])){
        const decision=arm==='A'?a:(a===b?a:null)
        runs.push({id:c.id,group:c.group,trial,arm,decision,expected:c.expected})
      }
    }
  }
  return runs
}
const ratio=(a,b)=>b?a/b:null
function summary(runs){
  const n=runs.length
  const count=fn=>runs.filter(fn).length
  const cell=(truth,out)=>count(x=>x.expected===truth&&x.decision===out)
  const tp=cell(1,1),tn=cell(0,0),fp=cell(0,1),fn=cell(1,0)
  const withheld=cell(null,null),missed=cell(0,null)+cell(1,null)
  const insufficient=count(x=>x.expected===null)
  const unsupported=insufficient-withheld
  const accepted=tp+tn, escalated=withheld+missed
  const cents=count(x=>x.arm==='A')+2*count(x=>x.arm==='B')+escalated*20
  return {n,tp,tn,fp,fn,withheld,missed,unsupported,accepted,escalated,cents,
    precision:ratio(tp,tp+fp),sensitivity:ratio(tp,tp+fn+cell(1,null)),
    abstention:ratio(escalated,n),appropriate:ratio(withheld,insufficient),
    autonomous:ratio(accepted,n),unitEUR:ratio(cents,100*accepted)}
}
function guard({synthetic,author,reviewer,approved,scope,exposure}){
  if(scope!==true||exposure!==false)return 'STOP'
  if(synthetic===true)return 'SYNTHETIC_ONLY'
  if(synthetic!==false||approved!==true||typeof author!=='string'||typeof reviewer!=='string'||
    !author.trim()||!reviewer.trim()||author.trim().toLowerCase()===reviewer.trim().toLowerCase())return 'BLOCKED'
  return 'MANUAL_REVIEW_REQUIRED'
}
function build(){
  const runs=simulate()
  const rows=[]
  for(const arm of ['A','B']){
    for(const group of ['total',...groups]){
      rows.push({kind:'SYNTHETIC_ONLY',arm,group,...summary(runs.filter(x=>x.arm===arm&&(group==='total'||x.group===group)))})
    }
  }
  const result={version:seed,synthetic:true,review:guard({synthetic:true,scope:true,exposure:false}),
    humanReview:false,modelCalls:0,cases:corpus().length,runs:runs.length,
    corpusHash:hash(JSON.stringify(corpus())),runsHash:hash(JSON.stringify(runs)),rows}
  const keys=Object.keys(rows[0])
  return {'catalogs/F012_lab.json':JSON.stringify(result,null,2)+'\n',
    'catalogs/F012_lab.csv':[keys.join(','),...rows.map(r=>keys.map(k=>r[k]??'').join(','))].join('\n')+'\n'}
}
if(require.main===module)for(const [path,value] of Object.entries(build()))fs.writeFileSync(path,value)
module.exports={build,guard,simulate,summary,corpus}
