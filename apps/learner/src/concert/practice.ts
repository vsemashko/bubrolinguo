import { bi, type Lang, type Lesson, type Picture, type Task } from './schema.ts';

// These are the ten prerequisites for 04a. They never enter the practice pool.
export const placement: Lesson = {
  id: 'jump',
  kind: 'review',
  actor: 'teodor',
  title: bi('Начать с переноса репетиции', 'Start with rescheduling rehearsal'),
  goal: bi(
    'Правильно ответь на 8 из 10 вопросов, чтобы перейти к разделу 4.',
    'Get 8 of 10 questions right to jump to unit 4.'
  ),
  tasks: [
    {
      id: 'J1',
      kind: 'choice',
      context: 'Mogę dopiero po siedemnastej.',
      prompt: 'Czy 16.30 pasuje?',
      options: ['Tak', 'Nie'],
      correct: [1],
      hint: bi('Обрати внимание на dopiero po.', 'Look at dopiero po.'),
      why: bi(
        'После пяти — это позже 17:00. В 16:30 ещё рано.',
        'After five means later than 17:00. 16:30 is too early.'
      ),
    },
    {
      id: 'J2',
      kind: 'type',
      context: 'Umówmy się na wtorek.',
      prompt: 'W jaki dzień się spotykamy?',
      answers: ['We wtorek', 'Wtorek'],
      hint: bi('Напиши день недели по-польски.', 'Write the day of the week in Polish.'),
      why: bi(
        'Договорились на вторник. О дне встречи говорим we wtorek.',
        'We agreed on Tuesday. Say we wtorek for “on Tuesday”.'
      ),
    },
    {
      id: 'J3',
      kind: 'choice',
      listen: 'O wpół do dziewiątej rano.',
      prompt: 'O której?',
      options: ['8.30', '9.30', '20.30'],
      correct: [0],
      hint: bi(
        'Слушай, до какого часа осталось полчаса.',
        'Listen for the hour that’s half an hour away.'
      ),
      why: bi(
        'Wpół do dziewiątej rano — половина девятого утра.',
        'Wpół do dziewiątej rano means half past eight in the morning.'
      ),
    },
    {
      id: 'J4',
      kind: 'type',
      prompt: 'Wpisz przyimek.',
      context: 'Czekam ___ tramwaj.',
      answers: ['na'],
      hint: bi('Глаголу czekać нужен предлог.', 'Czekać takes a preposition here.'),
      why: bi('Жду трамвай — czekam na tramwaj.', 'Use czekać na for “wait for”.'),
    },
    {
      id: 'J5',
      kind: 'type',
      prompt: 'Wpisz właściwą formę słowa „przystanek”.',
      context: 'Wysiadam na pierwszym ___.',
      answers: ['przystanku'],
      hint: bi('Здесь отвечаем на вопрос gdzie?', 'We’re answering gdzie? (where).'),
      why: bi(
        'Где выхожу? Na pierwszym przystanku — на первой остановке.',
        'Na pierwszym przystanku means “at the first stop”. Use the locative.'
      ),
    },
    {
      id: 'J6',
      kind: 'type',
      prompt: 'O której dojedziesz? Wpisz godzinę cyframi.',
      context: 'Odjazd o 13.10. Podróż trwa kwadrans.',
      answers: ['13.25', '13:25', '1325', '13 25', 'o 13.25', 'o 13:25'],
      hint: bi(
        'Прибавь длительность поездки ко времени отправления.',
        'Add the journey time to the departure time.'
      ),
      why: bi(
        'Kwadrans — четверть часа. В 13:10 выезжаем, в 13:25 приезжаем.',
        'Kwadrans is fifteen minutes. Leaving at 13:10 gets you there at 13:25.'
      ),
    },
    {
      id: 'J7',
      kind: 'type',
      prompt: 'Wpisz właściwą formę słowa „biblioteka”.',
      context: 'Sala jest obok ___.',
      answers: ['biblioteki'],
      hint: bi('Задай вопрос obok czego?', 'Ask obok czego? (next to what).'),
      why: bi(
        'После obok нужен родительный падеж. Рядом с библиотекой — obok biblioteki.',
        'Obok takes the genitive. “Next to the library” is obok biblioteki.'
      ),
    },
    {
      id: 'J8',
      kind: 'type',
      prompt: 'Wpisz właściwą formę słowa „kino”.',
      context: 'Stoję naprzeciwko ___.',
      answers: ['kina'],
      hint: bi('Вспомни форму после naprzeciwko.', 'Think of the case after naprzeciwko.'),
      why: bi(
        'Напротив кинотеатра — naprzeciwko kina. Здесь нужен родительный падеж.',
        'Naprzeciwko takes the genitive. “Opposite the cinema” is naprzeciwko kina.'
      ),
    },
    {
      id: 'J9',
      kind: 'choice',
      listen: 'Wejdź do sali po prawej stronie.',
      prompt: 'Która strona?',
      options: ['Lewa', 'Prawa'],
      correct: [1],
      hint: bi('Прислушайся к слову перед stronie.', 'Listen for the word before stronie.'),
      why: bi('Po prawej stronie — с правой стороны.', 'Po prawej stronie means “on the right”.'),
    },
    {
      id: 'J10',
      kind: 'choice',
      context: 'Próba zaczyna się o 16.00. Dojdziesz o 16.05.',
      prompt: 'Co powiesz?',
      options: ['Zdążę.', 'Spóźnię się.'],
      correct: [1],
      hint: bi('Сравни начало репетиции и время прихода.', 'Compare the start and arrival times.'),
      why: bi(
        'Опоздаешь на пять минут. Spóźnię się — «Я опоздаю».',
        'You’ll arrive five minutes late. Spóźnię się means “I’ll be late”.'
      ),
    },
  ],
};

