-- Extend isolated improvement RPC to the explicitly selected provider; retain exact parent binding.
begin;
create or replace function public.fi007_improvement(p_binding jsonb,p_action text,p_answer text default null,p_lease uuid default null,p_result jsonb default null)
returns jsonb language plpgsql security invoker set search_path=''
as $fi007_improvement$
declare
 parent fi007_private.first_answer_jobs%rowtype;
 j fi007_private.improvement_jobs%rowtype;
 first_text text;
 provider text := coalesce(p_binding->>'provider','fixture');
 suffix constant text := ' A trial should compare the two sites using the same demand period, so a fall in late orders is less likely to reflect seasonal demand rather than changed leadership.';
begin
 if provider not in ('fixture','openai') or p_action is null or p_action not in ('read','claim','complete') or p_binding->>'questionId' is distinct from 'BUS-LF05-02-16'
   or not fi007_private.lock_binding(p_binding) then return jsonb_build_object('status','unavailable'); end if;
 select * into parent from fi007_private.first_answer_jobs x
 where x.user_id=(p_binding->>'userId')::uuid and x.course_id=p_binding->>'courseId'
   and x.question_id=p_binding->>'questionId' and x.attempt_id=(p_binding->>'attemptId')::uuid
   and x.revision=(p_binding->>'revision')::bigint and x.content_fingerprint=p_binding->>'contentFingerprint'
   and x.pack_version=p_binding->>'packVersion' and x.method=p_binding->>'method'
   and x.result->>'status'='marked' and ((provider='fixture' and x.result->>'modelVersion'='synthetic-engineering-fixture-v1') or (provider='openai' and x.result->>'modelVersion' ~ '^gpt-5[.]6-terra(-[0-9]{4}-[0-9]{2}-[0-9]{2})? for update;
 if not found then return jsonb_build_object('status','unavailable'); end if;
 select a.first_answer_text into first_text from public.lf05_written_attempts a
 where a.user_id=parent.user_id and a.course_id=parent.course_id and a.question_id=parent.question_id and a.attempt_id=parent.attempt_id;
 if p_action='claim' then
   if p_answer is distinct from first_text||suffix then return jsonb_build_object('status','unavailable'); end if;
   insert into fi007_private.improvement_jobs(parent_lease,answer_text) values(parent.lease,p_answer)
   on conflict do nothing returning * into j;
   if found then return jsonb_build_object('status','acquired','lease',j.lease); end if;
 end if;
 select * into j from fi007_private.improvement_jobs x where x.parent_lease=parent.lease;
 if not found then
   if p_action='read' then return jsonb_build_object('status','ready'); end if;
   return jsonb_build_object('status','unavailable');
 end if;
 if p_action='complete' then
   if j.lease is distinct from p_lease or j.lease_until<=clock_timestamp() or j.result is not null
     or p_result is null or jsonb_typeof(p_result)<>'object' or octet_length(p_result::text)>24000 then
     return jsonb_build_object('status','unavailable');
   end if;
   if p_result->>'status'='marked' then
     if p_result->>'method' is distinct from 'fi007-holistic-pilot-v1'
       or p_result->>'packVersion' is distinct from 'fi007-business-candidate-v1'
       or p_result->>'calibration' is distinct from 'private_uncalibrated'
       or p_result->>'modelVersion' is distinct from parent.result->>'modelVersion'
       or (provider='openai' and (jsonb_typeof(p_result->'requestIds') is distinct from 'array' or jsonb_array_length(p_result->'requestIds')<>2 or coalesce(p_result->'requestIds'->>0,'') !~ '^resp_[a-zA-Z0-9_-]{1,190}
       or jsonb_typeof(p_result->'mark') is distinct from 'number'
       or coalesce(p_result->>'mark','') !~ '^[0-9]+$'
       or (p_result->>'mark')::integer not between 0 and 16
       or p_result->'maxMark' is distinct from '16'::jsonb
       or jsonb_typeof(p_result->'rationale') is distinct from 'string'
       or jsonb_typeof(p_result->'improvement') is distinct from 'string' then return jsonb_build_object('status','unavailable'); end if;
   elsif p_result->>'status'='review_required' then
     if p_result->'mark' is distinct from 'null'::jsonb or coalesce(p_result->>'reason','') not in ('assessment_unavailable','integrity_check','marking_disagreement','incomplete_assessment') then return jsonb_build_object('status','unavailable'); end if;
   else return jsonb_build_object('status','unavailable'); end if;
   if exists(select 1 from jsonb_object_keys(p_result) k where k not in ('status','mark','maxMark','level','corroboration','rationale','improvement','disputedCriteria','modelVersion','requestIds','method','calibration','packVersion','reason')) then return jsonb_build_object('status','unavailable'); end if;
   update fi007_private.improvement_jobs x set result=p_result where x.parent_lease=parent.lease and x.result is null;
   j.result:=p_result;
 end if;
 if j.result is not null then return jsonb_build_object('status','saved','answer',j.answer_text,'result',j.result); end if;
 if j.lease_until<=clock_timestamp() then return jsonb_build_object('status','saved','answer',j.answer_text,'result',jsonb_build_object('status','review_required')); end if;
 return jsonb_build_object('status','processing','answer',j.answer_text);
exception when invalid_text_representation or numeric_value_out_of_range then
 return jsonb_build_object('status','unavailable');
end;
$fi007_improvement$;
revoke all on function public.fi007_improvement(jsonb,text,text,uuid,jsonb) from public,anon,authenticated;
grant execute on function public.fi007_improvement(jsonb,text,text,uuid,jsonb) to service_role;
commit;
)) for update;
 if not found then return jsonb_build_object('status','unavailable'); end if;
 select a.first_answer_text into first_text from public.lf05_written_attempts a
 where a.user_id=parent.user_id and a.course_id=parent.course_id and a.question_id=parent.question_id and a.attempt_id=parent.attempt_id;
 if p_action='claim' then
   if p_answer is distinct from first_text||suffix then return jsonb_build_object('status','unavailable'); end if;
   insert into fi007_private.improvement_jobs(parent_lease,answer_text) values(parent.lease,p_answer)
   on conflict do nothing returning * into j;
   if found then return jsonb_build_object('status','acquired','lease',j.lease); end if;
 end if;
 select * into j from fi007_private.improvement_jobs x where x.parent_lease=parent.lease;
 if not found then
   if p_action='read' then return jsonb_build_object('status','ready'); end if;
   return jsonb_build_object('status','unavailable');
 end if;
 if p_action='complete' then
   if j.lease is distinct from p_lease or j.lease_until<=clock_timestamp() or j.result is not null
     or p_result is null or jsonb_typeof(p_result)<>'object' or octet_length(p_result::text)>24000 then
     return jsonb_build_object('status','unavailable');
   end if;
   if p_result->>'status'='marked' then
     if p_result->>'method' is distinct from 'fi007-holistic-pilot-v1'
       or p_result->>'packVersion' is distinct from 'fi007-business-candidate-v1'
       or p_result->>'calibration' is distinct from 'private_uncalibrated'
       or p_result->>'modelVersion' is distinct from 'synthetic-engineering-fixture-v1'
       or jsonb_typeof(p_result->'mark') is distinct from 'number'
       or coalesce(p_result->>'mark','') !~ '^[0-9]+$'
       or (p_result->>'mark')::integer not between 0 and 16
       or p_result->'maxMark' is distinct from '16'::jsonb
       or jsonb_typeof(p_result->'rationale') is distinct from 'string'
       or jsonb_typeof(p_result->'improvement') is distinct from 'string' then return jsonb_build_object('status','unavailable'); end if;
   elsif p_result->>'status'='review_required' then
     if p_result->'mark' is distinct from 'null'::jsonb or coalesce(p_result->>'reason','') not in ('assessment_unavailable','integrity_check','marking_disagreement','incomplete_assessment') then return jsonb_build_object('status','unavailable'); end if;
   else return jsonb_build_object('status','unavailable'); end if;
   if exists(select 1 from jsonb_object_keys(p_result) k where k not in ('status','mark','maxMark','level','corroboration','rationale','improvement','disputedCriteria','modelVersion','requestIds','method','calibration','packVersion','reason')) then return jsonb_build_object('status','unavailable'); end if;
   update fi007_private.improvement_jobs x set result=p_result where x.parent_lease=parent.lease and x.result is null;
   j.result:=p_result;
 end if;
 if j.result is not null then return jsonb_build_object('status','saved','answer',j.answer_text,'result',j.result); end if;
 if j.lease_until<=clock_timestamp() then return jsonb_build_object('status','saved','answer',j.answer_text,'result',jsonb_build_object('status','review_required')); end if;
 return jsonb_build_object('status','processing','answer',j.answer_text);
exception when invalid_text_representation or numeric_value_out_of_range then
 return jsonb_build_object('status','unavailable');
end;
$fi007_improvement$;
revoke all on function public.fi007_improvement(jsonb,text,text,uuid,jsonb) from public,anon,authenticated;
grant execute on function public.fi007_improvement(jsonb,text,text,uuid,jsonb) to service_role;
commit;
 or coalesce(p_result->'requestIds'->>1,'') !~ '^resp_[a-zA-Z0-9_-]{1,190}
       or jsonb_typeof(p_result->'mark') is distinct from 'number'
       or coalesce(p_result->>'mark','') !~ '^[0-9]+$'
       or (p_result->>'mark')::integer not between 0 and 16
       or p_result->'maxMark' is distinct from '16'::jsonb
       or jsonb_typeof(p_result->'rationale') is distinct from 'string'
       or jsonb_typeof(p_result->'improvement') is distinct from 'string' then return jsonb_build_object('status','unavailable'); end if;
   elsif p_result->>'status'='review_required' then
     if p_result->'mark' is distinct from 'null'::jsonb or coalesce(p_result->>'reason','') not in ('assessment_unavailable','integrity_check','marking_disagreement','incomplete_assessment') then return jsonb_build_object('status','unavailable'); end if;
   else return jsonb_build_object('status','unavailable'); end if;
   if exists(select 1 from jsonb_object_keys(p_result) k where k not in ('status','mark','maxMark','level','corroboration','rationale','improvement','disputedCriteria','modelVersion','requestIds','method','calibration','packVersion','reason')) then return jsonb_build_object('status','unavailable'); end if;
   update fi007_private.improvement_jobs x set result=p_result where x.parent_lease=parent.lease and x.result is null;
   j.result:=p_result;
 end if;
 if j.result is not null then return jsonb_build_object('status','saved','answer',j.answer_text,'result',j.result); end if;
 if j.lease_until<=clock_timestamp() then return jsonb_build_object('status','saved','answer',j.answer_text,'result',jsonb_build_object('status','review_required')); end if;
 return jsonb_build_object('status','processing','answer',j.answer_text);
exception when invalid_text_representation or numeric_value_out_of_range then
 return jsonb_build_object('status','unavailable');
end;
$fi007_improvement$;
revoke all on function public.fi007_improvement(jsonb,text,text,uuid,jsonb) from public,anon,authenticated;
grant execute on function public.fi007_improvement(jsonb,text,text,uuid,jsonb) to service_role;
commit;
)) for update;
 if not found then return jsonb_build_object('status','unavailable'); end if;
 select a.first_answer_text into first_text from public.lf05_written_attempts a
 where a.user_id=parent.user_id and a.course_id=parent.course_id and a.question_id=parent.question_id and a.attempt_id=parent.attempt_id;
 if p_action='claim' then
   if p_answer is distinct from first_text||suffix then return jsonb_build_object('status','unavailable'); end if;
   insert into fi007_private.improvement_jobs(parent_lease,answer_text) values(parent.lease,p_answer)
   on conflict do nothing returning * into j;
   if found then return jsonb_build_object('status','acquired','lease',j.lease); end if;
 end if;
 select * into j from fi007_private.improvement_jobs x where x.parent_lease=parent.lease;
 if not found then
   if p_action='read' then return jsonb_build_object('status','ready'); end if;
   return jsonb_build_object('status','unavailable');
 end if;
 if p_action='complete' then
   if j.lease is distinct from p_lease or j.lease_until<=clock_timestamp() or j.result is not null
     or p_result is null or jsonb_typeof(p_result)<>'object' or octet_length(p_result::text)>24000 then
     return jsonb_build_object('status','unavailable');
   end if;
   if p_result->>'status'='marked' then
     if p_result->>'method' is distinct from 'fi007-holistic-pilot-v1'
       or p_result->>'packVersion' is distinct from 'fi007-business-candidate-v1'
       or p_result->>'calibration' is distinct from 'private_uncalibrated'
       or p_result->>'modelVersion' is distinct from 'synthetic-engineering-fixture-v1'
       or jsonb_typeof(p_result->'mark') is distinct from 'number'
       or coalesce(p_result->>'mark','') !~ '^[0-9]+$'
       or (p_result->>'mark')::integer not between 0 and 16
       or p_result->'maxMark' is distinct from '16'::jsonb
       or jsonb_typeof(p_result->'rationale') is distinct from 'string'
       or jsonb_typeof(p_result->'improvement') is distinct from 'string' then return jsonb_build_object('status','unavailable'); end if;
   elsif p_result->>'status'='review_required' then
     if p_result->'mark' is distinct from 'null'::jsonb or coalesce(p_result->>'reason','') not in ('assessment_unavailable','integrity_check','marking_disagreement','incomplete_assessment') then return jsonb_build_object('status','unavailable'); end if;
   else return jsonb_build_object('status','unavailable'); end if;
   if exists(select 1 from jsonb_object_keys(p_result) k where k not in ('status','mark','maxMark','level','corroboration','rationale','improvement','disputedCriteria','modelVersion','requestIds','method','calibration','packVersion','reason')) then return jsonb_build_object('status','unavailable'); end if;
   update fi007_private.improvement_jobs x set result=p_result where x.parent_lease=parent.lease and x.result is null;
   j.result:=p_result;
 end if;
 if j.result is not null then return jsonb_build_object('status','saved','answer',j.answer_text,'result',j.result); end if;
 if j.lease_until<=clock_timestamp() then return jsonb_build_object('status','saved','answer',j.answer_text,'result',jsonb_build_object('status','review_required')); end if;
 return jsonb_build_object('status','processing','answer',j.answer_text);
