import type { Entry } from '../../dictionary.ts';

export const entries: Record<string, Entry> = {
  'chętnie bym': {
    plain: {
      pl: 'Mam na coś ochotę. Zaraz potem często słychać „ale”.',
      ru: '«Я бы с радостью…» Дальше всё решает одно слово: прозвучало ale – тебе вежливо отказали, не прозвучало – человек правда хочет.',
      en: '“I’d love to…” Now listen for one word: ale, “but”. If it comes, you’ve been politely turned down. If it doesn’t, they really mean it.',
    },
    uses: [
      {
        pl: '*Chętnie bym* coś zjadł.',
        ru: 'Я бы чего-нибудь съел.',
        en: 'I’d love something to eat.',
      },
      {
        pl: '*Chętnie bym* z tobą zatańczyła.',
        ru: 'Я бы с радостью с тобой потанцевала.',
        en: 'I’d love to dance with you.',
      },
      {
        pl: '*Chętnie byś* się teraz zdrzemnął, co?',
        ru: 'Сейчас бы вздремнуть, да?',
        en: 'You’d love a nap right now, wouldn’t you?',
      },
      {
        pl: 'Mama *chętnie by* cię poznała.',
        ru: 'Мама была бы рада с тобой познакомиться.',
        en: 'Mum would love to meet you.',
      },
      {
        pl: '*Chętnie byśmy* kupili to mieszkanie.',
        ru: 'Мы бы с радостью купили эту квартиру.',
        en: 'We’d love to buy this flat.',
      },
      {
        pl: '*Chętnie bym* zadzwoniła, ale padł mi telefon.',
        ru: 'Я бы с радостью позвонила, но у меня сел телефон.',
        en: 'I’d love to call, but my phone’s died.',
      },
    ],
    examples: [
      {
        pl: '*Chętnie bym* zapłacił kartą, ale tutaj biorą tylko gotówkę.',
        ru: 'Я бы с радостью заплатил картой, но здесь берут только наличные.',
        en: 'I’d gladly pay by card, but they only take cash here.',
      },
      {
        pl: 'Pan Rudek *chętnie by* wam pomógł, ale właśnie znalazł wygodną pozycję.',
        ru: 'Рудек с радостью бы вам помог, но он как раз удобно улёгся.',
        en: 'Rudek would gladly help you, but he’s only just got comfortable.',
      },
      {
        pl: '*Chętnie byśmy* kogoś zatrudnili, gdyby ktokolwiek odpowiedział na nasze ogłoszenie.',
        ru: 'Мы бы с радостью кого-нибудь наняли, если бы хоть кто-то откликнулся на наше объявление.',
        en: 'We’d gladly take someone on if anybody at all had answered our ad.',
      },
    ],
    together: [
      {
        pl: '*chętnie bym* się czegoś napił',
        ru: 'я бы чего-нибудь выпил',
        en: 'I could do with a drink',
      },
      { pl: '*chętnie bym* się przeszła', ru: 'я бы прогулялась', en: 'I fancy a walk' },
      {
        pl: 'sam *chętnie bym* się dowiedział',
        ru: 'я бы и сам хотел это знать',
        en: 'I’d love to know that myself',
      },
    ],
    careful: {
      ru: 'Русское «бы» не меняется, а польское меняется: chętnie bym poszła – я бы пошла, chętnie by poszła – она бы пошла. Одна буква, и хочет уже кто-то другой.',
      en: 'After chętnie bym comes the past form, not the basic one: a man says chętnie bym poszedł, a woman chętnie bym poszła. Never chętnie bym iść.',
    },
  },
  niestety: {
    plain: {
      pl: 'Od tego słowa często zaczyna się zła wiadomość.',
      ru: 'Слышишь niestety – готовься к плохой новости. Иногда это и весь ответ: на вопрос «Билеты есть?» кассир вздыхает: «Niestety».',
      en: 'The word that warns you bad news is coming. Sometimes it’s the whole answer: ask for two tickets, hear niestety, and you know they’ve sold out.',
    },
    uses: [
      { pl: '*Niestety* nie wiem.', ru: 'К сожалению, не знаю.', en: 'I’m afraid I don’t know.' },
      {
        pl: '*Niestety* muszę już iść.',
        ru: 'К сожалению, мне уже пора.',
        en: 'I’m afraid I have to go.',
      },
      {
        pl: 'Pan doktor *niestety* dziś nie przyjmuje.',
        ru: 'Доктор, к сожалению, сегодня не принимает.',
        en: 'I’m afraid the doctor isn’t seeing patients today.',
      },
      {
        pl: 'Teściowa ma *niestety* rację.',
        ru: 'Тёща, увы, права.',
        en: 'My mother-in-law is right, unfortunately.',
      },
      {
        pl: 'Znowu przegraliśmy, *niestety*.',
        ru: 'Мы опять проиграли, увы.',
        en: 'We lost again, unfortunately.',
      },
      {
        pl: '– Zostało ciasto? – *Niestety*.',
        ru: '– Пирог остался? – Увы, нет.',
        en: '“Is there any cake left?” “I’m afraid not.”',
      },
    ],
    examples: [
      {
        pl: '*Niestety* nie mamy tych butów w rozmiarze czterdzieści dwa.',
        ru: 'К сожалению, в сорок втором размере этих ботинок нет.',
        en: 'I’m afraid we don’t have these shoes in a forty-two.',
      },
      {
        pl: 'Dzejson zawołał: „Koniec!”. *Niestety* miał na myśli rozgrzewkę.',
        ru: 'Джейсон крикнул: «Всё!» К сожалению, он имел в виду разминку.',
        en: 'Dzejson shouted, “That’s it!” Unfortunately, he meant the warm-up.',
      },
      {
        pl: 'Lek działa świetnie, ale *niestety* ma tyle skutków ubocznych, że lekarz kazał go odstawić.',
        ru: 'Лекарство помогает отлично, но, к сожалению, у него столько побочных эффектов, что врач его отменил.',
        en: 'The medicine works brilliantly, but unfortunately it has so many side effects that the doctor told me to stop taking it.',
      },
    ],
    together: [
      { pl: '*niestety* tak', ru: 'увы, да', en: 'I’m afraid so' },
      { pl: '*niestety* nie', ru: 'увы, нет', en: 'I’m afraid not' },
      { pl: 'no *niestety*', ru: 'что ж, увы', en: 'that’s how it is, I’m afraid' },
    ],
    careful: {
      ru: '«К сожалению» отделяют запятой, а niestety обычно нет: Niestety nie mam czasu. Ona niestety wyjechała.',
      en: '“Unfortunately” takes a comma, niestety usually doesn’t: Niestety nie mam czasu. It’s lighter, too: people say it all day long, like “I’m afraid”.',
    },
  },
  'innym razem': {
    plain: {
      pl: 'Nie dziś, ale kiedyś później. Czasem to znaczy „nigdy”.',
      ru: 'Вежливое «не сегодня». Если тут же предлагают другой день, вы увидитесь. Если нет, то, скорее всего, никогда.',
      en: 'A polite “not today”. If another day follows, you’ll see each other. If it doesn’t, the answer may well be “never”.',
    },
    uses: [
      {
        pl: 'Opowiem ci *innym razem*.',
        ru: 'Расскажу в другой раз.',
        en: 'I’ll tell you another time.',
      },
      {
        pl: '*Innym razem* chętnie, ale nie dziś.',
        ru: 'В другой раз с удовольствием, но не сегодня.',
        en: 'I’d love to another time, just not today.',
      },
      {
        pl: 'Raz płacę ja, *innym razem* ona.',
        ru: 'То плачу я, то она.',
        en: 'Sometimes I pay, sometimes she does.',
      },
      {
        pl: 'Możemy to zrobić *innym razem*?',
        ru: 'Может, сделаем это в другой раз?',
        en: 'Can we do this another time?',
      },
      {
        pl: '*Innym razem* było jeszcze gorzej.',
        ru: 'А в другой раз было ещё хуже.',
        en: 'Another time it was even worse.',
      },
      {
        pl: 'Zostawmy to na *inny raz*.',
        ru: 'Оставим это на другой раз.',
        en: 'Let’s leave it for another time.',
      },
    ],
    examples: [
      {
        pl: 'Dziś mam tylko chwilę, więc o szczegółach porozmawiamy *innym razem*.',
        ru: 'Сегодня у меня всего минутка, подробности обсудим в другой раз.',
        en: 'I’ve only got a minute today, so let’s go over the details another time.',
      },
      {
        pl: 'Pan Rudek na każde zaproszenie odpowiada: „*Innym razem*”. Od dwunastu lat.',
        ru: 'Рудек на каждое приглашение отвечает: «В другой раз». Вот уже двенадцать лет.',
        en: 'Rudek answers every invitation with “Another time”. He’s been doing it for twelve years.',
      },
      {
        pl: 'Jeśli nie masz teraz głowy do rachunków, możemy do tego wrócić *innym razem*.',
        ru: 'Если тебе сейчас не до счетов, можем вернуться к этому в другой раз.',
        en: 'If you can’t face the bills right now, we can come back to them another time.',
      },
    ],
    together: [
      {
        pl: 'ale o tym *innym razem*',
        ru: 'но об этом в другой раз',
        en: 'but that’s a story for another time',
      },
      {
        pl: 'wpaść *innym razem*',
        ru: 'заскочить в другой раз',
        en: 'to drop by another time',
      },
      {
        pl: 'no to *innym razem*',
        ru: 'ну, значит, в другой раз',
        en: 'another time, then',
      },
    ],
    careful: {
      ru: 'Рука тянется написать drugi raz, но это «второй раз». «В другой раз» – innym razem, без всякого «в».',
      en: 'The clock measures czas, but an occasion is raz: pierwszy raz, trzy razy, innym razem. So it’s never innym czasem.',
    },
  },
  plany: {
    plain: {
      pl: 'To, co chcemy robić jutro, w weekend albo latem.',
      ru: 'Скажи mam już plany, и вежливый отказ готов. Планом считается всё: и Париж, и вечер на диване с сериалом.',
      en: 'Say mam już plany and you’ve turned somebody down politely. Anything counts as a plan: Paris, or an evening on the sofa with a series.',
    },
    uses: [
      {
        pl: 'Jakie masz *plany* na wieczór?',
        ru: 'Какие у тебя планы на вечер?',
        en: 'What are your plans for this evening?',
      },
      {
        pl: 'Nie mam żadnych *planów*.',
        ru: 'У меня нет никаких планов.',
        en: 'I haven’t got any plans.',
      },
      {
        pl: '*Plany* się zmieniły.',
        ru: 'Планы изменились.',
        en: 'There’s been a change of plan.',
      },
      {
        pl: 'Wbrew *planom* zostaliśmy do rana.',
        ru: 'Вопреки планам мы остались до утра.',
        en: 'We hadn’t planned to, but we stayed till morning.',
      },
      {
        pl: 'Co z naszymi *planami* na lato?',
        ru: 'Что с нашими планами на лето?',
        en: 'What about our plans for the summer?',
      },
      {
        pl: 'Nie mów mamie o naszych *planach*.',
        ru: 'Не говори маме о наших планах.',
        en: 'Don’t tell Mum about our plans.',
      },
    ],
    examples: [
      {
        pl: 'W tym roku nie robimy *planów*, jedziemy tam, gdzie będzie ciepło.',
        ru: 'В этом году мы не строим планов: поедем туда, где будет тепло.',
        en: 'We’re not making plans this year. We’ll just go wherever it’s warm.',
      },
      {
        pl: 'Teodor ma *plany* na dziesięć lat do przodu, tylko nie na dzisiejszy wieczór.',
        ru: 'У Теодора планы на десять лет вперёд, только не на сегодняшний вечер.',
        en: 'Teodor has the next ten years planned out, just not tonight.',
      },
      {
        pl: 'Nasze *plany* legły w gruzach, kiedy linie lotnicze odwołały wszystkie loty.',
        ru: 'Наши планы рухнули, когда авиакомпания отменила все рейсы.',
        en: 'Our plans fell apart when the airline cancelled all its flights.',
      },
    ],
    together: [
      { pl: 'robić *plany*', ru: 'строить планы', en: 'to make plans' },
      { pl: '*plany* na przyszłość', ru: 'планы на будущее', en: 'plans for the future' },
      { pl: 'mieć coś w *planach*', ru: 'планировать что-то', en: 'to be planning something' },
      {
        pl: 'pokrzyżować komuś *plany*',
        ru: 'спутать кому-то все планы',
        en: 'to mess up someone’s plans',
      },
    ],
    careful: {
      ru: 'По-русски планы строят, по-польски – делают: robić plany. А один plan – это часто расписание: plan lekcji, plan dnia.',
      en: 'When it’s about time, “for” is na, not dla: plany na weekend. And a single plan is often a timetable or a map: plan lekcji, plan miasta.',
    },
  },
  'dzięki, że': {
    plain: {
      pl: 'Miłe słowa do kogoś, kto coś dla nas zrobił.',
      ru: 'Спасибо – и сразу за что: что ждёшь, что веришь, что вовремя молчишь. Так говорят своим, а врачу или начальнику – dziękuję, że.',
      en: 'Thanks for something a person does: for waiting, for trusting you, for keeping quiet. It’s for friends. With a boss or a doctor, say dziękuję, że.',
    },
    uses: [
      { pl: '*Dzięki, że* jesteś!', ru: 'Спасибо, что ты есть!', en: 'Thanks for being there!' },
      {
        pl: '*Dzięki, że* zadzwoniłeś.',
        ru: 'Спасибо, что позвонил.',
        en: 'Thanks for calling.',
      },
      {
        pl: '*Dziękuję, że* pan zadzwonił.',
        ru: 'Спасибо, что позвонили.',
        en: 'Thank you for calling, sir.',
      },
      {
        pl: '*Dzięki, że* na mnie zaczekałaś.',
        ru: 'Спасибо, что подождала меня.',
        en: 'Thanks for waiting for me.',
      },
      {
        pl: '*Dzięki, że* wpadliście!',
        ru: 'Спасибо, что заглянули!',
        en: 'Thanks for dropping by, everyone!',
      },
      {
        pl: '*Dzięki, że* się nie śmiejesz.',
        ru: 'Спасибо, что не смеёшься.',
        en: 'Thanks for not laughing.',
      },
    ],
    examples: [
      {
        pl: '*Dzięki, że* podlewałaś moje kwiaty, wszystkie przeżyły.',
        ru: 'Спасибо, что поливала мои цветы, все живы.',
        en: 'Thanks for watering my plants, they’ve all survived.',
      },
      {
        pl: '*Dzięki, że* zostawiłeś mi kawałek tortu, Dzejson. Świeczka była pyszna.',
        ru: 'Спасибо, что оставил мне кусочек торта, Джейсон. Свечка была очень вкусная.',
        en: 'Thanks for leaving me a slice of cake, Dzejson. The candle was delicious.',
      },
      {
        pl: '*Dzięki, że* stanąłeś po mojej stronie, kiedy wszyscy inni udawali, że nic nie słyszą.',
        ru: 'Спасибо, что встал на мою сторону, когда все остальные делали вид, что ничего не слышат.',
        en: 'Thanks for taking my side when everyone else was pretending not to hear.',
      },
    ],
    together: [
      { pl: '*dzięki, że* pytasz', ru: 'спасибо, что спрашиваешь', en: 'thanks for asking' },
      {
        pl: '*dzięki, że* dałeś znać',
        ru: 'спасибо, что дал знать',
        en: 'thanks for letting me know',
      },
      {
        pl: '*dzięki, że* mi przypomniałaś',
        ru: 'спасибо, что напомнила',
        en: 'thanks for reminding me',
      },
    ],
    careful: {
      ru: 'Dzięki tobie – не «спасибо тебе», а «благодаря тебе»: Dzięki tobie zdążyliśmy na pociąg. Просто «спасибо» – dzięki или dziękuję ci.',
      en: 'With a thing it’s za: dzięki za kawę. With something a person did, it’s że and the whole story: dzięki, że poczekałeś, literally “thanks that you waited”.',
    },
  },
  'ominie mnie': {
    plain: {
      pl: 'Coś ciekawego będzie, ale beze mnie.',
      ru: 'По-польски не ты пропускаешь вечеринку, а она проходит мимо тебя: ominęła mnie impreza. Обычно это говорят с досадой, а о скучном собрании – с облегчением.',
      en: 'In Polish you don’t miss the party, the party goes past you: ominęła mnie impreza. Usually that’s a shame. With a dull meeting, it’s a relief.',
    },
    uses: [
      { pl: 'Co *mnie ominęło*?', ru: 'Что тут было без меня?', en: 'What did I miss?' },
      {
        pl: 'Nic cię nie *ominęło*.',
        ru: 'Ничего интересного без тебя не было.',
        en: 'You didn’t miss a thing.',
      },
      {
        pl: '*Ominęła mnie* cała zabawa.',
        ru: 'Всё веселье прошло без меня.',
        en: 'I missed all the fun.',
      },
      {
        pl: 'Zawsze *omija mnie* to, co najlepsze.',
        ru: 'Всё самое лучшее вечно проходит мимо меня.',
        en: 'I always miss the best bits.',
      },
      {
        pl: 'Pospiesz się, bo *ominie cię* deser!',
        ru: 'Поторопись, а то останешься без десерта!',
        en: 'Hurry up or you’ll miss dessert!',
      },
      {
        pl: 'Na szczęście *ominęły nas* korki.',
        ru: 'К счастью, в пробки мы не попали.',
        en: 'Luckily, we missed the traffic.',
      },
    ],
    examples: [
      {
        pl: 'Wyszłam po popcorn i *ominęła mnie* najważniejsza scena.',
        ru: 'Я вышла за попкорном и пропустила самую важную сцену.',
        en: 'I went out for popcorn and missed the most important scene.',
      },
      {
        pl: 'Profesor Żubrowski zasnął na własnym wykładzie i *ominęły go* oklaski.',
        ru: 'Профессор Жубровский уснул на собственной лекции и пропустил аплодисменты.',
        en: 'Professor Żubrowski fell asleep at his own lecture and missed the applause.',
      },
      {
        pl: 'Grypa położyła do łóżka całą rodzinę, a mnie jakimś cudem *ominęła*.',
        ru: 'Грипп уложил в постель всю семью, а меня каким-то чудом обошёл стороной.',
        en: 'Flu laid the whole family low, but by some miracle it passed me by.',
      },
    ],
    together: [
      {
        pl: 'sporo *cię ominęło*',
        ru: 'без тебя много всего было',
        en: 'you missed a lot',
      },
      {
        pl: 'kara *go nie ominie*',
        ru: 'наказания ему не избежать',
        en: 'he won’t get away with it',
      },
      {
        pl: 'ta przyjemność *mnie ominęła*',
        ru: 'этого счастья мне не досталось',
        en: 'I was spared that pleasure',
      },
    ],
    careful: {
      ru: 'Важно, кто кого обходит. Omijam koncerty – это ты обходишь их стороной, как лужи. Ominął mnie koncert – он прошёл без тебя, и тебе жаль.',
      en: 'English “miss” has other Polish words too. A person: tęsknię za tobą. A bus: uciekł mi autobus. Ominąć is for parties, matches and news.',
    },
  },
  wymówka: {
    plain: {
      pl: 'Nieprawdziwy powód, kiedy po prostu nam się nie chce.',
      ru: '«Собака съела тетрадку» – вечная классика. Это причина, которую придумали, чтобы чего-то не делать. А честная причина – powód.',
      en: '“The dog ate my homework” is the classic one. It’s a reason you invent to get out of something. A true reason is a powód.',
    },
    uses: [
      { pl: 'To tylko *wymówka*!', ru: 'Это просто отговорка!', en: 'That’s just an excuse!' },
      {
        pl: 'Na wszystko masz *wymówkę*!',
        ru: 'У тебя на всё есть отговорка!',
        en: 'You’ve got an excuse for everything!',
      },
      {
        pl: 'Nie potrzebujesz żadnej *wymówki*.',
        ru: 'Тебе не нужны отговорки.',
        en: 'You don’t need an excuse.',
      },
      {
        pl: 'Zaskocz mnie nową *wymówką*.',
        ru: 'Удиви меня новой отговоркой.',
        en: 'Surprise me with a new excuse.',
      },
      {
        pl: 'Dwie *wymówki* w jednym zdaniu!',
        ru: 'Две отговорки в одном предложении!',
        en: 'Two excuses in one sentence!',
      },
      {
        pl: 'Tym razem bez *wymówek*!',
        ru: 'На этот раз без отговорок!',
        en: 'No excuses this time!',
      },
    ],
    examples: [
      {
        pl: 'Ból głowy to jego ulubiona *wymówka*, kiedy trzeba posprzątać.',
        ru: 'Головная боль – его любимая отговорка, когда надо убираться.',
        en: 'A headache is his favourite excuse when there’s tidying up to do.',
      },
      {
        pl: 'Dzejson nie uznaje *wymówek*: kogo bolą nogi, ten ćwiczy ręce.',
        ru: 'Джейсон не признаёт отговорок: у кого болят ноги, тот качает руки.',
        en: 'Dzejson doesn’t accept excuses: if your legs are sore, you train your arms.',
      },
      {
        pl: 'Brak czasu to wygodna *wymówka*, ale na seriale jakoś zawsze go znajdujesz.',
        ru: 'Нехватка времени – удобная отговорка, но на сериалы ты его почему-то всегда находишь.',
        en: '“No time” is a convenient excuse, but you always seem to find some for your series.',
      },
    ],
    together: [
      { pl: 'szukać *wymówek*', ru: 'искать отговорки', en: 'to look for excuses' },
      { pl: 'wymyślić *wymówkę*', ru: 'придумать отговорку', en: 'to make up an excuse' },
      { pl: 'kiepska *wymówka*', ru: 'слабая отговорка', en: 'a lame excuse' },
    ],
    careful: {
      ru: 'Robić komuś wymówki – не отговариваться, а выговаривать, упрекать: mama robi mi wymówki, że rzadko dzwonię. А если хвалят твою wymowę, радуйся: это произношение.',
      en: 'Don’t translate “make excuses” word for word: robić komuś wymówki is to reproach somebody. Mama robi mi wymówki: I don’t call enough, and she’s letting me know.',
    },
  },
  odmawiać: {
    plain: {
      pl: 'Mówić „nie”, kiedy ktoś o coś prosi albo coś proponuje.',
      ru: 'Говорить «нет». За столом у польской бабушки это почти невозможно. И «отказывать», и «отказываться» по-польски – одно слово.',
      en: 'To say no, which is next to impossible at a Polish grandma’s table. Odmawiać is a habit, odmówić is one clear no.',
    },
    uses: [
      {
        pl: 'Czemu ciągle mi *odmawiasz*?',
        ru: 'Почему ты мне всё время отказываешь?',
        en: 'Why do you keep turning me down?',
      },
      {
        pl: 'Babci się nie *odmawia*.',
        ru: 'Бабушке не отказывают.',
        en: 'You don’t say no to Grandma.',
      },
      {
        pl: 'Bank *odmówił* nam kredytu.',
        ru: 'Банк отказал нам в кредите.',
        en: 'The bank turned us down for a loan.',
      },
      {
        pl: 'Dzieci *odmówiły* zjedzenia brokułów.',
        ru: 'Дети отказались есть брокколи.',
        en: 'The kids refused to eat their broccoli.',
      },
      {
        pl: 'Zwykle odmawiam, ale dziś nie *odmówię*.',
        ru: 'Обычно я отказываюсь, но сегодня не откажусь.',
        en: 'I usually say no, but today I won’t.',
      },
      {
        pl: '*Odmów* grzecznie i nie tłumacz się.',
        ru: 'Откажись вежливо и не оправдывайся.',
        en: 'Say no politely and don’t explain yourself.',
      },
    ],
    examples: [
      {
        pl: 'Zaproponowali jej awans, ale *odmówiła*, bo nie chce pracować w weekendy.',
        ru: 'Ей предложили повышение, но она отказалась: не хочет работать по выходным.',
        en: 'They offered her a promotion, but she turned it down because she doesn’t want to work at weekends.',
      },
      {
        pl: 'Profesor Żubrowski *odmawia* tak uprzejmie, że wszyscy mu za to dziękują.',
        ru: 'Профессор Жубровский отказывает так вежливо, что все его за это благодарят.',
        en: 'Professor Żubrowski says no so politely that everybody thanks him for it.',
      },
      {
        pl: 'Pacjent ma prawo *odmówić* leczenia, nawet jeśli lekarz uważa je za konieczne.',
        ru: 'Пациент вправе отказаться от лечения, даже если врач считает его необходимым.',
        en: 'A patient has the right to refuse treatment even if the doctor thinks it’s necessary.',
      },
    ],
    together: [
      {
        pl: '*odmówić* komuś pomocy',
        ru: 'отказать кому-то в помощи',
        en: 'to refuse to help someone',
      },
      { pl: 'stanowczo *odmówić*', ru: 'решительно отказаться', en: 'to refuse flatly' },
      {
        pl: 'nie *odmawiać* sobie niczego',
        ru: 'ни в чём себе не отказывать',
        en: 'to deny yourself nothing',
      },
      {
        pl: 'samochód *odmówił* posłuszeństwa',
        ru: 'машина забастовала',
        en: 'the car packed up',
      },
    ],
    careful: {
      ru: 'Забудь про -ся и «от»: nie odmówię kawy – не откажусь от кофе. И глагол следом не ставят: «отказался платить» – odmówił zapłaty.',
      en: 'You can’t put a verb after it: “he refused to pay” is odmówił zapłaty. And odmawiać modlitwę has nothing to do with refusing, it means to say a prayer.',
    },
  },
  'obrażać się': {
    plain: {
      pl: 'Nie chcieć z kimś rozmawiać, bo powiedział coś niemiłego.',
      ru: 'Обижаться: надуться, замолчать и ждать, пока спросят, что случилось. На кого – na, из-за чего – o: na brata, o głupi żart.',
      en: 'To take offence: arms folded, “I’m fine”, no calls for a week. It’s na somebody, o something: na brata o głupi żart, “at my brother over a silly joke”.',
    },
    uses: [
      {
        pl: 'Spokojnie, nie *obrażam się*.',
        ru: 'Спокойно, я не обижаюсь.',
        en: 'Relax, I’m not offended.',
      },
      {
        pl: 'Ona *się obraża* o byle co.',
        ru: 'Она обижается на любую ерунду.',
        en: 'She takes offence at the slightest thing.',
      },
      {
        pl: '*Obraziła się* na mnie o to zdjęcie.',
        ru: 'Она обиделась на меня из-за этой фотографии.',
        en: 'She’s in a huff with me over that photo.',
      },
      {
        pl: 'Rzadko się obraża, ale wczoraj *się obraził*.',
        ru: 'Он редко обижается, но вчера обиделся.',
        en: 'He rarely takes offence, but yesterday he did.',
      },
      {
        pl: 'Nie *obrazisz się*, jeśli nie przyjdę?',
        ru: 'Не обидишься, если я не приду?',
        en: 'You won’t be offended if I don’t come, will you?',
      },
      {
        pl: 'Nie *obraź się*, ale strasznie fałszujesz.',
        ru: 'Не обижайся, но ты ужасно фальшивишь.',
        en: 'No offence, but you’re horribly out of tune.',
      },
    ],
    examples: [
      {
        pl: 'Sąsiadka *obraziła się*, bo nie zaprosiliśmy jej na urodziny.',
        ru: 'Соседка обиделась, что мы не позвали её на день рождения.',
        en: 'Our neighbour took offence because we hadn’t invited her to the birthday party.',
      },
      {
        pl: 'Pan Rudek nigdy się nie *obraża*. On tylko wszystko zapamiętuje.',
        ru: 'Рудек никогда не обижается. Он просто всё запоминает.',
        en: 'Rudek never takes offence. He just remembers everything.',
      },
      {
        pl: 'Zanim *się obrazisz*, zastanów się, czy naprawdę chciała ci zrobić przykrość.',
        ru: 'Прежде чем обижаться, подумай, правда ли она хотела тебя задеть.',
        en: 'Before you take offence, ask yourself whether she really meant to hurt you.',
      },
    ],
    together: [
      {
        pl: 'śmiertelnie *się obrazić*',
        ru: 'смертельно обидеться',
        en: 'to be mortally offended',
      },
      {
        pl: '*obrazić się* na cały świat',
        ru: 'обидеться на весь мир',
        en: 'to be in a huff with the whole world',
      },
      {
        pl: 'nie ma się o co *obrażać*',
        ru: 'не на что обижаться',
        en: 'there’s nothing to take offence at',
      },
    ],
    careful: {
      ru: 'Без się слово злее: obrażać kogoś – оскорблять. Proszę mnie nie obrażać! – Прошу меня не оскорблять!',
      en: 'Drop się and the insult goes the other way: obrażać kogoś is to insult somebody. Proszę mnie nie obrażać! means “please don’t insult me”.',
    },
  },
  schnąć: {
    plain: {
      pl: 'Być mokrym, ale coraz mniej.',
      ru: 'Самая скучная часть стирки. Любимые джинсы schną именно тогда, когда пора выходить. Так же ведут себя краска, волосы и лак на ногтях.',
      en: 'The boring part of doing the washing. Your favourite jeans schną just when it’s time to leave. Paint, hair and nail varnish are no better.',
    },
    uses: [
      {
        pl: 'Pranie *schnie* na balkonie.',
        ru: 'Бельё сохнет на балконе.',
        en: 'The washing’s drying on the balcony.',
      },
      {
        pl: 'Nie otworzę, paznokcie mi *schną*!',
        ru: 'Не открою, у меня лак на ногтях сохнет!',
        en: 'I can’t get the door, my nails are drying!',
      },
      {
        pl: 'Siedzę na słońcu i *schnę*.',
        ru: 'Сижу на солнышке, сохну.',
        en: 'I’m sitting in the sun, drying off.',
      },
      { pl: 'Stój tu i *schnij*!', ru: 'Стой тут и сохни!', en: 'Stand here and dry off!' },
      {
        pl: 'Zanim to *wyschnie*, będzie wiosna.',
        ru: 'Пока это высохнет, весна наступит.',
        en: 'By the time this dries, it’ll be spring.',
      },
      {
        pl: 'Dwa dni schło i nie *wyschło*!',
        ru: 'Два дня сохло и не высохло!',
        en: 'Two days on the line and it’s still wet!',
      },
    ],
    examples: [
      {
        pl: 'Zmokłem w drodze do pracy i teraz moja koszula *schnie* na kaloryferze.',
        ru: 'Я промок по дороге на работу, и теперь моя рубашка сохнет на батарее.',
        en: 'I got soaked on the way to work, and now my shirt’s drying on the radiator.',
      },
      {
        pl: 'Pan Rudek raz wpadł do wanny. Futro dawno wyschło, a duma jeszcze *schnie*.',
        ru: 'Рудек однажды упал в ванну. Шерсть давно высохла, а гордость ещё сохнет.',
        en: 'Rudek once fell into the bath. His fur dried long ago, but his pride is still drying.',
      },
      {
        pl: 'W łazience bez okna ręczniki *schną* całą wieczność, a potem i tak pachną piwnicą.',
        ru: 'В ванной без окна полотенца сохнут целую вечность, а потом всё равно пахнут подвалом.',
        en: 'In a bathroom without a window, towels take forever to dry and still end up smelling like a cellar.',
      },
    ],
    together: [
      { pl: 'szybko *schnie*', ru: 'быстро сохнет', en: 'it dries quickly' },
      { pl: '*schnąć* na powietrzu', ru: 'сохнуть на воздухе', en: 'to dry in the open air' },
      { pl: '*wyschnąć* na wiór', ru: 'высохнуть до хруста', en: 'to go bone dry' },
    ],
    careful: {
      ru: 'О горле говорят с другой приставкой: zaschło mi w gardle – у меня пересохло в горле. И все поймут, что пора ставить чайник.',
      en: '“Dry” is three verbs in Polish. Left alone, things schną. With a hairdryer it’s suszę włosy, and with a tea towel it’s wycieram naczynia.',
    },
  },
  suszarka: {
    plain: {
      pl: 'Dużo hałasu, ciepłe powietrze i po chwili włosy są suche.',
      ru: 'Фен, который вечно кто-то занял. Но и сушилка для белья, и полка для мокрой посуды – тоже suszarka. Поэтому уточняют: do włosów.',
      en: 'The hairdryer someone else is always using. But the clothes horse, the tumble dryer and the dish rack are suszarka too, so to be clear, add do włosów, “for hair”.',
    },
    uses: [
      {
        pl: 'Pożyczysz mi *suszarkę*?',
        ru: 'Одолжишь мне фен?',
        en: 'Can I borrow your hairdryer?',
      },
      {
        pl: 'W hotelu nie ma *suszarki*.',
        ru: 'В отеле нет фена.',
        en: 'There’s no hairdryer in the hotel.',
      },
      {
        pl: 'Wysusz czapkę *suszarką*.',
        ru: 'Высуши шапку феном.',
        en: 'Dry your hat with the hairdryer.',
      },
      {
        pl: 'Pranie wisi na *suszarce*.',
        ru: 'Бельё висит на сушилке.',
        en: 'The washing’s on the clothes horse.',
      },
      {
        pl: 'Dwie *suszarki*, jedno gniazdko.',
        ru: 'Два фена, одна розетка.',
        en: 'Two hairdryers, one socket.',
      },
      {
        pl: 'Pięć *suszarek* naraz i zgasło światło.',
        ru: 'Пять фенов сразу – и погас свет.',
        en: 'Five hairdryers at once and the lights went out.',
      },
    ],
    examples: [
      {
        pl: '*Suszarka* leży w szafce pod umywalką, a czyste ręczniki są na półce.',
        ru: 'Фен лежит в шкафчике под раковиной, а чистые полотенца – на полке.',
        en: 'The hairdryer’s in the cabinet under the washbasin, and there are clean towels on the shelf.',
      },
      {
        pl: 'Klientka opowiedziała Dzejsonowi całe swoje życie, ale *suszarka* zagłuszyła najciekawsze fragmenty.',
        ru: 'Клиентка рассказала Джейсону всю свою жизнь, но самое интересное заглушил фен.',
        en: 'A client told Dzejson her whole life story, but the hairdryer drowned out the best bits.',
      },
      {
        pl: 'Kupiliśmy *suszarkę* bębnową, bo w mieszkaniu bez balkonu nie ma gdzie wieszać prania.',
        ru: 'Мы купили сушильную машину: в квартире без балкона негде развешивать бельё.',
        en: 'We bought a tumble dryer, because in a flat without a balcony there’s nowhere to hang the washing.',
      },
    ],
    together: [
      {
        pl: '*suszarka* do prania',
        ru: 'сушилка для белья',
        en: 'a clothes horse or tumble dryer',
      },
      { pl: '*suszarka* do naczyń', ru: 'сушилка для посуды', en: 'a dish rack' },
      { pl: '*suszarka* do rąk', ru: 'сушилка для рук', en: 'a hand dryer' },
      { pl: '*suszarka* do grzybów', ru: 'сушилка для грибов', en: 'a mushroom dryer' },
    ],
    careful: {
      ru: 'Слово fen не поможет: по-польски это тёплый ветер с гор. А suszarka у водителей – ещё и радар: Uwaga, stoją z suszarką!',
      en: 'Drivers also call a police speed gun suszarka, because that’s what it looks like. Stoją z suszarką! means: slow down.',
    },
  },
  cisza: {
    plain: {
      pl: 'Kiedy nic nie słychać.',
      ru: 'Тишина: в лесу приятная, после шутки неловкая. А с десяти вечера в польских домах cisza nocna, и соседи о ней напомнят.',
      en: 'Silence: lovely in a forest, awful after a joke. From ten at night, blocks of flats in Poland have cisza nocna, quiet hours, and the neighbours will remind you.',
    },
    uses: [
      { pl: 'Nagle zapadła *cisza*.', ru: 'Вдруг стало тихо.', en: 'Suddenly it went quiet.' },
      { pl: 'Proszę o *ciszę*!', ru: 'Прошу тишины!', en: 'Quiet, please!' },
      {
        pl: 'Potrzebuję *ciszy* i kawy.',
        ru: 'Мне нужны тишина и кофе.',
        en: 'I need silence and coffee.',
      },
      {
        pl: 'Cieszę się tą *ciszą*.',
        ru: 'Наслаждаюсь этой тишиной.',
        en: 'I’m enjoying the quiet.',
      },
      {
        pl: 'Siedzieliśmy w *ciszy* przy ognisku.',
        ru: 'Мы сидели в тишине у костра.',
        en: 'We sat in silence by the campfire.',
      },
      {
        pl: 'Dzieci, skąd ta *cisza*?',
        ru: 'Дети, что это у вас так тихо?',
        en: 'Kids, why is it so quiet in there?',
      },
    ],
    examples: [
      {
        pl: 'W nocy była taka *cisza*, że słyszałem zegar w kuchni.',
        ru: 'Ночью было так тихо, что я слышал часы на кухне.',
        en: 'It was so quiet at night that I could hear the kitchen clock.',
      },
      {
        pl: 'Kiedy u Bociany jest *cisza*, sąsiedzi dzwonią i pytają, czy nic się nie stało.',
        ru: 'Когда у Бочаны тихо, соседи звонят и спрашивают, не случилось ли чего.',
        en: 'When it’s quiet at Bociana’s, the neighbours ring to ask if she’s all right.',
      },
      {
        pl: 'Na pytanie, kto zjadł ostatni kawałek sernika, odpowiedziała mi wymowna *cisza*.',
        ru: 'На вопрос, кто доел чизкейк, ответом мне была красноречивая тишина.',
        en: 'When I asked who’d eaten the last slice of cheesecake, the silence said it all.',
      },
    ],
    together: [
      {
        pl: '*cisza* nocna',
        ru: 'ночные часы, когда нельзя шуметь',
        en: 'quiet hours at night',
      },
      { pl: 'minuta *ciszy*', ru: 'минута молчания', en: 'a minute’s silence' },
      { pl: '*cisza* przed burzą', ru: 'затишье перед бурей', en: 'the calm before the storm' },
      { pl: 'przerwać *ciszę*', ru: 'нарушить молчание', en: 'to break the silence' },
    ],
    careful: {
      ru: 'Если нет звуков – cisza, если человек молчит – milczenie: Odpowiedziała milczeniem. Но «минута молчания» – minuta ciszy.',
      en: 'Cisza is when there’s nothing to hear. When a person won’t speak, it’s milczenie: odpowiedziała milczeniem, “she answered with silence”.',
    },
  },
  turniej: {
    plain: {
      pl: 'Dużo graczy, dużo meczów, a wygrywa tylko jeden.',
      ru: 'Много матчей, один победитель, а у всех остальных – отличные отговорки. Годится и для школьных шахмат, и для Уимблдона.',
      en: 'Lots of matches, one winner, and excellent excuses from everyone else. It works for school chess and for Wimbledon alike.',
    },
    uses: [
      {
        pl: 'Babcia wygrała *turniej* brydżowy!',
        ru: 'Бабушка выиграла турнир по бриджу!',
        en: 'Grandma’s won a bridge tournament!',
      },
      {
        pl: 'Odpadłam z *turnieju* przed śniadaniem.',
        ru: 'Я вылетела из турнира ещё до завтрака.',
        en: 'I was out of the tournament before breakfast.',
      },
      {
        pl: 'Przed *turniejem* szachowym zawsze boli ją brzuch.',
        ru: 'Перед шахматным турниром у неё всегда болит живот.',
        en: 'She always gets a stomach ache before a chess tournament.',
      },
      {
        pl: 'Gram dziś w *turnieju*, trzymaj kciuki!',
        ru: 'Сегодня играю в турнире, держи за меня кулаки!',
        en: 'I’m playing in a tournament today, keep your fingers crossed!',
      },
      {
        pl: 'Dwa *turnieje*, trzy kontuzje.',
        ru: 'Два турнира, три травмы.',
        en: 'Two tournaments, three injuries.',
      },
      {
        pl: 'Ile *turniejów* masz na koncie?',
        ru: 'Сколько турниров у тебя на счету?',
        en: 'How many tournaments have you played in?',
      },
    ],
    examples: [
      {
        pl: 'W sobotę w naszej szkole jest *turniej* siatkówki, przyjdźcie kibicować!',
        ru: 'В субботу в нашей школе турнир по волейболу, приходите болеть!',
        en: 'There’s a volleyball tournament at our school on Saturday, come and cheer us on!',
      },
      {
        pl: 'Dzejson wygrał *turniej* siłowania na rękę, a wieczorem nie mógł otworzyć słoika.',
        ru: 'Джейсон выиграл турнир по армрестлингу, а вечером не смог открыть банку.',
        en: 'Dzejson won an arm-wrestling tournament, and that evening he couldn’t open a jar.',
      },
      {
        pl: 'Po trzech miesiącach treningów okazało się, że na *turniej* trzeba było się zapisać jeszcze w maju.',
        ru: 'После трёх месяцев тренировок выяснилось, что записываться на турнир надо было ещё в мае.',
        en: 'After three months of training, it turned out we should have signed up for the tournament back in May.',
      },
    ],
    together: [
      {
        pl: 'brać udział w *turnieju*',
        ru: 'участвовать в турнире',
        en: 'to take part in a tournament',
      },
      {
        pl: 'zapisać się na *turniej*',
        ru: 'записаться на турнир',
        en: 'to sign up for a tournament',
      },
      { pl: '*turniej* rycerski', ru: 'рыцарский турнир', en: 'a jousting tournament' },
    ],
    careful: {
      ru: '«Турнир по шахматам» – turniej szachowy, без всякого po. А бегуны и пловцы едут na zawody: это не «заводы», а «соревнования».',
      en: 'Sweating? You’re w turnieju: Gram w turnieju. Eating ice cream in the stands? You’re na turnieju: Byliśmy na turnieju rycerskim.',
    },
  },
  'nie dam rady': {
    plain: {
      pl: 'Chcę, ale nie mogę: nie mam czasu albo siły.',
      ru: 'Хочется, но не получится: не хватает времени, сил или места для третьей порции. Звучит мягче, чем nie mogę.',
      en: 'You’d like to, but there isn’t enough time, strength or room for a third helping. It’s gentler than a flat nie mogę.',
    },
    uses: [
      {
        pl: '*Nie dam rady* wstać o piątej.',
        ru: 'Я не смогу встать в пять утра.',
        en: 'There’s no way I can get up at five.',
      },
      {
        pl: 'Sam *nie dasz rady*, pomogę ci.',
        ru: 'Один ты не справишься, я помогу.',
        en: 'You won’t manage on your own, I’ll help.',
      },
      {
        pl: '*Nie damy rady* na siódmą.',
        ru: 'К семи мы не успеем.',
        en: 'We won’t make it for seven.',
      },
      {
        pl: '*Nie dała rady* przyjechać.',
        ru: 'Она не смогла приехать.',
        en: 'She couldn’t make it.',
      },
      {
        pl: '*Nie dadzą rady* tego unieść.',
        ru: 'Они это не поднимут.',
        en: 'They won’t be able to lift it.',
      },
      {
        pl: '– Da się taniej? – *Nie da rady*.',
        ru: '– А дешевле можно? – Никак.',
        en: '“Could you go any cheaper?” “No chance.”',
      },
    ],
    examples: [
      {
        pl: 'Dziś *nie dam rady* ugotować obiadu, zamówmy pizzę.',
        ru: 'Сегодня у меня нет сил готовить обед, давай закажем пиццу.',
        en: 'I can’t face cooking today, let’s order a pizza.',
      },
      {
        pl: 'Karolina obiecała sobie tydzień bez czekolady, ale *nie dała rady* wytrzymać nawet do obiadu.',
        ru: 'Каролина решила неделю прожить без шоколада, но не продержалась и до обеда.',
        en: 'Karolina promised herself a week without chocolate, but she didn’t even make it to lunch.',
      },
      {
        pl: 'Jeśli do piątku nie przywiozą płytek, *nie damy rady* skończyć remontu przed świętami.',
        ru: 'Если до пятницы не привезут плитку, мы не успеем закончить ремонт до праздников.',
        en: 'If the tiles don’t arrive by Friday, we won’t be able to finish the renovation before Christmas.',
      },
    ],
    together: [
      {
        pl: 'chyba *nie dam rady*',
        ru: 'наверное, не смогу',
        en: 'I don’t think I can make it',
      },
      {
        pl: 'w życiu *nie dam rady*',
        ru: 'да я в жизни не справлюсь',
        en: 'there’s no way I can do it',
      },
      {
        pl: 'już *nie dam rady*',
        ru: 'всё, больше не могу',
        en: 'that’s it, I can’t manage any more',
      },
    ],
    careful: {
      ru: 'Dam radę, но nie dam rady: после nie меняется последняя буква. Nie dam radę услышишь и от поляков, но это ошибка.',
      en: 'Dam radę, but nie dam rady: one little nie changes the last letter. You’ll hear nie dam radę from Poles too, but it’s a mistake.',
    },
  },
  'przydać się': {
    plain: {
      pl: 'Być potrzebnym, czasem dopiero po latach w szafie.',
      ru: 'Из-за этого слова в польских подвалах нет места: może się przyda – а вдруг пригодится. Для чего-то – do: przyda się do remontu.',
      en: 'The reason Polish cellars are full: może się przyda, “it might come in handy one day”. Kurtka ci się przyda: you’ll be glad of a jacket.',
    },
    uses: [
      {
        pl: 'Zostaw ten sznurek, *przyda się*!',
        ru: 'Оставь эту верёвочку, пригодится!',
        en: 'Keep that bit of string, it’ll come in handy!',
      },
      {
        pl: 'Twoja rada bardzo mi *się przydała*.',
        ru: 'Твой совет мне очень пригодился.',
        en: 'Your advice was really useful.',
      },
      {
        pl: 'Kartony *przydadzą się* do przeprowadzki.',
        ru: 'Коробки пригодятся для переезда.',
        en: 'The boxes will come in handy for the move.',
      },
      {
        pl: 'Jutro *przyda się* parasol.',
        ru: 'Завтра пригодится зонт.',
        en: 'You’ll need an umbrella tomorrow.',
      },
      {
        pl: 'Tutaj parasol *przydaje się* codziennie.',
        ru: 'Здесь зонт нужен каждый день.',
        en: 'Here you need an umbrella every day.',
      },
      {
        pl: '*Przydałby się* urlop.',
        ru: 'Отпуск бы не помешал.',
        en: 'I could do with a holiday.',
      },
    ],
    examples: [
      {
        pl: 'Weź ładowarkę, na pewno *się przyda* w pociągu.',
        ru: 'Возьми зарядку, в поезде точно пригодится.',
        en: 'Take your charger, you’ll definitely need it on the train.',
      },
      {
        pl: 'Teodor ma w garażu trzysta śrubek i wierzy, że każda kiedyś *się przyda*.',
        ru: 'У Теодора в гараже триста винтиков, и он верит, что каждый когда-нибудь пригодится.',
        en: 'Teodor has three hundred screws in his garage and believes each one will come in handy one day.',
      },
      {
        pl: 'Nigdy nie sądziłam, że szkolna łacina *przyda mi się* w aptece.',
        ru: 'Никогда не думала, что школьная латынь пригодится мне в аптеке.',
        en: 'I never thought my school Latin would come in handy at the chemist’s.',
      },
    ],
    together: [
      { pl: 'zawsze *się przyda*', ru: 'всегда пригодится', en: 'it always comes in handy' },
      {
        pl: 'na coś *się przyda*',
        ru: 'на что-нибудь да сгодится',
        en: 'it’ll be useful for something',
      },
      { pl: '*przydać się* w życiu', ru: 'пригодиться в жизни', en: 'to be useful in life' },
    ],
    careful: {
      ru: 'Przydałoby się posprzątać – не мечта, а намёк: «неплохо бы убраться», и убираться, скорее всего, тебе.',
      en: 'Przydałoby się posprzątać sounds like a passing thought, but it’s a hint: the place needs tidying, and they mean you.',
    },
  },
  ślub: {
    plain: {
      pl: 'Dwoje ludzi mówi sobie „tak” w kościele albo w urzędzie.',
      ru: 'Минута, когда двое говорят «да»: в костёле, в загсе или на пляже. Brać ślub – и «жениться», и «выходить замуж», одно на двоих.',
      en: 'The moment two people say “I do”: in church, at the registry office or on a beach. To get married is brać ślub, literally “to take a wedding”.',
    },
    uses: [
      {
        pl: 'Biorą *ślub* w czerwcu.',
        ru: 'Они женятся в июне.',
        en: 'They’re getting married in June.',
      },
      {
        pl: 'Nie chcą *ślubu*, chcą psa.',
        ru: 'Они хотят не свадьбу, а собаку.',
        en: 'They don’t want a wedding, they want a dog.',
      },
      {
        pl: 'Dzień przed *ślubem* zgubił obrączki.',
        ru: 'За день до свадьбы он потерял кольца.',
        en: 'The day before the wedding he lost the rings.',
      },
      {
        pl: 'Są już rok po *ślubie*.',
        ru: 'Они женаты уже год.',
        en: 'They’ve been married for a year.',
      },
      {
        pl: 'Wzięli dwa *śluby*, oba ze sobą.',
        ru: 'Они женились дважды, и оба раза друг на друге.',
        en: 'They’ve got married twice, both times to each other.',
      },
      {
        pl: 'W maju jest mało *ślubów*.',
        ru: 'В мае свадеб мало.',
        en: 'There aren’t many weddings in May.',
      },
    ],
    examples: [
      {
        pl: 'Na *ślub* przyszła tylko rodzina i kilkoro przyjaciół.',
        ru: 'На церемонию пришли только родные и несколько друзей.',
        en: 'Only family and a few friends came to the ceremony.',
      },
      {
        pl: 'Bociana płakała na *ślubie* tak głośno, że nikt nie usłyszał „tak”.',
        ru: 'На свадьбе Бочана рыдала так громко, что никто не услышал «да».',
        en: 'Bociana cried so loudly at the wedding that nobody heard the “I do”.',
      },
      {
        pl: 'Według przesądu *ślub* trzeba brać w miesiącu, który ma w nazwie literę „r”.',
        ru: 'По примете, жениться надо в тот месяц, в польском названии которого есть буква r.',
        en: 'Superstition says you should get married in a month with an “r” in its Polish name.',
      },
    ],
    together: [
      { pl: 'wziąć *ślub*', ru: 'пожениться', en: 'to get married' },
      { pl: '*ślub* kościelny', ru: 'венчание', en: 'a church wedding' },
      { pl: '*ślub* cywilny', ru: 'роспись в загсе', en: 'a civil ceremony' },
    ],
    careful: {
      ru: 'Застолье и танцы до утра – уже wesele. На ślub могут позвать, а на wesele нет, так что читай приглашение внимательно.',
      en: 'The party that goes on until morning is the wesele, not the ślub. You can be invited to one without the other, so read the card carefully.',
    },
  },
  'na żywo': {
    plain: {
      pl: 'Nie z płyty ani z nagrania, tylko tu i teraz.',
      ru: 'И «в прямом эфире», и «вживую»: концерт, матч, человек, которого раньше было видно только на экране. Ошибки уже не вырезать.',
      en: 'Happening right now, with no second take: a show, a match, a concert. Also “in person”, when you meet someone you’ve only seen on a screen.',
    },
    uses: [
      {
        pl: 'Oglądamy mecz *na żywo*.',
        ru: 'Смотрим матч в прямом эфире.',
        en: 'We’re watching the match live.',
      },
      {
        pl: '*Na żywo* wygląda zupełnie inaczej.',
        ru: 'В жизни она выглядит совсем иначе.',
        en: 'She looks completely different in person.',
      },
      {
        pl: 'Widziałam go *na żywo*!',
        ru: 'Я видела его вживую!',
        en: 'I’ve seen him in the flesh!',
      },
      {
        pl: 'Gramy *na żywo* w każdy piątek.',
        ru: 'Играем вживую каждую пятницу.',
        en: 'We play live every Friday.',
      },
      {
        pl: 'Relacja *na żywo* z Krakowa.',
        ru: 'Прямая трансляция из Кракова.',
        en: 'Live coverage from Kraków.',
      },
      {
        pl: 'To leci *na żywo*?',
        ru: 'Это идёт в прямом эфире?',
        en: 'Is this going out live?',
      },
    ],
    examples: [
      {
        pl: 'Ten zespół trzeba usłyszeć *na żywo*, płyta to nie to samo.',
        ru: 'Эту группу надо слушать вживую, на записи это совсем не то.',
        en: 'You’ve got to hear this band live. The album just isn’t the same.',
      },
      {
        pl: 'Karolina kichnęła *na żywo* i dostała dwieście wiadomości: „Na zdrowie!”.',
        ru: 'Каролина чихнула в прямом эфире и получила двести сообщений «Будь здорова!».',
        en: 'Karolina sneezed on air and got two hundred messages saying “Bless you!”',
      },
      {
        pl: 'Przez telefon wydawał się nieśmiały, a *na żywo* nie dał nikomu dojść do słowa.',
        ru: 'По телефону он казался застенчивым, а вживую никому и слова вставить не дал.',
        en: 'He seemed shy on the phone, but in person nobody else could get a word in.',
      },
    ],
    together: [
      { pl: 'muzyka *na żywo*', ru: 'живая музыка', en: 'live music' },
      { pl: 'program *na żywo*', ru: 'передача в прямом эфире', en: 'a live show' },
      {
        pl: 'śpiewać *na żywo*',
        ru: 'петь вживую, не под фонограмму',
        en: 'to sing live, not mime',
      },
    ],
    careful: {
      ru: 'Музыка по-русски «живая», а по-польски – na żywo: muzyka na żywo. Слово żywy – о том, кто жив: żywa ryba.',
      en: '“Live” goes after the noun: muzyka na żywo, koncert na żywo. Żywy means “alive”: żywa ryba is a live fish, not a fish on air.',
    },
  },
  naraz: {
    plain: {
      pl: 'W tej samej chwili, nie po kolei.',
      ru: 'Звонит телефон, убегает молоко, просыпается ребёнок, и всё это naraz. Жизнь не умеет стоять в очереди.',
      en: 'The phone rings, the milk boils over and the baby wakes up, all naraz. Life rarely waits its turn.',
    },
    uses: [
      { pl: 'Nie wszyscy *naraz*!', ru: 'Не все сразу!', en: 'One at a time, please!' },
      {
        pl: 'Dzwonią dwa telefony *naraz*.',
        ru: 'Звонят сразу два телефона.',
        en: 'Two phones are ringing at once.',
      },
      {
        pl: 'Mówicie oboje *naraz*, nic nie rozumiem.',
        ru: 'Вы оба говорите одновременно, ничего не понимаю.',
        en: 'You’re both talking at once, I can’t follow a thing.',
      },
      {
        pl: 'Wszystkiego *naraz* nie zrobisz.',
        ru: 'Всего сразу не сделаешь.',
        en: 'You can’t do everything at once.',
      },
      {
        pl: 'Nie bierz dwóch tabletek *naraz*.',
        ru: 'Не принимай две таблетки сразу.',
        en: 'Don’t take two tablets at once.',
      },
      {
        pl: 'Śmiała się i płakała *naraz*.',
        ru: 'Она смеялась и плакала одновременно.',
        en: 'She was laughing and crying at the same time.',
      },
    ],
    examples: [
      {
        pl: 'Nie umiem robić dwóch rzeczy *naraz*, więc najpierw kawa, potem praca.',
        ru: 'Я не умею делать два дела сразу, так что сначала кофе, потом работа.',
        en: 'I can’t do two things at once, so coffee first, then work.',
      },
      {
        pl: 'Szarlotka chciała przywitać się ze wszystkimi *naraz* i przewróciła stół.',
        ru: 'Шарлотка хотела поздороваться со всеми сразу и опрокинула стол.',
        en: 'Szarlotka tried to say hello to everyone at once and knocked the table over.',
      },
      {
        pl: 'Zepsuły się *naraz* pralka, lodówka i samochód, więc o wakacjach możemy zapomnieć.',
        ru: 'Разом сломались стиралка, холодильник и машина, так что об отпуске можно забыть.',
        en: 'The washing machine, the fridge and the car all broke down at once, so we can forget about a holiday.',
      },
    ],
    together: [
      { pl: 'wszystko *naraz*', ru: 'всё сразу', en: 'everything at once' },
      { pl: 'za dużo *naraz*', ru: 'слишком много сразу', en: 'too much at once' },
      { pl: 'po dwa schodki *naraz*', ru: 'через ступеньку', en: 'two stairs at a time' },
    ],
    careful: {
      ru: 'Русское «сразу» делится надвое: «немедленно» – od razu, «одновременно» – naraz. А zaraz – «через минутку»: Zaraz przyjdę, ale nie zrobię wszystkiego naraz!',
      en: '“At once” has two meanings, and naraz covers only one: at the same time. For “immediately”, say od razu: Zadzwoń od razu!',
    },
  },
  zaproszenie: {
    plain: {
      pl: 'Słowa albo kartka: „Przyjdź do nas!”.',
      ru: 'Золотые буквы на открытке или «заходи в пятницу» в телефоне. А zapraszam! – «прошу, проходите» – слышно каждый день: на кассе, у врача, в ресторане.',
      en: 'Gold letters on a card, or “come round on Friday” on your phone. Its cousin zapraszam! is “do come in” or “next, please”: at the doctor’s, at the till, in a restaurant.',
    },
    uses: [
      {
        pl: 'Dostałam *zaproszenie* na ślub byłego.',
        ru: 'Мне пришло приглашение на свадьбу бывшего.',
        en: 'I’ve had an invitation to my ex’s wedding.',
      },
      {
        pl: 'Bez *zaproszenia* nas nie wpuszczą.',
        ru: 'Без приглашения нас не пустят.',
        en: 'They won’t let us in without an invitation.',
      },
      {
        pl: 'Wstęp tylko z *zaproszeniem*.',
        ru: 'Вход только по приглашению.',
        en: 'Admission by invitation only.',
      },
      {
        pl: 'Na *zaproszeniu* jest zła data.',
        ru: 'В приглашении не та дата.',
        en: 'The date on the invitation is wrong.',
      },
      {
        pl: 'Mam dwa *zaproszenia* na tę samą sobotę.',
        ru: 'У меня два приглашения на одну и ту же субботу.',
        en: 'I’ve got two invitations for the same Saturday.',
      },
      {
        pl: 'Sto *zaproszeń* i jedna obrażona ciocia.',
        ru: 'Сто приглашений и одна обиженная тётя.',
        en: 'A hundred invitations and one offended aunt.',
      },
    ],
    examples: [
      {
        pl: 'Przyjęliśmy *zaproszenie* sąsiadów i w sobotę idziemy do nich na grilla.',
        ru: 'Мы приняли приглашение соседей и в субботу идём к ним на шашлыки.',
        en: 'We’ve accepted the neighbours’ invitation, so on Saturday we’re going round for a barbecue.',
      },
      {
        pl: 'Szarlotka rozesłała *zaproszenia* na sylwestra już w lutym.',
        ru: 'Шарлотка разослала приглашения на Новый год ещё в феврале.',
        en: 'Szarlotka sent out her New Year’s Eve invitations back in February.',
      },
      {
        pl: 'Odrzuciłam jego *zaproszenie* do znajomych, a w poniedziałek okazało się, że to nasz nowy szef.',
        ru: 'Я отклонила его заявку в друзья, а в понедельник оказалось, что это наш новый начальник.',
        en: 'I declined his friend request, and on Monday it turned out he was our new boss.',
      },
    ],
    together: [
      { pl: 'przyjąć *zaproszenie*', ru: 'принять приглашение', en: 'to accept an invitation' },
      { pl: 'odrzucić *zaproszenie*', ru: 'отклонить приглашение', en: 'to decline an invitation' },
      { pl: '*zaproszenie* do znajomych', ru: 'заявка в друзья', en: 'a friend request' },
      {
        pl: '*zaproszenie* na rozmowę',
        ru: 'приглашение на собеседование',
        en: 'an invitation to an interview',
      },
    ],
    careful: {
      ru: 'На событие зовут через na, в место – через do, и никакого w: zaproszenie na ślub, но zaproszenie do teatru.',
      en: '“To” is na for an event and do for a place: zaproszenie na ślub, but zaproszenie do teatru.',
    },
  },
  urlop: {
    plain: {
      pl: 'Kilka dni bez pracy, ale z pensją.',
      ru: 'Двадцать или двадцать шесть дней в году, когда за отдых ещё и платят. Четыре из них можно взять прямо в то же утро, одним звонком: это urlop na żądanie.',
      en: 'Twenty or twenty-six days a year when you’re paid to do nothing. Four of them you can take that very morning, with a single phone call: that’s urlop na żądanie.',
    },
    uses: [
      { pl: 'Biorę *urlop* w maju.', ru: 'Беру отпуск в мае.', en: 'I’m taking time off in May.' },
      {
        pl: 'Szef nie dał mi *urlopu*.',
        ru: 'Начальник не дал мне отпуск.',
        en: 'My boss wouldn’t give me time off.',
      },
      {
        pl: 'Skończ to przed *urlopem*.',
        ru: 'Закончи это до отпуска.',
        en: 'Finish it before your holiday.',
      },
      {
        pl: 'Od jutra jestem na *urlopie*!',
        ru: 'С завтрашнего дня я в отпуске!',
        en: 'I’m on holiday from tomorrow!',
      },
      {
        pl: 'Oba *urlopy* spędziliśmy na remoncie.',
        ru: 'Оба отпуска у нас ушли на ремонт.',
        en: 'We spent both our holidays doing up the flat.',
      },
      {
        pl: 'Sierpień, czas *urlopów*. Nikt nie odbiera.',
        ru: 'Август, пора отпусков. Никто не берёт трубку.',
        en: 'August, holiday season. Nobody’s picking up the phone.',
      },
    ],
    examples: [
      {
        pl: 'Zostało mi jeszcze pięć dni *urlopu*, wykorzystam je w grudniu.',
        ru: 'У меня осталось ещё пять дней отпуска, отгуляю их в декабре.',
        en: 'I’ve still got five days of leave, and I’ll use them up in December.',
      },
      {
        pl: 'Pan Rudek nie bierze *urlopu*, bo nie wie, od czego miałby odpoczywać.',
        ru: 'Рудек не берёт отпуск: он не знает, от чего ему отдыхать.',
        en: 'Rudek never takes a holiday, because he can’t think what he’d need a rest from.',
      },
      {
        pl: 'Podczas *urlopu* nie odbieram służbowego telefonu, więc w pilnych sprawach proszę pisać do mojego zespołu.',
        ru: 'Во время отпуска я не отвечаю на рабочий телефон, поэтому по срочным вопросам пишите, пожалуйста, моим коллегам.',
        en: 'I don’t answer my work phone while I’m on leave, so for anything urgent, please write to my team.',
      },
    ],
    together: [
      { pl: 'iść na *urlop*', ru: 'уйти в отпуск', en: 'to go on leave' },
      { pl: '*urlop* na żądanie', ru: 'отпуск день в день', en: 'leave at a moment’s notice' },
      { pl: '*urlop* macierzyński', ru: 'декретный отпуск', en: 'maternity leave' },
      { pl: '*urlop* bezpłatny', ru: 'отпуск за свой счёт', en: 'unpaid leave' },
    ],
    careful: {
      ru: 'В отпуске – na urlopie, а не w: Jestem na urlopie. У школьников urlopu нет: летом у них wakacje, зимой – ferie.',
      en: '“Holiday” is three words: urlop is leave from work, wakacje a summer break or a trip, święto a public holiday. W święto sklepy są zamknięte.',
    },
  },
};