export const timers: Record<string, number> = {
  rapid: 45,
  match: 60,
  ramp: 75,
  frenzy: 45,
  lightning: 60,
  duel: 60,
};

const vocabulary: [string, Record<Lang, string>, string][] = [
  ['próba', bi('репетиция', 'rehearsal'), 'Próba zaczyna się o szóstej.'],
  ['przystanek', bi('остановка транспорта', 'public transport stop'), 'To mój przystanek.'],
  ['szatnia', bi('гардероб в клубе', 'cloakroom at the club'), 'Gdzie jest szatnia?'],
  ['wejście', bi('вход', 'entrance'), 'Wejście jest po lewej.'],
  ['bilet', bi('билет', 'ticket'), 'Mam już bilet.'],
  ['środa', bi('среда, день недели', 'Wednesday'), 'Dzisiaj jest środa.'],
  ['plecak', bi('рюкзак', 'backpack'), 'To mój plecak.'],
  ['remont', bi('ремонт здания', 'renovation'), 'Remont potrwa miesiąc.'],
  ['objazd', bi('объезд', 'detour'), 'Tu zaczyna się objazd.'],
];
const cards: Task[] = vocabulary.slice(0, 6).map(([word, meaning, example]) => ({
  id: 'word-' + word,
  kind: 'flash',
  prompt: bi('Как это по-польски?', 'Say it in Polish.'),
  context: meaning,
  answers: [word],
  hint: word[0] + '…',
  why: example,
}));
const pictureWords: [Picture, string, string][] = [
  ['bag', 'plecak', 'Kabel jest w plecaku.'],
  ['chair', 'krzesło', 'Podnieś krzesło.'],
  ['bike', 'rower', 'Wrócę rowerem.'],
  ['bus', 'autobus', 'Zdążę na autobus.'],
  ['window', 'okno', 'Zamknij okno.'],
  ['train', 'pociąg', 'Jedziemy pociągiem.'],
];
const pictures: Task[] = pictureWords.map(([picture, word, example]) => ({
  id: 'picture-' + picture,
  kind: 'flash',
  picture,
  answers: [word],
  prompt: bi('Назови по-польски одним словом.', 'Name it in one Polish word.'),
  hint: word[0] + '…',
  why: example,
}));
const matches: Task[] = [0, 3, 6].map((start) => {
  const group = vocabulary.slice(start, start + 3);
  const key = (lang: Lang) =>
    group.map(([word, meaning]) => word + ' · ' + meaning[lang]).join('\n');
  return {
    id: 'match-' + group[0][0],
    kind: 'pairs',
    prompt: bi('Соедини слова с переводом.', 'Match each word to its translation.'),
    pairs: group.map(([word, meaning]) => [word, meaning]),
    hint: group[0][2],
    why: bi(key('ru'), key('en')),
  };
});

