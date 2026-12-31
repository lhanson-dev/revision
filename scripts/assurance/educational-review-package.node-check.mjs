import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { MARKER,MANIFEST,REPO,PDF_SHA,DIMENSIONS,gitBlobSha,parseEvent,validateTarget,validatePackage,validateContent,reserve,validateVerdict,verifiedCiReceipt,validateAssetDelta,validateTreeFiles,validateReusableReceipt,WORKFLOW_PATH,MODEL,planReviewBatches,combineBatchVerdicts,responseSchema,normalizeResponse } from './educational-review-package.mjs'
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
  assert.throws(()=>validateAssetDelta(f.pkg,[{...f.src,content:content.replace("id:'rev7132-hidden'","id:'a-level-network-hidden',prompt:'Omitted case'") }],[]))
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

test('AST guards changed and removed IDs, including existing non-rev7132 naming',()=>{
  const f=two(),path=f.src.path
  const before={path,content:"const item={id:'a-level-network-amendment-01',prompt:'Old case',answer:'Old answer'}"}
  const after={path,content:before.content.replace('Old answer','New answer')}
  assert.throws(()=>validateAssetDelta(f.pkg,[after],[before]))
  const pkg={...f.pkg,assets:[{id:'a-level-network-amendment-01',path,requirementIds:f.pkg.requirementIds}]}
  validateAssetDelta(pkg,[after],[before])
  assert.throws(()=>validateAssetDelta(pkg,[{path,content:"const item={id:'different-id',prompt:'New case'}"}],[before]))
  assert.throws(()=>validateAssetDelta(pkg,[{path,content:"const item={id:buildId(),prompt:'New case'}"}],[]))
})
test('candidate tree prohibits symlinks, executable files and incomplete listings',()=>{
  const f=one(),tree={truncated:false,tree:f.changed.map(x=>({path:x.filename,type:'blob',mode:'100644',sha:x.sha}))}
  validateTreeFiles(tree,f.changed)
  assert.throws(()=>validateTreeFiles({...tree,truncated:true},f.changed))
  assert.throws(()=>validateTreeFiles({...tree,tree:tree.tree.map(x=>({...x,mode:'120000'}))},f.changed))
})
test('reuse requires original successful owner trusted-main run and identical dependencies',()=>{
  const targets=['asset:test']
  const review={schemaVersion:1,decision:'pass',results:targets.map(id=>({id,dimensions:DIMENSIONS.map(dimension=>({dimension,status:'pass',evidence:'Verified'})),findings:[]})),limitations:['Not qualified human review','Not learner acceptance']}
  const current={runId:'2',reviewPr:900,approvedMain:base,model:MODEL,targets,inputFingerprint:'same',dependencyFingerprint:'same'}
  const old={...current,runId:'1',schemaVersion:1,completed:true,decision:'pass',reviewHead:head,ci:{headSha:head,conclusion:'success'},
    reviewMethod:'fresh isolated Responses request, store=false',observedCostEstimateUsd:0.06,review}
  const run={id:1,path:WORKFLOW_PATH,event:'issue_comment',head_branch:'main',head_sha:base,repository:repo,head_repository:repo,actor:{login:'lhanson-dev'},status:'completed',conclusion:'success',run_attempt:1}
  assert.deepEqual(validateReusableReceipt(old,current,run),review)
  for(const change of [{dependencyFingerprint:'changed'},{inputFingerprint:'changed'},{reviewPr:901},{approvedMain:head}])
    assert.throws(()=>validateReusableReceipt(old,{...current,...change},run))
  for(const change of [{event:'pull_request'},{conclusion:'failure'},{run_attempt:2},{head_branch:'candidate'},{actor:{login:'other'}}])
    assert.throws(()=>validateReusableReceipt(old,current,{...run,...change}))
  assert.throws(()=>validateReusableReceipt({...old,decision:'fail_hold'},current,run))
  assert.throws(()=>validateReusableReceipt({...old,reviewMethod:'verified reuse of unchanged independent evidence'},current,run))
})
test('shared network runtime change restricted to network package',()=>{
  const f=two(),path='src/app/ui/learn/NetworkDiagram.tsx'
  const changed=[...f.changed,{filename:path,status:'added',sha:head}]
  validatePackage({...f.pkg,files:[...f.pkg.files,path]},changed,register,scope)
  const s=one()
  assert.throws(()=>validatePackage({...s.pkg,files:[...s.pkg.files,path]},[...s.changed,{filename:path,status:'added',sha:head}],register,scope))
})


