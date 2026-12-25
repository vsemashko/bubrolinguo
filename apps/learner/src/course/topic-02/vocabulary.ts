import type { Word } from '../vocabulary.ts';

type More = Pick<Word, 'about' | 'also' | 'like' | 'pair'>;
const word =
  (kind: Word['kind']) =>
  (pl: string, ru: string, en: string, example: string, more: More = {}): Word => ({
    ...{ pl, ru, en, example, kind },
    ...more,
  });
const noun = word('noun');
const verb = word('verb');
const other = word('other');

/** What to keep from each unit: its expressions and the most useful words of its lessons. */
export const vocabulary: Word[][] = [
  [
    other(
      'zanim',
      'прежде чем, пока не',
      'before (something happens)',
      'Pomyśl, *zanim* odpowiesz.'
    ),
    verb(
      'zakręcić',
      'закрутить, перекрыть',
      'to turn off (a tap)',
      'Szarlotko, *zakręć* zawór za pralką, zanim zalejemy sąsiadów!',
      { pair: 'zakręcać' }
    ),
    verb(
      'odkręcić',
      'открутить, открыть (кран)',
      'to turn on (a tap), to unscrew',
      '*Odkręć* kran i umyj ręce.',
      { about: 'zakręcić', pair: 'odkręcać' }
    ),
    verb(
      'zalać',
      'залить, затопить',
      'to flood',
      'Sąsiad z góry mył okna i *zalał* mi cały balkon.',
      { pair: 'zalewać', like: ['powódź'] }
    ),
    verb('ciec', 'течь, протекать', 'to leak', 'Ta butelka *cieknie*, cały plecak mam mokry!', {
      about: 'cieknie',
      also: ['cieknąć', 'przeciekać'],
      like: ['kapać'],
    }),
    other(
      'na wszelki wypadek',
      'на всякий случай',
      'just in case',
      'Weź parasol *na wszelki wypadek*.'
    ),
    noun('zawór', 'вентиль', 'a valve', 'Ale *zawór* jest dopiero w punkcie dziewiątym…', {
      like: ['kran', 'pokrętło'],
    }),
    noun(
      'pokrętło',
      'ручка (вентиля, прибора)',
      'a knob',
      'Tylko że *pokrętło* zostało mi w łapie.'
    ),
    noun(
      'kran',
      'кран',
      'a tap',
      'W tym hotelu ciekną wszystkie *krany*. Goście myślą, że to fontanny.'
    ),
    noun('rura', 'труба', 'a pipe', 'Odpadła jakaś *rura* i zza pralki leje się woda!'),
    noun(
      'kamienica',
      'старый городской дом',
      'a tenement house',
      'Dzień dobry, tu Karolina, na żywo ze schodów naszej *kamienicy*.'
    ),
    noun('sufit', 'потолок', 'a ceiling', 'Cieknie z *sufitu*, a nad nami nikt nie mieszka.'),
    noun(
      'wiadro',
      'ведро',
      'a bucket',
      'Nareszcie jest sucho, ale na wszelki wypadek zostawię *wiadro*.',
      { like: ['kapać'] }
    ),
    noun(
      'latarka',
      'фонарик',
      'a torch',
      'Słyszysz? Ktoś stuka w piwnicy. Weź *latarkę* i zadzwoń po Dzejsona.'
    ),
    noun(
      'prąd',
      'электричество, ток',
      'electricity',
      'Zapisz plik, zanim wyłączą *prąd*! Potem będzie za późno.'
    ),
    noun(
      'piętro',
      'этаж (parter не в счёт)',
      'a floor (not the ground floor)',
      'Kurier zostawił paczkę na trzecim *piętrze*, a ja mieszkam na drugim.'
    ),
    noun(
      'powódź',
      'наводнение',
      'a flood',
      'Wczoraj mieliśmy tu małą *powódź*, więc dziś pytam sąsiadów: co robicie, zanim wyjdziecie z domu?'
    ),
    verb('kapać', 'капать', 'to drip', 'Kran znowu *kapie* i nie mogę spać. Zakręć go mocniej.', {
      pair: 'kapnąć',
    }),
    noun(
      'segregator',
      'папка-регистратор',
      'a ring binder',
      'Spokojnie. Mamy na to instrukcję. Zielony *segregator*, strona siedemnasta.'
    ),
    verb(
      'wytrzeć',
      'вытереть',
      'to wipe up',
      'Podstaw wiadro i *wytrzyj* podłogę, zanim ktoś się poślizgnie.',
      { pair: 'wycierać' }
    ),
  ],
  [
    verb(
      'przestać',
      'перестать',
      'to stop (doing something)',
      'Kran *przestał* kapać, bo w ogóle nie ma wody.',
      { pair: 'przestawać' }
    ),
    verb('zacząć', 'начать', 'to start', 'Stół *zaczął* się chwiać. Masz śrubokręt?', {
      pair: 'zaczynać',
      like: ['zaczynać'],
    }),
    verb(
      'zadzwonić po',
      'вызвать по телефону',
      'to call somebody in',
      'Dzejson zaczął naprawiać kran. Teraz trzeba *zadzwonić po* hydraulika.',
      { pair: 'dzwonić po', also: ['wezwać'] }
    ),
    verb(
      'zgłosić',
      'сообщить, заявить',
      'to report',
      'Nikt nie *zgłosił* awarii, bo każdy myślał, że zrobił to ktoś inny.',
      { about: 'zgłosić usterkę', pair: 'zgłaszać' }
    ),
    other('w ogóle', 'вообще, совсем', 'at all', 'Na naszej ulicy *w ogóle* nie świecą latarnie.', {
      also: ['wcale'],
    }),
    noun(
      'usterka',
      'неисправность',
      'a fault',
      'Drukarka przestała drukować. *Usterkę* już zgłosiliśmy.',
      { like: ['awaria', 'zepsuć się'] }
    ),
    noun(
      'awaria',
      'поломка, сбой',
      'a breakdown',
      'Zgłosiliśmy *awarię* trzy dni temu i dalej nie mamy ciepłej wody.',
      { like: ['zepsuć się'] }
    ),
    noun('kaloryfer', 'батарея', 'a radiator', 'W nocy *kaloryfer* zaczął stukać.', {
      also: ['grzejnik'],
      like: ['piec', 'grzać'],
    }),
    noun('piec', 'котёл, печь', 'a boiler, a stove', 'Słyszycie? *Piec* zaczął mruczeć.', {
      like: ['grzać'],
    }),
    noun(
      'piwnica',
      'подвал',
      'a cellar',
      'Nie teraz, Szarlotko! Zaraz zamarznę. Idziemy do *piwnicy*!'
    ),
    noun(
      'fachowiec',
      'мастер, специалист',
      'a skilled worker',
      'Dobry *fachowiec* jest zawsze zajęty.',
      { like: ['hydraulik', 'złota rączka'] }
    ),
    noun(
      'hydraulik',
      'сантехник',
      'a plumber',
      'Dzień dobry, tu *hydraulik*. To u państwa cieknie kran?',
      { like: ['złota rączka'] }
    ),
    noun(
      'złota rączka',
      'мастер на все руки',
      'a handyman',
      'Siema, tu *złota rączka*! Naprawiam wszystko! Co się zepsuło?'
    ),
    noun('śrubokręt', 'отвёртка', 'a screwdriver', 'Stół zaczął się chwiać. Masz *śrubokręt*?'),
    noun('żarówka', 'лампочка', 'a light bulb', 'A *żarówka* nad lustrem świeci?'),
    verb(
      'ładować',
      'заряжать',
      'to charge (a battery)',
      'Telefon przestał się *ładować*, a mam w nim bilet.',
      { pair: 'naładować' }
    ),
    verb(
      'grzać',
      'греть',
      'to give off heat',
      'Kaloryfer przestał *grzać* we wtorek. Dziś jest piątek.'
    ),
    verb(
      'działać',
      'работать (о приборе)',
      'to work (of a device)',
      'Internet przestał *działać* w środku spotkania.',
      { pair: 'zadziałać' }
    ),
    verb(
      'zepsuć się',
      'сломаться',
      'to break down',
      'Cześć, tu Magda! *Zepsuł mi się* telefon, piszę z komputera siostry.',
      { about: 'zepsuł mi się', pair: 'psuć się', also: ['popsuć się'] }
    ),
    verb(
      'naprawić',
      'починить',
      'to repair',
      'Pierwsza nagroda: Dzejson przyjdzie i to *naprawi*. Druga nagroda: Dzejson nie przyjdzie.',
      { pair: 'naprawiać' }
    ),
    verb('stukać', 'стучать', 'to knock, to bang', 'Słyszysz? Ktoś *stuka* w piwnicy.', {
      pair: 'stuknąć',
      like: ['pukać'],
    }),
  ],
  [
    other(
      'czy mógłby pan',
      'не могли бы вы (мужчине)',
      'could you (to a man)',
      '*Czy mógłby pan* mówić ciszej? Dziecko właśnie zasnęło.',
      {
        also: ['mógłby pan', 'czy mogłaby pani', 'czy mogliby państwo', 'czy pan mógłby'],
        like: ['prośba'],
      }
    ),
    verb(
      'ściszyć',
      'сделать тише',
      'to turn down (the sound)',
      'Babciu, mogłabyś trochę *ściszyć* telewizor? Słychać go na ulicy.',
      { pair: 'ściszać', also: ['przyciszyć'], like: ['ciszej'] }
    ),
    other('ciszej', 'тише', 'more quietly', 'Czy mogliby państwo kłócić się trochę *ciszej*?'),
    other('słychać', 'слышно', 'one can hear', '*Słychać* nawet, jak sąsiad myje zęby.'),
    other(
      'przepraszam, że',
      'извините, что',
      'sorry for doing something',
      '*Przepraszam, że* przeszkadzam. U mnie słychać pani muzykę. Całą.'
    ),
    noun(
      'cisza nocna',
      'ночная тишина (с 22 до 6)',
      'quiet hours at night',
      'Od dwudziestej drugiej jest *cisza nocna*, więc ściszyliśmy muzykę i tańczymy w skarpetkach.'
    ),
    noun('hałas', 'шум', 'noise', 'Przepraszamy za *hałas*, wiercimy tylko dwie dziury dziennie.'),
    verb(
      'wstydzić się',
      'стесняться, стыдиться',
      'to be shy, to be embarrassed',
      '*Wstydzicie się* zapukać do drzwi? Napiszcie do nas, a ja przeczytam wasze prośby.'
    ),
    noun(
      'wiertarka',
      'дрель',
      'a drill',
      'Sąsiad kupił *wiertarkę*. Słychać, że jest zadowolony.',
      { like: ['wiercić'] }
    ),
    noun(
      'słuchawki',
      'наушники',
      'headphones',
      'Kuba, mógłbyś założyć *słuchawki*? Słychać, co szef o nas myśli.'
    ),
    noun('kapcie', 'тапки', 'slippers', 'Czy mógłby pan chodzić w *kapciach*, a nie w nartach?', {
      also: ['pantofle'],
    }),
    verb(
      'puszczać',
      'включать (музыку, фильм)',
      'to put on (music, a film)',
      'Czyli pan puka, profesor chodzi, Bociana protestuje, a ja *puszczam* muzykę…',
      { pair: 'puścić', also: ['włączać'] }
    ),
    noun(
      'kołysanka',
      'колыбельная',
      'a lullaby',
      'Pani Bociano… Czy mogłaby pani zaśpiewać *kołysankę*? Tylko cicho.'
    ),
    noun(
      'prośba',
      'просьба',
      'a request',
      'Wstydzicie się zapukać do drzwi? Napiszcie do nas, a ja przeczytam wasze *prośby*.'
    ),
    verb(
      'zasnąć',
      'заснуть',
      'to fall asleep',
      'Kochani, teraz jest za cicho. W ogóle nie *zasnę*.',
      { pair: 'zasypiać' }
    ),
    verb('szeptać', 'шептать', 'to whisper', 'Dlaczego *szepczesz*, skoro jesteśmy tu sami?', {
      pair: 'szepnąć',
    }),
    verb(
      'wiercić',
      'сверлить',
      'to drill',
      'Przepraszamy za hałas, *wiercimy* tylko dwie dziury dziennie.'
    ),
    verb(
      'pukać',
      'стучать (в дверь)',
      'to knock (at a door)',
      'Od soboty co noc ktoś do mnie *puka*. Zawsze trzy razy.',
      { pair: 'zapukać' }
    ),
    verb(
      'zwrócić uwagę',
      'сделать замечание',
      'to ask somebody to stop, to point out',
      'W autobusie ktoś całą drogę głośno rozmawiał przez telefon i nikt nie *zwrócił mu uwagi*.',
      { pair: 'zwracać uwagę' }
    ),
    other(
      'uprzejmy',
      'вежливый',
      'polite',
      'Sąsiad był bardzo *uprzejmy*: ściszył radio i sam zaczął śpiewać.',
      { also: ['uprzejma', 'uprzejme', 'grzeczny'] }
    ),
  ],
  [
    other(
      'na zmianę',
      'по очереди',
      'by turns',
      'Zmywamy *na zmianę*, ale brudzimy wszyscy naraz.',
      { like: ['kolej', 'zamienić się'] }
    ),
    noun('kolej', 'очередь, черёд', 'a turn', 'Leje. Czyja dziś *kolej* wyjść z psem?', {
      about: 'czyja kolej',
    }),
    verb(
      'umówić się, że',
      'договориться, что',
      'to agree that',
      '*Umówiliśmy się, że* wrócisz przed północą, a jest już druga!',
      { about: 'umawialiśmy się, że', pair: 'umawiać się, że', like: ['dogadać się'] }
    ),
    verb(
      'zamienić się',
      'поменяться',
      'to swap',
      'Nie mogę, to już nie moja kolej! *Zamieniłam się* z Dzejsonem.',
      { pair: 'zamieniać się' }
    ),
    other(
      'za mnie',
      'за меня, вместо меня',
      'in my place',
      'Odbierzesz *za mnie* paczkę? Kurier boi się mojego psa.',
      { also: ['zamiast mnie'] }
    ),
    other(
      'na zapas',
      'впрок, заранее',
      'in advance, to have a supply',
      'Dlaczego? Zupę można ugotować *na zapas*!'
    ),
    noun(
      'dyżur',
      'дежурство',
      'a turn of duty',
      'Mam *dyżur* w sylwestra. Kto się ze mną zamieni? Dorzucam ciasto!',
      { like: ['grafik'] }
    ),
    noun(
      'grafik',
      'график, расписание дежурств',
      'a rota',
      'Chwileczkę, mam *grafik*. Niebieski to ja, czerwony to ty, żółty to Szarlotka.'
    ),
    noun(
      'klatka schodowa',
      'лестничная клетка',
      'a stairwell',
      'Gazety dziś nie mam, więc czytam tablicę ogłoszeń na naszej *klatce schodowej*.'
    ),
    other(
      'podobno',
      'говорят, вроде бы',
      'apparently, so they say',
      'Dzejson, dobrze, że jesteś! *Podobno* dziś ty sprzątasz naszą łazienkę.'
    ),
    noun(
      'worek',
      'мешок',
      'a sack, a bin bag',
      'Kto zabrał mój kostium? Był w czarnym *worku* pod drzwiami!'
    ),
    verb(
      'zmywać',
      'мыть посуду',
      'to wash up',
      '*Zmywamy* na zmianę, ale brudzimy wszyscy naraz.',
      { pair: 'pozmywać', also: ['myć naczynia', 'zmywać naczynia'] }
    ),
    noun(
      'odkurzacz',
      'пылесос',
      'a vacuum cleaner',
      'Pożyczysz mi *odkurzacz*? Dziś moja kolej udawać, że sprzątam.'
    ),
    noun(
      'pranie',
      'стирка, бельё',
      'laundry',
      'Za godzinę przychodzi moja mama, a w łazience leży góra *prania*!'
    ),
    noun(
      'zlew',
      'раковина (на кухне)',
      'a kitchen sink',
      '*Zlew* jest pełny, zmywarka pusta, a Tomek leży na kanapie. Dziś jego kolej.'
    ),
    noun(
      'bałagan',
      'беспорядок',
      'a mess',
      'Umawialiśmy się, że twój *bałagan* zostaje w twoim pokoju.'
    ),
    noun('domofon', 'домофон', 'an intercom', '*Domofon* znowu zadzwonił u mnie.'),
    verb(
      'posprzątać',
      'убрать, прибраться',
      'to clean up',
      'Upiekłam mu ciasto, a on *posprząta* za mnie.',
      { pair: 'sprzątać' }
    ),
    verb('wynieść', 'вынести', 'to take out', '*Wynieś* za mnie śmieci, a ja pozmywam za ciebie.', {
      pair: 'wynosić',
    }),
    verb(
      'podlać',
      'полить',
      'to water',
      '*Podlałam* dziś kwiaty na schodach! Za wszystkich sąsiadów! Siedem razy!',
      { pair: 'podlewać' }
    ),
  ],
  [
    other(
      'skoro',
      'раз, поскольку',
      'since, given that',
      'O, wstajesz? *Skoro* idziesz do kuchni, to zrób mi herbatę.',
      { about: 'skoro…, to…' }
    ),
    other(
      'powinien',
      'должен, следует',
      'should',
      'Skoro płacisz za siłownię, to *powinieneś* tam czasem chodzić.',
      { also: ['powinna', 'powinno'] }
    ),
    verb(
      'dogadać się',
      'найти общий язык, договориться',
      'to work things out (with somebody)',
      'Jeden pilot, dwoje dzieci. Skoro nie umiecie *się dogadać*, to wyłączam telewizor.',
      { pair: 'dogadywać się', also: ['porozumieć się'] }
    ),
    other(
      'po połowie',
      'пополам',
      'half and half',
      'Skoro ja jem zupę, a ty homara, to nie płacimy *po połowie*.',
      { also: ['pół na pół'] }
    ),
    noun('kaucja', 'залог', 'a deposit', 'Skoro zostajecie, to po co wam *kaucja*?', {
      about: 'oddać kaucję',
      like: ['czynsz'],
    }),
    verb('oddać', 'вернуть, отдать', 'to give back', 'Dzejson, pan Rudek nie *oddał* nam kaucji!', {
      pair: 'oddawać',
      also: ['zwrócić'],
    }),
    noun(
      'właściciel',
      'владелец, хозяин',
      'an owner, a landlord',
      'Wyprowadziliśmy się w maju, a *właściciel* jeszcze nie oddał nam kaucji.'
    ),
    noun(
      'lokator',
      'жилец, квартирант',
      'a tenant',
      'A za szkody płacą *lokatorzy*. Strona szósta.',
      { also: ['najemca'] }
    ),
    noun(
      'umowa',
      'договор',
      'a contract',
      'W *umowie* jest napisane, że za naprawy płaci właściciel. Strona piąta.',
      { like: ['podpisać'] }
    ),
    noun(
      'czynsz',
      'плата за квартиру',
      'rent',
      '*Czynsz* i rachunki płacimy po połowie, ale z lodówki znika tylko moja połowa.'
    ),
    noun(
      'ogłoszenie',
      'объявление',
      'an ad, a notice',
      'Skoro nikt nie zadzwoni, to *ogłoszenie* jest dobre.'
    ),
    verb(
      'wynajmować',
      'снимать, сдавать',
      'to rent (from or to somebody)',
      '*Wynajmujemy* mieszkanie z kolegą. Z lodówki znika tylko moja połowa.',
      { pair: 'wynająć', like: ['wprowadzić się'] }
    ),
    other(
      'przy okazji',
      'заодно',
      'while one is at it',
      'Skoro jest taka ciężka, to *przy okazji* ćwiczę!'
    ),
    other(
      'za darmo',
      'бесплатно',
      'for free',
      'Skoro druga pizza jest *za darmo*, to powinniśmy zamówić dwie.',
      { also: ['bezpłatnie', 'gratis'] }
    ),
    other(
      'umeblowany',
      'меблированный',
      'furnished',
      'Było napisane „*umeblowane*”, a w środku stało jedno krzesło!',
      { also: ['umeblowana', 'umeblowane'] }
    ),
    verb(
      'rozłączyć się',
      'положить трубку',
      'to hang up',
      '*Rozłączyli się*! Skoro nie lubią opery, to nie powinni mieć telefonu!',
      { pair: 'rozłączać się', also: ['odłożyć słuchawkę'] }
    ),
    noun(
      'szkoda',
      'ущерб',
      'damage',
      'Tylko że pan przez cały miesiąc zapisywał w zeszycie nasze *szkody*…'
    ),
    other(
      'przytulny',
      'уютный',
      'cosy',
      'Skoro mieszkanie jest „*przytulne*”, to znaczy, że jest małe. Bardzo małe.',
      { also: ['przytulna', 'przytulne'] }
    ),
    verb('podpisać', 'подписать', 'to sign', 'Skoro nie rozumiesz umowy, to jej nie *podpisuj*.', {
      pair: 'podpisywać',
    }),
    verb(
      'wprowadzić się',
      'въехать, вселиться',
      'to move in',
      'Skoro *wprowadzamy się* w sobotę, to klucze powinniśmy dostać w piątek.',
      { pair: 'wprowadzać się' }
    ),
  ],
];
