import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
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
  noun('ból', 'боль', 'a pain', 'Na *ból* głowy pan Rudek poleca ciszę, najlepiej trzydniową.'),
  noun(
    'karetka',
    'скорая',
    'an ambulance',
    'Zanim przyjechała *karetka*, sąsiadka zdążyła zaparzyć wszystkim melisę.',
    { also: ['ambulans', 'pogotowie'] }
  ),
  noun(
    'uczulenie',
    'аллергия',
    'an allergy',
    'Mam *uczulenie* na orzechy, kurz i słowo „natychmiast”.',
    { also: ['alergia'] }
  ),
  noun(
    'ciśnienie',
    'давление',
    'blood pressure, pressure',
    'Kiedy sąsiad wyciąga wiertarkę, panu Rudkowi skacze *ciśnienie*.'
  ),
  noun(
    'zastrzyk',
    'укол',
    'an injection',
    'Dzejson podnosi sto kilo, ale przed *zastrzykiem* trzyma pielęgniarkę za rękę.'
  ),
  noun(
    'plaster',
    'пластырь',
    'a sticking plaster',
    'Naklej mi drugi *plaster*, bo dinozaur na pierwszym czuje się samotny.'
  ),
  noun(
    'siniak',
    'синяк',
    'a bruise',
    'Skąd ten *siniak*? Szedłem w nocy do kuchni i stół mi nie ustąpił.'
  ),
  verb(
    'skaleczyć się',
    'порезаться, пораниться',
    'to cut oneself',
    'Teodor *skaleczył się* kartką z życzeniami zdrowia.',
    { also: ['zranić się', 'zaciąć się'], pair: 'kaleczyć się' }
  ),
  verb(
    'zemdleć',
    'упасть в обморок',
    'to faint',
    'Profesor prawie *zemdlał*, kiedy student oddał pracę przed terminem.',
    { also: ['stracić przytomność'], pair: 'mdleć' }
  ),
  verb(
    'schudnąć',
    'похудеть',
    'to lose weight',
    '*Schudłam* dwa kilo! Wczoraj ważyłam się w zimowych butach.',
    { pair: 'chudnąć' }
  ),
  noun(
    'pogotowie',
    'служба скорой помощи',
    'an ambulance service',
    '*Pogotowie* przyjechało, zanim zdążyłam znaleźć kapcie i otworzyć drzwi.',
    { like: ['karetka'] }
  ),
  noun(
    'zabieg',
    'медицинская процедура',
    'a minor procedure',
    'Po *zabiegu* wolno mi jeść lody, więc właściwie nie narzekam.'
  ),
  noun(
    'operacja',
    'операция (у хирурга)',
    'an operation, surgery',
    '*Operacja* się udała: chirurg jest zadowolony, a pacjent już pyta o kolację.'
  ),
  noun(
    'szczepienie',
    'прививка',
    'a vaccination',
    'Po *szczepieniu* pan Rudek zażądał ciszy, koca i rosołu do łóżka.'
  ),
  noun(
    'gips',
    'гипс',
    'a plaster cast',
    'Cała klasa podpisała mi się na *gipsie*, więc trochę szkoda go zdejmować.'
  ),
  noun(
    'rana',
    'рана',
    'a wound',
    'Mała *rana*, duży plaster i jeszcze większa opowieść o krojeniu chleba.'
  ),
  noun(
    'blizna',
    'шрам',
    'a scar',
    'Ta *blizna* to pamiątka po pierwszej i ostatniej jeździe na deskorolce.'
  ),
  verb(
    'złamać',
    'сломать (кость, палку)',
    'to break',
    'Przy trzecim pytaniu formularza *złamałam* ołówek i poprosiłam o długopis.',
    { pair: 'łamać' }
  ),
  verb(
    'zarazić się',
    'заразиться',
    'to catch a disease',
    'W biurze wszyscy po kolei *zarażają się* katarem i miłością do pracy zdalnej.',
    { pair: 'zarażać się' }
  ),
  noun(
    'wysypka',
    'сыпь',
    'a rash',
    'Od nowego swetra mam *wysypkę*, więc wracam do starego, tego z dziurą.'
  ),
  noun(
    'zatrucie',
    'отравление',
    'poisoning, food poisoning',
    'Po tym *zatruciu* przez tydzień patrzyłem na sushi z daleka i z wyrzutem.'
  ),
  noun(
    'maść',
    'мазь',
    'an ointment',
    'Ta *maść* pomaga na kolano, a jej zapach pomaga znaleźć wolne miejsce w autobusie.'
  ),
  noun(
    'bandaż',
    'бинт',
    'a bandage',
    'Po nieudanej lekcji gotowania mam *bandaż* na palcu i pizzę na kolację.'
  ),
  noun(
    'krople',
    'капли (лекарство)',
    'medicinal drops',
    'Pan Rudek odliczał *krople* na sen i przy siódmej już spał.'
  ),
  noun(
    'odporność',
    'иммунитет, сопротивляемость',
    'immunity',
    'Moja *odporność* na choroby jest niezła, gorzej z odpornością na promocje.'
  ),
  noun(
    'pielęgniarka',
    'медсестра',
    'a nurse',
    '*Pielęgniarka* powiedziała, że nie będzie bolało, i prawie dotrzymała słowa.'
  ),
  verb(
    'kichać',
    'чихать',
    'to sneeze',
    'Bociana *kichnęła* w środku arii tak czysto, że widownia poprosiła o bis.',
    { pair: 'kichnąć' }
  ),
  verb(
    'kaszleć',
    'кашлять',
    'to cough',
    'Na koncercie nikt nie *kaszlał*, dopóki skrzypek nie uniósł smyczka.'
  ),
  verb(
    'leczyć',
    'лечить',
    'to treat, to cure',
    'Babcia *leczy* wszystko rosołem, łącznie ze złamanym sercem i zgubionym kluczem.',
    { pair: 'wyleczyć' }
  ),
  noun(
    'ulotka',
    'инструкция к лекарству, листовка',
    'a leaflet',
    'Przeczytałam *ulotkę* do końca i teraz mam wszystkie objawy po kolei.'
  ),
  noun(
    'przeziębienie',
    'простуда',
    'a cold',
    'Mam lekkie *przeziębienie*, więc cała rodzina przysyła mi przepisy na rosół.',
    { also: ['zaziębienie'], like: ['grypa', 'katar', 'zimny', 'zimno'] }
  ),
  noun(
    'grypa',
    'грипп',
    'the flu',
    'Lekarz mówi, że to *grypa*: tydzień w łóżku, dużo picia i żadnej pracy.',
    { like: ['przeziębienie'] }
  ),
  noun(
    'syrop',
    'сироп',
    'syrup, cough mixture',
    'Syn nie lubi lekarstw, ale o *syrop* malinowy pyta także wtedy, kiedy jest zdrowy.'
  ),
  noun(
    'apteka',
    'аптека',
    'a pharmacy, a chemist’s',
    'Weszłam do *apteki* po krople, a wyszłam z kremem, herbatką i bez kropli.'
  ),
  noun(
    'dentysta',
    'стоматолог, зубной врач',
    'a dentist',
    '*Dentysta* zapytał, kiedy ostatnio używałam nitki. Powinien pamiętać, był przy tym.',
    { also: ['stomatolog', 'dentystka'], like: ['lekarz', 'doktor'] }
  ),
  noun(
    'okulista',
    'окулист, глазной врач',
    'an eye doctor',
    'Profesor był u *okulisty* dwa razy: raz na badaniu, a raz po parasol, który tam zostawił.',
    { also: ['okulistka'], like: ['lekarz', 'doktor', 'specjalista'] }
  ),
  noun(
    'znieczulenie',
    'обезболивание, анестезия',
    'an anaesthetic',
    'Po *znieczuleniu* mówię tak niewyraźnie, że infolinia wreszcie łączy mnie z człowiekiem.'
  ),
];

