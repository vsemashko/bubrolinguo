import type { Words } from '../../../concert/words.ts';
import { match, meaning, next, reply, scene, tiles, write, type Debut } from '../../author.ts';

/** Teodor’s robot vacuum drives after Szarlotka all day, and Karolina finds out why. */
export const debut: Debut = {
  title: ['Робот идёт по следу', 'The robot on the trail'],
  goal: [
    'Расскажи, что сломалось, что вещь перестала делать и что начала.',
    'Say what has broken, what it has stopped doing and what it has started doing.',
  ],
  listening: { first: [4, 7], again: [3, 10] },
  tasks: [
    meaning(
      'Kto zdaniem Szarlotki zepsuł robota?',
      {
        lines: [
          ['narrator', 'Robot Teodora, który miał odkurzać salon, od rana jeździ za Szarlotką.'],
          ['szarlotka', 'Teodorze, ratunku! Zepsuł ci się robot!'],
        ],
      },
      'zepsuł ci się',
      ['Ona sama.', 'Teodor.', 'Nikt.'],
      2,
      [
        'Кто здесь действует: Теодор или сам робот?',
        'Who does the breaking here: Teodor, or the robot itself?',
      ],
      [
        'Zepsuł ci się robot – «у тебя сломался робот», сам по себе. А вот zepsułeś robota – это уже обвинение.',
        'Zepsuł ci się robot: it broke down on you, all by itself. Zepsułeś robota would be an accusation.',
      ]
    ),
    meaning(
      'Kiedy robot zostawił Szarlotkę w spokoju?',
      {
        lines: [
          [
            'teodor',
            'Zapisałem wszystko, Szarlotko. O ósmej robot zaczął za tobą jeździć, o dziewiątej przestał, a o dziesiątej zaczął znowu.',
          ],
        ],
      },
      'przestał',
      ['Między ósmą a dziewiątą.', 'Między dziewiątą a dziesiątą.', 'Dopiero po dziesiątej.'],
      1,
      ['Найди паузу. Какой глагол её начинает?', 'Look for the break. Which verb starts it?'],
      [
        'Zaczął jeździć – начал ездить, przestał – перестал. После обоих глаголов стоит несовершенный вид: zaczął jeździć, przestał jeździć.',
        'Zaczął jeździć: it started. Przestał jeździć: it stopped. Both verbs take an imperfective infinitive.',
      ]
    ),
    tiles(
      [
        'У Теодора сломался робот, который пылесосит квартиру.',
        'The robot that vacuums the flat has broken down on Teodor.',
      ],
      [
        'Teodorowi zepsuł się robot, który odkurza mieszkanie.',
        'Teodorowi się zepsuł robot, który odkurza mieszkanie.',
        'Zepsuł się Teodorowi robot, który odkurza mieszkanie.',
        'Teodorowi zepsuł się robot, który mieszkanie odkurza.',
        'Robot, który odkurza mieszkanie, zepsuł się Teodorowi.',
        'Robot, który odkurza mieszkanie, Teodorowi się zepsuł.',
      ],
      'Teodor która mieszkania',
      [
        'Обойдись без «у»: хозяин вещи стоит в дательном падеже.',
        'The unlucky owner goes into the dative.',
      ],
      [
        'Zepsuł mi się, zepsuł ci się, Teodorowi zepsuł się: чья вещь, показывает дательный падеж. U Teodora – это скорее «в гостях у Теодора».',
        'Zepsuł mi się, zepsuł ci się, Teodorowi zepsuł się: the dative shows whose thing it was. English can do it too: “it broke down on him”.',
      ]
    ),
    scene(
      'Czego nie chce Szarlotka?',
      {
        lines: [
          [
            'teodor',
            'Zapłaciłem za tego robota tysiąc złotych, żeby odkurzał, a nie szukał przyjaciół. Dlatego zaraz zadzwonię po fachowca.',
          ],
          ['szarlotka', 'Nie, nie! Możesz zadzwonić do fachowca, ale nie po fachowca!'],
        ],
      },
      ['Wizyty fachowca.', 'Rozmowy z fachowcem.', 'Nowego robota.'],
      0,
      [
        'Звонить можно. Чего же тогда нельзя?',
        'She doesn’t mind a phone call. So what does she mind?',
      ],
      [
        'Zadzwonić do fachowca – поговорить с мастером, zadzwonić po fachowca – вызвать его домой. А дома мастер сразу увидит, в чём дело.',
        'Zadzwonić do is to ring somebody, zadzwonić po is to ring so that somebody comes. And whoever comes will see at once what’s going on.',
      ]
    ),
    match(
      [
        ['zadzwonić do', 'позвонить кому-то', 'to ring somebody'],
        ['zadzwonić po', 'вызвать по телефону', 'to ring for somebody to come'],
        ['działać', 'работать (о вещи)', 'to work (a thing)'],
        ['pracować', 'работать (о человеке)', 'to work (a person)'],
        ['zgłosić usterkę', 'сообщить о неисправности', 'to report a fault'],
      ],
      [
        'Здесь две пары близнецов. В одной всё решает предлог, в другой – кто работает.',
        'There are two pairs of twins. One depends on a preposition, the other on who does the work.',
      ],
      [
        'Телефон, интернет и робот działają, а человек pracuje. Если что-то nie działa, скажи об этом: zgłoś usterkę.',
        'Phones, networks and robots działają, people pracują. And when something nie działa, zgłoś usterkę.',
      ]
    ),
    tiles(
      [
        'Давай начнём с начала: когда он перестал убирать?',
        'Let’s start at the beginning: when did it stop cleaning?',
      ],
      'Zacznijmy od początku: kiedy przestał sprzątać?',
      'z początek przestać',
      [
        'Начинают по-польски не «с», а от какой-то точки.',
        'Polish doesn’t start “at” or “with” something, but “from” it.',
      ],
      [
        'Zacząć od + родительный падеж: zacznijmy od początku. Русское «с» так и подсказывает z, но здесь оно не работает.',
        'Zacząć od + genitive: zacznijmy od początku, zacznijmy od ciebie. That’s how every good detective opens.',
      ]
    ),
    scene(
      'Co zrobiła Szarlotka, kiedy robot znowu zaczął za nią jeździć?',
      {
        lines: [
          [
            'karolina',
            'O dziewiątej robot przestał za tobą jeździć, a o dziesiątej znowu zaczął. Co wtedy robiłaś?',
          ],
          [
            'szarlotka',
            'Nic takiego! O dziewiątej skończyły mi się ciastka, a o dziesiątej otworzyłam nową paczkę.',
          ],
        ],
      },
      ['Zjadła ostatnie ciastko.', 'Schowała ciastka.', 'Otworzyła nową paczkę.'],
      2,
      [
        'Сначала определи, к которому часу относится znowu zaczął. Что в этот момент делала Шарлотка?',
        'Which time goes with znowu zaczął? Match it to what Szarlotka was doing then.',
      ],
      [
        'В девять печенье кончилось, и робот перестал ездить за Шарлоткой (przestał). В десять она открыла новую пачку, и он снова начал (znowu zaczął).',
        'At nine the biscuits ran out and the robot stopped following Szarlotka (przestał). At ten she opened a new packet and it started again (znowu zaczął).',
      ]
    ),
    reply(
      [
        'Скажи Шарлотке, чтобы она перестала есть печенье на ковре.',
        'Tell Szarlotka to stop eating biscuits on the carpet.',
      ],
      [['szarlotka', 'Czyli robot działa? To co mam zrobić, żeby przestał za mną jeździć?']],
      [
        'Przestań jeść ciastka na dywanie.',
        'Przestań jeść na dywanie ciastka.',
        'Przestań jeść ciasteczka na dywanie.',
        'Przestań jeść herbatniki na dywanie.',
        'Przestań jeść na dywanie.',
        'Po prostu przestań jeść ciastka na dywanie.',
        'Szarlotko, przestań jeść ciastka na dywanie.',
        'Proszę, przestań jeść ciastka na dywanie.',
        'Przestań już jeść ciastka na dywanie.',
        'Musisz przestać jeść ciastka na dywanie.',
        'Powinnaś przestać jeść ciastka na dywanie.',
        'Możesz przestać jeść ciastka na dywanie?',
        'Mogłabyś przestać jeść ciastka na dywanie?',
        'Nie jedz ciastek na dywanie.',
        'Nie jedz już ciastek na dywanie.',
        'Nie jedz więcej ciastek na dywanie.',
        'Nie jedz na dywanie ciastek.',
        'Nie jedz na dywanie.',
      ],
      [
        'Приказ от przestać, а за ним инфинитив.',
        'The order from przestać, and then an infinitive.',
      ],
      [
        'Przestań + инфинитив: przestań jeść ciastka. Можно и nie jedz ciastek, но там уже родительный падеж.',
        'Przestań + infinitive: przestań jeść ciastka. Nie jedz works too, but then it’s ciastek, in the genitive.',
      ]
    ),
    next(
      [
        ['narrator', 'Już wiadomo: robot jeździ za tym, kto akurat je ciastka.'],
        ['szarlotka', 'Karolino! Przestał jeździć za mną i zaczął za tobą!'],
      ],
      'karolina',
      [
        'Całe szczęście, że stoi w miejscu!',
        'To nie ciastko! To dowód.',
        'Nareszcie nikt tu nie je!',
      ],
      1,
      [
        'За кем робот едет теперь и что это значит?',
        'Who is it following now, and what does that mean?',
      ],
      [
        'Przestał за одной, zaczął за другой: крошки сыплет уже Каролина. Dowód – «доказательство», а «довод» по-польски – argument.',
        'It has stopped following one and started following the other, so the crumbs are Karolina’s now. Dowód is evidence, and also what Poles call their ID card.',
      ]
    ),
    write(
      [
        'Выручи Теодора: скажи, что сломалось у тебя, что эта вещь перестала делать и что начала.',
        'Help Teodor out: tell him what has broken at your place, what it has stopped doing and what it has started doing.',
      ],
      'Zepsuł mi się czajnik. Wczoraj przestał gotować wodę, za to zaczął świecić na niebiesko. Jest piękny, ale nie mam herbaty.',
      'Tells Teodor about something that has broken: what it is, what it has stopped doing and what it has started doing instead. Any thing, real or invented, will do.',
      [
        'Три шага: что сломалось, что перестало, что началось. И следи за родом вещи.',
        'Three steps: what broke, what stopped, what started. And mind the gender of the thing.',
      ],
      [
        'О вещи женского рода скажи zepsuła mi się, przestała, zaczęła. А бланк Теодора спасён.',
        'If the thing is feminine, it’s zepsuła mi się, przestała, zaczęła. And Teodor’s form hasn’t gone to waste.',
      ],
      [
        [
          'teodor',
          'Robot jest zdrowy, a ja mam już formularz, na którym zgłasza się usterki. Szkoda wyrzucić taki formularz! Co się zepsuło u ciebie?',
        ],
      ]
    ),
  ],
};

