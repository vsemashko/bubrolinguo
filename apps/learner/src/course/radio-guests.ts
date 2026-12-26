import { bi, type Lesson, type Task } from '../concert/schema.ts';
import { scene } from './author.ts';
import type { Unit } from './course.ts';

/** A short live exchange just before the next part of the same story. The caller
 * supplies the decisive detail. Keep the final twist and the original question IDs. */
const calls: Record<
  string,
  { before: number; glossary?: Lesson['glossary']; question: ReturnType<typeof scene> }
> = {
  t01u1: {
    before: 4,
    question: scene(
      'Kiedy najwcześniej Iwona może być u fryzjera?',
      {
        lines: [
          [
            'iwona',
            'Dzień dobry, tu Iwona z kawiarni naprzeciwko salonu. Ja bym chętnie skorzystała z tego okienka o trzeciej.',
          ],
          ['karolina', 'A o której kończy pani pracę?'],
          [
            'iwona',
            'Za dziesięć trzecia. Nie, przepraszam, dziesięć po trzeciej! I jeszcze pięć minut na zamknięcie kasy i przejście przez ulicę.',
          ],
          ['karolina', 'To co robimy, pani Iwono?'],
          ['iwona', 'Niech ktoś inny skorzysta.'],
        ],
      },
      ['Pięć minut przed trzecią.', 'Kwadrans po trzeciej.', 'Dziesięć minut po trzeciej.'],
      1,
      [
        'Ивона поправляет себя. К какому времени нужно прибавить пять минут?',
        'Iwona corrects herself. Which time do you add five minutes to?',
      ],
      [
        'Сначала Ивона говорит «без десяти три», затем исправляется на dziesięć po trzeciej, то есть 15:10. Ещё пять минут, и в 15:15 она у парикмахера.',
        'Iwona changes ten to three to dziesięć po trzeciej, ten past three. Five more minutes puts her at the salon at 3:15.',
      ]
    ),
  },
  t01u2: {
    before: 4,
    glossary: { 'a drugą': bi('а вторую', 'and the other one') },
    question: scene(
      'Ile bułek zjadł Marek?',
      {
        lines: [
          ['marek', 'Dzień dobry, Marek jestem. Ja jeszcze bez śniadania, a pies już po drugim.'],
          ['professor', 'Drugim? Przecież cukiernię otwierają dopiero o siódmej!'],
          [
            'marek',
            'No tak. Dwie bułki kupiłem po drodze. Jedną porwał mi z ręki, a drugą… Zaraz, gdzie jest ta druga?',
          ],
          ['professor', 'Może pan zajrzy do torby?'],
          ['marek', 'Zaglądam. Został sam papier.'],
        ],
      },
      ['Jedną z dwóch.', 'Obie po drodze.', 'Ani jednej.'],
      2,
      [
        'Сравни, кто уже позавтракал, а кто ещё нет.',
        'Listen for who has already had breakfast and who is still waiting.',
      ],
      [
        'Марек говорит ja jeszcze bez śniadania, он всё ещё без завтрака. Одну булочку пёс выхватил у него из руки, а от второй осталась только бумага.',
        'Ja jeszcze bez śniadania means Marek still hasn’t had breakfast. The dog snatched one roll and all that’s left of the other is the wrapper.',
      ]
    ),
  },
  t01u3: {
    before: 6,
    glossary: { oddałam: bi('я вернула', 'I gave it back'), swój: bi('свой', 'my own') },
    question: scene(
      'Co się stało z zielonym parasolem pana Rudka?',
      {
        lines: [
          [
            'elzbieta',
            'Tu Elżbieta, sąsiadka pana Rudka. Dzwonię w sprawie tego parasola. Zaszło małe nieporozumienie.',
          ],
          ['karolina', 'Czyli wcale go pani nie oddała?'],
          [
            'elzbieta',
            'Oddałam, tylko że swój. Tamten zielony, który pożyczyłam od pana Rudka, został kiedyś w pociągu.',
          ],
          ['karolina', 'A ten, który mu pani dała?'],
          [
            'elzbieta',
            'Niebieski. Kupiłam go dla siebie. Nawet imię napisałam na rączce, żeby znowu nie zgubić.',
          ],
        ],
      },
      ['Wciąż jest u sąsiadki.', 'Został w pociągu.', 'Wrócił do właściciela.'],
      1,
      [
        'В рассказе два зонта. О каком из них Эльжбета говорит tamten?',
        'There are two umbrellas. Which one does Elżbieta call tamten?',
      ],
      [
        'Слово swój относится к Эльжбете. Зелёный зонт Рудека остался в поезде, и она отдала ему собственный синий.',
        'Swój refers to Elżbieta. She left Rudek’s green umbrella on a train and gave him her own blue one.',
      ]
    ),
  },
  t01u4: {
    before: 5,
    question: scene(
      'Po co grupa z ceramiki poszła do kawiarni?',
      {
        lines: [
          [
            'tomek',
            'Halo, tu Tomek z domu kultury. Usłyszałem, że przekłada się ceramikę z jutra na dziś.',
          ],
          ['karolina', 'I co, już wszyscy w środku?'],
          [
            'tomek',
            'W środku tak, ale nie w sali. Pani od ceramiki zabrała całą grupę do kawiarni na dole.',
          ],
          ['karolina', 'Na kawę?'],
          ['tomek', 'Nie, po kubki. Ja tu z kluczem, a oni piętro niżej.'],
        ],
      },
      ['Po klucz do sali.', 'Na przerwę na kawę.', 'Po naczynia.'],
      2,
      [
        'Каролина предполагает, что группа пошла за кофе. Что отвечает Томек?',
        'Karolina guesses they went for coffee. How does Tomek respond?',
      ],
      [
        'Томек уточняет «Nie, po kubki». Группа пошла за кружками, а кружки — это посуда (naczynia). Ключ остался у Томека.',
        'Tomek corrects her with “Nie, po kubki”. They went to collect mugs, a kind of crockery (naczynia). Tomek still has the key.',
      ]
    ),
  },
  t01u5: {
    before: 4,
    glossary: { zdrowego: bi('здорового', 'a healthy one') },
    question: scene(
      'Na jak długo Zofia chce pożyczyć słuchaczowi fikusa?',
      {
        lines: [
          [
            'zofia',
            'Dzień dobry, Zofia z kwiaciarni przy rynku. Słucham tej historii o chorym fikusie i chyba mogę pomóc.',
          ],
          ['karolina', 'Ma pani coś na tę chorobę?'],
          ['zofia', 'Mam fikusa. Zdrowego. Mogę go pożyczyć na wieczór.'],
          ['karolina', 'To może go pani zawiezie?'],
          ['zofia', 'Chętnie bym zawiozła, ale mam już plany.'],
          ['karolina', 'A pani plany?'],
          ['zofia', 'Chcę wreszcie zamknąć sklep o czasie.'],
        ],
      },
      ['Na całe popołudnie.', 'Na jeden wieczór.', 'Na kilka dni.'],
      1,
      [
        'Зофья соглашается одолжить растение, а потом отказывается от доставки. Какой срок она называет сначала?',
        'Zofia agrees to lend the plant, then declines to deliver it. What time period does she offer at first?',
      ],
      [
        'Mogę go pożyczyć na wieczór значит «могу одолжить его на вечер». В словах chętnie bym zawiozła, ale… Зофья вежливо отказывается его везти.',
        'Mogę go pożyczyć na wieczór means “I can lend it for the evening”. With chętnie bym zawiozła, ale… Zofia politely declines to deliver it.',
      ]
    ),
  },
  t02u1: {
    before: 6,
    question: scene(
      'Ile zdjęć kałuży wystarczy Piotrowi?',
      {
        lines: [
          [
            'piotr',
            'Dzień dobry, Piotr z administracji. Słucham was w samochodzie. Panie Teodorze, ta kałuża na schodach jeszcze jest?',
          ],
          ['teodor', 'Jest. Już mam ścierkę, zaraz ją…'],
          ['piotr', 'Chwileczkę! Zanim pan ją wytrze, proszę mi ją pokazać.'],
          ['teodor', 'To mam tu stać i czekać, aż pan przyjedzie?'],
          [
            'piotr',
            'Ale skąd! Ma pan telefon, prawda? Jedno zdjęcie wystarczy. A drugie na wszelki wypadek.',
          ],
        ],
      },
      ['Jedno.', 'Koniecznie dwa.', 'Żadne.'],
      0,
      [
        'Обрати внимание, о какой фотографии Пётр говорит na wszelki wypadek.',
        'Which picture does Piotr mention as a precaution, na wszelki wypadek?',
      ],
      [
        'Jedno zdjęcie wystarczy значит «достаточно одной фотографии». Вторую Пётр предлагает сделать на всякий случай, прежде чем Теодор вытрет пол.',
        'Jedno zdjęcie wystarczy means “one photo is enough”. Piotr suggests a second picture just in case, before Teodor wipes up the water.',
      ]
    ),
  },
  t02u2: {
    before: 6,
    question: scene(
      'Co się stało, gdy klient po cichu wszedł do warsztatu?',
      {
        lines: [
          [
            'kamil',
            'Halo, Kamil z warsztatu. Słyszałem, że pan Rudek chce oddać nagrodę. Mogę ją przejąć? U mnie radio też się zepsuło.',
          ],
          ['karolina', 'Też przestało grać?'],
          ['kamil', 'Gorzej. Jak ktoś wchodzi do warsztatu, radio zaczyna grać.'],
          ['karolina', 'Czyli włącza się, kiedy ktoś otwiera…'],
          [
            'kamil',
            'Też tak myślałem. Ale dziś klient wszedł po cichu i nic. Dopiero jak powiedział „dzień dobry”, usłyszałem pani głos.',
          ],
          ['karolina', 'Dzień dobry, panie Kamilu!'],
          ['kamil', 'No i znowu!'],
        ],
      },
      ['Radio nadal milczało.', 'Radio od razu zagrało.', 'Radio nagle przestało grać.'],
      0,
      [
        'Какая деталь заставила Камила отказаться от первой догадки? Обрати внимание на dopiero jak.',
        'What made Kamil change his mind? Listen for dopiero jak.',
      ],
      [
        'Клиент уже вошёл, а радио молчало. Оно заиграло, только когда прозвучало dzień dobry. В конце Каролина случайно повторяет опыт.',
        'The customer had already come in, but the radio stayed silent until he said dzień dobry. Karolina accidentally repeats the experiment.',
      ]
    ),
  },
  t02u3: {
    before: 6,
    question: scene(
      'W jakiej kolejności Agnieszka słyszy głos Bociany?',
      {
        lines: [
          [
            'agnieszka',
            'Przepraszam, że przeszkadzam. Tu Agnieszka z parteru. Pani Bociano, czy mogłaby pani na chwilę ściszyć radio?',
          ],
          ['bociana', 'Ojej, kochana, znowu za głośno śpiewam?'],
          [
            'agnieszka',
            'Ależ skąd, panią bardzo lubię. Tylko słyszę pani głos dwa razy. Najpierw przez sufit, a po chwili z głośnika u pani.',
          ],
          ['bociana', 'To może zejdę do pani i…'],
          ['agnieszka', 'Nie trzeba! Wystarczy, że zostanie ten pierwszy głos.'],
        ],
      },
      ['Z radia, potem przez sufit.', 'Z obu miejsc jednocześnie.', 'Przez sufit, potem z radia.'],
      2,
      [
        'Проследи за словами najpierw и po chwili. Откуда доносится первый звук?',
        'Listen for najpierw and po chwili. Where does the first sound come from?',
      ],
      [
        'Первым Агнешка слышит саму Бочану через потолок. Мешает второй голос из динамика. Ściszyć radio значит «убавить звук радио».',
        'Bociana’s own voice comes through the ceiling first. The second voice comes from her speaker. Ściszyć radio means to turn the radio down.',
      ]
    ),
  },
  t02u4: {
    before: 4,
    question: scene(
      'W który dzień Roman pracuje za Basię?',
      {
        lines: [
          [
            'roman',
            'Dzień dobry, tu Roman. Mogę potwierdzić, że schody były suche. Zostawiłem na nich gazety o wpół do szóstej.',
          ],
          ['teodor', 'Chwileczkę, przecież dzisiaj gazety przynosi pani Basia.'],
          [
            'roman',
            'Zwykle tak. Roznosimy je na zmianę. Wczoraj poprosiła, żebym wziął jej czwartek, a ona weźmie moją sobotę.',
          ],
          ['teodor', 'Czyli w sobotę też pan…'],
          ['roman', 'W sobotę? Ja? Będę spał do południa!'],
        ],
      },
      ['W sobotę.', 'W czwartek.', 'W poniedziałek.'],
      1,
      [
        'Кому обычно достаётся четверг? А кто в эту субботу сможет выспаться?',
        'Whose shift is Thursday normally? And who gets to sleep in this Saturday?',
      ],
      [
        'Роман взял четверг Баси, а она выйдет за него в субботу. Они поменялись сменами. Na zmianę значит «по очереди».',
        'Roman took Basia’s Thursday and she’ll take his Saturday. They swapped shifts. Na zmianę means “in turns”.',
      ]
    ),
  },
  t02u5: {
    before: 5,
    question: scene(
      'Jak Anka i jej koleżanka wpłacą kaucję?',
      {
        lines: [
          [
            'anka',
            'Cześć, tu Anka. Dzwonię w sprawie tego przytulnego mieszkania. My z koleżanką już się dogadałyśmy, tylko nie wiemy, czy jest jeszcze wolne.',
          ],
          ['karolina', 'Sekundkę, a jak się podzielicie kosztami? Wszystko po połowie?'],
          [
            'anka',
            'Tak miało być. Tylko że skoro biorę większy pokój, to powinnam co miesiąc płacić trochę więcej.',
          ],
          ['karolina', 'A kaucja?'],
          [
            'anka',
            'Całą przeleję ja. Ale jeszcze tego samego dnia połowa wróci do mnie od koleżanki. Za przeprowadzkę płaci ona.',
          ],
          ['karolina', 'Chwileczkę. My się jeszcze nie wyprowadzamy!'],
        ],
      },
      [
        'Każda wpłaci właścicielowi połowę.',
        'Całość przeleje koleżanka Anki.',
        'Całość przeleje Anka.',
      ],
      2,
      [
        'Раздели первый перевод денег и итоговые расходы. Что подруга вернёт Анке в тот же день?',
        'Separate the first transfer from the final cost. What will Anka’s friend pay her back that same day?',
      ],
      [
        'Анка сначала перечислит весь залог, а подруга вернёт ей половину. Ежемесячная плата у Анки выше из-за большой комнаты. Переезд оплачивает подруга.',
        'Anka transfers the whole deposit, then her friend reimburses half. Anka pays more monthly rent for the larger room, and her friend pays for the move.',
      ]
    ),
  },
};

/** Keep .01–.07 stable for the queue, mistakes and offline sessions from earlier versions. */
export function withRadioGuest(unit: Unit): Unit {
  const call = calls[unit.id];
  if (!call) return unit;
  return {
    ...unit,
    lessons: unit.lessons.map((lesson) => {
      if (lesson.kind !== 'radio') return lesson;
      const task: Task = { ...call.question, id: lesson.id + '.08', byEar: true };
      const tasks = lesson.tasks.slice();
      tasks.splice(call.before - 1, 0, task);
      return {
        ...lesson,
        tasks,
        ...(call.glossary && { glossary: { ...lesson.glossary, ...call.glossary } }),
      };
    }),
  };
}
