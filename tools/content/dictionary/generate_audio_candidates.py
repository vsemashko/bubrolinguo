"""Bounded, local-only word-audio candidates for private evaluation; no publishing."""
import argparse,hashlib,json,os,time,wave
from pathlib import Path
from audio_checks import inspect_wav

def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('--input',type=Path,required=True);p.add_argument('--model',type=Path,required=True);p.add_argument('--output',type=Path,required=True);p.add_argument('--start',type=int,required=True);p.add_argument('--count',type=int,default=100);p.add_argument('--candidate-only',action='store_true',required=True);a=p.parse_args()
    if not 1<=a.count<=100 or not 1<=a.start<=500 or a.start+a.count-1>500:raise ValueError('batch must be at most100 of500')
    a.input=a.input.resolve();a.model=a.model.resolve();a.output=a.output.resolve();data=json.loads(a.input.read_text());entries=[e for e in data['entries'] if a.start<=e['selectionNumber']<a.start+a.count]
    if len(entries)!=a.count:raise ValueError('missing assigned entries')
    if any(e['sourceReview']['verdict']!='PASS' for e in entries):raise ValueError('source language reviews required before full candidate generation')
    a.output.mkdir(parents=True,exist_ok=True)
    paths={e['selectionNumber']:a.output/f"word-{e['selectionNumber']:03d}.wav" for e in entries}
    if any(path.exists() for path in paths.values()):raise ValueError('refusing overwrite; use a versioned candidate directory')
    os.chdir(a.model.parent)
    import onnxruntime
    onnxruntime.disable_telemetry_events()
    from piper import PiperVoice,SynthesisConfig
    voice=PiperVoice.load(a.model);result=[];started=time.monotonic()
    for e in entries:
        path=paths[e['selectionNumber']];text=e['lemma']+'.';length=1.8 if len(e['lemma'])==1 else 1.0
        config=SynthesisConfig(length_scale=length,noise_scale=0.667,noise_w_scale=0.8)
        with wave.open(str(path),'wb') as wav:voice.synthesize_wav(text,wav,config)
        row={'selectionNumber':e['selectionNumber'],'lemma':e['lemma'],'path':str(path),'spokenInput':text,'lengthScale':length,'voice':'pl_PL-gosia-medium','status':'PRIVATE_EVALUATION_CANDIDATE','pronunciationReview':'PENDING','distributionRights':'UNRESOLVED','flags':[]}
        try:row.update(inspect_wav(path.read_bytes()));row['technicalStatus']='PASS'
        except ValueError as exc:row['technicalStatus']='FAIL';row['flags'].append(str(exc))
        if len(e['lemma'])<=2 and e['partOfSpeech'] in ('preposition','conjunction','particle'):row['flags'].append('Listen for isolated function-word pronunciation versus letter name; context-dependent assimilation is not represented.')
        result.append(row)
    manifest={'version':'local-word-audio-candidates-0.1','sourceContentVersion':data['contentVersion'],'sourceSha256':hashlib.sha256(a.input.read_bytes()).hexdigest(),'modelSha256':hashlib.sha256(a.model.read_bytes()).hexdigest(),'configSha256':hashlib.sha256(Path(str(a.model)+'.json').read_bytes()).hexdigest(),'voice':'pl_PL-gosia-medium','piperVersion':'1.8.0','parameters':{'noiseScale':0.667,'noiseWScale':0.8,'terminalPunctuation':'.'},'candidateOnly':True,'start':a.start,'count':a.count,'elapsedSeconds':time.monotonic()-started,'entries':result}
    (a.output/f'manifest-{a.start:03d}-{a.start+a.count-1:03d}.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
    failures=[e['lemma'] for e in result if e['technicalStatus']!='PASS'];print(json.dumps({'count':len(result),'technicalFailures':failures,'seconds':round(manifest['elapsedSeconds'],2),'bytes':sum(e.get('bytes',0) for e in result)}));return 1 if failures else 0
if __name__=='__main__':raise SystemExit(main())
