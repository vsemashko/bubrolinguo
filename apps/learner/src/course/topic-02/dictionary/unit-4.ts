import type { Entry } from '../../dictionary.ts';

/** Pages for the words of unit 4: whose turn it is, who swaps with whom, and what has to be done. */
export const entries: Record<string, Entry> = {
  'na zmianę': {
    plain: {
      pl: 'Raz ja, raz ty, a potem znowu ja.',
      ru: 'Честный способ поделить то, чего слишком много, и то, чего слишком мало: гору посуды, ночь за рулём, единственное удобное кресло. То ты, то я.',
      en: 'The fair way to share whatever there’s too much or too little of: a pile of dishes, a night at the wheel, the one comfortable chair. Me, then you, then me again.',
    },
    uses: [
      {
        pl: 'W trasie prowadzimy *na zmianę*.',
        ru: 'В дороге ведём машину по очереди.',
        en: 'On long drives we take turns at the wheel.',
      },
      {
        pl: 'Ciężka ta walizka, nieśmy ją *na zmianę*.',
        ru: 'Чемодан тяжёлый, давай нести по очереди.',
        en: 'This suitcase is heavy, let’s take turns carrying it.',
      },
      {
        pl: 'Siedzę w fotelu *na zmianę* z kotem.',
        ru: 'В кресле мы с котом сидим по очереди.',
        en: 'The cat and I take turns in the armchair.',
      },
      {
        pl: 'Jest mi *na zmianę* zimno i gorąco.',
        ru: 'Меня бросает то в жар, то в холод.',
        en: 'I keep going hot and cold.',
      },
      {
        pl: '*Na zmianę* pada i świeci słońce.',
        ru: 'То дождь, то солнце.',
        en: 'It’s raining one minute and sunny the next.',
      },
      {
        pl: 'Weź buty *na zmianę*.',
        ru: 'Возьми с собой сменную обувь.',
        en: 'Take a change of shoes.',
      },
    ],
    examples: [
      {
        pl: 'Psa wyprowadzamy *na zmianę*: ja rano, a córka po szkole.',
        ru: 'С собакой гуляем по очереди: я утром, дочка после школы.',
        en: 'We take turns walking the dog: me in the morning, my daughter after school.',
      },
      {
        pl: 'Karolina i Teodor *na zmianę* pilnują ciasta. Została już tylko połowa.',
        ru: 'Каролина и Теодор по очереди стерегут пирог. Осталась только половина.',
        en: 'Karolina and Teodor are taking turns to guard the cake. There’s only half of it left.',
      },
      {
        pl: 'Szef *na zmianę* nas chwali i straszy zwolnieniami, więc nikt nie wie, czego się spodziewać.',
        ru: 'Шеф то хвалит нас, то пугает увольнениями, и никто не знает, чего ждать.',
        en: 'Our boss praises us one minute and threatens to sack us the next, so nobody knows what to expect.',
      },
    ],
    together: [
      { pl: 'ubranie *na zmianę*', ru: 'сменная одежда', en: 'a change of clothes' },
      { pl: '*na zmianę* z kimś', ru: 'по очереди с кем-то', en: 'taking turns with someone' },
    ],
    careful: {
      ru: '«По очереди» бывает двух видов. Na zmianę – то ты, то я, и снова ты. Po kolei – все по одному, друг за другом: proszę wchodzić po kolei. А na zmiany – «посменно».',
      en: 'One letter changes your life: pracujemy na zmianę is “we take turns working”, pracujemy na zmiany is “we work shifts”. And “for a change” is dla odmiany.',
    },
  },

  kolej: {
    plain: {
      pl: 'Moment, kiedy inni mówią: „Teraz ty!”.',
      ru: 'Очередь, в которой не стоят: ходить в игре, платить за кофе, мыть посуду. А ещё kolej – это железная дорога, так что на вокзале речь совсем о другом.',
      en: 'Your turn: to throw the dice, to pay for the coffee, to do the dishes. The same word means “the railway”, which may be why you sometimes wait so long for it.',
    },
    uses: [
      {
        pl: 'Moja *kolej* płacić, schowaj portfel.',
        ru: 'Моя очередь платить, убери кошелёк.',
        en: 'My turn to pay. Put your wallet away.',
      },
      {
        pl: 'Ja już śpiewałam. *Kolej* na was!',
        ru: 'Я уже спела. Теперь ваша очередь!',
        en: 'I’ve done my song. Now it’s your turn!',
      },
      {
        pl: 'Nie mogę się doczekać swojej *kolei*.',
        ru: 'Жду не дождусь своей очереди.',
        en: 'I can’t wait for my turn.',
      },
      {
        pl: 'Spokojnie, opowiedz wszystko po *kolei*.',
        ru: 'Спокойно, расскажи всё по порядку.',
        en: 'Calm down and tell me everything, one thing at a time.',
      },
      {
        pl: 'Po Szwajcarii najlepiej podróżować *koleją*.',
        ru: 'По Швейцарии лучше всего ездить на поезде.',
        en: 'The best way to get around Switzerland is by rail.',
      },
      {
        pl: 'Dziwne są *koleje* losu.',
        ru: 'Странные бывают повороты судьбы.',
        en: 'Life takes some strange turns.',
      },
    ],
    examples: [
      {
        pl: 'Proszę usiąść, pielęgniarka zawoła panią, kiedy przyjdzie pani *kolej*.',
        ru: 'Присядьте, медсестра позовёт вас, когда подойдёт ваша очередь.',
        en: 'Please take a seat. The nurse will call you when it’s your turn.',
      },
      {
        pl: 'Przyszła *kolej* pana Rudka na zmywanie i nagle okazało się, że koty boją się wody.',
        ru: 'Подошла очередь Рудека мыть посуду, и вдруг выяснилось, что коты боятся воды.',
        en: 'When it was Rudek’s turn to wash up, it suddenly turned out that cats are afraid of water.',
      },
      {
        pl: 'Na każdym weselu ktoś pyta, kiedy *kolej* na mnie, więc przestałam chodzić na wesela.',
        ru: 'На каждой свадьбе кто-нибудь спрашивает, когда же моя очередь, и я перестала ходить на свадьбы.',
        en: 'At every wedding somebody asks when it’ll be my turn, so I’ve stopped going to weddings.',
      },
    ],
    together: [
      { pl: 'a ja z *kolei*…', ru: 'а вот я…', en: 'I, on the other hand…' },
      {
        pl: 'naturalna *kolej* rzeczy',
        ru: 'естественный ход вещей',
        en: 'the natural order of things',
      },
      {
        pl: 'pracować na *kolei*',
        ru: 'работать на железной дороге',
        en: 'to work on the railways',
      },
    ],
    careful: {
      ru: 'Kolejka – люди друг за другом, kolej – твой черёд. У врача бывает и то и другое: stoję w kolejce i czekam na swoją kolej.',
      en: 'A queue of people is a kolejka: stoję w kolejce i czekam na swoją kolej. And you can’t “take” a kolej: people who take turns do things na zmianę.',
    },
  },

  'umówić się, że': {
    plain: {
      pl: 'Dwie osoby mówią: „Dobrze, tak zrobimy”.',
      ru: 'Договор без бумаги и подписи, хватает одного «ладно». Вслух о нём вспоминают, когда кто-то его нарушил: umawialiśmy się, że…, «мы же договаривались…».',
      en: 'A contract with no paper and no signature: one “all right” will do. You hear about it again when somebody breaks it: umawialiśmy się, że…, “we did agree that…”.',
    },
    uses: [
      {
        pl: '*Umówmy się, że* nikt nic nie widział.',
        ru: 'Давай договоримся: никто ничего не видел.',
        en: 'Let’s agree that nobody saw anything.',
      },
      {
        pl: '*Umówiłam się* z synem, że posprząta.',
        ru: 'Мы с сыном договорились, что он приберётся.',
        en: 'My son and I have a deal: he’s going to tidy up.',
      },
      {
        pl: '*Umawiają się, że* rzucą palenie. Co roku.',
        ru: 'Они договариваются бросить курить. Каждый год.',
        en: 'They agree to give up smoking. Every year.',
      },
      {
        pl: '*Umawialiśmy się, że* bez telefonów!',
        ru: 'Мы же договаривались: без телефонов!',
        en: 'We said no phones!',
      },
      {
        pl: 'Nie tak *się umawialiśmy*!',
        ru: 'Мы так не договаривались!',
        en: 'That’s not what we agreed!',
      },
      {
        pl: '*Umówmy się*, to nie arcydzieło.',
        ru: 'Будем честны, это не шедевр.',
        en: 'Let’s face it, it’s no masterpiece.',
      },
    ],
    examples: [
      {
        pl: '*Umówiliśmy się, że* każdy przyniesie coś do jedzenia, a my zrobimy sałatkę.',
        ru: 'Мы договорились, что каждый принесёт что-нибудь поесть, а мы сделаем салат.',
        en: 'We’ve agreed that everyone will bring something to eat, and we’ll make a salad.',
      },
      {
        pl: 'Karolina i Teodor *umówili się, że* nie będą się kłócić przy gościach. Goście właśnie wyszli.',
        ru: 'Каролина и Теодор договорились не ссориться при гостях. Гости только что ушли.',
        en: 'Karolina and Teodor agreed not to argue in front of the guests. The guests have just left.',
      },
      {
        pl: 'Z właścicielem *umówiliśmy się, że* malujemy sami, a on za to obniży nam czynsz o sto złotych.',
        ru: 'С хозяином мы договорились, что красим сами, а он за это снизит нам плату за квартиру на сто злотых.',
        en: 'We’ve agreed with the landlord that we’ll do the painting ourselves and he’ll knock a hundred zlotys off the rent.',
      },
    ],
    together: [
      { pl: 'tak jak *się umawialiśmy*', ru: 'как договаривались', en: 'as we agreed' },
      { pl: '*umówmy się* tak…', ru: 'давай так…', en: 'here’s the deal…' },
      {
        pl: '*umówić się* na kawę',
        ru: 'договориться выпить кофе',
        en: 'to arrange to meet for a coffee',
      },
      {
        pl: '*umówić się* do lekarza',
        ru: 'записаться к врачу',
        en: 'to make a doctor’s appointment',
      },
    ],
    careful: {
      ru: 'По-русски можно «договориться не ссориться», а по-польски нужно że: umówiliśmy się, że się nie kłócimy. А с na назначают встречу: umówić się na piątek.',
      en: '“We agreed to pay” needs że: umówiliśmy się, że zapłacimy. And if you simply share somebody’s opinion, it’s another verb: zgadzam się z tobą, “I agree with you”.',
    },
  },

  'zamienić się': {
    plain: {
      pl: 'Ty bierzesz moje, a ja biorę twoje.',
      ru: 'Ты мне окно, я тебе проход. Ты мне субботу, я тебе воскресенье. Обмен без денег и обид: zamienić się miejscami, zamienić się dyżurami.',
      en: 'You get my window seat, I get your aisle. You take my Sunday, I take your Monday. A straight swap, no money involved: zamienić się miejscami, zamienić się dyżurami.',
    },
    uses: [
      {
        pl: '– *Zamienisz się*? – Zawsze się zamieniam. Dziś nie.',
        ru: '– Поменяешься? – Я всегда меняюсь. Но не сегодня.',
        en: '“Will you swap?” “I always do. Not today.”',
      },
      {
        pl: '*Zamieńmy się* talerzami, twoje pachnie lepiej.',
        ru: 'Давай поменяемся тарелками, у тебя пахнет вкуснее.',
        en: 'Let’s swap plates, yours smells better.',
      },
      {
        pl: '*Zamieniły się* butami i teraz obie kuleją.',
        ru: 'Они поменялись туфлями, и теперь обе хромают.',
        en: 'They swapped shoes, and now they’re both limping.',
      },
      {
        pl: 'Z nikim bym się nie *zamieniła*.',
        ru: 'Я бы ни с кем не поменялась.',
        en: 'I wouldn’t swap places with anyone.',
      },
      {
        pl: '*Zamieniam się* w słuch!',
        ru: 'Я весь внимание!',
        en: 'I’m all ears!',
      },
      {
        pl: 'Śnieg *zamienił się* w deszcz.',
        ru: 'Снег превратился в дождь.',
        en: 'The snow’s turned to rain.',
      },
    ],
    examples: [
      {
        pl: 'W czwartek mam egzamin, więc *zamieniłam się* z kolegą i pracuję w sobotę.',
        ru: 'В четверг у меня экзамен, поэтому я поменялась с коллегой и работаю в субботу.',
        en: 'I’ve got an exam on Thursday, so I’ve swapped with a colleague and I’m working on Saturday instead.',
      },
      {
        pl: 'Dzejson i profesor *zamienili się* na tydzień zajęciami. Siłownia czyta Kanta, a studenci robią pompki.',
        ru: 'Джейсон и профессор на неделю поменялись занятиями. Спортзал читает Канта, а студенты отжимаются.',
        en: 'Dzejson and the professor have swapped classes for a week. The gym’s reading Kant, and the students are doing press-ups.',
      },
      {
        pl: 'Przez remont mostu nasza cicha uliczka *zamieniła się* w objazd dla połowy miasta.',
        ru: 'Из-за ремонта моста наша тихая улочка превратилась в объезд для половины города.',
        en: 'Because of the bridge repairs, our quiet little street has turned into a diversion for half the city.',
      },
    ],
    together: [
      { pl: '*zamienić się* miejscami', ru: 'поменяться местами', en: 'to swap places' },
      { pl: '*zamienić się* rolami', ru: 'поменяться ролями', en: 'to swap roles' },
      {
        pl: '*zamienić się* w koszmar',
        ru: 'превратиться в кошмар',
        en: 'to turn into a nightmare',
      },
    ],
    careful: {
      ru: 'Потеряешь букву a – станешь другим человеком: zmienić się – «измениться». А телефонами обмениваются так: wymienimy się numerami?',
      en: 'Lose the a and you’ve become a different person: zmienić się is to change. And for phone numbers it’s neither: wymienimy się numerami?, “shall we swap numbers?”',
    },
  },

  'za mnie': {
    plain: {
      pl: 'Ja nie mogę albo nie chcę, więc robisz to ty.',
      ru: 'Два слова, которые превращают твоё дело в чужое: позвони за меня, сходи за меня. Увы, к зубному за тебя никто не сходит.',
      en: 'Two little words that turn your job into someone else’s: ring them for me, go there for me. Sadly, nobody can go to the dentist for you.',
    },
    uses: [
      {
        pl: 'Podpisz *za mnie*, mam mokre ręce.',
        ru: 'Распишись за меня, у меня руки мокрые.',
        en: 'Sign for me, my hands are wet.',
      },
      {
        pl: 'Mam tam pójść *za ciebie*?',
        ru: 'Мне сходить туда за тебя?',
        en: 'Do you want me to go there in your place?',
      },
      {
        pl: 'Mama ciągle mówi *za niego*.',
        ru: 'Мама всё время говорит за него.',
        en: 'His mum does all the talking for him.',
      },
      {
        pl: 'Zapłaciła *za nas* wszystkich.',
        ru: 'Она заплатила за нас всех.',
        en: 'She paid for all of us.',
      },
      {
        pl: 'Trzymaj *za mnie* kciuki!',
        ru: 'Держи за меня кулачки!',
        en: 'Keep your fingers crossed for me!',
      },
      {
        pl: '– Wyjdziesz *za mnie*? – Z psem?',
        ru: '– Выйдешь за меня? – С собакой?',
        en: '“Will you marry me?” “You mean, walk the dog?”',
      },
    ],
    examples: [
      {
        pl: 'Jestem na spotkaniu do piątej. Zadzwonisz *za mnie* do hydraulika?',
        ru: 'Я до пяти на встрече. Позвонишь за меня сантехнику?',
        en: 'I’m in a meeting until five. Will you ring the plumber for me?',
      },
      {
        pl: 'Pan Rudek założył Szarlotce swój zegarek sportowy. Teraz ona *za niego* biega.',
        ru: 'Рудек надел свои спортивные часы на Шарлотку. Теперь она бегает за него.',
        en: 'Rudek has put his sports watch on Szarlotka. Now she does his running for him.',
      },
      {
        pl: 'Nie podejmę tej decyzji *za ciebie*, mogę najwyżej przedstawić ci wszystkie za i przeciw.',
        ru: 'Я не приму это решение за тебя, могу разве что изложить тебе все «за» и «против».',
        en: 'I can’t make this decision for you. The most I can do is go through the pros and cons with you.',
      },
    ],
    together: [
      { pl: 'mów *za siebie*!', ru: 'говори за себя!', en: 'speak for yourself!' },
      { pl: 'decydować *za kogoś*', ru: 'решать за кого-то', en: 'to decide for someone' },
      {
        pl: 'jeden *za wszystkich*, wszyscy za jednego',
        ru: 'один за всех, и все за одного',
        en: 'all for one and one for all',
      },
    ],
    careful: {
      ru: '«Голосуйте за меня!» – это głosujcie na mnie! А głosuj za mnie значит «проголосуй вместо меня». Если «ради меня», то dla mnie: zrób to dla mnie.',
      en: '“For me” is two things in Polish: zrób to za mnie, “in my place”, or zrób to dla mnie, “for my sake”. And wyjdziesz za mnie? is a proposal, unless a dog comes into it.',
    },
  },

  'na zapas': {
    plain: {
      pl: 'Więcej, niż potrzebujesz dziś, żeby było też na jutro.',
      ru: 'Впрок можно налепить пельменей, накупить батареек и даже попробовать выспаться. А вот переживать впрок друзья не советуют: nie martw się na zapas!',
      en: 'You can make dumplings na zapas, buy batteries na zapas, even try to sleep na zapas. The one thing friends won’t let you do in advance is worry: nie martw się na zapas!',
    },
    uses: [
      {
        pl: 'Kupiłam *na zapas*, była promocja.',
        ru: 'Купила про запас, была акция.',
        en: 'I stocked up, it was on offer.',
      },
      {
        pl: 'Mam dwie żarówki *na zapas*.',
        ru: 'У меня есть две запасные лампочки.',
        en: 'I’ve got two spare light bulbs.',
      },
      {
        pl: 'Babcia lepi pierogi *na zapas*.',
        ru: 'Бабушка лепит вареники впрок.',
        en: 'Gran’s making extra pierogi for the freezer.',
      },
      {
        pl: 'Najedz się *na zapas*, lecimy pięć godzin.',
        ru: 'Поешь впрок, нам лететь пять часов.',
        en: 'Eat plenty now, it’s a five-hour flight.',
      },
      {
        pl: 'Śpię *na zapas*, jutro mam nocny dyżur.',
        ru: 'Сплю впрок, завтра у меня ночное дежурство.',
        en: 'I’m banking some sleep, I’m on nights tomorrow.',
      },
      {
        pl: 'Po co płakać *na zapas*?',
        ru: 'Зачем плакать раньше времени?',
        en: 'Why cry before anything’s happened?',
      },
    ],
    examples: [
      {
        pl: 'Jutro święto i sklepy są zamknięte, więc kupmy chleb *na zapas*.',
        ru: 'Завтра праздник, и магазины закрыты, давай купим хлеба впрок.',
        en: 'Tomorrow’s a public holiday and the shops are shut, so let’s get some extra bread.',
      },
      {
        pl: 'Szarlotka złożyła mi życzenia urodzinowe *na zapas*, od razu na pięć lat.',
        ru: 'Шарлотка поздравила меня с днём рождения впрок, сразу на пять лет вперёд.',
        en: 'Szarlotka has wished me a happy birthday in advance, five years’ worth in one go.',
      },
      {
        pl: 'W czasie pandemii ludzie kupowali *na zapas* makaron i papier toaletowy, jakby świat miał się skończyć w poniedziałek.',
        ru: 'В пандемию люди закупали впрок макароны и туалетную бумагу, словно в понедельник наступит конец света.',
        en: 'During the pandemic people stocked up on pasta and toilet paper as if the world were ending on Monday.',
      },
    ],
    together: [
      { pl: 'gotować *na zapas*', ru: 'готовить впрок', en: 'to batch-cook' },
      { pl: 'robić zakupy *na zapas*', ru: 'закупаться впрок', en: 'to stock up' },
      { pl: 'mieć coś *na zapas*', ru: 'иметь что-то про запас', en: 'to have some spare' },
    ],
    careful: {
      ru: '«Заранее» – не всегда na zapas. Спасибо заранее – z góry dziękuję, купить билеты заранее – kupić bilety wcześniej. А bilety na zapas – это лишние билеты.',
      en: '“In advance” isn’t always na zapas. “Thanks in advance” is z góry dziękuję, and you book wcześniej: kupiłam bilety wcześniej. Bilety na zapas are spare ones.',
    },
  },

  dyżur: {
    plain: {
      pl: 'Dziś ty pilnujesz i pomagasz, a inni mają wolne. Jutro ktoś inny.',
      ru: 'Кто-то не спит, чтобы остальные спали спокойно: врач, пожарный, аптека за углом. Ночью, когда у ребёнка жар, вопрос один: która apteka ma dyżur?',
      en: 'Somebody stays up so that everyone else can sleep: a doctor, a firefighter, the one chemist’s that’s open. The question to ask at three in the morning: która apteka ma dyżur?',
    },
    uses: [
      {
        pl: 'Nie dzwoń jutro, mam *dyżur*.',
        ru: 'Не звони завтра, у меня дежурство.',
        en: 'Don’t ring tomorrow, I’m on duty.',
      },
      {
        pl: 'Prosto z *dyżuru* pobiegł na własny ślub.',
        ru: 'С дежурства он побежал прямо на собственную свадьбу.',
        en: 'He ran straight from his shift to his own wedding.',
      },
      {
        pl: 'Syn przed *dyżurem* w kuchni zawsze choruje.',
        ru: 'Перед дежурством на кухне сын всегда заболевает.',
        en: 'My son always falls ill just before kitchen duty.',
      },
      {
        pl: 'Zasnął na *dyżurze*. Pacjenci też.',
        ru: 'Он уснул на дежурстве. Пациенты тоже.',
        en: 'He fell asleep on duty. So did the patients.',
      },
      {
        pl: 'W święta wzięła dwa *dyżury*.',
        ru: 'На праздники она взяла два дежурства.',
        en: 'She took two shifts over Christmas.',
      },
      {
        pl: 'Mam w tym miesiącu pięć *dyżurów*. Ratunku!',
        ru: 'У меня в этом месяце пять дежурств. Спасите!',
        en: 'I’m on duty five times this month. Help!',
      },
    ],
    examples: [
      {
        pl: 'Dziś w nocy *dyżur* ma apteka przy dworcu, tam kupisz syrop na kaszel.',
        ru: 'Сегодня ночью дежурит аптека у вокзала, там купишь сироп от кашля.',
        en: 'The chemist’s by the station is open all night tonight. You can get the cough syrup there.',
      },
      {
        pl: 'Dzejson ma *dyżur* przy grillu. Szczypiec nie odda nikomu.',
        ru: 'Джейсон дежурит у гриля. Щипцы он не отдаст никому.',
        en: 'Dzejson’s on barbecue duty. He’s not handing over the tongs to anyone.',
      },
      {
        pl: 'Promotor ma *dyżur* w środy, ale kolejka pod jego drzwiami jest dłuższa niż sam dyżur.',
        ru: 'Научный руководитель принимает по средам, но очередь у его двери длиннее самого приёма.',
        en: 'My supervisor has office hours on Wednesdays, but they’re over long before the queue outside his door is.',
      },
    ],
    together: [
      { pl: 'nocny *dyżur*', ru: 'ночное дежурство', en: 'a night on duty' },
      {
        pl: 'ostry *dyżur*',
        ru: 'приём экстренных больных, а ещё сериал «Скорая помощь»',
        en: 'emergency duty, and “ER” on Polish TV',
      },
      { pl: '*dyżur* pod telefonem', ru: 'дежурство на телефоне', en: 'being on call' },
    ],
    careful: {
      ru: '«Я сегодня дежурю» – mam dziś dyżur. Глагол dyżurować есть, но в разговоре он реже. А смена в магазине, в кафе или на заводе – zmiana: mam nocną zmianę.',
      en: 'Doctors, chemists and teachers have a dyżur. In a shop, a café or a factory a shift is a zmiana: mam nocną zmianę, “I’m on the night shift”.',
    },
  },

  grafik: {
    plain: {
      pl: 'Tabelka, która mówi, kto kiedy pracuje, a kto ma wolne.',
      ru: 'Таблица, из которой медсёстры, официанты и соседи по квартире узнают, будет ли у них на этой неделе личная жизнь.',
      en: 'The table that tells nurses, waiters and flatmates whether they’ll have a life this week.',
    },
    uses: [
      {
        pl: 'Jest już *grafik* na styczeń?',
        ru: 'Уже есть график на январь?',
        en: 'Is the January rota out yet?',
      },
      {
        pl: 'Bez *grafiku* nikt nic nie robi.',
        ru: 'Без графика никто ничего не делает.',
        en: 'Without a rota nobody does a thing.',
      },
      {
        pl: 'Z takim *grafikiem* śpię tylko w tramwaju.',
        ru: 'С таким графиком я сплю только в трамвае.',
        en: 'With a schedule like this, I only sleep on the tram.',
      },
      {
        pl: 'Znowu nie ma mnie w *grafiku*!',
        ru: 'Меня опять нет в графике!',
        en: 'I’ve been left off the rota again!',
      },
      {
        pl: 'Mamy dwa *grafiki*: stary i nieaktualny.',
        ru: 'У нас два графика: старый и неактуальный.',
        en: 'We’ve got two rotas: an old one and an out-of-date one.',
      },
      {
        pl: 'Nikt nie czyta moich *grafików*!',
        ru: 'Никто не читает мои графики!',
        en: 'Nobody ever reads my rotas!',
      },
    ],
    examples: [
      {
        pl: 'Szefowa wysyła *grafik* dopiero w niedzielę wieczorem, więc niczego nie mogę zaplanować.',
        ru: 'Начальница присылает график только в воскресенье вечером, и я ничего не могу запланировать.',
        en: 'My boss doesn’t send the rota until Sunday evening, so I can’t plan anything.',
      },
      {
        pl: 'Teodor wpisał do *grafiku* „spontaniczny wieczór”: czwartek, od siódmej do ósmej piętnaście.',
        ru: 'Теодор внёс в график «спонтанный вечер»: четверг, с семи до восьми пятнадцати.',
        en: 'Teodor has put “spontaneous evening” in the schedule: Thursday, from seven to a quarter past eight.',
      },
      {
        pl: 'Przy trójce dzieci rodzinny *grafik* przypomina rozkład jazdy dużego dworca.',
        ru: 'С тремя детьми семейный график напоминает расписание большого вокзала.',
        en: 'With three kids, the family schedule looks like the timetable of a major station.',
      },
    ],
    together: [
      { pl: 'napięty *grafik*', ru: 'плотный график', en: 'a tight schedule' },
      { pl: 'mam pełny *grafik*', ru: 'у меня всё расписано', en: 'I’m fully booked' },
      { pl: 'ułożyć *grafik*', ru: 'составить график', en: 'to draw up a rota' },
      { pl: 'zgodnie z *grafikiem*', ru: 'по графику', en: 'according to the rota' },
    ],
    careful: {
      ru: 'График с растущей линией – это wykres: wykres sprzedaży. А если grafik звонит и просит доплатить за логотип, это человек: так называют и дизайнера.',
      en: 'A graph with a line going up is a wykres: wykres sprzedaży. And if a grafik phones you about your logo, that’s a person: the word also means “graphic designer”.',
    },
  },

  'klatka schodowa': {
    plain: {
      pl: 'Miejsce w bloku, gdzie są schody, winda i sąsiedzi.',
      ru: 'Дословно – лестничная клетка, а по смыслу – весь подъезд. В разговоре хватает первого слова: mieszkam w trzeciej klatce, «в третьем подъезде».',
      en: 'Literally “a cage of stairs”: where you say dzień dobry, hear who’s arguing and smell what everyone’s having for dinner. Most people just say klatka.',
    },
    uses: [
      {
        pl: 'W niedzielę cała *klatka schodowa* pachnie rosołem.',
        ru: 'По воскресеньям весь подъезд пахнет бульоном.',
        en: 'On Sundays the whole stairwell smells of chicken soup.',
      },
      {
        pl: 'Zabierz rower z *klatki schodowej*!',
        ru: 'Убери велосипед из подъезда!',
        en: 'Get your bike out of the stairwell!',
      },
      {
        pl: 'Pomalowali *klatkę schodową* na pomarańczowo!',
        ru: 'Подъезд покрасили в оранжевый!',
        en: 'They’ve painted the stairwell orange!',
      },
      {
        pl: 'Znowu ktoś pali na *klatce schodowej*.',
        ru: 'Опять кто-то курит в подъезде.',
        en: 'Someone’s smoking on the stairs again.',
      },
      {
        pl: 'Cztery *klatki schodowe*, a winda jedna!',
        ru: 'Четыре подъезда, а лифт один!',
        en: 'Four staircases and only one lift!',
      },
      {
        pl: 'Mieszkamy w tej samej *klatce*.',
        ru: 'Мы живём в одном подъезде.',
        en: 'We live on the same staircase.',
      },
    ],
    examples: [
      {
        pl: 'Na *klatce schodowej* nie ma światła, weź latarkę.',
        ru: 'В подъезде нет света, возьми фонарик.',
        en: 'There’s no light on the stairs, take a torch.',
      },
      // „Kasie” is misspelt on purpose: the joke is the missing ogonek.
      {
        pl: 'Ktoś napisał na *klatce schodowej*: „Kocham Kasie”. Profesor dopisał ogonek.',
        ru: 'Кто-то написал в подъезде: «Kocham Kasie». Профессор дописал к последней букве хвостик: Kasię.',
        en: 'Someone wrote “Kocham Kasie” on the stairwell wall. The professor added the missing little tail: Kasię.',
      },
      {
        pl: 'Zgodnie z przepisami na *klatce schodowej* nie wolno trzymać wózków, rowerów ani szaf po babci.',
        ru: 'По правилам в подъезде нельзя держать коляски, велосипеды и бабушкины шкафы.',
        en: 'Under the regulations, you can’t keep prams, bikes or your gran’s old wardrobe on the stairs.',
      },
    ],
    together: [
      {
        pl: 'druga *klatka*, trzecie piętro',
        ru: 'второй подъезд, четвёртый этаж',
        en: 'second entrance, third floor',
      },
      { pl: 'sąsiad z *klatki*', ru: 'сосед по подъезду', en: 'a neighbour on your staircase' },
      { pl: 'w *klatce* obok', ru: 'в соседнем подъезде', en: 'on the next staircase' },
    ],
    careful: {
      ru: 'Podjazd – не подъезд, а пандус или въезд для машин: podjazd dla wózków. В подъезде – na klatce, но если есть номер, то w: w drugiej klatce.',
      en: 'Na klatce is on the stairs: spotkałam go na klatce. W klatce is for addresses and hamsters: mieszkam w drugiej klatce, chomik mieszka w klatce. And klatka piersiowa is your chest.',
    },
  },

  podobno: {
    plain: {
      pl: 'Tak mówią ludzie, ale ja nie wiem na pewno.',
      ru: 'Лучший друг сплетника: новость рассказываешь ты, а отвечает за неё кто-то другой. «Говорят», «по слухам», «вроде бы».',
      en: 'A gossip’s best friend: you pass on the news, and if it turns out to be wrong, it wasn’t you. “Apparently”, “I hear”, “they say”.',
    },
    uses: [
      {
        pl: '*Podobno* jutro ma padać śnieg.',
        ru: 'Говорят, завтра будет снег.',
        en: 'Apparently it’s going to snow tomorrow.',
      },
      {
        pl: 'Ten film jest *podobno* świetny.',
        ru: 'Этот фильм, говорят, отличный.',
        en: 'That film’s supposed to be brilliant.',
      },
      {
        pl: 'Przeprowadzają się, *podobno* do Hiszpanii.',
        ru: 'Они переезжают, вроде бы в Испанию.',
        en: 'They’re moving, to Spain apparently.',
      },
      {
        pl: '– Zwolnił się? – *Podobno*.',
        ru: '– Он уволился? – Говорят, да.',
        en: '“Has he quit?” “So I hear.”',
      },
      {
        pl: '*Podobno* dobrze gotujesz. Kiedy kolacja?',
        ru: 'Говорят, ты хорошо готовишь. Когда ужин?',
        en: 'I hear you’re a good cook. When’s dinner?',
      },
      {
        pl: '*Podobno* nic nie słyszeli. Akurat!',
        ru: 'Говорят, они ничего не слышали. Ага, конечно!',
        en: 'They say they didn’t hear a thing. Yeah, right!',
      },
    ],
    examples: [
      {
        pl: 'Od poniedziałku jest *podobno* nowy rozkład jazdy, sprawdź przed wyjściem.',
        ru: 'С понедельника вроде бы новое расписание, проверь перед выходом.',
        en: 'Apparently there’s a new timetable from Monday, so check before you leave.',
      },
      {
        pl: '*Podobno* pan Rudek był kiedyś szybki. Nikt tego nie widział, nawet on sam.',
        ru: 'Говорят, Рудек когда-то был быстрым. Никто этого не видел, даже он сам.',
        en: 'They say Rudek used to be fast. Nobody ever saw it, not even him.',
      },
      {
        pl: '*Podobno* pieniądze szczęścia nie dają, ale wolę to sprawdzić osobiście.',
        ru: 'Говорят, не в деньгах счастье, но я предпочитаю проверить это лично.',
        en: 'They say money can’t buy happiness, but I’d rather check that for myself.',
      },
    ],
    together: [
      { pl: '*podobno* tak', ru: 'вроде да', en: 'apparently so' },
      { pl: '*podobno* nie', ru: 'вроде нет', en: 'apparently not' },
      {
        pl: 'a *podobno* nie masz czasu!',
        ru: 'а ещё говоришь, что времени нет!',
        en: 'and you say you’ve got no time!',
      },
    ],
    careful: {
      ru: 'Похоже на «подобно», но то – podobnie. И не путай с chyba: chyba pada – «кажется, дождь», так думаешь ты. Podobno pada – так тебе сказали.',
      en: 'Don’t use it for your own guesses: that’s chyba. Chyba jest miły is “I think he’s nice”. Podobno jest miły is “I’m told he’s nice”, and you haven’t met him.',
    },
  },

  worek: {
    plain: {
      pl: 'Duża, miękka torba na ziemniaki, piasek albo śmieci.',
      ru: 'В нём носят картошку, мусор и подарки Деда Мороза. А после бессонной ночи два маленьких появляются под глазами: worki pod oczami.',
      en: 'It carries potatoes, rubbish and Santa’s presents. After a sleepless night you’ll find two small ones under your eyes: worki pod oczami.',
    },
    uses: [
      {
        pl: '*Worek* pękł i wszystko się wysypało.',
        ru: 'Мешок лопнул, и всё высыпалось.',
        en: 'The bag split and everything fell out.',
      },
      {
        pl: 'Nie ma *worka*, nie ma sprzątania!',
        ru: 'Нет мешка – нет и уборки!',
        en: 'No bin bag, no tidying up!',
      },
      {
        pl: 'Dokąd idziesz z tym *workiem*?',
        ru: 'Куда ты с этим мешком?',
        en: 'Where are you off to with that sack?',
      },
      {
        pl: 'Nie kupuj kota w *worku*.',
        ru: 'Не покупай кота в мешке.',
        en: 'Don’t buy a pig in a poke.',
      },
      {
        pl: 'Kupiliśmy dwa *worki* ziemniaków na zimę.',
        ru: 'Мы купили на зиму два мешка картошки.',
        en: 'We’ve bought two sacks of potatoes for the winter.',
      },
      {
        pl: 'Dziesięć *worków* śmieci z jednej piwnicy!',
        ru: 'Десять мешков мусора из одного подвала!',
        en: 'Ten bags of rubbish out of one cellar!',
      },
    ],
    examples: [
      {
        pl: 'Szkło wrzucaj do zielonego *worka*, a papier do niebieskiego.',
        ru: 'Стекло бросай в зелёный мешок, а бумагу – в синий.',
        en: 'Glass goes in the green bag and paper in the blue one.',
      },
      {
        pl: 'Pan Rudek nie lubi przysłowia o kocie w *worku*. Bierze je do siebie.',
        ru: 'Рудек не любит поговорку про кота в мешке. Принимает её на свой счёт.',
        en: 'Rudek doesn’t like the Polish saying about buying a cat in a sack. He takes it personally.',
      },
      {
        pl: 'Nie wrzucaj wszystkich nastolatków do jednego *worka*: mój sam sprząta, a czasem nawet gotuje.',
        ru: 'Не стриги всех подростков под одну гребёнку: мой сам убирает, а иногда даже готовит.',
        en: 'Don’t tar all teenagers with the same brush: mine tidies up without being asked, and sometimes he even cooks.',
      },
    ],
    together: [
      { pl: '*worek* na śmieci', ru: 'мешок для мусора', en: 'a bin bag' },
      { pl: '*worek* treningowy', ru: 'боксёрский мешок', en: 'a punchbag' },
      {
        pl: 'wisieć jak *worek*',
        ru: 'об одежде: висеть мешком',
        en: 'of clothes: to hang like a sack',
      },
    ],
    careful: {
      ru: 'На кассе просят не worek и не pakiet, а reklamówkę: poproszę reklamówkę. Worek – это мешок, а pakiet – набор: pakiet usług, «пакет услуг».',
      en: 'At the till, don’t ask for a worek: you’re buying milk, not moving house. A carrier bag is a reklamówka: poproszę reklamówkę.',
    },
  },

  zmywać: {
    plain: {
      pl: 'Myć talerze, szklanki i garnki po jedzeniu.',
      ru: 'Посуда уже сидит внутри глагола: скажешь dziś ja zmywam, и никто не подумает про окна. А zmywam się! – почти русское «смываюсь!».',
      en: 'The dishes are built in: say dziś ja zmywam, and nobody thinks of windows. Add się and you’re not washing anything, you’re leaving: zmywam się!, “I’m off!”',
    },
    uses: [
      {
        pl: 'Ty gotujesz, ja *zmywam*.',
        ru: 'Ты готовишь, я мою посуду.',
        en: 'You cook, I’ll wash up.',
      },
      {
        pl: 'Czemu nigdy nie *zmywasz*?',
        ru: 'Почему ты никогда не моешь посуду?',
        en: 'Why do you never wash up?',
      },
      {
        pl: 'Po imprezie *zmywali* do drugiej.',
        ru: 'После вечеринки они мыли посуду до двух ночи.',
        en: 'After the party they were washing up until two.',
      },
      {
        pl: 'Nie *zmywaj*, mamy zmywarkę.',
        ru: 'Не мой посуду, у нас посудомойка.',
        en: 'Leave the dishes, we’ve got a dishwasher.',
      },
      {
        pl: '*Pozmywaj*, to dostaniesz deser.',
        ru: 'Помой посуду, тогда получишь десерт.',
        en: 'Do the dishes and you’ll get dessert.',
      },
      {
        pl: 'Dwie godziny zmywał, ale wszystko *pozmywał*.',
        ru: 'Он мыл посуду два часа, зато перемыл всё.',
        en: 'It took him two hours, but he washed the lot.',
      },
    ],
    examples: [
      {
        pl: 'Po niedzielnym obiedzie *zmywa* dziadek, a my pijemy kawę.',
        ru: 'После воскресного обеда посуду моет дедушка, а мы пьём кофе.',
        en: 'After Sunday lunch Grandad washes up while we have our coffee.',
      },
      {
        pl: 'Karolina *zmywa* regularnie: zawsze wtedy, kiedy kończą się widelce.',
        ru: 'Каролина моет посуду регулярно: каждый раз, когда кончаются вилки.',
        en: 'Karolina washes up regularly: every time she runs out of forks.',
      },
      {
        pl: 'Przez pierwszy rok w Londynie *zmywał* naczynia w restauracji, którą dziś sam prowadzi.',
        ru: 'Первый год в Лондоне он мыл посуду в ресторане, который сегодня держит сам.',
        en: 'In his first year in London he washed dishes in the restaurant he now runs himself.',
      },
    ],
    together: [
      { pl: '*zmywać* naczynia', ru: 'мыть посуду', en: 'to wash the dishes' },
      { pl: '*zmywać* podłogę', ru: 'мыть пол', en: 'to mop the floor' },
      { pl: '*zmywać* makijaż', ru: 'смывать макияж', en: 'to take your make-up off' },
    ],
    careful: {
      ru: 'Похоже на «смывать», но в туалете просят по-другому: spuść wodę! А если szef zmył ci głowę, шампунь ни при чём: начальник тебя отчитал.',
      en: 'English washes everything, Polish is choosier: dishes zmywam, hands and windows myję, clothes piorę. Say piorę talerze, and they’ll go in with the socks.',
    },
  },

  odkurzacz: {
    plain: {
      pl: 'Głośna maszyna, która zjada kurz z dywanu.',
      ru: 'Kurz – это пыль, а od- значит «прочь». По-русски эта машина пыль сосёт, по-польски прогоняет. Коту всё равно, он уже под диваном.',
      en: 'Kurz is dust, and od- sends it away. The British named theirs after Hoover, and Polish grandmas did the same with Electrolux: they called it elektroluks.',
    },
    uses: [
      {
        pl: 'Wyłącz ten *odkurzacz*, nic nie słyszę!',
        ru: 'Выключи пылесос, ничего не слышу!',
        en: 'Turn that hoover off, I can’t hear a thing!',
      },
      {
        pl: 'Kot boi się *odkurzacza*.',
        ru: 'Кот боится пылесоса.',
        en: 'The cat’s scared of the hoover.',
      },
      {
        pl: 'Przejedź tu jeszcze raz *odkurzaczem*.',
        ru: 'Пройдись тут ещё раз пылесосом.',
        en: 'Run the hoover over this bit again.',
      },
      {
        pl: 'Znalazłam twój kolczyk w *odkurzaczu*.',
        ru: 'Твоя серёжка нашлась в пылесосе.',
        en: 'I found your earring in the hoover.',
      },
      {
        pl: 'Mamy dwa *odkurzacze* i zero chęci.',
        ru: 'У нас два пылесоса и ни капли желания.',
        en: 'We’ve got two hoovers and zero motivation.',
      },
      {
        pl: 'Przetestowałam pięć *odkurzaczy*. Kot się wyprowadził.',
        ru: 'Я испытала пять пылесосов. Кот съехал.',
        en: 'I’ve tested five hoovers. The cat’s moved out.',
      },
    ],
    examples: [
      {
        pl: 'Nasz *odkurzacz* strasznie hałasuje, więc sprzątam tylko w dzień.',
        ru: 'Наш пылесос страшно шумит, поэтому я убираю только днём.',
        en: 'Our vacuum cleaner’s terribly loud, so I only clean during the day.',
      },
      {
        pl: 'Pan Rudek jeździ po salonie na automatycznym *odkurzaczu* i twierdzi, że sprząta.',
        ru: 'Рудек катается по гостиной на роботе-пылесосе и утверждает, что убирается.',
        en: 'Rudek rides round the living room on the robot vacuum cleaner and says he’s cleaning.',
      },
      {
        pl: 'Gdy tylko wyciągam *odkurzacz*, wszyscy domownicy przypominają sobie o pilnych sprawach na mieście.',
        ru: 'Стоит мне достать пылесос, как все домашние вспоминают о срочных делах в городе.',
        en: 'The moment I get the hoover out, everyone at home remembers something urgent to do in town.',
      },
    ],
    together: [
      { pl: 'worek do *odkurzacza*', ru: 'мешок для пылесоса', en: 'a vacuum cleaner bag' },
      {
        pl: '*odkurzacz* bezprzewodowy',
        ru: 'беспроводной пылесос',
        en: 'a cordless vacuum cleaner',
      },
    ],
    careful: {
      ru: 'Пылесосить – odkurzać: odkurzam dywan. А «вытирать пыль» – wycierać kurze: тряпкой и почему-то во множественном числе.',
      en: 'Odkurzać looks like “to dust”, but it means “to hoover”: odkurzam dywan. Dusting is wycierać kurze: with a cloth and, for some reason, in the plural.',
    },
  },

  pranie: {
    plain: {
      pl: 'Ubrania: najpierw brudne, potem mokre, w końcu czyste.',
      ru: 'И стирка, и бельё на верёвке: одно слово на всё, что происходит с одеждой между корзиной и шкафом. А wyjdzie w praniu – это «там видно будет».',
      en: 'One word for everything that happens to clothes between the basket and the wardrobe: the washing you do and the washing you hang out. Wyjdzie w praniu is “we’ll see how it goes”.',
    },
    uses: [
      {
        pl: 'Wstawiam *pranie*, masz coś białego?',
        ru: 'Запускаю стирку, есть что-нибудь белое?',
        en: 'I’m putting a wash on. Got anything white?',
      },
      {
        pl: 'Dziś bez *prania*, nie ma wody.',
        ru: 'Сегодня без стирки: нет воды.',
        en: 'No washing today, the water’s off.',
      },
      {
        pl: 'Zajmij się *praniem*, ja gotuję.',
        ru: 'Займись стиркой, а я готовлю.',
        en: 'You see to the washing, I’m cooking.',
      },
      {
        pl: 'Ta plama nie zejdzie w *praniu*.',
        ru: 'Это пятно не отстирается.',
        en: 'That stain won’t come out in the wash.',
      },
      {
        pl: 'Zrobiłam dziś trzy *prania*!',
        ru: 'У меня сегодня было три стирки!',
        en: 'I’ve done three loads today!',
      },
      {
        pl: 'Po urlopie czeka nas pięć *prań*.',
        ru: 'После отпуска нас ждёт пять стирок.',
        en: 'There are five loads waiting for us after the holiday.',
      },
    ],
    examples: [
      {
        pl: 'Zanim wyjdziesz, powieś *pranie*, bo do jutra zacznie śmierdzieć.',
        ru: 'Прежде чем уйти, развесь бельё, а то к завтрашнему дню оно начнёт вонять.',
        en: 'Hang the washing out before you go, or it’ll start to smell by tomorrow.',
      },
      {
        pl: 'Dzejson wrzucił do *prania* jedną czerwoną skarpetkę. Teraz cała siłownia ćwiczy na różowo.',
        ru: 'Джейсон бросил в стирку один красный носок. Теперь весь спортзал тренируется в розовом.',
        en: 'Dzejson put one red sock in the wash. Now the whole gym works out in pink.',
      },
      {
        pl: 'Umowa wyglądała idealnie, ale w *praniu* wyszło, ile w niej niejasnych punktów.',
        ru: 'Договор выглядел идеально, но на деле выяснилось, сколько в нём неясных мест.',
        en: 'The contract looked perfect, but in practice it turned out to be full of vague clauses.',
      },
    ],
    together: [
      { pl: 'rozwiesić *pranie*', ru: 'развесить бельё', en: 'to hang out the washing' },
      { pl: 'proszek do *prania*', ru: 'стиральный порошок', en: 'washing powder' },
      { pl: '*pranie* mózgu', ru: 'промывка мозгов', en: 'brainwashing' },
      { pl: '*pranie* brudnych pieniędzy', ru: 'отмывание денег', en: 'money laundering' },
    ],
    careful: {
      ru: 'Русское «бельё» – это три польских слова: на верёвке pranie, на кровати pościel, под одеждой bielizna. Поэтому rozwieś pranie, но zmień pościel.',
      en: 'Washing isn’t washing-up: robię pranie is about clothes, zmywam about dishes. For yourself it’s myję się: pranie comes with a spin cycle.',
    },
  },

  zlew: {
    plain: {
      pl: 'Jest w kuchni pod kranem. Brudne talerze czekają w nim na cud.',
      ru: 'Раковина, но только кухонная: та, где сковородка «отмокает» с прошлого воскресенья.',
      en: 'The sink, but only the one in the kitchen. Home to the frying pan that’s been “soaking” since Sunday.',
    },
    uses: [
      {
        pl: 'Nowy *zlew*, a już cieknie!',
        ru: 'Раковина новая, а уже течёт!',
        en: 'A new sink, and it’s leaking already!',
      },
      {
        pl: 'Kuchnia bez *zlewu*? Jak to?',
        ru: 'Кухня без раковины? Это как?',
        en: 'A kitchen without a sink? How’s that possible?',
      },
      {
        pl: '– Gdzie kosz? – Pod *zlewem*.',
        ru: '– Где мусорное ведро? – Под раковиной.',
        en: '“Where’s the bin?” “Under the sink.”',
      },
      {
        pl: 'Zostaw garnek w *zlewie*, niech odmoknie.',
        ru: 'Оставь кастрюлю в раковине, пусть отмокнет.',
        en: 'Leave the pan in the sink to soak.',
      },
      {
        pl: 'Nie wylewaj oleju do *zlewu*!',
        ru: 'Не выливай масло в раковину!',
        en: 'Don’t pour oil down the sink!',
      },
      {
        pl: 'Dwa *zlewy*, a zmywać nie ma komu.',
        ru: 'Две раковины, а мыть посуду некому.',
        en: 'Two sinks, and nobody to do the washing-up.',
      },
    ],
    examples: [
      {
        pl: '*Zlew* się zatkał i woda nie schodzi. Może pan dziś przyjść?',
        ru: 'Раковина засорилась, вода не уходит. Вы можете прийти сегодня?',
        en: 'The sink’s blocked and the water won’t drain. Can you come today?',
      },
      {
        pl: 'Teodor układa brudne talerze w *zlewie* według wielkości. Umyć ich jeszcze nie zdążył.',
        ru: 'Теодор складывает грязные тарелки в раковине по размеру. Помыть их он пока не успел.',
        en: 'Teodor stacks the dirty plates in the sink by size. He hasn’t got round to washing them yet.',
      },
      {
        pl: 'Obrączka wpadła jej do *zlewu* i hydraulik musiał rozkręcić pół kuchni, żeby ją wyjąć.',
        ru: 'Обручальное кольцо упало у неё в раковину, и сантехнику пришлось разобрать полкухни, чтобы его достать.',
        en: 'Her wedding ring fell down the sink, and the plumber had to take half the kitchen apart to get it out.',
      },
    ],
    together: [
      { pl: 'zatkany *zlew*', ru: 'засорившаяся раковина', en: 'a blocked sink' },
      { pl: '*zlew* pełen naczyń', ru: 'полная раковина посуды', en: 'a sink full of dishes' },
      {
        pl: 'szafka pod *zlewem*',
        ru: 'шкафчик под раковиной',
        en: 'the cupboard under the sink',
      },
    ],
    careful: {
      ru: 'Руки и лицо моют не в zlewie, а в umywalce: umyj ręce w umywalce. Морская раковина – muszla, но унитаз по-польски – тоже muszla, так что уточняй.',
      en: 'The one in the bathroom is an umywalka. Zlew is for plates, umywalka is for hands and faces: umyj ręce w umywalce.',
    },
  },

  bałagan: {
    plain: {
      pl: 'Wszystko leży, ale nie tam, gdzie powinno.',
      ru: 'Тот же балаган, только без клоунов: носки на лампе, крошки в кровати и «не трогай, я знаю, где что лежит».',
      en: 'Socks on the lamp, crumbs in the bed and “don’t touch, I know where everything is”. The word has travelled: in Hebrew a mess is a balagan too.',
    },
    uses: [
      { pl: 'Ale tu *bałagan*!', ru: 'Ну и кавардак тут!', en: 'What a mess!' },
      {
        pl: 'Nie znoszę *bałaganu*.',
        ru: 'Терпеть не могу беспорядок.',
        en: 'I can’t stand mess.',
      },
      {
        pl: 'Nie patrz na ten *bałagan*, wchodź!',
        ru: 'Не смотри на этот беспорядок, заходи!',
        en: 'Don’t look at the mess, come in!',
      },
      {
        pl: 'Co zrobimy z tym *bałaganem*?',
        ru: 'Что будем делать с этим бардаком?',
        en: 'What are we going to do about this mess?',
      },
      {
        pl: 'W tym *bałaganie* niczego nie znajdę.',
        ru: 'Я ничего не найду в этом хаосе.',
        en: 'I’ll never find anything in this mess.',
      },
      {
        pl: 'Kto tu narobił takiego *bałaganu*?',
        ru: 'Кто тут устроил такой беспорядок?',
        en: 'Who made all this mess?',
      },
    ],
    examples: [
      {
        pl: 'Przepraszam za *bałagan*, dopiero wczoraj wróciliśmy z urlopu.',
        ru: 'Извини за беспорядок, мы только вчера вернулись из отпуска.',
        en: 'Sorry about the mess, we only got back from our holiday yesterday.',
      },
      {
        pl: 'Karolina zdążyła schować *bałagan* przed wizytą mamy. Szafy lepiej nie otwierać.',
        ru: 'Каролина успела спрятать беспорядок до прихода мамы. Шкаф лучше не открывать.',
        en: 'Karolina managed to hide the mess before her mum came. Better not open the wardrobe.',
      },
      {
        pl: 'Po zmianie systemu zapanował w dokumentach taki *bałagan*, że wypłaty przyszły z tygodniowym opóźnieniem.',
        ru: 'После смены системы в документах воцарился такой хаос, что зарплаты пришли на неделю позже.',
        en: 'After they changed the system, the paperwork was in such a mess that our wages came a week late.',
      },
    ],
    together: [
      { pl: 'zrobić *bałagan*', ru: 'устроить беспорядок', en: 'to make a mess' },
      { pl: 'twórczy *bałagan*', ru: 'творческий беспорядок', en: 'creative chaos' },
      { pl: '*bałagan* w głowie', ru: 'каша в голове', en: 'a head that’s all over the place' },
      { pl: '*bałagan* w papierach', ru: 'беспорядок в бумагах', en: 'paperwork in a mess' },
    ],
    careful: {
      ru: 'Русский балаган кривляется и кричит, польский молча лежит на полу: mam bałagan w pokoju. «Прекратите балаган!» – dość tego cyrku!',
      en: 'Zrobiłem bałagan is about crumbs and socks. If you’ve made a mess of something at work, it’s nawaliłem, or nawaliłam if you’re a woman.',
    },
  },

  domofon: {
    plain: {
      pl: 'Dzwonisz nim z ulicy, a ktoś w mieszkaniu pyta: „Kto tam?”.',
      ru: 'Переводить нечего, и ответ на kto tam? знаком каждому: to ja! А вот вопрос курьера стоит выучить: jaki jest kod do domofonu?',
      en: 'The buzzer downstairs and the handset by your door. Kto tam?, it crackles, “who’s there?”, and the whole world gives the same useless answer: to ja!, “it’s me!”',
    },
    uses: [
      {
        pl: '*Domofon* dzwoni, odbierz!',
        ru: 'Домофон звонит, возьми трубку!',
        en: 'That’s the intercom. Can you get it?',
      },
      {
        pl: 'Wpisz kod do *domofonu*.',
        ru: 'Набери код домофона.',
        en: 'Key in the door code.',
      },
      {
        pl: 'Zadzwoń *domofonem*, otworzę ci.',
        ru: 'Позвони в домофон, я тебе открою.',
        en: 'Buzz me and I’ll let you in.',
      },
      {
        pl: 'Znowu coś trzeszczy w *domofonie*.',
        ru: 'Опять что-то трещит в домофоне.',
        en: 'The intercom’s crackling again.',
      },
      {
        pl: 'Dwa *domofony*, a i tak wszyscy pukają.',
        ru: 'Два домофона, а все всё равно стучат.',
        en: 'Two intercoms, and everybody still knocks.',
      },
      {
        pl: 'W piątek wymiana *domofonów*, bądź w domu.',
        ru: 'В пятницу меняют домофоны, будь дома.',
        en: 'They’re replacing the intercoms on Friday, so be at home.',
      },
    ],
    examples: [
      {
        pl: '*Domofon* nie działa, zaraz zejdę i ci otworzę.',
        ru: 'Домофон не работает, сейчас спущусь и открою тебе.',
        en: 'The intercom isn’t working. I’ll come down and let you in.',
      },
      {
        pl: 'Bociana odbiera *domofon* arią. Listonosz już się przyzwyczaił i śpiewa refren.',
        ru: 'Бочана отвечает по домофону арией. Почтальон уже привык и поёт припев.',
        en: 'Bociana answers the intercom with an aria. The postman’s used to it by now and sings the chorus.',
      },
      {
        pl: 'Roznosiciel ulotek dzwoni *domofonem* do wszystkich po kolei, aż ktoś go w końcu wpuści.',
        ru: 'Разносчик листовок звонит в домофон всем подряд, пока кто-нибудь его наконец не впустит.',
        en: 'The leaflet man buzzes every flat in turn until somebody finally lets him in.',
      },
    ],
    together: [
      { pl: 'nazwisko na *domofonie*', ru: 'фамилия на домофоне', en: 'your name on the buzzer' },
      { pl: '*domofon* z kamerą', ru: 'домофон с камерой', en: 'a video intercom' },
    ],
    careful: {
      ru: 'Код и ключ по-русски «от», а по-польски – do: kod do domofonu, klucz do mieszkania. И звонят не «в» домофон, а просто domofonem.',
      en: 'Zadzwoń on its own usually means “phone me”. For the buzzer say zadzwoń domofonem, and for the bell on the door itself zadzwoń do drzwi.',
    },
  },

  posprzątać: {
    plain: {
      pl: 'Zrobić tak, żeby było czysto i wszystko leżało na swoim miejscu.',
      ru: 'Родня слов «опрятный» и «прятать», и это многое объясняет: бывает уборка с ведром и шваброй, а бывает за пять минут до гостей. Глагол один и тот же.',
      en: 'English tidies the bedroom but cleans the bathroom. In Polish one verb does both, and every child knows the question: posprzątałeś pokój?, “have you tidied your room?”',
    },
    uses: [
      {
        pl: 'Zaraz *posprzątam*, naprawdę!',
        ru: 'Сейчас уберу, честное слово!',
        en: 'I’ll tidy up in a minute, I promise!',
      },
      {
        pl: '*Posprzątaj* po sobie.',
        ru: 'Убери за собой.',
        en: 'Clean up after yourself.',
      },
      {
        pl: 'Kto *posprząta* w kuchni?',
        ru: 'Кто уберёт на кухне?',
        en: 'Who’s going to clean the kitchen?',
      },
      {
        pl: 'Cały dzień sprzątała i nie *posprzątała*.',
        ru: 'Весь день убирала, да так и не убрала.',
        en: 'She cleaned all day and still didn’t get it done.',
      },
      {
        pl: 'Nie *sprzątaj* teraz, dziecko śpi.',
        ru: 'Не убирай сейчас, ребёнок спит.',
        en: 'Don’t clean now, the baby’s asleep.',
      },
      {
        pl: 'W soboty *sprzątamy*, w niedziele bałaganimy.',
        ru: 'По субботам убираем, по воскресеньям опять разводим бардак.',
        en: 'On Saturdays we tidy up, on Sundays we mess it all up again.',
      },
    ],
    examples: [
      {
        pl: 'W piątek oddajemy klucze, więc musimy *posprzątać* całe mieszkanie.',
        ru: 'В пятницу отдаём ключи, так что надо убрать всю квартиру.',
        en: 'We’re handing back the keys on Friday, so we’ve got to clean the whole flat.',
      },
      {
        pl: 'Szarlotka *posprzątała* moje biurko. Jest pięknie, tylko gdzie jest mój laptop?',
        ru: 'Шарлотка прибралась у меня на столе. Красота, только где мой ноутбук?',
        en: 'Szarlotka has tidied my desk. It looks lovely, but where’s my laptop?',
      },
      {
        pl: 'Właściciele psów mają obowiązek *sprzątać* po swoich pupilach, ale trawnik pod blokiem mówi co innego.',
        ru: 'Владельцы собак обязаны убирать за своими питомцами, но газон у дома говорит об обратном.',
        en: 'Dog owners have to clean up after their pets, but the lawn outside our block tells a different story.',
      },
    ],
    together: [
      { pl: '*posprzątać* ze stołu', ru: 'убрать со стола', en: 'to clear the table' },
      {
        pl: '*posprzątać* na błysk',
        ru: 'убрать до блеска',
        en: 'to leave everything spotless',
      },
      { pl: '*sprzątać* po kimś', ru: 'убирать за кем-то', en: 'to clean up after someone' },
    ],
    careful: {
      ru: 'Ubrać – это одеть ребёнка или нарядить ёлку, а не убрать. Убирают так: posprzątaj pokój. А на просьбу ubierz pokój принесут гирлянду.',
      en: 'To get one dirty thing clean, say wyczyścić: wyczyść piekarnik, “clean the oven”. Posprzątać is for places: posprzątaj w kuchni.',
    },
  },

  wynieść: {
    plain: {
      pl: 'Wziąć coś w ręce i wyjść z tym z pokoju albo z domu.',
      ru: 'Самая короткая прогулка дня: до мусорного бака и обратно. А в счёте wynosi – уже о деньгах: rachunek wynosi sto złotych, «счёт на сто злотых».',
      en: 'The shortest walk of the day: to the bins and back. On a bill, though, wynosi is about money: rachunek wynosi sto złotych, “it comes to a hundred zlotys”.',
    },
    uses: [
      {
        pl: '*Wyniosę* krzesła na balkon, świeci słońce.',
        ru: 'Вынесу стулья на балкон, там солнце.',
        en: 'I’ll take the chairs out onto the balcony, the sun’s out.',
      },
      {
        pl: '*Wyniesiesz* to do piwnicy?',
        ru: 'Отнесёшь это в подвал?',
        en: 'Will you take this down to the cellar?',
      },
      {
        pl: '*Wynieś* choinkę, jest marzec!',
        ru: 'Вынеси ёлку, уже март!',
        en: 'Take the Christmas tree out, it’s March!',
      },
      {
        pl: 'Złodzieje *wynieśli* nawet lodówkę.',
        ru: 'Воры вынесли даже холодильник.',
        en: 'The burglars even took the fridge.',
      },
      {
        pl: 'Nie *wynoś* tego, to się przyda!',
        ru: 'Не выноси это, ещё пригодится!',
        en: 'Don’t take that out, we might need it!',
      },
      {
        pl: 'Zawsze ja *wynoszę* śmieci, dziś wyniesiesz ty!',
        ru: 'Мусор всегда выношу я, сегодня вынесешь ты!',
        en: 'I’m always the one taking the rubbish out. Today it’s your turn!',
      },
    ],
    examples: [
      {
        pl: 'Śmieci zabierają w czwartek rano, więc *wynieś* worek już dziś wieczorem.',
        ru: 'Мусор забирают в четверг утром, так что вынеси мешок уже сегодня вечером.',
        en: 'They collect the rubbish on Thursday morning, so take the bag out tonight.',
      },
      {
        pl: 'Profesor Żubrowski *wynosi* śmieci w krawacie. Nigdy nie wiadomo, kogo się spotka przy śmietniku.',
        ru: 'Профессор Жубровский выносит мусор в галстуке. Никогда не знаешь, кого встретишь у бака.',
        en: 'Professor Żubrowski wears a tie to take the rubbish out. You never know who you’ll meet by the bins.',
      },
      {
        pl: 'Szacunek do książek *wyniosła* z domu, bo dziadek prowadził małą drukarnię.',
        ru: 'Уважение к книгам у неё из дома: дедушка держал маленькую типографию.',
        en: 'She got her respect for books from home: her grandfather ran a small printing house.',
      },
    ],
    together: [
      { pl: '*wynieść* śmieci', ru: 'вынести мусор', en: 'to take out the rubbish' },
      { pl: '*wynoś* się!', ru: 'убирайся!', en: 'get out!' },
      {
        pl: '*wynosić* pod niebiosa',
        ru: 'превозносить до небес',
        en: 'to praise to the skies',
      },
    ],
    careful: {
      ru: '«Я его не выношу» – nie znoszę go. А nie wynoszę go значит только, что ты не несёшь его на улицу.',
      en: 'English takes out the rubbish, the dog and a date. Polish only carries the rubbish: wynieść śmieci. The dog is wyprowadzić psa, the date zaprosić na kolację.',
    },
  },

  podlać: {
    plain: {
      pl: 'Dać kwiatom pić, zanim będzie za późno.',
      ru: 'Напоить фикус, пока он жив. Об этом просят соседей перед отпуском, а через две недели становится ясно, кто настоящий друг.',
      en: 'Giving your plants a drink. You ask a neighbour to do it while you’re away, and two weeks later you know whether you’ve got a real friend.',
    },
    uses: [
      {
        pl: '*Podlej* bazylię, bo już mdleje.',
        ru: 'Полей базилик, он уже в обмороке.',
        en: 'Water the basil, it’s about to faint.',
      },
      {
        pl: 'Nie *podlewaj* kaktusa, utopisz go!',
        ru: 'Не поливай кактус, утопишь!',
        en: 'Don’t water the cactus, you’ll drown it!',
      },
      {
        pl: '*Podleję* ogród, jak zajdzie słońce.',
        ru: 'Полью сад, когда сядет солнце.',
        en: 'I’ll water the garden when the sun goes down.',
      },
      {
        pl: 'On *podlał* sztuczne kwiaty!',
        ru: 'Он полил искусственные цветы!',
        en: 'He’s watered the plastic flowers!',
      },
      {
        pl: 'Podlewałam codziennie, raz nie *podlałam* i uschły.',
        ru: 'Я поливала каждый день, один раз не полила – и они засохли.',
        en: 'I watered them every day. I missed once, and they died.',
      },
      {
        pl: '*Podlewam* pomidory deszczówką.',
        ru: 'Поливаю помидоры дождевой водой.',
        en: 'I water my tomatoes with rainwater.',
      },
    ],
    examples: [
      {
        pl: 'Nie zapomnij *podlać* kwiatów na balkonie, od tygodnia nie padało.',
        ru: 'Не забудь полить цветы на балконе, дождя не было уже неделю.',
        en: 'Don’t forget to water the plants on the balcony, it hasn’t rained for a week.',
      },
      {
        pl: 'Profesor *podlewa* kwiaty i czyta im gazetę. Fikus najbardziej lubi sport.',
        ru: 'Профессор поливает цветы и читает им газету. Фикус больше всего любит спорт.',
        en: 'The professor waters his plants and reads them the paper. The rubber plant likes the sports pages best.',
      },
      {
        pl: 'Przez całe lato *podlewałam* sąsiadom ogród i dopiero we wrześniu odkryłam, że mają automatyczne podlewanie.',
        ru: 'Всё лето я поливала соседям сад и только в сентябре обнаружила, что у них автоматический полив.',
        en: 'I watered the neighbours’ garden all summer, and only in September did I discover that they had automatic sprinklers.',
      },
    ],
    together: [
      { pl: '*podlać* kwiaty', ru: 'полить цветы', en: 'to water the plants' },
      { pl: '*podlewać* raz w tygodniu', ru: 'поливать раз в неделю', en: 'to water once a week' },
      {
        pl: '*podlać* mięso winem',
        ru: 'полить мясо вином',
        en: 'to add a splash of wine to the meat',
      },
    ],
    careful: {
      ru: '«Полей цветы» – podlej kwiaty. А polej! просят за столом, когда рюмки пустые. И «подлить кофе» – не podlać, а dolać: dolać ci kawy?',
      en: 'The plants in your flat are kwiaty, “flowers”, even if they’ve never bloomed in their lives: podlej kwiaty covers the cactus too.',
    },
  },
};
