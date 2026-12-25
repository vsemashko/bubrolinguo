import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'wzrok',
    'зрение',
    'eyesight',
    'Profesor ma słaby *wzrok*, więc grzecznie przywitał się z wieszakiem.'
  ),
  noun(
    'słuch',
    'слух (способность слышать)',
    'hearing',
    'Bociana ma tak dobry *słuch*, że słyszy, jak ktoś ziewa w ostatnim rzędzie.'
  ),
  noun(
    'zapach',
    'запах',
    'a smell',
    '*Zapach* kawy wyciągnął pana Rudka z łóżka skuteczniej niż trzy budziki.'
  ),
  verb(
    'pachnieć',
    'пахнуть (приятно)',
    'to smell nice',
    'Po kąpieli pies *pachniał* lawendą i patrzył na nas z wyrzutem.'
  ),
  verb(
    'powąchać',
    'понюхать',
    'to sniff',
    'Dzejson *powąchał* nowy szampon i o mało go nie zjadł.',
    { pair: 'wąchać' }
  ),
  verb(
    'poczuć',
    'почувствовать',
    'to feel, to sense',
    'Karolina *poczuła* się jak gwiazda, gdy ktoś poprosił ją o autograf na paragonie.',
    { also: ['wyczuć'], pair: 'czuć' }
  ),
  verb(
    'spojrzeć',
    'взглянуть',
    'to take a look',
    'Pan Rudek *spojrzał* na rachunek i usiadł z powrotem.',
    { also: ['popatrzeć'], pair: 'spoglądać' }
  ),
  verb(
    'gapić się',
    'пялиться',
    'to stare',
    'Pies *gapi się* na lodówkę z taką wiarą, że w końcu ją otworzyłam.'
  ),
  verb(
    'przyjrzeć się',
    'присмотреться, рассмотреть',
    'to look closely',
    'Teodor *przyjrzał się* paragonowi i znalazł masło policzone dwa razy.',
    { pair: 'przyglądać się' }
  ),
  verb(
    'obserwować',
    'наблюдать',
    'to observe',
    'Pan Rudek *obserwuje* parking zza firanki, społecznie i bez urlopu.',
    { pair: 'zaobserwować' }
  ),
  other(
    'widać',
    'видно',
    'you can see',
    'Po minie Szarlotki *widać*, że ktoś ruszył jej ciasto przed przyjściem gości.'
  ),
  other(
    'głuchy',
    'глухой',
    'deaf',
    'Zadzwoniłem do urzędu i usłyszałem tylko *głuchy* sygnał, a potem ciszę.'
  ),
  noun(
    'dźwięk',
    'звук',
    'a sound',
    'Na *dźwięk* budzika Dzejson robi dziesięć pompek, a potem znowu zasypia.'
  ),
  verb(
    'brzmieć',
    'звучать',
    'to sound',
    'Pomysł *brzmiał* świetnie, dopóki ktoś nie zapytał, kto to posprząta.',
    { pair: 'zabrzmieć' }
  ),
  verb(
    'skrzypieć',
    'скрипеть',
    'to creak',
    'Drzwi w kamienicy *skrzypią* tak, że listonosz nie musi dzwonić.',
    { pair: 'zaskrzypieć' }
  ),
  verb(
    'usłyszeć',
    'услышать',
    'to hear',
    'Pan Rudek udaje, że nie *słyszy*, ale słowo „obiad” łapie przez dwie ściany.',
    { pair: 'słyszeć' }
  ),
  noun(
    'światło',
    'свет (освещение)',
    'light',
    'Teodor od rana sprawdza, czy *światło* w lodówce naprawdę gaśnie po zamknięciu drzwi.'
  ),
  noun(
    'ciemność',
    'темнота',
    'darkness',
    'W *ciemności* pan Rudek szukał kontaktu i znalazł tort.'
  ),
  verb(
    'błyszczeć',
    'блестеть',
    'to shine',
    'Dzejson tak się nasmarował olejkiem, że *błyszczy* na całą plażę.'
  ),
  other(
    'przezroczysty',
    'прозрачный',
    'transparent',
    'Szarlotka postawiła tort w *przezroczystym* pudełku, żeby wszyscy mogli zazdrościć.'
  ),
  other(
    'gładki',
    'гладкий',
    'smooth',
    'Po wizycie u Dzejsona klient ma policzki *gładkie* jak talerz.'
  ),
  other(
    'szorstki',
    'шершавый, грубый на ощупь',
    'rough',
    'Pan Rudek ma sweter tak *szorstki*, że nikt nie próbuje go przytulać.'
  ),
  other(
    'miękki',
    'мягкий',
    'soft',
    'Kanapa u Szarlotki jest tak *miękka*, że goście wychodzą dopiero rano.'
  ),
  other(
    'twardy',
    'твёрдый, жёсткий',
    'hard',
    'Bociana mówi, że *twardy* fotel w operze to jedyny powód, dla którego ktoś jeszcze nie śpi.'
  ),
  other('lepki', 'липкий', 'sticky', 'Po lekcji pieczenia wszystkie klamki w domu są *lepkie*.'),
  other(
    'śliski',
    'скользкий',
    'slippery',
    'Mydło jest tak *śliskie*, że od rana gonimy je po łazience.'
  ),
  verb(
    'rozpoznać',
    'узнать, распознать',
    'to recognise',
    'Pies *rozpoznał* listonosza, mimo że ten zapuścił brodę.',
    { also: ['poznać'], pair: 'rozpoznawać' }
  ),
  verb(
    'odróżnić',
    'отличить (одно от другого)',
    'to tell apart',
    'Pan Rudek nie *odróżnia* bazylii od mięty, ale głośno broni swojego zdania.',
    { pair: 'odróżniać' }
  ),
];

