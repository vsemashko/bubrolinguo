#!/usr/bin/env python3
"""Real local Auth + REST concurrency acceptance, no admin auth or external email."""
import concurrent.futures, datetime, hashlib, html, json, os, pathlib, re, subprocess, time, urllib.error, urllib.parse, urllib.request, uuid
ROOT=pathlib.Path(__file__).resolve().parents[2]
assert 'project_id = "bubrolinguo-learner-7550"' in (ROOT/'supabase/config.toml').read_text()
assert not (ROOT/'supabase/.temp/project-ref').exists(), 'Remote-linked project forbidden'
status=json.loads(subprocess.check_output([str(ROOT/'node_modules/.bin/supabase'),'status','-o','json'],cwd=ROOT,env={**os.environ,'ASDF_NODEJS_VERSION':'24.24.0'},stderr=subprocess.DEVNULL))
assert status['API_URL']=='http://127.0.0.1:55431'
KEY=status['ANON_KEY']; API=status['API_URL']; MAIL='http://127.0.0.1:55434'
checks=[]
def check(name,value):
 assert value,name
 checks.append(name);print('PASS '+name,flush=True)
def request(path,body=None,token=None,method=None,base=API):
 req=urllib.request.Request(base+path,data=None if body is None else json.dumps(body).encode(),headers={'apikey':KEY,'Authorization':'Bearer '+(token or KEY),'Content-Type':'application/json'},method=method)
 try:
  with urllib.request.urlopen(req,timeout=20) as response:
   raw=response.read(); return response.status,json.loads(raw) if raw else None
 except urllib.error.HTTPError as error:
  raw=error.read()
  try: value=json.loads(raw)
  except ValueError: value={'message':raw.decode()}
  return error.code,value

def email_token(email,type):
 for _ in range(25):
  _,listing=request('/api/v1/messages',base=MAIL)
  for item in listing['messages']:
   if any(recipient['Address']==email for recipient in item['To']):
    _,message=request('/api/v1/message/'+item['ID'],base=MAIL)
    links=re.findall(r'https?://[^\s"<>]+',html.unescape(message['HTML']+' '+message['Text']))
    for link in links:
     parsed=urllib.parse.urlparse(link);query=urllib.parse.parse_qs(parsed.query)
     if query.get('type')==[type] and 'token' in query: return query['token'][0]
  time.sleep(.2)
 raise AssertionError('Local confirmation/recovery email missing')
def signup():
 email='e1-'+uuid.uuid4().hex+'@example.invalid';password='Fixture-'+uuid.uuid4().hex
 code,user=request('/auth/v1/signup',{'email':email,'password':password})
 check('real signup accepted',code==200 and not user.get('access_token'))
 code,_=request('/auth/v1/token?grant_type=password',{'email':email,'password':password})
 check('unconfirmed login denied',code==400)
 code,verified=request('/auth/v1/verify',{'token_hash':email_token(email,'signup'),'type':'signup'})
 check('real email confirmation',code==200 and bool(verified.get('access_token')))
 code,login=request('/auth/v1/token?grant_type=password',{'email':email,'password':password})
 check('password login',code==200 and bool(login.get('access_token')))
 return email,password,login

def event(bundle):
 return {'eventId':str(uuid.uuid4()),'accountId':bundle['accountId'],'sessionId':bundle['sessionId'],'bundleId':bundle['bundleId'],'contentVersion':bundle['contentVersion'],'kind':'completion','completedAt':bundle['issuedAt'],'attempts':[{'attemptId':str(uuid.uuid4()),'exerciseId':exercise['exerciseId'],'sequence':i+1,'response':response,'occurredAt':bundle['issuedAt'],'hintUsed':False,'revealed':False,**({'playbackConfirmed':True} if exercise['type']=='listening' else {})} for i,(exercise,response) in enumerate(zip(bundle['exercises'],['czesc','house','tone']))]}
email,password,a=signup(); _,_,b=signup(); token=a['access_token']; other=b['access_token']
code,bundle=request('/rest/v1/rpc/begin_session',{'p_source_language':'en','p_timezone':'Europe/Warsaw'},token)
check('server bundle RPC',code==200 and bundle['accountId']==a['user']['id'])
check('canonical SHA256',hashlib.sha256(bundle['bundleCanonical'].encode()).hexdigest()==bundle['bundleSha256'])
check('canonical bundle matches exposed payload',json.loads(bundle['bundleCanonical'])=={k:v for k,v in bundle.items() if k not in ('bundleCanonical','bundleSha256')})
payload=event(bundle)
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
 responses=list(pool.map(lambda _:request('/rest/v1/rpc/complete_session',{'p_event':payload},token),range(8)))
