import type { Words } from '../../../concert/words.ts';
import { match, meaning, reply, scene, tiles, write, type Debut } from '../../author.ts';

/** Nobody in the professor’s book club has read the book, so the meeting keeps moving. */
export const debut: Debut = {
  title: ['Девятьсот страниц', 'Nine hundred pages'],
  goal: [
    'Договорись о новом дне, когда старый никому не подходит.',
    'Agree on a new date when the old one suits nobody.',
  ],
  listening: { first: [2, 9], again: [4, 9] },
  tasks: [
    meaning(
      'Czego chciał Dzejson?',
      {
        lines: [
          [
            'karolina',
            'Profesor przełożył spotkanie klubu książki o tydzień. Mamy więcej czasu na czytanie!',
          ],
          ['dzejson', 'Szkoda, że go nie odwołał.'],
        ],
      },
      'odwołał',
      [
        'Żeby spotkania w ogóle nie było.',
        'Żeby spotkanie było wcześniej.',
        'Żeby spotkanie trwało tylko chwilę.',
      ],
      0,
      [
        'О чём мечтает тот, кто книгу и не открывал?',
        'What does somebody dream of who hasn’t even opened the book?',
      ],
      [
        'Przełożyć – встреча будет позже, odwołać – не будет вовсе. Szkoda, że nie… выдаёт тайную надежду.',
        'Przełożyć: it’ll be later. Odwołać: it won’t be at all. Szkoda, że nie… shows what he was hoping for.',
      ]
    ),
    meaning(
      'Jak Karolina tłumaczy się na początku rozmowy?',
      {
        lines: [
          [
            'professor',
            'Pani Karolino, widzimy się w czwartek? Książka ma tylko dziewięćset stron.',
          ],
          [
            'karolina',
            'Niestety coś mi wypadło, panie profesorze. Da się przesunąć spotkanie o tydzień? Albo o osiemset stron?',
          ],
        ],
      },
      'coś mi wypadło',
      ['Nie zdążyła skończyć książki.', 'Musi coś załatwić.', 'Pomyliła datę spotkania.'],
      1,
      [
        'Вслушайся в первую фразу Каролины, ещё до просьбы перенести встречу.',
        'Listen to Karolina’s first sentence, before she asks to move the meeting.',
      ],
      [
        'Coś mi wypadło – «у меня возникло дело». На непрочитанные страницы Каролина намекает только в конце.',
        'Coś mi wypadło means “something’s come up”. Karolina only hints at the unread pages at the end.',
      ]
    ),
    tiles(
      [
        'Мне нужно не другое время, а другая книга.',
        'I don’t need another date, I need another book.',
      ],
      [
        'Nie potrzebuję innego terminu, tylko innej książki.',
        'Potrzebuję nie innego terminu, tylko innej książki.',
        'Nie innego terminu potrzebuję, tylko innej książki.',
        'Potrzebuję innej książki, nie innego terminu.',
        'Innej książki potrzebuję, nie innego terminu.',
      ],
      'inną książkę termin',
      [
        'Potrzebować требует «чего?». А вместо русского «а» после отрицания стоит другое слово.',
        'Potrzebować takes the genitive. And after nie…, “but” has a word of its own.',
      ],
      [
        'Nie…, tylko… – «не…, а…». После potrzebować всегда родительный, и с nie, и без него: innego terminu, innej książki.',
        'Nie…, tylko… is “not…, but…”. Potrzebować takes the genitive with or without nie: innego terminu, innej książki.',
      ]
    ),
    meaning(
      'Kiedy będzie spotkanie?',
      {
        lines: [
          [
            'professor',
            'Ponieważ czwartek nikomu nie pasuje, proponuję sobotę. A jeśli ktoś nie będzie mógł, spotkamy się dzień później, bo w niedzielę nikt nie pracuje.',
          ],
          ['narrator', 'Godzinę później na drzwiach wisi kartka: „Sobota nieaktualna”.'],
        ],
      },
      'nieaktualna',
      ['W czwartek.', 'W sobotę.', 'W niedzielę.'],
      2,
      [
        'У профессора два плана. Какой из них только что отпал?',
        'The professor has two plans. Which one has just gone?',
      ],
      [
        'Nieaktualna – «уже не в силе», остаётся план Б: dzień później. Jeśli ktoś nie będzie mógł – «если кто-то не сможет».',
        'Nieaktualna: Saturday is off, so it’s plan B, dzień później. After jeśli Polish uses the future: jeśli ktoś nie będzie mógł.',
      ]
    ),
    match(
      [
        ['o tydzień', 'на неделю раньше или позже', 'by a week'],
        ['na tydzień', 'на неделю, сроком', 'for a week'],
        ['za tydzień', 'через неделю', 'a week from now'],
        ['co tydzień', 'каждую неделю', 'every week'],
        ['tydzień temu', 'неделю назад', 'a week ago'],
      ],
      [
        'Неделя везде одна, и решают маленькие слова.',
        'It’s a week every time, and only the little words differ.',
      ],
      [
        'Przesunąć o tydzień, но wyjechać na tydzień: по-русски оба раза «на неделю», по-польски предлоги разные.',
        'Przesunąć o tydzień: to move it by a week. Wyjechać na tydzień: to go away for a week.',
      ]
    ),
    tiles(
      [
        'Встречу перенесли уже в третий раз.',
        'They’ve already moved the meeting for the third time.',
      ],
      [
        'Spotkanie przełożyli już po raz trzeci.',
        'Spotkanie przełożyli już trzeci raz.',
        'Przełożyli spotkanie już po raz trzeci.',
        'Przełożyli spotkanie już trzeci raz.',
        'Spotkanie już po raz trzeci przełożyli.',
        'Spotkanie już trzeci raz przełożyli.',
        'Już po raz trzeci przełożyli spotkanie.',
        'Już trzeci raz przełożyli spotkanie.',
        'Już po raz trzeci spotkanie przełożyli.',
        'Już trzeci raz spotkanie przełożyli.',
        'Przełożyli już po raz trzeci spotkanie.',
        'Przełożyli już trzeci raz spotkanie.',
      ],
      'w razem odwołali',
      ['Предлог «в» здесь не понадобится.', 'You can say it with po or without any preposition.'],
      [
        'Po raz trzeci или просто trzeci raz, но без w. Перенести – przełożyć, а odwołać – отменить.',
        'Po raz trzeci, or simply trzeci raz. If they’d cancelled it, it would be odwołali.',
      ]
    ),
    meaning(
      'Kto podaje konkretny powód?',
      {
        lines: [
          ['professor', 'Czy niedziela państwu pasuje?'],
          ['karolina', 'Niestety znowu coś mi wypadło.'],
          ['dzejson', 'Mnie nic nie wypadło. Jestem na stronie czwartej.'],
        ],
      },
      'coś mi wypadło',
      ['Karolina', 'Dzejson', 'Oboje'],
      1,
      [
        'После чьих слов профессору не о чем больше спрашивать?',
        'Whose answer leaves the professor with nothing to ask?',
      ],
      [
        'Coś mi wypadło – причина без причины, и расспрашивать не принято. Джейсон честен: впереди ещё 896 страниц.',
        'Coś mi wypadło is a reason without a reason, and it’s rude to ask further. Dzejson is honest: he has 896 pages to go.',
      ]
    ),
    reply(
      ['Предложи сдвинуть встречу на месяц.', 'Suggest moving the meeting by a month.'],
      [['professor', 'Doskonale państwa rozumiem. O ile przesuwamy spotkanie?']],
      [
        'Przesuńmy spotkanie o miesiąc.',
        'Przesuńmy je o miesiąc.',
        'Przesuńmy to o miesiąc.',
        'Przesuńmy to spotkanie o miesiąc.',
        'Przesuńmy o miesiąc.',
        'Może przesuniemy spotkanie o miesiąc?',
        'Może przesuniemy je o miesiąc?',
        'Może przesuńmy spotkanie o miesiąc.',
        'Może przesuńmy je o miesiąc.',
        'Możemy przesunąć spotkanie o miesiąc?',
        'Możemy je przesunąć o miesiąc?',
        'Czy możemy przesunąć spotkanie o miesiąc?',
        'Proponuję przesunąć spotkanie o miesiąc.',
        'Proponuję przesunąć je o miesiąc.',
        'Proponuję, żebyśmy przesunęli spotkanie o miesiąc.',
        'Proponuję o miesiąc.',
        'Przesuwamy spotkanie o miesiąc.',
        'Przesuniemy spotkanie o miesiąc.',
        'Przełóżmy spotkanie o miesiąc.',
        'Przełóżmy je o miesiąc.',
        'Może przełożymy spotkanie o miesiąc?',
        'Proponuję przełożyć spotkanie o miesiąc.',
        'Może o miesiąc?',
        'Najlepiej o miesiąc.',
        'O miesiąc.',
      ],
      [
        'Предлог профессор уже подсказал: o ile?',
        'The professor has already given you the preposition: o ile?',
      ],
      [
        'Przesunąć o miesiąc – сдвинуть на месяц. Na miesiąc – «сроком на месяц», как отпуск.',
        'O miesiąc is by a month. Na miesiąc is for a month, like a long holiday.',
      ]
    ),
    scene(
      'Co profesor mówi o swojej książce?',
      {
        lines: [
          ['dzejson', 'Po co czekać miesiąc? Przecież ta książka jest nudna!'],
          [
            'professor',
            'Szkoda, że pan tak uważa. Książka, którą wybrałem, nie jest może najkrótsza, ale pisałem ją jedenaście lat.',
          ],
        ],
      },
      [
        'Pisał ją przez jedenaście lat.',
        'Wydał ją jedenaście lat temu.',
        'Zaczął ją pisać jedenaście lat temu.',
      ],
      0,
      [
        'Одиннадцать лет – срок работы или время, прошедшее с какого-то события?',
        'Do the eleven years describe how long the work took or how long ago something happened?',
      ],
      [
        'Pisałem ją jedenaście lat – «я писал её одиннадцать лет». В значении «одиннадцать лет назад» в конце стояло бы temu.',
        'Pisałem ją jedenaście lat means “I spent eleven years writing it”. For “eleven years ago” you’d hear temu at the end.',
      ]
    ),
    write(
      [
        'Успокой профессора: отменять встречу не надо, хватит её перенести. Предложи когда и скажи доброе слово о его книге.',
        'Cheer the professor up: the meeting needn’t be cancelled, only moved. Say when, and add a kind word about his book.',
      ],
      'Proszę nie odwoływać spotkania, panie profesorze! Przełóżmy je na przyszły miesiąc. Pana książka jest ciekawa, tylko potrzebujemy trochę więcej czasu.',
      'Asks the professor not to cancel the meeting, suggests a new date and says something kind about his book.',
      [
        'Proszę nie odwoływać…, przełóżmy… na… И доброе слово: ciekawa, mądra, ważna.',
        'Proszę nie odwoływać…, przełóżmy… na… Then a kind word: ciekawa, mądra, ważna.',
      ],
      [
        'После proszę nie глагол несовершенный: proszę nie odwoływać. Без nie будет proszę odwołać.',
        'After proszę nie the verb is imperfective: proszę nie odwoływać. Without nie it’s proszę odwołać.',
      ],
      [['professor', 'To może po prostu odwołam spotkanie i nie będę państwa męczyć.']]
    ),
  ],
};

