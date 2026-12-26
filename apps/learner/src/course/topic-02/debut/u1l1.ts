import type { Words } from '../../../concert/words.ts';
import { match, meaning, reply, scene, tiles, write, type Debut } from '../../author.ts';

/** Szarlotka puts a wardrobe together from the inside, and one floor too early. */
export const debut: Debut = {
  title: ['Кто в шкафу?', 'Who’s in the wardrobe?'],
  goal: [
    'Объясни, что сделать сначала, а что потом: zanim.',
    'Explain what has to be done first: zanim.',
  ],
  listening: { first: [4, 8], again: [1, 7] },
  tasks: [
    meaning(
      'Gdzie Szarlotka ma złożyć szafę?',
      {
        lines: [
          ['teodor', 'Szarlotko, zanim złożysz szafę, wnieś wszystkie części na drugie piętro.'],
        ],
      },
      'zanim',
      ['Na dole, przy wejściu.', 'Na drugim piętrze.', 'Po drodze, na schodach.'],
      1,
      ['Что раньше: лестница или сборка?', 'Which comes first: the stairs or the screws?'],
      [
        'Zanim – «прежде чем»: сначала детали едут наверх, потом собирают шкаф. Drugie piętro – наш третий этаж: первый называется parter.',
        'Zanim is “before”: first the parts go upstairs, and only then does she put them together. Drugie piętro is the second floor, counted the British way.',
      ]
    ),
    meaning(
      'Gdzie jest teraz Szarlotka?',
      {
        lines: [
          ['narrator', 'Godzinę później Szarlotka dzwoni do Teodora.'],
          [
            'szarlotka',
            'Szafa stoi! Jest tylko jeden problem. Przykręciłam drzwi, zanim z niej wyszłam.',
          ],
        ],
      },
      'zanim',
      ['W szafie.', 'Przed szafą.', 'Za szafą.'],
      0,
      [
        'Что случилось раньше: двери встали на место или она вышла?',
        'Which happened first: the doors going on or Szarlotka coming out?',
      ],
      [
        'Przykręciłam drzwi, zanim wyszłam: сначала двери, потом выход. Вернее, уже никакого выхода.',
        'Przykręciłam drzwi, zanim wyszłam: first the doors, then the way out. Or rather, no way out at all.',
      ]
    ),
    tiles(
      [
        'Прежде чем что-то прикрутить, проверь, кто внутри.',
        'Before you screw anything on, check who’s inside.',
      ],
      [
        'Zanim coś przykręcisz, sprawdź, kto jest w środku.',
        'Zanim przykręcisz coś, sprawdź, kto jest w środku.',
        'Zanim coś przykręcisz, sprawdź, kto w środku jest.',
        'Zanim coś przykręcisz, sprawdź, kto w środku.',
        'Sprawdź, kto jest w środku, zanim coś przykręcisz.',
        'Sprawdź, kto jest w środku, zanim przykręcisz coś.',
        'Sprawdź, kto w środku jest, zanim coś przykręcisz.',
        'Sprawdź, kto w środku, zanim coś przykręcisz.',
      ],
      'przykręcić nic środek',
      [
        '«Прикрутить» здесь не инфинитив: по-польски надо сказать, кто прикручивает.',
        'This “anything” isn’t negative. And the verb has to show who’s holding the screwdriver.',
      ],
      [
        'После zanim инфинитива не бывает: zanim przykręcisz. А «внутри» – w środku.',
        'Zanim takes a verb that shows who acts: przykręcisz. “Anything” is coś here, since nic only goes with nie.',
      ]
    ),
    scene(
      'Czego Teodor poszuka najpierw?',
      {
        lines: [
          [
            'teodor',
            'Spokojnie. Zanim odkręcę drzwi, muszę znaleźć śrubokręt. A zanim go znajdę, muszę znaleźć niebieskie pudełko, w którym leży.',
          ],
          ['szarlotka', 'Niebieskie? Ojej! Chyba na nim siedzę!'],
        ],
      },
      ['Drzwi.', 'Śrubokręta.', 'Pudełka.'],
      2,
      [
        'Раскручивай с конца: без чего не найти отвёртку?',
        'Work backwards: what does he need before he can have the screwdriver?',
      ],
      [
        'Коробка, отвёртка, двери: порядок обратный тому, что в речи. После zanim часто идёт то, что делают последним.',
        'The box, the screwdriver, the doors: the reverse of what you hear. The part with zanim comes first in the sentence and last in real life.',
      ]
    ),
    match(
      [
        ['zanim', 'прежде чем', 'before (something happens)'],
        ['za nim', 'за ним', 'behind him'],
        ['przed nim', 'перед ним', 'in front of him'],
        ['w środku', 'внутри', 'inside'],
        ['na wszelki wypadek', 'на всякий случай', 'just in case'],
      ],
      [
        'Две строчки звучат одинаково. Разница – в пробеле.',
        'Two of them sound the same. The space makes the difference.',
      ],
      [
        'Zanim слитно – «прежде чем», и дальше глагол. Za nim раздельно – «за ним», и там кто-то стоит.',
        'Zanim in one word is “before” and needs a verb. Za nim in two words is “behind him”.',
      ]
    ),
    meaning(
      'Dlaczego Szarlotka wzięła kanapki?',
      {
        lines: [
          ['narrator', 'Szarlotka dzwoni z zamkniętej szafy.'],
          ['teodor', 'Jestem już w mieszkaniu. Nie ma tu ani ciebie, ani szafy!'],
          ['szarlotka', 'Dziwne. Dobrze, że na wszelki wypadek wzięłam kanapki.'],
        ],
      },
      'na wszelki wypadek',
      ['Bo miała wypadek.', 'Bo mogła zgłodnieć.', 'Bo zaprosiła gości.'],
      1,
      [
        'Когда она их брала, ничего ещё не случилось.',
        'When she packed them, nothing had happened yet.',
      ],
      [
        'Na wszelki wypadek – «на всякий случай»: вдруг проголодаюсь. Несчастного случая не было. Правда, и шкафа почему-то нет.',
        'Na wszelki wypadek is “just in case” she got hungry. There’s been no accident, although wypadek alone would mean one.',
      ]
    ),
    tiles(
      [
        'Открути дверцы шкафа, пока Шарлотка там не заснула!',
        'Take the wardrobe doors off before Szarlotka falls asleep in there!',
      ],
      [
        'Odkręć drzwi szafy, zanim Szarlotka tam zaśnie!',
        'Odkręć drzwi szafy, zanim Szarlotka zaśnie tam!',
        'Odkręć drzwi szafy, zanim tam Szarlotka zaśnie!',
        'Odkręć drzwi szafy, zanim tam zaśnie Szarlotka!',
        'Odkręć drzwi szafy, zanim zaśnie tam Szarlotka!',
        'Drzwi szafy odkręć, zanim Szarlotka tam zaśnie!',
        'Zanim Szarlotka tam zaśnie, odkręć drzwi szafy!',
        'Zanim Szarlotka zaśnie tam, odkręć drzwi szafy!',
        'Zanim tam Szarlotka zaśnie, odkręć drzwi szafy!',
        'Zanim tam zaśnie Szarlotka, odkręć drzwi szafy!',
        'Zanim zaśnie tam Szarlotka, odkręć drzwi szafy!',
        'Zanim Szarlotka tam zaśnie, drzwi szafy odkręć!',
      ],
      'nie zasnęła zakręć',
      [
        'Она ещё не спит. Какое это время по-польски и нужно ли здесь «не»?',
        'She isn’t asleep yet. Which tense does Polish use for that?',
      ],
      [
        '«Пока не заснула» – zanim zaśnie: без nie и в будущем. А od- в odkręcić – это «от-» в «открутить».',
        'Zanim zaśnie is the perfective future, though English says “falls”. Od- undoes what za- or przy- has done: odkręć.',
      ]
    ),
    meaning(
      'Co zdziwiło pana Rudka?',
      {
        lines: [
          ['narrator', 'Drzwi szafy wreszcie się otwierają.'],
          ['rudek', 'Dzień dobry, pani Szarlotko. Zanim zasnąłem, nie miałem szafy.'],
        ],
      },
      'zanim',
      ['Ktoś zabrał jego szafę.', 'Szafa jest pusta.', 'W jego pokoju stoi szafa.'],
      2,
      [
        'Сравни комнату Рудека до сна и после.',
        'Compare Rudek’s room before his nap and after it.',
      ],
      [
        'До сна шкафа у него не было, а теперь есть. Шарлотка так спешила, что остановилась этажом ниже.',
        'He had no wardrobe before his nap, and now he has one. Szarlotka was in such a hurry that she stopped one floor too early.',
      ]
    ),
    reply(
      [
        'Посоветуй ей прочитать инструкцию, прежде чем она начнёт.',
        'Advise her to read the instructions before she starts.',
      ],
      [['szarlotka', 'Jestem wolna! Teraz złożę ci łóżko!']],
      [
        'Zanim zaczniesz, przeczytaj instrukcję.',
        'Przeczytaj instrukcję, zanim zaczniesz.',
        'Zanim zaczniesz, najpierw przeczytaj instrukcję.',
        'Najpierw przeczytaj instrukcję, zanim zaczniesz.',
        'Zanim je złożysz, przeczytaj instrukcję.',
        'Przeczytaj instrukcję, zanim je złożysz.',
        'Zanim złożysz łóżko, przeczytaj instrukcję.',
        'Przeczytaj instrukcję, zanim złożysz łóżko.',
        'Zanim zaczniesz składać, przeczytaj instrukcję.',
        'Przeczytaj instrukcję, zanim zaczniesz składać.',
        'Zanim to zrobisz, przeczytaj instrukcję.',
        'Przeczytaj instrukcję, zanim to zrobisz.',
        'Lepiej przeczytaj instrukcję, zanim zaczniesz.',
        'Zanim zaczniesz, lepiej przeczytaj instrukcję.',
        'Proszę, przeczytaj instrukcję, zanim zaczniesz.',
        'Zanim zaczniesz, przeczytaj, proszę, instrukcję.',
        'Tylko przeczytaj instrukcję, zanim zaczniesz.',
        'Przeczytaj najpierw instrukcję.',
        'Najpierw przeczytaj instrukcję.',
        'Nim zaczniesz, przeczytaj instrukcję.',
        'Przeczytaj instrukcję, nim zaczniesz.',
      ],
      [
        '«Начнёт» после zanim стоит в форме на «ты», как и совет.',
        'After zanim use the ty form of the verb, just as you would in the advice itself.',
      ],
      [
        'Zanim zaczniesz, przeczytaj instrukcję. Можно и наоборот: совет вперёд, zanim в конце.',
        'Zanim zaczniesz, przeczytaj instrukcję, or the other way round. Either half can come first.',
      ]
    ),
    write(
      [
        'Дай Шарлотке два совета: что сделать до того, как она повесит зеркало. Возьми zanim.',
        'Give Szarlotka two pieces of advice: what to do before she hangs the mirror. Use zanim.',
      ],
      'Zanim je powiesisz, sprawdź, czy ściana jest mocna. I na wszelki wypadek poproś kogoś o pomoc.',
      'Tells Szarlotka what to do before she hangs the big mirror, with zanim and a perfective verb at least once. Any sensible advice is fine.',
      [
        'Zanim je powiesisz… А дальше – стена, лестница, помощники.',
        'Zanim je powiesisz… Then think of the wall, the ladder and a helper.',
      ],
      [
        'Zanim + глагол совершенного вида, а рядом совет: sprawdź, zmierz, poproś. И пусть заранее посчитает этажи.',
        'Zanim plus a perfective verb, and the advice next to it: sprawdź, zmierz, poproś. And do tell her to count the floors.',
      ],
      [
        [
          'szarlotka',
          'Jutro sama wieszam lustro Bociany! Ma dwa metry i jest bardzo drogie. Co mam zrobić najpierw?',
        ],
      ]
    ),
  ],
};