exception when invalid_text_representation or numeric_value_out_of_range then
 return jsonb_build_object('status','unavailable');
end;
$fi007_improvement$;
revoke all on function public.fi007_improvement(jsonb,text,text,uuid,jsonb) from public,anon,authenticated;
grant execute on function public.fi007_improvement(jsonb,text,text,uuid,jsonb) to service_role;
commit;
 or p_result->'requestIds'->>0=p_result->'requestIds'->>1 or (parent.result->'requestIds') ? (p_result->'requestIds'->>0) or (parent.result->'requestIds') ? (p_result->'requestIds'->>1)))
       or jsonb_typeof(p_result->'mark') is distinct from 'number'
       or coalesce(p_result->>'mark','') !~ '^[0-9]+$'
       or (p_result->>'mark')::integer not between 0 and 16
       or p_result->'maxMark' is distinct from '16'::jsonb
       or jsonb_typeof(p_result->'rationale') is distinct from 'string'
       or jsonb_typeof(p_result->'improvement') is distinct from 'string' then return jsonb_build_object('status','unavailable'); end if;
   elsif p_result->>'status'='review_required' then
     if p_result->'mark' is distinct from 'null'::jsonb or coalesce(p_result->>'reason','') not in ('assessment_unavailable','integrity_check','marking_disagreement','incomplete_assessment') then return jsonb_build_object('status','unavailable'); end if;
   else return jsonb_build_object('status','unavailable'); end if;
   if exists(select 1 from jsonb_object_keys(p_result) k where k not in ('status','mark','maxMark','level','corroboration','rationale','improvement','disputedCriteria','modelVersion','requestIds','method','calibration','packVersion','reason')) then return jsonb_build_object('status','unavailable'); end if;
   update fi007_private.improvement_jobs x set result=p_result where x.parent_lease=parent.lease and x.result is null;
   j.result:=p_result;
 end if;
 if j.result is not null then return jsonb_build_object('status','saved','answer',j.answer_text,'result',j.result); end if;
 if j.lease_until<=clock_timestamp() then return jsonb_build_object('status','saved','answer',j.answer_text,'result',jsonb_build_object('status','review_required')); end if;
 return jsonb_build_object('status','processing','answer',j.answer_text);
