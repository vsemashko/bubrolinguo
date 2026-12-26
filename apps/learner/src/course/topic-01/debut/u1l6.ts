import type { Words } from '../../../concert/words.ts';
import { meaning, reply, scene, tiles, write, type Debut } from '../../author.ts';

/** What Pan Rudek has put up beside the sofa. */
const notice =
  'Szanowni Państwo! W związku z kanapą, która od poniedziałku stoi na schodach, uprzejmie informuję, że jest bardzo wygodna. Proszę jej nie ruszać, ponieważ codziennie do dwunastej na niej odpoczywam. Po południu może na niej usiąść każdy, kto umie siedzieć cicho. Głośne rozmowy są zabronione, natomiast kawa jest mile widziana. Jeżeli kanapa koniecznie musi trafić na górę, pasuje mi tylko sobota o piętnastej. Nie ma pośpiechu. Z poważaniem, Rudek';

/** Karolina’s new sofa is stuck on the stairs. It takes four to carry it, and Rudek is lying on it. */
export const debut: Debut = {
  title: ['Диван между этажами', 'A sofa between two floors'],
  goal: ['Найди время, которое подойдёт всем.', 'Find a time that suits everybody.'],
  listening: { first: [2, 9], again: [4, 8] },
  tasks: [
    meaning(
      'Co Teodor obiecuje Karolinie?',
      {
        lines: [
          ['narrator', 'Karolina kupiła kanapę, która utknęła na schodach.'],
          ['karolina', 'Teodorze, pomożesz mi wcisnąć ją do studia?'],
          ['teodor', 'Dziś nie mogę, ale w czwartek cię wcisnę.'],
          ['karolina', 'Nie mnie. Kanapę!'],
        ],
      },
      'wcisnę',
      ['Znajdzie dla niej czas.', 'Wepchnie ją po schodach na górę.', 'Sam wniesie kanapę.'],
      0,
      [
        'Каролина говорит о диване. А Теодор?',
        'Karolina is talking about a sofa. What is Teodor talking about?',
      ],
      [
        'Wcisnąć kanapę – втиснуть диван в дверь, wcisnąć Karolinę – втиснуть её в расписание. Глагол один и тот же.',
        'You can wcisnąć a sofa through a door and a friend into your timetable. It’s the same verb.',
      ]
    ),
    meaning(
      'Kto może pomóc Karolinie w czwartek o wpół do czwartej?',
      {
        lines: [
          ['karolina', 'Kanapa jest ciężka, więc musimy nieść ją razem.'],
          ['teodor', 'W czwartek mam okienko od trzeciej do czwartej.'],
          ['karolina', 'Świetnie, czyli o trzeciej oboje…'],
          ['szarlotka', 'A ja jestem zajęta do czwartej! Ale potem lecę jak wiatr!'],
        ],
      },
      'okienko',
      ['Tylko Szarlotka.', 'Tylko Teodor.', 'Oboje.'],
      1,
      [
        'Wpół do czwartej – половина четвёртого. У кого в это время окно?',
        'Wpół do czwartej means half past three. Who has a free slot then?',
      ],
      [
        'Mam okienko – «у меня окно». С трёх до четырёх Теодор свободен, а Шарлотка освободится только в четыре.',
        'Mam okienko means “I’ve got a free slot”. Teodor is free from three to four, and Szarlotka is busy until four.',
      ]
    ),
    tiles(
      [
        'Мы занесём диван не раньше субботы, если только не поможет Рудек.',
        'We won’t get the sofa upstairs before Saturday, unless Rudek helps.',
      ],
      [
        'Wniesiemy kanapę najwcześniej w sobotę, chyba że pomoże Rudek.',
        'Wniesiemy kanapę najwcześniej w sobotę, chyba że Rudek pomoże.',
        'Kanapę wniesiemy najwcześniej w sobotę, chyba że pomoże Rudek.',
        'Kanapę wniesiemy najwcześniej w sobotę, chyba że Rudek pomoże.',
        'Najwcześniej wniesiemy kanapę w sobotę, chyba że pomoże Rudek.',
        'Najwcześniej wniesiemy kanapę w sobotę, chyba że Rudek pomoże.',
        'Najwcześniej w sobotę wniesiemy kanapę, chyba że pomoże Rudek.',
        'Najwcześniej w sobotę wniesiemy kanapę, chyba że Rudek pomoże.',
        'Wniesiemy najwcześniej w sobotę kanapę, chyba że Rudek pomoże.',
        'Wniesiemy kanapę w sobotę najwcześniej, chyba że Rudek pomoże.',
        'Wniesiemy kanapę w sobotę najwcześniej, chyba że pomoże Rudek.',
      ],
      'nie wcześnie sobota',
      [
        '«Если только не» – два слова, и отрицание уже внутри.',
        '“Unless” is two words in Polish, and the “not” is already inside.',
      ],
      [
        'Chyba że – «если только не», второго nie не нужно. «Не раньше субботы» – najwcześniej w sobotę.',
        'Chyba że is “unless”, with no nie after it. “Not before Saturday” is najwcześniej w sobotę.',
      ]
    ),
    scene(
      'Który tytuł najlepiej pasuje do ogłoszenia?',
      { context: notice },
      ['Proszę usunąć kanapę!', 'Kanapa na sprzedaż', 'Kanapa może zostać'],
      2,
      [
        'Начинается как жалоба. А на что Рудек жалуется?',
        'It begins like a complaint. What is Rudek complaining about?',
      ],
      [
        'После w związku z… и uprzejmie informuję обычно следует «уберите немедленно». А Рудек просит диван не трогать: ему удобно.',
        'W związku z… and uprzejmie informuję usually lead up to “remove it at once”. Rudek only asks that nobody move it.',
      ]
    ),
    scene(
      'Kto może usiąść na kanapie we wtorek o trzynastej?',
      { context: notice },
      ['Tylko pan Rudek.', 'Każdy, kto nie hałasuje.', 'Nikt, bo siadanie jest zabronione.'],
      1,
      [
        'Найди, до которого часа диван занят и что именно запрещено.',
        'Find out until when the sofa is taken and what exactly is forbidden.',
      ],
      [
        'До двенадцати там отдыхает Рудек, а потом может сесть każdy, kto umie siedzieć cicho. Запрещены только громкие разговоры.',
        'Rudek is there until twelve. After that it’s open to każdy, kto umie siedzieć cicho: anyone who can sit quietly.',
      ]
    ),
    reply(
      [
        'Согласись, но предупреди: у тебя получится самое раннее в четыре.',
        'Say yes, but warn her that you can make it at four at the earliest.',
      ],
      [['szarlotka', 'W sobotę o trzeciej wnosimy kanapę Karoliny! Dasz radę?']],
      [
        'Dam radę, ale najwcześniej o czwartej.',
        'Tak, ale najwcześniej o czwartej.',
        'Tak, dam radę, ale najwcześniej o czwartej.',
        'Dam radę najwcześniej o czwartej.',
        'Tak, dam radę najwcześniej o czwartej.',
        'Dam radę przyjść najwcześniej o czwartej.',
        'Dam radę przyjść, ale najwcześniej o czwartej.',
        'Dobrze, ale najwcześniej o czwartej.',
        'Mogę, ale najwcześniej o czwartej.',
        'Tak, mogę, ale najwcześniej o czwartej.',
        'Mogę najwcześniej o czwartej.',
        'Mogę przyjść najwcześniej o czwartej.',
        'Tak, ale będę najwcześniej o czwartej.',
        'Będę najwcześniej o czwartej.',
        'Przyjdę, ale najwcześniej o czwartej.',
        'Przyjdę najwcześniej o czwartej.',
        'Najwcześniej o czwartej.',
        'Dam radę, ale najwcześniej o szesnastej.',
        'Tak, ale najwcześniej o szesnastej.',
        'Dam radę najwcześniej o szesnastej.',
      ],
      ['На dasz radę? отвечают тем же глаголом.', 'Answer dasz radę? with the same verb.'],
      [
        'Dam radę, ale najwcześniej o czwartej: и согласие, и честный срок. Без nie остаётся radę, а не rady.',
        'Dam radę, ale najwcześniej o czwartej: a yes and an honest time. Without nie it’s radę, not rady.',
      ]
    ),
    scene(
      'Co proponuje pan Rudek?',
      {
        lines: [
          [
            'narrator',
            'Sobota, trzecia po południu. Wszyscy przyszli po kanapę, na której leży pan Rudek.',
          ],
          ['karolina', 'Panie Rudku, wnosimy kanapę do studia. Da pan radę wstać?'],
          ['rudek', 'Nie dam rady. Ale proszę się nie przejmować. Proszę nieść.'],
        ],
      },
      [
        'Żeby wrócili trochę później, kiedy wstanie.',
        'Żeby wnieśli kanapę razem z nim.',
        'Żeby zostawili kanapę na schodach.',
      ],
      1,
      ['Встать он не может. А что можно остальным?', 'He can’t get up. So what may the others do?'],
      [
        'Proszę nieść – вежливое «несите». Вставать для этого, по мнению Рудека, не обязательно.',
        'Proszę with an infinitive is a polite order. This one means “carry on”, and quite literally.',
      ]
    ),
    tiles(
      [
        'Рудеку подходит любой этаж, лишь бы с диваном.',
        'Any floor suits Rudek, as long as it has a sofa.',
      ],
      [
        'Rudkowi pasuje każde piętro, byle z kanapą.',
        'Każde piętro pasuje Rudkowi, byle z kanapą.',
        'Każde piętro Rudkowi pasuje, byle z kanapą.',
        'Rudkowi każde piętro pasuje, byle z kanapą.',
        'Pasuje Rudkowi każde piętro, byle z kanapą.',
      ],
      'każdy Rudka był',
      [
        '«Лишь бы» – одно слово. А этаж по-польски среднего рода.',
        '“As long as” is one short word here. And “floor” is neuter.',
      ],
      [
        'Byle – «лишь бы», к слову «был» отношения не имеет. Pasuje komu? – Rudkowi, без e.',
        'Byle is “as long as”, for people who have only one wish. Pasuje takes the dative, and Rudek loses its e: Rudkowi.',
      ]
    ),
    meaning(
      'Kiedy najwcześniej Karolina będzie mogła mówić głośno?',
      {
        lines: [
          ['narrator', 'Kanapa stoi już w studiu. Codziennie śpi na niej pan Rudek.'],
          [
            'karolina',
            'Dzień dobry, tu Karolina! Mówię szeptem, bo kanapa jest zajęta do dwunastej.',
          ],
        ],
      },
      'zajęta do',
      ['O dwunastej.', 'O jedenastej.', 'O trzynastej.'],
      0,
      [
        'Названный час – начало сна Рудека или конец?',
        'Does the time you hear mark the start of Rudek’s nap or the end?',
      ],
      [
        'Zajęta do dwunastej – «занят до двенадцати», потом диван свободен. По-польски zajęte бывают и люди, и места.',
        'Zajęta do dwunastej: taken until twelve, and free after that. Both people and seats can be zajęte.',
      ]
    ),
    write(
      [
        'В шесть утра ты не сможешь. Предложи другое время и попроси помочь. Возьми хотя бы два выражения: nie dam rady, pasuje mi, mam okienko, najwcześniej.',
        'Six in the morning is no good. Suggest another time and ask for help. Use at least two of these: nie dam rady, pasuje mi, mam okienko, najwcześniej.',
      ],
      'Dziękuję, ale o szóstej rano nie dam rady. Mam okienko najwcześniej o piątej po południu. Pomożesz mi ją wnieść?',
      'Says that six in the morning does not work, suggests another time and asks Szarlotka for help, with at least two of the expressions nie dam rady, pasuje mi, mam okienko, najwcześniej.',
      [
        'Три шага: когда не получится, когда получится и просьба: pomożesz mi…?',
        'Three steps: when you can’t, when you can, and a request: pomożesz mi…?',
      ],
      [
        'Назвать время и сразу попросить о помощи – и шкаф не простоит на лестнице до следующей субботы.',
        'Name a time and ask for help in one go, or the wardrobe will be living on the stairs until next Saturday.',
      ],
      [
        [
          'szarlotka',
          'Mam dla ciebie prezent: szafę! Przywiozą ją jutro o szóstej rano i zostawią na schodach!',
        ],
      ]
    ),
  ],
};

