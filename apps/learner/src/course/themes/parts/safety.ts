import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'bezpieczeństwo',
    'безопасность',
    'safety',
    'Dla *bezpieczeństwa* Teodor zamknął drzwi na dwa zamki, a potem szukał obu kluczy.'
  ),
  noun(
    'pożar',
    'пожар',
    'a fire, a blaze',
    'Alarm przeciwpożarowy wył, choć *pożaru* nie było: to tylko tosty Dzejsona.',
    { like: ['ogień'] }
  ),
  noun(
    'strażak',
    'пожарный',
    'a firefighter',
    '*Strażak* zdjął z drzewa kota, który natychmiast wszedł na wyższe.'
  ),
  noun(
    'gaśnica',
    'огнетушитель',
    'a fire extinguisher',
    '*Gaśnica* wisi przy drzwiach od roku i na razie przydała się jako wieszak.'
  ),
  verb(
    'uratować',
    'спасти',
    'to save, to rescue',
    'Ten termos *uratował* mi życie na przystanku.',
    { pair: 'ratować' }
  ),
  noun(
    'złodziej',
    'вор',
    'a thief',
    '*Złodziej* wszedł do mieszkania profesora, zobaczył bałagan i pomyślał, że ktoś był tu przed nim.'
  ),
  verb(
    'ukraść',
    'украсть',
    'to steal',
    'Ktoś *ukradł* mi parasol i oddał następnego dnia, bo był dziurawy.',
    { pair: 'kraść' }
  ),
  noun(
    'włamanie',
    'взлом, квартирная кража',
    'a break-in',
    'Po *włamaniu* sąsiedzi założyli monitoring i teraz wiedzą, kto nie segreguje śmieci.'
  ),
  verb(
    'zgubić',
    'потерять (вещь)',
    'to lose (a thing)',
    'Teodor *zgubił* listę rzeczy, których nie wolno gubić.',
    { like: ['zgubić się', 'stracić'], pair: 'gubić' }
  ),
  noun(
    'świadek',
    'свидетель',
    'a witness',
    'Jedynym *świadkiem* stłuczki był gołąb i nie chce składać zeznań.'
  ),
  noun(
    'ofiara',
    'жертва, пострадавший',
    'a victim',
    'Automat z kawą się zepsuł, a jego pierwszą *ofiarą* padł profesor.'
  ),
  noun(
    'ostrzeżenie',
    'предупреждение',
    'a warning',
    'Na drzwiach wisi *ostrzeżenie*: „Zły pies”. Pies waży trzy kilo.'
  ),
  noun(
    'zagrożenie',
    'угроза (опасность)',
    'a threat, a hazard',
    'Śliskie schody to *zagrożenie* dla każdego, kto niesie tort.'
  ),
  verb(
    'grozić',
    'угрожать, грозить',
    'to threaten',
    'Nie *groź* mi porządkami, bo schowam się w szafie.'
  ),
  verb(
    'uciec',
    'убежать, сбежать',
    'to run away, to escape',
    'Autobus *uciekł* mi sprzed nosa, choć kierowca na pewno mnie widział.',
    { pair: 'uciekać' }
  ),
  verb(
    'gonić',
    'гнаться, догонять',
    'to chase, to catch up',
    'Kurier *gonił* mnie po całym osiedlu z paczką, która nie była moja.',
    { pair: 'dogonić' }
  ),
  verb(
    'schować',
    'спрятать',
    'to hide, to put away',
    'Szarlotka *schowała* ciasteczka tak dobrze, że znalazła je w maju.',
    { like: ['odłożyć'], pair: 'chować' }
  ),
  verb(
    'utonąć',
    'утонуть, тонуть',
    'to drown, to sink',
    'Telefon *utonął* w kompocie i od tej pory dzwoni tylko na słodko.',
    { pair: 'tonąć' }
  ),
  noun(
    'ogień',
    'огонь',
    'fire, flame',
    '*Ogień* w kominku trzaskał, a pan Rudek chrapał mu do wtóru.',
    { like: ['pożar'] }
  ),
  verb(
    'zapalić',
    'зажечь, включить свет',
    'to light, to switch on',
    'Teodor *zapalił* świeczki, choć światło wróciło pięć minut wcześniej.',
    { pair: 'zapalać' }
  ),
  verb(
    'zgasić',
    'потушить, выключить свет',
    'to put out, to switch off',
    '*Zgaś* światło w kuchni, bo lodówka i tak świeci sama.',
    { like: ['wyłączyć'], pair: 'gasić' }
  ),
  noun(
    'ślad',
    'след',
    'a trace, a track',
    'Na świeżym śniegu zostały *ślady*: ktoś szedł do cukierni i wracał bardzo wolno.'
  ),
  verb(
    'zderzyć się',
    'столкнуться',
    'to collide',
    'Na korytarzu *zderzyły się* dwie teczki, a z nimi dwóch dyrektorów.',
    { pair: 'zderzać się' }
  ),
  verb(
    'poślizgnąć się',
    'поскользнуться',
    'to slip',
    'Uważaj, bo na tej skórce od banana można się *poślizgnąć* i polecieć prosto na tort.'
  ),
];

