import type { Words } from '../../../concert/words.ts';
import { match, meaning, reply, scene, tiles, write, type Debut } from '../../author.ts';

const letter =
  'Szanowni Państwo! Informujemy, że wizyta technika, który miał naprawić internet w Państwa domu, nie odbędzie się we wtorek. Z powodu dużej liczby awarii została przełożona na piątek. Technik przyjdzie między ósmą a dwudziestą, dlatego prosimy, żeby przez cały dzień ktoś na niego czekał. Jeśli ten termin Państwu nie odpowiada, można go zmienić na naszej stronie internetowej. Przez telefon terminów nie zmieniamy. Przepraszamy i życzymy przyjemnego korzystania z sieci. Firma Błysk';

/** The internet is down, and the date can only be changed online. Then Rudek opens the door. */
export const debut: Debut = {
  title: ['С восьми до двадцати', 'Between eight and eight'],
  goal: [
    'Разберись в письме фирмы, перенеси свои планы и вежливо попроси новую дату.',
    'Work out a company’s letter, move your plans and politely ask for a new date.',
  ],
  listening: { first: [4, 9], again: [4, 7] },
  tasks: [
    scene(
      'Który tytuł pasuje do tego listu?',
      { context: letter },
      ['Koniec kłopotów z internetem', 'Zmiana terminu wizyty', 'Nowa strona internetowa'],
      1,
      [
        'Ради какой новости фирма взялась за письмо?',
        'Which piece of news made the company write?',
      ],
      [
        'Została przełożona – «была перенесена». Кто её перенёс, фирма скромно умалчивает: для того пассив и нужен.',
        'Została przełożona: it has been moved. Companies love the passive, because then it’s nobody’s fault.',
      ]
    ),
    scene(
      'Karolinie nie pasuje piątek. Dlaczego nie może zmienić terminu?',
      { context: letter },
      ['Bo jest już za późno.', 'Bo telefon firmy nie działa.', 'Bo nie ma internetu.'],
      2,
      [
        'Где меняют дату визита? И что именно сломалось?',
        'Where can the date be changed? And what exactly is broken?',
      ],
      [
        'Срок меняют только на сайте, а чинить должны как раз интернет. В фирме этого никто не заметил.',
        'The date can only be changed online, and it’s the internet that needs repairing. Nobody at the company has noticed.',
      ]
    ),
    tiles(
      [
        'Визит мастера нельзя отменить по телефону.',
        'The technician’s visit can’t be cancelled by phone.',
      ],
      [
        'Wizyty technika nie można odwołać przez telefon.',
        'Nie można odwołać wizyty technika przez telefon.',
        'Nie można odwołać przez telefon wizyty technika.',
        'Nie można przez telefon odwołać wizyty technika.',
        'Nie można wizyty technika odwołać przez telefon.',
        'Wizyty technika nie można przez telefon odwołać.',
        'Wizyty technika przez telefon nie można odwołać.',
        'Wizyty technika przez telefon odwołać nie można.',
        'Wizyty technika odwołać przez telefon nie można.',
        'Przez telefon nie można odwołać wizyty technika.',
        'Przez telefon wizyty technika nie można odwołać.',
      ],
      'po telefonie wizytę',
      [
        'По-польски звонят «через» телефон. И чего нельзя отменить?',
        'Polish goes “through” the phone. After nie, mind the case.',
      ],
      [
        'Przez telefon – «по телефону». Nie można odwołać чего? – wizyty: отрицание требует родительного.',
        'Przez telefon: by phone. Odwołać wizytę, but nie można odwołać wizyty: nie calls for the genitive.',
      ]
    ),
    {
      ...meaning(
        'Kto ma jeszcze przed sobą zebranie?',
        {
          lines: [
            ['narrator', 'Ktoś musi czekać na technika przez cały piątek.'],
            ['teodor', 'Mogę zostać w domu. Moje piątkowe zebranie przełożyli.'],
            ['karolina', 'Ja też mogę, moje odwołali!'],
          ],
        },
        'przełożyli',
        ['Teodor', 'Karolina', 'Oboje'],
        0,
        ['В пятницу свободны оба. А потом?', 'They’re both free on Friday. And after that?'],
        [
          'Przełożyli – собрание будет в другой день, odwołali – не будет совсем. Каролине повезло больше.',
          'Przełożyli: the meeting is on another day. Odwołali: there’s no meeting at all. Karolina is the lucky one.',
        ]
      ),
      noGloss: ['przełożyli', 'odwołali'],
    },
    match(
      [
        ['Szanowni Państwo', 'уважаемые дамы и господа', 'Dear Sir or Madam'],
        ['z powodu awarii', 'из-за неполадок', 'because of a breakdown'],
        ['uprzejmie proszę o', 'убедительно прошу', 'I would like to request'],
        ['inny termin', 'другая дата', 'another date'],
        ['z poważaniem', 'с уважением', 'Yours faithfully'],
      ],
      [
        'Здесь начало письма, его конец и то, что между ними.',
        'Here’s how a letter begins, how it ends, and what goes in between.',
      ],
      [
        'Szanowni Państwo в начале, z poważaniem в конце. После z powodu – родительный: z powodu awarii, z powodu remontu.',
        'Szanowni Państwo at the top, z poważaniem at the bottom. Z powodu takes the genitive: z powodu awarii, z powodu remontu.',
      ]
    ),
    tiles(
      [
        'Получится сдвинуть визит с восьми на десять?',
        'Is it possible to move the visit from eight to ten?',
      ],
      [
        'Czy da się przesunąć wizytę z ósmej na dziesiątą?',
        'Da się przesunąć wizytę z ósmej na dziesiątą?',
        'Czy da się wizytę przesunąć z ósmej na dziesiątą?',
        'Da się wizytę przesunąć z ósmej na dziesiątą?',
        'Czy wizytę da się przesunąć z ósmej na dziesiątą?',
        'Wizytę da się przesunąć z ósmej na dziesiątą?',
        'Czy da się przesunąć z ósmej na dziesiątą wizytę?',
        'Da się przesunąć z ósmej na dziesiątą wizytę?',
      ],
      'od osiem dziesięć',
      [
        'Часы по-польски считают, как этажи: восьмой, десятый.',
        'Polish counts hours like floors: the eighth, the tenth.',
      ],
      [
        'Z ósmej na dziesiątą: подразумевается godzina, поэтому женский род. Da się? – «получится?»',
        'Z ósmej na dziesiątą: the hidden word is godzina, so the numbers are feminine. Da się? asks whether it can be done.',
      ]
    ),
    meaning(
      'Kto czeka teraz w domu na technika?',
      {
        lines: [
          ['narrator', 'Piątek, dziewiąta rano. Teodor dzwoni do Karoliny.'],
          ['teodor', 'Karolino, niestety coś mi wypadło. Gdzie jesteś?'],
          ['karolina', 'W radiu! Myślałam, że to ty czekasz na technika!'],
        ],
      },
      'coś mi wypadło',
      ['Teodor', 'Nikt', 'Karolina'],
      1,
      [
        'Каролина на радио. А что говорит о себе Теодор?',
        'Karolina is at the radio. And what does Teodor say about himself?',
      ],
      [
        'Coś mi wypadło – «у меня появились срочные дела», значит, и Теодор не ждёт. Каждый был уверен, что ждёт другой.',
        'Coś mi wypadło: something’s come up, so Teodor isn’t waiting either. Each of them was sure that the other one was.',
      ]
    ),
    reply(
      ['Предложи перенести кино на завтра.', 'Suggest moving the cinema to tomorrow.'],
      [['karolina', 'Muszę wracać do domu i czekać na technika! A obiecałam ci dziś kino…']],
      [
        'Przełóżmy kino na jutro.',
        'To przełóżmy kino na jutro.',
        'Przełóżmy to na jutro.',
        'Możemy przełożyć kino na jutro.',
        'Możemy przełożyć to na jutro.',
        'Czy możemy przełożyć kino na jutro?',
        'Może przełożymy kino na jutro?',
        'Może przełożymy to na jutro?',
        'Może przełóżmy kino na jutro.',
        'Przełożymy kino na jutro.',
        'Proponuję przełożyć kino na jutro.',
        'Nic nie szkodzi, przełóżmy kino na jutro.',
        'Nie szkodzi, przełóżmy kino na jutro.',
        'Przenieśmy kino na jutro.',
        'Możemy przenieść kino na jutro.',
        'Może przeniesiemy kino na jutro?',
        'Przesuńmy kino na jutro.',
        'Możemy przesunąć kino na jutro.',
        'Może przesuniemy kino na jutro?',
        'Chodźmy do kina jutro.',
        'Pójdźmy do kina jutro.',
        'Możemy iść do kina jutro.',
        'Możemy pójść do kina jutro.',
      ],
      [
        '«Давай перенесём» – одно слово, оно кончается на -my.',
        '“Let’s move” is one word, and it ends in -my.',
      ],
      [
        'Przełóżmy… na… – «давай перенесём… на…». Кино подождёт, мастер – вряд ли.',
        'Przełóżmy… na…: let’s move… to… The cinema will wait. The technician may not.',
      ]
    ),
    scene(
      'Dlaczego internet nadal nie działa?',
      {
        lines: [
          ['karolina', 'Panie Rudku, był technik?'],
          [
            'rudek',
            'Był jakiś pan z kablem. Zapytał, czy mamy tu internet. Odpowiedziałem zgodnie z prawdą, że nie mamy, więc przeprosił i poszedł.',
          ],
        ],
      },
      [
        'Technik w ogóle nie przyszedł.',
        'Technik zapomniał zabrać kabel z samochodu.',
        'Technik źle zrozumiał pana Rudka.',
      ],
      2,
      [
        'Рудек сказал чистую правду. Как её понял мастер?',
        'Rudek told the plain truth. What did the technician make of it?',
      ],
      [
        'Рудек говорил о поломке, а мастер решил, что интернета здесь никогда и не было. Zgodnie z prawdą – «честно, как есть».',
        'Rudek meant that it was broken, and the technician thought that they’d never had any. Zgodnie z prawdą is “truthfully”.',
      ]
    ),
    write(
      [
        'Напиши фирме короткое вежливое письмо: мастер ушёл из-за недоразумения, нужна другая дата.',
        'Write the company a short, polite letter: the technician left because of a misunderstanding, and you need another date.',
      ],
      'Szanowni Państwo! Technik był u nas w piątek, ale z powodu nieporozumienia niczego nie naprawił. Uprzejmie proszę o inny termin, najlepiej w tym tygodniu. Z poważaniem',
      'Writes a short formal letter: the technician left because of a misunderstanding, please suggest another date.',
      [
        'Причина – z powodu…, просьба – uprzejmie proszę o… Не забудь начало и конец письма.',
        'Give the reason with z powodu… and make the request with uprzejmie proszę o… Mind the opening and the ending.',
      ],
      [
        'Причина, просьба, подпись. Z powodu + родительный: z powodu nieporozumienia. Proszę o + винительный: o inny termin.',
        'A reason, a request, a signature. Z powodu takes the genitive, and proszę o takes the accusative: o inny termin.',
      ],
      [['karolina', 'Napiszesz do firmy? Na papierze, bo inaczej się nie da. Tylko uprzejmie!']]
    ),
  ],
};