const changes: Task[] = [
  {
    id: 'friday',
    kind: 'choice',
    actor: 'karolina',
    lines: [['karolina', 'Niestety w czwartek pracuję. Pasuje mi piątek.']],
    prompt: bi('Когда может Каролина?', 'When is Karolina available?'),
    options: ['W czwartek.', 'W piątek.', 'W sobotę.'],
    correct: [1],
    hint: bi('Слушай вторую фразу.', 'Listen to the second sentence.'),
    why: bi(
      'В четверг Каролина работает, пятница ей подходит.',
      'Karolina works on Thursday. Friday works for her.'
    ),
  },
  {
    id: 'friday-form',
    kind: 'type',
    context: 'Widzimy się przed ___ (siódma).',
    prompt: bi(
      'Впиши форму порядкового числительного.',
      'Enter the correct form of the ordinal number.'
    ),
    answers: ['siódmą'],
    hint: bi('Вспомни форму после przed.', 'Think of the case after przed.'),
    why: bi(
      'До семи — przed siódmą. Здесь нужен творительный падеж.',
      'Before seven is przed siódmą. Use the instrumental.'
    ),
  },
  {
    id: 'friday-order',
    kind: 'order',
    prompt: bi(
      'Начни с «Widzimy». Одно слово лишнее.',
      'Start with “Widzimy”. There’s one extra word.'
    ),
    context: bi('Увидимся в пятницу до семи.', 'See you on Friday before seven.'),
    words: ['siódmą', 'piątek', 'przed', 'w', 'się', 'Widzimy', 'po'],
    answers: ['Widzimy się w piątek przed siódmą', 'Widzimy się przed siódmą w piątek'],
    hint: bi('Собери отдельно день и время.', 'Build the day and time phrases separately.'),
    why: bi(
      'Пятница — piątek. В пятницу — w piątek. До семи — przed siódmą.',
      'W piątek means “on Friday”. Przed siódmą means “before seven”.'
    ),
  },
];
const school: Task = {
  id: 'from-school',
  kind: 'type',
  context: 'Wracam ___ szkoły.',
  prompt: bi(
    'Я возвращаюсь из школы. Впиши пропущенный предлог.',
    'I’m coming back from school. Enter the missing preposition.'
  ),
  answers: ['ze'],
  hint: bi(
    'Как проще произнести сочетание согласных?',
    'What makes this cluster of consonants easier to say?'
  ),
  why: bi(
    'Перед szkoły, как и перед środy, употребляем ze.',
    'Use ze before szkoły, just as in ze środy.'
  ),
};

const extra = [...cards, ...pictures, ...matches, ...changes, school];
const roundSize = 6;
const combine = (...groups: Task[][]) => [...new Set(groups.flat())].slice(0, roundSize);

/** Keep the day's selection stable on every visit, without mutating the authored path. */
function rotate(tasks: Task[], day: string) {
  if (!tasks.length) return [];
  const start = Array.from(day).reduce(
    (sum, ch) => (sum * 31 + ch.charCodeAt(0)) % tasks.length,
    0
  );
  // Spread the first six picks along the path instead of repeating one whole scene.
  const stride = Math.ceil(tasks.length / roundSize);
  const picks: Task[] = [];
  for (let offset = 0; offset < stride; offset++) {
    for (let i = offset; i < tasks.length; i += stride)
      picks.push(tasks[(start + i) % tasks.length]);
  }
  return picks;
}

