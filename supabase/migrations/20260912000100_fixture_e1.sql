-- Disposable local feasibility backend; no production scheduler or word allowance.
create schema if not exists extensions;
create extension if not exists pgcrypto with schema extensions;

create table public.fixture_content (id text primary key, payload jsonb not null);
create table public.account_settings (
 account_id uuid primary key references auth.users(id) on delete cascade,
 timezone text not null, source_language text not null default 'en' check(source_language in ('en','ru')), new_words_per_day integer not null default 10 check(new_words_per_day between 0 and 50), created_at timestamptz not null default now()
);
create table public.sessions (
 session_id uuid primary key, account_id uuid not null references auth.users(id) on delete cascade,
 bundle_id uuid not null unique, bundle jsonb not null, issued_at timestamptz not null,
 unique(account_id,session_id)
);
create table public.completions (
 account_id uuid not null references auth.users(id) on delete cascade, event_id uuid not null,
 session_id uuid not null references public.sessions(session_id), payload jsonb not null,
 acknowledgement jsonb not null, received_at timestamptz not null,
 primary key(account_id,event_id), unique(account_id,session_id)
);
create table public.lesson_progress (
 account_id uuid not null references auth.users(id) on delete cascade,
 lesson_id text not null, completed_at timestamptz not null,
 completion_count integer not null check(completion_count > 0), best_score integer not null,
 primary key(account_id,lesson_id)
);
alter table public.fixture_content enable row level security;
alter table public.account_settings enable row level security;
alter table public.sessions enable row level security;
alter table public.completions enable row level security;
alter table public.lesson_progress enable row level security;
create policy own_settings on public.account_settings for select to authenticated using (account_id=(select auth.uid()));
create policy own_sessions on public.sessions for select to authenticated using (account_id=(select auth.uid()));
create policy own_completions on public.completions for select to authenticated using (account_id=(select auth.uid()));
create policy own_progress on public.lesson_progress for select to authenticated using (account_id=(select auth.uid()));
revoke all on public.fixture_content,public.account_settings,public.sessions,public.completions,public.lesson_progress from anon, authenticated;
grant select on public.account_settings,public.sessions,public.completions,public.lesson_progress to authenticated;

create function public.schema_readiness() returns jsonb language sql stable security definer set search_path='' as $$
 select jsonb_build_object('ready',exists(select 1 from public.fixture_content where id='fixture-e1-v1'), 'schemaVersion','fixture-e1-v1','fixtureOnly',true,'schedulerIntegrated',false)
$$;

create function public.fixture_normalize(p_text text) returns text language sql immutable set search_path='' as $$
 select regexp_replace(regexp_replace(trim(lower(normalize(p_text,NFC))), '[[:space:]]+', ' ', 'g'), '[.!?]+$', '')
$$;
create function public.fixture_matches(p_actual text,p_expected text,p_language text) returns boolean language plpgsql immutable set search_path='' as $$
declare actual text:=public.fixture_normalize(p_actual); expected text:=public.fixture_normalize(p_expected); ch text;
begin
 if actual=expected then return true; end if;
 if p_language <> 'pl' or length(actual)<>length(expected) then return false; end if;
 for i in 1..length(actual) loop
  ch:=substr(actual,i,1);
  if ch<>substr(expected,i,1) and not (position(ch in 'acelnoszz')>0 and ch=translate(substr(expected,i,1),'ąćęłńóśźż','acelnoszz')) then return false; end if;
 end loop;
 return true;
end $$;

