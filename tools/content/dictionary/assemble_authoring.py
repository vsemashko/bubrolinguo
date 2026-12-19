"""Assemble versioned editorial source, packs and queues; no canonical app IDs."""
import argparse,hashlib,json
from pathlib import Path
from validate_authoring import ROOT,records,check
from review_queue import select

TOPICS={
'people':('People and family','Люди и семья'),'relations':('Relations and connectors','Связи и отношения'),'social':('Social essentials','Общение'),
'verbs-basic':('Core verbs','Основные глаголы'),'verbs-daily':('Daily actions','Повседневные действия'),'verbs-movement':('Movement','Движение'),'verbs-home':('Actions at home','Действия дома'),
'home':('Home','Дом'),'food':('Food and drink','Еда и напитки'),'travel':('Places and travel','Места и путешествия'),'work-study':('Work and study','Работа и учёба'),'nature':('Nature and animals','Природа и животные'),
'body-health':('Body and health','Тело и здоровье'),'clothes':('Clothes','Одежда'),'time':('Time','Время'),'numbers':('Numbers and quantities','Числа и количества'),'qualities':('Qualities and descriptions','Качества и описания'),'adverbs':('When, where and how','Когда, где и как'),'society':('Everyday concepts','Повседневные понятия')}
EXTRA={
'food':{'pić','jeść','gotować','kupować','kupić','płacić','zapłacić','woda','kawa','herbata','szklanka','kubek','restauracja','kawiarnia'},
'home':{'mieszkać','myć','myć się','sprzątać','prać','spać','wstawać','otwierać','otworzyć','zamykać','zamknąć','siedzieć','leżeć'},
'work-study':{'pracować','uczyć się','uczyć','czytać','pisać','rozumieć','wiedzieć','znać','pytać','odpowiadać'},
'travel':{'iść','chodzić','jechać','jeździć','przyjść','przyjechać','wracać','wrócić','wyjść','wejść','bilet','pieniądz','karta','konto','telefon'},
'people':{'lubić','kochać','pomagać','spotykać','spotkać','mówić','powiedzieć','prosić','dziękować','przepraszać'},
'body-health':{'bać się','czuć','odpoczywać','spać','pić','jeść','myć się','zdrowie','woda'},
'time':{'zawsze','często','czasem','nigdy','dzisiaj','wczoraj','jutro','teraz','potem','wcześnie','późno','zaczynać','zacząć','kończyć','skończyć'},
'numbers':{'dużo','mało','trochę'}}

def current_review(e,batch,batch_hash):
    start=(e['selectionNumber']-1)//100*100+1;end=start+99
    reports=sorted((ROOT/'evidence').glob(f'language-batch-{start:03d}-{end:03d}-r*.json'),key=lambda p:int(p.stem.rsplit('-r',1)[1]),reverse=True)
    for path in reports:
        review=json.loads(path.read_text());source_hash=review.get('fileSHA256',review.get('candidateSHA',review.get('candidateSha256')))
        row=next((r for r in review.get('entries',[]) if r['selectionNumber']==e['selectionNumber']),None)
        if not row:continue
        snapshot=ROOT/'evidence/candidate-snapshots'/f'{source_hash}.json'
        unchanged=batch_hash==source_hash
        if not unchanged and snapshot.exists() and hashlib.sha256(snapshot.read_bytes()).hexdigest()==source_hash:
            original=next((x for x in records(snapshot) if x['selectionNumber']==e['selectionNumber']),None);unchanged=original==e
        if unchanged:return {'verdict':row['verdict'],'evidence':str(path.relative_to(ROOT)),'evaluatedBatchSha256':source_hash,'recordUnchangedSinceReview':True,'findings':row.get('findings',[]),'advisories':row.get('advisories',[])}
    if reports:return {'verdict':'REPAIRED_AWAITING_RETEST','evidence':str(reports[0].relative_to(ROOT)),'recordUnchangedSinceReview':False}
    return {'verdict':'NOT_REVIEWED','evidence':None}

