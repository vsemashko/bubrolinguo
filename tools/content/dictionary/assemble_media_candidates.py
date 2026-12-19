"""Join actual dictionary media to editorial records, preserving every acceptance gate."""
import hashlib,json
from pathlib import Path
from audio_checks import inspect_wav
ROOT=Path(__file__).resolve().parents[3]/'content/dictionary'

def main():
    catalogue=json.loads((ROOT/'source/catalogue-500.editorial.json').read_text());entries={e['selectionNumber']:e for e in catalogue['entries']};audios=[];images=[]
    for p in sorted((ROOT/'media/audio/candidates-500-v1').glob('manifest-*.json')):
        manifest=json.loads(p.read_text())
        for a in manifest['entries']:
            n=a['selectionNumber'];path=Path(a['path']).resolve()
            if n not in entries or a['lemma']!=entries[n]['lemma']:raise ValueError('audio/word mismatch')
            relative=path.relative_to(ROOT.resolve());metrics=inspect_wav(path.read_bytes())
            if any(metrics[k]!=a[k] for k in ['sha256','bytes','frames']):raise ValueError('audio hash/size/frame mismatch')
            audios.append({'selectionNumber':n,'lemma':a['lemma'],'mediaKey':'sha256:'+a['sha256'],'path':str(relative),'mimeType':'audio/wav',**metrics,'technicalStatus':'PASS','pronunciationReview':a['pronunciationReview'],'distributionRights':a['distributionRights'],'flags':a['flags'],'provenance':{'voice':manifest['voice'],'piperVersion':manifest['piperVersion'],'modelSha256':manifest['modelSha256'],'configSha256':manifest['configSha256'],'spokenInput':a['spokenInput'],'lengthScale':a['lengthScale'],'parameters':manifest['parameters']}})
    if len(audios)!=500 or len({a['selectionNumber'] for a in audios})!=500:raise ValueError('needs exactly500 distinct actual word audios')
    registry=json.loads((ROOT/'source/visual-registry.json').read_text())
    images=registry['entries']
    for item in images:
        path=(ROOT/item['path']).resolve();path.relative_to(ROOT.resolve())
        if hashlib.sha256(path.read_bytes()).hexdigest()!=item['sha256']:raise ValueError('visual registry checksum mismatch')
    out={'schemaVersion':'dictionary-media-candidates-0.1','version':'media-500-0.3.0','editorialVersion':catalogue['contentVersion'],'candidateOnly':True,'publishable':False,'audioCount':len(audios),'imageCount':len(images),'audios':sorted(audios,key=lambda x:x['selectionNumber']),'images':images,'notes':['Presence and technical integrity are distinct from pronunciation, visual and human approval.','Media keys are content hashes; selection numbers are editorial mappings, never learner history identities.','Local Gosia output candidates do not assert distribution clearance.']}
    (ROOT/'source/media-candidates-500.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n')
    print(json.dumps({'audioCount':len(audios),'imageCount':len(images),'audioBytes':sum(a['bytes'] for a in audios),'audioTechnical':'PASS','publishable':False}))
if __name__=='__main__':main()
