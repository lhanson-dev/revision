import { createHash } from 'node:crypto'
import ts from 'typescript'
import { verifiedCiReceipt, DIMENSIONS, gitBlobSha } from './business-pr777-784-a2a3-review.mjs'

export { verifiedCiReceipt, DIMENSIONS, gitBlobSha }
export const REPO='lhanson-dev/revision'
export const MARKER='revision-run-educational-a2a3:v1'
export const MANIFEST='scripts/assurance/review-package.json'
export const MAX_BYTES=100000
export const MAX_RESERVE_USD=0.85
export const MODEL='gpt-5.6-terra'
export const MAX_OUTPUT=9500
export const WORKFLOW_PATH='.github/workflows/reusable-educational-review.yml'
export const MAX_TARGETS=24
export const MAX_BATCH_TARGETS=16
export const MAX_BATCHES=3
export const MAX_PACKAGE_BYTES=150000
export const NETWORK_RUNTIME_PATHS=Object.freeze(['content/learn-schema.ts','content/schema.ts','src/app/ui/learn/Quantitative.tsx','src/app/ui/learn/NetworkDiagram.tsx','src/app/ui/learn/LearnBlockRenderer.tsx','src/app/practice-calculation.ts','src/app/skill-recheck.ts','scripts/assurance/issue-698-business-diagram-learning.test.ts','scripts/assurance/issue-698-business-network-scored.test.ts'])
export const PDF_SHA='3217d9dc75aedcf3be14fb95f3d11d536e0626cf10111bc058d9add8a5fce332'
export const sha256=x=>createHash('sha256').update(x).digest('hex')
const hex=/^[a-f0-9]{40}$/
const idPattern=/^[a-zA-Z0-9][a-zA-Z0-9.:-]{1,100}$/
function requireThat(ok,message){if(!ok)throw new Error(message)}
function exactKeys(obj,keys){return obj&&typeof obj==='object'&&!Array.isArray(obj)&&Object.keys(obj).length===keys.length&&keys.every(k=>Object.hasOwn(obj,k))}
function unique(xs){return Array.isArray(xs)&&new Set(xs).size===xs.length}
function same(a,b){return unique(a)&&unique(b)&&a.length===b.length&&a.every(x=>b.includes(x))}
export function parseEvent(event){
  const m=/^revision-run-educational-a2a3:v1\r?\nhead_sha: ([a-f0-9]{40})\r?\n?$/.exec(event?.comment?.body??'')
  requireThat(event?.action==='created'&&event?.repository?.full_name===REPO&&event?.issue?.pull_request&&
    Number.isSafeInteger(event.issue.number)&&event.issue.number>0&&event.comment?.user?.login==='lhanson-dev'&&
    event.comment.author_association==='OWNER'&&m,'Untrusted reviewer invocation')
  return {id:event.issue.number,head:m[1]}
}
export function validateTarget(pr,main,comparison,head,executionSha){
  requireThat(hex.test(head)&&hex.test(executionSha)&&main?.commit?.sha===executionSha&&
    pr?.state==='open'&&pr?.head?.sha===head&&pr?.head?.repo?.full_name===REPO&&
    pr?.base?.ref==='main'&&pr?.base?.sha===executionSha&&pr?.base?.repo?.full_name===REPO&&
    comparison?.base_commit?.sha===executionSha&&comparison?.merge_base_commit?.sha===executionSha&&
    comparison?.behind_by===0,'Stale head, base or untrusted runtime')
}
export function classifyPath(path){
  if(typeof path!=='string'||path.length>180||!/^[-A-Za-z0-9_./ ]+$/.test(path)||
    path.split('/').some(s=>!s||s==='.'||s==='..'))return 'blocked'
  if(path===MANIFEST)return 'manifest'
  if(path==='src/engine/content/content-adapter.test.ts')return 'review'
  if(NETWORK_RUNTIME_PATHS.includes(path))return 'network-runtime'
  if(/^content\/business\/aqa-a-level\/shared\/[a-z0-9-]+\.ts$/.test(path)||
     /^content\/business\/aqa-a-level\/paper-[123]\/index\.ts$/.test(path)||
     /^content\/business\/aqa-a-level\/[a-z0-9-]+\.test\.tsx?$/.test(path)||
     /^tests\/e2e\/business-[a-z0-9-]+\.spec\.ts$/.test(path))return 'review'
  if(path==='INDEX.md'||/^docs\/technical\/Issue 698 Business [A-Za-z0-9 .-]+\.md$/.test(path))return 'documentation'
  return 'blocked'
}
export function validatePackage(pkg,changed,register,scope){
  requireThat(exactKeys(pkg,['schemaVersion','qualification','sourceSha256','rights','section','requirementIds','files','assets'])&&
    pkg.schemaVersion===1&&pkg.qualification==='aqa-7132'&&pkg.sourceSha256===PDF_SHA&&
    pkg.rights==='REVISION_OWNED_ORIGINAL','Invalid review package or rights declaration')
  requireThat(register?.source?.rights==='REFERENCE_ONLY'&&register.source.founder_uploaded_sha256===PDF_SHA&&
    scope?.schemaVersion===1&&scope?.sourceSha256===PDF_SHA&&scope?.rights==='REFERENCE_ONLY','Approved source record mismatch')
  const section=scope.sections.find(s=>s.id===pkg.section)
  requireThat(section&&register.sections.some(s=>s.section_id===pkg.section),'Unsupported source section')
  requireThat(unique(pkg.requirementIds)&&pkg.requirementIds.length>0&&pkg.requirementIds.length<=30,'Invalid requirement IDs')
  const requirements=pkg.requirementIds.map(id=>{
    const row=register.candidates.find(x=>x.requirement_candidate_id===id&&x.section_id===pkg.section)
    requireThat(row,'Unknown or mismatched requirement ID')
    return {id,skill:row.observable_skill}
  })
  requireThat(Array.isArray(changed)&&changed.length>1&&changed.length<=24&&unique(changed.map(x=>x.filename)),'Changed file inventory incomplete')
  for(const file of changed)requireThat(['added','modified'].includes(file.status)&&hex.test(file.sha)&&
    classifyPath(file.filename)!=='blocked'&&(classifyPath(file.filename)!=='network-runtime'||pkg.section==='3.10.3'),'Unsupported change: '+file.filename)
  requireThat(changed.some(f=>f.filename===MANIFEST),'Manifest must change on candidate head')
  const required=changed.filter(f=>['review','network-runtime'].includes(classifyPath(f.filename))).map(f=>f.filename)
  requireThat(required.length>0&&required.length<=20&&same(pkg.files,required),'Omitted or unexpected changed review file')
  requireThat(Array.isArray(pkg.assets)&&pkg.assets.length>0&&pkg.assets.length<=30&&unique(pkg.assets.map(a=>a?.id)),'Invalid asset inventory')
  for(const a of pkg.assets)requireThat(exactKeys(a,['id','path','requirementIds'])&&idPattern.test(a.id)&&pkg.files.includes(a.path)&&
    unique(a.requirementIds)&&a.requirementIds.length>0&&a.requirementIds.every(x=>pkg.requirementIds.includes(x)),'Invalid asset mapping')
  requireThat(same([...new Set(pkg.assets.flatMap(a=>a.requirementIds))],pkg.requirementIds),'Omitted declared requirement mapping')
  requireThat(pkg.assets.length+required.length<=MAX_TARGETS,'Review target limit exceeded; split into coherent packages')
  return {section,requirements,files:required}
}
// Entire changed source files are reviewed, not only snippets nominated by authors.
// Literal id detection is a supplementary omission check, not an AST or semantic proof.
export function validateContent(pkg,sources,changed){
  requireThat(same(sources.map(s=>s.path),pkg.files),'Missing source bytes')
  let total=0
  for(const s of sources){
    const change=changed.find(f=>f.filename===s.path)
    requireThat(change&&s.blobSha===change.sha&&gitBlobSha(s.content)===s.blobSha,'Candidate blob mismatch')
    total+=Buffer.byteLength(s.content)
    for(const a of pkg.assets.filter(a=>a.path===s.path)){
      requireThat(s.content.includes("'"+a.id+"'")||s.content.includes('"'+a.id+'"'),'Asset ID absent from exact content')
    }
  }
  requireThat(total<=MAX_PACKAGE_BYTES,'Candidate package byte budget exceeded')
}
export function reserve(input){
  const bytes=Buffer.byteLength(JSON.stringify(input))
  // One UTF-8 byte per token is deliberately more conservative than chars/3.
  const usd=(bytes*2+MAX_OUTPUT*12)/1e6+0.05
  requireThat(bytes<=MAX_BYTES&&usd<=MAX_RESERVE_USD,'Review input/cost cap exceeded')
  return usd
}
const statuses=['pass','minor','material','blocking']
export function validateVerdict(v,targets){
  requireThat(exactKeys(v,['schemaVersion','decision','results','limitations'])&&v.schemaVersion===1&&
    Array.isArray(v.results)&&same(v.results.map(r=>r?.id),targets)&&
    Array.isArray(v.limitations)&&v.limitations.every(x=>typeof x==='string')&&
    v.limitations.some(x=>/human|examiner|teacher/i.test(x))&&v.limitations.some(x=>/learner|production/i.test(x)),'Incomplete reviewer output')
  for(const r of v.results){
    requireThat(exactKeys(r,['id','dimensions','findings'])&&Array.isArray(r.dimensions)&&same(r.dimensions.map(d=>d?.dimension),DIMENSIONS)&&Array.isArray(r.findings),'Missing per-target dimensions')
    for(const d of r.dimensions)requireThat(exactKeys(d,['dimension','status','evidence'])&&statuses.includes(d.status)&&
      typeof d.evidence==='string'&&d.evidence.trim(),'Invalid dimension evidence')
    for(const f of r.findings)requireThat(exactKeys(f,['severity','issueType','evidence','recommendedCorrection','affectedArtifact','resolutionStatus'])&&
      statuses.slice(1).includes(f.severity)&&f.resolutionStatus==='open'&&
      [f.issueType,f.evidence,f.recommendedCorrection,f.affectedArtifact].every(x=>typeof x==='string'&&x.trim()),'Invalid finding')
    for(const severity of ['material','blocking'])if(r.dimensions.some(d=>d.status===severity))
      requireThat(r.findings.some(f=>f.severity===severity),'Material dimension missing finding')
  }
  const hold=v.results.some(r=>[...r.dimensions,...r.findings].some(x=>['material','blocking'].includes(x.status??x.severity)))
  requireThat(v.decision===(hold?'fail_hold':'pass'),'Inconsistent decision')
  return v
}

