"""Content-side practice fixtures; the application owns grading and scheduling."""
import hashlib,random,re,unicodedata
from collections import Counter

# Bounded sample oracle: add variants only after an independent language review.
# Confirmed by language-review-02 and WSJP https://wsjp.pl/haslo/podglad/26978/dzisiaj/5086150/danego-dnia.
REVIEWED_VARIANTS={'dzisiaj':['dziś']}
POLISH_MARKS=str.maketrans('ąćęłńóśźż','acelnoszz')
DISTRACTORS={
'dom':['sklep','szkoła','pokój'],'woda':['mleko','sok','herbata'],'kot':['pies','koń','ptak'],'pies':['kot','koń','ptak'],
'dziecko':['kobieta','mężczyzna','rodzina'],'człowiek':['zwierzę','roślina','rzecz'],'dzień':['noc','tydzień','rok'],'ręka':['noga','głowa','oko'],
'iść':['jechać','stać','siedzieć'],'pić':['jeść','gotować','kupować'],'mieć':['chcieć','dać','brać'],'być':['mieć','robić','widzieć'],
'uczyć się':['uczyć','pracować','odpoczywać'],'dobry':['zły','nowy','stary'],'mały':['duży','nowy','stary'],
'dobrze':['źle','szybko','wolno'],'dzisiaj':['wczoraj','jutro','zawsze'],'ja':['ty','on','my'],'jeden':['dwa','trzy','cztery'],
'pod':['nad','przed','za'],'i':['albo','ale','bo'],'nie':['tak','już','też'],'cześć':['dobranoc','dziękuję','przepraszam'],'praca':['odpoczynek','zabawa','sen']}

def canonical(text):
    return re.sub(r'\s+',' ',unicodedata.normalize('NFC',text).strip().casefold())

def accepts_missing_marks(answer,target):
    """Directional omission only: wrong/extra Polish marks never gain acceptance."""
    answer,target=canonical(answer),canonical(target)
    return len(answer)==len(target) and all(a==t or a==t.translate(POLISH_MARKS) for a,t in zip(answer,target))

def shuffled_letters(target,seed):
    chars=list(unicodedata.normalize('NFC',target))
    rng=random.Random(seed)
    for _ in range(20):
        rng.shuffle(chars)
        if ''.join(chars)!=target:return chars
    if len(set(chars))>1:
        return chars[1:]+chars[:1]
    return chars

def fixture(entry,language,seed=1):
    if language not in ('en','ru'):raise ValueError('unsupported source language')
    target=entry['lemma'];mid=entry['meaningId']
    options=[target]+DISTRACTORS[target]
    random.Random(seed).shuffle(options)
    return {'meaningId':mid,'sourceLanguage':language,
      'dictionaryRecall':{'prompt':entry['meaning'][language],'acceptedAnswers':entry['acceptedAnswers'],'targetKind':'dictionary-form'},
      'letters':{'tiles':shuffled_letters(target,seed),'answer':target,'spaceIsTile':True,'evidence':'aided-reconstruction'},
      'recognition':{'prompt':entry['meaning'][language],'options':options,'answer':target,'evidence':'recognition'},
      'translationRecall':{'beforeReveal':{'prompt':entry['meaning'][language],'actions':['type','reveal']},'afterReveal':{'answer':target,'selfRatings':['again','hard','good','easy']},'evidenceFields':['exerciseType','typedAnswer','hintsUsed','revealed','selfRating','correct','contentVersion','answerPolicyVersion','meaningId','eventId']},
      'flashcard':{'front':entry['meaning'][language],'back':entry['lemma'],'evidence':'exposure-unless-rated'}}

def validate_fixture(entry,value):
    errors=[];target=entry['lemma']
    if Counter(value['letters']['tiles'])!=Counter(target):errors.append('letters changed target multiset')
    choices=value['recognition']['options']
    if len(choices)!=4 or len({canonical(x) for x in choices})!=4 or choices.count(target)!=1:errors.append('recognition must have four distinct options and one target')
    if any(x!=target and accepts_missing_marks(x,target) for x in choices):errors.append('recognition ambiguous after tolerated normalization')
    if set(value['translationRecall']['beforeReveal'])!={'prompt','actions'}:errors.append('recall front leaks extra content')
    if value['dictionaryRecall']['acceptedAnswers']!=[target]+REVIEWED_VARIANTS.get(target,[]):errors.append('dictionary recall must use reviewed dictionary targets')
    lang=value.get('sourceLanguage')
    if lang not in ('en','ru') or value['translationRecall']['beforeReveal'].get('prompt')!=entry['meaning'].get(lang):errors.append('recall front prompt differs from source meaning')
    if value['translationRecall']['beforeReveal'].get('actions')!=['type','reveal']:errors.append('recall requires type and reveal actions')
    if value['translationRecall']['afterReveal'].get('selfRatings')!=['again','hard','good','easy']:errors.append('recall requires self-rating choices')
    return errors