export function practiceLessons(
  lessons: Lesson[],
  completed: string[],
  mistakes: string[],
  day: string
): Lesson[] {
  const done = new Set(completed);
  // The final voice note relies on the announcement in 09.08, which is hidden in 09.11.
  const available = lessons.flatMap((l) =>
    l.tasks.filter((t) => !t.branch && t.kind !== 'talk' && t.id !== '09.11')
  );
  const byId = new Map([...available, ...extra].map((t) => [t.id, t]));
  const select = (...ids: string[]) => ids.flatMap((id) => byId.get(id) ?? []);
  const missed = select(...mistakes);
  const familiar = lessons
    .filter((l) => done.has(l.id))
    .flatMap((l) => l.tasks)
    .filter((t) => byId.has(t.id));
  const refresh = rotate(familiar, day);
  const sets: Lesson[] = [];
  if (missed.length) {
    sets.push({
      id: 'mistakes',
      kind: 'review',
      actor: 'professor',
      title: bi('Работа над ошибками', 'Review mistakes'),
      goal: bi(
        'Исправь ответы и попробуй похожие фразы.',
        'Correct your answers and try related phrases.'
      ),
      tasks: combine(missed, [school], changes),
    });
  }
  if (familiar.length) {
    sets.push({
      id: 'review',
      kind: 'review',
      actor: 'karolina',
      title: bi('В другой день', 'A different day'),
      goal: bi(
        'Вернись к пройденному и договорись на пятницу.',
        'Revisit what you learned and make plans for Friday.'
      ),
      tasks: combine(changes, refresh),
    });
  }
  if (lessons.length && done.has(lessons[lessons.length - 1].id) && familiar.length) {
    sets.push({
      id: 'daily',
      kind: 'review',
      actor: 'teodor',
      title: bi('Повторение дня', 'Daily refresh'),
      goal: bi(
        'Сначала трудные места, затем знакомые ситуации.',
        'Start with tricky items, then revisit familiar situations.'
      ),
      tasks: combine(missed, refresh),
    });
  }
  sets.push(
    {
      id: 'words',
      kind: 'words',
      actor: 'szarlotka',
      tasks: cards,
      title: bi('Слова из концерта', 'Concert words'),
      goal: bi('Вспомни шесть слов без вариантов ответа.', 'Recall six words without a word bank.'),
    },
    {
      id: 'listen',
      kind: 'listen',
      actor: 'karolina',
      title: bi('На слух', 'Listening'),
      goal: bi(
        'Различи звуки, пойми объявление и найди вход.',
        'Distinguish sounds, follow an announcement and find the entrance.'
      ),
      tasks: select('02.06', '02.08', '03.11', '04.03', '05.01', '08.01'),
    },
    {
      id: 'speak',
      kind: 'speaking',
      actor: 'bociana',
      title: bi('Разговорная практика', 'Speaking practice'),
      goal: bi(
        'Повтори, дополни фразу и ответь своими словами.',
        'Repeat, complete a sentence and respond in your own words.'
      ),
      tasks: select('01.10', '02.02', '03.09', '05.05', '05.07', '08.09'),
    },
    {
      id: 'rapid',
      kind: 'challenge',
      actor: 'szarlotka',
      title: bi('Успеть на автобус', 'Catch the bus'),
      goal: bi('Быстрый раунд про время и остановки.', 'A quick round on times and stops.'),
      tasks: combine(select('01.04', '02.01', '02.03', '02.05', '07.03'), [
        cards[5],
        cards[4],
        changes[0],
      ]),
    },
    {
      id: 'match',
      kind: 'challenge',
      actor: 'professor',
      tasks: matches,
      title: bi('Найди пару', 'Pair sprint'),
      goal: bi(
        'Соедини три набора слов с переводами.',
        'Match three sets of words to their meanings.'
      ),
    },
    {
      id: 'ramp',
      kind: 'challenge',
      actor: 'teodor',
      tasks: changes,
      title: bi('Шаг за шагом', 'Step it up'),
      goal: bi(
        'Выбери день, впиши форму и собери фразу.',
        'Pick the day, supply the word form and build the sentence.'
      ),
    },
    {
      id: 'frenzy',
      kind: 'challenge',
      actor: 'bociana',
      tasks: pictures,
      title: bi('Что на картинке?', 'Picture sprint'),
      goal: bi(
        'Вспомни названия предметов по картинкам.',
        'Recall the Polish names of the objects you see.'
      ),
    },
    {
      id: 'lightning',
      kind: 'challenge',
      actor: 'rudek',
      title: bi('Блиц', 'Lightning round'),
      goal: bi(
        'Смешанный раунд знакомых слов и фраз.',
        'A mixed round of familiar words and phrases.'
      ),
      tasks: combine(
        refresh.filter((t) => ['choice', 'type', 'order', 'flash'].includes(t.kind) && !t.listen),
        [cards[2], pictures[3], school],
        changes
      ),
    },
    {
      id: 'duel',
      kind: 'challenge',
      actor: 'dzejson',
      title: bi('По очереди', 'Pass and play'),
      goal: bi(
        'Один телефон, два игрока и равное время на те же задания.',
        'Two players share a device and get equal time for the same tasks.'
      ),
      tasks: [cards[1], pictures[4], changes[0], cards[0], school, pictures[1]],
    }
  );
  return sets.filter((l) => l.tasks.length > 0);
}