// Static parser is from trusted main's pinned lockfile; no candidate code execution.
// Known lesson, drill, scored question and worked-example object shapes. Full-file
// adversarial review remains mandatory for non-literal or indirect educational changes.
export function literalAssets(path,content){
  if(!/^content\/business\/aqa-a-level\/shared\/.+\.ts$/.test(path)||path.endsWith('/learn.ts'))return new Map()
  const sf=ts.createSourceFile(path,content,ts.ScriptTarget.Latest,true)
  requireThat(sf.parseDiagnostics.length===0,'Unparseable authored source')
  const assets=new Map()
  function visit(n){
    if(ts.isObjectLiteralExpression(n)){
      const props=new Map(n.properties.filter(ts.isPropertyAssignment).map(p=>[
        ts.isIdentifier(p.name)||ts.isStringLiteral(p.name)?p.name.text:'',p.initializer]))
      const id=props.get('id')
      const shape=(props.has('blocks')||props.has('prompt')||props.has('question')||props.has('stem')||
        props.has('answer')||props.has('targetItemIds')||props.has('target_item_ids'))
      if(id&&shape){
        requireThat(ts.isStringLiteralLike(id),'Dynamic educational ID requires separate assurance')
        requireThat(!assets.has(id.text),'Duplicate literal educational asset '+id.text)
        assets.set(id.text,n.getText(sf))
      }
    }
    ts.forEachChild(n,visit)
  }
  visit(sf)
  return assets
}
export function validateAssetDelta(pkg,sources,before){
  for(const s of sources){
    const previous=before.find(b=>b.path===s.path)
    const old=literalAssets(s.path,previous?.content??'')
    const next=literalAssets(s.path,s.content)
    for(const id of old.keys())requireThat(next.has(id),'Removed or renamed educational identity: '+id)
    for(const [id,body] of next)if(old.get(id)!==body){
      requireThat(pkg.assets.some(a=>a.id===id&&a.path===s.path),'Undeclared changed educational asset: '+id)
    }
  }
}
export function validateTreeFiles(tree,changed){
  requireThat(tree?.truncated===false&&Array.isArray(tree.tree),'Incomplete exact-head Git tree')
  for(const f of changed){
    const entry=tree.tree.find(e=>e.path===f.filename)
    requireThat(entry?.type==='blob'&&entry.mode==='100644'&&entry.sha===f.sha,'Non-regular file or tree mismatch: '+f.filename)
  }
}
export function validateTrustedRun(run,expected){
  requireThat(run?.id===expected.runId&&run.id!==expected.currentRunId&&run.path===WORKFLOW_PATH&&
    run.event==='issue_comment'&&run.head_branch==='main'&&run.head_sha===expected.approvedMain&&
    run.repository?.full_name===REPO&&run.head_repository?.full_name===REPO&&run.actor?.login==='lhanson-dev'&&
    run.status==='completed'&&run.conclusion==='success'&&run.run_attempt===1,'Untrusted receipt workflow provenance')
}
export function validateReusableReceipt(old,current,run){
  validateTrustedRun(run,{runId:Number(old?.runId),currentRunId:Number(current.runId),approvedMain:current.approvedMain})
  requireThat(old.schemaVersion===1&&old.completed===true&&old.decision==='pass'&&!old.failure&&
    old.reviewPr===current.reviewPr&&old.approvedMain===current.approvedMain&&old.model===current.model&&
    old.reviewMethod==='fresh isolated Responses request, store=false'&&
    old.inputFingerprint===current.inputFingerprint&&old.dependencyFingerprint===current.dependencyFingerprint&&
    old.ci?.headSha===old.reviewHead&&old.ci?.conclusion==='success'&&
    Number.isFinite(old.observedCostEstimateUsd)&&old.observedCostEstimateUsd>=0&&old.observedCostEstimateUsd<=MAX_RESERVE_USD,
    'Receipt missing, altered, stale or not independently produced')
  requireThat(validateVerdict(old.review,current.targets).decision==='pass','Previous educational result not PASS')
  return old.review
}


