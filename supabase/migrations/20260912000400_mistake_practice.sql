-- Review immutable original mistakes without granting course progress.
create table public.practice_reviews (
 account_id uuid not null references auth.users(id) on delete cascade,
 mistake_id text not null,
 practice_session_id uuid not null,
 reviewed_at timestamptz not null,
 primary key(account_id,mistake_id),
 foreign key(account_id,practice_session_id) references public.sessions(account_id,session_id)
);
alter table public.practice_reviews enable row level security;
create policy own_practice_reviews on public.practice_reviews for select to authenticated using(account_id=(select auth.uid()));
revoke all on public.practice_reviews from public,anon,authenticated;
grant select on public.practice_reviews to authenticated;

create function public.list_practice_mistakes() returns jsonb
language plpgsql stable security definer set search_path='' as $$
declare account uuid:=auth.uid(); pending jsonb;
begin
 if account is null then raise exception 'Authentication required' using errcode='42501'; end if;
 -- Rank wrong attempts before removing acknowledgements; otherwise an older miss resurfaces.
 with wrong as (
  select s.bundle->>'contentVersion' content_version, r.result->>'exerciseId' exercise_id,
   s.session_id source_session_id, c.received_at, r.ordinality attempt_sequence,
   r.result->>'attemptId' attempt_id,
   s.session_id::text||':'||(r.result->>'attemptId') mistake_id, e.exercise,
   row_number() over(partition by s.bundle->>'contentVersion',r.result->>'exerciseId'
    order by c.received_at desc,r.ordinality desc,s.session_id desc,r.result->>'attemptId' desc,c.event_id desc) rank
  from public.completions c
  join public.sessions s on s.session_id=c.session_id and s.account_id=c.account_id
  cross join lateral jsonb_array_elements(c.acknowledgement->'results') with ordinality r(result,ordinality)
  join lateral jsonb_array_elements(s.bundle->'exercises') e(exercise) on e.exercise->>'exerciseId'=r.result->>'exerciseId'
  where c.account_id=account and s.bundle->>'kind' in ('lesson','words') and r.result->'correct'='false'::jsonb
 )
 select coalesce(jsonb_agg(jsonb_build_object(
  'mistakeId',w.mistake_id,'exerciseId',w.exercise_id,'contentVersion',w.content_version,
  'sourceSessionId',w.source_session_id,
  'lastWrongAt',to_char(w.received_at at time zone 'UTC','YYYY-MM-DD"T"HH24:MI:SS.US"Z"'),
  'exercise',w.exercise)
  order by w.received_at desc,w.attempt_sequence desc,w.source_session_id desc,w.attempt_id desc),'[]'::jsonb)
 into pending from wrong w where w.rank=1 and not exists(
  select 1 from public.practice_reviews pr where pr.account_id=account and pr.mistake_id=w.mistake_id);
 return pending;
end $$;

create function public.begin_practice_session(p_source_language text default 'en',p_timezone text default 'UTC',p_limit integer default 10) returns jsonb
language plpgsql security definer set search_path='' as $$
declare
 account uuid:=auth.uid(); session_id uuid:=extensions.gen_random_uuid(); bundle_id uuid:=extensions.gen_random_uuid();
 issued timestamptz:=clock_timestamp(); zone text; bundle jsonb; mistake jsonb; source_bundle jsonb; exercise jsonb;
 exercises jsonb:='[]'::jsonb; media jsonb:='[]'::jsonb; sources jsonb:='[]'::jsonb;
 original_media_id text; runtime_media_id text; runtime_exercise_id text; pinned_media jsonb; existing_media jsonb; media_ids jsonb;
