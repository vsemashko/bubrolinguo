import type { Words } from '../../../concert/words.ts';
import { match, meaning, next, reply, scene, tiles, write, type Debut } from '../../author.ts';

/** Bociana’s fridge has gone quiet, the professor’s has started to hum, and both call Dzejson. */
export const debut: Debut = {
  title: ['Дуэт с холодильником', 'Duet with a fridge'],
  goal: [
    'Опиши поломку так, чтобы всё было ясно, и вызови мастера.',
    'Describe a fault clearly and get somebody in to fix it.',
  ],
  listening: { first: [4, 9], again: [4, 10] },
  tasks: [
    meaning(
      'Co nie podoba się Bocianie?',
      {
        lines: [
          [
            'bociana',
            'Dzejson, tragedia! Wczoraj naprawiłeś moją lodówkę, a dziś przestała śpiewać!',
          ],
        ],
      },
      'przestała',
      ['W kuchni jest za głośno.', 'W kuchni jest za cicho.', 'W kuchni jest za zimno.'],
      1,
      ['Посмотри на глагол перед śpiewać.', 'Look at the verb in front of śpiewać.'],
      [
        'Przestała śpiewać – больше не поёт, и на кухне тихо. Любой другой сказал бы Джейсону спасибо.',
        'Przestała śpiewać: it doesn’t sing any more, so the kitchen is quiet. Anybody else would have said thank you.',
      ]
    ),
    meaning(
      'Jaka była ta lodówka wcześniej?',
      {
        lines: [
          [
            'professor',
            'Panie Dzejsonie, przepraszam za tak wczesny telefon. Nie mogę czytać, ponieważ moja lodówka zaczęła buczeć.',
          ],
        ],
      },
      'zaczęła',
      ['Cicha.', 'Głośna.', 'Zepsuta.'],
      0,
      [
        'Что слово zaczęła говорит о том, как было раньше?',
        'What does zaczęła tell you about the time before?',
      ],
      [
        'Zaczęła buczeć – загудела, а до этого молчала. Холодильник по-польски – она: lodówka zaczęła, lodówka przestała.',
        'Zaczęła buczeć: it started humming, so it was quiet before. Lodówka is feminine, hence zaczęła and przestała.',
      ]
    ),
    tiles(
      [
        'У меня сломался холодильник, с которым я пою.',
        'The fridge I sing with has broken down on me.',
      ],
      [
        'Zepsuła mi się lodówka, z którą śpiewam.',
        'Lodówka, z którą śpiewam, mi się zepsuła.',
        'Lodówka, z którą śpiewam, zepsuła mi się.',
        'Mi się zepsuła lodówka, z którą śpiewam.',
      ],
      'zepsuł którym lodówką',
      [
        'Холодильник – он, а lodówka – она. Это коснётся двух слов.',
        'English can leave out “which”, Polish can’t. And a lodówka is feminine.',
      ],
      [
        'Оба слова смотрят на lodówka: zepsuła mi się и z którą. Такую заявку мастер запомнит надолго.',
        'Both words agree with lodówka: zepsuła mi się and z którą. The preposition always stands in front of który.',
      ]
    ),
    scene(
      'Czego chce Bociana?',
      {
        lines: [
          [
            'dzejson',
            'Twoja lodówka buczała jak stary traktor, więc ją naprawiłem. Teraz jest cisza. Kto, jak nie ja?',
          ],
          [
            'bociana',
            'Przez dwadzieścia lat śpiewałyśmy razem: ja sopranem, ona basem! Bez basu nie mogę ćwiczyć, a koncert jest w sobotę!',
          ],
        ],
      },
      [
        'Żeby lodówka wreszcie przestała buczeć.',
        'Żeby Dzejson zaczął śpiewać basem.',
        'Żeby lodówka znowu zaczęła buczeć.',
      ],
      2,
      ['Кто в этом дуэте пел басом?', 'Who sang bass in this duet?'],
      [
        'После żeby стоит форма прошедшего времени, хотя речь о желании: żeby zaczęła. Для одного это поломка, для другой – бас.',
        'Żeby takes a past form, although it’s about a wish: żeby zaczęła. One person’s fault is another person’s bass.',
      ]
    ),
    match(
      [
        ['awaria', 'поломка', 'a breakdown'],
        ['wypadek', 'авария на дороге', 'a road accident'],
        ['piec', 'котёл', 'a boiler'],
        ['piekarnik', 'духовка', 'an oven'],
        ['buczeć', 'гудеть', 'to hum'],
      ],
      [
        'Одно слово притворяется русским: на дороге его не бывает.',
        'Piec and piekarnik are both hot. The longer one stands in the kitchen.',
      ],
      [
        'Awaria – это поломка, а на дороге случается wypadek. Котёл греет весь дом, духовка – только пирог.',
        'A piec heats the house, a piekarnik only the cake. Awaria is when a machine gives up, wypadek is when two cars meet.',
      ]
    ),
    reply(
      [
        'Джейсон занят, трубку берёшь ты. Спроси профессора, когда холодильник начал гудеть.',
        'Dzejson is busy, so you pick up the phone. Ask the professor when the fridge started humming.',
      ],
      [
        [
          'professor',
          'Dzień dobry, tu Żubrowski. Dzwonię w sprawie lodówki, która buczy. Przez całą noc przeczytałem tylko jedno zdanie.',
        ],
      ],
      [
        'Kiedy zaczęła buczeć?',
        'A kiedy zaczęła buczeć?',
        'Kiedy ona zaczęła buczeć?',
        'Kiedy zaczęła tak buczeć?',
        'Kiedy lodówka zaczęła buczeć?',
        'Kiedy zaczęła buczeć lodówka?',
        'A kiedy lodówka zaczęła buczeć?',
        'Kiedy pana lodówka zaczęła buczeć?',
        'Kiedy zaczęła buczeć pana lodówka?',
        'Kiedy pańska lodówka zaczęła buczeć?',
        'Kiedy ta lodówka zaczęła buczeć?',
        'Dzień dobry, kiedy zaczęła buczeć?',
        'Dzień dobry, kiedy lodówka zaczęła buczeć?',
        'Dzień dobry, kiedy pana lodówka zaczęła buczeć?',
        'Panie profesorze, kiedy lodówka zaczęła buczeć?',
        'Panie profesorze, kiedy zaczęła buczeć?',
        'Kiedy to się zaczęło?',
        'A kiedy to się zaczęło?',
        'Od kiedy buczy?',
        'A od kiedy buczy?',
        'Od kiedy lodówka buczy?',
        'Od kiedy buczy lodówka?',
        'Od kiedy pana lodówka buczy?',
      ],
      ['Вспомни, какого рода lodówka.', 'Remember which gender a lodówka is.'],
      [
        'Kiedy zaczęła buczeć? – первый вопрос любого мастера. Можно и od kiedy buczy?, но уже в настоящем времени.',
        'Kiedy zaczęła buczeć? is every repairman’s first question. Od kiedy buczy? is fine too, in the present, because it’s still humming.',
      ]
    ),
    next(
      [
        ['professor', 'Ja kocham ciszę, a moja lodówka zaczęła buczeć.'],
        ['bociana', 'A ja nie umiem śpiewać w ciszy, a moja przestała!'],
      ],
      'dzejson',
      [
        'Cicha pojedzie do profesora, a głośna do Bociany!',
        'Głośna pojedzie do profesora, a cicha do Bociany!',
        'Naprawię obie i w całym domu będzie cicho!',
      ],
      0,
      [
        'Чей холодильник теперь гудит, а чей молчит? И кому что нравится?',
        'Whose fridge is humming now, and whose is silent? And who likes what?',
      ],
      [
        'У профессора zaczęła, у Бочаны przestała, а нужно им наоборот. Чинить нечего, осталось перенести.',
        'His zaczęła, hers przestała, and each of them wants what the other has. There’s nothing to repair, only to carry.',
      ]
    ),
    tiles(
      [
        'Джейсон занёс холодильник на мансарду и вызвал врача.',
        'Dzejson carried the fridge up to the attic and called a doctor out.',
      ],
      [
        'Dzejson wniósł lodówkę na poddasze i zadzwonił po lekarza.',
        'Dzejson wniósł na poddasze lodówkę i zadzwonił po lekarza.',
        'Dzejson lodówkę wniósł na poddasze i zadzwonił po lekarza.',
      ],
      'do lekarzowi poddaszu',
      [
        'Врач нужен прямо здесь, а не в телефоне.',
        'He wants the doctor at his side, not on the phone.',
      ],
      [
        'Вызвать – zadzwonić po + винительный падеж: po lekarza. Zadzwonić do lekarza – только поговорить, а спину словами не вылечишь.',
        'Zadzwonić po lekarza gets you a visit, zadzwonić do lekarza only a conversation. After a fridge and a flight of stairs you want the visit.',
      ]
    ),
    scene(
      'Co naprawdę buczy?',
      {
        lines: [
          [
            'narrator',
            'Bociana mieszka dokładnie pod profesorem. Od wczoraj stoi u niej jego głośna lodówka.',
          ],
          [
            'professor',
            'Panie Dzejsonie, nowa lodówka jest cicha jak biblioteka. Natomiast podłoga zaczęła buczeć.',
          ],
        ],
      },
      ['Nowa lodówka profesora.', 'Dawna lodówka profesora.', 'Podłoga profesora.'],
      1,
      ['Что стоит прямо под его полом?', 'What is standing right under his floor?'],
      [
        'Natomiast – «а вот»: lodówka jest cicha, natomiast podłoga… Не перепутай с natychmiast – «немедленно».',
        'Natomiast sets one thing against another, like “whereas”. Don’t mix it up with natychmiast, “at once”.',
      ]
    ),
    write(
      [
        'Объясни профессору, что случилось с холодильником, и посоветуй, кого вызвать.',
        'Tell the professor what has happened to the fridge and who to call in.',
      ],
      'Panie profesorze, ta lodówka pewnie przestała działać, dlatego jest taka cicha. Proszę zadzwonić po Dzejsona i zgłosić usterkę.',
      'Tells the professor politely (pan) that the fridge has probably stopped working or cooling, and advises him to call somebody in or to do something else that makes sense.',
      [
        'Lodówka przestała… Proszę zadzwonić po… К профессору обращаются на pan.',
        'Lodówka przestała… Proszę zadzwonić po… And the professor is pan.',
      ],
      [
        'Сначала причина: przestała chłodzić. Потом совет: proszę zadzwonić po… Тихий холодильник – ещё не починенный холодильник.',
        'First the reason: przestała chłodzić. Then the advice: proszę zadzwonić po… A quiet fridge isn’t always a repaired one.',
      ],
      [
        [
          'professor',
          'Nowa lodówka jest cudownie cicha, jednak masło się roztopiło, a mleko jest cieplejsze od herbaty. Co się mogło stać i co mam zrobić?',
        ],
      ]
    ),
  ],
};