// Every target has exactly one verdict. Full production-file context accompanies
// each batch; test files are supplied in full to the batch reviewing that file.
// No candidate-selected slicing, test execution, or exemption from review.
export function planReviewBatches(input){
  const all=input.authorCandidateFiles
  const testFile=p=>/\.(?:test|spec)\.tsx?$/.test(p)
  const production=all.filter(s=>!testFile(s.path))
  const testSources=all.filter(s=>testFile(s.path))
  requireThat(production.length>0&&same(input.targets,[
    ...input.assets.map(a=>'asset:'+a.id),...all.map(s=>'file:'+s.path)
  ]),'Incomplete batch inventory')
  requireThat(input.assets.every(a=>production.some(s=>s.path===a.path)),'Educational assets must be mapped to production source')
  const ordered=[...input.assets.map(a=>'asset:'+a.id),...production.map(s=>'file:'+s.path),...testSources.map(s=>'file:'+s.path)]
  requireThat(ordered.length<=MAX_TARGETS,'Package target limit')
  const batches=[]
  let cursor=0
  while(cursor<ordered.length){
    let batch=null
    for(let n=Math.min(MAX_BATCH_TARGETS,ordered.length-cursor);n>0;n--){
      const targets=ordered.slice(cursor,cursor+n)
      const payload={...input,targets,authorCandidateFiles:[...production,...testSources.filter(s=>targets.includes('file:'+s.path))]}
      if(Buffer.byteLength(JSON.stringify(payload))<=MAX_BYTES){
        batch={input:payload,reservedUsd:reserve(payload)}
        break
      }
    }
    requireThat(batch,'Cannot fit complete source context into bounded review')
    batches.push(batch);cursor+=batch.input.targets.length
    requireThat(batches.length<=MAX_BATCHES,'Too many review batches')
  }
  requireThat(same(batches.flatMap(b=>b.input.targets),input.targets),'Missing or duplicated batch target')
  requireThat(batches.reduce((sum,b)=>sum+b.reservedUsd,0)<=MAX_RESERVE_USD,'Aggregate review cost cap exceeded')
  return batches
}
export function combineBatchVerdicts(reviews,batches,targets){
  requireThat(reviews.length===batches.length,'Incomplete batch verdicts')
  const checked=reviews.map((review,i)=>validateVerdict(review,batches[i].input.targets))
  const combined={schemaVersion:1,decision:checked.some(r=>r.decision==='fail_hold')?'fail_hold':'pass',
    results:checked.flatMap(r=>r.results),limitations:[...new Set(checked.flatMap(r=>r.limitations))]}
  return validateVerdict(combined,targets)
}