export const words: Words = {
  oboje: ['оба', 'both of them'],
  'będzie mogła mówić': ['сможет говорить', 'will be able to speak'],
  ciężka: ['тяжёлый', 'heavy'],
  codziennie: ['каждый день', 'every day'],
  głośne: ['громкие', 'loud'],
  głośno: ['громко', 'loudly'],
  'jej nie ruszać': ['не трогать его', 'not to move it'],
  jeżeli: ['если', 'if'],
  kanapa: ['диван', 'the sofa'],
  kanapie: ['диване', 'the sofa'],
  kanapą: ['диваном', 'the sofa'],
  kanapę: ['диван', 'the sofa'],
  karolinie: ['Каролине', 'to Karolina'],
  koniecznie: ['обязательно', 'absolutely'],
  'która od poniedziałku stoi': ['который с понедельника стоит', 'that has stood since Monday'],
  'która utknęła': ['который застрял', 'that got stuck'],
  'lecę jak wiatr': ['несусь как ветер', 'I run like the wind'],
  'mile widziana': ['приветствуется', 'welcome'],
  'na górę': ['наверх', 'upstairs'],
  'na której leży': ['на котором лежит', 'where there lies'],
  'na niej': ['на ней', 'on it'],
  'na schodach': ['на лестнице', 'on the stairs'],
  'nie ma pośpiechu': ['спешки нет', 'there’s no hurry'],
  nieść: ['нести', 'to carry'],
  'nieść ją razem': ['нести его вместе', 'carry it together'],
  'pan rudek': ['пан Рудек', 'Mr Rudek'],
  'proszę się nie przejmować': ['не беспокойтесь', 'please don’t worry'],
  'przyszli po kanapę': ['пришли за диваном', 'have come for the sofa'],
  'przywiozą ją': ['его привезут', 'they’ll deliver it'],
  rozmowy: ['разговоры', 'conversations'],
  siedzieć: ['сидеть', 'sit'],
  studiu: ['студии', 'the studio'],
  szeptem: ['шёпотом', 'in a whisper'],
  'są zabronione': ['запрещены', 'are forbidden'],
  trafić: ['попасть', 'end up'],
  trzynastej: ['13 часов', '1 p.m.'],
  tytuł: ['заголовок', 'title'],
  umie: ['умеет', 'knows how to'],
  usiąść: ['сесть', 'sit down'],
  'w związku z': ['в связи с', 'in connection with'],
  'wcisnąć ją': ['втиснуть его', 'to squeeze it in'],
  wstać: ['встать', 'get up'],
  wygodna: ['удобный', 'comfortable'],
  zostawią: ['оставят', 'they’ll leave it'],
};
