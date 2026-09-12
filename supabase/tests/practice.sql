begin;
create extension if not exists pgtap with schema extensions;
set search_path=public,extensions;
select plan(35);
insert into auth.users(id,email) values ('75500400-0000-4000-8000-000000000001','practice-a@example.invalid'),('75500400-0000-4000-8000-000000000002','practice-b@example.invalid');
-- Build events from server bundles; correctness is never sent by a client.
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
select set_config('request.jwt.claim.sub','75500400-0000-4000-8000-000000000001',true);
set local role authenticated;
select is(list_practice_mistakes(),'[]'::jsonb,'new account has no fabricated mistakes');
select throws_ok($$select begin_practice_session()$$,'22023','No pending mistakes','empty practice rejects explicitly');
select throws_ok($$select begin_practice_session('en','UTC',21)$$,'22023',null,'practice limit capped at twenty');
select throws_ok($$select begin_practice_session('en','UTC',0)$$,'22023',null,'zero limit rejected');
create temp table original as select begin_session() b;
create temp table original_event as select pg_temp.make_event(b,array['fixture.typed.greeting'],pg_temp.retry(b,'fixture.typed.greeting','cześć',4)) e from original;
create temp table original_ack as select complete_session(e) a from original_event;
select is(jsonb_array_length(list_practice_mistakes()),1,'original wrong then correction remains one pending mistake');
select is(list_practice_mistakes()->0->'exercise',(select b->'exercises'->0 from original),'queued exercise is immutable original content');
select is(list_practice_mistakes()->0->>'mistakeId',(select (b->>'sessionId')||':'||(e->'attempts'->0->>'attemptId') from original cross join original_event),'source token identifies actual wrong attempt');
create temp table one_practice as select begin_practice_session() b;
select is(jsonb_array_length((select b->'exercises' from one_practice)),1,'practice supports exactly one exercise');
select is((select b->>'kind' from one_practice),'practice','practice kind is explicit');
select is((select b->>'bundleSha256' from one_practice),(select encode(extensions.digest(convert_to(b->>'bundleCanonical','UTF8'),'sha256'),'hex') from one_practice),'practice canonical envelope hash agrees');
select is((select (b->>'bundleCanonical')::jsonb from one_practice),(select b-array['bundleCanonical','bundleSha256'] from one_practice),'canonical envelope contains practice provenance and all content');
select is((select b->'practiceSources'->0->>'mistakeId' from one_practice),list_practice_mistakes()->0->>'mistakeId','practice binds exact source token');
create temp table one_event as select pg_temp.make_event(b) e from one_practice;
create temp table one_ack as select complete_session(e) a from one_event;
select is((select (a->>'total')::integer from one_ack),1,'server completion accepts one exercise');
select is((select complete_session(e) from one_event),(select a from one_ack),'duplicate practice completion idempotent');
select is((select count(*)::integer from practice_reviews),1,'duplicate creates exactly one review acknowledgement');
select is(list_practice_mistakes(),'[]'::jsonb,'correct practice removes the pending original mistake');
select is((select completion_count from lesson_progress),1,'practice adds no lesson progress');
select ok((select a->>'lessonId' is null and a->>'nextLessonId' is null from one_ack),'practice acknowledgement awards no lesson or next lesson');
select throws_ok($$insert into practice_reviews values(auth.uid(),'forged',extensions.gen_random_uuid(),now())$$,'42501',null,'direct review write forbidden');
-- A newer miss reopens the key; a stale practice only acknowledges its pinned token.
create temp table second_original as select begin_session() b;
create temp table second_event as select pg_temp.make_event(b,array['fixture.typed.greeting']) e from second_original;
select complete_session(e) is not null as setup from second_event;
select is(jsonb_array_length(list_practice_mistakes()),1,'new original mistake reopens after prior resolution');
create temp table stale_practice as select begin_practice_session() b;
create temp table third_original as select begin_session() b;
select complete_session(pg_temp.make_event(b,array['fixture.typed.greeting'])) is not null as setup from third_original;
create temp table newest_token as select list_practice_mistakes()->0->>'mistakeId' id;
select complete_session(pg_temp.make_event(b)) is not null as setup from stale_practice;
select is(list_practice_mistakes()->0->>'mistakeId',(select id from newest_token),'stale practice cannot clear newer original mistake');
-- Final graded answer, rather than first-answer score, determines review acknowledgement.
create temp table final_wrong as select begin_practice_session() b;
select complete_session(pg_temp.make_event(b,array[]::text[],pg_temp.retry(b,b->'exercises'->0->>'exerciseId','incorrect',2))) is not null as setup from final_wrong;
select is(jsonb_array_length(list_practice_mistakes()),1,'correct then wrong in practice does not resolve source');
create temp table final_correct as select begin_practice_session() b;
create temp table final_correct_ack as select complete_session(pg_temp.make_event(b,array[b->'exercises'->0->>'exerciseId'],pg_temp.retry(b,b->'exercises'->0->>'exerciseId','cześć',2))) a from final_correct;
select is((select (a->>'score')::integer from final_correct_ack),0,'practice first-answer score remains server graded');
select is(list_practice_mistakes(),'[]'::jsonb,'wrong then correct resolves without resurfacing older misses');
-- Actual listening source media must remain pinned after the live fixture changes.
create temp table words_original as select begin_session('ru','UTC','words') b;
select complete_session(pg_temp.make_event(b,array['fixture.listening.tone'])) is not null as setup from words_original;
reset role;
update fixture_content set payload=jsonb_set(payload,'{exercises,2,prompt,en}','"Changed after original session"') where id='fixture-e1-v1';
set local role authenticated;
create temp table listening_practice as select begin_practice_session('ru') b;
select is((select b->'exercises'->0->'prompt' from listening_practice),(select b->'exercises'->2->'prompt' from words_original),'practice pins source content despite fixture update');
select is((select (b->'media'->0)-'mediaId' from listening_practice),(select (b->'media'->0)-'mediaId' from words_original),'media bytes hashes URI and metadata pinned to original');
select is((select b->'exercises'->0->'mediaIds'->>0 from listening_practice),(select b->'media'->0->>'mediaId' from listening_practice),'exercise references remapped media ID');
select isnt((select b->'media'->0->>'mediaId' from listening_practice),(select b->'media'->0->>'mediaId' from words_original),'media ID namespaced');
select is((select completion_count from lesson_progress),3,'words and all practice attempts give no course credit');
select set_config('request.jwt.claim.sub','75500400-0000-4000-8000-000000000002',true);
select is(list_practice_mistakes(),'[]'::jsonb,'other account cannot list A mistakes');
select is((select count(*)::integer from practice_reviews),0,'review rows hidden by account RLS');
select throws_ok($$select complete_session(e) from one_event$$,'42501',null,'other account cannot submit A practice event');
select throws_ok($$select complete_session(jsonb_set(pg_temp.make_event(b),'{accountId}',to_jsonb(auth.uid()::text))) from listening_practice$$,'42501',null,'other account cannot claim A practice session');
select throws_ok($$select begin_practice_session()$$,'22023','No pending mistakes','other account cannot begin from A mistakes');
reset role;
select set_config('request.jwt.claim.sub','',true);
select throws_ok($$select list_practice_mistakes()$$,'42501','Authentication required','unauthenticated list rejects');
select * from finish();
rollback;