export const gaps: Record<string, Gap> = {
  przychodnia: [
    'Zadzwoń do ___ przed ósmą, bo potem nie ma już wolnych numerków do lekarza.',
    'przychodni | wycieczki | promocji',
  ],
  skierowanie: [
    'Lekarz rodzinny dał mi ___ do specjalisty. Wizyta będzie za rok i dwa miesiące.',
    'skierowanie | szkolenie | lotnisko',
  ],
  badanie: [
    'Jutro mam ___ wzroku. Uczę się tych liter na pamięć.',
    'badanie | zaproszenie | doświadczenie',
  ],
  recepta: [
    'Tych tabletek nie sprzedadzą pani bez ___ od lekarza.',
    'recepty | podwyżki | pamiątki',
  ],
  lek: ['Czy ten ___ na gardło musi być taki gorzki?', 'lek | bagaż | wniosek'],
  objaw: ['Pierwszy ___ grypy? Nagle zgadzam się ze wszystkimi.', 'objaw | peron | paragon'],
  kaszel: [
    'Na każdym koncercie w najcichszym momencie słychać czyjś ___.',
    'kaszel | bagaż | nocleg',
  ],
  katar: [
    'Mam okropny ___. Zużyłem już trzy paczki chusteczek i jedną firankę.',
    'katar | wniosek | nocleg',
  ],
  'przeziębić się': [
    'Włóż szalik, bo się ___ i znowu będę ci robić herbatę z miodem.',
    'przeziębisz | upewnisz | dogadasz',
  ],
  zwolnienie: [
    'Lekarka dała mi ___ na pięć dni. Mam leżeć, pić herbatę i nie czytać maili z pracy.',
    'zwolnienie | lotnisko | szkolenie',
  ],
  wyzdrowieć: [
    'Leż w łóżku, aż ___. Naczynia poczekają na ciebie w zlewie.',
    'wyzdrowiejesz | zarezerwujesz | zatrudnisz',
  ],
  ból: [
    'Skąd ten ___ w plecach? W sobotę pomagałem wnosić pianino na piąte piętro.',
    'ból | katar | urlop',
  ],
  karetka: [
    'Dzwoń po ___, pan na przystanku upadł i nie może wstać. Ja z nim zostanę.',
    'karetkę | pamiątkę | wypłatę',
  ],
  uczulenie: [
    'Syn ma ___ na sierść, więc zamiast kota mamy żółwia. Żółw też jest niezadowolony.',
    'uczulenie | zwolnienie | doświadczenie',
  ],
  ciśnienie: [
    'Proszę położyć rękę na stole, zmierzę pani ___. Nie rozmawiamy teraz o teściowej.',
    'ciśnienie | uczulenie | doświadczenie',
  ],
  zastrzyk: [
    'Pielęgniarka zrobiła mi ___ w ramię tak szybko, że nie zdążyłem się przestraszyć.',
    'zastrzyk | przelew | nocleg',
  ],
  plaster: [
    'To tylko małe skaleczenie. Nakleimy ___ i za dwa dni nie będzie śladu.',
    'plaster | paragon | parasol',
  ],
  siniak: [
    'Po zderzeniu z szafką został mi na kolanie fioletowy ___. Szafka nie ma nawet rysy.',
    'siniak | paragon | peron',
  ],
  'skaleczyć się': [
    'Ostrożnie z tym nożem, bo się ___! Teodor wczoraj go naostrzył.',
    'skaleczysz | spakujesz | przeziębisz',
  ],
  zemdleć: [
    'Otwórzcie okno! Jest tak duszno, że zaraz ktoś ___, a to dopiero początek zebrania.',
    'zemdleje | zmarznie | wyzdrowieje',
  ],
  schudnąć: [
    'Żeby ___, szef zrezygnował z windy. Z pączków na zebraniach jeszcze nie.',
    'schudnąć | zmarznąć | zaparkować',
  ],
  pogotowie: [
    'Starsza pani zemdlała i nie odzyskuje przytomności. Niech ktoś natychmiast wezwie ___!',
    'pogotowie | hydraulika | dietetyka',
  ],
  zabieg: [
    'To tylko drobny ___: lekarka usunie panu tę kurzajkę w kwadrans i może pan iść.',
    'zabieg | remont | katar',
  ],
  operacja: [
    'Jutro mam ___ i od wieczora nie wolno mi nic jeść. Chirurg kazał przyjść o szóstej.',
    'operację | wycieczkę | rozmowę',
  ],
  szczepienie: [
    'Przed wyjazdem do Azji Karolina poszła na ___, żeby tam nie zachorować.',
    'szczepienie | zebranie | prześwietlenie',
  ],
  gips: [
    'Ręka jest złamana, więc lekarz założy ___ i każe go nosić przez sześć tygodni.',
    'gips | plaster | kompres',
  ],
  rana: [
    'Z ___ wciąż leci krew, więc przyciśnij gazę i na razie nie puszczaj.',
    'rany | blizny | rury',
  ],
  blizna: [
    'Po dawnym skaleczeniu została mu na brodzie mała ___, którą widać tylko z bliska.',
    'blizna | wysypka | chrypka',
  ],
  złamać: [
    'Nie stawaj na tym krześle, bo spadniesz i jeszcze ___ sobie nogę.',
    'złamiesz | umyjesz | ogolisz',
  ],
  'zarazić się': [
    'Trzymaj się dziś ode mnie z daleka, bo możesz się ___ grypą, a jutro masz egzamin.',
    'zarazić | pochwalić | zachwycić',
  ],
  wysypka: [
    'Po truskawkach dostałem czerwonej ___ i teraz wszystko mnie swędzi.',
    'wysypki | blizny | czkawki',
  ],
  zatrucie: [
    'Po nieświeżej rybie mam ___ i od rana biegam do łazienki.',
    'zatrucie | szczepienie | skierowanie',
  ],
  maść: [
    'Proszę smarować kolano tą ___ dwa razy dziennie, cienką warstwą.',
    'maścią | ulotką | tabletką',
  ],
  bandaż: [
    'Skręconą kostkę owinęli mi ciasno ___ i kazali przez tydzień nie biegać.',
    'bandażem | termometrem | syropem',
  ],
  krople: [
    'Nos mam całkiem zatkany, muszę po drodze kupić ___ do nosa.',
    'krople | tabletki | soczewki',
  ],
  odporność: [
    'Dzieci, które dużo biegają po dworze, mają lepszą ___ i rzadziej łapią katar.',
    'odporność | wymowę | wysypkę',
  ],
  pielęgniarka: [
    'Krew do badania pobiera u nas ___, a wyniki omawia potem lekarz.',
    'pielęgniarka | sprzątaczka | fryzjerka',
  ],
  kichać: [
    'Na strychu było tyle kurzu, że wszyscy od progu zaczęli głośno ___.',
    'kichać | chrapać | gwizdać',
  ],
  kaszleć: [
    'Od dymu z grilla zaczęłam tak ___, że musiałam szybko napić się wody.',
    'kaszleć | ziewać | chrapać',
  ],
  leczyć: [
    'Przeziębienia nie ma co ___ antybiotykami, bo zwykle to wirus.',
    'leczyć | podlewać | mierzyć',
  ],
  ulotka: [
    'Jak brać ten lek, sprawdź w ___ z pudełka. Wszystko tam jest, choć drobnym drukiem.',
    'ulotce | kolejce | przychodni',
  ],
  przeziębienie: [
    'To nie grypa, tylko zwykłe ___: trochę kataru, drapie w gardle i 37 stopni.',
    'przeziębienie | zatrucie | złamanie',
  ],
  grypa: [
    'Przeziębienie zaczyna się powoli, a ___ nagle: rano nic ci nie jest, wieczorem masz 39 stopni.',
    'grypa | alergia | kontuzja',
  ],
  syrop: [
    'Na kaszel dostałam ___. Mam go pić trzy razy dziennie po jednej łyżce.',
    'syrop | plaster | zastrzyk',
  ],
  apteka: [
    'Kod recepty mam w telefonie, teraz tylko muszę znaleźć ___ otwartą w niedzielę.',
    'aptekę | kawiarnię | szkołę',
  ],
  dentysta: [
    'Usiadłam w fotelu, szeroko otworzyłam usta, a ___ zapytał, jak minęły mi wakacje.',
    'dentysta | fryzjer | okulista',
  ],
  okulista: [
    '___ kazał mi zakryć jedno oko i czytać coraz mniejsze litery.',
    'Okulista | Dentysta | Kelner',
  ],
  znieczulenie: [
    'Dostałam ___ i przez dwie godziny nie czułam połowy twarzy, za to ząb nie bolał ani trochę.',
    'znieczulenie | zwolnienie | skierowanie',
  ],
};