// Wire v2 requires every target and dimension as an explicit object property.
// Short positional keys bind to the trusted target and dimension order.
// Normalize only after exact key and content validation into the v1 receipt.
const wireObject=properties=>({type:'object',additionalProperties:false,required:Object.keys(properties),properties})
const wireString={type:'string'}
const wireStatus={type:'string',enum:statuses}
function wireKeys(prefix,count){return Array.from({length:count},(_,i)=>prefix+(i+1))}
export function responseSchema(targets){
  requireThat(unique(targets)&&targets.length>0&&targets.length<=MAX_BATCH_TARGETS,'Invalid wire target inventory')
  const findings={type:'array',items:wireObject({
    severity:{type:'string',enum:statuses.slice(1)},issueType:wireString,evidence:wireString,
    recommendedCorrection:wireString,affectedArtifact:wireString,resolutionStatus:{type:'string',enum:['open']}
  })}
  const dimensions=wireObject(Object.fromEntries(wireKeys('d',DIMENSIONS.length).map((key,i)=>[key,
    {...wireObject({status:wireStatus,evidence:wireString}),description:DIMENSIONS[i]}])))
  const results=wireObject(Object.fromEntries(wireKeys('t',targets.length).map((key,i)=>[key,
    {...wireObject({dimensions,findings}),description:targets[i]}])))
  return wireObject({schemaVersion:{type:'integer',enum:[2]},decision:{type:'string',enum:['pass','fail_hold']},
    limitations:wireObject({humanReview:wireString,learnerAcceptance:wireString}),results})
}
export function normalizeResponse(v,targets){
  responseSchema(targets)
  requireThat(exactKeys(v,['schemaVersion','decision','results','limitations'])&&v.schemaVersion===2,'Invalid wire response envelope')
  const keys=wireKeys('t',targets.length),dims=wireKeys('d',DIMENSIONS.length)
  requireThat(exactKeys(v.results,keys),'Missing or unexpected wire target')
  requireThat(exactKeys(v.limitations,['humanReview','learnerAcceptance'])&&
    Object.values(v.limitations).every(x=>typeof x==='string'&&x.trim()),'Missing wire limitations')
  const results=keys.map((key,i)=>{
    const r=v.results[key]
    requireThat(exactKeys(r,['dimensions','findings'])&&exactKeys(r.dimensions,dims),'Missing wire dimension at '+key)
    return {id:targets[i],dimensions:dims.map((d,j)=>{
      requireThat(exactKeys(r.dimensions[d],['status','evidence']),'Invalid wire dimension at '+key+'/'+d)
      return {dimension:DIMENSIONS[j],...r.dimensions[d]}
    }),findings:r.findings}
  })
  return validateVerdict({schemaVersion:1,decision:v.decision,results,
    limitations:['Human review: '+v.limitations.humanReview,'Learner acceptance: '+v.limitations.learnerAcceptance]},targets)
}
