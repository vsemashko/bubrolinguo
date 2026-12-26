import type { Words } from '../../../concert/words.ts';
import { meaning, next, reply, scene, tiles, write, type Debut } from '../../author.ts';

const letter =
  'Szanowny Panie! Uprzejmie zgłaszam usterkę: światło na schodach gaśnie dokładnie po dziesięciu sekundach. Na pierwsze piętro, na którym Pan mieszka, można w tym czasie dojść, natomiast na drugie idę dwanaście sekund. Wczoraj po ciemku pomyliłem drzwi i zjadłem kolację u Dzejsona. W związku z tym uprzejmie proszę, żeby jeszcze w tym tygodniu zadzwonił Pan po elektryka. Tabelę z wynikami pomiarów dołączam do listu. Z wyrazami szacunku, Teodor';

/** The light on the stairs goes out too early. Teodor writes a letter, and Pan Rudek answers. */
export const debut: Debut = {
  title: ['Десять секунд света', 'Ten seconds of light'],
  goal: [
    'Сообщи о неисправности устно и письменно и добейся, чтобы пришёл мастер.',
    'Report a fault aloud and in writing, and get somebody to come.',
  ],
  listening: { first: [2, 9], again: [4, 7] },
  tasks: [
    meaning(
      'Kiedy na schodach robi się ciemno?',
      {
        lines: [
          [
            'teodor',
            'Dziesięć sekund temu włączyłem światło, a teraz znowu przestało świecić. Do naszych drzwi brakuje mi dwóch sekund!',
          ],
        ],
      },
      'przestało świecić',
      [
        'Kiedy Teodor otwiera drzwi.',
        'Zanim Teodor dojdzie do drzwi.',
        'Kiedy Teodor włącza światło.',
      ],
      1,
      ['Где Теодор, когда проходят десять секунд?', 'Where is Teodor when the ten seconds are up?'],
      [
        'Przestało świecić – погасло. Brakuje mi dwóch sekund – мне не хватает двух секунд, и до дверей Теодор идёт на ощупь.',
        'Przestało świecić: it went out. Brakuje mi dwóch sekund: I’m two seconds short, so he does the last steps by touch.',
      ]
    ),
    meaning(
      'Co Teodor zrobił w sprawie światła na schodach?',
      {
        lines: [
          ['karolina', 'Zrobiłeś coś z tym światłem na schodach?'],
          ['teodor', 'Zaraz po śniadaniu…'],
          ['karolina', 'Poszedłeś do pana Rudka?'],
          [
            'teodor',
            'Oczywiście. Zgłosiłem usterkę panu Rudkowi. Na piśmie, w dwóch egzemplarzach.',
          ],
        ],
      },
      'zgłosiłem usterkę',
      ['Opisał awarię w piśmie.', 'Zadzwonił do pana Rudka.', 'Potwierdził naprawę na piśmie.'],
      0,
      [
        'Что именно Теодор сообщил Рудеку и в каком виде?',
        'What did Teodor tell Rudek, and how did he do it?',
      ],
      [
        'Zgłosić usterkę значит «сообщить о неисправности». Теодор сделал это письменно (na piśmie), даже в двух экземплярах.',
        'Zgłosić usterkę means to report a fault. Teodor did it in writing (na piśmie) and even made two copies.',
      ]
    ),
    tiles(
      [
        'Надо вызвать электрика, пока никто не упал.',
        'We need to get an electrician in before somebody falls.',
      ],
      [
        'Trzeba zadzwonić po elektryka, zanim ktoś upadnie.',
        'Trzeba po elektryka zadzwonić, zanim ktoś upadnie.',
        'Po elektryka trzeba zadzwonić, zanim ktoś upadnie.',
        'Zanim ktoś upadnie, trzeba zadzwonić po elektryka.',
        'Zanim ktoś upadnie, trzeba po elektryka zadzwonić.',
      ],
      'nikt do wywołać',
      [
        'В «пока никто не упал» два отрицания. По-польски не останется ни одного.',
        'The electrician has to come. And before somebody falls, Polish needs the future.',
      ],
      [
        'Пока никто не упал – zanim ktoś upadnie: отрицание исчезает. Вызвать – zadzwonić po, а wywołać можно разве что скандал.',
        'Zadzwonić po elektryka: to get him to come. After zanim the verb is in the future here: zanim ktoś upadnie.',
      ]
    ),
    scene(
      'Który temat pasuje do tego listu?',
      { context: letter },
      ['Skarga na elektryka', 'Zaproszenie na kolację', 'Prośba o naprawę światła'],
      2,
      [
        'Найди, о чём Теодор просит. Это ближе к концу.',
        'Look for what Teodor is asking for. It’s towards the end.',
      ],
      [
        'Uprzejmie zgłaszam…, w związku z tym uprzejmie proszę, żeby… – готовый каркас официального письма. Ужин у Джейсона – только довод.',
        'Uprzejmie zgłaszam…, w związku z tym uprzejmie proszę, żeby…: a ready frame for a formal letter. Dinner at Dzejson’s is only the evidence.',
      ]
    ),
    scene(
      'Dlaczego pan Rudek mógł nie zauważyć usterki?',
      { context: letter },
      ['Mieszka niżej od Teodora.', 'Chodzi szybciej od Teodora.', 'Nie wychodzi wieczorem.'],
      0,
      [
        'Кто на каком этаже живёт и сколько туда идти?',
        'Who lives on which floor, and how long does it take to get there?',
      ],
      [
        'До первого польского этажа десяти секунд хватает, и Рудек всегда входит при свете. Natomiast противопоставляет: ему – да, а вот Теодору – нет.',
        'Ten seconds are enough for the first floor, so Rudek always gets home in the light. Natomiast marks the contrast: he does, whereas Teodor doesn’t.',
      ]
    ),
    tiles(
      [
        'Свет не сломался. Это вы слишком медленно ходите.',
        'The light hasn’t broken. It’s you who walk too slowly.',
      ],
      [
        'Światło się nie zepsuło. To państwo chodzą za wolno.',
        'Światło nie zepsuło się. To państwo chodzą za wolno.',
        'Światło się nie zepsuło. To państwo za wolno chodzą.',
        'Światło nie zepsuło się. To państwo za wolno chodzą.',
        'Nie zepsuło się światło. To państwo chodzą za wolno.',
        'Nie zepsuło się światło. To państwo za wolno chodzą.',
        'To państwo chodzą za wolno. Światło się nie zepsuło.',
        'To państwo za wolno chodzą. Światło się nie zepsuło.',
      ],
      'chodzić zepsuł wolny',
      [
        'Так ответил Рудек, а он никому не говорит wy.',
        'This is Rudek’s answer, and he never says wy to anybody.',
      ],
      [
        'Вежливое «вы» к нескольким людям – państwo, а глагол при нём как при «они»: państwo chodzą.',
        'The polite “you” for several people is państwo, and its verb is the “they” form: państwo chodzą.',
      ]
    ),
    {
      ...next(
        [
          [
            'narrator',
            'Światło na schodach gaśnie za wcześnie, dlatego wszyscy zaczęli biegać. Pan Rudek nie śpi od trzech dni.',
          ],
          ['karolina', 'Panie Rudku, zdążyłam przed ciemnością! Dziewięć sekund z zakupami!'],
        ],
        'rudek',
        [
          'Gratuluję. Proszę biegać jeszcze częściej.',
          'Gratuluję. Już dzwonię po elektryka.',
          'Gratuluję. Nareszcie jest spokojnie.',
        ],
        1,
        ['Чего Рудеку не хватает уже три дня?', 'What has Rudek been missing for three days?'],
        [
          'Dzwonię po elektryka – вызываю электрика. Письмо Рудека не убедило, зато убедил топот.',
          'Dzwonię po elektryka: I’m getting an electrician in. The letter didn’t convince him, but the running did.',
        ]
      ),
      prompt: 'Co powie pan Rudek, żeby wreszcie się wyspać?',
    },
    reply(
      ['Предложи вызвать Джейсона.', 'Suggest getting Dzejson to come.'],
      [
        [
          'teodor',
          'Elektryk ma czas dopiero w piątek, a ja stoję po ciemku z gorącą zupą! Co robić?',
        ],
      ],
      [
        'Zadzwoń po Dzejsona.',
        'Dzwoń po Dzejsona.',
        'To zadzwoń po Dzejsona.',
        'Zadzwońmy po Dzejsona.',
        'Zadzwonię po Dzejsona.',
        'Zaraz zadzwonię po Dzejsona.',
        'Może zadzwoń po Dzejsona.',
        'Może zadzwońmy po Dzejsona.',
        'Może zadzwonisz po Dzejsona?',
        'Może zadzwonimy po Dzejsona?',
        'A może zadzwonisz po Dzejsona?',
        'A może zadzwonimy po Dzejsona?',
        'A może zadzwonić po Dzejsona?',
        'Możesz zadzwonić po Dzejsona.',
        'Możemy zadzwonić po Dzejsona.',
        'Musisz zadzwonić po Dzejsona.',
        'Trzeba zadzwonić po Dzejsona.',
        'Proponuję zadzwonić po Dzejsona.',
        'Wezwij Dzejsona.',
        'Wezwijmy Dzejsona.',
        'Może wezwiemy Dzejsona?',
        'Zawołaj Dzejsona.',
        'Zawołajmy Dzejsona.',
        'Poproś o pomoc Dzejsona.',
        'Poproś Dzejsona o pomoc.',
      ],
      [
        'Джейсон должен прийти. Какой нужен предлог?',
        'Dzejson has to come round. Which preposition does that?',
      ],
      [
        'Zadzwoń po Dzejsona – пусть придёт. Zadzwoń do Dzejsona – можно и просто поболтать, а суп тем временем остынет.',
        'Zadzwoń po Dzejsona brings him here. Zadzwoń do Dzejsona may end in a nice chat, and the soup gets cold.',
      ]
    ),
    meaning(
      'Dlaczego pan Rudek nie śpi?',
      {
        lines: [
          ['dzejson', 'Trzy dni temu naprawiłem światło, panie Rudku. Przestało gasnąć!'],
          ['rudek', 'Zauważyłem. Nie śpię trzecią noc.'],
        ],
      },
      'przestało gasnąć',
      [
        'Na schodach jest ciągle ciemno.',
        'Sąsiedzi ciągle biegają.',
        'Na schodach jest ciągle jasno.',
      ],
      2,
      ['Gasnąć – гаснуть. Теперь прибавь przestało.', 'Gasnąć is to go out. Now add przestało.'],
      [
        'Przestało świecić – погасло, przestało gasnąć – горит без остановки. Джейсон починил свет даже слишком хорошо.',
        'Przestało świecić: it went out. Przestało gasnąć: it never goes out any more. Dzejson has repaired it a little too well.',
      ]
    ),
    write(
      [
        'Напиши электрику: сообщи о неисправности, опиши её и спроси, когда он может прийти.',
        'Write to the electrician: report the fault, describe it and ask when he can come.',
      ],
      'Dzień dobry, chcę zgłosić usterkę. Światło na schodach przestało gasnąć i świeci całą noc. Kiedy mógłby pan przyjść?',
      'Writes a short polite message to the electrician: reports a fault, says that the light on the stairs does not go out any more or shines all night, and asks for a visit.',
      [
        'Начни с chcę zgłosić usterkę, а закончи вопросом с kiedy.',
        'Start with chcę zgłosić usterkę and end with a question: kiedy…?',
      ],
      [
        'Неисправность, подробность, вопрос: zgłaszam…, przestało…, kiedy mógłby pan przyjść? Мастеру этого хватит, и Рудеку тоже.',
        'The fault, one detail, a question: zgłaszam…, przestało…, kiedy mógłby pan przyjść? That’s all a repairman needs.',
      ],
      [
        [
          'rudek',
          'Światło świeci trzecią noc, a pan Dzejson mówi, że to sukces. Proszę napisać do elektryka, zanim zrobi to pan Teodor. Krótko.',
        ],
      ]
    ),
  ],
};

