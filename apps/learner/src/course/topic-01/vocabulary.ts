import type { Word } from '../vocabulary.ts';

type More = Pick<Word, 'about' | 'also' | 'like' | 'pair'>;
const word =
  (kind: Word['kind']) =>
  (pl: string, ru: string, en: string, example: string, more: More = {}): Word => ({
    ...{ pl, ru, en, example, kind },
    ...more,
  });
const noun = word('noun');
const verb = word('verb');
const other = word('other');

/** What to keep from each unit: its expressions and the most useful words of its lessons. */
export const vocabulary: Word[][] = [
  [
    verb('pasować', 'подходить', 'to suit, to work for', 'Ta godzina wszystkim *pasuje*.', {
      about: 'pasuje mi',
      also: ['odpowiadać'],
    }),
    noun(
      'okienko',
      'окно в расписании',
      'a free slot',
      'W środę mam *okienko* między drugą a trzecią.',
      {
        about: 'mieć okienko',
      }
    ),
    verb(
      'dać radę',
      'справиться, смочь',
      'to manage',
      '*Dam radę*. O szóstej dopiero zaczynam nic nie robić.',
      { pair: 'dawać radę', also: ['poradzić sobie', 'zdołać'] }
    ),
    other('zajęty', 'занят', 'busy', 'Ja jestem *zajęty* do dwunastej.', {
      about: 'być zajętym do',
      also: ['zajęta', 'zajęte'],
    }),
    other(
      'najwcześniej',
      'самое раннее',
      'at the earliest',
      'Będę w domu *najwcześniej* o piątej.'
    ),
    verb('wcisnąć', 'втиснуть', 'to squeeze in', 'Mogę cię *wcisnąć* między dwa spotkania.', {
      pair: 'wciskać',
    }),
    noun(
      'termin',
      'дата или время встречи',
      'a date or time for a meeting',
      'Szukam *terminu* na próbę. Może w środę o szesnastej?',
      { like: ['inny termin', 'wizyta', 'okienko'] }
    ),
    noun(
      'próba',
      'репетиция',
      'a rehearsal',
      'Teodorze, to jest *próba*, a nie wizyta u dentysty.'
    ),
    noun('zebranie', 'собрание', 'a meeting', 'Mogę wcisnąć próbę między obiad a *zebranie*.', {
      also: ['spotkanie'],
    }),
    verb('przeszkadzać', 'мешать', 'to disturb', 'I nie lubię, kiedy ktoś mi *przeszkadza*.', {
      pair: 'przeszkodzić',
    }),
    verb('odpocząć', 'отдохнуть', 'to rest', 'Głos musi *odpocząć*.', { pair: 'odpoczywać' }),
    verb(
      'podłączyć',
      'подключить',
      'to plug in',
      'W dwanaście minut nawet nie *podłączymy* mikrofonu!',
      { pair: 'podłączać' }
    ),
    verb('strzyc', 'стричь', 'to cut hair', 'To kiedy mam cię *strzyc*?', { pair: 'ostrzyc' }),
    other('jedyny', 'единственный', 'the only', 'To *jedyny* wolny termin w tym tygodniu.', {
      also: ['jedyna', 'jedyne'],
    }),
    verb('zaczynać', 'начинать', 'to start', 'O której *zaczynasz*?', { pair: 'zacząć' }),
    noun('budowa', 'стройка', 'a building site', 'Wtedy jestem jeszcze na *budowie*.', {
      also: ['plac budowy'],
    }),
    noun('naprawa', 'ремонт, починка', 'a repair', 'Winda będzie nieczynna z powodu *naprawy*.', {
      also: ['remont'],
    }),
    other(
      'nieczynny',
      'не работает (о лифте, магазине)',
      'out of service',
      'W poniedziałek winda będzie *nieczynna*.',
      { also: ['nieczynna', 'nieczynne', 'nie działa', 'niedziałający'], like: ['zamknięty'] }
    ),
    noun('gorączka', 'температура, жар', 'a fever', 'Marta ma *gorączkę*.'),
  ],
  [
    other('dopiero', 'только, не раньше', 'not until', 'Wracam *dopiero* o siódmej.'),
    other('jeszcze', 'ещё', 'still, yet', 'Nie dzwoń o dziewiątej. Wtedy *jeszcze* ćwiczę.'),
    other('już', 'уже', 'already', 'Halo, Dzejson? Jest *już* siódma.'),
    noun('kolejka', 'очередь', 'a queue', 'I nie ma tam żadnej *kolejki*!'),
    noun('cukiernia', 'кондитерская', 'a cake shop', 'Stoję przed nową *cukiernią*.'),
    noun('pączek', 'пончик', 'a doughnut', 'Panie Rudku, pan też czeka na *pączki*?'),
    noun('prysznic', 'душ', 'a shower', 'Ty jeszcze jesteś pod *prysznicem*!'),
    noun('różnica', 'разница', 'a difference', 'A jaka to *różnica*?'),
    noun('opóźnienie', 'задержка', 'a delay', 'Pociąg ma godzinę *opóźnienia*.', {
      also: ['spóźnienie'],
    }),
    verb('stygnąć', 'остывать', 'to get cold', 'Jest już ósma. Zupa *stygnie*.', {
      pair: 'ostygnąć',
    }),
    verb('wybierać', 'выбирать', 'to choose', 'Kochana, ja jeszcze *wybieram* szal.', {
      pair: 'wybrać',
    }),
    verb('założyć', 'надеть', 'to put on', 'Za późno. Już *założyłam* bordowy szal.', {
      pair: 'zakładać',
      also: ['włożyć'],
    }),
    verb(
      'rozmawiać',
      'разговаривать',
      'to talk',
      'O jedenastej już nie śpię, ale jeszcze nie *rozmawiam*.',
      {
        pair: 'porozmawiać',
        also: ['gadać'],
      }
    ),
    verb('zdążyć', 'успеть', 'to make it in time', 'Na ten pociąg już nie *zdążysz*.'),
    verb(
      'otwierać',
      'открывать',
      'to open',
      'Kiedy *otwieram* drzwi, wszyscy myślą, że już otwarte.',
      { pair: 'otworzyć' }
    ),
    other('zamknięty', 'закрыт', 'closed', 'Cukiernia jest jeszcze *zamknięta*.', {
      also: ['zamknięta', 'zamknięte'],
    }),
    other(
      'punktualnie',
      'точно в назначенное время',
      'punctually',
      'Bo zawsze przychodzę *punktualnie* i zawsze siedzę sam.',
      { also: ['na czas'] }
    ),
    other('specjalnie', 'нарочно', 'on purpose', '*Specjalnie* przyszedłem godzinę później!', {
      also: ['celowo', 'umyślnie', 'naumyślnie'],
    }),
    verb(
      'przepuścić',
      'пропустить вперёд',
      'to let someone go first',
      'Najpierw *przepuściłem* panie.',
      { pair: 'przepuszczać' }
    ),
  ],
  [
    verb('mieć na myśli', 'иметь в виду', 'to mean', 'Którą kawiarnię *masz na myśli*?', {
      like: ['chodzi mi o'],
    }),
    other('chodzi mi o', 'я имею в виду, речь о', 'what I mean is', '*Chodzi mi o* czas.', {
      also: ['mam na myśli'],
    }),
    other('czyli', 'то есть', 'that is, in other words', 'Wracam pojutrze, *czyli* w piątek.', {
      also: ['to znaczy', 'to jest', 'innymi słowy'],
    }),
    other(
      'dobrze rozumiem, że',
      'я правильно понимаю, что',
      'do I understand correctly that',
      'Czy ja *dobrze rozumiem, że* jutro nie ma próby?',
      {
        also: [
          'czy dobrze rozumiem, że',
          'czy ja dobrze rozumiem, że',
          'czy dobrze zrozumiałem, że',
          'czy dobrze zrozumiałam, że',
        ],
      }
    ),
    verb('przesłyszeć się', 'ослышаться', 'to mishear', 'Przepraszam, *przesłyszałem się*.'),
    noun(
      'nieporozumienie',
      'недоразумение',
      'a misunderstanding',
      'To jedno wielkie *nieporozumienie*, panie Rudku.'
    ),
    noun('wykład', 'лекция', 'a lecture', 'Zapraszam na mój *wykład* w przyszły piątek.'),
    noun('wiadomość', 'сообщение', 'a message', 'Mamy dziś *wiadomość* głosową od pana Rudka.'),
    other(
      'pojutrze',
      'послезавтра',
      'the day after tomorrow',
      'W przyszły piątek, czyli *pojutrze*?'
    ),
    other(
      'najbliższy',
      'ближайший по времени',
      'the next, the upcoming',
      'Mam na myśli *najbliższy* piątek.',
      { also: ['najbliższa', 'najbliższe'] }
    ),
    noun('walizka', 'чемодан', 'a suitcase', 'Zrobiłem mu już *walizkę*. Z drewna.'),
    verb('powtórzyć', 'повторить', 'to repeat', 'Szarlotko, komu *powtórzyłaś* tę wiadomość?', {
      pair: 'powtarzać',
    }),
    verb(
      'wyprowadzać się',
      'съезжать с квартиры',
      'to move out',
      'Czyli pan Rudek *się wyprowadza*.',
      { pair: 'wyprowadzić się' }
    ),
    verb('żegnać się', 'прощаться', 'to say goodbye', 'Wszyscy *żegnają się* ze mną od rana.', {
      pair: 'pożegnać się',
    }),
    verb('unikać', 'избегать', 'to avoid', 'Temat wykładu: „Jak *unikać* nieporozumień”.', {
      pair: 'uniknąć',
    }),
    verb('żartować', 'шутить', 'to joke', 'Pan *żartuje*, prawda?', { pair: 'zażartować' }),
    other('poważny', 'серьёзный', 'serious', 'Prawdę! Że pan Rudek ma *poważną* operację!', {
      also: ['poważna', 'poważne'],
    }),
    noun(
      'zasada',
      'правило, принцип',
      'a principle',
      'Nie chodzi mi o pieniądze, tylko o *zasady*.'
    ),
    verb(
      'upewnić się',
      'убедиться, уточнить',
      'to make sure',
      'Chcę *się upewnić*, czy dobrze zrozumiałem.',
      { pair: 'upewniać się' }
    ),
  ],
  [
    verb(
      'przełożyć',
      'перенести на другой день',
      'to reschedule',
      'Musimy *przełożyć* mój koncert.',
      {
        pair: 'przekładać',
        about: 'przełożyć z… na…',
        also: ['przenieść', 'przesunąć'],
        like: ['przesunąć'],
      }
    ),
    verb(
      'odwołać',
      'отменить',
      'to cancel',
      'Bociana straciła głos, więc musieli *odwołać* koncert.',
      { pair: 'odwoływać' }
    ),
    verb(
      'przesunąć',
      'сдвинуть по времени',
      'to move to a different time',
      'Mam wizytę o dziesiątej, ale muszę ją *przesunąć* o dwie godziny.',
      { pair: 'przesuwać', about: 'przesunąć o', also: ['przełożyć', 'przenieść'] }
    ),
    other(
      'coś mi wypadło',
      'у меня появилось срочное дело',
      'something’s come up',
      'Nie przyjdę na kolację. *Coś mi wypadło*.',
      { also: ['wypadło mi coś', 'coś mi wyskoczyło'] }
    ),
    other('aktualny', 'в силе, актуальный', 'still on, valid', 'Niedziela jest dalej *aktualna*?', {
      about: 'aktualne',
      also: ['aktualne', 'aktualna'],
    }),
    noun(
      'inny termin',
      'другая дата или время',
      'another date or time',
      'Ta godzina mi nie pasuje. Jest *inny termin*?',
      { also: ['inna data'] }
    ),
    noun('plakat', 'плакат, афиша', 'a poster', 'Teodorze, nowe *plakaty*!', { also: ['afisz'] }),
    noun('mecz', 'матч', 'a match', 'W sobotę jest *mecz*. Kto wtedy przyjdzie do opery?', {
      like: ['turniej'],
    }),
    verb('wyrzucić', 'выбросить', 'to throw away', '*Wyrzuciłem*. Wszystkie. Zasłaniały mi okno.', {
      pair: 'wyrzucać',
      also: ['wywalić'],
    }),
    verb('zasłaniać', 'загораживать', 'to block the view', '*Zasłaniały* mi okno.', {
      pair: 'zasłonić',
      also: ['przysłaniać'],
    }),
    noun('wizyta', 'приём, визит', 'an appointment', 'Pani *wizyta* w piątek jest nieaktualna.'),
    noun(
      'oferta',
      'коммерческое предложение',
      'a commercial offer',
      'Ta *oferta* jest już nieaktualna.'
    ),
    verb(
      'zapisać się',
      'записаться',
      'to sign up',
      'Halo, tu Szarlotka! *Zapisałam się* na wszystko!',
      { pair: 'zapisywać się' }
    ),
    other('nieaktualny', 'уже не в силе', 'no longer valid', 'Ten termin jest już *nieaktualny*.', {
      also: ['nieaktualna', 'nieaktualne'],
    }),
    noun(
      'kwadrans',
      'четверть часа',
      'a quarter of an hour',
      'Kurs punktualności przesuwamy o *kwadrans*.'
    ),
    noun('szachy', 'шахматы', 'chess', 'Taniec, *szachy* i pływanie.'),
    verb('wyschnąć', 'высохнуть', 'to dry off', 'Bo muszę *wyschnąć*.', {
      pair: 'schnąć',
      like: ['schnąć'],
    }),
    verb(
      'zauważyć',
      'заметить',
      'to notice',
      'Kto nie *zauważy* zmiany, będzie ćwiczył w glinie.',
      { pair: 'zauważać' }
    ),
    other('samotny', 'одинокий', 'lonely', 'Spotkanie klubu *samotnych* jest odwołane.', {
      also: ['samotna', 'samotne'],
    }),
  ],
  [
    other(
      'chętnie bym',
      'я бы с радостью',
      'I’d love to',
      '*Chętnie bym* poszedł na ten film, ale mam zebranie.',
      {
        about: 'chętnie bym…, ale',
        also: ['z chęcią bym', 'z przyjemnością bym', 'bardzo chętnie bym'],
      }
    ),
    other('niestety', 'к сожалению', 'unfortunately', '*Niestety* moje futro schnie trzy dni.'),
    other(
      'innym razem',
      'в другой раз',
      'another time',
      'Może *innym razem*. Na przykład w lipcu.',
      { about: 'może innym razem', also: ['kiedy indziej', 'przy innej okazji'] }
    ),
    noun('plany', 'планы', 'plans', 'Chętnie bym poszła, ale mam już *plany*.', {
      about: 'mam już plany',
    }),
    other(
      'dzięki, że',
      'спасибо, что',
      'thanks for doing something',
      '*Dzięki, że* o mnie pomyślałeś.',
      { also: ['dziękuję, że', 'dzięki za to, że', 'dziękuję za to, że'] }
    ),
    other(
      'ominie mnie',
      'пройдёт без меня, я пропущу',
      'I’ll miss out on',
      'Jestem chory. *Ominie mnie* cały turniej!',
      { also: ['mnie ominie'] }
    ),
    noun(
      'wymówka',
      'отговорка',
      'an excuse',
      'Dziś czytam najgorsze *wymówki* naszych słuchaczy.',
      { also: ['wykręt'] }
    ),
    verb('odmawiać', 'отказываться', 'to say no', 'Halo! Ja nigdy nie *odmawiam*!', {
      pair: 'odmówić',
    }),
    verb('obrażać się', 'обижаться', 'to take offence', '*Obrażasz się* na mnie?', {
      pair: 'obrazić się',
    }),
    verb('schnąć', 'сохнуть', 'to dry', 'Niestety moje futro *schnie* trzy dni.', {
      pair: 'wyschnąć',
    }),
    noun('suszarka', 'фен', 'a hairdryer', 'Mam *suszarkę*!', { also: ['suszarka do włosów'] }),
    noun('cisza', 'тишина', 'silence', 'Nareszcie *cisza*. Cudownie.'),
    noun('turniej', 'турнир', 'a tournament', 'Jestem chory. Ominie mnie cały *turniej*!'),
    other(
      'nie dam rady',
      'я не смогу',
      'I won’t be able to',
      'Dziękuję za zaproszenie, ale *nie dam rady* przyjść.',
      { also: ['nie będę mógł', 'nie będę mogła'] }
    ),
    verb('przydać się', 'пригодиться', 'to come in handy', 'Włosy jeszcze mi *się przydadzą*.', {
      pair: 'przydawać się',
    }),
    noun(
      'ślub',
      'церемония бракосочетания',
      'a wedding ceremony',
      'Niestety nie dam rady przyjść na *ślub*.'
    ),
    other('na żywo', 'в прямом эфире', 'live', 'Szarlotko… Jesteśmy *na żywo*.'),
    other(
      'naraz',
      'одновременно',
      'at the same time',
      'W sobotę byłam na trzech urodzinach *naraz*!',
      { also: ['jednocześnie', 'równocześnie', 'w tym samym czasie'] }
    ),
    noun('zaproszenie', 'приглашение', 'an invitation', 'Dziękuję za *zaproszenie*!'),
    noun('urlop', 'отпуск', 'time off work', 'Karolina ma już *urlop*.'),
  ],
];
