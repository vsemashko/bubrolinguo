import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'gołąb',
    'голубь',
    'a pigeon',
    '*Gołąb* wszedł za mną do piekarni i stanął w kolejce, jakby miał drobne.'
  ),
  noun(
    'bocian',
    'аист',
    'a stork',
    '*Bocian* chodził po łące powoli, jak inspektor, który szuka usterek.'
  ),
  noun(
    'wilk',
    'волк',
    'a wolf',
    'W bajce *wilk* połknął babcię, a Szarlotkę oburzyło, że nie tknął ciasta.'
  ),
  noun('lis', 'лиса', 'a fox', '*Lis* popatrzył na mnie, potem na moją kanapkę i wybrał kanapkę.'),
  noun(
    'niedźwiedź',
    'медведь',
    'a bear',
    '*Niedźwiedź* obudził się, zobaczył śnieg i uznał, że to jeszcze nie jego pora.'
  ),
  noun(
    'zając',
    'заяц',
    'a hare',
    '*Zając* siedział w kapuście tak spokojnie, jakby miał na nią receptę.'
  ),
  noun(
    'wiewiórka',
    'белка',
    'a squirrel',
    '*Wiewiórka* zakopała orzech w mojej doniczce i poszła, nie pytając o zgodę.'
  ),
  noun(
    'jeż',
    'ёж',
    'a hedgehog',
    '*Jeż* tupał w nocy tak głośno, że byłam pewna, że to włamywacz.'
  ),
  noun(
    'dzik',
    'кабан',
    'a wild boar',
    '*Dzik* przejrzał kosze przed blokiem i wyglądał na rozczarowanego jadłospisem.'
  ),
  noun(
    'żaba',
    'лягушка',
    'a frog',
    '*Żaba* siedziała na progu i patrzyła na mnie, jakbym zapomniała hasła.'
  ),
  noun(
    'pszczoła',
    'пчела',
    'a bee',
    '*Pszczoła* usiadła mi na lodach i przez chwilę jadłyśmy we dwie.'
  ),
  noun(
    'mrówka',
    'муравей',
    'an ant',
    'Jedna *mrówka* znalazła cukier i w kwadrans wiedziała o tym cała rodzina.'
  ),
  noun(
    'pająk',
    'паук',
    'a spider',
    '*Pająk* mieszka w mojej łazience od maja i nie dokłada się do czynszu.'
  ),
  noun(
    'motyl',
    'бабочка (насекомое)',
    'a butterfly',
    '*Motyl* usiadł profesorowi na nosie i wykład trzeba było przerwać.'
  ),
  noun('ogon', 'хвост', 'a tail', 'Pies ma *ogon* jak śmigło i włącza go na widok kiełbasy.'),
  noun(
    'futro',
    'мех, шерсть зверя',
    'fur',
    'Kot zostawia *futro* na każdym fotelu, żeby było wiadomo, czyj jest.'
  ),
  noun(
    'smycz',
    'поводок',
    'a lead, a leash',
    '*Smycz* ma pięć metrów, więc pies wita się z ludźmi po obu stronach chodnika.'
  ),
  noun(
    'weterynarz',
    'ветеринар',
    'a vet',
    '*Weterynarz* powiedział, że kot jest zdrowy, tylko ma nas za służbę.'
  ),
  verb(
    'karmić',
    'кормить',
    'to feed',
    'Babcia *karmi* nas tak, jakbyśmy wracali z wyprawy na biegun.',
    { pair: 'nakarmić' }
  ),
  verb(
    'głaskać',
    'гладить рукой, ласкать',
    'to stroke',
    'Pan Rudek udaje, że nie lubi psów, ale *głaszcze* każdego, gdy nikt nie patrzy.',
    { pair: 'pogłaskać' }
  ),
  verb(
    'ugryźć',
    'укусить',
    'to bite',
    'Komar zdążył mnie *ugryźć* trzy razy, zanim znalazłam włącznik światła.',
    { pair: 'gryźć' }
  ),
  noun(
    'roślina',
    'растение',
    'a plant',
    'Ta *roślina* przeżyła u mnie dwa lata i sama jest tym zaskoczona.'
  ),
  noun(
    'krzak',
    'куст',
    'a bush',
    'Posadziliśmy mały *krzak* bzu, a teraz listonosz szuka za nim furtki.'
  ),
  noun(
    'gałąź',
    'ветка, сук',
    'a branch',
    '*Gałąź* stuka w okno i pan Rudek już trzy razy zawołał „proszę!”.'
  ),
  verb(
    'sadzić',
    'сажать (растения)',
    'to plant',
    'Teodor *sadzi* cebulę przy linijce i sprawdza odstępy.',
    { pair: 'posadzić' }
  ),
  verb(
    'rosnąć',
    'расти',
    'to grow',
    'W szafie nic nie *rośnie*, a miejsca z roku na rok jest mniej.',
    { pair: 'urosnąć' }
  ),
  verb(
    'kwitnąć',
    'цвести',
    'to bloom',
    'Storczyk *kwitnie* tylko wtedy, gdy przestaję się nim przejmować.',
    { pair: 'zakwitnąć' }
  ),
  verb(
    'więdnąć',
    'вянуть',
    'to wilt',
    'Sałata *więdnie* w lodówce po cichu, kiedy zamawiamy pizzę.',
    { pair: 'zwiędnąć' }
  ),
  noun(
    'owca',
    'овца',
    'a sheep',
    'Pies pilnuje *owiec*, pasterz pilnuje psa, a jedna owca pilnuje turystów z kanapkami.'
  ),
  noun(
    'koza',
    'коза',
    'a goat',
    '*Koza* zjadła nam mapę, więc teraz tylko ona wie, gdzie jest schronisko.'
  ),
  noun(
    'kura',
    'курица (птица)',
    'a hen',
    'Nasza *kura* znosi jedno jajko w tygodniu, za to opowiada o nim codziennie.',
    { like: ['kurczak'] }
  ),
  noun(
    'kaczka',
    'утка',
    'a duck',
    '*Kaczki* w parku jedzą dziś trzecie śniadanie, a ja nie miałam jeszcze pierwszego.'
  ),
  noun(
    'indyk',
    'индюк, индейка (мясо)',
    'a turkey',
    '*Indyk* chodzi po podwórku jak dyrektor i tak samo reaguje na pytania.'
  ),
  noun(
    'mysz',
    'мышь (и компьютерная)',
    'a mouse',
    'W piwnicy mieszka *mysz*. Czynszu nie płaci, ale przynajmniej nie hałasuje.',
    { also: ['myszka'], like: ['szczur'] }
  ),
  noun(
    'jeleń',
    'олень',
    'a deer, a stag',
    '*Jeleń* wyszedł na drogę, popatrzył na korek i wrócił do lasu.'
  ),
  noun(
    'wróbel',
    'воробей',
    'a sparrow',
    '*Wróbel* zjadł pół mojej drożdżówki i wrócił z kolegami po drugą połowę.'
  ),
  noun(
    'wrona',
    'ворона',
    'a crow',
    '*Wrona* rzuciła orzech na jezdnię i czekała, aż otworzy go samochód.'
  ),
  noun('osa', 'оса', 'a wasp', 'Zamówiłam lemoniadę na tarasie, a *osa* uznała, że to dla niej.', {
    like: ['pszczoła'],
  }),
  noun(
    'biedronka',
    'божья коровка',
    'a ladybird',
    '*Biedronka* usiadła mi na raporcie. Nie mogę pracować, szefie, przecież jej nie zrzucę.'
  ),
  noun(
    'ślimak',
    'улитка',
    'a snail',
    'Kolejka rusza się tak wolno, że wyprzedził nas *ślimak*, i to bez numerka.'
  ),
];

