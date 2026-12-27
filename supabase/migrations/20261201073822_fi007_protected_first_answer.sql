-- FI-007 protected first-answer job ledger, synthetic engineering only.
-- Apply through the isolated CI migration rehearsal; no real cohort seeded.
begin;
create schema fi007_private;
revoke all on schema fi007_private from public, anon, authenticated;
grant usage on schema fi007_private to service_role;

create table fi007_private.synthetic_members (
  user_id uuid primary key references auth.users(id) on delete cascade,
  expires_at timestamptz not null
);
alter table fi007_private.synthetic_members enable row level security;
revoke all on fi007_private.synthetic_members from public, anon, authenticated, service_role;
-- Only privileged SQL provisions membership. Service role can lock the row, not add members.
grant select, update(expires_at) on fi007_private.synthetic_members to service_role;

create table fi007_private.first_answer_jobs (
  user_id uuid not null,
  course_id text not null check (course_id='aqa:aqa-a-level:7132'),
  question_id text not null check (question_id in ('BUS-LF05-02-16','BUS-LF05-03-25')),
  attempt_id uuid not null,
  revision bigint not null check (revision between 2 and 2147483647),
  content_fingerprint text not null check (content_fingerprint ~ '^[a-f0-9]{64}$'),
  pack_version text not null check (pack_version='fi007-business-candidate-v1'),
  method text not null check (method='fi007-holistic-pilot-v1'),
  lease uuid not null unique default gen_random_uuid(),
  lease_until timestamptz not null default (clock_timestamp()+interval '5 minutes'),
  expires_at timestamptz not null,
  result jsonb,
  primary key (user_id,course_id,question_id,attempt_id,revision,content_fingerprint,pack_version,method),
  foreign key (user_id,course_id,question_id,attempt_id)
    references public.lf05_written_attempts(user_id,course_id,question_id,attempt_id) on delete cascade,
  check (result is null or (jsonb_typeof(result)='object' and octet_length(result::text)<=24000
    and result->>'status' in ('marked','review_required')))
);
alter table fi007_private.first_answer_jobs enable row level security;
revoke all on fi007_private.first_answer_jobs from public, anon, authenticated, service_role;
grant select,insert,update on fi007_private.first_answer_jobs to service_role;
-- These narrow grants enable source row locks in the service-only invoker RPC.
-- No grant to learner roles, and no mutation of prompt, raw text, identity or marks.
grant select, update(revision) on public.lf05_written_attempts to service_role;
grant select, update(updated_at) on public.lf05_written_questions to service_role;

create function public.fi007_synthetic_member(p_user_id uuid)
returns boolean language sql security invoker stable set search_path=''
as $$
 select exists(select 1 from fi007_private.synthetic_members m
   where m.user_id=p_user_id and m.expires_at>now());
$$;
revoke all on function public.fi007_synthetic_member(uuid) from public, anon, authenticated;
grant execute on function public.fi007_synthetic_member(uuid) to service_role;

-- The trusted server authenticates the caller, verifies synthetic identity, and supplies
-- the binding. Learner clients cannot execute any of these operations. Lock sources in
-- the same order for claim and completion, so deletion/scrub/revocation cannot race a commit.
create function fi007_private.lock_binding(p_binding jsonb)
returns boolean language plpgsql security invoker set search_path=''
as $$
declare
  uid uuid := (p_binding->>'userId')::uuid;
  aid uuid := (p_binding->>'attemptId')::uuid;
  cid text := p_binding->>'courseId';
  qid text := p_binding->>'questionId';
  rev bigint := (p_binding->>'revision')::bigint;
  fp text := p_binding->>'contentFingerprint';
  exp timestamptz := (p_binding->>'expiresAt')::timestamptz;