export const words: Words = {
  'akurat je ciastka': ['как раз ест печенье', 'is eating biscuits right now'],
  formularz: ['бланк', 'a form'],
  'jeździ za tym': ['ездит за тем', 'follows the one'],
  'już wiadomo': ['теперь ясно', 'now we know'],
  'który miał odkurzać salon': [
    'который должен был пылесосить гостиную',
    'which was meant to vacuum the living room',
  ],
  'na którym zgłasza się usterki': ['на котором сообщают о неисправностях', 'for reporting faults'],
  'nie szukał przyjaciół': ['не искал друзей', 'not to look for friends'],
  'od rana jeździ za szarlotką': [
    'с утра ездит за Шарлоткой',
    'has been following Szarlotka since morning',
  ],
  'za nią jeździć': ['ездить за ней', 'to follow her around'],
  'otworzyłam nową paczkę': ['я открыла новую пачку', 'I opened a new packet'],
  'po fachowca': ['за мастером', 'for a repairman'],
  'przestał jeździć za mną': ['перестал ездить за мной', 'it’s stopped following me'],
  'przestał za mną jeździć': ['перестал ездить за мной', 'stops following me'],
  'przestał za tobą jeździć': ['перестал ездить за тобой', 'stopped following you'],
  robot: ['робот', 'the robot'],
  robota: ['робота', 'robot'],
  'skończyły mi się ciastka': ['у меня кончилось печенье', 'I ran out of biscuits'],
  'szkoda wyrzucić': ['жалко выбрасывать', 'it’d be a shame to waste'],
  'to dowód': ['это улика', 'it’s evidence'],
  'to nie ciastko': ['это не печенье', 'this isn’t a biscuit'],
  'zaczął za tobą': ['начал за тобой', 'it’s started following you'],
  'zaczął za tobą jeździć': ['начал ездить за тобой', 'started following you'],
  'zadzwonić do fachowca': ['позвонить мастеру', 'ring a repairman'],
  zapłaciłem: ['я заплатил', 'I paid'],
  zdrowy: ['здоров', 'fine'],
  'zepsuł ci się robot': ['у тебя сломался робот', 'your robot has broken down'],
  'zostawił szarlotkę w spokoju': ['оставил Шарлотку в покое', 'leave Szarlotka in peace'],
  'żeby odkurzał': ['чтобы он пылесосил', 'to do the vacuuming'],
};
