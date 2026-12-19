-- Preserve legitimate correction attempts in an already-persisted immutable outbox.
-- No data reset: replace only validation of the attempt array count.
create or replace function public.complete_session(p_event jsonb) returns jsonb
language plpgsql security definer set search_path='' as $$
#variable_conflict use_variable
declare
 account uuid:=auth.uid(); event_id uuid; session_id uuid; existing public.completions%rowtype; session public.sessions%rowtype;
 attempt jsonb; exercise jsonb; response text; correct boolean; candidate text; sequence_no integer:=0;
 seen_ids text[]:=array[]::text[]; seen_exercises text[]:=array[]::text[]; exercise_id text; attempt_id text; results jsonb:='[]'::jsonb;
 score integer:=0; total integer; received timestamptz:=clock_timestamp(); effective timestamptz; ack jsonb;
begin
 if account is null then raise exception 'Authentication required' using errcode='42501'; end if;
 if jsonb_typeof(p_event) is distinct from 'object' or (p_event->>'accountId')::uuid is distinct from account then raise exception 'Account mismatch' using errcode='42501'; end if;
 if not (p_event ?& array['eventId','accountId','sessionId','bundleId','contentVersion','kind','attempts','completedAt']) or (p_event-array['eventId','accountId','sessionId','bundleId','contentVersion','kind','attempts','completedAt']) <> '{}'::jsonb then raise exception 'Invalid event fields' using errcode='22023'; end if;
 event_id:=(p_event->>'eventId')::uuid; session_id:=(p_event->>'sessionId')::uuid;
 if event_id is null or session_id is null then raise exception 'Missing identity' using errcode='22023'; end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(account::text,0));
 select * into existing from public.completions c where c.account_id=account and (c.event_id=event_id or c.session_id=session_id) limit 1;
 if found then
  if existing.payload=p_event then return existing.acknowledgement; end if;
  raise exception 'Completion identity conflicts with immutable payload' using errcode='23505';
 end if;
 select * into session from public.sessions s where s.account_id=account and s.session_id=session_id;
 if not found then raise exception 'Session unavailable for authenticated account' using errcode='42501'; end if;
 if (p_event->>'bundleId')::uuid is distinct from session.bundle_id or p_event->>'contentVersion' is distinct from session.bundle->>'contentVersion' or p_event->>'kind' is distinct from 'completion' then raise exception 'Bundle mismatch' using errcode='22023'; end if;
 if jsonb_typeof(p_event->'completedAt') is distinct from 'string' or (p_event->>'completedAt') !~ '^\d{4}-\d{2}-\d{2}T.*Z$' or not isfinite((p_event->>'completedAt')::timestamptz) then raise exception 'Invalid completion time' using errcode='22023'; end if;
 if jsonb_typeof(p_event->'attempts') is distinct from 'array' or jsonb_array_length(p_event->'attempts') < jsonb_array_length(session.bundle->'exercises') then raise exception 'Invalid attempts' using errcode='22023'; end if;
 for attempt in select value from jsonb_array_elements(p_event->'attempts') loop
  sequence_no:=sequence_no+1;
  if jsonb_typeof(attempt) is distinct from 'object' or not (attempt ?& array['attemptId','exerciseId','sequence','response','occurredAt','hintUsed','revealed']) or (attempt-array['attemptId','exerciseId','sequence','response','occurredAt','hintUsed','revealed','playbackConfirmed'])<>'{}'::jsonb then raise exception 'Invalid attempt fields' using errcode='22023'; end if;
  if jsonb_typeof(attempt->'sequence') is distinct from 'number' or attempt->>'sequence'<>sequence_no::text then raise exception 'Sequence must be contiguous in payload order' using errcode='22023'; end if;
  attempt_id:=(attempt->>'attemptId')::uuid::text; exercise_id:=attempt->>'exerciseId';
  if attempt_id is null or attempt_id=any(seen_ids) then raise exception 'Duplicate or missing attempt identity' using errcode='22023'; end if;
  seen_ids:=array_append(seen_ids,attempt_id);
  select value into exercise from jsonb_array_elements(session.bundle->'exercises') where value->>'exerciseId'=exercise_id;
  if exercise is null then raise exception 'Unknown exercise' using errcode='22023'; end if;
  if jsonb_typeof(attempt->'response') is distinct from 'string' or jsonb_typeof(attempt->'hintUsed') is distinct from 'boolean' or jsonb_typeof(attempt->'revealed') is distinct from 'boolean' then raise exception 'Invalid response or evidence types' using errcode='22023'; end if;
  if jsonb_typeof(attempt->'occurredAt') is distinct from 'string' or (attempt->>'occurredAt') !~ '^\d{4}-\d{2}-\d{2}T.*Z$' or not isfinite((attempt->>'occurredAt')::timestamptz) then raise exception 'Invalid attempt time' using errcode='22023'; end if;
  effective:=greatest(session.issued_at,least(received,(attempt->>'occurredAt')::timestamptz));
  response:=attempt->>'response';
  if length(response)>1000 then raise exception 'Response too long' using errcode='22023'; end if;
  if exercise->>'type'='listening' and attempt->'playbackConfirmed' is distinct from 'true'::jsonb then raise exception 'Listening playback must finish before submission' using errcode='22023'; end if;
  if attempt ? 'playbackConfirmed' and jsonb_typeof(attempt->'playbackConfirmed') is distinct from 'boolean' then raise exception 'Invalid playback evidence' using errcode='22023'; end if;
  if exercise->>'type' in ('choice','listening') then
   if not exists(select 1 from jsonb_array_elements(exercise->'options') where value->>'id'=response) then raise exception 'Unknown option ID' using errcode='22023'; end if;
   correct:=(exercise->'answer'->'correctOptionIds') ? response;
  else
   correct:=false;
   for candidate in select jsonb_array_elements_text(jsonb_build_array(exercise->'answer'->>'canonical') || (exercise->'answer'->'accepted')) loop
    if public.fixture_matches(response,candidate,exercise->>'targetLanguage') then correct:=true; exit; end if;
   end loop;
  end if;
  if not (exercise_id=any(seen_exercises)) then
   if correct then score:=score+1; end if;
   seen_exercises:=array_append(seen_exercises,exercise_id);
  end if;
  results:=results||jsonb_build_array(jsonb_build_object('attemptId',attempt_id,'exerciseId',exercise_id,'correct',correct,'canonical',exercise->'answer'->>'canonical','effectiveOccurredAt',to_char(effective at time zone 'UTC','YYYY-MM-DD"T"HH24:MI:SS.US"Z"')));
 end loop;
 total:=jsonb_array_length(session.bundle->'exercises');
 if cardinality(seen_exercises)<>total then raise exception 'Missing required exercises' using errcode='22023'; end if;
 ack:=jsonb_build_object('eventId',event_id,'sessionId',session_id,'bundleId',session.bundle_id,'accountId',account,'receivedAt',to_char(received at time zone 'UTC','YYYY-MM-DD"T"HH24:MI:SS.US"Z"'),'score',score,'total',total,'lessonId',session.bundle->>'lessonId','nextLessonId',case when session.bundle->>'kind'='lesson' then 'fixture.lesson.02' else null end,'kind',session.bundle->>'kind','fixtureOnly',true,'results',results);
 insert into public.completions(account_id,event_id,session_id,payload,acknowledgement,received_at) values(account,event_id,session_id,p_event,ack,received);
 if session.bundle->>'kind'='lesson' then
 insert into public.lesson_progress(account_id,lesson_id,completed_at,completion_count,best_score) values(account,session.bundle->>'lessonId',received,1,score)
 on conflict on constraint lesson_progress_pkey do update set completion_count=public.lesson_progress.completion_count+1,best_score=greatest(public.lesson_progress.best_score,excluded.best_score);
 end if;
 return ack;
end $$;
