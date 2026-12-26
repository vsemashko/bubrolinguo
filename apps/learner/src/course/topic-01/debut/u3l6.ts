import type { Words } from '../../../concert/words.ts';
import { match, meaning, reply, scene, tiles, write, type Debut } from '../../author.ts';

const notice =
  'Szanowni Państwo! W związku z tym, co wydarzyło się w poniedziałek, uprzejmie proszę o zwrot mojej własności. Osoba, która ją wzięła, dobrze wie, o co mi chodzi. Nie podam jej imienia, ponieważ nie chcę nikogo zawstydzać. Proszę zostawić tę rzecz pod moimi drzwiami najpóźniej w piątek, oczywiście po cichu, czyli bez pukania, bez przeprosin i bez ciasta. Rozmawiać o tym nie musimy. Nigdy. Z poważaniem, Rudek';

/** Pan Rudek asks for his property and forgets to say what it is. Everybody returns something. */
export const debut: Debut = {
  title: ['Оно у кого-то из вас', 'One of you has it'],
  goal: [
    'Разберись в туманном объявлении и уточни, о чём речь.',
    'Make sense of a vague notice and find out what it’s about.',
  ],
  listening: { first: [4, 9], again: [4, 7] },
  tasks: [
    scene(
      'Który tytuł pasuje do ogłoszenia?',
      { context: notice },
      ['Proszę pukać!', 'Proszę oddać!', 'Zapraszam na ciasto!'],
      1,
      ['Чего Рудек ждёт к пятнице?', 'What is Rudek hoping for by Friday?'],
      [
        'Proszę o zwrot – «прошу вернуть». Официальный польский любит существительные, а смысл простой: отдайте!',
        'Proszę o zwrot: please return it. Formal Polish likes nouns, but the message is simple: give it back!',
      ]
    ),
    scene(
      'Prawda czy fałsz? Panu Rudkowi zginęły klucze.',
      { context: notice },
      ['Prawda', 'Fałsz', 'Nie wiadomo'],
      2,
      [
        'Перечитай: названа ли где-нибудь сама вещь?',
        'Read it again. Is the thing itself named anywhere?',
      ],
      [
        'Есть срок, место и запрет на пирог, а главного Рудек не написал. Текст молчит – значит, Nie wiadomo.',
        'There’s a deadline, a place and a ban on cake, but Rudek forgot the main thing. When the text doesn’t say, it’s Nie wiadomo.',
      ]
    ),
    tiles(
      ['Мне кажется, он имеет в виду меня.', 'It seems to me that he means me.'],
      [
        'Wydaje mi się, że ma na myśli mnie.',
        'Wydaje mi się, że ma mnie na myśli.',
        'Wydaje mi się, że mnie ma na myśli.',
        'Wydaje mi się, że on ma na myśli mnie.',
        'Wydaje mi się, że on ma mnie na myśli.',
        'Wydaje mi się, że on mnie ma na myśli.',
        'Mi się wydaje, że ma na myśli mnie.',
        'Mi się wydaje, że ma mnie na myśli.',
        'Mi się wydaje, że on ma na myśli mnie.',
        'Mi się wydaje, że on ma mnie na myśli.',
      ],
      'on mną widzi',
      [
        '«Мне кажется» по-польски с się, а последнее слово отвечает на вопрос «кого?».',
        '“It seems to me” needs a little się, and the last word answers “whom?”.',
      ],
      [
        'Mieć na myśli kogo? – mnie. Так подумали все: туманное объявление – лучший детектив.',
        'Mieć na myśli takes the accusative: mnie. Everybody in the house thought so. A vague notice is the best detective.',
      ]
    ),
    meaning(
      'Kto usłyszał kroki?',
      {
        lines: [
          ['narrator', 'Druga w nocy. Na schodach jest ciemno.'],
          ['rudek', 'Kto tam chodzi?'],
          ['szarlotka', 'A o co chodzi?'],
        ],
      },
      'chodzi',
      ['Pan Rudek', 'Szarlotka', 'Oboje'],
      0,
      [
        'Глагол один, но шаги слышны только в одном из вопросов.',
        'It’s the same verb twice, but only one of the questions is about feet.',
      ],
      [
        'Kto tam chodzi? – «кто там ходит?», o co chodzi? – «в чём дело?». Последнее особенно хорошо звучит, когда несёшь чужую лестницу.',
        'Kto tam chodzi? asks who’s walking about. O co chodzi? asks what the matter is, and it sounds best from somebody with a borrowed ladder.',
      ]
    ),
    match(
      [
        ['o co chodzi?', 'в чём дело?', 'what’s the matter?'],
        ['nieporozumienie', 'недоразумение', 'a misunderstanding'],
        ['porozumienie', 'соглашение', 'an agreement'],
        ['zwrot', 'возврат', 'a return'],
        ['przyznać się', 'признаться', 'to own up'],
      ],
      [
        'Два слова отличаются только началом: в одном договорились, в другом – нет.',
        'Two of the words differ only in nie-. In which of them did people agree?',
      ],
      [
        'Porozumienie – договорились, nieporozumienie – поняли не так. А przyznać się можно и к тому, о чём никто не спрашивал.',
        'Porozumienie: we agree. Nieporozumienie: we’ve got each other wrong. And people can przyznać się to things nobody asked about.',
      ]
    ),
    tiles(
      [
        'Чтобы не было недоразумений, напишите, пожалуйста, о чём речь.',
        'So that there are no misunderstandings, please write what it’s about.',
      ],
      [
        'Żeby nie było nieporozumień, proszę napisać, o co chodzi.',
        'Proszę napisać, o co chodzi, żeby nie było nieporozumień.',
      ],
      'czym nieporozumienie chodzić',
      [
        'После proszę глагол не меняется, а «о чём» здесь в другом падеже.',
        'Proszę takes an infinitive, and “what it’s about” has nothing to do with walking.',
      ],
      [
        'Żeby nie było чего? – nieporozumień. И o co chodzi, а не «o czym»: после chodzi o всегда винительный.',
        'Żeby nie było takes the genitive: nieporozumień. And it’s o co chodzi, with the accusative.',
      ]
    ),
    meaning(
      'Co myśli Dzejson?',
      {
        lines: [
          ['narrator', 'Pan Rudek mówi coś cicho zza drzwi.'],
          ['szarlotka', 'Słyszeliście? Chodzi mu o kobietę! Pan Rudek się zakochał!'],
          ['dzejson', 'Nie słuchajcie jej, przesłyszała się!'],
        ],
      },
      'przesłyszała się',
      [
        'Pan Rudek się zakochał.',
        'Szarlotka wszystko sama wymyśliła.',
        'Pan Rudek mówił o czymś innym.',
      ],
      2,
      [
        'Джейсон не винит Шарлотку во лжи. Что её подвело?',
        'Dzejson doesn’t think that Szarlotka is lying. What let her down?',
      ],
      [
        'Przesłyszała się – «ослышалась»: Рудек назвал вещь, которая звучит почти как kobieta. Есть догадки?',
        'Przesłyszała się: she misheard. Rudek named a thing that sounds a lot like kobieta. Any ideas?',
      ]
    ),
    reply(
      ['Проверь свою догадку: он говорит о газете?', 'Check your guess: does he mean a newspaper?'],
      [['rudek', 'Nie szukam żony. Szukam czegoś, w czym jest krzyżówka.']],
      [
        'Czyli chodzi panu o gazetę?',
        'Chodzi panu o gazetę?',
        'Czy chodzi panu o gazetę?',
        'Czyli chodzi o gazetę?',
        'Chodzi o gazetę?',
        'Czy chodzi o gazetę?',
        'O gazetę panu chodzi?',
        'Czyli o gazetę panu chodzi?',
        'Czyli panu chodzi o gazetę?',
        'Panu chodzi o gazetę?',
        'Czyli chodziło panu o gazetę?',
        'Chodziło panu o gazetę?',
        'Dobrze rozumiem, że chodzi panu o gazetę?',
        'Czy dobrze rozumiem, że chodzi panu o gazetę?',
        'Dobrze rozumiem, że chodzi o gazetę?',
        'Czy dobrze rozumiem, że chodzi o gazetę?',
        'Dobrze rozumiem, że ma pan na myśli gazetę?',
        'Czy dobrze rozumiem, że ma pan na myśli gazetę?',
        'Dobrze rozumiem, że szuka pan gazety?',
        'Czyli ma pan na myśli gazetę?',
        'Czyli pan ma na myśli gazetę?',
        'Ma pan na myśli gazetę?',
        'Czy ma pan na myśli gazetę?',
        'Pan ma na myśli gazetę?',
        'Czyli miał pan na myśli gazetę?',
        'Miał pan na myśli gazetę?',
        'Czyli szuka pan gazety?',
        'Szuka pan gazety?',
        'Czyli mówi pan o gazecie?',
        'Mówi pan o gazecie?',
      ],
      [
        'Начни с Czyli или Dobrze rozumiem, że… К Рудеку обращаются на pan.',
        'Start with Czyli or Dobrze rozumiem, że… It’s pan with Rudek.',
      ],
      [
        'Czyli chodzi panu o gazetę? Один такой вопрос в понедельник, и все спали бы спокойно.',
        'Czyli chodzi panu o gazetę? One question like this on Monday, and everybody would have slept well.',
      ]
    ),
    scene(
      'Co według pana Rudka oddali mu sąsiedzi?',
      {
        lines: [
          ['dzejson', 'Dlaczego pan nie napisał, że chodzi o gazetę?'],
          [
            'rudek',
            'Gdybym to napisał, oddaliby mi państwo tylko gazetę. A tak odzyskałem drabinę, patelnię i dwa parasole. Nawet nie wiedziałem, że ich nie mam.',
          ],
        ],
      },
      [
        'Dwie drabiny, patelnię i parasol.',
        'Drabinę, patelnię i dwa parasole.',
        'Drabinę, dwie patelnie i parasol.',
      ],
      1,
      [
        'Отдели то, что было бы, от того, что вернули на самом деле. Каких вещей было две?',
        'Separate what might have happened from what was actually returned. Which item came back in a pair?',
      ],
      [
        'Gdybym to napisał, oddaliby… – «если бы я это написал, вернули бы…». После a tak Рудек перечисляет, что ему вернули на самом деле – лестницу, сковородку и два зонта.',
        'Gdybym to napisał, oddaliby… means “if I’d written that, they’d have returned…”. After a tak Rudek lists what he actually got back – a ladder, a frying pan and two umbrellas.',
      ]
    ),
    write(
      [
        'Газета всё это время у тебя. Признайся пану Рудеку и объясни, почему вышло недоразумение.',
        'You’ve had the newspaper all along. Own up to Pan Rudek and explain the misunderstanding.',
      ],
      'Przepraszam, panie Rudku, to nieporozumienie. Gazeta jest u mnie, ale nie było jasne, o co panu chodzi. Zaraz ją przyniosę!',
      'Owns up to having the newspaper, apologises to Pan Rudek and explains that the notice was not clear.',
      [
        'Сначала извинись, потом скажи, где газета и что было непонятно в объявлении.',
        'Apologise, say where the newspaper is, and then what wasn’t clear in the notice.',
      ],
      [
        'Nie było jasne, o co chodzi – вежливый способ признаться и немного поделить вину.',
        'Nie było jasne, o co chodzi: a polite way to own up and share the blame a little.',
      ],
      [['rudek', 'Drabina jest. Patelnia jest. Są nawet dwa parasole. Tylko gazety nadal nie ma.']]
    ),
  ],
};

