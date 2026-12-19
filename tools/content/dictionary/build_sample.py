"""Authoring sample only. No media or review status is fabricated."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3] / 'content/dictionary'
# lemma | POS | sense | EN | RU | forms (label=value;...) | PL example | EN example | RU example | topic | visual brief
DATA = '''dom|noun|house|house|дом|gender=masculine inanimate;genitive singular=domu;nominative plural=domy|Nasz dom ma mały ogród.|Our house has a small garden.|У нашего дома маленький сад.|home|A small detached house with a doorway, windows and a garden; no words.
woda|noun|water|water|вода|gender=feminine;genitive singular=wody;accusative singular=wodę|Piję wodę po spacerze.|I drink water after a walk.|Я пью воду после прогулки.|food|A clear glass being filled with water from a jug, clearly distinct from milk.
kot|noun|cat|cat|кот; кошка|gender=masculine animate;genitive singular=kota;nominative plural=koty|Kot śpi na kanapie.|The cat is sleeping on the sofa.|Кот спит на диване.|animals|A curled-up cat on a sofa, ears and tail clearly visible.
pies|noun|dog|dog|собака|gender=masculine animate;genitive singular=psa;nominative plural=psy|Pies czeka przy drzwiach.|The dog is waiting by the door.|Собака ждёт у двери.|animals|A friendly dog waiting beside a closed door.
dziecko|noun|child|child|ребёнок|gender=neuter;genitive singular=dziecka;nominative plural=dzieci|Dziecko rysuje dom.|The child is drawing a house.|Ребёнок рисует дом.|people|A child with crayons drawing a simple house on paper.
człowiek|noun|person|person; human being|человек|gender=masculine personal;genitive singular=człowieka;nominative plural=ludzie|Każdy człowiek potrzebuje odpoczynku.|Every person needs rest.|Каждому человеку нужен отдых.|people|Several diverse adult people taking a rest in a park; no one singled out as the default human.
dzień|noun|day|day|день|gender=masculine inanimate;genitive singular=dnia;nominative plural=dni|Dziś jest piękny dzień.|Today is a beautiful day.|Сегодня прекрасный день.|time|A bright outdoor daytime scene with high sun and open shop, no clock text.
ręka|noun|hand-arm|hand; arm|рука|gender=feminine;genitive singular=ręki;nominative plural=ręce|Trzymam kubek w prawej ręce.|I am holding a mug in my right hand.|Я держу кружку в правой руке.|body|A right hand holding a mug; show forearm to signal Polish ręka covers hand and arm.
iść|verb|go-on-foot|to go on foot|идти|aspect=imperfective;present first singular=idę;present third singular=idzie;past third-person masculine singular=szedł;past third-person feminine singular=szła|Idę do sklepu.|I am walking to the shop.|Я иду в магазин.|travel|A person walking toward a shop, one foot visibly forward; no vehicle.
pić|verb|drink|to drink|пить|aspect=imperfective;present first singular=piję;present third singular=pije;past third-person masculine singular=pił;past third-person feminine singular=piła|Lubię pić wodę.|I like drinking water.|Я люблю пить воду.|food|A person lifting a glass of water to their mouth.
mieć|verb|have|to have|иметь|aspect=imperfective;present first singular=mam;present third singular=ma;past third-person masculine singular=miał;past third-person feminine singular=miała|Mam dwa bilety.|I have two tickets.|У меня два билета.|everyday|A person holding two tickets in their own hand, tickets without writing.
być|verb|be-location|to be|быть|aspect=imperfective;present first singular=jestem;present third singular=jest;past third-person masculine singular=był;past third-person feminine singular=była|Jestem w domu.|I am at home.|Я дома.|everyday|A person relaxing inside a house cutaway; contextual location cue rather than a literal object label.
uczyć się|verb|learn|to learn; to study|учиться|aspect=imperfective;present first singular=uczę się;present third singular=uczy się;past third-person masculine singular=uczył się;past third-person feminine singular=uczyła się|Uczę się polskiego.|I am learning Polish.|Я учу польский язык.|education|A learner using picture cards at a desk; no visible answer text.
dobry|adjective|good-quality|good|хороший|feminine=dobra;neuter=dobre;masculine personal plural=dobrzy;comparative=lepszy|To dobry pomysł.|That is a good idea.|Это хорошая идея.|qualities|A person suggests using an umbrella in rain and a companion responds positively; avoid thumbs-only filler.
mały|adjective|small|small|маленький|feminine=mała;neuter=małe;masculine personal plural=mali;comparative=mniejszy|Mam mały plecak.|I have a small backpack.|У меня маленький рюкзак.|qualities|A small backpack beside a larger backpack of the same design; emphasize the small one.
dobrze|adverb|well|well|хорошо|comparative=lepiej;superlative=najlepiej|Dobrze rozumiem to pytanie.|I understand this question well.|Я хорошо понимаю этот вопрос.|qualities|A listener confidently matching a spoken request to the right object; contextual cue only.
dzisiaj|adverb|today|today|сегодня|inflection=invariable|Dzisiaj pracuję w domu.|Today I am working at home.|Сегодня я работаю дома.|time|A calendar with one current-day cell highlighted beside a person working; no numerals or words.
ja|pronoun|i|I|я|genitive=mnie;dative=mi / mnie;accusative=mnie;instrumental=mną|Ja lubię kawę, a ty lubisz herbatę.|I like coffee, and you like tea.|Я люблю кофе, а ты любишь чай.|people|A speaker pointing gently to their own chest; no text bubble.
jeden|numeral|one|one|один|feminine=jedna;neuter=jedno;genitive masculine=jednego|Mam jeden bilet.|I have one ticket.|У меня один билет.|numbers|Exactly one ticket on a plain surface; no numbers or writing.
pod|preposition|under-static|under; beneath|под|inflection=invariable;case in this sense=instrumental|Kot śpi pod stołem.|The cat is sleeping under the table.|Кот спит под столом.|space|A cat wholly beneath a table with all table legs visible; no arrow to another location.
i|conjunction|and|and|и|inflection=invariable|Kupuję chleb i mleko.|I am buying bread and milk.|Я покупаю хлеб и молоко.|everyday|Bread and a milk bottle placed together in a basket; contextual conjunction cue.
nie|particle|not|not|не|inflection=invariable|Nie piję kawy wieczorem.|I do not drink coffee in the evening.|Я не пью кофе вечером.|everyday|A person politely declining coffee under a moon symbol; no stop-sign text.
cześć|interjection|hello-informal|hi; hello (informal)|привет|inflection=invariable|Cześć, Aniu!|Hi, Ania!|Привет, Аня!|social|Two peers waving as they approach each other; greeting context, no departure luggage.
praca|noun|work-activity|work|работа|gender=feminine;genitive singular=pracy;instrumental singular=pracą|Kończę pracę o piątej.|I finish work at five.|Я заканчиваю работу в пять.|work|An adult closing a laptop at a work desk, no clock numerals.'''


def main():
    entries = []
    for line in DATA.splitlines():
        lemma,pos,sense,en,ru,forms,pl,exen,exru,topic,visual = line.split('|')
        slug = lemma.translate(str.maketrans('ąćęłńóśźż','acelnoszz')).replace(' ','-')
        word_id = f'pl-{slug}-{pos}'
        flags = ['language-review-pending','audio-missing','illustration-missing','human-review-pending']
        if pos not in ('noun','verb','adjective','numeral') or sense in ('hand-arm','person'):
            flags.append('sense-or-visual-ambiguity-review')
        entries.append(dict(wordId=word_id,meaningId=f'{word_id}-{sense}',lemma=lemma,partOfSpeech=pos,
            sense=sense,meaning={'en':en,'ru':ru},forms=[dict(label=x.split('=',1)[0],value=x.split('=',1)[1]) for x in forms.split(';')],
            example={'pl':pl,'en':exen,'ru':exru},acceptedAnswers=[lemma],packIds=['pl-common',f'pl-{topic}'],
            frequency={'sourceId':'kwjp100-lemma-all-2026-09-12','sourceLemma':'uczyć' if lemma=='uczyć się' else lemma,'rank':None,'selectionReason':'representative everyday sense; frequency lookup pending'},
            illustrationBrief=visual,media={'illustrationId':None,'audioId':None},
            review={'language':'BLOCKED','visual':'BLOCKED','audio':'BLOCKED','human':'BLOCKED','flags':flags},
            provenance={'text':'original model-assisted authoring, 2026-09-12; not independently accepted','legacyReuse':False}))
    for e in entries:
        if e['lemma']=='ręka':
            e['usageNote']={'en':'Polish ręka can mean the hand or the arm. In this example it means the hand holding the mug. Use dłoń when you specifically mean the hand, especially the palm.', 'ru':'Польское ręka обозначает руку целиком или кисть. В этом примере речь о кисти, держащей кружку. Слово dłoń обозначает кисть, в частности ладонь.'}
        if e['lemma']=='dzisiaj':
            e['acceptedAnswers']=['dzisiaj','dziś']
            e['answerVariantNote']={'en':'Dziś and dzisiaj are both standard dictionary forms meaning today. Typed recall accepts either; letter reconstruction uses the displayed tile set.', 'ru':'Dziś и dzisiaj — нормативные словарные формы со значением «сегодня». При вводе принимаются обе; при сборке слова используются показанные буквы.'}
    out={'schemaVersion':'dictionary-proposal-0.1','contentVersion':'sample-0.2.0','answerPolicyVersion':'pending-app-contract','status':'DRAFT','targetCount':500,'entries':entries,
         'packs':[{'packId':p,'title':{'en':p.removeprefix('pl-').title(),'ru':{'common':'Частые слова','home':'Дом','food':'Еда и напитки','animals':'Животные','people':'Люди','time':'Время','body':'Тело','travel':'Путешествия','everyday':'Каждый день','education':'Учёба','qualities':'Качества','numbers':'Числа','space':'Пространство','social':'Общение','work':'Работа'}[p.removeprefix('pl-')]},'meaningIds':[e['meaningId'] for e in entries if p in e['packIds']]} for p in sorted({p for e in entries for p in e['packIds']})]}
    manifest_path=ROOT/'sample/media-manifest.json'
    if manifest_path.exists():
        out['mediaManifest']=json.loads(manifest_path.read_text())
        for entry in entries:
            for asset in out['mediaManifest']:
                if asset.get('lemma')==entry['lemma'] and asset['kind']=='illustration':
                    entry['media']['illustrationId']=asset['mediaId']
                    entry['review']['visual']=asset['qualityStatus']
                    entry['review']['visualEvidence']=asset['qualityEvidence']
                    entry['review']['flags'].remove('illustration-missing')
                if asset.get('lemma')==entry['lemma'] and asset['kind']=='audio':
                    entry['media']['audioId']=asset['mediaId']
                    entry['review']['flags'].remove('audio-missing')
                    entry['review']['flags'].append('audio-listening-review-pending')
    ROOT.joinpath('sample/entries.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n')

if __name__=='__main__': main()