export const signs: Record<string, Sign> = {
  przychodnia: 'medkit',
  skierowanie: 'trail-sign',
  badanie: 'pulse',
  recepta: 'reader',
  lek: 'medical',
  objaw: 'thermometer',
  kaszel: 'fa:head-side-cough',
  katar: 'water',
  'przeziębić się': 'mdi:thermometer-alert',
  zwolnienie: 'bed',
  wyzdrowieć: 'fitness',
  ból: 'flash',
  karetka: 'call',
  uczulenie: 'mdi:flower-pollen',
  ciśnienie: 'heart-half',
  zastrzyk: 'fa:syringe',
  plaster: 'bandage',
  siniak: 'ellipse',
  'skaleczyć się': 'cut',
  zemdleć: 'eye-off',
  schudnąć: 'scale',
  pogotowie: 'mdi:hospital-box',
  zabieg: 'mdi:medical-bag',
  operacja: 'mdi:hospital-building',
  szczepienie: 'fa:shield-virus',
  gips: 'fa:crutch',
  rana: 'mdi:blood-bag',
  blizna: 'mdi:circle-opacity',
  złamać: 'mdi:bone-off',
  'zarazić się': 'mdi:virus',
  wysypka: 'mdi:allergy',
  zatrucie: 'mdi:skull-crossbones',
  maść: 'mdi:lotion',
  bandaż: 'mdi:medical-cotton-swab',
  krople: 'mdi:eyedropper',
  odporność: 'mdi:shield-plus',
  pielęgniarka: 'mdi:mother-nurse',
  kichać: 'mdi:face-mask',
  kaszleć: 'mdi:emoticon-sick',
  leczyć: 'mdi:doctor',
  ulotka: 'mdi:note-text',
  przeziębienie: 'fa:head-side-mask',
  grypa: 'fa:thermometer',
  syrop: 'fa:prescription-bottle',
  apteka: 'fa:mortar-pestle',
  dentysta: 'fa:tooth',
  okulista: 'fa:glasses',
};