export const gaps: Record<string, Gap> = {
  gołąb: [
    'Od piątej rano na parapecie grucha ___ i pan Rudek nie może spać.',
    'gołąb | bocian | królik',
  ],
  bocian: [
    'Na słupie obok stodoły klekocze ___: wrócił z Afryki i znów zajął swoje gniazdo.',
    'bocian | niedźwiedź | jeż',
  ],
  wilk: [
    'W nocy słychać, jak w lesie wyje ___. Pasterz na wszelki wypadek jeszcze raz liczy owce.',
    'wilk | zając | gołąb',
  ],
  lis: ['Rudy ___ z puszystym ogonem zakradł się nocą do kurnika.', 'lis | zając | niedźwiedź'],
  niedźwiedź: [
    '___ przesypia zimę w gawrze, a wiosną wychodzi z niej potwornie głodny.',
    'Niedźwiedź | Lis | Dzik',
  ],
  zając: [
    'Długie uszy mignęły w trawie i po chwili był już na drugim końcu pola. To ___.',
    'zając | jeż | dzik',
  ],
  wiewiórka: [
    'Ruda ___ skacze z gałęzi na gałąź i chowa orzechy na zimę.',
    'wiewiórka | żaba | mrówka',
  ],
  jeż: ['___ zwinął się w kłębek i wystawił kolce, więc pies dał mu spokój.', 'Jeż | Lis | Wilk'],
  dzik: [
    'Ktoś w nocy zrył ryjem cały trawnik przed szkołą. Woźny mówi, że to ___.',
    'dzik | bocian | gołąb',
  ],
  żaba: [
    'Po deszczu nad stawem rechocze ___ i słychać ją aż na drugim brzegu.',
    'żaba | pszczoła | wiewiórka',
  ],
  pszczoła: [
    '___ zbiera nektar z kwiatów, a potem w ulu powstaje z niego miód.',
    'Pszczoła | Mrówka | Żaba',
  ],
  mrówka: [
    'Maleńka ___ ciągnie do mrowiska okruch większy od siebie.',
    'mrówka | pszczoła | wiewiórka',
  ],
  pająk: [
    'W kącie ___ rozpiął sieć i cierpliwie czeka, aż wpadnie w nią mucha.',
    'pająk | motyl | kot',
  ],
  motyl: ['Z tej gąsienicy za kilka tygodni wyjdzie kolorowy ___.', 'motyl | pająk | ptak'],
  ogon: [
    'Pies tak się ucieszył, że merdając ___, zrzucił wazon ze stołu.',
    'ogonem | uchem | nosem',
  ],
  futro: [
    'Niedźwiedziowi nie jest zimno w lesie, bo ma na sobie grube ___.',
    'futro | gniazdo | skrzydło',
  ],
  smycz: [
    'Przypnij psu ___, bo inaczej pobiegnie przez ulicę za pierwszym rowerem.',
    'smycz | kokardę | naklejkę',
  ],
  weterynarz: [
    'Pies od wczoraj nie chce jeść i kuleje, więc jedziemy z nim do ___.',
    'weterynarza | fryzjera | listonosza',
  ],
  karmić: [
    'Tabliczka prosi, żeby nie ___ kaczek chlebem, bo to im szkodzi.',
    'karmić | głaskać | liczyć',
  ],
  głaskać: [
    'Nie bój się, on lubi pieszczoty: ___ go za uchem, a zacznie mruczeć.',
    'pogłaszcz | nakarm | zważ',
  ],
  ugryźć: [
    'Nie wkładaj ręki za płot, bo ten pies nie lubi obcych i może cię ___.',
    'ugryźć | pogłaskać | nakarmić',
  ],
  roślina: [
    'Ta ___ stoi w ciemnej łazience i przestała rosnąć, bo ma za mało światła.',
    'roślina | suszarka | szczotka',
  ],
  krzak: [
    'Agrest nie rośnie na drzewie, tylko na niskim, kolczastym ___.',
    'krzaku | trawniku | grzybie',
  ],
  gałąź: [
    'W nocy wichura złamała grubą ___ starego dębu. Leży teraz w poprzek chodnika.',
    'gałąź | szybę | rurę',
  ],
  sadzić: [
    'W październiku ___ cebulki tulipanów, żeby wiosną zakwitły przed domem.',
    'sadzimy | smażymy | obieramy',
  ],
  rosnąć: [
    'Ten chłopiec tak szybko ___, że spodnie z września sięgają mu dziś do połowy łydki.',
    'rośnie | schnie | chudnie',
  ],
  kwitnąć: [
    'Jabłonie właśnie ___, więc cały sad jest biały i brzęczy od pszczół.',
    'kwitną | więdną | schną',
  ],
  więdnąć: ['Bez wody kwiaty w wazonie szybko ___ i opuszczają głowy.', 'więdną | kwitną | rosną'],
  owca: ['Wełna na ten sweter rosła na prawdziwej ___ z Podhala.', 'owcy | krowie | świni'],
  koza: [
    'Na podwórku stoi ___: ma rogi i bródkę, a na śniadanie zjadła nasze róże.',
    'koza | krowa | kura',
  ],
  kura: ['Jajka mamy własne, bo w ogrodzie mieszkają cztery ___.', 'kury | krowy | wiewiórki'],
  kaczka: [
    'Po stawie pływają ___ i kwaczą na widok każdego, kto ma w ręku bułkę.',
    'kaczki | kury | kozy',
  ],
  indyk: [
    'Na obiad upiekłam ___. Ten ptak ważył osiem kilo i ledwo wszedł do piekarnika.',
    'indyka | gołębia | wróbla',
  ],
  mysz: [
    'Klawiatura działa, ale kursor się nie rusza, bo zepsuła się ___.',
    'mysz | drukarka | kamera',
  ],
  jeleń: [
    'Na skraju lasu stał ___ z rogami większymi niż nasz wieszak w przedpokoju.',
    'jeleń | wilk | dzik',
  ],
  wróbel: [
    'Za oknem od piątej rano ćwierka ___. Waży trzydzieści gramów, a budzi cały blok.',
    'wróbel | orzeł | bocian',
  ],
  wrona: [
    'Na drzewie siedzi duża, szaro-czarna ___ i kracze na każdego, kto wynosi śmieci.',
    'wrona | kura | pszczoła',
  ],
  osa: [
    'Zanim napijesz się soku, zajrzyj do szklanki. Jeśli wpadła tam ___, może użądlić cię w język.',
    'osa | mucha | mrówka',
  ],
  biedronka: [
    'Na liściu siedzi ___: mała, czerwona, w czarne kropki. Podobno przynosi szczęście.',
    'biedronka | mrówka | osa',
  ],
  ślimak: [
    'Po deszczu przez ścieżkę szedł ___ z domem na plecach. Dwa metry zajęły mu pół godziny.',
    'ślimak | jeż | zając',
  ],
};

