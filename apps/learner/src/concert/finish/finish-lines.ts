import type { Mood } from './finish-facts.ts';
import type { Actor } from '../schema.ts';

/** What a host says at the end, with its Russian and its English translation. */
export type Saying = readonly [pl: string, ru: string, en: string];
export const moods: Mood[] = ['clean', 'good', 'rough', 'talk'];

/**
 * After a hard lesson nobody is blamed. No line tells whether the learner is a he or a she. Only
 * the proverb about Kraków needs more than one line on a phone.
 */
export const headlines: Record<Actor, Record<Mood, Saying[]>> = {
  karolina: {
    clean: [
      ['Zero wpadek! To jest hit!', 'Ни одной накладки! Это хит!', 'Not one blooper! It’s a hit!'],
      ['Czysto! Nadajemy na żywo!', 'Чисто! Выходим в прямой эфир!', 'Flawless! We’re going live!'],
      ['To będzie audycja roku!', 'Это будет эфир года!', 'This will be the show of the year!'],
    ],
    good: [
      ['To była audycja!', 'Вот это был эфир!', 'Now that was a show!'],
      ['Słuchacze chcą więcej!', 'Слушатели хотят ещё!', 'The listeners want more!'],
      [
        'Fajnie wyszło. Gramy dalej!',
        'Здорово получилось. Играем дальше!',
        'That went well. The show goes on!',
      ],
    ],
    rough: [
      [
        'Każda audycja ma wpadki!',
        'Накладки бывают в любом эфире!',
        'Every show has its bloopers!',
      ],
      ['Naprawimy to w montażu!', 'Исправим на монтаже!', 'We’ll fix it in the edit!'],
      [
        'Luzik! Jutro druga próba!',
        'Спокойно! Завтра вторая попытка!',
        'No stress! Second take tomorrow!',
      ],
    ],
    talk: [
      ['Świetnie się gadało!', 'Отлично поболтали!', 'That was a great chat!'],
      ['Musimy to powtórzyć!', 'Надо будет повторить!', 'We have to do this again!'],
    ],
  },
  teodor: {
    clean: [
      ['Same kąty proste!', 'Сплошь прямые углы!', 'Nothing but right angles!'],
      ['Projekt bez poprawek!', 'Проект без единой правки!', 'Not one correction in the plans!'],
      [
        'Na tym stanie cały dom!',
        'На этом можно построить дом!',
        'You could build a house on this!',
      ],
    ],
    good: [
      [
        'Solidna konstrukcja. Stoi!',
        'Прочная конструкция. Стоит!',
        'Solid construction. It stands!',
      ],
      ['Mury rosną równo!', 'Стены растут ровно!', 'The walls are going up straight!'],
      ['Dobry plan, dobra robota.', 'Хороший план, хорошая работа.', 'A good plan, a good job.'],
    ],
    rough: [
      [
        'Nie od razu Kraków zbudowano!',
        'Не сразу и Краков построили!',
        'Kraków wasn’t built in a day!',
      ],
      ['Każdy plan ma poprawki.', 'В каждом плане есть правки.', 'Every plan has its corrections.'],
      ['Spokojnie, wyrównamy!', 'Спокойно, выровняем!', 'Easy, we’ll straighten it out!'],
    ],
    talk: [
      ['Dobra rozmowa. Notuję!', 'Хороший разговор. Записываю!', 'A good talk. I’m taking notes!'],
      ['Miło się rozmawiało!', 'Было приятно поговорить!', 'It was nice talking to you!'],
    ],
  },
  rudek: {
    clean: [
      [
        'No proszę. Bezbłędnie.',
        'Ну надо же. Ни одной ошибки.',
        'Well, well. Not a single mistake.',
      ],
      [
        'Nie ma się czego czepić.',
        'Придраться не к чему.',
        'I can’t find anything to complain about.',
      ],
      ['Brawo. Kawa mi wystygła.', 'Браво. У меня аж кофе остыл.', 'Bravo. My coffee’s gone cold.'],
    ],
    good: [
      ['Całkiem, całkiem.', 'Очень даже неплохо.', 'Not bad at all.'],
      ['Dobra robota. Teraz kawa.', 'Хорошая работа. Теперь кофе.', 'Good work. Coffee time.'],
      ['Nieźle. Można usiąść.', 'Неплохо. Можно присесть.', 'Not bad. Now we can sit down.'],
    ],
    rough: [
      ['Pierwsze koty za płoty.', 'Лиха беда начало.', 'The hardest part is behind us.'],
      ['Bez nerwów. Mamy czas.', 'Без нервов. Время есть.', 'No need to worry. We’ve got time.'],
      [
        'Trudne było. Czas na kawę.',
        'Было трудно. Пора пить кофе.',
        'That was hard. Time for coffee.',
      ],
    ],
    talk: [
      ['No, to pogadaliśmy.', 'Ну вот и поговорили.', 'Well, we’ve had our chat.'],
      ['Miło było. Naprawdę.', 'Приятно было. Правда.', 'That was nice. Really.'],
    ],
  },
  professor: {
    clean: [
      ['Celująco! Szóstka z plusem!', 'Блестяще! Пять с плюсом!', 'Outstanding! A-plus!'],
      ['Prosto do podręcznika!', 'Прямо в учебник!', 'Straight into the textbook!'],
      ['Bezbłędnie! Biję brawo!', 'Безупречно! Аплодирую!', 'Flawless! You have my applause!'],
    ],
    good: [
      ['Piątka do dziennika!', 'Пятёрка в журнал!', 'A top mark for the register!'],
      ['Postępy widać od razu!', 'Успехи видны сразу!', 'The progress is plain to see!'],
      ['Nawet książki są dumne!', 'Даже книги гордятся!', 'Even the books are proud!'],
    ],
    rough: [
      ['Uczymy się na błędach!', 'На ошибках учатся!', 'Mistakes are how we learn!'],
      [
        'Trudny rozdział. Wrócimy!',
        'Трудная глава. Мы к ней вернёмся!',
        'A hard chapter. We’ll be back!',
      ],
      ['Einstein też się mylił!', 'Эйнштейн тоже ошибался!', 'Einstein made mistakes too!'],
    ],
    talk: [
      ['Cóż za ciekawa rozmowa!', 'Какой интересный разговор!', 'What an interesting talk!'],
      ['Dziękuję za rozmowę!', 'Спасибо за разговор!', 'Thank you for the talk!'],
    ],
  },
  szarlotka: {
    clean: [
      ['Same asy! Wygrana!', 'Одни эйсы! Победа!', 'Nothing but aces! We won!'],
      [
        'Palce lizać! Jak u babci!',
        'Пальчики оближешь! Как у бабушки!',
        'Finger-licking good! Just like Grandma’s!',
      ],
      ['Nic się nie przypaliło!', 'Ничего не подгорело!', 'Nothing got burnt!'],
    ],
    good: [
      ['Hurra! Prosto z pieca!', 'Ура! Прямо из печи!', 'Hooray! Fresh from the oven!'],
      ['Ale mecz! I to wygrany!', 'Вот это матч! И победа наша!', 'What a match! And we won!'],
      ['Mniam! Pachnie sukcesem!', 'Ням! Пахнет успехом!', 'Yum! It smells of success!'],
    ],
    rough: [
      ['Nic się nie stało! Gramy!', 'Ничего страшного! Играем!', 'No harm done! Play on!'],
      ['Jutro upieczemy lepsze!', 'Завтра испечём ещё лучше!', 'Tomorrow we’ll bake a better one!'],
      [
        'Jutro rewanż! Biorę piłkę!',
        'Завтра реванш! Мяч беру!',
        'Rematch tomorrow! I’ll bring the ball!',
      ],
    ],
    talk: [
      ['Ale fajnie się gadało!', 'Как здорово мы поболтали!', 'That was such a fun chat!'],
      [
        'Zadzwonię jutro! I pojutrze!',
        'Завтра ещё позвоню! И послезавтра!',
        'I’ll call tomorrow! And the day after!',
      ],
    ],
  },
  bociana: {
    clean: [
      ['Owacja na stojąco!', 'Овация стоя!', 'A standing ovation!'],
      ['Ani jednej fałszywej nuty!', 'Ни одной фальшивой ноты!', 'Not one false note!'],
      ['Bis! Kwiaty na scenę!', 'Бис! Цветы на сцену!', 'Encore! Flowers to the stage!'],
    ],
    good: [
      [
        'Brawo! Publiczność szaleje!',
        'Браво! Публика в восторге!',
        'Bravo! The audience is going wild!',
      ],
      [
        'Co za głos! Co za premiera!',
        'Какой голос! Какая премьера!',
        'What a voice! What a premiere!',
      ],
      ['Kłaniamy się! Kurtyna!', 'Поклон! Занавес!', 'Take a bow! Curtain!'],
    ],
    rough: [
      ['To była dopiero próba!', 'Это была только репетиция!', 'That was only a rehearsal!'],
      ['Nawet diwy fałszują!', 'Даже дивы фальшивят!', 'Even divas sing off key!'],
      [
        'Wielka rola, wiele prób!',
        'Большая роль, много репетиций!',
        'A great role, many rehearsals!',
      ],
    ],
    talk: [
      ['Cóż za duet!', 'Какой дуэт!', 'What a duet!'],
      ['Rozmowa godna opery!', 'Разговор, достойный оперы!', 'A talk worthy of the opera!'],
    ],
  },
  dzejson: {
    clean: [
      [
        'Forma życia! Zero błędów!',
        'Лучшая форма! Ноль ошибок!',
        'The shape of a lifetime! Zero mistakes!',
      ],
      ['Cała seria bez pudła!', 'Весь подход без промаха!', 'A whole set without a miss!'],
      ['Mistrzostwo świata! Serio!', 'Чемпионский уровень! Серьёзно!', 'World class! Seriously!'],
    ],
    good: [
      ['Mocny trening! Piona!', 'Мощная тренировка! Дай пять!', 'Strong workout! High five!'],
      [
        'Dobra seria! Mięśnie rosną!',
        'Хороший подход! Мышцы растут!',
        'Good set! Those muscles are growing!',
      ],
      [
        'Jest progres! Lecimy dalej!',
        'Есть прогресс! Погнали дальше!',
        'That’s progress! Let’s keep going!',
      ],
    ],
    rough: [
      [
        'Zakwasy? Znaczy, że działa!',
        'Мышцы болят? Значит, работает!',
        'Sore muscles? That means it’s working!',
      ],
      [
        'Duży ciężar! Jutro lżej.',
        'Большой вес! Завтра будет легче.',
        'A heavy weight! Lighter tomorrow.',
      ],
      ['Ciężko, ale walczymy!', 'Тяжело, но мы не сдаёмся!', 'Tough, but we fight on!'],
    ],
    talk: [
      ['Dobra gadka! Na razie!', 'Классно поболтали! Пока!', 'Good talk! See you!'],
      ['Spoko się gadało!', 'Круто поболтали!', 'That was a cool chat!'],
    ],
  },
};

/** Something else than what was said the last time. */
export function headline(
  actor: Actor,
  mood: Mood,
  last: string | undefined,
  random: () => number = Math.random
): Saying {
  const lines = headlines[actor][mood].filter(([pl]) => pl !== last);
  return lines[Math.floor(random() * lines.length)];
}