export const words: Words = {
  'a moja przestała': ['а мой перестал', 'and mine has stopped'],
  basem: ['басом', 'bass'],
  'bez basu': ['без баса', 'without the bass'],
  'buczała jak stary traktor': ['гудел, как старый трактор', 'hummed like an old tractor'],
  buczeć: ['гудеть', 'humming'],
  buczy: ['гудит', 'is humming'],
  cicha: ['тихий', 'quiet'],
  'cieplejsze od herbaty': ['теплее чая', 'warmer than the tea'],
  'co się mogło stać': ['что могло случиться', 'what could have happened'],
  'dokładnie pod profesorem': ['прямо под профессором', 'right under the professor'],
  'przez dwadzieścia lat': ['двадцать лет', 'for twenty years'],
  'tylko jedno zdanie': ['только одно предложение', 'only one sentence'],
  'pojedzie do profesora': ['поедет к профессору', 'goes to the professor'],
  głośna: ['громкий', 'the loud one'],
  'nie mogę ćwiczyć': ['не могу репетировать', 'I can’t rehearse'],
  'koncert jest w sobotę': ['концерт в субботу', 'the concert’s on Saturday'],
  'i co mam zrobić': ['и что мне сделать', 'and what should I do'],
  'cicha jak biblioteka': ['тихий, как библиотека', 'as quiet as a library'],
  'śpiewać w ciszy': ['петь в тишине', 'sing in silence'],
  'w sprawie lodówki': ['по поводу холодильника', 'about a fridge'],
  'jego głośna lodówka': ['его громкий холодильник', 'his loud fridge'],
  'kocham ciszę': ['люблю тишину', 'I love silence'],
  'masło się roztopiło': ['масло растаяло', 'the butter has melted'],
  mieszka: ['живёт', 'lives'],
  'nie podoba się bocianie': ['не нравится Бочане', 'does Bociana not like'],
  'a dziś przestała śpiewać': ['а сегодня перестал петь', 'and today it’s stopped singing'],
  'przez całą noc': ['за всю ночь', 'all night'],
  sopranem: ['сопрано', 'soprano'],
  'stoi u niej': ['стоит у неё', 'she has had'],
  'śpiewałyśmy razem': ['мы пели вместе', 'we sang together'],
  'więc ją naprawiłem': ['вот я его и починил', 'so I repaired it'],
  'wczoraj naprawiłeś': ['вчера ты починил', 'yesterday you repaired'],
  'za tak wczesny telefon': ['за такой ранний звонок', 'for calling so early'],
  'zaczęła buczeć': ['начал гудеть', 'started humming'],
  'jaka była ta lodówka': ['каким был этот холодильник', 'what was this fridge like'],
};