export const words: Words = {
  poszedłeś: ['ты пошёл', 'you went'],
  'brakuje mi dwóch sekund': ['мне не хватает двух секунд', 'I’m two seconds short'],
  'dołączam do listu': ['прилагаю к письму', 'is attached'],
  elektryk: ['электрик', 'the electrician'],
  elektryka: ['электрика', 'an electrician'],
  gaśnie: ['гаснет', 'goes out'],
  'mógł nie zauważyć usterki': ['мог не заметить неисправность', 'may not have noticed the fault'],
  'na drugie idę': ['на второй я иду', 'the second takes me'],
  'na którym pan mieszka': ['на котором вы живёте', 'where you live'],
  'na piśmie': ['письменно', 'in writing'],
  'napisać do elektryka': ['написать электрику', 'write to the electrician'],
  'od trzech dni': ['уже три дня', 'for three days'],
  'po dziesięciu sekundach': ['через десять секунд', 'after ten seconds'],
  'pomyliłem drzwi': ['я ошибся дверью', 'I got the wrong door'],
  'przed ciemnością': ['до темноты', 'before it got dark'],
  'przestało gasnąć': ['перестал гаснуть', 'has stopped going out'],
  'przestało świecić': ['погас', 'has gone out'],
  'robi się ciemno': ['становится темно', 'it gets dark'],
  sukces: ['успех', 'a success'],
  'światło świeci trzecią noc': ['свет горит третью ночь', 'the light’s been on three nights'],
  'tabelę z wynikami pomiarów': ['таблицу с результатами измерений', 'a table of my measurements'],
  'w dwóch egzemplarzach': ['в двух экземплярах', 'in two copies'],
  'w sprawie światła': ['по поводу света', 'about the light'],
  'w tym czasie dojść': ['за это время дойти', 'get there in that time'],
  'w związku z tym': ['в связи с этим', 'for this reason'],
  włączyłem: ['я включил', 'I switched on'],
  'z tym światłem': ['с этим светом', 'about that light'],
  'z zakupami': ['с покупками', 'with my shopping'],
  'dlatego wszyscy zaczęli biegać': [
    'поэтому все начали бегать',
    'so everybody has started running',
  ],
  zdążyłam: ['я успела', 'I made it'],
  'uprzejmie zgłaszam usterkę': ['сообщаю о неисправности', 'I wish to report a fault'],
  'uprzejmie proszę': ['вежливо прошу', 'I kindly ask'],
  'zadzwonił pan po elektryka': ['вы вызвали электрика', 'that you call an electrician in'],
  'jeszcze w tym tygodniu': ['ещё на этой неделе', 'before the week is out'],
  'nie śpię trzecią noc': ['не сплю третью ночь', 'my third night without sleep'],
  'zgłosiłem usterkę': ['я сообщил о неисправности', 'I’ve reported the fault'],
  'z gorącą zupą': ['с горячим супом', 'with hot soup'],
  'zrobiłeś coś': ['ты что-то сделал', 'have you done anything'],
};