export const words: Words = {
  chciał: ['хотел', 'wanted'],
  czytanie: ['чтение', 'reading'],
  doskonale: ['прекрасно', 'perfectly well'],
  dziewięćset: ['девятьсот', 'nine hundred'],
  'dzień później': ['на день позже', 'a day later'],
  jedenaście: ['одиннадцать', 'eleven'],
  'klubu książki': ['книжного клуба', 'the book club'],
  książka: ['книга', 'book'],
  miesiąc: ['месяц', 'a month'],
  'jeśli ktoś nie będzie mógł': ['если кто-то не сможет', 'if somebody can’t'],
  męczyć: ['мучить', 'bother'],
  'na początku rozmowy': ['в начале разговора', 'at the start of the conversation'],
  'na stronie czwartej': ['на четвёртой странице', 'on page four'],
  najkrótsza: ['самая короткая', 'the shortest'],
  'nie jest może': ['возможно, не', 'may not be'],
  nudna: ['скучная', 'boring'],
  odwołam: ['отменю', 'I’ll cancel'],
  osiemset: ['восемьсот', 'eight hundred'],
  państwu: ['вам', 'you all'],
  pisałem: ['я писал', 'I was writing'],
  'podaje konkretny powód': ['называет конкретную причину', 'gives a specific reason'],
  proponuję: ['предлагаю', 'I suggest'],
  przełożył: ['перенёс', 'has moved'],
  stron: ['страниц', 'pages'],
  'szkoda, że': ['жаль, что', 'it’s a pity that'],
  'swojej książce': ['своей книге', 'his book'],
  'tłumaczy się': ['оправдывается', 'explains herself'],
  uważa: ['считает', 'thinks'],
  wybrałem: ['я выбрал', 'I chose'],
};