export const gaps: Record<string, Gap> = {
  wzrok: [
    'Od ciągłego patrzenia w ekran psuje mi się ___ i małe literki się rozmazują.',
    'wzrok | słuch | apetyt',
  ],
  słuch: [
    'Stroiciel pianin musi mieć dobry ___, bo inaczej nie zauważy, że coś fałszuje.',
    'słuch | wzrok | węch',
  ],
  zapach: [
    'Z piekarni na dole dolatuje ___ świeżego chleba i od razu robię się głodna.',
    'zapach | smak | widok',
  ],
  pachnieć: [
    'W całym domu ___ cynamonem, bo Szarlotka od rana piecze jabłecznik.',
    'pachnie | smakuje | świeci',
  ],
  powąchać: [
    '___ to mleko, zanim wlejesz je do kawy, bo stoi otwarte od tygodnia.',
    'Powąchaj | Wypij | Przytul',
  ],
  poczuć: [
    'Gdy tylko weszłam do kuchni, ___ zapach spalenizny i rzuciłam się do piekarnika.',
    'poczułam | usłyszałam | przeczytałam',
  ],
  spojrzeć: [
    'Nie wiem, która godzina. ___ na zegar nad drzwiami, bo ja mam ręce w cieście.',
    'Spójrz | Poczekaj | Wejdź',
  ],
  'gapić się': [
    'Przestań się ___ w sufit i pomóż mi wreszcie nakryć do stołu.',
    'gapić | wspinać | wtrącać',
  ],
  'przyjrzeć się': [
    '___ się dobrze temu zdjęciu: w oknie za nami ktoś stoi.',
    'Przyjrzyj | Przysłuchaj | Sprzeciw',
  ],
  obserwować: [
    'Przez lornetkę ___ z balkonu, jak para bocianów buduje gniazdo na słupie.',
    'obserwuję | podsłuchuję | wącham',
  ],
  widać: ['Z mojego okna ___ góry, ale tylko wtedy, kiedy nie ma mgły.', 'widać | słychać | czuć'],
  głuchy: [
    'Domofon dzwonił trzy razy, a on nic. W tych swoich słuchawkach jest ___ jak pień.',
    'głuchy | ślepy | twardy',
  ],
  dźwięk: [
    'W nocy obudził mnie dziwny ___: coś skrobało i popiskiwało pod podłogą.',
    'dźwięk | zapach | widok',
  ],
  brzmieć: [
    'Przez telefon twój głos ___ zupełnie inaczej, w pierwszej chwili cię nie poznałam.',
    'brzmi | wygląda | pachnie',
  ],
  skrzypieć: [
    'Nasze stare schody tak ___, że nie da się po cichu wrócić w nocy.',
    'skrzypią | błyszczą | pachną',
  ],
  usłyszeć: [
    'Mów trochę głośniej, bo przez ten remont za ścianą prawie nic nie ___.',
    'słyszę | widzę | czuję',
  ],
  światło: [
    'Wyłączyli prąd, a przy jednej świeczce jest za mało ___, żeby czytać.',
    'światła | miejsca | czasu',
  ],
  ciemność: [
    'Zgasła lampa i w zupełnej ___ nie widziałem nawet własnej ręki.',
    'ciemności | ciszy | samotności',
  ],
  błyszczeć: [
    'Po godzinie szorowania garnki tak ___, że można się w nich przejrzeć.',
    'błyszczą | stygną | kipią',
  ],
  przezroczysty: [
    'Włóż dokumenty do ___ koszulki, żeby było widać, co jest w środku.',
    'przezroczystej | czarnej | papierowej',
  ],
  gładki: [
    'Po szlifowaniu deska jest zupełnie ___ i nie ma już ani jednej drzazgi.',
    'gładka | szorstka | lepka',
  ],
  szorstki: [
    'Ten ręcznik po praniu jest tak ___, że drapie jak papier ścierny.',
    'szorstki | miękki | gładki',
  ],
  miękki: [
    'Ta poduszka jest taka ___, że głowa po prostu w niej tonie.',
    'miękka | twarda | płaska',
  ],
  twardy: [
    'Ta bułka leży od tygodnia i jest tak ___, że można nią wbijać gwoździe.',
    'twarda | miękka | świeża',
  ],
  lepki: [
    'Po krojeniu arbuza cały stół jest ___ i serwetka przykleja się do blatu.',
    'lepki | śliski | szorstki',
  ],
  śliski: [
    'Uważaj na schodach, są ___ po marznącym deszczu i łatwo się przewrócić.',
    'śliskie | suche | szerokie',
  ],
  rozpoznać: [
    'Miał na głowie perukę, a na twarzy maskę, więc nikt nie mógł go ___.',
    'rozpoznać | dogonić | obudzić',
  ],
  odróżnić: [
    'Te bliźniaczki są tak podobne, że nawet ich babcia nie umie ich ___.',
    'odróżnić | przytulić | obudzić',
  ],
};

