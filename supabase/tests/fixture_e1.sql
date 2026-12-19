begin;
create extension if not exists pgtap with schema extensions;
set search_path=public,extensions;
select plan(36);
insert into auth.users(id,email) values ('75500000-0000-4000-8000-000000000001','e1-sql-a@example.invalid'),('75500000-0000-4000-8000-000000000002','e1-sql-b@example.invalid');
select ok((schema_readiness()->>'ready')::boolean,'seed readiness');
select ok(fixture_matches('czesc','cześć','pl'),'missing marks accepted');
select ok(fixture_matches('czesc !','cześć','pl'),'whitespace before terminal punctuation agrees with client normalization');
select ok(not fixture_matches('częsć','cześć','pl'),'incorrect supplied marks rejected');
select ok(fixture_matches(U&'cze\0073\0301c\0301','cześć','pl'),'NFC normalization');
select ok(not fixture_matches('l','ł','en'),'Polish fold isolated by language');
select ok(fixture_matches('  DZIEN   DOBRY!','Dzień dobry','pl'),'case whitespace terminal punctuation');
select ok(not fixture_matches('dzień,dobry','dzień dobry','pl'),'internal punctuation retained');
select set_config('request.jwt.claim.sub','75500000-0000-4000-8000-000000000001',true);
set local role authenticated;
create temporary table test_bundle as select begin_session('en','Europe/Warsaw') bundle;
create temporary table test_event as select jsonb_build_object('eventId','75500000-0000-4000-8000-000000000003','accountId',bundle->>'accountId','sessionId',bundle->>'sessionId','bundleId',bundle->>'bundleId','contentVersion',bundle->>'contentVersion','kind','completion','completedAt',bundle->>'issuedAt','attempts',jsonb_build_array(
 jsonb_build_object('attemptId','75500000-0000-4000-8000-000000000011','exerciseId','fixture.typed.greeting','sequence',1,'response','czesc','occurredAt',bundle->>'issuedAt','hintUsed',false,'revealed',false),
 jsonb_build_object('attemptId','75500000-0000-4000-8000-000000000012','exerciseId','fixture.choice.house','sequence',2,'response','house','occurredAt',bundle->>'issuedAt','hintUsed',false,'revealed',false),
 jsonb_build_object('attemptId','75500000-0000-4000-8000-000000000013','exerciseId','fixture.listening.tone','sequence',3,'response','tone','occurredAt',bundle->>'issuedAt','hintUsed',false,'revealed',false,'playbackConfirmed',true))) event from test_bundle;
select is((select count(*)::integer from sessions),1,'own session readable');
select throws_ok($$update sessions set bundle='{}'$$,'42501',null,'direct session writes forbidden');
select throws_ok($$insert into lesson_progress(account_id,lesson_id,completed_at,completion_count,best_score) values(auth.uid(),'forged',now(),1,100)$$,'42501',null,'direct progress writes forbidden');
select throws_ok($$select complete_session(event||'{"score":100}'::jsonb) from test_event$$,'22023',null,'forged score field rejected');
select throws_ok($$select complete_session(jsonb_set(event,'{attempts,2,playbackConfirmed}','false')) from test_event$$,'22023',null,'unplayed listening rejects');
select throws_ok($$select complete_session(jsonb_set(event,'{attempts,1,response}','"forged"')) from test_event$$,'22023',null,'unknown option rejects');
select throws_ok($$select complete_session(jsonb_set(event,'{attempts,1,sequence}','1')) from test_event$$,'22023',null,'duplicate sequence rejects');
select throws_ok($$select complete_session(jsonb_set(event,'{attempts,2,exerciseId}','"fixture.typed.greeting"')) from test_event$$,'22023',null,'missing required exercise rejects');
select is((select count(*)::integer from completions),0,'failed transactions leave no completion');
create temporary table test_ack as select complete_session(event) ack from test_event;
select is((select (ack->>'score')::integer from test_ack),3,'server grades three fixture exercises');
select is((select complete_session(event) from test_event),(select ack from test_ack),'identical retry returns stored acknowledgement');
select is((select completion_count from lesson_progress),1,'duplicate does not advance progress');
select throws_ok($$select complete_session(jsonb_set(event,'{attempts,0,response}','"wrong"')) from test_event$$,'23505',null,'same event altered payload conflicts');
select throws_ok($$select complete_session(jsonb_set(event,'{eventId}','"75500000-0000-4000-8000-000000000004"')) from test_event$$,'23505',null,'same session different event conflicts');
-- Regression: a learner may legitimately make more than 100 correction attempts.
create temporary table test_long_bundle as select begin_session('en','Europe/Warsaw') bundle;
create temporary table test_long_event as
select event || jsonb_build_object(
 'eventId','75500000-0000-4000-8000-000000000005',
 'sessionId',bundle->>'sessionId','bundleId',bundle->>'bundleId',
 'attempts',jsonb_set(event->'attempts','{0,response}','"wrong"'::jsonb) || (
  select jsonb_agg(jsonb_build_object(
   'attemptId',md5('fixture-long-attempt-'||g::text)::uuid,
   'exerciseId','fixture.typed.greeting','sequence',g,'response','czesc',
   'occurredAt',bundle->>'issuedAt','hintUsed',false,'revealed',false) order by g)
  from generate_series(4,101) g)) event
from test_event cross join test_long_bundle;
select throws_ok($$select complete_session(jsonb_set(event,'{attempts,100,response}',to_jsonb(repeat('x',1001)))) from test_long_event$$,'22023',null,'response length guard applies beyond attempt 100');
select throws_ok($$select complete_session(jsonb_set(event,'{attempts,100,sequence}','100')) from test_long_event$$,'22023',null,'sequence guard applies beyond attempt 100');
select throws_ok($$select complete_session(jsonb_set(event,'{attempts,100,forgedScore}','100')) from test_long_event$$,'22023',null,'attempt shape guard applies beyond attempt 100');
select is((select count(*)::integer from completions where session_id=(select (bundle->>'sessionId')::uuid from test_long_bundle)),0,'late malformed attempt rolls back entire completion');
create temporary table test_long_ack as select complete_session(event) ack from test_long_event;
select is((select jsonb_array_length(ack->'results') from test_long_ack),101,'101 attempts all receive grading results');
select is((select jsonb_array_length(payload->'attempts') from completions where session_id=(select (bundle->>'sessionId')::uuid from test_long_bundle)),101,'all 101 legitimate attempts retained server-side');
select is((select payload from completions where session_id=(select (bundle->>'sessionId')::uuid from test_long_bundle)),(select event from test_long_event),'full accepted 101-attempt event retained unchanged');
select is((select (ack->>'score')::integer from test_long_ack),2,'later correct retries cannot replace first wrong answer score');
select ok((select ack->'results'->0->'correct'='false'::jsonb and ack->'results'->100->'correct'='true'::jsonb from test_long_ack),'first wrong and final correct feedback both retained');
select is((select complete_session(event) from test_long_event),(select ack from test_long_ack),'101-attempt identical retry returns immutable acknowledgement');
select is((select completion_count from lesson_progress),2,'101-attempt completion and retry count as one new completion');
select set_config('request.jwt.claim.sub','75500000-0000-4000-8000-000000000002',true);
select is((select count(*)::integer from sessions),0,'B cannot read A session');
select is((select count(*)::integer from lesson_progress),0,'B cannot read A progress');
select throws_ok($$select complete_session(event) from test_event$$,'42501',null,'B cannot upload A event');
reset role;
select * from finish();
rollback;
