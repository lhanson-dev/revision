import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { MARKER,MANIFEST,REPO,PDF_SHA,DIMENSIONS,gitBlobSha,parseEvent,validateTarget,validatePackage,validateContent,reserve,validateVerdict,verifiedCiReceipt } from './educational-review-package.mjs'
const load=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),'utf8'))
const scope=load('./data/educational-review-source-scope.json')
const register=load('./data/aqa-business-7132-canonical-learner-assurance.json')
const head='a'.repeat(40),base='b'.repeat(40)
const event={action:'created',repository:{full_name:REPO},issue:{number:900,pull_request:{}},comment:{user:{login:'lhanson-dev'},author_association:'OWNER',body:MARKER+'\nhead_sha: '+head}}
const repo={full_name:REPO}
const pr={state:'open',head:{sha:head,repo},base:{ref:'main',sha:base,repo}}
const main={commit:{sha:base}}
const compare={base_commit:{sha:base},merge_base_commit:{sha:base},behind_by:0}
function fixture(section,id,skill){
  const path='content/business/aqa-a-level/shared/'+id+'.ts'
  const content="export const asset = { id: '"+id+"', question: 'Original case' }"
  const src={path,content,blobSha:gitBlobSha(content)}
  const changed=[{filename:MANIFEST,status:'modified',sha:head},{filename:path,status:'added',sha:src.blobSha}]
  const pkg={schemaVersion:1,qualification:'aqa-7132',sourceSha256:PDF_SHA,rights:'REVISION_OWNED_ORIGINAL',section,
    requirementIds:[skill],files:[path],assets:[{id,path,requirementIds:[skill]}]}
  return {pkg,changed,src}
}
const one=()=>fixture('3.7.1','rev7132-strategy-01','BUS7132-ATOM-3.7.1-012')
const two=()=>fixture('3.10.3','rev7132-network-01','BUS7132-ATOM-3.10.3-005')
test('two distinct source packages use the identical contract without PR-number settings',()=>{
  for(const f of [one(),two()]){
    assert.equal(validatePackage(f.pkg,f.changed,register,scope).section.id,f.pkg.section)
    validateContent(f.pkg,[f.src],f.changed)
  }
})
test('only owner exact-head marker and current-main lineage',()=>{
  assert.equal(parseEvent(event).head,head)
  assert.throws(()=>parseEvent({...event,comment:{...event.comment,user:{login:'spoof'}}}))
  assert.throws(()=>parseEvent({...event,comment:{...event.comment,body:event.comment.body+'\nextra'}}))
  validateTarget(pr,main,compare,head,base)
  assert.throws(()=>validateTarget(pr,main,{...compare,behind_by:1},head,base))
  assert.throws(()=>validateTarget({...pr,head:{...pr.head,sha:base}},main,compare,head,base))
})
test('reject omitted files, unsupported paths, wrong source and unmapped requirement',()=>{
  const f=one()
  assert.throws(()=>validatePackage({...f.pkg,files:[]},f.changed,register,scope))
  assert.throws(()=>validatePackage(f.pkg,[...f.changed,{filename:'../secret',status:'added',sha:head}],register,scope))
  assert.throws(()=>validatePackage({...f.pkg,section:'3.1.1'},f.changed,register,scope))
  assert.throws(()=>validatePackage({...f.pkg,rights:'UNKNOWN'},f.changed,register,scope))
  assert.throws(()=>validatePackage({...f.pkg,requirementIds:two().pkg.requirementIds},f.changed,register,scope))
})
test('digest and omitted literal practice ID fail closed',()=>{
  const f=one()
  assert.throws(()=>validateContent(f.pkg,[{...f.src,content:f.src.content+' changed'}],f.changed))
  const content=f.src.content+"\nconst hidden={id:'rev7132-hidden'}"
  const blobSha=gitBlobSha(content)
  assert.throws(()=>validateContent(f.pkg,[{...f.src,content,blobSha}],f.changed.map(x=>x.filename===f.src.path?{...x,sha:blobSha}:x)))
})
test('stale CI and oversize input rejected',()=>{
  assert.throws(()=>verifiedCiReceipt([{name:'Revision CI',event:'pull_request',head_sha:base,status:'completed',conclusion:'success'}],[],head))
  assert.throws(()=>reserve({data:'x'.repeat(101000)}))
  assert.ok(reserve({data:'bounded'})<0.85)
})
test('complete per-file and per-asset findings; no false pass',()=>{
  const targets=['asset:original','file:source']
  const result=id=>({id,dimensions:DIMENSIONS.map(dimension=>({dimension,status:'pass',evidence:'Evidence'})),findings:[]})
  const v={schemaVersion:1,decision:'pass',results:targets.map(result),limitations:['Not human approval','Not learner acceptance']}
  assert.equal(validateVerdict(v,targets).decision,'pass')
  assert.throws(()=>validateVerdict({...v,results:[v.results[0]]},targets))
  v.results[0].dimensions[0].status='material'
  assert.throws(()=>validateVerdict(v,targets))
  v.results[0].findings.push({severity:'material',issueType:'error',evidence:'Wrong calculation',recommendedCorrection:'Recompute',affectedArtifact:'original',resolutionStatus:'open'})
  assert.throws(()=>validateVerdict(v,targets))
  v.decision='fail_hold'
  assert.equal(validateVerdict(v,targets).decision,'fail_hold')
})
