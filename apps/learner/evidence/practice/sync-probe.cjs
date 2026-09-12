const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const ts = require(process.cwd() + '/node_modules/typescript');
const source = fs.readFileSync('apps/learner/App.tsx', 'utf8');
const ast = ts.createSourceFile('App.tsx', source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
const app = ast.statements.find(n => ts.isFunctionDeclaration(n) && n.name?.text === 'App');
function functionText(name) {
 const node = app.body.statements.find(n => ts.isFunctionDeclaration(n) && n.name?.text === name);
 assert.ok(node, name);
 return node.getText(ast);
}
const code = ts.transpileModule(['persist','sync','startPractice','start'].map(functionText).join('\n'), {compilerOptions: {target:ts.ScriptTarget.ES2022, module:ts.ModuleKind.CommonJS}}).outputText;
const id='75500400-0000-4000-8000-000000000001';
function session(kind, sid) { return {bundle:{kind, accountId:id,sessionId:sid,media:[]},attempts:[],cursor:0,retryIds:[],completion:{eventId:sid+'-event'}}; }
function harness() {
 const context={Error, Promise, console, message:e=>e instanceof Error?e.message:String(e), identity:{current:id}, generation:{current:1}, navigationRevision:{current:0}, sessionRefs:{current:{learning:null,practice:null}}, user:{id},lang:'en',timezone:'UTC',t:{needsAuth:'auth',synced:'synced',download:'download'},activeSlot:'learning',page:'practice', saved:[], slotForKind:k=>k==='practice'?'practice':'learning', resetAnswer(){}, setNotice(){}, setCompleted(){}, validateBundle(){}, verifyCanonicalBundle:async b=>b,ensureMedia:async()=>({}),shellReady:async()=>true,loadMistakes:async()=>{},setActiveSlot(slot){context.activeSlot=slot;},setPage(page){context.page=page;},assignStored(saved,slot){context.sessionRefs.current[slot]=saved;},saveSession:async(account,value,revision,slot)=>{if((context.sessionRefs.current[slot]?.revision??0)!==revision)throw new Error('revision conflict');const saved={revision:revision+1,value};context.saved.push({slot,saved});return saved;}};
 context.supabase={auth:{getSession:async()=>({data:{session:{user:{id}}}})},rpc:async(_name,p)=>({data:{eventId:p.p_event.eventId,sessionId:p.p_event.eventId.replace('-event','')}})};
 vm.createContext(context); vm.runInContext(code,context); return context;
}
(async()=>{
 const c=harness(); c.sessionRefs.current.learning={revision:7,value:session('lesson','learning-old')};
 let finish; c.supabase.rpc=()=>new Promise(resolve=>{finish=resolve;});
 const operation=c.startPractice();
 c.navigationRevision.current++;c.setActiveSlot('learning');c.setPage('course'); // Exact nav destination effects while RPC awaits.
 finish({data:{kind:'practice',accountId:id,sessionId:'practice-new',media:[]}});await operation;
 assert.equal(c.page,'course');assert.equal(c.activeSlot,'learning');
 assert.equal(c.sessionRefs.current.practice.value.bundle.sessionId,'practice-new');
 assert.equal(c.sessionRefs.current.learning.revision,7);
 console.log('PASS: Practice download followed by Course navigation preserves Course and learning slot; Practice is saved separately.');

 const l=harness();l.sessionRefs.current.practice={revision:2,value:session('practice','practice-kept')};
 let finishLearning;l.supabase.rpc=()=>new Promise(resolve=>{finishLearning=resolve;});
 const downloadLearning=l.start('lesson');l.navigationRevision.current++;l.setActiveSlot('practice');l.setPage('practice');
 finishLearning({data:{kind:'lesson',accountId:id,sessionId:'new-learning',media:[]}});await downloadLearning;
 assert.equal(l.page,'practice');assert.equal(l.activeSlot,'practice');assert.equal(l.sessionRefs.current.practice.revision,2);assert.equal(l.sessionRefs.current.learning.value.bundle.sessionId,'new-learning');
 console.log('PASS: Learning download followed by Practice navigation preserves Practice and its saved session.');
 const s=harness();s.sessionRefs.current={learning:{revision:3,value:session('lesson','lesson')},practice:{revision:8,value:session('practice','practice')}};
 await s.sync();assert.equal(s.saved.length,2);assert.equal(s.sessionRefs.current.learning.revision,4);assert.equal(s.sessionRefs.current.practice.revision,9);
 assert.equal(s.sessionRefs.current.learning.value.bundle.sessionId,'lesson');assert.equal(s.sessionRefs.current.practice.value.bundle.sessionId,'practice');
 console.log('PASS simulated RPC/store: both outboxes independently acknowledge without changing slot identities.');
 const f=harness();f.sessionRefs.current={learning:{revision:3,value:session('lesson','lesson')},practice:{revision:8,value:session('practice','practice')}};
 const rpc=f.supabase.rpc;f.supabase.rpc=async(n,p)=>p.p_event.eventId==='lesson-event'?{error:{message:'offline'}}:rpc(n,p);
 await assert.rejects(f.sync(),/offline/);assert.equal(f.saved.length,1);assert.equal(f.saved[0].slot,'practice');assert.equal(f.sessionRefs.current.learning.revision,3);
 console.log('PASS simulated RPC/store: learning sync failure retains its outbox while Practice is still acknowledged.');
 const r=harness();r.sessionRefs.current.learning={revision:3,value:session('lesson','older')};
 const ackRpc=r.supabase.rpc;r.supabase.rpc=async(n,p)=>{const newer=session('lesson','newer-in-progress');delete newer.completion;r.sessionRefs.current.learning={revision:5,value:newer};return ackRpc(n,p);};
 await assert.rejects(r.sync(),/revision conflict/);assert.equal(r.sessionRefs.current.learning.value.bundle.sessionId,'newer-in-progress');assert.equal(r.sessionRefs.current.learning.revision,5);
 console.log('PASS simulated concurrent reload: captured-revision conflict preserves newer learning session and revision.');

})().catch(e=>{console.error(e);process.exitCode=1;});