export const words: Words = {
  'a tak': ['а так', 'as it is'],
  chodzi: ['ходит', 'is walking'],
  'chodzi mu o': ['он имеет в виду', 'he means'],
  ciasta: ['пирога', 'cake'],
  ciemno: ['темно', 'dark'],
  czegoś: ['что-то', 'something'],
  'dobrze wie': ['прекрасно знает', 'knows very well'],
  gazety: ['газеты', 'a newspaper'],
  gazetę: ['газету', 'newspaper'],
  imienia: ['имени', 'name'],
  jej: ['её', 'her'],
  kobietę: ['женщину', 'woman'],
  kroki: ['шаги', 'footsteps'],
  najpóźniej: ['не позже чем', 'at the latest'],
  napisał: ['написал', 'wrote'],
  'o co mi chodzi': ['что я имею в виду', 'what I mean'],
  oddali: ['отдали, вернули', 'gave up, gave back'],
  oddaliby: ['вернули бы', 'would have returned'],
  odzyskałem: ['я получил обратно', 'I got back'],
  parasole: ['зонта', 'umbrellas'],
  patelnia: ['сковородка', 'the frying pan'],
  patelnię: ['сковородку', 'frying pan'],
  państwo: ['вы (вежливо, к нескольким)', 'you (politely, to several people)'],
  'po cichu': ['потихоньку', 'quietly'],
  podam: ['назову', 'I’ll give'],
  przeprosin: ['извинений', 'apologies'],
  'przesłyszała się': ['ослышалась', 'she misheard'],
  pukania: ['стука', 'knocking'],
  słuchajcie: ['слушайте', 'listen to'],
  tytuł: ['заголовок', 'title'],
  usłyszał: ['услышал', 'has heard'],
  'w związku z tym, co': ['в связи с тем, что', 'in connection with what'],
  według: ['по, по словам', 'according to'],
  wydarzyło: ['произошло', 'happened'],
  wzięła: ['взяла', 'took'],
  zakochał: ['влюбился', 'has fallen in love'],
  zawstydzać: ['смущать', 'embarrass'],
  zginęły: ['пропали', 'have gone missing'],
  'zwrot mojej własności': ['возврат моей собственности', 'the return of my property'],
  żony: ['жену', 'a wife'],
};