test('realistic content and shared adapter test changes use complete bounded batches',()=>{
  const f=one()
  const paths=Array.from({length:14},(_,i)=>'content/business/aqa-a-level/case-'+i+'.test.ts')
  paths.push('src/engine/content/content-adapter.test.ts')
  const changed=[...f.changed,...paths.map(filename=>({filename,status:'modified',sha:head}))]
  validatePackage({...f.pkg,files:[f.src.path,...paths]},changed,register,scope)
  const sources=[f.src,...paths.map(path=>({path,content:'// checked test fixture',blobSha:head}))]
  const targets=['asset:'+f.pkg.assets[0].id,...sources.map(s=>'file:'+s.path)]
  const input={authorCandidateFiles:sources,assets:f.pkg.assets,targets}
  const batches=planReviewBatches(input)
  assert.equal(batches.length,2)
  assert.deepEqual(batches.flatMap(b=>b.input.targets).sort(),[...targets].sort())
  assert.ok(batches.every(b=>b.input.authorCandidateFiles.some(s=>s.path===f.src.path)))
  for(const b of batches)for(const target of b.input.targets.filter(t=>t.startsWith('file:')))
    assert.ok(b.input.authorCandidateFiles.some(s=>'file:'+s.path===target))
  assert.throws(()=>planReviewBatches({...input,targets:targets.slice(1)}))
  assert.throws(()=>planReviewBatches({...input,authorCandidateFiles:[{...f.src,content:'x'.repeat(101000)},...sources.slice(1)]}))
  const verdicts=batches.map(b=>({schemaVersion:1,decision:'pass',limitations:['Not human approval','Not learner acceptance'],
    results:b.input.targets.map(id=>({id,dimensions:DIMENSIONS.map(dimension=>({dimension,status:'pass',evidence:'Evidence'})),findings:[]}))}))
  assert.equal(combineBatchVerdicts(verdicts,batches,targets).decision,'pass')
  assert.throws(()=>combineBatchVerdicts(verdicts.slice(1),batches,targets))
  verdicts[1].results[0].dimensions[0].status='material'
  verdicts[1].results[0].findings.push({severity:'material',issueType:'test',evidence:'Weakened assertion',recommendedCorrection:'Restore assertion',affectedArtifact:'test',resolutionStatus:'open'})
  verdicts[1].decision='fail_hold'
  assert.equal(combineBatchVerdicts(verdicts,batches,targets).decision,'fail_hold')
})


test('wire v2 schema requires every target, dimension and both explicit limitations',()=>{
  const targets=Array.from({length:16},(_,i)=>'file:content/business/aqa-a-level/case-'+i+'.test.ts')
  const schema=responseSchema(targets)
  assert.equal(schema.properties.results.required.length,16)
  assert.equal(schema.properties.results.properties.t16.description,targets[15])
  assert.equal(schema.properties.results.properties.t1.properties.dimensions.required.length,7)
  assert.deepEqual(schema.properties.limitations.required,['humanReview','learnerAcceptance'])
  const response={schemaVersion:2,decision:'pass',limitations:{humanReview:'Not qualified examiner calibration',learnerAcceptance:'Not authenticated production testing'},
    results:Object.fromEntries(targets.map((_,i)=>['t'+(i+1),{dimensions:Object.fromEntries(DIMENSIONS.map((_,j)=>['d'+(j+1),{status:'pass',evidence:'Specific checked evidence'}])),findings:[]}]))}
  assert.equal(normalizeResponse(response,targets).results.length,16)
  const missing=structuredClone(response);delete missing.results.t16
  assert.throws(()=>normalizeResponse(missing,targets),/wire target/)
  const missingDimension=structuredClone(response);delete missingDimension.results.t1.dimensions.d7
  assert.throws(()=>normalizeResponse(missingDimension,targets),/wire dimension/)
  const missingLimit=structuredClone(response);missingLimit.limitations.humanReview=''
  assert.throws(()=>normalizeResponse(missingLimit,targets),/wire limitations/)
  const material=structuredClone(response);material.results.t1.dimensions.d1.status='material'
  material.results.t1.findings.push({severity:'material',issueType:'scope',evidence:'Wrong requirement',recommendedCorrection:'Correct scope',affectedArtifact:targets[0],resolutionStatus:'open'})
  assert.throws(()=>normalizeResponse(material,targets),/Inconsistent decision/)
  material.decision='fail_hold'
  assert.equal(normalizeResponse(material,targets).decision,'fail_hold')
  const empty=structuredClone(response);empty.results.t1.dimensions.d1.evidence=' '
  assert.throws(()=>normalizeResponse(empty,targets),/Invalid dimension evidence/)
})