exception when invalid_text_representation or numeric_value_out_of_range then
 return jsonb_build_object('status','unavailable');
end;
$fi007_improvement$;
revoke all on function public.fi007_improvement(jsonb,text,text,uuid,jsonb) from public,anon,authenticated;
grant execute on function public.fi007_improvement(jsonb,text,text,uuid,jsonb) to service_role;
commit;
)) for update;
 if not found then return jsonb_build_object('status','unavailable'); end if;
 select a.first_answer_text into first_text from public.lf05_written_attempts a
 where a.user_id=parent.user_id and a.course_id=parent.course_id and a.question_id=parent.question_id and a.attempt_id=parent.attempt_id;
 if p_action='claim' then
   if p_answer is distinct from first_text||suffix then return jsonb_build_object('status','unavailable'); end if;
   insert into fi007_private.improvement_jobs(parent_lease,answer_text) values(parent.lease,p_answer)
   on conflict do nothing returning * into j;
   if found then return jsonb_build_object('status','acquired','lease',j.lease); end if;
 end if;
 select * into j from fi007_private.improvement_jobs x where x.parent_lease=parent.lease;
 if not found then
   if p_action='read' then return jsonb_build_object('status','ready'); end if;
   return jsonb_build_object('status','unavailable');
 end if;
 if p_action='complete' then
   if j.lease is distinct from p_lease or j.lease_until<=clock_timestamp() or j.result is not null
     or p_result is null or jsonb_typeof(p_result)<>'object' or octet_length(p_result::text)>24000 then
     return jsonb_build_object('status','unavailable');
   end if;
   if p_result->>'status'='marked' then
     if p_result->>'method' is distinct from 'fi007-holistic-pilot-v1'
       or p_result->>'packVersion' is distinct from 'fi007-business-candidate-v1'
       or p_result->>'calibration' is distinct from 'private_uncalibrated'
       or p_result->>'modelVersion' is distinct from 'synthetic-engineering-fixture-v1'
       or jsonb_typeof(p_result->'mark') is distinct from 'number'
       or coalesce(p_result->>'mark','') !~ '^[0-9]+$'
       or (p_result->>'mark')::integer not between 0 and 16
       or p_result->'maxMark' is distinct from '16'::jsonb
       or jsonb_typeof(p_result->'rationale') is distinct from 'string'
       or jsonb_typeof(p_result->'improvement') is distinct from 'string' then return jsonb_build_object('status','unavailable'); end if;
   elsif p_result->>'status'='review_required' then
     if p_result->'mark' is distinct from 'null'::jsonb or coalesce(p_result->>'reason','') not in ('assessment_unavailable','integrity_check','marking_disagreement','incomplete_assessment') then return jsonb_build_object('status','unavailable'); end if;
   else return jsonb_build_object('status','unavailable'); end if;
   if exists(select 1 from jsonb_object_keys(p_result) k where k not in ('status','mark','maxMark','level','corroboration','rationale','improvement','disputedCriteria','modelVersion','requestIds','method','calibration','packVersion','reason')) then return jsonb_build_object('status','unavailable'); end if;
   update fi007_private.improvement_jobs x set result=p_result where x.parent_lease=parent.lease and x.result is null;
   j.result:=p_result;
 end if;
 if j.result is not null then return jsonb_build_object('status','saved','answer',j.answer_text,'result',j.result); end if;
 if j.lease_until<=clock_timestamp() then return jsonb_build_object('status','saved','answer',j.answer_text,'result',jsonb_build_object('status','review_required')); end if;
 return jsonb_build_object('status','processing','answer',j.answer_text);
exception when invalid_text_representation or numeric_value_out_of_range then
 return jsonb_build_object('status','unavailable');
end;
$fi007_improvement$;
revoke all on function public.fi007_improvement(jsonb,text,text,uuid,jsonb) from public,anon,authenticated;
grant execute on function public.fi007_improvement(jsonb,text,text,uuid,jsonb) to service_role;
commit;