begin
  if cid is distinct from 'aqa:aqa-a-level:7132'
    or qid is null or qid not in ('BUS-LF05-02-16','BUS-LF05-03-25')
    or p_binding->>'packVersion' is distinct from 'fi007-business-candidate-v1'
    or p_binding->>'method' is distinct from 'fi007-holistic-pilot-v1'
    or fp is null or fp !~ '^[a-f0-9]{64}$' then return false; end if;
  perform 1 from fi007_private.synthetic_members m where m.user_id=uid and m.expires_at>clock_timestamp() for share;
  if not found then return false; end if;
  perform 1 from public.lf05_written_attempts a
    where a.user_id=uid and a.course_id=cid and a.question_id=qid and a.attempt_id=aid
      and a.revision=rev and a.content_fingerprint=fp and a.phase='submitted'
      and a.expires_at=exp and a.expires_at>clock_timestamp()
      and a.submitted_at is not null and a.draft_text='' and length(btrim(a.first_answer_text))>=100
    for share;
  if not found then return false; end if;
  perform 1 from public.lf05_written_questions q
    where q.id=qid and q.course_id=cid and q.content_fingerprint=fp
      and q.status='published' and q.original_training_only for share;
  return found;
exception when invalid_text_representation or datetime_field_overflow or invalid_datetime_format or numeric_value_out_of_range then
  return false;
end;
$$;
revoke all on function fi007_private.lock_binding(jsonb) from public, anon, authenticated;
grant execute on function fi007_private.lock_binding(jsonb) to service_role;

-- Read-only recovery. No job claim or provider call on page reload.
create function public.fi007_read_first_answer(p_binding jsonb)
returns jsonb language plpgsql security invoker set search_path=''
as $fi007_read$
declare j fi007_private.first_answer_jobs%rowtype;
begin
 if not fi007_private.lock_binding(p_binding) then return jsonb_build_object('status','unavailable'); end if;
 select * into j from fi007_private.first_answer_jobs x
   where x.user_id=(p_binding->>'userId')::uuid and x.course_id=p_binding->>'courseId'
     and x.question_id=p_binding->>'questionId' and x.attempt_id=(p_binding->>'attemptId')::uuid
     and x.revision=(p_binding->>'revision')::bigint and x.content_fingerprint=p_binding->>'contentFingerprint'
     and x.pack_version=p_binding->>'packVersion' and x.method=p_binding->>'method';
 if not found then return jsonb_build_object('status','ready'); end if;
 if j.result is not null then return j.result; end if;
 if j.lease_until<=clock_timestamp() then return jsonb_build_object('status','review_required'); end if;
 return jsonb_build_object('status','processing');
end;
$fi007_read$;
revoke all on function public.fi007_read_first_answer(jsonb) from public, anon, authenticated;
grant execute on function public.fi007_read_first_answer(jsonb) to service_role;

create function public.fi007_claim_first_answer(p_binding jsonb)
returns jsonb language plpgsql security invoker set search_path=''
as $$
declare
  j fi007_private.first_answer_jobs%rowtype;
begin
  if not fi007_private.lock_binding(p_binding) then return jsonb_build_object('status','denied'); end if;
  insert into fi007_private.first_answer_jobs
    (user_id,course_id,question_id,attempt_id,revision,content_fingerprint,pack_version,method,expires_at)
  values ((p_binding->>'userId')::uuid,p_binding->>'courseId',p_binding->>'questionId',
    (p_binding->>'attemptId')::uuid,(p_binding->>'revision')::bigint,p_binding->>'contentFingerprint',
    p_binding->>'packVersion',p_binding->>'method',(p_binding->>'expiresAt')::timestamptz)
  on conflict do nothing returning * into j;
  if found then return jsonb_build_object('status','acquired','lease',j.lease); end if;
  select * into j from fi007_private.first_answer_jobs x
    where x.user_id=(p_binding->>'userId')::uuid and x.course_id=p_binding->>'courseId'
      and x.question_id=p_binding->>'questionId' and x.attempt_id=(p_binding->>'attemptId')::uuid
      and x.revision=(p_binding->>'revision')::bigint and x.content_fingerprint=p_binding->>'contentFingerprint'
      and x.pack_version=p_binding->>'packVersion' and x.method=p_binding->>'method' for update;
  if not found then return jsonb_build_object('status','denied'); end if;
  if j.result is not null then return jsonb_build_object('status','terminal','result',j.result); end if;
  if j.lease_until>clock_timestamp() then return jsonb_build_object('status','pending'); end if;
  -- An uncertain provider request is never automatically repeated after lease expiry.
  j.result:=jsonb_build_object('status','review_required','reason','assessment_unavailable','mark',null);
  update fi007_private.first_answer_jobs x set result=j.result where x.lease=j.lease and x.result is null;
  return jsonb_build_object('status','terminal','result',j.result);
