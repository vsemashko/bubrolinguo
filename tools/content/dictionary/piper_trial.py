"""Approved isolated local Piper trial. Does not publish or approve speech quality."""
import argparse,hashlib,json,os,time,wave
from pathlib import Path

def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('--model',type=Path,required=True);p.add_argument('--input',type=Path,required=True);p.add_argument('--output',type=Path,required=True);p.add_argument('--limit',type=int,default=24);a=p.parse_args()
    if not 1<=a.limit<=24:raise ValueError('trial bound is1..24 words, not bulk production')
    # Keep dependency runtime/session artifacts out of the repository root.
    a.model=a.model.resolve();a.input=a.input.resolve();a.output=a.output.resolve()
    os.chdir(a.model.parent)
    # Dependencies only in the explicitly approved isolated environment.
    import onnxruntime
    onnxruntime.disable_telemetry_events()
    from piper import PiperVoice,SynthesisConfig
    data=json.loads(a.input.read_text());entries=data['entries'][:a.limit]
    voice=PiperVoice.load(a.model);config=SynthesisConfig(length_scale=1.0,noise_scale=0.667,noise_w_scale=0.8)
    a.output.mkdir(parents=True,exist_ok=True);report=[];started=time.monotonic()
    for e in entries:
        name=e.get('wordId',f"selection-{e['selectionNumber']:03d}" if 'selectionNumber' in e else e['lemma'])+'.wav';path=a.output/name
        if path.exists():raise ValueError(f'refusing to overwrite {path}')
        spoken=e['lemma']+'.'
        chosen_config=SynthesisConfig(length_scale=1.8,noise_scale=0.667,noise_w_scale=0.8) if len(e['lemma'])==1 else config
        with wave.open(str(path),'wb') as f:voice.synthesize_wav(spoken,f,chosen_config)
        with wave.open(str(path)) as f:
            frames=f.getnframes();rate=f.getframerate();width=f.getsampwidth();channels=f.getnchannels();pcm=f.readframes(frames)
        if not pcm or not any(pcm) or channels!=1 or width!=2 or not 0.1<=frames/rate<=10:raise ValueError(f'invalid PCM: {path}')
        report.append({'lemma':e['lemma'],'spokenInput':spoken,'lengthScale':chosen_config.length_scale,'path':str(path),'sha256':hashlib.sha256(path.read_bytes()).hexdigest(),'bytes':path.stat().st_size,'durationSeconds':frames/rate,'sampleRate':rate,'channels':channels,'technicalStatus':'PASS','pronunciationStatus':'PENDING_HUMAN_LISTEN','rightsStatus':'PENDING_MODEL_LINEAGE_CLARIFICATION'})
    result={'version':'piper-local-trial-0.1','voice':'pl_PL-gosia-medium','modelSha256':hashlib.sha256(a.model.read_bytes()).hexdigest(),'count':len(report),'elapsedSeconds':round(time.monotonic()-started,3),'parameters':{'lengthScale':1.0,'noiseScale':0.667,'noiseWScale':0.8},'entries':report,'publishable':False}
    (a.output/'manifest.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n');print(json.dumps({'count':len(report),'seconds':result['elapsedSeconds'],'bytes':sum(e['bytes'] for e in report),'technicalStatus':'PASS','pronunciation':'PENDING_HUMAN_LISTEN'}))
if __name__=='__main__':main()
