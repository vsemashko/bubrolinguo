import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  być: page(
    [
      'Mówi, kim ktoś jest, jaki jest i gdzie jest.',
      'Говорит, кто это, какой он и где находится. По-польски его не пропускают: jestem w domu – я дома.',
      'Says who somebody is, what they are like and where they are.',
    ],
    [
      ['*jestem* w pracy', 'я на работе', 'I’m at work'],
      ['*bądź* cicho', 'помолчи, тише', 'be quiet'],
      ['jutro *będzie* ciepło', 'завтра будет тепло', 'it’ll be warm tomorrow'],
      ['*była* lekarką', 'она была врачом', 'she was a doctor'],
      ['*są* już na dworcu', 'они уже на вокзале', 'they’re already at the station'],
    ],
    [
      [
        '*Będę* u ciebie za dziesięć minut, właśnie szukam butów.',
        'Буду у тебя через десять минут, как раз ищу ботинки.',
        'I’ll be at your place in ten minutes, I’m just looking for my shoes.',
      ],
      [
        'Umowa *jest* gotowa, proszę podpisać na drugiej stronie.',
        'Договор готов, подпишите, пожалуйста, на второй странице.',
        'The contract is ready, please sign on the second page.',
      ],
      [
        '*Byliśmy* nad morzem przez tydzień. Słońce też było, w czwartek.',
        'Мы были на море неделю. Солнце тоже было – в четверг.',
        'We were at the seaside for a week. So was the sun, on Thursday.',
      ],
    ],
    [
      [
        '*być* w stanie coś zrobić',
        'быть в состоянии что-то сделать',
        'to be able to do something',
      ],
      ['*bądź* sobą', 'будь собой', 'be yourself'],
    ],
    [
      'Профессия – в творительном: jestem lekarzem. А прилагательное – в именительном: jestem zmęczony.',
      'A job goes in the instrumental: jestem lekarzem. An adjective stays in the nominative: jestem zmęczony.',
    ]
  ),
  nie: page(
    [
      'Odmawiasz albo mówisz, że coś jest nieprawdą.',
      'Отказ или отрицание. Одно слово на два русских: и «нет», и «не».',
      'For refusing and for saying that something isn’t so. One word does for both “no” and “not”.',
    ],
    [
      ['*nie* wiem', 'не знаю', 'I don’t know'],
      ['*nie* ma mleka', 'молока нет', 'there’s no milk'],
      ['jeszcze *nie*', 'ещё нет', 'not yet'],
      ['*nie* ten, tylko tamten', 'не этот, а тот', 'not this one, that one'],
      ['*nie* teraz', 'не сейчас', 'not now'],
    ],
    [
      [
        '*Nie* mam dziś czasu, zadzwonię jutro.',
        'Сегодня у меня нет времени, я позвоню завтра.',
        'I don’t have time today, I’ll call tomorrow.',
      ],
      [
        'To *nie* jest kolejka, my po prostu lubimy tu stać.',
        'Это не очередь, нам просто нравится здесь стоять.',
        'This isn’t a queue, we just like standing here.',
      ],
      [
        'Pan Rudek *nie* chrapie, on głośno odpoczywa.',
        'Рудек не храпит, он громко отдыхает.',
        'Rudek doesn’t snore, he rests loudly.',
      ],
    ],
    [
      ['*nie* ma mowy', 'и речи быть не может', 'no way'],
      ['wcale *nie*', 'вовсе нет', 'not at all'],
    ],
    [
      'После nie винительный превращается в родительный, всегда: mam czas, но nie mam czasu.',
      'After nie the accusative turns into the genitive: mam czas, but nie mam czasu.',
    ]
  ),
  to: page(
    [
      'Pokazujesz coś albo mówisz, co to jest.',
      'Указывает на предмет или ситуацию. И ещё соединяет части фразы: jeśli pada, to zostaję – если дождь, то остаюсь.',
      'Points at a thing or a situation. It also links two halves of a sentence: jeśli pada, to zostaję, if it’s raining, then I’m staying.',
    ],
    [
      ['co *to* jest?', 'что это?', 'what’s this?'],
      ['*to* moja siostra', 'это моя сестра', 'this is my sister'],
      ['nie rozumiem *tego*', 'я этого не понимаю', 'I don’t understand this'],
      ['dzięki *temu*', 'благодаря этому', 'thanks to this'],
      ['porozmawiajmy o *tym*', 'давай поговорим об этом', 'let’s talk about it'],
    ],
    [
      [
        '*To* chyba pomyłka, nie zamawialiśmy fortepianu.',
        'Это, наверное, ошибка, мы не заказывали рояль.',
        'This must be a mistake, we didn’t order a grand piano.',
      ],
      [
        'Jeśli masz pytania, *to* zadzwoń do mnie po południu.',
        'Если будут вопросы, позвони мне после обеда.',
        'If you have any questions, call me in the afternoon.',
      ],
      [
        'Teodor ma na *to* tabelkę. Na wszystko inne też.',
        'У Теодора на это есть таблица. На всё остальное тоже.',
        'Teodor has a spreadsheet for that. And for everything else.',
      ],
    ],
    [
      ['*to* znaczy', 'то есть, это значит', 'that is, I mean'],
      ['*to* prawda', 'это правда', 'that’s true'],
      ['mimo *to*', 'несмотря на это', 'in spite of that'],
    ],
    [
      'Даже о многих вещах говорят to, меняется только глагол: to jest klucz, to są klucze.',
      'To stays the same even with a plural, only the verb changes: to jest klucz, to są klucze.',
    ]
  ),
  w: page(
    [
      'Mówi, gdzie coś jest albo którego dnia się dzieje.',
      'Говорит, где что-то находится или в какой день это будет.',
      'Says where something is or on which day it happens.',
    ],
    [
      ['*w* szkole', 'в школе', 'at school'],
      ['*w* poniedziałek', 'в понедельник', 'on Monday'],
      ['*w* maju', 'в мае', 'in May'],
      ['*we* wtorek', 'во вторник', 'on Tuesday'],
      ['sukienka *w* kropki', 'платье в горошек', 'a polka-dot dress'],
      ['grać *w* szachy', 'играть в шахматы', 'to play chess'],
    ],
    [
      [
        'Mieszkamy *w* Krakowie, niedaleko dworca.',
        'Мы живём в Кракове, недалеко от вокзала.',
        'We live in Kraków, not far from the station.',
      ],
      [
        '*W* soboty sprzątam, to znaczy przekładam rzeczy z krzesła na łóżko.',
        'По субботам я убираюсь, то есть перекладываю вещи со стула на кровать.',
        'On Saturdays I tidy up, that is, I move things from the chair to the bed.',
      ],
      [
        'Szarlotka schowała prezent *w* piekarniku. Potem upiekła ciasto.',
        'Шарлотка спрятала подарок в духовке. А потом испекла пирог.',
        'Szarlotka hid the present in the oven. Then she baked a cake.',
      ],
    ],
    [
      ['*w* końcu', 'в конце концов, наконец', 'in the end, finally'],
      ['*w* ogóle', 'вообще', 'at all, in general'],
    ],
    [
      'Куда? – чаще всего do, а не w: idę do sklepu. Где? – w: jestem w sklepie.',
      'For going into a place use do, not w: idę do sklepu. W answers “where?”: jestem w sklepie.',
    ]
  ),
  się: page(
    [
      'Małe słowo przy czasowniku: myję się, śmieję się, boję się.',
      'То же, что русское «-ся», но пишется отдельно и может стоять перед глаголом.',
      'Goes with many verbs, sometimes as “oneself”, sometimes with no meaning of its own: myję się, boję się.',
    ],
    [
      ['myję *się*', 'я умываюсь', 'I’m having a wash'],
      ['jak *się* masz?', 'как дела?', 'how are you?'],
      ['nie bój *się*', 'не бойся', 'don’t be afraid'],
      ['gdzie *się* spotkamy?', 'где встретимся?', 'where shall we meet?'],
      ['jak to *się* robi?', 'как это делается?', 'how is it done?'],
    ],
    [
      [
        'Bardzo *się* cieszę, że przyjechaliście.',
        'Я очень рада, что вы приехали.',
        'I’m so glad you’ve come.',
      ],
      [
        'Spóźniłem *się*, bo winda i ja mieliśmy inne plany.',
        'Я опоздал, потому что у нас с лифтом были разные планы.',
        'I’m late because the lift and I had different plans.',
      ],
      [
        'Jak to *się* pisze, przez „u” czy przez „ó”?',
        'Как это пишется: через «u» или через «ó»?',
        'How do you spell it, with “u” or with “ó”?',
      ],
    ],
    [
      ['wydaje mi *się*', 'мне кажется', 'it seems to me'],
      ['da *się* zrobić', 'можно сделать, это выполнимо', 'it can be done'],
    ],
    [
      'Się пишется отдельно, часто стоит перед глаголом, но обычно не начинает фразу: jak się nazywasz?',
      'Się often comes before the verb, but doesn’t normally start a sentence: jak się nazywasz?',
    ]
  ),
  i: page(
    [
      'Łączy dwie rzeczy, które idą razem.',
      'Соединяет то, что идёт вместе.',
      'Joins things that go together.',
    ],
    [
      ['kawa *i* herbata', 'кофе и чай', 'coffee and tea'],
      ['zjadła zupę *i* deser', 'она съела суп и десерт', 'she had soup and dessert'],
      ['*i* co teraz?', 'и что теперь?', 'so what now?'],
      ['*i* tak pójdę', 'я всё равно пойду', 'I’ll go anyway'],
    ],
    [
      [
        'Zamknij okno *i* zgaś światło, zanim wyjdziesz.',
        'Закрой окно и погаси свет, прежде чем уйти.',
        'Close the window and turn off the light before you go.',
      ],
      [
        'Kupiłam rower *i* kask. Na razie jeżdżę w kasku tramwajem.',
        'Я купила велосипед и шлем. Пока что езжу в шлеме на трамвае.',
        'I bought a bike and a helmet. For now I wear the helmet on the tram.',
      ],
      [
        'Dzejson strzyże *i* doradza w życiu, a płaci się tylko za strzyżenie.',
        'Джейсон стрижёт и даёт советы, как жить, а платишь только за стрижку.',
        'Dzejson cuts hair and gives advice about life, and you only pay for the haircut.',
      ],
    ],
    [
      ['*i* tak dalej', 'и так далее', 'and so on'],
      ['*i* już', 'и всё, и готово', 'and that’s that'],
    ],
    [
      'Между двумя предложениями русские ставят запятую перед «и», а поляки обычно нет: pada i jest zimno.',
      'There is normally no comma before i, even between two sentences: pada i jest zimno.',
    ]
  ),
  z: page(
    [
      'Mówi, kto albo co jest razem. Albo skąd ktoś wraca.',
      'И «с», и «из»: z kolegą – с приятелем, z domu – из дома. Что имеется в виду, подскажет падеж.',
      'Both “with” and “from”: z kolegą, with a friend; z domu, from home. The case tells you which.',
    ],
    [
      ['kawa *z* mlekiem', 'кофе с молоком', 'coffee with milk'],
      ['jestem *z* Gdańska', 'я из Гданьска', 'I’m from Gdańsk'],
      ['wracam *z* pracy', 'я возвращаюсь с работы', 'I’m on my way back from work'],
      ['stół *z* drewna', 'стол из дерева', 'a wooden table'],
      ['chodź *ze* mną', 'пойдём со мной', 'come with me'],
    ],
    [
      [
        'Rozmawiałam *z* lekarzem, wyniki są dobre.',
        'Я поговорила с врачом, результаты хорошие.',
        'I’ve talked to the doctor, the results are good.',
      ],
      [
        'Pociąg *z* Poznania wjedzie na tor trzeci. Prawdopodobnie dzisiaj.',
        'Поезд из Познани прибудет на третий путь. Вероятно, сегодня.',
        'The train from Poznań will arrive on track three. Probably today.',
      ],
      [
        'Zrobiłem półkę *z* trzech desek i jednego filmu w internecie.',
        'Я сделал полку из трёх досок и одного ролика в интернете.',
        'I made a shelf out of three planks and one online video.',
      ],
    ],
    [
      ['razem *z* rodziną', 'вместе с семьёй', 'together with the family'],
      ['*z* przyjemnością', 'с удовольствием', 'with pleasure'],
      ['śmiać się *z* żartu', 'смеяться над шуткой', 'to laugh at a joke'],
    ]
  ),
  na: page(
    [
      'Mówi, gdzie coś leży, dokąd idziemy albo na co czekamy.',
      'Где лежит, куда идём и чего ждём: na stole, na pocztę, czekam na autobus.',
      'Says where something lies, where we’re going or what we’re waiting for.',
    ],
    [
      ['*na* stole', 'на столе', 'on the table'],
      ['idę *na* pocztę', 'я иду на почту', 'I’m going to the post office'],
      ['czekam *na* ciebie', 'я жду тебя', 'I’m waiting for you'],
      ['wyjechać *na* dwa dni', 'уехать на два дня', 'to go away for two days'],
      ['umówmy się *na* piątek', 'давай договоримся на пятницу', 'let’s make it Friday'],
    ],
    [
      [
        'Połóż dokumenty *na* moim biurku, przejrzę je po obiedzie.',
        'Положи документы на мой стол, я просмотрю их после обеда.',
        'Put the documents on my desk, I’ll look through them after lunch.',
      ],
      [
        'Bilet *na* koncert kupiłem w maju. Koncert jest jutro i trzeba wyjść z domu.',
        'Билет на концерт я купил в мае. Концерт завтра, и надо выходить из дома.',
        'I bought the concert ticket in May. The concert is tomorrow, and I have to leave the house.',
      ],
      [
        'Mamy pięć minut *na* pytania, potem zamykają salę.',
        'У нас пять минут на вопросы, потом зал закроют.',
        'We have five minutes for questions, then they lock the room.',
      ],
    ],
    [
      ['*na* przykład', 'например', 'for example'],
      ['*na* pewno', 'наверняка, точно', 'for sure'],
      ['*na* szczęście', 'к счастью', 'luckily'],
    ],
    [
      'Ждать кого-то или чего-то – czekać na и винительный: czekam na autobus. А «лекарство от кашля» – lek na kaszel.',
      'You wait na something: czekam na autobus. And medicine is na too: lek na kaszel, cough medicine.',
    ]
  ),
  on: page(
    [
      'Zastępuje imię albo rzecz, o której już była mowa.',
      'Заменяет имя или предмет, о котором уже говорили. Стол тоже on, а книга – ona.',
      'Stands for a person or thing already mentioned. A table is on as well, and a book is ona.',
    ],
    [
      ['*on* tu pracuje', 'он здесь работает', 'he works here'],
      ['znam *go* dobrze', 'я хорошо его знаю', 'I know him well'],
      ['powiedz *jej* prawdę', 'скажи ей правду', 'tell her the truth'],
      ['idę z *nim* do kina', 'я иду с ним в кино', 'I’m going to the cinema with him'],
      ['czekam na *nich*', 'я жду их', 'I’m waiting for them'],
      ['daj *im* spokój', 'оставь их в покое', 'leave them alone'],
    ],
    [
      [
        'Widziałam *ją* wczoraj na targu, kupowała dynię większą od siebie.',
        'Я вчера видела её на рынке, она покупала тыкву больше себя самой.',
        'I saw her at the market yesterday, buying a pumpkin bigger than she was.',
      ],
      [
        'Rano dzwoniła pani z banku, proszę do *niej* oddzwonić.',
        'Утром звонила женщина из банка, перезвоните ей, пожалуйста.',
        'A lady from the bank called this morning, please call her back.',
      ],
      [
        'Pożyczyłem bratu wiertarkę i od świąt nie widziałem ani *jego*, ani wiertarki.',
        'Я одолжил брату дрель и с праздников не видел ни его, ни дрели.',
        'I lent my brother my drill, and I haven’t seen him or the drill since Christmas.',
      ],
    ],
    [
      ['*on* sam', 'он сам', 'he himself'],
      ['dla *niego*', 'для него', 'for him'],
    ],
    [
      'После предлога появляется n: widzę go, но czekam na niego. Само on часто пропускают: już wyszedł – он уже ушёл.',
      'After a preposition the forms start with n: widzę go, but czekam na niego. On itself is often left out: już wyszedł, he’s already left.',
    ]
  ),
  że: page(
    [
      'Zaczyna drugą część zdania: wiem, że masz rację. Zwykle stoi po przecinku.',
      'Начинает вторую часть предложения: знаю, что…; думаю, что…',
      'Starts the second half of a sentence: I know that…, I think that…',
    ],
    [
      ['wiem, *że* to prawda', 'я знаю, что это правда', 'I know it’s true'],
      [
        'szkoda, *że* nie możesz przyjść',
        'жаль, что ты не можешь прийти',
        'it’s a pity you can’t come',
      ],
      [
        'tak zimno, *że* zamarzły okna',
        'так холодно, что замёрзли окна',
        'so cold that the windows have frozen',
      ],
      ['mówi, *że* jest zmęczona', 'она говорит, что устала', 'she says she’s tired'],
    ],
    [
      [
        'Myślę, *że* powinniśmy wyjść wcześniej, bo będą korki.',
        'Думаю, нам стоит выйти пораньше: будут пробки.',
        'I think we should leave earlier, there’ll be traffic.',
      ],
      [
        'Karolina zapomniała, *że* mikrofon jest włączony, i zaśpiewała. Słuchacze proszą o więcej.',
        'Каролина забыла, что микрофон включён, и запела. Слушатели просят ещё.',
        'Karolina forgot that the microphone was on and burst into song. The listeners want more.',
      ],
      [
        'Cud, *że* ta choinka jeszcze stoi, w końcu mamy marzec.',
        'Чудо, что эта ёлка ещё стоит: всё-таки март на дворе.',
        'It’s a miracle this Christmas tree is still standing. It is March, after all.',
      ],
    ],
    [
      ['mam nadzieję, *że*', 'надеюсь, что', 'I hope that'],
      ['dlatego *że*', 'потому что', 'because'],
      ['mimo *że*', 'хотя, несмотря на то что', 'even though'],
    ],
    [
      '«Что» по-польски бывает że и co: wiem, że tu jest – знаю, что он здесь; wiem, co tu jest – знаю, что тут лежит.',
      '“That” can drop out in English, że never does: I think he’s asleep is myślę, że śpi.',
    ]
  ),
  ten: page(
    [
      'Pokazujesz coś, co jest blisko, albo mówisz o tym, co już znamy.',
      'Указывает на предмет рядом или на тот, о котором уже шла речь: ten pan, ta kawa, to okno.',
      'Points at something near or already mentioned. It changes with the noun: ten pan, ta kawa, to okno.',
    ],
    [
      ['*ten* pan', 'этот мужчина', 'this man'],
      ['*ta* kawa jest zimna', 'этот кофе холодный', 'this coffee is cold'],
      ['w *tym* tygodniu', 'на этой неделе', 'this week'],
      ['daj mi *tę* książkę', 'дай мне эту книгу', 'give me that book'],
      ['od *tego* czasu', 'с тех пор', 'since then'],
      ['*ci* ludzie czekają', 'эти люди ждут', 'these people are waiting'],
    ],
    [
      ['Czy *to* miejsce jest wolne?', 'Это место свободно?', 'Is this seat free?'],
      [
        'W *tym* sklepie zawsze kupuję więcej, niż mam na liście.',
        'В этом магазине я всегда покупаю больше, чем у меня в списке.',
        'In this shop I always buy more than I have on my list.',
      ],
      [
        '*Te* krzesła składał profesor, więc proszę siadać powoli.',
        'Эти стулья собирал профессор, так что садитесь, пожалуйста, медленно.',
        'The professor assembled these chairs, so please sit down slowly.',
      ],
    ],
    [
      ['*ten* sam', 'тот же самый', 'the same'],
      ['w *tej* chwili', 'в эту минуту, сейчас', 'at the moment'],
    ],
    [
      'В винительном женского рода пишут tę: daj mi tę książkę. В речи многие говорят tą, но на письме это ошибка.',
      'In the feminine accusative write tę: daj mi tę książkę. Many people say tą, but in writing it counts as a mistake.',
    ]
  ),
  do: page(
    [
      'Mówi, dokąd idziesz, do kogo i do której godziny.',
      'Куда, к кому и до какого времени. Там, где по-русски «в» или «к», поляк чаще всего скажет do.',
      'Says where or to whom you’re going, and until when.',
    ],
    [
      ['idę *do* sklepu', 'я иду в магазин', 'I’m going to the shop'],
      ['jadę *do* babci', 'я еду к бабушке', 'I’m going to my grandma’s'],
      ['otwarte *do* dziewiątej', 'открыто до девяти', 'open until nine'],
      ['pasta *do* zębów', 'зубная паста', 'toothpaste'],
      ['mam *do* ciebie prośbę', 'у меня к тебе просьба', 'I have a favour to ask you'],
    ],
    [
      [
        'Jedziemy *do* Gdańska pociągiem o siódmej.',
        'Мы едем в Гданьск поездом в семь.',
        'We’re going to Gdańsk by the seven o’clock train.',
      ],
      [
        'Proszę złożyć wniosek *do* końca miesiąca.',
        'Подайте, пожалуйста, заявление до конца месяца.',
        'Please submit the application by the end of the month.',
      ],
      [
        'Piszę *do* ciebie pocztówkę, bo tu nie ma zasięgu. Dojdzie pewnie po moim powrocie.',
        'Пишу тебе открытку, потому что здесь нет связи. Дойдёт она, наверное, уже после моего возвращения.',
        'I’m writing you a postcard because there’s no signal here. It’ll probably arrive after I’m back.',
      ],
    ],
    [
      ['*do* widzenia', 'до свидания', 'goodbye'],
      ['*do* tej pory', 'до сих пор', 'so far, until now'],
    ],
    [
      'После do всегда родительный: do Polski, do lekarza. И пишут кому-то тоже do: piszę do mamy.',
      'It always takes the genitive: do Polski, do lekarza. You also write do somebody: piszę do mamy.',
    ]
  ),
  mieć: page(
    [
      'Coś jest twoje albo jest przy tobie.',
      '«У меня есть» по-польски – mam. Отрицание берёт родительный: nie mam roweru.',
      'Something is yours or with you. After nie it takes the genitive: nie mam roweru.',
    ],
    [
      ['*mam* pytanie', 'у меня вопрос', 'I have a question'],
      ['nie *mają* dzieci', 'у них нет детей', 'they don’t have children'],
      ['ile *masz* lat?', 'сколько тебе лет?', 'how old are you?'],
      ['*miała* szczęście', 'ей повезло', 'she was lucky'],
      ['*miej* oczy otwarte', 'смотри в оба', 'keep your eyes open'],
      ['co *mam* zrobić?', 'что мне делать?', 'what am I supposed to do?'],
    ],
    [
      [
        '*Macie* może ładowarkę do tego telefonu?',
        'У вас случайно нет зарядки для этого телефона?',
        'Do you happen to have a charger for this phone?',
      ],
      [
        '*Miałem* zadzwonić rano, ale telefon też spał.',
        'Я должен был позвонить утром, но телефон тоже спал.',
        'I was supposed to call in the morning, but my phone was asleep too.',
      ],
      [
        'Bociana *ma* psa, który wychodzi z pokoju przy każdej wysokiej nucie.',
        'У Бочаны есть пёс, который выходит из комнаты на каждой высокой ноте.',
        'Bociana has a dog that leaves the room at every high note.',
      ],
    ],
    [
      ['*mieć* ochotę na kawę', 'хотеть кофе', 'to feel like a coffee'],
      ['*mieć* rację', 'быть правым', 'to be right'],
      ['*mieć* dość', 'быть сытым по горло', 'to be fed up'],
    ],
    [
      'Mam с инфинитивом – «мне надо, я должен»: mam to skończyć do piątku.',
      'Mam with an infinitive means “I’m supposed to”: mam to skończyć do piątku.',
    ]
  ),
  ja: page(
    [
      'Tak mówisz o sobie. Zwykle wystarczy sam czasownik: idę, wiem, śpię.',
      'Так говорят о себе. Но обычно хватает одного глагола: idę, wiem, śpię.',
      'How you talk about yourself. Usually the verb alone is enough: idę, wiem, śpię.',
    ],
    [
      ['to *ja*', 'это я', 'it’s me'],
      ['zadzwoń do *mnie*', 'позвони мне', 'call me'],
      ['porozmawiaj ze *mną*', 'поговори со мной', 'talk to me'],
      ['daj *mi* chwilę', 'дай мне минутку', 'give me a moment'],
      ['*ja* też nie', 'я тоже нет', 'me neither'],
    ],
    [
      [
        '*Ja* płacę za kawę, a ty za bilety.',
        'Я плачу за кофе, а ты за билеты.',
        'I’ll pay for the coffee, and you for the tickets.',
      ],
      [
        'Pomóż *mi* z tą szafą, sama jej nie przesunę.',
        'Помоги мне с этим шкафом, одна я его не сдвину.',
        'Help me with this wardrobe, I can’t move it on my own.',
      ],
      [
        'Nawigacja mówi w lewo, żona w prawo, a *mnie* nikt nie pyta. Ja tylko prowadzę.',
        'Навигатор говорит налево, жена – направо, а меня никто не спрашивает. Я всего лишь за рулём.',
        'The satnav says left, my wife says right, and nobody asks me. I’m only driving.',
      ],
    ],
    [
      ['beze *mnie*', 'без меня', 'without me'],
      ['jak dla *mnie*', 'как по мне', 'if you ask me'],
    ],
    [
      'Короткое mi обычно не начинает фразу: podoba mi się, но mnie się podoba.',
      'The short mi doesn’t normally start a sentence: podoba mi się, but mnie się podoba.',
    ]
  ),
  co: page(
    [
      'Pytasz o rzecz albo o to, co się dzieje. O człowieka pytamy: kto?',
      'Спрашивает о предмете или событии. О человеке – kto.',
      'For asking about things and events. For people it’s kto.',
    ],
    [
      ['*co* słychać?', 'как дела? что нового?', 'what’s new?'],
      ['*czego* szukasz?', 'что ты ищешь?', 'what are you looking for?'],
      ['*czemu* się dziwisz?', 'чему ты удивляешься?', 'what are you so surprised at?'],
      ['o *czym* myślisz?', 'о чём ты думаешь?', 'what are you thinking about?'],
      ['*co* tydzień', 'каждую неделю', 'every week'],
      ['nie wiem, *co* robić', 'я не знаю, что делать', 'I don’t know what to do'],
    ],
    [
      ['*Co* podać do picia?', 'Что будете пить?', 'What would you like to drink?'],
      [
        'Powtórz, proszę, *co* mam kupić, bo zapamiętałem tylko czekoladę.',
        'Повтори, пожалуйста, что мне купить, а то я запомнил только шоколад.',
        'Tell me again what to buy, please, the only thing I remember is chocolate.',
      ],
      [
        'Teodor wie, *co* będzie jadł w czwartek. Za rok.',
        'Теодор знает, что будет есть в четверг. Через год.',
        'Teodor knows what he’ll be eating on Thursday. A year from now.',
      ],
    ],
    [
      ['*co* to znaczy?', 'что это значит?', 'what does it mean?'],
      ['*co* najmniej', 'как минимум', 'at least'],
      ['po *co*?', 'зачем?', 'what for?'],
    ],
    [
      '«Думаю, что да» – это że, а не co: myślę, że tak. А co перед временем – «каждый»: co tydzień.',
      'Before a time word co means “every”: co tydzień, every week; co dwa dni, every two days.',
    ]
  ),
  o: page(
    [
      'Mówi, na jaki temat rozmawiamy albo o której godzinie coś się dzieje.',
      'На какую тему говорим и во сколько что-то происходит.',
      'Says what we’re talking about, or at what time something happens.',
    ],
    [
      ['*o* której?', 'во сколько?', 'at what time?'],
      ['*o* dziesiątej', 'в десять', 'at ten o’clock'],
      ['film *o* miłości', 'фильм о любви', 'a film about love'],
      ['prośba *o* pomoc', 'просьба о помощи', 'a request for help'],
      ['*o* godzinę dłużej', 'на час дольше', 'an hour longer'],
    ],
    [
      [
        'Spotkajmy się *o* wpół do siódmej przed wejściem.',
        'Давай встретимся в половине седьмого у входа.',
        'Let’s meet at half past six in front of the entrance.',
      ],
      [
        'Rozmawialiśmy *o* pogodzie, dopóki nie przestało padać. Potem zapadła cisza.',
        'Мы говорили о погоде, пока не кончился дождь. Потом наступила тишина.',
        'We talked about the weather until it stopped raining. Then there was silence.',
      ],
      [
        'Nie martw się *o* bilety, mam je w telefonie.',
        'Не беспокойся о билетах, они у меня в телефоне.',
        'Don’t worry about the tickets, I’ve got them on my phone.',
      ],
    ],
    [
      ['*o* co chodzi?', 'в чём дело?', 'what’s the matter?'],
      ['*o* wiele lepiej', 'гораздо лучше', 'much better'],
    ],
    [
      'О чём и во сколько – местный падеж: o filmie, o piątej. Но prosić o – с винительным: proszę o kawę.',
      'Topics and hours take the locative: o filmie, o piątej. But after prosić it’s the accusative: proszę o kawę.',
    ]
  ),
  jak: page(
    [
      'Pytasz o sposób albo porównujesz: biały jak śnieg.',
      'Спрашивает, каким образом, и сравнивает: biały jak śnieg – белый как снег.',
      'Asks in what way, and compares: biały jak śnieg, as white as snow.',
    ],
    [
      ['*jak* się nazywasz?', 'как тебя зовут?', 'what’s your name?'],
      ['*jak* to działa?', 'как это работает?', 'how does it work?'],
      ['*jak* najszybciej', 'как можно скорее', 'as soon as possible'],
      ['zdrowy *jak* ryba', 'здоров как бык', 'as fit as a fiddle'],
      ['*jak* wrócę, zadzwonię', 'когда вернусь, позвоню', 'I’ll call when I get back'],
    ],
    [
      [
        '*Jak* się pisze pana nazwisko?',
        'Как пишется ваша фамилия?',
        'How do you spell your surname?',
      ],
      [
        'Nie wiem, *jak* ona to robi, że zawsze ma zielone światło.',
        'Не знаю, как у неё получается всегда ехать на зелёный.',
        'I don’t know how she manages to get a green light every time.',
      ],
      [
        'Po urlopie czuję się *jak* nowy. Do pierwszego maila.',
        'После отпуска я как новенький. До первого письма.',
        'After my holiday I feel like a new man. Until the first e-mail.',
      ],
    ],
    [
      ['tak *jak* zawsze', 'как всегда', 'the same as always'],
      ['*jak* zwykle', 'как обычно', 'as usual'],
    ],
    [
      '«Лучше, чем» – lepszy niż. Jak ставят, когда сравнивают равное: taki sam jak ty.',
      'Better than is lepszy niż. Jak is for things that are equal: taki sam jak ty, the same as you.',
    ]
  ),
  a: page(
    [
      'Stawia obok siebie dwie różne rzeczy: ja czytam, a ty śpisz.',
      'Сопоставляет то, что различается: ja czytam, a ty śpisz – я читаю, а ты спишь.',
      'Sets two different things side by side: ja czytam, a ty śpisz, I’m reading and you’re asleep.',
    ],
    [
      ['ja idę, *a* ty?', 'я иду, а ты?', 'I’m going, what about you?'],
      ['*a* jeśli zapomni?', 'а если он забудет?', 'what if he forgets?'],
      ['między domem *a* szkołą', 'между домом и школой', 'between home and school'],
      ['on śpi, *a* ona pracuje', 'он спит, а она работает', 'he’s asleep and she’s working'],
    ],
    [
      [
        'Syn chce psa, *a* córka konia. Mamy dwa pokoje.',
        'Сын хочет собаку, а дочь – лошадь. У нас две комнаты.',
        'My son wants a dog and my daughter wants a horse. We live in two rooms.',
      ],
      ['Ja wezmę zupę, *a* pani?', 'Я возьму суп, а вы?', 'I’ll have the soup, and you?'],
      [
        'Kino jest za rogiem, *a* zawsze się spóźniamy.',
        'Кино за углом, а мы всегда опаздываем.',
        'The cinema is just round the corner, and yet we’re always late.',
      ],
    ],
    [
      ['*a* jednak', 'и всё-таки', 'and yet'],
      ['*a* zwłaszcza', 'а особенно', 'and especially'],
      ['*a* nie mówiłem?', 'а я что говорил?', 'didn’t I tell you?'],
    ],
    [
      '«Между одним и другим» – między jednym a drugim: здесь a, а не i: między szóstą a siódmą.',
      'Between one thing and another takes a, not i: między szóstą a siódmą.',
    ]
  ),
  tak: page(
    [
      'Zgadzasz się. A przed innym słowem znaczy: aż w takim stopniu.',
      'Согласие. А перед другим словом – степень: tak zimno – так холодно.',
      'For agreeing. Before another word it means “so”: tak zimno, so cold.',
    ],
    [
      ['*tak*, proszę', 'да, пожалуйста', 'yes, please'],
      ['chyba *tak*', 'кажется, да', 'I think so'],
      ['*tak* dużo pracy', 'так много работы', 'so much work'],
      ['zrób to *tak*', 'сделай это вот так', 'do it like this'],
      ['nie *tak* szybko', 'не так быстро', 'not so fast'],
    ],
    [
      [
        '*Tak*, to mój numer, proszę dzwonić po szesnastej.',
        'Да, это мой номер, звоните после четырёх.',
        'Yes, that’s my number, please call after four.',
      ],
      [
        'Było *tak* cicho, że słyszeliśmy, jak Teodor planuje.',
        'Было так тихо, что мы слышали, как Теодор планирует.',
        'It was so quiet that we could hear Teodor planning.',
      ],
      [
        'Nie patrz *tak* na mnie, ten wazon sam skoczył.',
        'Не смотри на меня так, ваза сама спрыгнула.',
        'Don’t look at me like that, the vase jumped off by itself.',
      ],
    ],
    [
      ['*tak* samo', 'точно так же, одинаково', 'the same, in the same way'],
      ['*tak* czy inaczej', 'так или иначе', 'one way or another'],
      ['*tak* sobie', 'так себе', 'so-so'],
    ]
  ),
  ale: page(
    [
      'Zapowiada, że teraz będzie coś innego, niż myślisz.',
      'Вводит возражение или неожиданный поворот. Перед ним ставят запятую.',
      'Brings in an objection or an unexpected turn. A comma comes before it.',
    ],
    [
      ['mały, *ale* wygodny', 'маленький, но удобный', 'small but comfortable'],
      ['chcę, *ale* nie mogę', 'хочу, но не могу', 'I want to, but I can’t'],
      ['*ale* gorąco!', 'ну и жара!', 'it’s so hot!'],
      ['*ale* ładny dom!', 'какой красивый дом!', 'what a lovely house!'],
    ],
    [
      [
        'Chciałbym pomóc, *ale* właśnie wychodzę.',
        'Я бы помог, но как раз ухожу.',
        'I’d like to help, but I’m just leaving.',
      ],
      [
        'Tort był krzywy, *ale* nikt nie zdążył tego zauważyć.',
        'Торт был кривой, но никто не успел этого заметить.',
        'The cake was lopsided, but nobody had time to notice.',
      ],
      [
        '*Ale* niespodzianka! Nie wiedzieliśmy, że mówisz po czesku.',
        'Вот это сюрприз! Мы и не знали, что ты говоришь по-чешски.',
        'What a surprise! We had no idea you spoke Czech.',
      ],
    ],
    [
      ['*ale* za to', 'но зато', 'but on the other hand'],
      ['*ale* skąd!', 'да что ты, вовсе нет!', 'not at all!'],
    ]
  ),
  móc: page(
    [
      'Nic nie przeszkadza: masz czas, siłę albo pozwolenie.',
      'Есть возможность: время, силы или разрешение.',
      'It’s possible: you have the time, the strength or the permission.',
    ],
    [
      ['nie *mogę* teraz rozmawiać', 'не могу сейчас говорить', 'I can’t talk now'],
      ['*mogła* zadzwonić', 'она могла позвонить', 'she could have called'],
      ['*możemy* iść', 'можем идти', 'we can go'],
      [
        'czy *mógłby* pan powtórzyć?',
        'не могли бы вы повторить?',
        'could you say that again, please?',
      ],
      ['*mogą* przyjść później', 'они могут прийти позже', 'they can come later'],
    ],
    [
      ['Czy *mogę* zapłacić kartą?', 'Можно заплатить картой?', 'Can I pay by card?'],
      [
        'Dzieci *mogą* zostać u nas, mamy wolny pokój i mocne ściany.',
        'Дети могут остаться у нас: есть свободная комната и крепкие стены.',
        'The children can stay with us, we have a spare room and strong walls.',
      ],
      [
        'Profesor *mógł* wsiąść pierwszy, ale przepuścił wszystkich, łącznie z tramwajem.',
        'Профессор мог войти первым, но пропустил всех, включая трамвай.',
        'The professor could have got on first, but he let everyone go ahead, including the tram.',
      ],
    ],
    [
      ['nie *mogę* się doczekać', 'не могу дождаться', 'I can’t wait'],
      [
        '*móc* sobie na coś pozwolić',
        'мочь себе что-то позволить',
        'to be able to afford something',
      ],
    ],
    [
      'Umieć – умение, móc – возможность: umiem pływać, ale dziś nie mogę.',
      'Umieć is for a skill, móc for what’s possible: umiem pływać, ale dziś nie mogę, I can swim, but not today.',
    ]
  ),
  ty: page(
    [
      'Tak mówisz do kogoś z rodziny, do przyjaciela albo dziecka.',
      'Так обращаются к близким, друзьям и детям. К незнакомым взрослым – pan, pani.',
      'For family, friends and children. With adults you don’t know it’s pan or pani.',
    ],
    [
      ['a *ty*?', 'а ты?', 'and you?'],
      ['to dla *ciebie*', 'это тебе', 'this is for you'],
      ['pomogę *ci*', 'я тебе помогу', 'I’ll help you'],
      ['widzę *cię*', 'я тебя вижу', 'I can see you'],
      ['porozmawiam z *tobą* jutro', 'я поговорю с тобой завтра', 'I’ll talk to you tomorrow'],
      ['*tobie* łatwo mówić', 'тебе легко говорить', 'it’s easy for you to say'],
    ],
    [
      [
        'Zadzwonię do *ciebie* w środę wieczorem.',
        'Я позвоню тебе в среду вечером.',
        'I’ll call you on Wednesday evening.',
      ],
      [
        'Zostawiłem *ci* kawałek tortu. Tyle, ile dałem radę.',
        'Я оставил тебе кусочек торта. Сколько смог.',
        'I left you a piece of cake. As much as I could bring myself to leave.',
      ],
      [
        '*Ty* znasz miasto, a ja znam piekarnie. Razem nie zginiemy.',
        'Ты знаешь город, а я знаю булочные. Вместе не пропадём.',
        'You know the city and I know the bakeries. Together we’ll be fine.',
      ],
    ],
    [
      ['mówić sobie na *ty*', 'быть на «ты»', 'to be on first-name terms'],
      ['tylko *ty*', 'только ты', 'only you'],
    ],
    [
      'В начале фразы – ciebie и tobie, внутри – короткие cię и ci: lubię cię, ale ciebie lubię bardziej.',
      'The short cię and ci go inside a sentence: lubię cię. After a preposition use the long form: dla ciebie, do ciebie.',
    ]
  ),
  który: page(
    [
      'Pytasz o jedną rzecz z kilku. Albo mówisz dokładniej, o kogo chodzi.',
      'Выбор из нескольких: który autobus? Или уточнение: pan, który tu mieszka.',
      'For choosing one out of several, and for saying which one you mean: pan, który tu mieszka.',
    ],
    [
      ['*która* godzina?', 'который час?', 'what time is it?'],
      ['*który* autobus?', 'какой автобус?', 'which bus?'],
      ['sklep, w *którym* pracuję', 'магазин, в котором я работаю', 'the shop I work in'],
      ['kobieta, *którą* znam', 'женщина, которую я знаю', 'a woman I know'],
      ['ludzie, *którzy* czekają', 'люди, которые ждут', 'the people who are waiting'],
    ],
    [
      [
        '*Który* pociąg jedzie do Łodzi, ten z peronu drugiego?',
        'Какой поезд идёт в Лодзь – тот, что со второй платформы?',
        'Which train goes to Łódź, the one from platform two?',
      ],
      [
        'Film, *który* polecił mi kolega, trwał cztery godziny. Kolega już nie odbiera.',
        'Фильм, который мне посоветовал приятель, шёл четыре часа. Приятель больше не берёт трубку.',
        'The film my friend recommended lasted four hours. My friend no longer answers his phone.',
      ],
      [
        'Dom, w *którym* dorastałam, ma dziś niebieskie okiennice.',
        'У дома, в котором я выросла, теперь синие ставни.',
        'The house I grew up in has blue shutters now.',
      ],
    ],
    [
      ['*który* z nas?', 'кто из нас?', 'which of us?'],
      ['do *której*?', 'до которого часа?', 'until what time?'],
    ],
    [
      'Выбираем из нескольких – который: który autobus? Спрашиваем о свойствах – jaki: jaki autobus? Niebieski.',
      'Który picks one out of several: który autobus? Jaki asks what something is like: jaki autobus? Niebieski.',
    ]
  ),
  za: page(
    [
      'Dalej niż coś innego, z tyłu. O czasie: kiedy minie godzina, dzień, rok.',
      'Позади чего-то. А о времени – «через»: za godzinę, через час.',
      'Behind something. With time it means “in”: za godzinę, in an hour.',
    ],
    [
      ['*za* domem', 'за домом', 'behind the house'],
      ['*za* tydzień', 'через неделю', 'in a week'],
      ['dziękuję *za* pomoc', 'спасибо за помощь', 'thank you for your help'],
      ['*za* drogo', 'слишком дорого', 'too expensive'],
      ['kto zapłaci *za* obiad?', 'кто заплатит за обед?', 'who’ll pay for lunch?'],
    ],
    [
      [
        'Toaleta jest *za* rogiem, drugie drzwi po lewej.',
        'Туалет за углом, вторая дверь слева.',
        'The toilet is round the corner, second door on the left.',
      ],
      [
        'Ta kanapa jest *za* długa, nogi mamy już w kuchni.',
        'Этот диван слишком длинный, ноги у нас уже на кухне.',
        'This sofa is too long, our feet are already in the kitchen.',
      ],
      [
        'Bociana śpiewa, a pan Rudek liczy na to, że *za* godzinę będzie przerwa.',
        'Бочана поёт, а Рудек надеется, что через час будет перерыв.',
        'Bociana is singing, and Rudek is hoping for a break in an hour.',
      ],
    ],
    [
      ['*za* darmo', 'бесплатно', 'for free'],
      ['*za* granicą', 'за границей', 'abroad'],
      ['*za* każdym razem', 'каждый раз', 'every time'],
    ],
    [
      '«Через час» – za godzinę, а не przez godzinę: przez godzinę значит «целый час».',
      'In an hour is za godzinę. Przez godzinę means “for an hour”.',
    ]
  ),
  mój: page(
    [
      'Należy do mnie albo jest ze mną związany: mój rower, moja siostra.',
      'Принадлежит мне или связан со мной: mój rower, moja siostra.',
      'It belongs to me or is connected with me: mój rower, moja siostra.',
    ],
    [
      ['*mój* telefon', 'мой телефон', 'my phone'],
      ['*moja* siostra', 'моя сестра', 'my sister'],
      ['w *moim* pokoju', 'в моей комнате', 'in my room'],
      ['z *moimi* rodzicami', 'с моими родителями', 'with my parents'],
      ['to nie *moje*', 'это не моё', 'it’s not mine'],
    ],
    [
      [
        'To jest *mój* nowy adres, proszę go zapisać.',
        'Это мой новый адрес, запишите, пожалуйста.',
        'This is my new address, please write it down.',
      ],
      [
        '*Moim* zdaniem ta zupa potrzebuje soli, a kucharz urlopu.',
        'По-моему, этому супу нужна соль, а повару – отпуск.',
        'In my opinion, this soup needs salt and the cook needs a holiday.',
      ],
      [
        'W *mojej* torbie jest wszystko oprócz tego, czego akurat szukam.',
        'В моей сумке есть всё, кроме того, что я как раз ищу.',
        'There’s everything in my bag except what I happen to be looking for.',
      ],
    ],
    [
      ['*mój* drogi', 'мой дорогой', 'my dear'],
      ['z *mojej* winy', 'по моей вине', 'through my fault'],
    ]
  ),
  chcieć: page(
    [
      'Masz ochotę coś zrobić albo dostać.',
      'Есть желание что-то сделать или получить.',
      'You’d like to do something or get something.',
    ],
    [
      ['*chcę* herbaty', 'хочу чаю', 'I want some tea'],
      ['*chciałbym* zapytać', 'я хотел бы спросить', 'I’d like to ask'],
      ['nie *chciała* czekać', 'она не хотела ждать', 'she didn’t want to wait'],
      ['czego *chcesz*?', 'чего ты хочешь?', 'what do you want?'],
      ['jeśli *zechcesz*, zadzwoń', 'если захочешь, позвони', 'call me if you feel like it'],
      ['*chce* mi się pić', 'мне хочется пить', 'I’m thirsty'],
    ],
    [
      [
        '*Chciałabym* zapisać się do lekarza na przyszły tydzień.',
        'Я хотела бы записаться к врачу на следующую неделю.',
        'I’d like to make a doctor’s appointment for next week.',
      ],
      [
        'Wszyscy *chcą* iść w góry, ale nikt nie ma ochoty nieść termosu.',
        'Все хотят в горы, но никому не хочется нести термос.',
        'Everybody wants to go to the mountains, but nobody feels like carrying the thermos.',
      ],
      [
        'Dzieci nie *chciały* wyjść z wody, dopóki nie podjechał pan z lodami.',
        'Дети не хотели выходить из воды, пока не подъехал мороженщик.',
        'The children refused to get out of the water until the ice cream man turned up.',
      ],
    ],
    [
      ['*chcieć* dobrze', 'хотеть как лучше', 'to mean well'],
      ['nie *chce* mi się', 'мне лень, не хочется', 'I can’t be bothered'],
    ],
    [
      'В магазине chcę звучит резко. Вежливо – chciałbym, chciałabym или просто poproszę.',
      'In a shop chcę sounds blunt. Say chciałbym or chciałabym, or simply poproszę.',
    ]
  ),
  wiedzieć: page(
    [
      'Masz w głowie informację: gdzie, kto, kiedy i dlaczego.',
      'Когда в голове есть информация: где, кто, когда и почему.',
      'To have a piece of information: where, who, when or why.',
    ],
    [
      ['nie *wiem*', 'не знаю', 'I don’t know'],
      ['skąd *wiesz*?', 'откуда ты знаешь?', 'how do you know?'],
      ['*wiedzą* o wszystkim', 'они обо всём знают', 'they know about everything'],
      ['*wiedziałem*, że przyjdziesz', 'я знал, что ты придёшь', 'I knew you’d come'],
      ['nikt nie *wiedział*', 'никто не знал', 'nobody knew'],
    ],
    [
      [
        'Czy *wie* pani, gdzie jest najbliższa apteka?',
        'Вы не знаете, где ближайшая аптека?',
        'Do you know where the nearest chemist’s is?',
      ],
      [
        'Teodor *wiedział*, że spadnie deszcz, bo umył okna.',
        'Теодор знал, что пойдёт дождь, потому что вымыл окна.',
        'Teodor knew it would rain, because he had washed the windows.',
      ],
      [
        'Nie *wiedzieliśmy*, że to dopiero przerwa, i wyszliśmy z teatru.',
        'Мы не знали, что это всего лишь антракт, и ушли из театра.',
        'We didn’t know it was only the interval, and we left the theatre.',
      ],
    ],
    [
      ['o ile *wiem*', 'насколько я знаю', 'as far as I know'],
      ['*wiedzieć* na pewno', 'знать точно', 'to know for sure'],
      ['kto *wie*', 'кто знает', 'who knows'],
    ],
    [
      'Знать факт – wiedzieć: wiem, gdzie mieszka. Знать человека или место – znać: znam go.',
      'A fact is wiedzieć: wiem, gdzie mieszka. A person or a place is znać: znam go.',
    ]
  ),
  po: page(
    [
      'Później niż coś innego. Mówi też, co chcesz przynieść: idę po chleb.',
      'Позже, чем что-то. И ещё цель похода: idę po chleb – иду за хлебом.',
      'Later than something. Also what you go to fetch: idę po chleb, I’m going to get some bread.',
    ],
    [
      ['*po* pracy', 'после работы', 'after work'],
      ['idę *po* dzieci', 'я иду за детьми', 'I’m going to pick up the children'],
      ['*po* polsku', 'по-польски', 'in Polish'],
      ['spacer *po* mieście', 'прогулка по городу', 'a walk round the city'],
      ['pięć *po* drugiej', 'пять минут третьего', 'five past two'],
      ['*po* dwa złote', 'по два злотых', 'two zlotys each'],
    ],
    [
      [
        'Zadzwoń *po* szóstej, wtedy będę już w domu.',
        'Позвони после шести, тогда я уже буду дома.',
        'Call after six, I’ll be home by then.',
      ],
      [
        'Posprzątaliśmy *po* imprezie i znaleźliśmy jednego gościa.',
        'Мы убрались после вечеринки и нашли одного гостя.',
        'We cleaned up after the party and found one guest.',
      ],
      [
        'Mówię *po* polsku powoli, ale kelner też się nie spieszy.',
        'Я говорю по-польски медленно, но официант тоже не торопится.',
        'I speak Polish slowly, but the waiter is in no hurry either.',
      ],
    ],
    [
      ['*po* prostu', 'просто', 'simply, just'],
      ['*po* południu', 'после обеда, днём', 'in the afternoon'],
      ['*po* raz pierwszy', 'впервые', 'for the first time'],
    ],
    [
      'Иду за молоком – idę po mleko, с винительным. Za mlekiem – это «позади молока».',
      'After in time takes the locative: po pracy. What you go to fetch is in the accusative: idę po mleko.',
    ]
  ),
  czy: page(
    [
      'Zaczyna pytanie, na które odpowiesz „tak” albo „nie”.',
      'Начинает вопрос, на который отвечают «да» или «нет». А между словами – «или»: kawa czy herbata?',
      'Starts a yes-or-no question. Between two words it’s “or”: kawa czy herbata?',
    ],
    [
      ['*czy* pan tu mieszka?', 'вы здесь живёте?', 'do you live here?'],
      ['kawa *czy* herbata?', 'кофе или чай?', 'coffee or tea?'],
      ['nie wiem, *czy* zdążę', 'не знаю, успею ли я', 'I don’t know if I’ll make it'],
      ['tak *czy* nie?', 'да или нет?', 'yes or no?'],
      ['sprawdź, *czy* działa', 'проверь, работает ли', 'check whether it works'],
    ],
    [
      ['*Czy* mogę otworzyć okno?', 'Можно открыть окно?', 'May I open the window?'],
      [
        'Zapytaj, *czy* mają te spodnie w większym rozmiarze.',
        'Спроси, есть ли у них эти брюки на размер больше.',
        'Ask if they have these trousers in a bigger size.',
      ],
      [
        'Płacimy osobno *czy* udajemy, że to czyjeś urodziny?',
        'Платим отдельно или делаем вид, что у кого-то день рождения?',
        'Are we paying separately, or shall we pretend it’s somebody’s birthday?',
      ],
    ],
    [
      ['prędzej *czy* później', 'рано или поздно', 'sooner or later'],
      ['*czy* na pewno?', 'точно?', 'are you sure?'],
    ],
    [
      '«Или» в вопросе – czy, а в обычной фразе – albo или lub: wezmę kawę albo herbatę.',
      '“I don’t know if” is czy, not jeśli: nie wiem, czy zdążę. In a statement “or” is albo or lub.',
    ]
  ),
  od: page(
    [
      'Mówi, kiedy coś się zaczęło albo kto coś dał.',
      'Когда что-то началось или от кого пришло: od rana – с утра, od mamy – от мамы.',
      'Says when something began or who it comes from: od rana, since the morning; od mamy, from Mum.',
    ],
    [
      ['*od* rana', 'с утра', 'since the morning'],
      ['list *od* babci', 'письмо от бабушки', 'a letter from Grandma'],
      ['*od* roku', 'уже год', 'for a year now'],
      ['starszy *ode* mnie', 'старше меня', 'older than me'],
      ['klucz *od* piwnicy', 'ключ от подвала', 'the cellar key'],
    ],
    [
      [
        'Czekamy na odpowiedź z urzędu *od* trzech tygodni.',
        'Мы уже три недели ждём ответа из ведомства.',
        'We’ve been waiting for an answer from the office for three weeks.',
      ],
      [
        'Dostałem *od* teściowej sweter z reniferem i zaproszenie, żeby w nim przyjść.',
        'Я получил от тёщи свитер с оленем и приглашение прийти в нём.',
        'My mother-in-law gave me a reindeer sweater and an invitation to come wearing it.',
      ],
      [
        'Basen jest otwarty *od* szóstej rano. Ja dopiero od pierwszej kawy.',
        'Бассейн открыт с шести утра. А я – только с первого кофе.',
        'The pool is open from six in the morning. I’m only open from my first coffee.',
      ],
    ],
    [
      ['*od* czasu do czasu', 'время от времени', 'from time to time'],
      ['*od* razu', 'сразу', 'at once'],
      ['*od* dawna', 'давно', 'for a long time'],
    ],
    [
      '«Я живу здесь уже два года» – mieszkam tu od dwóch lat: глагол в настоящем времени, после od родительный.',
      'For what is still going on use the present tense and od: mieszkam tu od dwóch lat, “I’ve lived here for two years”.',
    ]
  ),
  robić: page(
    [
      'Bardzo szerokie słowo: robimy obiad, pranie, błędy i przerwę.',
      'Слово на все случаи: так говорят про обед, стирку, ошибки и перерыв.',
      'A word for almost everything: Poles use it for lunch, laundry, mistakes and breaks.',
    ],
    [
      ['co *robisz*?', 'что ты делаешь?', 'what are you doing?'],
      ['*zrobię* kawę', 'я сделаю кофе', 'I’ll make some coffee'],
      ['*zrobił* błąd', 'он сделал ошибку', 'he made a mistake'],
      ['*zróbmy* przerwę', 'давайте сделаем перерыв', 'let’s take a break'],
      ['*robi* się późno', 'становится поздно', 'it’s getting late'],
      ['*robić* zdjęcia', 'фотографировать', 'to take photos'],
    ],
    [
      [
        'Nic nie *rób*, zaraz przyjdę i pomogę.',
        'Ничего не делай, я сейчас приду и помогу.',
        'Don’t do anything, I’ll be right there to help.',
      ],
      [
        'Szarlotka *zrobiła* pierogi dla sześciu osób. Zjadły je dwie.',
        'Шарлотка налепила вареников на шестерых. Съели их двое.',
        'Szarlotka made pierogi for six people. Two of them ate the lot.',
      ],
      [
        'Co *robiliście* w weekend w Zakopanem?',
        'Что вы делали на выходных в Закопане?',
        'What did you do in Zakopane at the weekend?',
      ],
    ],
    [
      ['*robić* wrażenie', 'производить впечатление', 'to make an impression'],
      ['*robić* postępy', 'делать успехи', 'to make progress'],
      ['*zrobić* porządek', 'навести порядок', 'to tidy up'],
    ],
    [
      'Robić похоже на «работать», но значит «делать». «Я работаю в банке» – pracuję w banku.',
      'Zrobić is a finished thing, robić is going on: robię obiad, I’m making lunch; zrobiłem obiad, lunch is ready.',
    ]
  ),
  dla: page(
    [
      'Mówi, kto coś dostanie albo komu coś pomaga.',
      'Говорит, кому что-то достанется или кому это полезно.',
      'Says who gets something or who it’s good for.',
    ],
    [
      ['list *dla* ciebie', 'письмо для тебя', 'a letter for you'],
      ['pokój *dla* dwóch osób', 'номер на двоих', 'a room for two'],
      ['*dla* mnie herbata', 'мне чай', 'tea for me, please'],
      ['miły *dla* gości', 'вежливый с гостями', 'nice to the guests'],
      ['uczę się *dla* przyjemności', 'я учусь для удовольствия', 'I’m learning for pleasure'],
    ],
    [
      [
        'Poproszę jedną zupę *dla* dziecka i dwie duże kawy.',
        'Один суп для ребёнка и два больших кофе, пожалуйста.',
        'One soup for the child and two large coffees, please.',
      ],
      [
        'Karolina zostawiła *dla* mnie kartkę, ale jej pismo umie czytać tylko ona.',
        'Каролина оставила мне записку, но её почерк умеет читать только она сама.',
        'Karolina left a note for me, but she’s the only one who can read her handwriting.',
      ],
      [
        'Ten szlak jest *dla* początkujących, tak mówiła wiewiórka, która nas wyprzedziła.',
        'Этот маршрут для начинающих – так сказала белка, которая нас обогнала.',
        'This trail is for beginners, or so said the squirrel that overtook us.',
      ],
    ],
    [
      ['*dla* żartu', 'шутки ради', 'for a joke'],
      ['coś *dla* każdego', 'что-то для каждого', 'something for everyone'],
    ],
    [
      'Dla – для кого: dla dziecka. Для чего – чаще do: okulary do czytania, krem do rąk.',
      'Dla is mostly for people: dla dziecka. A purpose is usually do: okulary do czytania, krem do rąk.',
    ]
  ),
  tylko: page(
    [
      'Nic więcej i nikt więcej.',
      'Ничего и никого больше. А после отрицания – «а»: nie dziś, tylko jutro – не сегодня, а завтра.',
      'Nothing more and nobody else. After nie it means “but”: nie dziś, tylko jutro, not today but tomorrow.',
    ],
    [
      ['*tylko* pięć minut', 'всего пять минут', 'just five minutes'],
      ['*tylko* dla pracowników', 'только для персонала', 'staff only'],
      ['nie kawa, *tylko* herbata', 'не кофе, а чай', 'not coffee but tea'],
      ['*tylko* nie mów mamie', 'только маме не говори', 'just don’t tell Mum'],
      ['jak *tylko* wrócę', 'как только вернусь', 'as soon as I get back'],
    ],
    [
      [
        'Przepraszam, mam *tylko* banknot stuzłotowy.',
        'Извините, у меня только сто злотых одной купюрой.',
        'Sorry, I only have a hundred-zloty note.',
      ],
      [
        'Mieliśmy *tylko* pomalować ścianę, a robimy nową kuchnię.',
        'Мы собирались только покрасить стену, а делаем новую кухню.',
        'We only meant to paint a wall, and now we’re putting in a new kitchen.',
      ],
      [
        'Pan Rudek śpi w dzień *tylko* dwa razy: przed obiadem i po nim.',
        'Днём Рудек спит всего два раза: до обеда и после.',
        'Rudek only naps twice a day: before lunch and after it.',
      ],
    ],
    [
      ['nie *tylko*', 'не только', 'not only'],
      ['*tylko* że', 'вот только', 'only, except that'],
    ],
    [
      'О времени «только» – чаще dopiero: dopiero przyszedł – он только что пришёл; dopiero o ósmej – только в восемь.',
      '“Not until” is dopiero: dopiero o ósmej, not until eight. Tylko limits a number or a choice.',
    ]
  ),
  taki: page(
    [
      'Podobny do tego, o którym mówimy. Albo wzmacnia: taki duży!',
      'Похожий на то, о чём речь. А перед прилагательным усиливает: taki duży!',
      'Of this kind. Before an adjective it means “so”: taki duży, so big.',
    ],
    [
      ['*taki* duży talerz', 'такая большая тарелка', 'such a big plate'],
      ['*taka* pogoda mi odpowiada', 'такая погода мне по душе', 'this kind of weather suits me'],
      ['w *takim* razie', 'в таком случае', 'in that case'],
      ['*tacy* ludzie są potrzebni', 'такие люди нужны', 'we need people like that'],
      ['nie mam *takiej* torby', 'у меня нет такой сумки', 'I don’t have a bag like that'],
    ],
    [
      [
        'Szukam *takiej* samej lampy, bo tamta się stłukła.',
        'Я ищу такую же лампу, потому что та разбилась.',
        'I’m looking for the same kind of lamp, because the old one broke.',
      ],
      [
        'Mam *taki* pomysł, że lepiej od razu schować młotek.',
        'У меня такая идея, что молоток лучше сразу спрятать.',
        'I’ve had the kind of idea that means you’d better hide the hammer now.',
      ],
      [
        '*Taki* stół stał u mojej babci, a teraz kosztuje pół pensji.',
        'Такой стол стоял у моей бабушки, а теперь он стоит ползарплаты.',
        'My grandmother had a table like this, and now it costs half a month’s pay.',
      ],
    ],
    [
      ['*taki* sam jak', 'такой же, как', 'the same as'],
      ['nic *takiego*', 'ничего особенного', 'nothing special'],
      ['coś *takiego*!', 'надо же!', 'well I never!'],
    ],
    [
      'Taki sam – такой же, похожий. Ten sam – тот же самый, один и тот же.',
      'Taki sam is another one just like it. Ten sam is the very same one.',
    ]
  ),
  my: page(
    [
      'Ja i ktoś jeszcze. Często wystarczy sam czasownik: idziemy, mamy.',
      'Я и кто-то ещё. Часто хватает одного глагола: idziemy, mamy.',
      'I and somebody else. The verb alone is often enough: idziemy, mamy.',
    ],
    [
      ['a *my*?', 'а мы?', 'what about us?'],
      ['chodź z *nami*', 'пойдём с нами', 'come with us'],
      ['pomóż *nam*', 'помоги нам', 'help us'],
      ['wpadnij do *nas*', 'заходи к нам', 'drop in on us'],
      ['pisali o *nas* w gazecie', 'о нас писали в газете', 'they wrote about us in the paper'],
    ],
    [
      [
        '*My* już wybraliśmy, poproszę dwie zupy dnia.',
        'Мы уже выбрали: два супа дня, пожалуйста.',
        'We’ve already chosen: two soups of the day, please.',
      ],
      [
        'Nikt *nam* nie powiedział, że to bal przebierańców. Udajemy kelnerów.',
        'Никто нам не сказал, что это костюмированный бал. Изображаем официантов.',
        'Nobody told us it was a fancy dress party. We’re pretending to be waiters.',
      ],
      [
        'Przewodnik poszedł w prawo, a *my* za zapachem kawy.',
        'Экскурсовод пошёл направо, а мы – на запах кофе.',
        'The guide went right, and we followed the smell of coffee.',
      ],
    ],
    [
      ['między *nami*', 'между нами', 'between us'],
      ['*my* wszyscy', 'мы все', 'all of us'],
      ['u *nas*', 'у нас', 'at our place, where we live'],
    ]
  ),
  siebie: page(
    [
      'Mówi, że ktoś robi coś dla tej samej osoby: kupił sobie rower.',
      'Как русское «себя, себе, собой»: одно слово для всех лиц. Иногда значит «друг друга».',
      'One word for myself, yourself, himself and the rest. Sometimes it means “each other”.',
    ],
    [
      ['jestem u *siebie*', 'я у себя', 'I’m at my place'],
      ['kup *sobie* lody', 'купи себе мороженое', 'buy yourself an ice cream'],
      ['weź ze *sobą* ręcznik', 'возьми с собой полотенце', 'take a towel with you'],
      ['są do *siebie* podobni', 'они похожи друг на друга', 'they look alike'],
      ['opowiedz o *sobie*', 'расскажи о себе', 'tell me about yourself'],
    ],
    [
      [
        'Proszę wejść i czuć się jak u *siebie*.',
        'Проходите и чувствуйте себя как дома.',
        'Come in and make yourself at home.',
      ],
      [
        'Przypomniałem *sobie* hasło, kiedy już zmieniłem je na nowe.',
        'Я вспомнил пароль, когда уже поменял его на новый.',
        'I remembered the password after I had already changed it.',
      ],
      [
        'Siedzą obok *siebie* na kanapie i wysyłają sobie wiadomości: kto idzie do kuchni?',
        'Сидят рядом на диване и шлют друг другу сообщения: кто пойдёт на кухню?',
        'They’re sitting side by side on the sofa, texting each other: who’s going to the kitchen?',
      ],
    ],
    [
      ['iść przed *siebie*', 'идти куда глаза глядят', 'to walk straight ahead'],
      ['być *sobą*', 'быть собой', 'to be yourself'],
      ['dać *sobie* radę', 'справиться', 'to manage'],
    ]
  ),
  bardzo: page(
    [
      'Mocniej niż zwykle: bardzo zimno, bardzo lubię.',
      'Усиливает и прилагательные, и глаголы: bardzo zimny, bardzo lubię.',
      'Makes things stronger, both adjectives and verbs: bardzo zimny, very cold; bardzo lubię, I really like.',
    ],
    [
      ['*bardzo* dobry', 'очень хороший', 'very good'],
      ['*bardzo* lubię', 'очень люблю', 'I really like'],
      ['jak *bardzo* boli?', 'насколько сильно болит?', 'how much does it hurt?'],
      ['nie *bardzo*', 'не очень', 'not really'],
    ],
    [
      [
        '*Bardzo* przepraszam za spóźnienie, tramwaj stał pół godziny.',
        'Прошу прощения за опоздание, трамвай полчаса стоял.',
        'I’m very sorry I’m late, the tram was stuck for half an hour.',
      ],
      [
        'Ten ser jest *bardzo* dobry, ale mieszka na balkonie.',
        'Этот сыр очень вкусный, но живёт на балконе.',
        'This cheese is very good, but it lives on the balcony.',
      ],
      [
        'Chór *bardzo* chciał zaśpiewać jeszcze raz. Publiczność była szybsza.',
        'Хор очень хотел спеть ещё раз. Публика оказалась быстрее.',
        'The choir was very keen to sing one more time. The audience was quicker.',
      ],
    ],
    [
      ['*bardzo* możliwe', 'очень может быть', 'quite possibly'],
      ['za *bardzo*', 'слишком (сильно)', 'too much'],
    ]
  ),
  musieć: page(
    [
      'Nie ma wyboru, trzeba to zrobić.',
      'Выбора нет, надо. По-польски это обычный глагол: muszę, musisz, musi.',
      'There’s no choice, it has to be done.',
    ],
    [
      ['*muszę* iść', 'мне надо идти', 'I have to go'],
      ['nie *musisz* czekać', 'тебе не обязательно ждать', 'you don’t have to wait'],
      ['*musiała* zapomnieć', 'она, должно быть, забыла', 'she must have forgotten'],
      ['*musieliśmy* zawrócić', 'нам пришлось повернуть назад', 'we had to turn back'],
      ['to *musi* być błąd', 'это наверняка ошибка', 'it must be a mistake'],
    ],
    [
      [
        '*Musi* pan wypełnić ten formularz i podpisać na dole.',
        'Вам нужно заполнить этот бланк и подписать внизу.',
        'You have to fill in this form and sign at the bottom.',
      ],
      [
        'Nie *musicie* przynosić jedzenia, wystarczy dobry humor.',
        'Еду приносить не нужно, достаточно хорошего настроения.',
        'You don’t have to bring any food, a good mood will do.',
      ],
      [
        'Karolina *musiała* zadzwonić do własnego radia, że się spóźni. Od razu wpuścili ją na antenę.',
        'Каролине пришлось позвонить на своё же радио, что она опоздает. Её сразу вывели в эфир.',
        'Karolina had to ring her own radio station to say she’d be late. They put her straight on air.',
      ],
    ],
    [
      ['*muszę* przyznać', 'надо признать', 'I must admit'],
      ['*musisz* koniecznie spróbować', 'обязательно попробуй', 'you really must try it'],
    ],
    [
      'Nie musisz – «не обязательно», а не «нельзя». Нельзя – nie wolno.',
      'Nie musisz means “you don’t have to”, not “you mustn’t”. That one is nie wolno.',
    ]
  ),
  człowiek: page(
    [
      'Ty, ja i każdy z nas.',
      'Ты, я и любой из нас. Множественное число – ludzie, «люди».',
      'You, me and everybody else. The plural is ludzie, “people”.',
    ],
    [
      ['dobry *człowiek*', 'хороший человек', 'a good person'],
      ['znam tego *człowieka*', 'я знаю этого человека', 'I know that man'],
      [
        'rozmowa z *człowiekiem*, nie z automatem',
        'разговор с человеком, а не с автоматом',
        'talking to a person, not a machine',
      ],
      ['pomagać *ludziom*', 'помогать людям', 'to help people'],
      ['młodzi *ludzie*', 'молодые люди, молодёжь', 'young people'],
    ],
    [
      [
        'Przed urzędem stoi już kilkunastu *ludzi*.',
        'У дверей учреждения уже стоит больше десятка человек.',
        'There are already over a dozen people outside the office.',
      ],
      [
        '*Ludzie* dzielą się na tych, którzy mają zapasową ładowarkę, i na tych, którzy pożyczają.',
        'Люди делятся на тех, у кого есть запасная зарядка, и тех, кто просит одолжить.',
        'There are two kinds of people: those with a spare charger and those who borrow it.',
      ],
      [
        'Teodor to *człowiek*, który czyta instrukcję przed, a nie po.',
        'Теодор – человек, который читает инструкцию до, а не после.',
        'Teodor is the kind of person who reads the instructions before, not after.',
      ],
    ],
    [
      ['szary *człowiek*', 'простой человек', 'the man in the street'],
      ['*człowiek* sukcesu', 'успешный человек', 'a successful person'],
    ],
    [
      '«Пять человек» – pięć osób или pięcioro ludzi: формы człowieków не существует.',
      'The plural is irregular: jeden człowiek, wielu ludzi. When you count, osoba is easier: pięć osób.',
    ]
  ),
  rok: page(
    [
      'Dwanaście miesięcy, od stycznia do grudnia.',
      'Двенадцать месяцев. Множественное число – lata: dwa lata, pięć lat.',
      'Twelve months. The plural is lata: dwa lata, pięć lat.',
    ],
    [
      ['w tym *roku*', 'в этом году', 'this year'],
      ['raz w *roku*', 'раз в год', 'once a year'],
      ['dwa *lata* temu', 'два года назад', 'two years ago'],
      ['mam trzydzieści *lat*', 'мне тридцать лет', 'I’m thirty'],
      ['w *latach* dziewięćdziesiątych', 'в девяностые годы', 'in the nineties'],
    ],
    [
      [
        'Umowę podpisujemy na *rok*, z możliwością przedłużenia.',
        'Договор подписываем на год, с возможностью продления.',
        'We sign the contract for a year, with the option to extend it.',
      ],
      [
        'Znamy się dziesięć *lat*, a on wciąż mówi do mnie „proszę pani”.',
        'Мы знакомы десять лет, а он всё ещё со мной на «вы».',
        'We’ve known each other for ten years, and he still calls me “madam”.',
      ],
      [
        'W zeszłym *roku* pojechaliśmy nad jezioro. W tym jezioro ma od nas spokój.',
        'В прошлом году мы ездили на озеро. В этом озеро от нас отдыхает.',
        'Last year we went to the lake. This year the lake is having a rest from us.',
      ],
    ],
    [
      ['w przyszłym *roku*', 'в следующем году', 'next year'],
      ['cały *rok*', 'весь год', 'all year round'],
      ['*rok* szkolny', 'учебный год', 'the school year'],
    ],
    [
      'Dwa, trzy, cztery lata, но pięć lat. И «двадцать один год» – dwadzieścia jeden lat, а не rok.',
      'Dwa, trzy, cztery lata, but pięć lat. Twenty-one years is dwadzieścia jeden lat too, never rok.',
    ]
  ),
  swój: page(
    [
      'Należy do tego, kto coś robi: każdy bierze swój rower.',
      'Принадлежит тому, о ком предложение: bierze swój rower – свой, а не чужой.',
      'It belongs to the one the sentence is about: bierze swój rower, he’s taking his own bike.',
    ],
    [
      ['lubię *swoją* pracę', 'я люблю свою работу', 'I like my job'],
      ['w *swoim* pokoju', 'в своей комнате', 'in one’s own room'],
      ['zajmij się *swoimi* sprawami', 'займись своими делами', 'mind your own business'],
      ['ma *swoje* zdanie', 'у него есть своё мнение', 'he has his own opinion'],
      ['sprzedał *swój* samochód', 'он продал свою машину', 'he sold his car'],
    ],
    [
      [
        'Proszę zabrać *swoje* rzeczy, zamykamy za pięć minut.',
        'Заберите, пожалуйста, свои вещи, мы закрываемся через пять минут.',
        'Please take your things, we’re closing in five minutes.',
      ],
      [
        'Każdy zapłacił za *swoją* kawę, tylko do ciastek nikt się nie przyznaje.',
        'Каждый заплатил за свой кофе, а про пирожные все молчат.',
        'Everybody paid for their own coffee, but nobody is owning up to the cakes.',
      ],
      [
        'Karolina słucha *swojej* audycji i woła do radia, żeby mówiło wolniej.',
        'Каролина слушает свою передачу и просит радио говорить помедленнее.',
        'Karolina listens to her own programme and tells the radio to speak more slowly.',
      ],
    ],
    [
      ['na *swój* sposób', 'по-своему', 'in one’s own way'],
      ['w *swoim* czasie', 'в своё время', 'in due course'],
      ['postawić na *swoim*', 'настоять на своём', 'to get one’s way'],
    ]
  ),
  przez: page(
    [
      'Z jednej strony na drugą albo od początku do końca.',
      'С одной стороны на другую или всё время от начала до конца: przez godzinę – в течение часа.',
      'From one side to the other, or from start to finish: przez godzinę, for an hour.',
    ],
    [
      ['*przez* ulicę', 'через улицу', 'across the street'],
      ['*przez* cały dzień', 'весь день', 'all day long'],
      ['*przez* ciebie', 'из-за тебя', 'because of you'],
      ['rozmawiać *przez* telefon', 'говорить по телефону', 'to talk on the phone'],
      ['kupić *przez* internet', 'купить через интернет', 'to buy online'],
      [
        'książka napisana *przez* kobietę',
        'книга, написанная женщиной',
        'a book written by a woman',
      ],
    ],
    [
      [
        'Pracowałam w tej firmie *przez* trzy lata.',
        'Я проработала в этой фирме три года.',
        'I worked at this company for three years.',
      ],
      [
        'Spóźniliśmy się *przez* Teodora, który sprawdzał, czy wychodzimy punktualnie.',
        'Мы опоздали из-за Теодора: он проверял, вовремя ли мы выходим.',
        'We were late because of Teodor, who was checking whether we were leaving on time.',
      ],
      [
        'Dzieci rozmawiały *przez* telefon z puszek i nikt nie prosił o nowszy model.',
        'Дети говорили по телефону из консервных банок, и никто не просил модель поновее.',
        'The children talked on a tin-can phone, and nobody asked for a newer model.',
      ],
    ],
    [
      ['*przez* przypadek', 'случайно', 'by accident'],
      ['*przez* pomyłkę', 'по ошибке', 'by mistake'],
      ['*przez* chwilę', 'какое-то время, минуту', 'for a moment'],
    ],
    [
      'Przez godzinę – «в течение часа», а «через час» – za godzinę.',
      'Przez godzinę is “for an hour”. “In an hour” is za godzinę.',
    ]
  ),
  dobry: page(
    [
      'Taki, jaki powinien być. A dobry człowiek chętnie pomaga.',
      'И хороший, и добрый: dobry film – хороший фильм, dobry człowiek – добрый человек.',
      'As it should be: a good film, a good doctor. About a person it also means “kind”.',
    ],
    [
      ['*dobry* pomysł', 'хорошая идея', 'a good idea'],
      ['*dobra* kawa', 'хороший кофе', 'good coffee'],
      ['*lepszy* niż wczoraj', 'лучше, чем вчера', 'better than yesterday'],
      ['w *dobrym* humorze', 'в хорошем настроении', 'in a good mood'],
      ['jest *dobra* z matematyki', 'она сильна в математике', 'she’s good at maths'],
      ['*dobrzy* sąsiedzi', 'хорошие соседи', 'good neighbours'],
    ],
    [
      [
        'Czy zna pani *dobrego* dentystę w okolicy?',
        'Вы знаете хорошего стоматолога поблизости?',
        'Do you know a good dentist around here?',
      ],
      [
        'To *dobra* książka, w kolejce przeczytałam sto stron.',
        'Это хорошая книга, в очереди я прочитала сто страниц.',
        'It’s a good book, I read a hundred pages in the queue.',
      ],
      [
        'Dzejson ma *dobre* serce: zawsze strzyże krócej, żeby starczyło na dłużej.',
        'У Джейсона доброе сердце: он всегда стрижёт покороче, чтобы хватило подольше.',
        'Dzejson has a kind heart: he always cuts it shorter so that it lasts longer.',
      ],
    ],
    [
      ['dzień *dobry*', 'добрый день', 'good morning, good afternoon'],
      ['wszystkiego *dobrego*', 'всего хорошего', 'all the best'],
      ['na *dobre*', 'насовсем, всерьёз', 'for good'],
    ]
  ),
  jeśli: page(
    [
      'Mówi, od czego coś zależy: jeśli pada, zostajemy w domu.',
      'Условие: одно случится, только когда случится другое.',
      'A condition: one thing happens only when the other does.',
    ],
    [
      ['*jeśli* chcesz', 'если хочешь', 'if you like'],
      ['*jeśli* nie, to trudno', 'если нет, то ничего не поделаешь', 'if not, too bad'],
      ['*jeśli* będzie padać, zostanę', 'если будет дождь, я останусь', 'if it rains, I’ll stay'],
      ['nawet *jeśli* zapomnę', 'даже если я забуду', 'even if I forget'],
    ],
    [
      [
        '*Jeśli* ma pan pytania, proszę napisać do nas maila.',
        'Если у вас есть вопросы, напишите нам на почту.',
        'If you have any questions, please send us an e-mail.',
      ],
      [
        '*Jeśli* jutro będzie ładna pogoda, pojedziemy nad rzekę.',
        'Если завтра будет хорошая погода, поедем на реку.',
        'If the weather is nice tomorrow, we’ll go to the river.',
      ],
      [
        '*Jeśli* w bloku pachnie cynamonem, wszyscy nagle mają sprawę do Szarlotki.',
        'Если в доме пахнет корицей, у всех вдруг появляется дело к Шарлотке.',
        'If the building smells of cinnamon, everyone suddenly has some business with Szarlotka.',
      ],
    ],
    [
      ['*jeśli* chodzi o pieniądze', 'что касается денег', 'as far as money is concerned'],
      ['*jeśli* się nie mylę', 'если я не ошибаюсь', 'if I’m not mistaken'],
      ['*jeśli* można', 'если можно', 'if I may'],
    ],
    [
      '«Если бы» – уже другое слово, gdyby: gdybym wiedział. Jeśli – реальное условие.',
      '“I don’t know if he’ll come” is czy: nie wiem, czy przyjdzie. Jeśli is only for conditions.',
    ]
  ),
  mówić: page(
    [
      'Wypowiadać słowa na głos.',
      'Произносить слова вслух. Об одной конкретной фразе – powiedzieć.',
      'To use words out loud. For one particular thing that was said, use powiedzieć.',
    ],
    [
      ['*mówię* po polsku', 'я говорю по-польски', 'I speak Polish'],
      ['o czym oni *mówią*?', 'о чём они говорят?', 'what are they talking about?'],
      ['*mówiła*, że przyjdzie', 'она говорила, что придёт', 'she said she’d come'],
      ['*mów* głośniej', 'говори громче', 'speak up'],
      ['nie *mówmy* o pracy', 'давай не будем о работе', 'let’s not talk about work'],
    ],
    [
      [
        'Czy ktoś tu *mówi* po angielsku?',
        'Здесь кто-нибудь говорит по-английски?',
        'Does anyone here speak English?',
      ],
      [
        '*Mówiłem*, że skrót przez las potrwa dłużej. Za to mamy grzyby.',
        'Я говорил, что короткий путь через лес выйдет дольше. Зато у нас есть грибы.',
        'I told you the short cut through the forest would take longer. On the plus side, we’ve got mushrooms.',
      ],
      [
        'Lekarz *mówi*, że wszystko jest w porządku.',
        'Врач говорит, что всё в порядке.',
        'The doctor says everything is fine.',
      ],
    ],
    [
      ['*mówić* prawdę', 'говорить правду', 'to tell the truth'],
      ['*mówić* szeptem', 'говорить шёпотом', 'to speak in a whisper'],
      ['nie ma o czym *mówić*', 'не о чем говорить, не стоит', 'don’t mention it'],
    ],
    [
      '«Скажи мне» – powiedz mi, а не mów mi. Mów – это «говори, продолжай».',
      'Mówić is going on, powiedzieć is one finished statement: mów głośniej, but powiedz mi, gdzie jesteś.',
    ]
  ),
  czas: page(
    [
      'To, co mierzy zegar i czego zawsze jest za mało.',
      'То, что показывают часы и чего вечно не хватает. Czasy – «времена, эпоха».',
      'What a clock measures and what we never have enough of. The plural czasy means “times, an era”.',
    ],
    [
      ['nie mam *czasu*', 'у меня нет времени', 'I don’t have time'],
      ['w wolnym *czasie*', 'в свободное время', 'in my free time'],
      ['z *czasem*', 'со временем', 'with time'],
      ['tracić *czas*', 'терять время', 'to waste time'],
      ['dawne *czasy*', 'старые времена', 'the old days'],
    ],
    [
      [
        'Ile *czasu* zajmuje dojazd do pracy?',
        'Сколько времени занимает дорога до работы?',
        'How long does it take to get to work?',
      ],
      [
        'W *czasie* koncertu ktoś odwijał cukierka. Trwało to trzy utwory.',
        'Во время концерта кто-то разворачивал конфету. Это длилось три произведения.',
        'Somebody was unwrapping a sweet during the concert. It took three pieces of music.',
      ],
      [
        'Mamy jeszcze *czas*, spotkanie zaczyna się o jedenastej.',
        'У нас ещё есть время, встреча начинается в одиннадцать.',
        'We still have time, the meeting starts at eleven.',
      ],
    ],
    [
      ['na *czas*', 'вовремя', 'on time'],
      ['cały *czas*', 'всё время', 'all the time'],
      ['przez jakiś *czas*', 'какое-то время', 'for some time'],
    ],
    [
      'Czas – «время», а не «час». Час – это godzina: za godzinę. «Который час?» – która godzina?',
      'Czas is time in general. An hour is godzina, and “what time is it?” is która godzina?',
    ]
  ),
  coś: page(
    [
      'Nie wiesz, co to jest, albo nie jest to ważne.',
      'Когда не знают, что именно, или это не важно. И «что-то», и «что-нибудь».',
      'When you don’t know what it is, or it doesn’t matter. Both “something” and “anything”.',
    ],
    [
      ['*coś* do picia', 'что-нибудь попить', 'something to drink'],
      ['*coś* nowego', 'что-то новое', 'something new'],
      [
        'szukam *czegoś* na prezent',
        'ищу что-нибудь в подарок',
        'I’m looking for something to give as a present',
      ],
      [
        'pomówmy o *czymś* innym',
        'давай поговорим о чём-нибудь другом',
        'let’s talk about something else',
      ],
      ['przyglądał się *czemuś*', 'он что-то разглядывал', 'he was looking closely at something'],
    ],
    [
      ['Czy mogę w *czymś* pomóc?', 'Могу я чем-нибудь помочь?', 'Can I help you with anything?'],
      [
        'Zapomniałem o *czymś* ważnym. Mam nadzieję, że to nie rocznica.',
        'Я забыл о чём-то важном. Надеюсь, это не годовщина.',
        'I’ve forgotten something important. I hope it isn’t our anniversary.',
      ],
      [
        'Zjedzmy *coś* po drodze, do domu jeszcze dwie godziny.',
        'Давай перекусим по дороге, до дома ещё два часа.',
        'Let’s eat something on the way, it’s another two hours home.',
      ],
    ],
    [
      ['*coś* w tym rodzaju', 'что-то в этом роде', 'something like that'],
      ['*coś* jest nie tak', 'что-то не так', 'something’s wrong'],
    ],
    [
      '«Что-то новое» – coś nowego: прилагательное после coś стоит в родительном.',
      'An adjective after coś goes in the genitive: coś nowego, coś dobrego.',
    ]
  ),
  dobrze: page(
    [
      'Bez kłopotów i bez błędów. Mówimy tak też, gdy się zgadzamy.',
      'Как надо, без проблем и ошибок. И ещё согласие: dobrze, zróbmy tak.',
      'With no trouble and no mistakes. Also “all right”, when you agree.',
    ],
    [
      ['czuję się *dobrze*', 'я чувствую себя хорошо', 'I feel fine'],
      ['*dobrze* gotuje', 'он хорошо готовит', 'he cooks well'],
      ['bardzo *dobrze*', 'очень хорошо', 'very well, very good'],
      ['*dobrze*, zgoda', 'хорошо, договорились', 'all right, deal'],
      ['*dobrze* ci w zielonym', 'тебе идёт зелёный', 'green suits you'],
    ],
    [
      [
        '*Dobrze*, spotkajmy się jutro przed bankiem.',
        'Хорошо, давай встретимся завтра у банка.',
        'All right, let’s meet outside the bank tomorrow.',
      ],
      [
        'Znam to miasto tak *dobrze*, że gubię się tylko na nowych rondach.',
        'Я так хорошо знаю этот город, что теряюсь только на новых кольцах.',
        'I know this city so well that I only get lost at the new roundabouts.',
      ],
      [
        'Profesor *dobrze* pamięta starożytny Rzym, gorzej wczorajszy obiad.',
        'Профессор хорошо помнит Древний Рим, а вчерашний обед – хуже.',
        'The professor remembers ancient Rome well, yesterday’s lunch less so.',
      ],
    ],
    [
      ['*dobrze* się bawić', 'хорошо проводить время', 'to have a good time'],
      ['*dobrze* znany', 'хорошо известный', 'well known'],
    ],
    [
      '«Лучше» о действии – lepiej: czuję się lepiej. О предмете – lepszy: lepszy pomysł.',
      'Better is lepiej with a verb and lepszy with a noun: czuję się lepiej, lepszy pomysł.',
    ]
  ),
  powiedzieć: page(
    [
      'Użyć słów jeden raz, na przykład podać informację.',
      'Один раз произнести, сообщить что-то. Процесс, «говорить» – mówić.',
      'To say something once, to pass on a piece of information.',
    ],
    [
      ['*powiedz* prawdę', 'скажи правду', 'tell the truth'],
      ['co *powiedziała*?', 'что она сказала?', 'what did she say?'],
      ['*powiem* ci jutro', 'я скажу тебе завтра', 'I’ll tell you tomorrow'],
      ['nikt nic nie *powiedział*', 'никто ничего не сказал', 'nobody said anything'],
      ['*powiedzmy*, o piątej', 'скажем, в пять', 'let’s say at five'],
    ],
    [
      [
        'Proszę *powiedzieć* kierowcy, że wysiadamy przy szpitalu.',
        'Скажите, пожалуйста, водителю, что мы выходим у больницы.',
        'Please tell the driver we’re getting off at the hospital.',
      ],
      [
        'Karolina *powiedziała* na antenie „dobranoc”. Była siódma rano.',
        'Каролина сказала в эфире «спокойной ночи». Было семь утра.',
        'Karolina said “good night” on air. It was seven in the morning.',
      ],
      [
        'Nie *powiemy* nikomu, kto wybrał tę tapetę.',
        'Мы никому не скажем, кто выбирал эти обои.',
        'We won’t tell anyone who chose this wallpaper.',
      ],
    ],
    [
      ['że tak *powiem*', 'если можно так выразиться', 'so to speak'],
      ['trudno *powiedzieć*', 'трудно сказать', 'hard to say'],
      ['*powiedzieć* coś na głos', 'сказать что-то вслух', 'to say something out loud'],
    ]
  ),
  zostać: page(
    [
      'Nie odchodzić. A ze słowem „kim”: zacząć coś robić jako zawód.',
      'Не уходить. А со словом «кем» – стать: została aktorką.',
      'Not to leave. With a job it means “to become”: została aktorką, she became an actress.',
    ],
    [
      ['*zostań* jeszcze chwilę', 'останься ещё ненадолго', 'stay a little longer'],
      ['*zostały* dwie bułki', 'осталось две булочки', 'there are two rolls left'],
      ['*zostajemy* do niedzieli', 'мы остаёмся до воскресенья', 'we’re staying until Sunday'],
      ['*została* nauczycielką', 'она стала учительницей', 'she became a teacher'],
      ['*został* zaproszony', 'его пригласили', 'he was invited'],
    ],
    [
      [
        'Dziś nie wychodzimy, *zostajemy* przy herbacie i krzyżówce.',
        'Сегодня никуда не идём, остаёмся с чаем и кроссвордом.',
        'We’re not going out today, we’re staying in with tea and a crossword.',
      ],
      [
        'Do wypłaty *zostało* pięć dni i jedna puszka kukurydzy.',
        'До зарплаты осталось пять дней и одна банка кукурузы.',
        'There are five days and one tin of corn left until payday.',
      ],
      [
        'Dzejson chciał *zostać* strażakiem, ale nożyczki były lżejsze.',
        'Джейсон хотел стать пожарным, но ножницы оказались легче.',
        'Dzejson wanted to become a firefighter, but the scissors were lighter.',
      ],
    ],
    [
      ['*zostać* na noc', 'остаться на ночь', 'to stay the night'],
      ['*zostać* w tyle', 'отстать', 'to fall behind'],
    ],
    [
      'Został zaproszony – это не «остался», а «его пригласили»: так в польском строится пассив.',
      'With a participle zostać makes the passive: został zaproszony, he was invited.',
    ]
  ),
  wszystko: page(
    [
      'Każda rzecz, bez wyjątku.',
      'Каждая вещь, без исключения. О людях – wszyscy, «все».',
      'Every single thing. For people it’s wszyscy.',
    ],
    [
      ['*wszystko* jasne', 'всё понятно', 'it’s all clear'],
      ['mam *wszystkiego* dość', 'мне всё надоело', 'I’m fed up with everything'],
      ['dziękuję za *wszystko*', 'спасибо за всё', 'thank you for everything'],
      ['przyjrzał się *wszystkiemu*', 'он всё рассмотрел', 'he had a good look at everything'],
      ['pomyślała o *wszystkim*', 'она обо всём подумала', 'she thought of everything'],
    ],
    [
      ['Czy *wszystko* w porządku?', 'Всё в порядке?', 'Is everything all right?'],
      [
        'Zapisałam *wszystko* na kartce, a kartkę zjadła pralka.',
        'Я всё записала на листке, а листок съела стиральная машина.',
        'I wrote everything down on a slip of paper, and the washing machine ate it.',
      ],
      [
        'To *wszystko* na dziś, zadanie domowe jest na stronie dwudziestej.',
        'На сегодня всё, домашнее задание на двадцатой странице.',
        'That’s all for today, your homework is on page twenty.',
      ],
    ],
    [
      [
        '*wszystkiego* najlepszego',
        'всего наилучшего, с днём рождения',
        'all the best, happy birthday',
      ],
      ['mimo *wszystko*', 'несмотря ни на что, всё же', 'in spite of everything'],
      ['przede *wszystkim*', 'прежде всего', 'above all'],
    ],
    [
      'С существительным – cały: cały tort, cała noc. Wszystko стоит само по себе.',
      'Wszystko stands alone. With a noun “all” is cały: cały tort, cała noc.',
    ]
  ),
  twój: page(
    [
      'Należy do ciebie: twój rower, twoja siostra.',
      'Принадлежит тебе. Незнакомым говорят иначе: pana telefon, pani torba.',
      'It belongs to you. With strangers say pana or pani instead: pani torba, your bag.',
    ],
    [
      ['to *twoja* torba?', 'это твоя сумка?', 'is this your bag?'],
      ['lubię *twój* śmiech', 'мне нравится твой смех', 'I like your laugh'],
      ['*twoi* rodzice', 'твои родители', 'your parents'],
      ['na *twoim* miejscu', 'на твоём месте', 'if I were you'],
      ['bez *twojej* pomocy', 'без твоей помощи', 'without your help'],
    ],
    [
      [
        'Znalazłam *twoje* okulary, leżały na pralce.',
        'Я нашла твои очки, они лежали на стиральной машине.',
        'I found your glasses, they were on the washing machine.',
      ],
      [
        'Podlewam *twoje* kwiaty i czytam im gazetę. Rosną, ale się martwią.',
        'Я поливаю твои цветы и читаю им газету. Они растут, но волнуются.',
        'I water your plants and read them the newspaper. They’re growing, but they’re worried.',
      ],
      [
        'Czy to *twój* samochód stoi przed bramą?',
        'Это твоя машина стоит перед воротами?',
        'Is that your car in front of the gate?',
      ],
    ],
    [
      ['*twoim* zdaniem', 'по-твоему', 'in your opinion'],
      ['z *twojego* powodu', 'из-за тебя', 'because of you'],
    ]
  ),
  sam: page(
    [
      'Bez pomocy albo bez towarzystwa.',
      'Без помощи или без компании.',
      'Without help or without company.',
    ],
    [
      ['zrobiłam to *sama*', 'я сама это сделала', 'I did it myself'],
      ['mieszka *sam*', 'он живёт один', 'he lives alone'],
      ['byliśmy w domu *sami*', 'мы были дома одни', 'we were home alone'],
      ['drzwi otworzyły się *same*', 'дверь открылась сама', 'the door opened by itself'],
      ['na *samym* końcu', 'в самом конце', 'at the very end'],
    ],
    [
      [
        'Nie lubię jeść *sama*, wpadnij do mnie na obiad.',
        'Не люблю есть одна, заходи ко мне на обед.',
        'I don’t like eating alone, come over for lunch.',
      ],
      [
        'Rower *sam* nie pojedzie, ale od miesiąca daję mu szansę.',
        'Велосипед сам не поедет, но я уже месяц даю ему шанс.',
        'A bike won’t ride itself, but I’ve been giving it a chance for a month now.',
      ],
      [
        'Mieszkamy na *samej* górze, pod dachem.',
        'Мы живём на самом верху, под крышей.',
        'We live right at the top, under the roof.',
      ],
    ],
    [
      ['*sam* nie wiem', 'даже не знаю', 'I’m not sure myself'],
      ['w *samą* porę', 'как раз вовремя', 'just in time'],
      ['*sam* na sam', 'наедине, с глазу на глаз', 'one to one, in private'],
    ],
    [
      '«Один дома» – sam w domu, а не jeden w domu. Jeden – это число.',
      'Alone is sam, not jeden: jest sam w domu, he’s home alone. Jeden is the number.',
    ]
  ),
  jeden: page(
    [
      'Liczba, od której zaczynasz liczyć.',
      'Число, с которого начинают счёт. Иногда значит «некий»: jeden pan mówił.',
      'The number you start counting with. Sometimes it means “a certain”: jeden pan mówił, some man told me.',
    ],
    [
      ['*jeden* bilet', 'один билет', 'one ticket'],
      ['*jedna* kawa', 'один кофе', 'one coffee'],
      ['w *jednym* pokoju', 'в одной комнате', 'in one room'],
      ['*jedno* z dzieci', 'один из детей', 'one of the children'],
      ['ani *jednego* słowa', 'ни одного слова', 'not a single word'],
    ],
    [
      [
        'Poproszę *jeden* bilet normalny i dwa ulgowe.',
        'Один полный билет и два льготных, пожалуйста.',
        'One full-fare ticket and two reduced, please.',
      ],
      [
        '„Obejrzę tylko *jeden* odcinek”, powiedziałam w piątek. Jest niedziela.',
        '«Посмотрю только одну серию», – сказала я в пятницу. Сейчас воскресенье.',
        '“I’ll watch just one episode,” I said on Friday. It’s Sunday.',
      ],
      [
        '*Jedni* wolą góry, drudzy morze, a pan Rudek balkon.',
        'Одни любят горы, другие – море, а Рудек – балкон.',
        'Some prefer the mountains, others the sea, and Rudek prefers the balcony.',
      ],
    ],
    [
      ['*jeden* po drugim', 'один за другим', 'one after another'],
      ['z *jednej* strony', 'с одной стороны', 'on the one hand'],
      ['*jednym* słowem', 'одним словом', 'in a word'],
    ]
  ),
  by: page(
    [
      'Pokazuje, że coś sobie tylko wyobrażamy albo o coś grzecznie prosimy.',
      'Делает действие воображаемым или вежливым: poszedłbym – я бы пошёл.',
      'Makes a thing imagined or polite: poszedłbym, I would go.',
    ],
    [
      ['kto *by* się spodziewał?', 'кто бы мог ожидать?', 'who would have expected that?'],
      ['ja *bym* poszedł', 'я бы пошёл', 'I’d go'],
      ['chętnie *byśmy* przyszli', 'мы бы с удовольствием пришли', 'we’d love to come'],
      ['lepiej *by* było poczekać', 'лучше было бы подождать', 'it would be better to wait'],
      ['co *by* tu zrobić?', 'что бы такое сделать?', 'what could I do now?'],
    ],
    [
      [
        'Dobrze *by* było zarezerwować stolik, w piątek jest tłok.',
        'Хорошо бы забронировать столик, в пятницу полно народу.',
        'It would be good to book a table, it’s crowded on Fridays.',
      ],
      [
        'Gdzie *by* tu usiąść, żeby wykładowca mnie nie zapytał?',
        'Где бы сесть, чтобы преподаватель меня не спросил?',
        'Where could I sit so that the lecturer doesn’t ask me anything?',
      ],
      [
        'Teodor nigdy *by* nie wyszedł bez listy. Nawet po listę.',
        'Теодор никогда бы не вышел без списка. Даже за списком.',
        'Teodor would never go out without a list. Not even to get a list.',
      ],
    ],
    [
      ['jak *by* to powiedzieć', 'как бы это сказать', 'how shall I put it'],
      ['można *by* zadzwonić', 'можно было бы позвонить', 'we could call'],
    ],
    [
      'После глагола by пишется слитно: zrobiłbym. Перед глаголом – отдельно: ja bym to zrobił.',
      'It usually sticks to the end of the past form: zrobiłbym. It can also stand before the verb: ja bym to zrobił.',
    ]
  ),
  pan: page(
    [
      'Grzecznie o mężczyźnie i do mężczyzny.',
      'Вежливо о мужчине и к мужчине. Глагол – как у «он»: czy pan wie? – вы знаете?',
      'Polite for a man, both about him and to him.',
    ],
    [
      ['co *pan* robi?', 'что вы делаете?', 'what are you doing?'],
      ['pomogę *panu*', 'я вам помогу', 'I’ll help you'],
      ['proszę *pana*!', 'простите! (обращаясь к мужчине)', 'excuse me, sir!'],
      ['rozmawiałam z tym *panem*', 'я говорила с этим мужчиной', 'I talked to that gentleman'],
      ['dwaj *panowie*', 'двое мужчин', 'two gentlemen'],
    ],
    [
      [
        'Zapomniał *pan* reszty, proszę chwilę zaczekać!',
        'Вы забыли сдачу, подождите минутку!',
        'You’ve forgotten your change, just a moment, please!',
      ],
      [
        '*Pan* z recepcji obiecał pokój z widokiem. Widzimy recepcję.',
        'Мужчина на ресепшене обещал номер с видом. Вид у нас на ресепшен.',
        'The man at reception promised us a room with a view. We can see reception.',
      ],
      [
        'Nie poznałem *pana* w czapce, panie profesorze.',
        'Я не узнал вас в шапке, профессор.',
        'I didn’t recognise you in a hat, professor.',
      ],
    ],
    [
      ['*pan* młody', 'жених', 'the bridegroom'],
      ['panie i *panowie*', 'дамы и господа', 'ladies and gentlemen'],
    ],
    [
      'К незнакомому мужчине – pan и глагол как у «он»: czy pan ma czas?',
      'The verb goes in the “he” form, not in the “you” form: czy pan ma czas?, not czy pan masz.',
    ]
  ),
  tu: page(
    [
      'W miejscu, gdzie teraz jestem.',
      'В этом месте, рядом со мной. И «здесь», и «сюда».',
      'In the place where I am now. It’s both “here” and “to here”.',
    ],
    [
      ['jestem *tu*', 'я здесь', 'I’m here'],
      ['chodź *tu*', 'иди сюда', 'come here'],
      ['*tu* i teraz', 'здесь и сейчас', 'here and now'],
      ['*tu* Karolina, dzień dobry', 'это Каролина, здравствуйте', 'this is Karolina, hello'],
      ['kto *tu* mieszka?', 'кто здесь живёт?', 'who lives here?'],
    ],
    [
      [
        'Proszę zaczekać *tu*, lekarz zaraz panią przyjmie.',
        'Подождите здесь, врач сейчас вас примет.',
        'Please wait here, the doctor will see you in a moment.',
      ],
      [
        '*Tu* nie wolno parkować, mandat kosztuje sto złotych.',
        'Здесь нельзя парковаться, штраф – сто злотых.',
        'You can’t park here, the fine is a hundred zlotys.',
      ],
      [
        'Byliśmy *tu* rok temu i kelner wciąż niesie nam sól.',
        'Мы были здесь год назад, и официант всё ещё несёт нам соль.',
        'We were here a year ago, and the waiter is still on his way with the salt.',
      ],
    ],
    [
      ['*tu* i tam', 'здесь и там', 'here and there'],
      ['co się *tu* dzieje?', 'что тут происходит?', 'what’s going on here?'],
    ]
  ),
  bo: page(
    [
      'Zaczyna odpowiedź na pytanie „dlaczego?”.',
      'Дальше идёт причина. В разговоре встречается гораздо чаще, чем ponieważ.',
      'The reason comes after it. In speech it’s much more common than ponieważ.',
    ],
    [
      [
        'idę spać, *bo* jestem zmęczony',
        'иду спать, потому что устал',
        'I’m going to bed because I’m tired',
      ],
      ['*bo* tak', 'потому что потому', 'just because'],
      ['pospiesz się, *bo* się spóźnimy', 'поторопись, а то опоздаем', 'hurry up or we’ll be late'],
      [
        'płacze, *bo* zgubił misia',
        'он плачет, потому что потерял мишку',
        'he’s crying because he’s lost his teddy bear',
      ],
    ],
    [
      [
        'Nie odbieram, *bo* jestem na zebraniu, napisz wiadomość.',
        'Не беру трубку, потому что я на собрании, напиши сообщение.',
        'I’m not picking up because I’m in a meeting, send me a message.',
      ],
      [
        'Kupiliśmy wannę, *bo* była przeceniona. W łazience mieści się tylko prysznic.',
        'Мы купили ванну, потому что была скидка. В ванную помещается только душ.',
        'We bought a bathtub because it was on sale. Our bathroom only has room for a shower.',
      ],
      [
        'Mów wolniej, *bo* nie nadążam z notowaniem.',
        'Говори помедленнее, а то я не успеваю записывать.',
        'Slow down, I can’t keep up with my notes.',
      ],
    ],
    [
      ['*bo* inaczej', 'а иначе', 'or else'],
      ['*bo* ja wiem?', 'да как сказать, не знаю', 'well, I’m not so sure'],
    ],
    [
      'Bo обычно не начинает предложение. В начале ставят ponieważ: Ponieważ pada, zostajemy.',
      'Bo doesn’t usually open a sentence, except in short replies. At the start use ponieważ: Ponieważ pada, zostajemy.',
    ]
  ),
  teraz: page(
    [
      'W tej chwili. Albo dzisiaj, a nie dawniej.',
      'В эту минуту. А ещё – в наше время, не как раньше.',
      'At this moment. Also “these days”, not as it used to be.',
    ],
    [
      ['*teraz* nie mogę', 'сейчас не могу', 'I can’t right now'],
      ['i co *teraz*?', 'и что теперь?', 'what now?'],
      ['od *teraz*', 'с этого момента', 'from now on'],
      ['*teraz* twoja kolej', 'теперь твоя очередь', 'now it’s your turn'],
    ],
    [
      [
        'Gdzie *teraz* jesteś? Czekam przed wejściem.',
        'Где ты сейчас? Я жду у входа.',
        'Where are you now? I’m waiting at the entrance.',
      ],
      [
        'Kiedyś spałem do dziesiątej, *teraz* mam dzieci i widziałem każdy wschód słońca.',
        'Раньше я спал до десяти, теперь у меня дети, и я видел все рассветы.',
        'I used to sleep until ten. Now I have children, and I’ve seen every sunrise.',
      ],
      [
        'Proszę *teraz* wziąć głęboki oddech i przez chwilę nie mówić.',
        'Теперь глубоко вдохните и минутку не разговаривайте.',
        'Now please take a deep breath and don’t talk for a moment.',
      ],
    ],
    [
      ['właśnie *teraz*', 'именно сейчас', 'right now'],
      ['*teraz* albo nigdy', 'сейчас или никогда', 'now or never'],
    ],
    [
      '«Сейчас приду» – zaraz przyjdę: о том, что вот-вот случится, говорят zaraz, а не teraz.',
      '“I’ll be there in a second” is zaraz przyjdę: for what is about to happen use zaraz, not teraz.',
    ]
  ),
  raz: page(
    [
      'Liczysz, jak często coś się dzieje: raz, dwa razy, sto razy.',
      'Показывает, сколько раз что-то было: raz, dwa razy, pięć razy.',
      'Counts how often something happens: raz, once; dwa razy, twice.',
    ],
    [
      ['jeszcze *raz*', 'ещё раз', 'once more'],
      ['dwa *razy* dziennie', 'два раза в день', 'twice a day'],
      ['tym *razem*', 'на этот раз', 'this time'],
      ['w *razie* potrzeby', 'в случае необходимости', 'if need be'],
      ['ani *razu*', 'ни разу', 'not once'],
    ],
    [
      [
        'Proszę brać te tabletki trzy *razy* dziennie po jedzeniu.',
        'Принимайте эти таблетки три раза в день после еды.',
        'Please take these tablets three times a day after meals.',
      ],
      [
        '*Raz* w tygodniu dzwonię do dziadka. On mówi, a ja jem obiad.',
        'Раз в неделю я звоню дедушке. Он говорит, а я обедаю.',
        'Once a week I call my grandad. He talks and I eat my lunch.',
      ],
      [
        'Szarlotka trzy *razy* chowała ciasto. Dzejson cztery razy je znalazł.',
        'Шарлотка три раза прятала пирог. Джейсон четыре раза его нашёл.',
        'Szarlotka hid the cake three times. Dzejson found it four times.',
      ],
    ],
    [
      ['*raz* na jakiś czas', 'время от времени', 'once in a while'],
      ['w każdym *razie*', 'в любом случае', 'in any case'],
    ]
  ),
  nasz: page(
    [
      'Należy do mnie i do kogoś jeszcze.',
      'Принадлежит нам: мне и кому-то ещё.',
      'It belongs to us, to me and somebody else.',
    ],
    [
      ['*nasz* dom', 'наш дом', 'our house'],
      ['*nasza* ulica', 'наша улица', 'our street'],
      ['*nasi* goście', 'наши гости', 'our guests'],
      ['w *naszym* mieście', 'в нашем городе', 'in our city'],
      ['bez *naszej* zgody', 'без нашего согласия', 'without our consent'],
    ],
    [
      [
        '*Nasze* mieszkanie jest na parterze, proszę wejść od podwórka.',
        'Наша квартира на первом этаже, заходите со двора.',
        'Our flat is on the ground floor, please come in from the courtyard.',
      ],
      [
        'W *naszej* kuchni jest miejsce dla jednej osoby i jej łokci.',
        'На нашей кухне есть место для одного человека и его локтей.',
        'There’s room in our kitchen for one person and their elbows.',
      ],
      [
        '*Nasi* znajomi mają dom nad jeziorem, dlatego tak często pytamy, co słychać.',
        'У наших знакомых дом на озере, поэтому мы так часто спрашиваем, как у них дела.',
        'Our friends have a house by a lake, which is why we so often ask how they’re doing.',
      ],
    ],
    [
      ['*naszym* zdaniem', 'по нашему мнению', 'in our opinion'],
      ['w *naszych* czasach', 'в наше время', 'nowadays'],
    ]
  ),
  więc: page(
    [
      'Najpierw powód, potem „więc”, a na końcu skutek.',
      'Вводит следствие: pada, więc biorę parasol – идёт дождь, так что беру зонт.',
      'Brings in the result: pada, więc biorę parasol, it’s raining, so I’m taking an umbrella.',
    ],
    [
      [
        'jest późno, *więc* wracam',
        'уже поздно, так что я возвращаюсь',
        'it’s late, so I’m heading back',
      ],
      ['*więc* co robimy?', 'так что будем делать?', 'so what do we do?'],
      ['a *więc* to ty!', 'так это ты!', 'so it’s you!'],
      ['myślę, *więc* jestem', 'мыслю, следовательно, существую', 'I think, therefore I am'],
    ],
    [
      [
        'Jutro jest święto, *więc* sklepy będą zamknięte.',
        'Завтра праздник, так что магазины будут закрыты.',
        'Tomorrow is a public holiday, so the shops will be closed.',
      ],
      [
        'Internet nie działał, *więc* rodzina zjadła razem obiad. Mili ludzie.',
        'Интернет не работал, так что семья пообедала вместе. Приятные люди.',
        'The internet was down, so the family had lunch together. Nice people.',
      ],
      [
        'Bociana straciła głos, *więc* pan Rudek przyniósł jej kwiaty. Z wdzięczności.',
        'Бочана потеряла голос, так что Рудек принёс ей цветы. Из благодарности.',
        'Bociana has lost her voice, so Rudek brought her flowers. Out of gratitude.',
      ],
    ],
    [
      ['tak *więc*', 'итак, таким образом', 'and so'],
      ['no *więc*', 'ну так вот', 'well then'],
    ]
  ),
  inny: page(
    ['Nie ten, nie taki sam.', 'Не этот или не такой же.', 'Not this one, or not the same.'],
    [
      ['w *inny* dzień', 'в другой день', 'on another day'],
      ['to *inna* sprawa', 'это другое дело', 'that’s a different matter'],
      ['*inni* ludzie', 'другие люди', 'other people'],
      ['w *innym* miejscu', 'в другом месте', 'somewhere else'],
      ['między *innymi*', 'в том числе, среди прочего', 'among other things'],
    ],
    [
      [
        'Czy jest ta bluzka w *innym* kolorze?',
        'Есть ли эта блузка в другом цвете?',
        'Do you have this blouse in another colour?',
      ],
      [
        'Teodor na każdy dzień ma *inny* długopis. Zielony jest na piątek.',
        'У Теодора на каждый день своя ручка. Зелёная – на пятницу.',
        'Teodor has a different pen for each day. The green one is for Friday.',
      ],
      [
        '*Inni* odpoczywają w górach, a my szukamy tam zasięgu.',
        'Другие в горах отдыхают, а мы ищем там связь.',
        'Other people relax in the mountains. We go there and look for a signal.',
      ],
    ],
    [
      ['ktoś *inny*', 'кто-то другой', 'someone else'],
      ['nic *innego*', 'ничего другого', 'nothing else'],
      ['*innymi* słowy', 'другими словами', 'in other words'],
    ],
    [
      'Drugi – это «второй» или «другой из двух»: drugi przystanek, drugi but. А «другой, не такой» – inny: inny przystanek.',
      'Drugi is “second”, or the other one of two: drugi przystanek, drugi but. A different one is inny: inny przystanek.',
    ]
  ),
  iść: page(
    [
      'Poruszać się na nogach, teraz i w jedną stronę.',
      'Двигаться пешком, сейчас и в одну сторону. Регулярно или туда-обратно – chodzić.',
      'To go on foot, one way, now. For a habit it’s chodzić.',
    ],
    [
      ['*idę* do domu', 'я иду домой', 'I’m going home'],
      ['dokąd *idziesz*?', 'куда ты идёшь?', 'where are you going?'],
      ['*poszła* na pocztę', 'она пошла на почту', 'she’s gone to the post office'],
      ['*idź* prosto', 'иди прямо', 'go straight ahead'],
      ['*pójdę* z tobą', 'я пойду с тобой', 'I’ll go with you'],
      ['jak ci *poszło*?', 'как всё прошло?', 'how did it go?'],
    ],
    [
      [
        'Proszę *iść* prosto, a za mostem skręcić w prawo.',
        'Идите прямо, а за мостом поверните направо.',
        'Go straight on and turn right after the bridge.',
      ],
      [
        '*Szliśmy* za tłumem do wyjścia i tak trafiliśmy na cudze wesele.',
        'Мы шли за толпой к выходу и так попали на чужую свадьбу.',
        'We followed the crowd to the exit and ended up at somebody else’s wedding.',
      ],
      [
        'Jutro nie *pójdę* do pracy, biorę dzień wolny.',
        'Завтра я не пойду на работу, беру выходной.',
        'I’m not going to work tomorrow, I’m taking a day off.',
      ],
    ],
    [
      ['*iść* na zakupy', 'идти за покупками', 'to go shopping'],
      ['*iść* spać', 'идти спать', 'to go to bed'],
      ['*iść* komuś na rękę', 'идти кому-то навстречу', 'to make things easier for somebody'],
    ],
    [
      'Дождь по-польски не «идёт», а pada: pada deszcz.',
      'Iść is on foot. By car, bus or train it’s jechać: jadę do Gdańska.',
    ]
  ),
  nic: page(
    [
      'Ani jedna rzecz.',
      'Ни одной вещи. Как и в русском, нужно второе отрицание: nic nie wiem.',
      'Not a single thing. The verb needs nie as well: nic nie wiem, I know nothing.',
    ],
    [
      ['*nic* nowego', 'ничего нового', 'nothing new'],
      ['*niczego* nie żałuję', 'я ни о чём не жалею', 'I regret nothing'],
      ['*niczym* się nie martw', 'ни о чём не волнуйся', 'don’t worry about a thing'],
      ['on *niczemu* nie jest winien', 'он ни в чём не виноват', 'none of it is his fault'],
      ['to *nic*', 'ничего страшного', 'never mind'],
    ],
    [
      ['Dziękuję, *nic* mi nie jest.', 'Спасибо, со мной всё в порядке.', 'Thank you, I’m fine.'],
      [
        'Profesor nie zgubił dziś *niczego*. Siedzi i się niepokoi.',
        'Профессор сегодня ничего не потерял. Сидит и беспокоится.',
        'The professor hasn’t lost anything today. He’s sitting there worrying.',
      ],
      [
        'Na razie *nic* nie podpisuj, najpierw przeczytaj umowę.',
        'Пока ничего не подписывай, сначала прочитай договор.',
        'Don’t sign anything yet, read the contract first.',
      ],
    ],
    [
      ['*nic* dziwnego', 'неудивительно', 'no wonder'],
      ['za *nic*', 'ни за что', 'not for the world'],
      ['*nic* a nic', 'совсем ничего', 'nothing at all'],
    ],
    [
      '«Как дела? – Ничего» – по-польски nieźle, а не nic.',
      'Two negatives are correct in Polish: nic nie mam, literally “I don’t have nothing”.',
    ]
  ),
  myśleć: page(
    [
      'Używać głowy albo mieć zdanie.',
      'Пользоваться головой или иметь мнение: myślę, że tak – думаю, да.',
      'To use your head, or to have an opinion: myślę, że tak, I think so.',
    ],
    [
      ['*myślisz* o mnie?', 'ты думаешь обо мне?', 'are you thinking of me?'],
      ['*myślała* nad odpowiedzią', 'она думала над ответом', 'she was thinking about her answer'],
      ['*pomyśl* o tym', 'подумай об этом', 'think about it'],
      ['*pomyślę* i zadzwonię', 'я подумаю и позвоню', 'I’ll think about it and call'],
      ['nawet o tym nie *myśl*', 'даже не думай об этом', 'don’t even think about it'],
    ],
    [
      [
        '*Myślę*, że lepiej wrócić teraz, zanim zrobi się ciemno.',
        'Думаю, лучше вернуться сейчас, пока не стемнело.',
        'I think we’d better go back now, before it gets dark.',
      ],
      [
        '*Pomyślałem* o wszystkim: namiot, śpiwór, latarka. Karolina pyta o zapałki.',
        'Я подумал обо всём: палатка, спальник, фонарик. Каролина спрашивает про спички.',
        'I thought of everything: a tent, a sleeping bag, a torch. Karolina is asking about matches.',
      ],
      [
        'Dzieci *myślą*, że gotuję codziennie. Pan z restauracji milczy.',
        'Дети думают, что я готовлю каждый день. Человек из ресторана молчит.',
        'My children think I cook every day. The man from the restaurant says nothing.',
      ],
    ],
    [
      ['*myśleć* o przyszłości', 'думать о будущем', 'to think about the future'],
      ['*myśleć* pozytywnie', 'мыслить позитивно', 'to think positively'],
    ],
    [
      '«Думаю, да» – myślę, że tak: слово że здесь обязательно.',
      'I think so is myślę, że tak. The word że can’t be left out.',
    ]
  ),
  dzień: page(
    [
      'Od rana do wieczora, kiedy jest jasno. Albo pełna doba.',
      'От утра до вечера, пока светло. Или целые сутки.',
      'From morning to evening, while it’s light. Or the full twenty-four hours.',
    ],
    [
      ['co drugi *dzień*', 'через день', 'every other day'],
      ['trzy *dni*', 'три дня', 'three days'],
      ['w ciągu *dnia*', 'днём, в течение дня', 'during the day'],
      ['*dniem* i nocą', 'днём и ночью', 'day and night'],
      ['za kilka *dni*', 'через несколько дней', 'in a few days'],
      ['pewnego *dnia*', 'однажды', 'one day'],
    ],
    [
      [
        'W *dni* robocze pracujemy od ósmej do szesnastej.',
        'По будням мы работаем с восьми до четырёх.',
        'On weekdays we’re open from eight to four.',
      ],
      [
        'Pierwszego *dnia* urlopu odpoczywam, a drugiego pytam, kiedy wracamy.',
        'В первый день отпуска я отдыхаю, а во второй спрашиваю, когда мы возвращаемся.',
        'On the first day of a holiday I rest, and on the second I ask when we’re going home.',
      ],
      [
        'Jaki jest dziś *dzień*, środa czy czwartek?',
        'Какой сегодня день, среда или четверг?',
        'What day is it today, Wednesday or Thursday?',
      ],
    ],
    [
      ['*dzień* dobry', 'добрый день, здравствуйте', 'good morning, good afternoon'],
      ['*dzień* wolny', 'выходной', 'a day off'],
    ],
    [
      'Dzień dobry говорят с самого утра: отдельного «доброе утро» нет. Вечером – dobry wieczór.',
      'Dzień dobry works from early morning on: there’s no separate “good morning”. In the evening it’s dobry wieczór.',
    ]
  ),
  kto: page(
    [
      'Pytasz o człowieka.',
      'Спрашивают о человеке. О вещи – co.',
      'For asking about people. For things it’s co.',
    ],
    [
      ['*kto* to?', 'кто это?', 'who’s that?'],
      ['*kogo* szukasz?', 'кого ты ищешь?', 'who are you looking for?'],
      ['z *kim* rozmawiasz?', 'с кем ты говоришь?', 'who are you talking to?'],
      ['*komu* dać klucze?', 'кому отдать ключи?', 'who should I give the keys to?'],
      ['dla *kogo* to?', 'для кого это?', 'who is it for?'],
    ],
    [
      [
        '*Kto* z państwa czeka do okulisty?',
        'Кто из вас к окулисту?',
        'Which of you is waiting for the eye doctor?',
      ],
      [
        'Nie pamiętam, *komu* pożyczyłem drabinę, ale na pewno jest teraz wyżej ode mnie.',
        'Не помню, кому я одолжил стремянку, но он сейчас точно выше меня.',
        'I can’t remember who I lent the ladder to, but they’re certainly higher up than me now.',
      ],
      [
        '*Kogo* zaprosić na urodziny, skoro stół ma cztery miejsca?',
        'Кого позвать на день рождения, если за столом четыре места?',
        'Who should I invite to my birthday if the table only seats four?',
      ],
    ],
    [
      ['*kto* pierwszy, ten lepszy', 'кто успел, тот и съел', 'first come, first served'],
      ['byle *kto*', 'кто попало', 'just anyone'],
    ]
  ),
  kiedy: page(
    [
      'Pytasz o czas. Łączy też dwa zdania: śpiewam, kiedy gotuję.',
      'Вопрос о времени. И соединяет две фразы: śpiewam, kiedy gotuję – пою, когда готовлю.',
      'Asks about time. It also joins two sentences: śpiewam, kiedy gotuję, I sing when I cook.',
    ],
    [
      ['*kiedy* wracasz?', 'когда ты вернёшься?', 'when are you coming back?'],
      ['od *kiedy* tu mieszkasz?', 'с каких пор ты здесь живёшь?', 'how long have you lived here?'],
      ['*kiedy* byłem mały', 'когда я был маленьким', 'when I was little'],
      ['nie wiem *kiedy*', 'не знаю когда', 'I don’t know when'],
      ['*kiedy* tylko chcesz', 'когда захочешь, в любое время', 'whenever you like'],
    ],
    [
      [
        '*Kiedy* mogę odebrać wyniki badań?',
        'Когда можно забрать результаты анализов?',
        'When can I pick up my test results?',
      ],
      [
        'Wszyscy są mili, *kiedy* Szarlotka kroi ciasto.',
        'Все такие милые, когда Шарлотка режет пирог.',
        'Everybody is nice when Szarlotka is cutting a cake.',
      ],
      [
        '*Kiedy* wróciliśmy ze sklepu, okazało się, że chleb został w koszyku.',
        'Когда мы вернулись из магазина, оказалось, что хлеб остался в корзинке.',
        'When we got back from the shop, it turned out the bread was still in the basket.',
      ],
    ],
    [
      ['do *kiedy*?', 'до какого времени?', 'until when?'],
      ['mało *kiedy*', 'редко когда', 'hardly ever'],
    ]
  ),
  dać: page(
    [
      'Coś było u ciebie, a teraz ma to ktoś inny.',
      'Было у тебя, а теперь у другого.',
      'You had it, and now somebody else has it.',
    ],
    [
      ['*daj* mi wody', 'дай мне воды', 'give me some water'],
      ['*dał* jej pierścionek', 'он подарил ей кольцо', 'he gave her a ring'],
      ['*dam* ci numer', 'я дам тебе номер', 'I’ll give you the number'],
      ['*dają* nam tydzień', 'они дают нам неделю', 'they’re giving us a week'],
      ['to się *da* naprawić', 'это можно починить', 'it can be fixed'],
    ],
    [
      [
        'Czy może mi pani *dać* większą torbę?',
        'Вы не дадите мне пакет побольше?',
        'Could you give me a bigger bag?',
      ],
      [
        'Dzejson *daje* rabat każdemu, kto nie mówi „tylko końcówki”.',
        'Джейсон делает скидку каждому, кто не говорит «только кончики».',
        'Dzejson gives a discount to anyone who doesn’t say “just a trim”.',
      ],
      [
        '*Dałem* szefowi plan oszczędności. Zaczął od mojego krzesła.',
        'Я дал начальнику план экономии. Он начал с моего стула.',
        'I gave my boss a savings plan. He started with my chair.',
      ],
    ],
    [
      ['*dać* komuś szansę', 'дать кому-то шанс', 'to give somebody a chance'],
      ['*dać* sobie spokój', 'махнуть рукой, бросить эту затею', 'to let something go'],
      ['*dać* się namówić', 'поддаться на уговоры', 'to let oneself be talked into it'],
    ],
    [
      'Nie da się – «нельзя, не получится»: nie da się otworzyć – не открывается.',
      'Da się and nie da się mean “it can” and “it can’t be done”: nie da się otworzyć, it won’t open.',
    ]
  ),
  tam: page(
    [
      'W miejscu, które jest dalej ode mnie.',
      'В том месте, не рядом. И «там», и «туда».',
      'In that place, away from me. Both “there” and “to there”.',
    ],
    [
      ['kto *tam*?', 'кто там?', 'who’s there?'],
      ['idź *tam*', 'иди туда', 'go there'],
      ['*tam* i z powrotem', 'туда и обратно', 'there and back'],
      ['widzisz *tam* kogoś?', 'ты там кого-нибудь видишь?', 'can you see anybody there?'],
      ['jestem *tam* codziennie', 'я там каждый день', 'I’m there every day'],
    ],
    [
      [
        'Proszę stanąć *tam*, przy drugim okienku.',
        'Встаньте, пожалуйста, туда, ко второму окошку.',
        'Please stand over there, at the second window.',
      ],
      [
        'Byliśmy w tym muzeum cztery godziny. Połowę czasu szukaliśmy *tam* wyjścia.',
        'Мы провели в этом музее четыре часа. Половину времени искали там выход.',
        'We spent four hours in that museum. Half the time we were looking for the way out.',
      ],
      [
        'Nie idź *tam* bez latarki, żarówka się przepaliła.',
        'Не ходи туда без фонарика, лампочка перегорела.',
        'Don’t go in there without a torch, the bulb has gone.',
      ],
    ],
    [
      ['gdzie *tam*!', 'куда там!', 'no way, far from it'],
      ['co *tam*?', 'как дела?', 'how are things?'],
      ['*tam* w górze', 'там наверху', 'up there'],
    ]
  ),
  też: page(
    [
      'Dodajesz jeszcze jedną osobę albo rzecz: ty idziesz i ja idę.',
      'Добавляет ещё одного человека или предмет к уже названному.',
      'Adds one more person or thing to those already mentioned.',
    ],
    [
      ['ona *też* śpiewa', 'она тоже поёт', 'she sings too'],
      ['ja *też* nie', 'я тоже нет', 'me neither'],
      ['kup *też* chleb', 'купи ещё и хлеб', 'buy some bread too'],
      ['*też* dobrze', 'тоже неплохо', 'that’s fine too'],
      ['czy ty *też* to słyszysz?', 'ты тоже это слышишь?', 'can you hear it too?'],
    ],
    [
      [
        'Moja żona *też* pracuje w tej szkole.',
        'Моя жена тоже работает в этой школе.',
        'My wife works at this school too.',
      ],
      [
        'Teodor ma plan na urlop. Na deszcz w czasie urlopu *też*.',
        'У Теодора есть план на отпуск. На дождь во время отпуска тоже.',
        'Teodor has a plan for his holiday. And one for rain during the holiday.',
      ],
      [
        'W niedzielę *też* jesteśmy otwarci, ale tylko do trzeciej.',
        'По воскресеньям мы тоже открыты, но только до трёх.',
        'We’re open on Sundays too, but only until three.',
      ],
    ],
    [
      ['*też* coś!', 'ещё чего!', 'what nonsense!'],
      ['albo *też*', 'или же', 'or else'],
    ]
  ),
  gdzie: page(
    [
      'Pytasz o miejsce.',
      'Вопрос о месте. В разговоре это и «где», и «куда»: gdzie idziesz?',
      'Asks about a place. In everyday speech also “where to”: gdzie idziesz?',
    ],
    [
      ['*gdzie* mieszkasz?', 'где ты живёшь?', 'where do you live?'],
      ['*gdzie* idziesz?', 'куда ты идёшь?', 'where are you going?'],
      ['nie wiem, *gdzie* to jest', 'я не знаю, где это', 'I don’t know where it is'],
      ['sklep, *gdzie* kupuję chleb', 'магазин, где я покупаю хлеб', 'the shop where I buy bread'],
    ],
    [
      [
        'Przepraszam, *gdzie* jest najbliższy bankomat?',
        'Извините, где ближайший банкомат?',
        'Excuse me, where’s the nearest cash machine?',
      ],
      [
        'Nikt nie wie, *gdzie* Szarlotka chowa dobrą czekoladę.',
        'Никто не знает, где Шарлотка прячет хороший шоколад.',
        'Nobody knows where Szarlotka hides the good chocolate.',
      ],
      [
        'Zaparkowałem tam, *gdzie* zawsze, tylko wczoraj nie było tam fontanny.',
        'Я припарковался там же, где всегда, только вчера там не было фонтана.',
        'I parked where I always do, only there was no fountain there yesterday.',
      ],
    ],
    [
      ['*gdzie* indziej', 'в другом месте', 'somewhere else'],
      ['byle *gdzie*', 'где попало', 'just anywhere'],
    ]
  ),
  jaki: page(
    [
      'Pytasz o cechy: kolor, smak, charakter.',
      'Спрашивает о свойствах: цвет, вкус, характер.',
      'Asks what something is like: its colour, taste or character.',
    ],
    [
      ['*jaki* jest numer pokoju?', 'какой номер комнаты?', 'what’s the room number?'],
      ['*jaka* dziś pogoda?', 'какая сегодня погода?', 'what’s the weather like today?'],
      ['w *jakim* kolorze?', 'какого цвета?', 'what colour?'],
      ['*jakie* to proste!', 'как это просто!', 'how simple!'],
      [
        'o *jakiej* książce mówisz?',
        'о какой книге ты говоришь?',
        'what book are you talking about?',
      ],
    ],
    [
      ['*Jaki* rozmiar pani nosi?', 'Какой размер вы носите?', 'What size do you wear?'],
      [
        'Zapytałem, *jaka* będzie pogoda. Aplikacja poradziła wyjrzeć przez okno.',
        'Я спросил, какая будет погода. Приложение посоветовало выглянуть в окно.',
        'I asked what the weather would be like. The app told me to look out of the window.',
      ],
      [
        '*Jakie* masz plany na wakacje, góry czy morze?',
        'Какие у тебя планы на отпуск: горы или море?',
        'What are your holiday plans, mountains or sea?',
      ],
    ],
    [
      ['*jaki* ojciec, taki syn', 'каков отец, таков и сын', 'like father, like son'],
      ['w *jakim* celu?', 'с какой целью?', 'for what purpose?'],
    ]
  ),
  widzieć: page(
    [
      'Mieć coś przed oczami i wiedzieć, że to tam jest.',
      'Воспринимать глазами. Смотреть специально – patrzeć.',
      'To take in with your eyes. To look on purpose is patrzeć.',
    ],
    [
      ['nic nie *widzę*', 'я ничего не вижу', 'I can’t see anything'],
      ['*widzisz* ten dom?', 'видишь тот дом?', 'can you see that house?'],
      ['*widziałam* ten film', 'я видела этот фильм', 'I’ve seen that film'],
      ['kto to *widział*!', 'где это видано!', 'whoever heard of such a thing!'],
      ['*widzimy* się w piątek', 'увидимся в пятницу', 'see you on Friday'],
    ],
    [
      [
        '*Widziałem* pana wczoraj w tramwaju numer osiem.',
        'Я видел вас вчера в восьмом трамвае.',
        'I saw you on the number eight tram yesterday.',
      ],
      [
        'Dawno cię nie *widzieliśmy*, wpadnij na kolację.',
        'Мы тебя давно не видели, заходи на ужин.',
        'We haven’t seen you for ages, drop in for dinner.',
      ],
      [
        'Profesor nie *widzi* problemu. Stoi na nim i czyta gazetę.',
        'Профессор не видит проблемы. Он стоит на ней и читает газету.',
        'The professor doesn’t see the problem. He’s standing on it, reading the paper.',
      ],
    ],
    [
      ['*widzieć* na własne oczy', 'видеть своими глазами', 'to see with one’s own eyes'],
      ['nie *widzieć* różnicy', 'не видеть разницы', 'to see no difference'],
    ]
  ),
  no: page(
    [
      'Małe słowo w rozmowie: ktoś się zgadza, pogania albo zaczyna mówić.',
      'Словечко из живой речи: соглашается, торопит или начинает фразу.',
      'A little word of spoken Polish: it agrees, hurries people up or starts a sentence.',
    ],
    [
      ['*no* chodź!', 'ну иди же!', 'come on!'],
      ['*no* tak', 'ну да', 'well, yes'],
      ['*no* i co?', 'ну и что?', 'so what?'],
      ['*no* nie wiem', 'ну не знаю', 'well, I don’t know'],
      ['*no* proszę!', 'надо же!', 'well, well!'],
    ],
    [
      [
        '– Zimno dzisiaj. – *No*, weź rękawiczki.',
        '– Холодно сегодня. – Ага, возьми перчатки.',
        '“It’s cold today.” “Yeah, take your gloves.”',
      ],
      [
        '*No* nie, znowu ktoś zaparkował na trawniku.',
        'Ну вот, опять кто-то припарковался на газоне.',
        'Oh no, somebody’s parked on the lawn again.',
      ],
      [
        '„*No* to zaczynamy”, powiedział Teodor i otworzył prezentację na czterdzieści slajdów.',
        '«Ну что, начинаем», – сказал Теодор и открыл презентацию на сорок слайдов.',
        '“Right, let’s start,” said Teodor, opening a presentation with forty slides.',
      ],
    ],
    [
      ['*no* właśnie', 'вот именно', 'exactly'],
      ['*no* cóż', 'ну что ж', 'oh well'],
      ['*no* to pa', 'ну пока', 'bye then'],
    ],
    [
      'Польское no – это «ну» или «ага», а не «но» и не «нет». «Но» – ale.',
      'Polish no is not “no”. It’s “well”, or a casual “yes”: – Idziesz? – No.',
    ]
  ),
  życie: page(
    [
      'Wszystko, co się dzieje, odkąd się urodzisz: praca, miłość i rachunki.',
      'Всё, что происходит с человеком с самого рождения: работа, любовь и счета.',
      'Everything that happens from birth on: work, love and bills.',
    ],
    [
      ['całe *życie*', 'вся жизнь; всю жизнь', 'all one’s life'],
      ['pierwszy raz w *życiu*', 'первый раз в жизни', 'for the first time in one’s life'],
      ['styl *życia*', 'образ жизни', 'a lifestyle'],
      ['cieszyć się *życiem*', 'радоваться жизни', 'to enjoy life'],
    ],
    [
      [
        'Takie jest *życie*: tort się kończy, talerze zostają.',
        'Такова жизнь: торт заканчивается, тарелки остаются.',
        'That’s life: the cake runs out, the plates stay.',
      ],
      [
        '*Życie* na wsi jest spokojne, dopóki nie zapieje kogut.',
        'Жизнь в деревне спокойная, пока не запоёт петух.',
        'Life in the country is peaceful until the rooster crows.',
      ],
      [
        'Koszty *życia* w dużym mieście są wyższe.',
        'Жизнь в большом городе обходится дороже.',
        'The cost of living is higher in a big city.',
      ],
    ],
    [
      ['*życie* codzienne', 'повседневная жизнь', 'everyday life'],
      ['na całe *życie*', 'на всю жизнь', 'for life'],
      ['ułatwić sobie *życie*', 'облегчить себе жизнь', 'to make one’s life easier'],
    ],
    [
      '«Живу в Варшаве» – mieszkam w Warszawie. Глагол żyć – это «быть живым, жить как-то».',
      'Żyć is to be alive. Where you live is mieszkać: mieszkam w Warszawie.',
    ]
  ),
  cały: page(
    [
      'Od początku do końca, bez żadnej brakującej części.',
      'От начала до конца, ни одной части не потеряно.',
      'From beginning to end, with no part missing.',
    ],
    [
      ['*cały* dzień', 'весь день', 'all day'],
      ['*cała* rodzina', 'вся семья', 'the whole family'],
      ['*całe* miasto', 'весь город', 'the whole city'],
      ['w *całej* Polsce', 'по всей Польше', 'all over Poland'],
      ['z *całego* serca', 'от всего сердца', 'with all my heart'],
    ],
    [
      [
        'Przez *całą* noc padał śnieg i rano nie było widać samochodów.',
        'Всю ночь шёл снег, и утром машин не было видно.',
        'It snowed all night, and in the morning you couldn’t see the cars.',
      ],
      [
        'Jestem *cała* mokra, a prognoza obiecywała słońce.',
        'Я вся мокрая, а прогноз обещал солнце.',
        'I’m wet through, and the forecast promised sunshine.',
      ],
      [
        '*Cały* dom pomaga Bocianie szukać nut. Pan Rudek szuka najwolniej.',
        'Весь дом помогает Бочане искать ноты. Рудек ищет медленнее всех.',
        'The whole building is helping Bociana look for her sheet music. Rudek is looking the most slowly.',
      ],
    ],
    [
      ['*cały* i zdrowy', 'цел и невредим', 'safe and sound'],
      ['na *całym* świecie', 'во всём мире', 'all over the world'],
    ]
  ),
  ktoś: page(
    [
      'Nie wiesz, kto to jest, albo nie chcesz mówić.',
      'Когда не знают, кто именно, или не хотят называть.',
      'When you don’t know who it is, or don’t want to say.',
    ],
    [
      ['*ktoś* dzwoni', 'кто-то звонит', 'someone’s calling'],
      ['czekasz na *kogoś*?', 'ты кого-нибудь ждёшь?', 'are you waiting for someone?'],
      ['pomagać *komuś*', 'помогать кому-то', 'to help somebody'],
      ['rozmawiała z *kimś*', 'она с кем-то разговаривала', 'she was talking to someone'],
    ],
    [
      [
        'Czy *ktoś* z państwa zgubił rękawiczkę?',
        'Кто-нибудь из вас потерял перчатку?',
        'Has anyone here lost a glove?',
      ],
      [
        '*Ktoś* musi powiedzieć dyrektorowi, że trzyma mapę do góry nogami.',
        'Кто-то должен сказать директору, что он держит карту вверх ногами.',
        'Somebody has to tell the director that he’s holding the map upside down.',
      ],
      [
        'Zapytaj *kogoś* z obsługi, gdzie są kasy.',
        'Спроси у кого-нибудь из персонала, где кассы.',
        'Ask one of the staff where the tills are.',
      ],
    ],
    [
      ['*ktoś* nowy', 'кто-то новый', 'someone new'],
      ['*ktoś* z rodziny', 'кто-то из родных', 'a family member'],
    ]
  ),
  jakiś: page(
    [
      'Nie wiesz dokładnie który albo to nieważne.',
      'Неизвестно, какой именно, или это не важно.',
      'You don’t know exactly which one, or it doesn’t matter.',
    ],
    [
      ['*jakiś* człowiek', 'какой-то человек', 'some man'],
      ['*jakaś* pani czeka', 'какая-то женщина ждёт', 'a woman is waiting'],
      ['masz *jakieś* pytania?', 'у тебя есть вопросы?', 'do you have any questions?'],
      ['w *jakimś* sklepie', 'в каком-то магазине', 'in some shop'],
      ['*jakieś* dziesięć minut', 'минут десять', 'some ten minutes'],
    ],
    [
      [
        'Znasz *jakąś* dobrą piekarnię w tej dzielnicy?',
        'Ты знаешь какую-нибудь хорошую булочную в этом районе?',
        'Do you know a good bakery in this part of town?',
      ],
      [
        'W piwnicy stoi *jakieś* pudło. Nikt się nie przyznaje, wszyscy pytają, co jest w środku.',
        'В подвале стоит какая-то коробка. Никто не признаётся, но все спрашивают, что внутри.',
        'There’s some box in the cellar. Nobody says it’s theirs, but everybody asks what’s inside.',
      ],
      [
        'Musi być *jakieś* inne wyjście, to prowadzi do kuchni.',
        'Должен быть какой-то другой выход, этот ведёт на кухню.',
        'There must be another way out, this one leads to the kitchen.',
      ],
    ],
    [
      ['w *jakiś* sposób', 'каким-то образом', 'somehow'],
      ['na *jakiś* czas', 'на какое-то время', 'for a while'],
    ]
  ),
  nowy: page(
    [
      'Dopiero zrobiony, kupiony albo poznany.',
      'Только что сделанный, купленный или такой, какого раньше не было.',
      'Just made, just bought, or not there before.',
    ],
    [
      ['*nowy* rower', 'новый велосипед', 'a new bike'],
      ['*nowa* praca', 'новая работа', 'a new job'],
      ['to *nowszy* model', 'это модель поновее', 'it’s a newer model'],
      ['w *nowym* mieszkaniu', 'в новой квартире', 'in the new flat'],
      ['*nowi* pracownicy', 'новые сотрудники', 'new employees'],
    ],
    [
      [
        'Jestem tu *nowa*, gdzie mogę zjeść obiad?',
        'Я здесь новенькая, где можно пообедать?',
        'I’m new here, where can I get lunch?',
      ],
      [
        'Kupiliśmy *nowy* stół i od tej pory jemy na kanapie, żeby go nie zniszczyć.',
        'Мы купили новый стол и с тех пор едим на диване, чтобы его не испортить.',
        'We bought a new table, and since then we’ve been eating on the sofa so as not to ruin it.',
      ],
      [
        'Dzejson zrobił sobie *nową* fryzurę i czeka, aż ktoś zauważy.',
        'Джейсон сделал себе новую причёску и ждёт, когда кто-нибудь заметит.',
        'Dzejson has given himself a new hairstyle and is waiting for somebody to notice.',
      ],
    ],
    [
      ['*Nowy* Rok', 'Новый год', 'New Year'],
      ['od *nowa*', 'заново', 'all over again'],
      ['co *nowego*?', 'что нового?', 'what’s new?'],
    ]
  ),
  chodzić: page(
    [
      'Iść często albo tam i z powrotem: do szkoły, na basen.',
      'Ходить часто или туда-сюда: в школу, в бассейн. Один раз и в одну сторону – iść.',
      'To go somewhere often, or to walk about. For one trip, one way, it’s iść.',
    ],
    [
      ['*chodzę* na basen', 'я хожу в бассейн', 'I go to the pool'],
      ['syn *chodzi* do szkoły', 'сын ходит в школу', 'my son goes to school'],
      ['*chodźmy* do kina', 'пойдём в кино', 'let’s go to the cinema'],
      ['lubię *chodzić* pieszo', 'я люблю ходить пешком', 'I like walking'],
      ['*chodziła* w kapeluszu', 'она ходила в шляпе', 'she used to wear a hat'],
    ],
    [
      [
        'Codziennie *chodzimy* z psem do parku nad rzeką.',
        'Мы каждый день ходим с собакой в парк у реки.',
        'We take the dog to the park by the river every day.',
      ],
      [
        'Teodor *chodzi* spać o dziesiątej, nawet w sylwestra.',
        'Теодор ложится спать в десять, даже в новогоднюю ночь.',
        'Teodor goes to bed at ten, even on New Year’s Eve.',
      ],
      [
        'Nie *chodź* po mokrej podłodze, dopiero ją umyłam.',
        'Не ходи по мокрому полу, я его только что помыла.',
        'Don’t walk on the wet floor, I’ve only just mopped it.',
      ],
    ],
    [
      ['*chodzić* na palcach', 'ходить на цыпочках', 'to walk on tiptoe'],
      ['*chodzi* o pieniądze', 'дело в деньгах', 'it’s about money'],
      ['*chodzić* z kimś', 'встречаться с кем-то', 'to go out with somebody'],
    ],
    [
      'Chodź! – это не «ходи», а «иди сюда, пойдём»: chodź z nami!',
      'As an order chodź! usually means “come here” or “come along”: chodź z nami!',
    ]
  ),
  może: page(
    [
      'Nie wiesz na pewno: tak albo nie.',
      'Точно не известно: то ли да, то ли нет. И ещё предложение: może kawy? – может, кофе?',
      'You’re not sure: yes or no. Also for offers: może kawy?, how about a coffee?',
    ],
    [
      ['*może* tak, a może nie', 'может, да, а может, нет', 'maybe yes, maybe no'],
      ['*może* jutro?', 'может, завтра?', 'tomorrow, perhaps?'],
      ['*może* herbaty?', 'может, чаю?', 'how about some tea?'],
      ['*może* on śpi', 'может, он спит', 'maybe he’s asleep'],
    ],
    [
      [
        '*Może* pójdziemy pieszo, to tylko dwa przystanki.',
        'Может, пойдём пешком, тут всего две остановки.',
        'Perhaps we could walk, it’s only two stops.',
      ],
      [
        'Ten pan na zdjęciu to *może* wujek, a może tylko tamtędy przechodził.',
        'Этот мужчина на фото, может, дядя, а может, просто проходил мимо.',
        'The man in the photo may be an uncle, or he may just have been walking past.',
      ],
      [
        'Weź bluzę, *może* wieczorem się ochłodzi.',
        'Возьми кофту, может, вечером похолодает.',
        'Take a sweatshirt, it might get chilly in the evening.',
      ],
    ],
    [
      ['a *może* jednak?', 'а может, всё-таки?', 'or maybe after all?'],
      ['*może* i tak', 'может, и так', 'maybe so'],
    ]
  ),
  prosić: page(
    [
      'Mówisz grzecznie, czego potrzebujesz.',
      'Вежливо говоришь, что тебе нужно.',
      'To say politely what you need.',
    ],
    [
      ['*proszę* o pomoc', 'помогите, пожалуйста', 'I’m asking for help'],
      ['*poproszę* kawę', 'кофе, пожалуйста', 'a coffee, please'],
      ['*prosiła* o ciszę', 'она просила о тишине', 'she asked for quiet'],
      ['*poproś* siostrę', 'попроси сестру', 'ask your sister'],
      ['*prosimy* nie karmić ptaków', 'просим не кормить птиц', 'please don’t feed the birds'],
    ],
    [
      [
        '*Poprosiłam* kuriera, żeby zostawił paczkę u portiera.',
        'Я попросила курьера оставить посылку у вахтёра.',
        'I asked the courier to leave the parcel with the porter.',
      ],
      [
        'Nikt nie *prosił* profesora o radę, ale było za późno.',
        'Никто не просил у профессора совета, но было уже поздно.',
        'Nobody had asked the professor for advice, but it was too late.',
      ],
      [
        '*Proszę* usiąść, zaraz do państwa podejdę.',
        'Присаживайтесь, я сейчас к вам подойду.',
        'Please take a seat, I’ll be with you in a moment.',
      ],
    ],
    [
      ['*prosić* o rachunek', 'просить счёт', 'to ask for the bill'],
      ['*proszę* bardzo', 'пожалуйста', 'here you are; you’re welcome'],
      ['*prosić* do tańca', 'приглашать на танец', 'to ask somebody to dance'],
    ],
    [
      'Просят по-польски «о что-то»: poproś o pomoc. А «спросить» – zapytać: zapytaj o drogę.',
      'Prosić o is to ask for something, pytać is to ask a question: poproś o pomoc, but zapytaj o drogę.',
    ]
  ),
  każdy: page(
    [
      'Wszyscy po kolei, bez wyjątku.',
      'Все по очереди, без исключения.',
      'All of them, one by one, with no exceptions.',
    ],
    [
      ['*każdy* pokój', 'каждая комната', 'every room'],
      ['w *każdą* sobotę', 'каждую субботу', 'every Saturday'],
      ['przy *każdej* okazji', 'при каждом удобном случае', 'at every opportunity'],
      ['*każdemu* się zdarza', 'с каждым бывает', 'it happens to everyone'],
      ['na *każdym* kroku', 'на каждом шагу', 'at every turn'],
    ],
    [
      [
        '*Każde* dziecko dostaje jabłko i szklankę mleka.',
        'Каждый ребёнок получает яблоко и стакан молока.',
        'Every child gets an apple and a glass of milk.',
      ],
      [
        'Karolina zna *każdą* piosenkę, ale tylko pierwszą zwrotkę.',
        'Каролина знает каждую песню, но только первый куплет.',
        'Karolina knows every song, but only the first verse.',
      ],
      [
        'W *każdym* domu jest szuflada, której nikt nie otwiera przy gościach.',
        'В каждом доме есть ящик, который не открывают при гостях.',
        'Every home has a drawer nobody opens in front of guests.',
      ],
    ],
    [
      ['*każdy* z osobna', 'каждый по отдельности', 'each one separately'],
      ['o *każdej* porze', 'в любое время', 'at any time'],
    ]
  ),
  miejsce: page(
    [
      'Tu coś jest, ktoś siedzi albo coś się zmieści.',
      'Где что-то находится, кто-то сидит или что-то поместится.',
      'Where something is, where somebody sits or where something will fit.',
    ],
    [
      ['wolne *miejsce*', 'свободное место', 'a free seat'],
      ['nie ma *miejsca*', 'нет места', 'there’s no room'],
      ['w tym *miejscu*', 'в этом месте', 'in this place'],
      ['dwa *miejsca* przy oknie', 'два места у окна', 'two seats by the window'],
      ['zamienić się *miejscami*', 'поменяться местами', 'to swap seats'],
    ],
    [
      [
        'Przepraszam, to chyba moje *miejsce*, mam siedem A.',
        'Извините, это, кажется, моё место, у меня семь А.',
        'Excuse me, I think this is my seat, I’ve got 7A.',
      ],
      [
        'Ten fotel to *miejsce* pana Rudka. Jest to napisane nawet na poduszce.',
        'Это кресло – место Рудека. Так написано даже на подушке.',
        'This armchair is Rudek’s place. It even says so on the cushion.',
      ],
      [
        'Proszę wpisać datę i *miejsce* urodzenia.',
        'Впишите дату и место рождения.',
        'Please fill in your date and place of birth.',
      ],
    ],
    [
      ['na *miejscu* czy na wynos?', 'здесь или с собой?', 'to eat in or take away?'],
      ['*miejsce* pracy', 'рабочее место, место работы', 'a workplace'],
      ['mieć *miejsce*', 'происходить, иметь место', 'to take place'],
    ]
  ),
  dwa: page(
    [
      'Następna liczba po jedynce.',
      'Число после одного. Меняется вместе с существительным: dwa stoły, dwie panie, dwóch panów.',
      'The number after one. It depends on the noun: dwa stoły, dwie panie, dwóch panów.',
    ],
    [
      ['*dwa* bilety', 'два билета', 'two tickets'],
      ['*dwie* kawy', 'два кофе', 'two coffees'],
      ['*dwóch* braci', 'двое братьев', 'two brothers'],
      ['z *dwiema* walizkami', 'с двумя чемоданами', 'with two suitcases'],
      ['między *dwoma* domami', 'между двумя домами', 'between two buildings'],
    ],
    [
      [
        'Poproszę stolik dla *dwóch* osób, najlepiej przy oknie.',
        'Столик на двоих, пожалуйста, лучше у окна.',
        'A table for two, please, preferably by the window.',
      ],
      [
        'Mam *dwie* wiadomości: dobrą i długą.',
        'У меня две новости: хорошая и длинная.',
        'I have two pieces of news: a good one and a long one.',
      ],
      [
        '*Dwa* tygodnie temu zmieniłem pracę.',
        'Две недели назад я сменил работу.',
        'I changed jobs two weeks ago.',
      ],
    ],
    [
      ['*dwa* razy', 'дважды, два раза', 'twice'],
      ['raz, *dwa*!', 'раз-два, быстро!', 'chop-chop!'],
      ['za *dwa* dni', 'через два дня', 'in two days'],
    ],
    [
      'О мужчинах не говорят dwa: dwaj bracia przyszli или dwóch braci przyszło.',
      'For men it’s never dwa: dwaj bracia przyszli or dwóch braci przyszło, two brothers came.',
    ]
  ),
  gdy: page(
    [
      'To samo co „kiedy”, ale nie w pytaniach.',
      'То же, что kiedy, но не в вопросах и чаще на письме.',
      'The same as kiedy, but not in questions, and more often in writing.',
    ],
    [
      ['*gdy* pada śnieg', 'когда идёт снег', 'when it snows'],
      ['*gdy* będę gotowa, zadzwonię', 'когда буду готова, позвоню', 'I’ll call when I’m ready'],
      ['*gdy* tylko wrócisz', 'как только вернёшься', 'as soon as you get back'],
      ['teraz, *gdy* już wszystko wiem', 'теперь, когда я всё знаю', 'now that I know everything'],
    ],
    [
      [
        '*Gdy* wyszliśmy z kina, było już ciemno.',
        'Когда мы вышли из кино, было уже темно.',
        'When we came out of the cinema, it was already dark.',
      ],
      [
        '*Gdy* Bociana bierze oddech, pan Rudek bierze poduszkę.',
        'Когда Бочана набирает воздух, Рудек берёт подушку.',
        'When Bociana takes a breath, Rudek takes a pillow.',
      ],
      [
        'Proszę wsiadać dopiero wtedy, *gdy* zapali się zielona lampka.',
        'Садитесь только тогда, когда загорится зелёная лампочка.',
        'Please get on only when the green light comes on.',
      ],
    ],
    [
      ['podczas *gdy*', 'в то время как', 'while'],
      ['w chwili, *gdy*', 'в тот момент, когда', 'at the moment when'],
    ]
  ),
  dziecko: page(
    [
      'Mały człowiek, który pyta „dlaczego?” sto razy dziennie.',
      'Маленький человек, который сто раз в день спрашивает «почему?».',
      'A small person who asks “why?” a hundred times a day.',
    ],
    [
      ['małe *dziecko*', 'маленький ребёнок', 'a small child'],
      ['dwoje *dzieci*', 'двое детей', 'two children'],
      ['kupić coś *dziecku*', 'купить что-нибудь ребёнку', 'to buy something for a child'],
      ['wyjść z *dzieckiem* na spacer', 'пойти с ребёнком гулять', 'to take a child for a walk'],
      ['bawić się z *dziećmi*', 'играть с детьми', 'to play with the children'],
    ],
    [
      [
        'Czy *dzieci* też potrzebują biletu?',
        'А детям тоже нужен билет?',
        'Do children need a ticket too?',
      ],
      [
        'Odbieram *dziecko* z przedszkola o wpół do czwartej.',
        'Я забираю ребёнка из садика в полчетвёртого.',
        'I pick my child up from nursery school at half past three.',
      ],
      [
        '*Dzieci* zbudowały zamek z poduszek i nie wpuszczają nikogo bez ciastek.',
        'Дети построили замок из подушек и без печенья никого не пускают.',
        'The children have built a castle out of cushions and won’t let anyone in without biscuits.',
      ],
    ],
    [
      ['spodziewać się *dziecka*', 'ждать ребёнка', 'to be expecting a baby'],
      ['cieszyć się jak *dziecko*', 'радоваться как ребёнок', 'to be as happy as a child'],
    ],
    [
      '«Двое детей» – dwoje dzieci, «трое» – troje dzieci. Dwa dzieci не говорят.',
      'Children are counted with special numbers: dwoje, troje, czworo dzieci, never dwa dzieci.',
    ]
  ),
  pierwszy: page(
    [
      'Nikogo ani niczego nie ma przed nim.',
      'Перед ним никого и ничего нет.',
      'There’s nobody and nothing before it.',
    ],
    [
      ['*pierwszy* raz', 'первый раз', 'the first time'],
      ['*pierwsza* w lewo', 'первый поворот налево', 'the first on the left'],
      ['w *pierwszym* rzędzie', 'в первом ряду', 'in the front row'],
      ['*pierwsi* goście już są', 'первые гости уже здесь', 'the first guests are here'],
      ['*pierwszego* maja', 'первого мая', 'on the first of May'],
    ],
    [
      [
        'Przepraszam, byłam *pierwsza*, pani stała za mną.',
        'Извините, я была первой, вы стояли за мной.',
        'Excuse me, I was first, you were behind me.',
      ],
      [
        '*Pierwszy* naleśnik jest zawsze krzywy, dlatego Szarlotka zaczyna od drugiego.',
        'Первый блин всегда комом, поэтому Шарлотка начинает со второго.',
        'The first pancake always goes wrong, so Szarlotka starts with the second.',
      ],
      [
        '*Pierwszą* pensję wydałem na prezent dla rodziców.',
        'Первую зарплату я потратил на подарок родителям.',
        'I spent my first salary on a present for my parents.',
      ],
    ],
    [
      ['*pierwsza* pomoc', 'первая помощь', 'first aid'],
      ['na *pierwszy* rzut oka', 'на первый взгляд', 'at first glance'],
      ['po *pierwsze*', 'во-первых', 'firstly'],
    ],
    [
      'Pierwsze piętro – это второй этаж: первый по-польски parter. «В час» – o pierwszej.',
      'Pierwsze piętro is one floor up, as in Britain: the ground floor is parter. And “at one o’clock” is o pierwszej.',
    ]
  ),
  wy: page(
    [
      'Kilka osób, do których mówisz „ty”.',
      'Несколько человек, с каждым из которых ты на «ты».',
      'Several people, each of whom you’d call ty.',
    ],
    [
      ['a *wy*?', 'а вы?', 'and you?'],
      ['pójdę z *wami*', 'я пойду с вами', 'I’ll go with you'],
      ['mam coś dla *was*', 'у меня для вас кое-что есть', 'I’ve got something for you'],
      ['dziękuję *wam*', 'спасибо вам', 'thank you all'],
    ],
    [
      [
        '*Wy* zajmijcie stolik, a ja stanę w kolejce.',
        'Вы займите столик, а я встану в очередь.',
        'You grab a table, and I’ll stand in the queue.',
      ],
      [
        'Czekamy na *was* przed kinem, film zaczyna się za dziesięć minut.',
        'Мы ждём вас у кинотеатра, фильм начинается через десять минут.',
        'We’re waiting for you outside the cinema, the film starts in ten minutes.',
      ],
      [
        '„Opowiem *wam* krótką historię”, mówi profesor i zdejmuje płaszcz.',
        '«Расскажу вам короткую историю», – говорит профессор и снимает пальто.',
        '“Let me tell you a short story,” says the professor, taking off his coat.',
      ],
    ],
    [
      ['u *was*', 'у вас', 'at your place'],
      ['jeden z *was*', 'один из вас', 'one of you'],
    ],
    [
      'Вежливое «вы» к одному человеку – pan или pani, а не wy. К группе незнакомых – państwo.',
      'Wy is only for people you’re on first-name terms with. To a stranger say pan or pani, to a group państwo.',
    ]
  ),
  dom: page(
    [
      'Tu się mieszka i tu się wraca.',
      'Здание, где живут, или место, куда возвращаются.',
      'A building to live in, or the place you come back to.',
    ],
    [
      ['jestem w *domu*', 'я дома', 'I’m at home'],
      ['idę do *domu*', 'я иду домой', 'I’m going home'],
      ['przed *domem*', 'перед домом', 'in front of the house'],
      ['nowe *domy*', 'новые дома', 'new houses'],
      ['*dom* na wsi', 'дом в деревне', 'a house in the country'],
    ],
    [
      [
        'Wyszedłem z *domu* o siódmej i jeszcze nie dojechałem do pracy.',
        'Я вышел из дома в семь и до сих пор не доехал до работы.',
        'I left home at seven, and I still haven’t got to work.',
      ],
      [
        'Szukamy *domu* z ogrodem, najlepiej blisko stacji.',
        'Мы ищем дом с садом, лучше всего недалеко от станции.',
        'We’re looking for a house with a garden, ideally near a station.',
      ],
      [
        'Wszędzie dobrze, ale w *domu* internet łączy się sam.',
        'В гостях хорошо, а дома интернет подключается сам.',
        'There’s no place like home: the internet connects by itself.',
      ],
    ],
    [
      ['praca z *domu*', 'работа из дома', 'working from home'],
      ['pan *domu*', 'хозяин дома', 'the man of the house'],
      ['*dom* kultury', 'дом культуры', 'a community arts centre'],
    ],
    [
      'Многоэтажный дом чаще называют blok, а старый городской – kamienica.',
      'A block of flats is blok, an old town house with flats is kamienica. Dom is mostly a house, or home in general.',
    ]
  ),
  sprawa: page(
    [
      'Coś, co trzeba załatwić albo o czym trzeba porozmawiać.',
      'То, что нужно уладить или обсудить.',
      'Something to be dealt with or talked over.',
    ],
    [
      [
        'mam do ciebie *sprawę*',
        'у меня к тебе дело',
        'there’s something I need to talk to you about',
      ],
      ['to pilna *sprawa*', 'это срочное дело', 'it’s an urgent matter'],
      [
        'w jakiej *sprawie* pan dzwoni?',
        'по какому вопросу вы звоните?',
        'what are you calling about?',
      ],
      ['ważne *sprawy*', 'важные дела', 'important matters'],
      ['dużo *spraw* do załatwienia', 'много дел', 'a lot of things to sort out'],
    ],
    [
      [
        'Dzwonię w *sprawie* ogłoszenia o mieszkaniu.',
        'Я звоню по объявлению о квартире.',
        'I’m calling about the flat you advertised.',
      ],
      [
        'Kolor kuchni to poważna *sprawa*, głosujemy trzeci raz.',
        'Цвет кухни – дело серьёзное, голосуем уже в третий раз.',
        'The colour of a kitchen is a serious matter, we’re voting for the third time.',
      ],
      [
        'Z tą *sprawą* proszę iść do okienka numer cztery.',
        'С этим вопросом обратитесь, пожалуйста, в окно номер четыре.',
        'For this, please go to window number four.',
      ],
    ],
    [
      ['zdawać sobie *sprawę*', 'отдавать себе отчёт, понимать', 'to be aware of something'],
      ['załatwić *sprawę*', 'уладить дело', 'to sort a matter out'],
      ['nie ma *sprawy*', 'без проблем', 'no problem'],
    ],
    [
      'Sprawa – не «справа»: «справа» будет po prawej. А «как дела?» – co słychać?',
      'Don’t use it for “how are things?”: that’s co słychać? or co u ciebie?',
    ]
  ),
  dlaczego: page(
    [
      'Pytasz o powód. Odpowiedź zaczyna się od „bo”.',
      'Вопрос о причине. Ответ начинается с bo: – Dlaczego? – Bo pada.',
      'Asks for a reason. The answer begins with bo: – Dlaczego? – Bo pada.',
    ],
    [
      ['*dlaczego* pytasz?', 'почему ты спрашиваешь?', 'why do you ask?'],
      ['*dlaczego* nie?', 'почему бы и нет?', 'why not?'],
      ['nie wiem *dlaczego*', 'не знаю почему', 'I don’t know why'],
      ['oto *dlaczego*', 'вот почему', 'that’s why'],
    ],
    [
      [
        '*Dlaczego* nie odbierasz telefonu?',
        'Почему ты не берёшь трубку?',
        'Why aren’t you answering your phone?',
      ],
      [
        'Teodor wyjaśnił nam, *dlaczego* mapa jest lepsza od nawigacji. Dojechaliśmy następnego dnia.',
        'Теодор объяснил нам, почему карта лучше навигатора. Доехали мы на следующий день.',
        'Teodor explained to us why a map is better than a satnav. We arrived the next day.',
      ],
      [
        'Proszę napisać, *dlaczego* chce pan u nas pracować.',
        'Напишите, пожалуйста, почему вы хотите у нас работать.',
        'Please write why you’d like to work for us.',
      ],
    ],
    [
      ['*dlaczego* akurat teraz?', 'почему именно сейчас?', 'why now of all times?'],
      ['*dlaczego* tak drogo?', 'почему так дорого?', 'why is it so expensive?'],
    ]
  ),
};