begin
 if account is null then raise exception 'Authentication required' using errcode='42501'; end if;
 if p_source_language is null or p_source_language not in ('en','ru') then raise exception 'Unsupported source language' using errcode='22023'; end if;
 if p_timezone is null or not exists(select 1 from pg_catalog.pg_timezone_names where name=p_timezone) then raise exception 'Invalid IANA timezone' using errcode='22023'; end if;
 if p_limit is null or p_limit not between 1 and 20 then raise exception 'Practice limit must be between 1 and 20' using errcode='22023'; end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(account::text,0));
 for mistake in select value from jsonb_array_elements(public.list_practice_mistakes()) with ordinality m(value,position) order by position limit p_limit loop
  select s.bundle into source_bundle from public.sessions s where s.account_id=account and s.session_id=(mistake->>'sourceSessionId')::uuid;
  exercise:=mistake->'exercise';
  runtime_exercise_id:='practice.'||md5(mistake->>'mistakeId');
  media_ids:='[]'::jsonb;
  for original_media_id in select jsonb_array_elements_text(exercise->'mediaIds') loop
   select value into pinned_media from jsonb_array_elements(source_bundle->'media') where value->>'mediaId'=original_media_id;
   if pinned_media is null then raise exception 'Source exercise media unavailable' using errcode='22023'; end if;
   select value into existing_media from jsonb_array_elements(media) where value->>'uri'=pinned_media->>'uri';
   if existing_media is not null then
    -- A URI can be shared only when it identifies the same pinned bytes.
    if existing_media->>'sha256' is distinct from pinned_media->>'sha256' or existing_media->'bytes' is distinct from pinned_media->'bytes' then
     raise exception 'Conflicting source media URI' using errcode='22023';
    end if;
    runtime_media_id:=existing_media->>'mediaId';
   else
    runtime_media_id:='practice.media.'||md5((mistake->>'sourceSessionId')||':'||original_media_id);
    media:=media||jsonb_build_array(pinned_media||jsonb_build_object('mediaId',runtime_media_id));
   end if;
   media_ids:=media_ids||jsonb_build_array(runtime_media_id);
  end loop;
  exercises:=exercises||jsonb_build_array(exercise||jsonb_build_object('exerciseId',runtime_exercise_id,'mediaIds',media_ids));
  sources:=sources||jsonb_build_array(jsonb_build_object('exerciseId',runtime_exercise_id,'mistakeId',mistake->>'mistakeId'));
 end loop;
 if jsonb_array_length(exercises)=0 then raise exception 'No pending mistakes' using errcode='22023'; end if;
 insert into public.account_settings(account_id,timezone) values(account,p_timezone) on conflict do nothing;
 select timezone into zone from public.account_settings where account_id=account;
 bundle:=jsonb_build_object('contractVersion','0.1.0','bundleId',bundle_id,'contentVersion','practice-v1','accountId',account,'sessionId',session_id,'kind','practice','lessonId',null,'sourceLanguage',p_source_language,'issuedAt',to_char(issued at time zone 'UTC','YYYY-MM-DD"T"HH24:MI:SS.US"Z"'),'timezone',zone,'dayBucketId','fixture.'||to_char(issued at time zone zone,'YYYY-MM-DD'),'newWordReservations','[]'::jsonb,'schedulerVersion','not-integrated-fixture-v1','exercises',exercises,'media',media,'practiceSources',sources,'gradingVersion','pl-normalize-v1','bundleHashEncoding','postgres-jsonb-v1');
 bundle:=bundle||jsonb_build_object('bundleCanonical',bundle::text,'bundleSha256',encode(extensions.digest(convert_to(bundle::text,'UTF8'),'sha256'),'hex'));
 insert into public.sessions(session_id,account_id,bundle_id,bundle,issued_at) values(session_id,account,bundle_id,bundle,issued);
 return bundle;
end $$;
revoke all on function public.list_practice_mistakes(),public.begin_practice_session(text,text,integer) from public,anon,authenticated;
grant execute on function public.list_practice_mistakes(),public.begin_practice_session(text,text,integer) to authenticated;

-- Keep validation, grading, immutable retries, and original lesson accounting unchanged.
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
 if session.bundle->>'kind'='practice' then
  -- The payload order is validated contiguous above; only its final graded result wins.
  insert into public.practice_reviews(account_id,mistake_id,practice_session_id,reviewed_at)
  select account,source->>'mistakeId',session_id,received
  from jsonb_array_elements(session.bundle->'practiceSources') source
  join lateral (
   select value from jsonb_array_elements(results) with ordinality r(value,position)
   where value->>'exerciseId'=source->>'exerciseId' order by position desc limit 1
  ) final_result on final_result.value->'correct'='true'::jsonb
  on conflict(account_id,mistake_id) do nothing;
 end if;
 return ack;
end $$;
