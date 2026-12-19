import { expect, test } from '@playwright/test'
import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { establishStudentExperience, completeStudentFirstUse } from '../../src/services/onboarding/student-first-use-service'
import { addLearnerCourse } from '../../src/services/courses/learner-course-service'

const enabled = process.env.REVISION_FI007_BROWSER_INTEGRATION === '1'
const realImprovement = process.env.REVISION_FI007_BROWSER_OPENAI_IMPROVEMENT === '1'
const realProvider = process.env.REVISION_FI007_BROWSER_OPENAI === '1'
const url = process.env.SUPABASE_URL ?? ''
const anon = process.env.SUPABASE_ANON_KEY ?? ''
const service = process.env.SUPABASE_SERVICE_ROLE_KEY ?? ''
const courseId = 'aqa:aqa-a-level:7132'
const questionId = 'BUS-LF05-02-16'
const appPath = '/revision/app/'
const psql = (sql: string) => execFileSync('psql',['-X','-v','ON_ERROR_STOP=1','-qAt','-c',sql],{
  env:{...process.env,PGHOST:'127.0.0.1',PGPORT:'54322',PGDATABASE:'postgres',PGUSER:'postgres',PGPASSWORD:'postgres',PGSSLMODE:'disable'},
  encoding:'utf8',
}).trim()

