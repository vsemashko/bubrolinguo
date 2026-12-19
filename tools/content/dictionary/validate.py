"""Fail closed: structural validity is separate from publication acceptance."""
import argparse,hashlib,io,json,sys,unicodedata,wave
from collections import Counter
from pathlib import Path
from practice import REVIEWED_VARIANTS,fixture,validate_fixture
from media_checks import png_dimensions
ROOT=Path(__file__).resolve().parents[3]/'content/dictionary'
POS={'noun','verb','adjective','adverb','pronoun','numeral','preposition','conjunction','particle','interjection'}

def errors_for(data,media_root=ROOT):
    errors=[];blocked={}
    if not isinstance(data,dict):return ['catalogue must be an object'],blocked
    entries=data.get('entries',[])
    if not isinstance(entries,list) or any(not isinstance(e,dict) for e in entries):return ['entries must be objects in an array'],blocked
    for e in entries:
        for key in ['wordId','meaningId','lemma','sense','partOfSpeech']:
            if not isinstance(e.get(key),str):errors.append(f'{key}: must be a string')
        for key in ['meaning','example','frequency','review','media']:
            if not isinstance(e.get(key),dict):errors.append(f'{key}: must be an object')
        for key in ['packIds','acceptedAnswers']:
            if not isinstance(e.get(key),list) or any(not isinstance(x,str) or not x.strip() for x in e.get(key,[])):errors.append(f'{key}: must be nonempty strings in an array')
        if not isinstance(e.get('forms'),list) or any(not isinstance(x,dict) or any(not isinstance(x.get(k),str) or not x[k].strip() for k in ['label','value']) for x in e.get('forms',[])):errors.append('forms: labels and values must be nonempty strings')
        if isinstance(e.get('media'),dict) and any(e['media'].get(k) is not None and not isinstance(e['media'][k],str) for k in ['audioId','illustrationId']):errors.append('media references must be string or null')
    packs=data.get('packs',[])
    if not isinstance(packs,list) or any(not isinstance(p,dict) or not isinstance(p.get('packId'),str) or not isinstance(p.get('meaningIds'),list) or any(not isinstance(x,str) for x in p['meaningIds']) for p in packs):errors.append('packs: invalid shape')
    manifest=data.get('mediaManifest',[])
    if not isinstance(manifest,list) or any(not isinstance(m,dict) or not isinstance(m.get('mediaId'),str) for m in manifest):errors.append('mediaManifest: invalid shape')
    if errors:return errors,blocked
    for m in manifest:
        if not isinstance(m.get('path'),str) or not m['path']:errors.append('media path must be a nonempty string')
        if m.get('kind') not in ['audio','illustration']:errors.append('media kind must be audio or illustration')
        if m.get('kind')=='audio' and (type(m.get('durationSeconds')) not in [int,float] or not 0.1<=m['durationSeconds']<=10):errors.append('audio duration must be numeric and within bounds')
    if errors:return errors,blocked
    media_ids=[m['mediaId'] for m in manifest]
    if len(set(media_ids))!=len(media_ids):errors.append('duplicate mediaId')
    if not entries:errors.append('entries must not be empty')
    for key in ['wordId','meaningId','lemma']:
        values=[e.get(key) for e in entries]
        if any(not isinstance(v,str) or not v.strip() for v in values):errors.append(f'{key}: missing value')
        if len(set(values))!=len(values):errors.append(f'{key}: duplicate')
    mids={e.get('meaningId') for e in entries};packs=data.get('packs',[])
    packmap={p.get('packId'):p for p in packs}
    if len(packmap)!=len(packs):errors.append('duplicate packId')
    for p in packs:
        ids=p.get('meaningIds',[])
        if len(set(ids))!=len(ids) or set(ids)-mids:errors.append(f"{p.get('packId')}: duplicate or dangling meaning IDs")
    if set(packmap.get('pl-common',{}).get('meaningIds',[]))!=mids:errors.append('common pack must contain every meaning once')
    for e in entries:
        mid=e.get('meaningId','missing');reasons=[]
        if e.get('partOfSpeech') not in POS:errors.append(f'{mid}: invalid part of speech')
        for field,languages in [('meaning',('en','ru')),('example',('pl','en','ru'))]:
            for lang in languages:
                value=e.get(field,{}).get(lang)
                if not isinstance(value,str) or not value.strip():errors.append(f'{mid}: missing {field}.{lang}')
                elif unicodedata.normalize('NFC',value)!=value:errors.append(f'{mid}: non-NFC {field}.{lang}')
        if not e.get('forms') or any(not f.get('label') or not f.get('value') for f in e.get('forms',[])):errors.append(f'{mid}: empty forms')
        if e.get('acceptedAnswers')!=[e.get('lemma')]+REVIEWED_VARIANTS.get(e.get('lemma'),[]):errors.append(f'{mid}: non-dictionary target or unreviewed variant')
        if len(set(e.get('packIds',[])))!=len(e.get('packIds',[])):errors.append(f'{mid}: repeated pack membership')
        for p in e.get('packIds',[]):
            if p not in packmap or mid not in packmap[p]['meaningIds']:errors.append(f'{mid}: missing reciprocal pack {p}')
        for p in packs:
            if mid in p['meaningIds'] and p['packId'] not in e.get('packIds',[]):errors.append(f'{mid}: extra reciprocal pack membership')
        if not e.get('frequency',{}).get('sourceRows'):reasons.append('frequency-not-evidenced')
        review=e.get('review',{})
        for field in ['language','visual','audio','human']:
            if review.get(field)!='PASS':reasons.append(f'{field}-review-pending')
            elif not review.get(field+'Evidence'):reasons.append(f'{field}-review-evidence-missing')
        if review.get('flags'):reasons.append('unresolved-flags')
        media=e.get('media',{})
        manifest=data.get('mediaManifest',[]);by_id={m.get('mediaId'):m for m in manifest}
        for kind in ['illustration','audio']:
            asset=by_id.get(media.get(kind+'Id'))
            if not asset:reasons.append(f'{kind}-missing');continue
            if asset.get('kind')!=kind:errors.append(f'{mid}: media kind mismatch');continue
            path=(media_root/asset.get('path','')).resolve()
            if not path.is_relative_to(media_root.resolve()):errors.append(f'{mid}: media path escapes root');continue
            if not path.is_file():errors.append(f'{mid}: media file absent');continue
            raw=path.read_bytes()
            if kind=='audio':
                if asset.get('mimeType')!='audio/wav':errors.append(f'{mid}: unsupported sample audio MIME')
                else:
                    try:
                        with wave.open(io.BytesIO(raw)) as wav:
                            duration=wav.getnframes()/wav.getframerate()
                            if wav.getnchannels()!=1 or not 0.1<=duration<=10:errors.append(f'{mid}: audio duration/channels invalid')
                            if abs(duration-asset.get('durationSeconds',-1))>0.01:errors.append(f'{mid}: audio duration metadata mismatch')
                            if not any(wav.readframes(wav.getnframes())):errors.append(f'{mid}: silent audio')
                    except (wave.Error,EOFError):errors.append(f'{mid}: invalid audio encoding')
                if not asset.get('author') or not asset.get('licenseUrl') or not asset.get('sourceUrl'):errors.append(f'{mid}: audio provenance missing')
            if kind=='illustration':
                if asset.get('mimeType')!='image/png':errors.append(f'{mid}: unsupported illustration MIME')
                else:
                    try:
                        width,height=png_dimensions(raw)
                        if (width,height)!=(asset.get('width'),asset.get('height')):errors.append(f'{mid}: image dimension metadata mismatch')
                    except ValueError as exc:errors.append(f'{mid}: {exc}')
            if hashlib.sha256(raw).hexdigest()!=asset.get('sha256') or len(raw)!=asset.get('bytes'):errors.append(f'{mid}: media checksum/size mismatch')
            if asset.get('rightsStatus')!='PASS' or asset.get('qualityStatus')!='PASS' or not asset.get('rightsEvidence') or not asset.get('qualityEvidence'):reasons.append(f'{kind}-unverified')
        for lang in ('en','ru'):
            try:errors.extend(f'{mid}: {x}' for x in validate_fixture(e,fixture(e,lang)))
            except (KeyError,TypeError,ValueError) as ex:errors.append(f'{mid}: invalid practice metadata: {ex}')
        if reasons:blocked[mid]=reasons
    return errors,blocked