create function public.begin_session(p_source_language text default 'en',p_timezone text default 'UTC',p_kind text default 'lesson') returns jsonb
language plpgsql security definer set search_path='' as $$
declare account uuid:=auth.uid(); fixture jsonb; bundle jsonb; session uuid:=extensions.gen_random_uuid(); bundle_id uuid:=extensions.gen_random_uuid(); issued timestamptz:=clock_timestamp(); zone text;
begin
 if account is null then raise exception 'Authentication required' using errcode='42501'; end if;
 if p_kind is null or p_kind not in ('lesson','words') then raise exception 'Unsupported fixture session kind' using errcode='22023'; end if;
 if p_source_language is null or p_source_language not in ('en','ru') then raise exception 'Unsupported source language' using errcode='22023'; end if;
 if p_timezone is null or not exists(select 1 from pg_catalog.pg_timezone_names where name=p_timezone) then raise exception 'Invalid IANA timezone' using errcode='22023'; end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(account::text,0));
 insert into public.account_settings(account_id,timezone) values(account,p_timezone) on conflict do nothing;
 select timezone into zone from public.account_settings where account_id=account;
 select payload into fixture from public.fixture_content where id='fixture-e1-v1';
 if fixture is null then raise exception 'Fixture seed missing' using errcode='55000'; end if;
 bundle:=jsonb_build_object('contractVersion','0.1.0','bundleId',bundle_id,'contentVersion','fixture-e1-v1','accountId',account,'sessionId',session,'kind',p_kind,'lessonId',case when p_kind='lesson' then fixture->>'lessonId' else null end,'sourceLanguage',p_source_language,'issuedAt',to_char(issued at time zone 'UTC','YYYY-MM-DD"T"HH24:MI:SS.US"Z"'),'timezone',zone,'dayBucketId','fixture.'||to_char(issued at time zone zone,'YYYY-MM-DD'),'newWordReservations','[]'::jsonb,'schedulerVersion','not-integrated-fixture-v1','exercises',fixture->'exercises','media',fixture->'media','gradingVersion','pl-normalize-v1','bundleHashEncoding','postgres-jsonb-v1');
 bundle:=bundle||jsonb_build_object('bundleCanonical',bundle::text,'bundleSha256',encode(extensions.digest(convert_to(bundle::text,'UTF8'),'sha256'),'hex'));
 insert into public.sessions(session_id,account_id,bundle_id,bundle,issued_at) values(session,account,bundle_id,bundle,issued);
 return bundle;
end $$;

create function public.complete_session(p_event jsonb) returns jsonb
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
 if jsonb_typeof(p_event->'attempts') is distinct from 'array' or jsonb_array_length(p_event->'attempts') not between 3 and 100 then raise exception 'Invalid attempts' using errcode='22023'; end if;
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

-- Functions are private by default; expose only the intended RPC surface.
revoke all on function public.fixture_normalize(text),public.fixture_matches(text,text,text),public.begin_session(text,text,text),public.complete_session(jsonb),public.schema_readiness() from public,anon,authenticated;
grant execute on function public.schema_readiness() to anon,authenticated;
grant execute on function public.begin_session(text,text,text),public.complete_session(jsonb) to authenticated;

create function public.update_preferences(p_source_language text,p_new_words_per_day integer,p_timezone text default 'UTC') returns jsonb
language plpgsql security definer set search_path='' as $$
declare account uuid:=auth.uid(); settings public.account_settings%rowtype;
begin
 if account is null then raise exception 'Authentication required' using errcode='42501'; end if;
 if p_source_language is null or p_source_language not in ('en','ru') or p_new_words_per_day is null or p_new_words_per_day not between 0 and 50 then raise exception 'Invalid preferences' using errcode='22023'; end if;
 if not exists(select 1 from pg_catalog.pg_timezone_names where name=p_timezone) then raise exception 'Invalid initial timezone' using errcode='22023'; end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(account::text,0));
 insert into public.account_settings(account_id,timezone,source_language,new_words_per_day) values(account,p_timezone,p_source_language,p_new_words_per_day)
 on conflict on constraint account_settings_pkey do update set source_language=excluded.source_language,new_words_per_day=excluded.new_words_per_day
 returning * into settings;
 return to_jsonb(settings);
end $$;
revoke all on function public.update_preferences(text,integer,text) from public,anon,authenticated;
grant execute on function public.update_preferences(text,integer,text) to authenticated;
