"""Bind each word to a captured file; independent review is keyed by word AND hash."""
import hashlib,json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[3]/'content/dictionary'

def main():
    catalogue=json.loads((ROOT/'source/catalogue-500.editorial.json').read_text());word_numbers={e['lemma']:e['selectionNumber'] for e in catalogue['entries']};candidates={};reviews={}
    def reviewed(lemma,path,sha,status,score,evidence):
        reviews[(lemma,sha)]={'status':status,'score':score,'evidence':evidence,'reviewedPath':path}
    water=json.loads((ROOT/'evidence/word-media-review-01.json').read_text())['illustration']
    reviewed('woda','content/dictionary/'+water['path'].removeprefix('content/dictionary/'),water['sha256'],'PASS',water['visualVerdict']['score'],'evidence/word-media-review-01.json')
    house=json.loads((ROOT/'evidence/word-media-review-02.json').read_text())['illustration'];h=house['assets'][0]
    reviewed('dom',h['path'],h['sha256'],'PASS',house['visualVerdict']['score'],'evidence/word-media-review-02.json')
    milk=json.loads((ROOT/'evidence/art-light-qualification-review.json').read_text());m=milk['original']
    reviewed('mleko',m['path'],m['sha256'],milk['status'],milk['visualVerdict']['score'],'evidence/art-light-qualification-review.json')
    for name in ['word-media-review-03.json','word-media-review-04.json','word-media-review-06.json']:
        report=json.loads((ROOT/'evidence'/name).read_text());visuals=report.get('illustrations',{});rows=report.get('entries',visuals if isinstance(visuals,list) else visuals.get('entries',[]))
        for row in rows:
            original=row['original'];reviewed(row['lemma'],original['path'],original['sha256'],row['status'],row['visualVerdict']['score'],'evidence/'+name)
    for lemma,filename in [('woda','woda-v1.png'),('dom','dom-v1.png')]:candidates[lemma]={'lemma':lemma,'ownedPath':'content/dictionary/media/illustrations/'+filename}
    light=json.loads((ROOT/'evidence/art-light-qualification.json').read_text());candidates['mleko']=light
    for p in sorted((ROOT/'evidence').glob('art-batch-*-generation.json')):
        d=json.loads(p.read_text())
        if d.get('status','').startswith('QUARANTINED'):continue
        for e in d.get('entries',[]):candidates[e['lemma']]=e|{'generationEvidence':str(p.relative_to(ROOT))}
    for p in sorted((ROOT/'evidence').glob('art-direct-*/*.json')):
        e=json.loads(p.read_text());candidates[e['lemma']]=e|{'generationEvidence':str(p.relative_to(ROOT))}
    rows=[]
    for lemma,e in candidates.items():
        if lemma not in word_numbers:raise ValueError('image lemma not in catalogue')
        path=(ROOT.parents[1]/e['ownedPath']).resolve();relative=path.relative_to(ROOT.resolve());raw=path.read_bytes();sha=hashlib.sha256(raw).hexdigest()
        if e.get('SHA256',e.get('sha256',sha))!=sha:raise ValueError('image manifest hash mismatch')
        review=reviews.get((lemma,sha),{'status':'PENDING_INDEPENDENT_REVIEW','score':None,'evidence':None})
        rows.append({'lemma':lemma,'selectionNumber':word_numbers[lemma],'path':str(relative),'sha256':sha,'bytes':len(raw),'visualReview':review,'generationEvidence':e.get('generationEvidence'),'captureMethod':e.get('captureMethod',e.get('associationMethod','see generation evidence'))})
    rows.sort(key=lambda e:e['selectionNumber']);counts={}
    for e in rows:counts[e['visualReview']['status']]=counts.get(e['visualReview']['status'],0)+1
    result={'version':'visual-word-registry-0.1','wordCount':len(rows),'missingWordCount':500-len(rows),'counts':counts,'entries':rows,'note':'One current file per lemma. Quarantined manifests and duplicate historical files never inflate word coverage. Review binds lemma+filehash, not filehash alone.'}
    (ROOT/'source/visual-registry.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n');print(json.dumps({'words':len(rows),'missing':500-len(rows),'counts':counts}))
if __name__=='__main__':main()