export const words: Words = {
  błysk: ['«Блеск»', 'Błysk'],
  czekasz: ['ждёшь', 'you’re waiting'],
  czekał: ['ждал', 'was waiting'],
  'do domu': ['домой', 'home'],
  'dużej liczby awarii': ['большого числа поломок', 'a large number of breakdowns'],
  dwudziestą: ['двадцатью', 'eight p.m.'],
  firma: ['фирма', 'company'],
  firmy: ['фирмы', 'the company'],
  'inaczej się nie da': ['иначе не получится', 'there’s no other way'],
  internet: ['интернет', 'the internet'],
  jakiś: ['какой-то', 'some'],
  kablem: ['кабелем', 'a cable'],
  karolinie: ['Каролине', 'to Karolina'],
  'korzystania z sieci': ['пользования сетью', 'use of the web'],
  'ma jeszcze przed sobą': ['ещё предстоит', 'still has ahead'],
  'miał naprawić': ['должен был починить', 'was supposed to fix'],
  myślałam: ['я думала', 'I thought'],
  'na niego czekał': ['ждал его', 'to wait for him'],
  napiszesz: ['напишешь', 'will you write'],
  'nie mamy': ['у нас нет', 'we haven’t got'],
  'obiecałam ci': ['я тебе обещала', 'I promised you'],
  odbędzie: ['состоится', 'will take place'],
  odpowiada: ['подходит', 'suits'],
  odpowiedziałem: ['я ответил', 'I answered'],
  papierze: ['бумаге', 'paper'],
  państwu: ['вам', 'you all'],
  piątkowe: ['пятничное', 'Friday’s'],
  'przez cały dzień': ['весь день', 'all day'],
  'przez cały piątek': ['всю пятницу', 'all Friday'],
  przyjemnego: ['приятного', 'pleasant'],
  radiu: ['радио', 'the radio station'],
  'stronie internetowej': ['сайте', 'website'],
  technik: ['мастер', 'technician'],
  technika: ['мастера', 'technician'],
  terminów: ['сроков', 'dates'],
  tytuł: ['заголовок', 'title'],
  'w państwa domu': ['в вашем доме', 'in your house'],
  zapytał: ['спросил', 'asked'],
  'zgodnie z prawdą': ['честно, как есть', 'truthfully'],
};