export const words: Words = {
  'ani ciebie, ani szafy': ['ни тебя, ни шкафа', 'neither you nor the wardrobe'],
  drogie: ['дорогое', 'expensive'],
  'drzwi szafy': ['дверцы шкафа', 'the wardrobe doors'],
  'godzinę później szarlotka dzwoni': [
    'через час Шарлотка звонит',
    'an hour later Szarlotka calls',
  ],
  'ma złożyć': ['должна собрать', 'is supposed to put together'],
  'na drugie piętro': ['на третий этаж', 'to the second floor'],
  'nie miałem szafy': ['у меня не было шкафа', 'I didn’t have a wardrobe'],
  niebieskie: ['синяя, голубая', 'blue'],
  'niebieskie pudełko': ['синюю коробку', 'the blue box'],
  'odkręcę drzwi': ['откручу дверцы', 'I take the doors off'],
  poszuka: ['будет искать', 'will look for'],
  'szafa stoi': ['шкаф готов', 'the wardrobe is up'],
  'wieszam lustro': ['вешаю зеркало', 'I’m hanging the mirror'],
  wnieś: ['внеси, занеси', 'carry in'],
  wzięła: ['взяла', 'took'],
  wzięłam: ['я взяла', 'I took'],
  zdziwiło: ['удивило', 'surprised'],
  złożysz: ['соберёшь', 'you put together'],
  złożę: ['соберу', 'I’ll put together'],
  łóżko: ['кровать', 'a bed'],
};
