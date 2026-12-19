begin;
create extension if not exists pgtap with schema extensions;
set search_path=public,extensions;
select plan(12);
insert into auth.users(id,email) values ('75500400-0000-4000-8000-000000000003','practice-versions@example.invalid');
create function pg_temp.make_event(b jsonb, wrong_ids text[] default array[]::text[], extras jsonb default '[]') returns jsonb
language sql as $$
 select jsonb_build_object('eventId',extensions.gen_random_uuid(),'accountId',b->>'accountId','sessionId',b->>'sessionId','bundleId',b->>'bundleId','contentVersion',b->>'contentVersion','kind','completion','completedAt',b->>'issuedAt',
 'attempts',(select jsonb_agg(jsonb_build_object('attemptId',extensions.gen_random_uuid(),'exerciseId',e->>'exerciseId','sequence',n,'response',
 case when (e->>'exerciseId')=any(wrong_ids) then case when e->>'type' in ('choice','listening') then e->'options'->1->>'id' else 'incorrect' end
 else case when e->>'type' in ('choice','listening') then e->'answer'->'correctOptionIds'->>0 else e->'answer'->>'canonical' end end,
 'occurredAt',b->>'issuedAt','hintUsed',false,'revealed',false)||case when e->>'type'='listening' then '{"playbackConfirmed":true}'::jsonb else '{}'::jsonb end order by n) from jsonb_array_elements(b->'exercises') with ordinality a(e,n))||extras)
$$;
create function pg_temp.retry(b jsonb, exercise_id text, response text, sequence integer) returns jsonb
language sql as $$ select jsonb_build_array(jsonb_build_object('attemptId',extensions.gen_random_uuid(),'exerciseId',exercise_id,'sequence',sequence,'response',response,'occurredAt',b->>'issuedAt','hintUsed',false,'revealed',false)) $$;
select set_config('request.jwt.claim.sub','75500400-0000-4000-8000-000000000003',true);
set local role authenticated;
create temp table versions as select n,begin_session() b from generate_series(1,3) n;
-- Simulate immutable sessions issued by three historical content releases. This test-only
-- setup changes the server snapshots before any completion; all mistakes are graded by RPC.
reset role;
update versions set b=jsonb_set(b-array['bundleCanonical','bundleSha256'],'{contentVersion}',to_jsonb('historical-test-v'||n::text));
update versions set b=b||jsonb_build_object('bundleCanonical',b::text,'bundleSha256',encode(extensions.digest(convert_to(b::text,'UTF8'),'sha256'),'hex'));
update sessions s set bundle=v.b from versions v where s.session_id=(v.b->>'sessionId')::uuid;
set local role authenticated;
create temp table version_events as select n,pg_temp.make_event(b,array['fixture.listening.tone'],
 pg_temp.retry(b,'fixture.listening.tone','speech',4)||'[]'::jsonb) e from versions;
update version_events set e=jsonb_set(e,'{attempts,3,playbackConfirmed}','true');
select complete_session(e) is not null as setup from version_events;
select is(jsonb_array_length(list_practice_mistakes()),3,'equal original exercise IDs in three versions are separate mistakes');
select ok(not exists(select 1 from jsonb_array_elements(list_practice_mistakes()) m join versions v on m->>'sourceSessionId'=v.b->>'sessionId' join version_events ve on ve.n=v.n where m->>'mistakeId'<>(v.b->>'sessionId')||':'||(ve.e->'attempts'->3->>'attemptId')),'last wrong attempt in original result order supplies token');
create temp table limited as select begin_practice_session('en','UTC',1) b;
select is(jsonb_array_length((select b->'exercises' from limited)),1,'requested practice limit is respected');
create temp table mixed as select begin_practice_session() b;
select is(jsonb_array_length((select b->'exercises' from mixed)),3,'practice assembles all pending content versions');
select is((select count(distinct e->>'exerciseId')::integer from mixed cross join lateral jsonb_array_elements(b->'exercises') e),3,'runtime exercise IDs remain unique across versions');
select is(jsonb_array_length((select b->'media' from mixed)),1,'identical pinned media URI and hash deduplicate safely');
select ok((select bool_and(e->'mediaIds'->>0=b->'media'->0->>'mediaId') from mixed cross join lateral jsonb_array_elements(b->'exercises') e),'all cross-version references target shared pinned media');
select complete_session(pg_temp.make_event(b)) is not null as setup from mixed;
select is(list_practice_mistakes(),'[]'::jsonb,'mixed-version correct practice clears each original token');
select is((select completion_count from lesson_progress),3,'mixed-version practice gives no original course credit');
select is((select count(*)::integer from practice_reviews),3,'each source acknowledged exactly once');
select complete_session(pg_temp.make_event(b)) is not null as setup from limited;
select is((select count(*)::integer from practice_reviews),3,'overlapping older bundle cannot duplicate acknowledgements');
select is(list_practice_mistakes(),'[]'::jsonb,'overlapping practice cannot resurrect older misses');
reset role;
select * from finish();
rollback;