end;
$$;
revoke all on function public.fi007_claim_first_answer(jsonb) from public, anon, authenticated;
grant execute on function public.fi007_claim_first_answer(jsonb) to service_role;

create function public.fi007_complete_first_answer(p_binding jsonb,p_lease uuid,p_result jsonb)
returns boolean language plpgsql security invoker set search_path=''
as $$
declare
  maximum integer;
  awarded integer;
begin
  if not fi007_private.lock_binding(p_binding) then return false; end if;
  maximum:=case p_binding->>'questionId' when 'BUS-LF05-02-16' then 16 else 25 end;
  if p_result is null or jsonb_typeof(p_result)<>'object' or octet_length(p_result::text)>24000 then return false; end if;
  if p_result->>'status'='marked' then
    if p_result->>'method' is distinct from 'fi007-holistic-pilot-v1'
      or p_result->>'packVersion' is distinct from 'fi007-business-candidate-v1'
      or p_result->>'calibration' is distinct from 'private_uncalibrated'
      or jsonb_typeof(p_result->'mark') is distinct from 'number'
      or jsonb_typeof(p_result->'maxMark') is distinct from 'number'
      or p_result->>'mark' !~ '^[0-9]+$' or p_result->>'maxMark' !~ '^[0-9]+$' then return false; end if;
    awarded:=(p_result->>'mark')::integer;
    if awarded<0 or awarded>maximum or (p_result->>'maxMark')::integer<>maximum
      or jsonb_typeof(p_result->'rationale') is distinct from 'string'
      or jsonb_typeof(p_result->'improvement') is distinct from 'string' then return false; end if;
  elsif p_result->>'status'='review_required' then
    if p_result->'mark' is distinct from 'null'::jsonb
      or coalesce(p_result->>'reason','') not in ('assessment_unavailable','integrity_check','marking_disagreement','incomplete_assessment') then return false; end if;
  else return false;
  end if;
  -- Only the approved structural result fields; raw answers, quotes and arbitrary additional keys forbidden.
  if exists(select 1 from jsonb_object_keys(p_result) k
    where k not in ('status','mark','maxMark','level','corroboration','rationale','improvement',
      'disputedCriteria','modelVersion','requestIds','method','calibration','packVersion','reason')) then return false; end if;
  update fi007_private.first_answer_jobs x set result=p_result
    where x.user_id=(p_binding->>'userId')::uuid and x.course_id=p_binding->>'courseId'
      and x.question_id=p_binding->>'questionId' and x.attempt_id=(p_binding->>'attemptId')::uuid
      and x.revision=(p_binding->>'revision')::bigint and x.content_fingerprint=p_binding->>'contentFingerprint'
      and x.pack_version=p_binding->>'packVersion' and x.method=p_binding->>'method'
      and x.lease=p_lease and x.lease_until>clock_timestamp() and x.result is null;
  return found;
exception when invalid_text_representation or numeric_value_out_of_range then return false;
end;
$$;
revoke all on function public.fi007_complete_first_answer(jsonb,uuid,jsonb) from public, anon, authenticated;
grant execute on function public.fi007_complete_first_answer(jsonb,uuid,jsonb) to service_role;

-- Completion of the source attempt explicitly scrubs feedback which may quote the answer.
-- The trigger is private, not callable over the Data API; it can only remove matching jobs.
create function fi007_private.scrub_completed_jobs()
returns trigger language plpgsql security definer set search_path=''
as $$
begin
  if new.phase='completed' and old.phase='submitted' then
    if auth.uid() is not null and auth.uid()<>old.user_id then raise exception 'Wrong attempt owner'; end if;
    delete from fi007_private.first_answer_jobs j where j.user_id=old.user_id and j.course_id=old.course_id
      and j.question_id=old.question_id and j.attempt_id=old.attempt_id;
  end if;
  return new;
end;
$$;
revoke all on function fi007_private.scrub_completed_jobs() from public, anon, authenticated, service_role;
create trigger fi007_scrub_completed_jobs after update of phase on public.lf05_written_attempts
  for each row execute function fi007_private.scrub_completed_jobs();
commit;