export const signs: Record<string, Sign> = {
  gołąb: 'fa:dove',
  bocian: 'mdi:baby-carriage',
  wilk: 'mdi:weather-night-partly-cloudy',
  lis: 'mdi:paw',
  niedźwiedź: 'mdi:teddy-bear',
  zając: 'mdi:rabbit',
  wiewiórka: 'mdi:peanut',
  jeż: 'mdi:leaf-maple',
  dzik: 'mdi:pig',
  żaba: 'fa:frog',
  pszczoła: 'mdi:bee-flower',
  mrówka: 'mdi:bug',
  pająk: 'mdi:spider-web',
  motyl: 'mdi:butterfly',
  ogon: 'mdi:cat',
  futro: 'mdi:koala',
  smycz: 'mdi:dog-service',
  weterynarz: 'mdi:stethoscope',
  karmić: 'mdi:food-drumstick',
  głaskać: 'mdi:hand-back-right',
  ugryźć: 'mdi:tooth',
  roślina: 'mdi:palm-tree',
  krzak: 'mdi:forest',
  gałąź: 'mdi:source-branch',
  sadzić: 'mdi:watering-can',
  rosnąć: 'mdi:sprout',
  kwitnąć: 'mdi:flower-poppy',
  więdnąć: 'mdi:flower-tulip',
  kura: 'fa:egg',
  indyk: 'mdi:turkey',
  mysz: 'mdi:mouse-variant',
  wrona: 'fa:crow',
  biedronka: 'mdi:ladybug',
};