export const signs: Record<string, Sign> = {
  wzrok: 'mdi:eye-circle',
  słuch: 'mdi:ear-hearing-loop',
  zapach: 'mdi:spray',
  pachnieć: 'mdi:scent',
  powąchać: 'mdi:fish',
  poczuć: 'mdi:heart-pulse',
  spojrzeć: 'mdi:eye-arrow-right',
  'gapić się': 'mdi:account-question',
  'przyjrzeć się': 'mdi:magnify-scan',
  obserwować: 'mdi:cctv',
  widać: 'mdi:eye-arrow-left',
  głuchy: 'mdi:sign-language',
  dźwięk: 'mdi:music-note',
  brzmieć: 'mdi:waveform',
  skrzypieć: 'mdi:door-sliding',
  usłyszeć: 'mdi:bell-ring',
  światło: 'mdi:brightness-7',
  ciemność: 'mdi:moon-new',
  błyszczeć: 'mdi:shimmer',
  przezroczysty: 'mdi:opacity',
  gładki: 'mdi:square-rounded',
  szorstki: 'mdi:grain',
  miękki: 'mdi:sheep',
  twardy: 'mdi:dumbbell',
  lepki: 'mdi:sticker',
  śliski: 'mdi:car-traction-control',
  rozpoznać: 'mdi:face-recognition',
  odróżnić: 'mdi:select-compare',
};