def main():
    parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('--input',type=Path,default=ROOT/'sample/entries.json');parser.add_argument('--release',action='store_true');parser.add_argument('--report',type=Path);args=parser.parse_args()
    raw=args.input.read_bytes()
    try:
        data=json.loads(raw);errors,blocked=errors_for(data)
    except json.JSONDecodeError:
        data={};errors=['invalid JSON'];blocked={}
    if not isinstance(data,dict):data={}
    authored=len(data['entries']) if isinstance(data.get('entries'),list) else 0
    accepted=0 if errors else authored-len(blocked)
    release_ready=not errors and not blocked and accepted>=500 and data.get('status')=='RELEASE'
    report={'candidateSha256':hashlib.sha256(raw).hexdigest(),'schemaVersion':data.get('schemaVersion'),'contentVersion':data.get('contentVersion'),'structure':'FAIL' if errors else 'PASS','release':'PASS' if release_ready else ('FAIL' if errors else 'BLOCKED'),'targetCount':500,'authoredCount':authored,'acceptedCount':accepted,'remainingToAcceptance':500-accepted,'errors':errors,'blockedEntries':blocked}
    if args.report:args.report.write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
    print(json.dumps({k:v for k,v in report.items() if k!='blockedEntries'},ensure_ascii=False))
    return 1 if errors else 2 if args.release and not release_ready else 0
if __name__=='__main__':sys.exit(main())