export const gaps: Record<string, Gap> = {
  bezpieczeństwo: [
    'Dla własnego ___ nie stój przy krawędzi peronu, kiedy wjeżdża pociąg.',
    'bezpieczeństwa | opóźnienia | towarzystwa',
  ],
  pożar: [
    'W kamienicy wybuchł ___, więc wszyscy wybiegli na ulicę, a ktoś zadzwonił po straż.',
    'pożar | remont | przeciąg',
  ],
  strażak: [
    'Z okna na trzecim piętrze leci dym, ale ___ w hełmie już wchodzi po drabinie.',
    'strażak | listonosz | fryzjer',
  ],
  gaśnica: [
    'Zapalił się kosz na śmieci, więc Szarlotka chwyciła ___ i po chwili było po wszystkim.',
    'gaśnicę | walizkę | suszarkę',
  ],
  uratować: [
    'Ratownik rzucił koło i ___ chłopca, którego prąd znosił coraz dalej od brzegu.',
    'uratował | przeprosił | sfotografował',
  ],
  złodziej: [
    'Na dworcu trzymaj plecak przed sobą, bo w tłumie łatwo o ___.',
    'złodzieja | strażaka | konduktora',
  ],
  ukraść: [
    'W tramwaju ktoś ___ mi telefon z kieszeni, więc piszę z telefonu koleżanki.',
    'ukradł | naładował | wyłączył',
  ],
  włamanie: [
    'Zamek w drzwiach był wyłamany, a szuflady otwarte, więc zgłosiliśmy ___ na policję.',
    'włamanie | zaproszenie | wymeldowanie',
  ],
  zgubić: [
    'Kluczy nie ma ani w kurtce, ani w torbie. Chyba je ___ w drodze z basenu.',
    'zgubiłam | znalazłam | umyłam',
  ],
  świadek: [
    'Policja szuka ___ wypadku, bo każdy z kierowców twierdzi, że miał zielone światło.',
    'świadka | mechanika | tłumacza',
  ],
  ofiara: [
    'Starsza pani przelała oszustowi oszczędności i jest ___ przestępstwa. Policja obiecała pomóc.',
    'ofiarą | autorką | organizatorką',
  ],
  ostrzeżenie: [
    'Na telefon przyszło ___ przed burzą, więc pranie z balkonu trafiło do środka.',
    'ostrzeżenie | zaproszenie | rozliczenie',
  ],
  zagrożenie: [
    'Stare przewody w piwnicy iskrzą i stanowią ___ dla całego bloku.',
    'zagrożenie | ułatwienie | pocieszenie',
  ],
  grozić: [
    'Ściana jest cała popękana i ___ zawaleniem, dlatego nikomu nie wolno tam wchodzić.',
    'grozi | świeci | słynie',
  ],
  uciec: [
    'Pies zobaczył otwartą furtkę i ___, zanim zdążyłem zapiąć smycz. Wrócił dopiero wieczorem.',
    'uciekł | zasnął | ziewnął',
  ],
  gonić: [
    'Wyszła bez portfela, więc pobiegłem za nią i ___ ją dopiero na przystanku.',
    'dogoniłem | obudziłem | nakarmiłem',
  ],
  schować: [
    'Zanim przyjdą dzieci, muszę ___ czekoladę na najwyższej półce, inaczej nic nie zostanie.',
    'schować | zamówić | pokroić',
  ],
  utonąć: [
    'Łódka miała dziurę i zaczęła ___, więc szybko powiosłowaliśmy do brzegu.',
    'tonąć | pachnieć | schnąć',
  ],
  ogień: [
    'Zdejmij garnek z ___, bo mleko zaraz wykipi i zaleje całą kuchenkę.',
    'ognia | stołu | parapetu',
  ],
  zapalić: [
    'Zrobiło się ciemno, więc ___ lampę, żeby dokończyć czytanie umowy.',
    'zapaliłam | zgasiłam | schowałam',
  ],
  zgasić: [
    'Przed snem ___ świeczkę i zakręć gaz, bo nikt nie będzie ich pilnował w nocy.',
    'zgaś | zapal | sfotografuj',
  ],
  ślad: [
    'Na dywanie są mokre ___, więc wiadomo, że pies wrócił z ogrodu przez okno.',
    'ślady | parasole | ręczniki',
  ],
  'zderzyć się': [
    'Na śliskim skrzyżowaniu autobus ___ się z ciężarówką, ale skończyło się na pogiętej blasze.',
    'zderzył | pożegnał | zamienił',
  ],
  'poślizgnąć się': [
    'Schody przed urzędem są oblodzone i możesz się ___, więc trzymaj się poręczy.',
    'poślizgnąć | przeziębić | opalić',
  ],
};

export const signs: Record<string, Sign> = {
  bezpieczeństwo: 'mdi:security',
  pożar: 'mdi:fire-station',
  strażak: 'mdi:fire-truck',
  gaśnica: 'mdi:fire-extinguisher',
  uratować: 'mdi:ambulance',
  złodziej: 'mdi:robber',
  ukraść: 'mdi:cash-remove',
  włamanie: 'mdi:lock-open',
  zgubić: 'mdi:map-marker-question',
  świadek: 'mdi:glasses',
  ofiara: 'mdi:account-injury',
  ostrzeżenie: 'mdi:alert-octagon',
  zagrożenie: 'mdi:alert-rhombus',
  grozić: 'mdi:pistol',
  uciec: 'mdi:exit-run',
  gonić: 'mdi:police-badge',
  schować: 'mdi:incognito',
  utonąć: 'mdi:swim',
  ogień: 'mdi:fire-circle',
  zapalić: 'mdi:lamp',
  zgasić: 'mdi:lightbulb-off',
  ślad: 'mdi:foot-print',
  'zderzyć się': 'mdi:car-side',
  'poślizgnąć się': 'mdi:slide',
};