test('FI-007 isolated real learner route marks saved answer, recovers result and preserves outsider self-review', async ({page}) => {
  test.skip(!enabled, 'Isolated synthetic FI-007 browser integration only')
  test.setTimeout(realProvider ? 360000 : 90000)
  if (realProvider && test.info().retry !== 0) throw Error('Paid provider test must never retry')
  if(url!=='http://127.0.0.1:54321'||!anon||!service)throw Error('Only local disposable database allowed')
  const auth={persistSession:false,autoRefreshToken:false}
  const admin=createClient(url,service,{auth})
  const ids:string[]=[]
  async function user(label:string){
    const email=`fi007-ui-${label}-${crypto.randomUUID()}@revision.invalid`
    const password=`Revision-${crypto.randomUUID()}-A1!`
    const created=await admin.auth.admin.createUser({email,password,email_confirm:true})
    if(created.error||!created.data.user)throw Error('Could not create synthetic fixture user')
    const id=created.data.user.id
    ids.push(id)
    if(!/^[a-f0-9-]{36}$/.test(id))throw Error('Unexpected synthetic user identity')
    const client=createClient(url,anon,{auth})
    expect((await client.auth.signInWithPassword({email,password})).error).toBeNull()
    await establishStudentExperience(client,id)
    await completeStudentFirstUse(client,id)
    await addLearnerCourse(client,id,courseId)
    return {id,client,email,password}
  }
  async function openWriting(){
    await page.goto(`${appPath}#/courses`)
    const card=page.locator('.course-card').filter({hasText:'AQA A-level Business'}).first()
    await expect(card).toBeVisible()
    await card.getByRole('button',{name:'Open course'}).click()
    await page.getByRole('navigation',{name:/AQA A-level Business navigation/}).getByRole('button',{name:'Exam Prep'}).click()
    const area=page.locator('.lf05-writing')
    await expect(area.getByRole('heading',{name:'Practise an extended answer'})).toBeVisible()
    await area.getByRole('combobox',{name:'Question'}).selectOption(questionId)
    return area
  }
  async function signIn(u:{email:string;password:string}){
    await page.goto(appPath)
    await page.getByLabel('Email').fill(u.email)
    await page.getByLabel('Password').fill(u.password)
    await page.getByRole('button',{name:'Sign in'}).click()
  }
  async function invoke(client:SupabaseClient,body:unknown){
    return client.functions.invoke('fi007-written-marking',{body:body as Record<string,unknown>})
  }
  try{
    const owner=await user('owner'),outsider=await user('outsider')
    psql("insert into fi007_private.synthetic_members(user_id,expires_at) values ('"+owner.id+"',now()+interval '1 hour')")
    const packet=JSON.parse(readFileSync('research/fi007-marking/2026-11-25-business-review-packet.json','utf8'))
    const essay=packet.cases.find((c:{reviewId:string})=>c.reviewId==='R02').response as string
    await signIn(owner)
    const area=await openWriting()
    await area.getByRole('button',{name:'Start private written answer'}).click()
    await area.getByRole('textbox',{name:'Your independent answer'}).fill(essay)
    await expect(area.getByText('Last change confirmed saved')).toBeVisible()
    await expect(area.getByRole('button',{name:'Mark my answer'})).toHaveCount(0)
    await area.getByRole('button',{name:'Submit first answer and unlock guidance'}).click()
    await expect(area.getByText('First answer submitted and locked.',{exact:false})).toBeVisible()
    const row=await owner.client.from('lf05_written_attempts').select('*').eq('question_id',questionId).single()
    expect(row.error).toBeNull()
    const a=row.data
    expect(a.first_answer_text).toBe(essay)
    const body={action:'status',attemptId:a.attempt_id,questionId,revision:a.revision,contentFingerprint:a.content_fingerprint}
    // Separate actual Edge Function readiness from browser presentation failure.
    expect(psql("select has_table_privilege('service_role','public.lf05_written_questions','SELECT')")).toBe('t')
    const readiness=await invoke(owner.client,body)
    expect(readiness.error,'Authenticated marking endpoint transport must succeed').toBeNull()
    expect(readiness.data,'Authorised exact submitted fixture must be eligible').toEqual({status:'ready'})
    const button=area.getByRole('button',{name:'Mark my answer'})
    await expect(button).toBeVisible({timeout:20000})
    expect(psql("select count(*) from fi007_private.first_answer_jobs where user_id='"+owner.id+"'")).toBe('0')
    expect((await invoke(outsider.client,{...body,action:'mark'})).data).toEqual({status:'unavailable'})
    expect((await invoke(owner.client,{...body,action:'mark',answer:'forged'})).data).toEqual({status:'unavailable'})
    await button.click()
    await expect(area.getByText(realProvider ? /^\d+ \/ 16 marks$/ : '14 / 16 marks')).toBeVisible({timeout:realProvider ? 120000 : 20000})
    await expect(area.getByRole('heading',{name:'How to improve'})).toBeVisible()
    await expect(area.getByText(/Synthetic engineering test only/)).toBeVisible()
    const saved=await invoke(owner.client,body)
    expect(saved.error).toBeNull()
    expect(saved.data).toMatchObject({status:'marked',maxMark:16,synthetic:true})
    expect(Number.isInteger(saved.data.mark)).toBe(true)
    expect(saved.data.mark).toBeGreaterThanOrEqual(0)
    expect(saved.data.mark).toBeLessThanOrEqual(16)
    if (!realProvider) expect(saved.data.mark).toBe(14)
    const markLabel = saved.data.mark + ' / 16 marks'
    // Prove durable result provider identity and two separate response IDs.
    const providerProof = psql("select (result->>'modelVersion' ~ '^gpt-5[.]6-terra(-[0-9]{4}-[0-9]{2}-[0-9]{2})?$' and jsonb_array_length(result->'requestIds')=2 and result->'requestIds'->>0 <> result->'requestIds'->>1 and result->'requestIds'->>0 like 'resp_%' and result->'requestIds'->>1 like 'resp_%') from fi007_private.first_answer_jobs where user_id='"+owner.id+"'")
    expect(providerProof).toBe(realProvider ? 't' : 'f')
    if (realProvider) {
      const replay = await invoke(owner.client,{...body,action:'mark'})
      expect(replay.error).toBeNull()
      expect(replay.data).toEqual(saved.data)
    }
    expect(saved.data).not.toHaveProperty('requestIds')
    expect(psql("select count(*) from fi007_private.first_answer_jobs where user_id='"+owner.id+"'")).toBe('1')
    await page.reload()
    await expect(area.getByRole('heading',{name:'Practise an extended answer'})).toBeVisible()
    await area.getByRole('combobox',{name:'Question'}).selectOption(questionId)
    await expect(area.getByText(markLabel)).toBeVisible({timeout:20000})
    expect(psql("select count(*) from fi007_private.first_answer_jobs where user_id='"+owner.id+"'")).toBe('1')
    if (!realProvider || realImprovement) {
      const suffix = ' A trial should compare the two sites using the same demand period, so a fall in late orders is less likely to reflect seasonal demand rather than changed leadership.'
      const improved = essay + suffix
      const first = await invoke(owner.client,body)
      const bad = await invoke(owner.client,{...body,action:'improvement_mark',answer:'arbitrary'})
      expect(bad.data).toEqual({status:'unavailable'})
      expect((await invoke(outsider.client,{...body,action:'improvement_mark',answer:improved})).data).toEqual({status:'unavailable'})
      await area.getByRole('button',{name:'Improve my answer'}).click()
      await area.getByRole('textbox',{name:'Your improved answer'}).fill(improved)
      await area.getByRole('button',{name:'Mark my improved answer'}).click()
      await expect(area.getByText(realProvider ? /^Improved answer: \d+ \/ 16 marks$/ : 'Improved answer: 15 / 16 marks')).toBeVisible({timeout:realProvider ? 120000 : 20000})
      expect((await invoke(owner.client,body)).data).toEqual(first.data)
      const improvementSaved=(await invoke(owner.client,{...body,action:'improvement_mark',answer:improved})).data
      expect(improvementSaved).toMatchObject({status:'saved',answer:improved,assisted:true,result:{status:'marked',maxMark:16}})
      expect(Number.isInteger(improvementSaved.result.mark)).toBe(true)
      expect(improvementSaved.result.mark).toBeGreaterThanOrEqual(0)
      expect(improvementSaved.result.mark).toBeLessThanOrEqual(16)
      if(!realProvider)expect(improvementSaved.result.mark).toBe(15)
      if(realProvider)expect(psql("select (i.result->>'modelVersion' ~ '^gpt-5[.]6-terra(-[0-9]{4}-[0-9]{2}-[0-9]{2})?
      expect(psql("select count(*) from fi007_private.improvement_jobs")).toBe('1')
      const original=await owner.client.from('lf05_written_attempts').select('first_answer_text,revision').eq('question_id',questionId).single()
      expect(original.data).toEqual({first_answer_text:essay,revision:a.revision})
      await page.reload()
      await expect(area.getByRole('heading',{name:'Practise an extended answer'})).toBeVisible()
      await area.getByRole('combobox',{name:'Question'}).selectOption(questionId)
      await expect(area.getByText('Improved answer: '+improvementSaved.result.mark+' / 16 marks')).toBeVisible({timeout:20000})
      await expect(area.getByRole('textbox',{name:'Saved assisted answer'})).toHaveValue(improved)
    }
    await area.getByRole('button',{name:'Finish review and delete saved answer text'}).click()
    await expect(area.getByText(/Your raw answer has been deleted/)).toBeVisible()
    expect(psql("select count(*) from fi007_private.improvement_jobs")).toBe('0')
    await expect(area.getByText(markLabel)).toHaveCount(0)
    expect(psql("select count(*) from fi007_private.first_answer_jobs where user_id='"+owner.id+"'")).toBe('0')
    expect((await invoke(owner.client,body)).data).toEqual({status:'unavailable'})
    // An ordinary learner can still submit and read existing guidance, but cannot invoke the synthetic marker.
    await page.context().clearCookies()
    await page.evaluate(()=>{localStorage.clear();sessionStorage.clear()})
    await signIn(outsider)
    const ordinary=await openWriting()
    await ordinary.getByRole('button',{name:'Start private written answer'}).click()
    await ordinary.getByRole('textbox',{name:'Your independent answer'}).fill(essay)
    await expect(ordinary.getByText('Last change confirmed saved')).toBeVisible()
    await ordinary.getByRole('button',{name:'Submit first answer and unlock guidance'}).click()
    await expect(ordinary.getByText(/Differentiate autocratic and democratic leadership/)).toBeVisible()
    await expect(ordinary.getByRole('button',{name:'Mark my answer'})).toHaveCount(0)
  }finally{
    for(const id of ids)await admin.auth.admin.deleteUser(id)
  }
})
 and jsonb_array_length(i.result->'requestIds')=2 and i.result->'requestIds'->>0 <> i.result->'requestIds'->>1 and not ((p.result->'requestIds') ? (i.result->'requestIds'->>0)) and not ((p.result->'requestIds') ? (i.result->'requestIds'->>1))) from fi007_private.improvement_jobs i join fi007_private.first_answer_jobs p on p.lease=i.parent_lease")).toBe('t')
      expect(psql("select count(*) from fi007_private.improvement_jobs")).toBe('1')
      const original=await owner.client.from('lf05_written_attempts').select('first_answer_text,revision').eq('question_id',questionId).single()
      expect(original.data).toEqual({first_answer_text:essay,revision:a.revision})
      await page.reload()
      await expect(area.getByRole('heading',{name:'Practise an extended answer'})).toBeVisible()
      await area.getByRole('combobox',{name:'Question'}).selectOption(questionId)
      await expect(area.getByText('Improved answer: 15 / 16 marks')).toBeVisible({timeout:20000})
      await expect(area.getByRole('textbox',{name:'Saved assisted answer'})).toHaveValue(improved)
    }
    await area.getByRole('button',{name:'Finish review and delete saved answer text'}).click()
    await expect(area.getByText(/Your raw answer has been deleted/)).toBeVisible()
    expect(psql("select count(*) from fi007_private.improvement_jobs")).toBe('0')
    await expect(area.getByText(markLabel)).toHaveCount(0)
    expect(psql("select count(*) from fi007_private.first_answer_jobs where user_id='"+owner.id+"'")).toBe('0')
    expect((await invoke(owner.client,body)).data).toEqual({status:'unavailable'})
    // An ordinary learner can still submit and read existing guidance, but cannot invoke the synthetic marker.
    await page.context().clearCookies()
    await page.evaluate(()=>{localStorage.clear();sessionStorage.clear()})
    await signIn(outsider)
    const ordinary=await openWriting()
    await ordinary.getByRole('button',{name:'Start private written answer'}).click()
    await ordinary.getByRole('textbox',{name:'Your independent answer'}).fill(essay)
    await expect(ordinary.getByText('Last change confirmed saved')).toBeVisible()
    await ordinary.getByRole('button',{name:'Submit first answer and unlock guidance'}).click()
    await expect(ordinary.getByText(/Differentiate autocratic and democratic leadership/)).toBeVisible()
    await expect(ordinary.getByRole('button',{name:'Mark my answer'})).toHaveCount(0)
  }finally{
    for(const id of ids)await admin.auth.admin.deleteUser(id)
  }
})