def main():
    selection=json.loads((ROOT/'source/selection-500.json').read_text());by_selection={e['selectionNumber']:e for e in selection['entries']};files=sorted((ROOT/'source/authoring').glob('batch-*.json'));entries=[];queue_population=[]
    for path in files:
        batch=records(path);digest=hashlib.sha256(path.read_bytes()).hexdigest()
        for e in batch:
            item=dict(e);item['selectionEvidence']=by_selection[e['selectionNumber']];item['sourceReview']=current_review(e,batch,digest)
            item['topicKeys']=sorted({e['topic']}|{t for t,words in EXTRA.items() if e['lemma'] in words})
            item['answerEvidencePolicy']={'canonical':e['lemma'],'accepted':e['acceptedAnswers'],'equivalentIsLinguisticallyCorrect':True,'equivalentDemonstratesTargetRecall':False,'storeActualAnswer':True,'separateRecognitionAndRecall':True}
            item['practiceEligibility']={'dictionaryTyping':True,'flashcard':True,'recognitionFourOptions':True,'translationTypeOrReveal':True,'shuffledLetters':len(set(e['lemma']))>1,'letterIneligibilityReason':None if len(set(e['lemma']))>1 else 'single distinct character cannot form a meaningful shuffle'}
            item['mediaState']={'illustration':'MISSING_OR_NOT_ADOPTED','wordAudio':'MISSING_OR_NOT_APPROVED'}
            entries.append(item)
            queue_population.append({'lemma':e['lemma'],'partOfSpeech':e['partOfSpeech'],'packIds':['pl-common']+['pl-'+t for t in item['topicKeys']],'frequency':{'rank':min((r['sourceRank'] for r in item['selectionEvidence']['frequencyRows']),default=None)},'review':{'flags':e['uncertaintyFlags']+(['independent-review-advisory-for-human'] if item['sourceReview'].get('findings') or item['sourceReview'].get('advisories') else [])+(['independent-language-findings-await-retest'] if item['sourceReview']['verdict'] in ['FAIL','BLOCKED','REPAIRED_AWAITING_RETEST'] else [])},'pendingGates':['human-review','media-production-and-review']+([] if item['sourceReview']['verdict']=='PASS' else ['independent-language-review'])})
    entries.sort(key=lambda e:e['selectionNumber']);errors=check(entries,selection['entries'])
    if errors or len(entries)!=500:raise ValueError(errors or 'requires500 entries')
    packs=[{'key':'common','title':{'en':'Common Polish words','ru':'Частые польские слова'},'members':[e['selectionNumber'] for e in entries]}]
    for topic,(en,ru) in TOPICS.items():packs.append({'key':topic,'title':{'en':en,'ru':ru},'members':[e['selectionNumber'] for e in entries if topic in e['topicKeys']]})
    audio_file=ROOT/'source/media-candidates-500.json'
    visual_file=ROOT/'source/visual-registry.json'
    audio_by={a['selectionNumber']:a for a in json.loads(audio_file.read_text())['audios']} if audio_file.exists() else {}
    visual_by={a['lemma']:a for a in json.loads(visual_file.read_text())['entries']} if visual_file.exists() else {}
    for e in entries:
        audio=audio_by.get(e['selectionNumber']);visual=visual_by.get(e['lemma'])
        if audio and audio['lemma']!=e['lemma']:raise ValueError('audio identity mismatch')
        e['mediaState']={'wordAudio':{'presence':'PRESENT' if audio else 'MISSING','technicalReview':audio.get('technicalStatus') if audio else None,'pronunciationReview':audio.get('pronunciationReview') if audio else None,'distributionRights':audio.get('distributionRights') if audio else None},'illustration':{'presence':'PRESENT' if visual else 'MISSING','visualReview':visual['visualReview']['status'] if visual else None}}
        e['mediaRiskFlags']=(audio.get('flags',[]) if audio else [])+(['Illustration requires style revision before acceptance.'] if visual and visual['visualReview']['status'] in ['REVISE','FAIL'] else [])
        e['mediaCandidateRefs']={'audio':{k:audio[k] for k in ['path','sha256','bytes','mimeType']} if audio else None,'illustration':{k:visual[k] for k in ['path','sha256','bytes']} if visual else None}
    media_flags={e['lemma']:e['mediaRiskFlags'] for e in entries}
    for row in queue_population:row['review']['flags']=list(dict.fromkeys(row['review']['flags']+media_flags[row['lemma']]))
    out={'schemaVersion':'dictionary-editorial-source-0.1','contentVersion':'editorial-500-0.6.0','status':'DRAFT_EDITORIAL_SOURCE_NOT_CANONICAL_APP_IMPORT','targetLanguage':'pl','sourceLanguages':['en','ru'],'count':500,'acceptedCount':0,'identityNotice':'selectionNumber is editorial ordering only; final stable word/meaning IDs await app contract. No history may use selectionNumber.','entries':entries,'packProposals':packs}
    (ROOT/'source/catalogue-500.editorial.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n')
    q=select(queue_population);q['scope']='500 fully authored textual entries; media pending';q['candidateSha256']=hashlib.sha256((ROOT/'source/catalogue-500.editorial.json').read_bytes()).hexdigest();q['humanStatus']='NOT_STARTED';q['note']+=' Generic pending workflow gates are tracked separately from substantive flags; this does not waive any language/media release check.';(ROOT/'evidence/human-queue-500-editorial.json').write_text(json.dumps(q,ensure_ascii=False,indent=2)+'\n')
    counts={}
    for e in entries:counts[e['sourceReview']['verdict']]=counts.get(e['sourceReview']['verdict'],0)+1
    print(json.dumps({'entries':len(entries),'packs':len(packs),'memberships':sum(len(p['members']) for p in packs),'reviewStates':counts,'humanSample':q['sampleCount'],'allFlagged':len(q['allFlagged'])}))
if __name__=='__main__':main()