check('eight concurrent retries exactly same acknowledgement',all(code==200 and result==responses[0][1] for code,result in responses))
check('server score',responses[0][1]['score']==3)
code,rows=request('/rest/v1/lesson_progress?select=*',token=token)
check('one progress mutation under concurrent retries',code==200 and len(rows)==1 and rows[0]['completion_count']==1)
conflict=json.loads(json.dumps(payload));conflict['attempts'][0]['response']='wrong'
code,error=request('/rest/v1/rpc/complete_session',{'p_event':conflict},token)
check('altered duplicate conflict',code==409 and error['code']=='23505')
code,error=request('/rest/v1/rpc/complete_session',{'p_event':payload},other)
check('B cannot submit A account',code==403)
for table in ['sessions','completions','lesson_progress','account_settings']:
 code,rows=request('/rest/v1/'+table+'?select=*',token=other)
 check('B cannot read A '+table,code==200 and rows==[])
code,_=request('/rest/v1/lesson_progress',{'account_id':a['user']['id'],'lesson_id':'forged','completed_at':bundle['issuedAt'],'completion_count':10,'best_score':100},token)
check('direct forged progress denied',code==403)
forged_account=json.loads(json.dumps(payload));forged_account['accountId']=b['user']['id']
code,_=request('/rest/v1/rpc/complete_session',{'p_event':forged_account},other)
check('B cannot use A session with B account ID',code==403)
code,_=request('/rest/v1/rpc/begin_session',{})
check('anonymous session issuance forbidden',code in (401,403))
code,race_bundle=request('/rest/v1/rpc/begin_session',{'p_source_language':'en','p_timezone':'Europe/Warsaw'},token)
race_a=event(race_bundle);race_b=json.loads(json.dumps(race_a));race_b['attempts'][0]['response']='wrong'
with concurrent.futures.ThreadPoolExecutor(max_workers=2) as pool:
 race_results=list(pool.map(lambda candidate:request('/rest/v1/rpc/complete_session',{'p_event':candidate},token),[race_a,race_b]))
check('concurrent conflicting payloads have exactly one winner',sorted(code for code,_ in race_results)==[200,409])
_,race_progress=request('/rest/v1/lesson_progress?select=*',token=token)
check('conflicting race commits progress once',race_progress[0]['completion_count']==2)
code,settings=request('/rest/v1/rpc/update_preferences',{'p_source_language':'ru','p_new_words_per_day':0,'p_timezone':'Pacific/Auckland'},token)
check('settings persisted without timezone rewrite',code==200 and settings['timezone']=='Europe/Warsaw' and settings['new_words_per_day']==0)
code,_=request('/rest/v1/rpc/update_preferences',{'p_source_language':'ru','p_new_words_per_day':51},token)
check('invalid daily limit denied',code==400)
code,word_bundle=request('/rest/v1/rpc/begin_session',{'p_kind':'words','p_source_language':'ru','p_timezone':'Europe/Warsaw'},token)
check('word persistence shell issued',code==200 and word_bundle['kind']=='words' and not word_bundle['lessonId'])
code,ack=request('/rest/v1/rpc/complete_session',{'p_event':event(word_bundle)},token)
check('word shell completed with no path unlock',code==200 and ack['nextLessonId'] is None)
_,rows=request('/rest/v1/lesson_progress?select=*',token=token)
check('word shell earns no course credit',len(rows)==1 and rows[0]['completion_count']==2)
code,_=request('/auth/v1/recover',{'email':email})
check('real recovery email request',code==200)
code,recovery=request('/auth/v1/verify',{'token_hash':email_token(email,'recovery'),'type':'recovery'})
check('real recovery token verified',code==200 and bool(recovery.get('access_token')))
new_password='Recovered-'+uuid.uuid4().hex
code,_=request('/auth/v1/user',{'password':new_password},recovery['access_token'],method='PUT')
check('recovered password updated',code==200)
code,_=request('/auth/v1/token?grant_type=password',{'email':email,'password':password})
check('old password denied after recovery',code==400)
code,_=request('/auth/v1/token?grant_type=password',{'email':email,'password':new_password})
check('new password login after recovery',code==200)
result={'status':'PASS','verifiedAt':datetime.datetime.now(datetime.timezone.utc).isoformat(),'cliVersion':'2.117.0','projectId':'bubrolinguo-learner-7550','checkCount':len(checks),'checks':checks,'fixtureOnly':True,'playbackEvidence':'Server assertion only; actual browser/device playback untested here','auth':'Real local Supabase Auth with Mailpit confirmation and recovery, not an external SMTP provider','accounts':'Random disposable example.invalid accounts retained in this isolated local DB; reset disposes them'}
(ROOT/'supabase/tests/provider-result.json').write_text(json.dumps(result,indent=2)+'\n')
