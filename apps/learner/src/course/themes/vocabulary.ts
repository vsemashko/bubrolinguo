import type { Word } from '../vocabulary.ts';

type More = Pick<Word, 'also' | 'like' | 'pair'>;
const word =
  (kind: Word['kind']) =>
  (pl: string, ru: string, en: string, example: string, more: More = {}): Word => ({
    ...{ pl, ru, en, example, kind },
    ...more,
  });
const noun = word('noun');
const verb = word('verb');

/** Words that no unit teaches yet, theme by theme: health, travel, work, shopping, the office. */
export const vocabulary: Word[][] = [
  [
    noun(
      'przychodnia',
      'поликлиника',
      'a clinic',
      'W *przychodni* pan Rudek opowiada o swoim kolanie każdemu, kto usiądzie obok.'
    ),
    noun(
      'skierowanie',
      'направление к врачу',
      'a referral',
      'Bez *skierowania* nie zapiszą pana do kardiologa.'
    ),
    noun(
      'badanie',
      'обследование, анализ',
      'a medical test',
      'Na *badanie* krwi trzeba przyjść bez śniadania, więc wszyscy w kolejce są źli.'
    ),
    noun(
      'recepta',
      'рецепт на лекарство',
      'a prescription',
      'Lekarka wypisała mi *receptę* na tydzień bez telefonu.'
    ),
    noun(
      'lek',
      'лекарство',
      'a medicine',
      'Ten *lek* bierze się po jedzeniu, więc pan Rudek je teraz sześć razy dziennie.',
      { also: ['lekarstwo'] }
    ),
    noun(
      'objaw',
      'симптом',
      'a symptom',
      'Nie czytaj o *objawach* w internecie, bo znajdziesz u siebie wszystkie.',
      { also: ['symptom'] }
    ),
    noun('kaszel', 'кашель', 'a cough', 'Ten *kaszel* słychać aż na parterze. Idź do lekarza!'),
    noun('katar', 'насморк', 'a runny nose', 'Mam taki *katar*, że zupa pachnie mi jak woda.'),
    verb(
      'przeziębić się',
      'простудиться',
      'to catch a cold',
      'Bociana *przeziębiła się* i śpiewa teraz niżej niż Dzejson.',
      { pair: 'przeziębiać się' }
    ),
    noun(
      'zwolnienie',
      'больничный',
      'sick leave',
      'Jestem na *zwolnieniu* do piątku, a szef i tak dzwoni codziennie.',
      { also: ['zwolnienie lekarskie'] }
    ),
    verb(
      'wyzdrowieć',
      'выздороветь',
      'to recover',
      'Profesor *wyzdrowiał* w niedzielę wieczorem, akurat na poniedziałkowe zebranie.',
      { pair: 'zdrowieć' }
    ),
  ],
  [
    noun(
      'nocleg',
      'ночлег',
      'a place to stay the night',
      'Znaleźliśmy *nocleg* nad samym jeziorem. Dokładniej mówiąc, w łódce.'
    ),
    verb(
      'zarezerwować',
      'забронировать',
      'to book',
      '*Zarezerwowałam* pokój z widokiem na morze. Widać je z dachu.',
      { pair: 'rezerwować' }
    ),
    noun(
      'bagaż',
      'багаж',
      'luggage',
      'Mój *bagaż* poleciał do Lizbony, a ja wylądowałem w Gdańsku.',
      { like: ['walizka'] }
    ),
    noun(
      'lotnisko',
      'аэропорт',
      'an airport',
      'Na *lotnisko* przyjechaliśmy pięć godzin przed odlotem, bo profesor lubi mieć zapas.'
    ),
    noun(
      'peron',
      'платформа',
      'a platform',
      'Pociąg odjeżdża z *peronu* drugiego, a my stoimy na piątym.'
    ),
    noun(
      'przesiadka',
      'пересадка',
      'a change of trains or buses',
      'Na *przesiadkę* mamy sześć minut i trzy walizki.'
    ),
    noun(
      'wycieczka',
      'экскурсия, поездка',
      'a trip',
      'Szkolna *wycieczka* zgubiła się w muzeum i znalazła w bufecie.'
    ),
    noun(
      'przewodnik',
      'путеводитель, экскурсовод',
      'a guide, a guidebook',
      'Według *przewodnika* zamek jest za rogiem. Tylko że przewodnik ma czterdzieści lat.'
    ),
    verb(
      'zwiedzać',
      'осматривать город, музей',
      'to go sightseeing',
      'Dzejson *zwiedza* zamek i mówi tylko: „Kto tak krzywo położył te cegły?”.',
      { pair: 'zwiedzić' }
    ),
    noun(
      'pamiątka',
      'сувенир',
      'a souvenir',
      'Z każdej podróży Szarlotka przywozi *pamiątkę*, najczęściej kamień.'
    ),
  ],
  [
    noun(
      'rozmowa kwalifikacyjna',
      'собеседование',
      'a job interview',
      'Na *rozmowie kwalifikacyjnej* Dzejson naprawił im drzwi i od razu dostał pracę.'
    ),
    noun(
      'doświadczenie',
      'опыт',
      'experience',
      'Mam dziesięć lat *doświadczenia* w szukaniu pracy.'
    ),
    verb(
      'zatrudnić',
      'взять на работу',
      'to hire',
      'Opera *zatrudniła* pana Rudka jako stróża. Śpi bardzo czujnie.',
      { pair: 'zatrudniać' }
    ),
    noun(
      'szkolenie',
      'обучение, тренинг',
      'a training course',
      'Po *szkoleniu* „Jak odmawiać” nikt nie chciał posprzątać sali.'
    ),
    noun(
      'obowiązek',
      'обязанность',
      'a duty',
      'Do moich *obowiązków* należy podlewanie kwiatów i chwalenie szefa.'
    ),
    noun('nadgodziny', 'сверхурочные', 'overtime', 'Za *nadgodziny* płacą nam tu pizzą.'),
    noun(
      'podwyżka',
      'прибавка к зарплате',
      'a pay rise',
      'Poprosiłem o *podwyżkę*, a dostałem nowe krzesło.'
    ),
    noun(
      'współpracownik',
      'коллега по работе',
      'a co-worker',
      'Moi *współpracownicy* zjadają mi jogurt, ale zawsze ładnie przepraszają.',
      { also: ['kolega z pracy'] }
    ),
  ],
  [
    verb(
      'przymierzyć',
      'примерить',
      'to try on',
      'Bociana *przymierzyła* wszystkie kapelusze i kupiła parasol.',
      { pair: 'przymierzać' }
    ),
    noun(
      'promocja',
      'акция, скидка',
      'a special offer',
      'Kupiłem osiem kilo cytryn, bo była *promocja*.',
      { like: ['oferta', 'za darmo'] }
    ),
    noun('paragon', 'чек', 'a receipt', 'Bez *paragonu* nic nie wymienią, a mój zjadł pies.'),
    noun(
      'zwrot',
      'возврат',
      'a return, a refund',
      'Na *zwrot* mamy czternaście dni, ale nie dotyczy to prezentów od cioci.',
      { like: ['oddać', 'wymienić'] }
    ),
    verb(
      'wymienić',
      'обменять, заменить',
      'to exchange, to replace',
      'Chciałabym *wymienić* te buty na większe. Albo nogi na mniejsze.',
      { pair: 'wymieniać', like: ['zamienić się'] }
    ),
    noun(
      'reklamacja',
      'жалоба на купленную вещь',
      'a complaint about a product',
      'Złożyłam *reklamację*, bo ten budzik mnie nie budzi, tylko usypia.'
    ),
    noun(
      'gwarancja',
      'гарантия',
      'a guarantee',
      'Pralka zepsuła się dzień po upływie *gwarancji*. Punktualna maszyna!'
    ),
  ],
  [
    noun(
      'urząd',
      'учреждение, ведомство',
      'a public office',
      'W *urzędzie* są cztery okienka i jedna pani.'
    ),
    noun(
      'wniosek',
      'заявление',
      'an application',
      'Do *wniosku* trzeba dołączyć dwa zdjęcia i dużo cierpliwości.'
    ),
    verb(
      'wypełnić',
      'заполнить',
      'to fill in',
      'Proszę *wypełnić* ten formularz jeszcze raz, tym razem po polsku.',
      { pair: 'wypełniać' }
    ),
    verb(
      'złożyć',
      'подать документы',
      'to submit',
      'Dokumenty *złożyłem* w maju, a w czerwcu cały urząd się przeprowadził.',
      { pair: 'składać' }
    ),
    noun(
      'zaświadczenie',
      'справка',
      'a certificate',
      'Potrzebuję *zaświadczenia*, że nie potrzebuję zaświadczenia.'
    ),
    noun('opłata', 'плата, сбор', 'a fee', 'Czy za to czekanie jest jakaś dodatkowa *opłata*?', {
      like: ['czynsz', 'kaucja'],
    }),
    verb(
      'odebrać',
      'забрать, получить',
      'to collect, to pick up',
      'Dowód można *odebrać* od poniedziałku. Ten smutny pan na zdjęciu to ja.',
      { pair: 'odbierać' }
    ),
    verb(
      'załatwić',
      'уладить, оформить',
      'to get something sorted out',
      'Chciałam *załatwić* wszystko w jeden dzień. Dziś mija trzeci tydzień.',
      { pair: 'załatwiać' }
    ),
  ],
];
