import { createHash } from 'node:crypto'
import { verifiedCiReceipt, DIMENSIONS, gitBlobSha } from './business-pr777-784-a2a3-review.mjs'

export { verifiedCiReceipt, DIMENSIONS, gitBlobSha }
export const REPO='lhanson-dev/revision'
export const MARKER='revision-run-educational-a2a3:v1'
export const MANIFEST='scripts/assurance/review-package.json'
export const MAX_BYTES=100000
export const MAX_RESERVE_USD=0.85
export const MODEL='gpt-5.6-terra'
export const MAX_OUTPUT=9500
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
    classifyPath(file.filename)!=='blocked','Unsupported change: '+file.filename)
  requireThat(changed.some(f=>f.filename===MANIFEST),'Manifest must change on candidate head')
  const required=changed.filter(f=>classifyPath(f.filename)==='review').map(f=>f.filename)
  requireThat(required.length>0&&required.length<=12&&same(pkg.files,required),'Omitted or unexpected changed review file')
  requireThat(Array.isArray(pkg.assets)&&pkg.assets.length>0&&pkg.assets.length<=30&&unique(pkg.assets.map(a=>a?.id)),'Invalid asset inventory')
  for(const a of pkg.assets)requireThat(exactKeys(a,['id','path','requirementIds'])&&idPattern.test(a.id)&&pkg.files.includes(a.path)&&
    unique(a.requirementIds)&&a.requirementIds.length>0&&a.requirementIds.every(x=>pkg.requirementIds.includes(x)),'Invalid asset mapping')
  requireThat(same([...new Set(pkg.assets.flatMap(a=>a.requirementIds))],pkg.requirementIds),'Omitted declared requirement mapping')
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
    const literalIds=[...s.content.matchAll(/\bid\s*:\s*['"](rev7132-[A-Za-z0-9.:-]+)['"]/g)].map(m=>m[1])
    for(const id of literalIds)requireThat(pkg.assets.some(a=>a.path===s.path&&a.id===id),'Undeclared literal practice ID: '+id)
  }
  requireThat(total<=MAX_BYTES,'Candidate byte budget exceeded')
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
