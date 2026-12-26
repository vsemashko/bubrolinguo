import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'ramię',
    'плечо, рука выше локтя',
    'an arm, a shoulder',
    'Teodor niesie drabinę na *ramieniu* i uprzejmie ostrzega lampy przed sobą.'
  ),
  noun(
    'łokieć',
    'локоть',
    'an elbow',
    'Dzejson opiera *łokieć* o ladę tak, żeby klienci na pewno zauważyli biceps.'
  ),
  noun(
    'kolano',
    'колено',
    'a knee',
    'Kot usiadł profesorowi na *kolanach*, więc wykład trzeba było prowadzić na siedząco.'
  ),
  noun(
    'paznokieć',
    'ноготь',
    'a fingernail',
    'Czekając na wyniki egzaminu, obgryzłam ostatni *paznokieć* i zabrałam się za ołówek.'
  ),
  noun(
    'kręgosłup',
    'позвоночник',
    'a spine',
    'Mój *kręgosłup* po ośmiu godzinach przy biurku ma kształt znaku zapytania.'
  ),
  noun(
    'żołądek',
    'желудок',
    'a stomach',
    'Przed rozmową o pracę mój *żołądek* zawiązał się w supeł i nie przyjął nawet herbaty.'
  ),
  noun(
    'mózg',
    'мозг',
    'a brain',
    'O siódmej rano chodzę i mówię, ale mój *mózg* przychodzi dopiero po kawie.'
  ),
  noun(
    'kość',
    'кость',
    'a bone',
    'Pies zakopał *kość* pod pomidorami i teraz pilnuje, żeby nikt ich nie podlewał.'
  ),
  noun(
    'mięsień',
    'мышца',
    'a muscle',
    'Dzejson pokazuje nowy *mięsień* i czeka, aż ktoś zapyta, jak się nazywa.'
  ),
  noun(
    'skóra',
    'кожа',
    'skin, leather',
    'Po urlopie moja *skóra* jest w trzech kolorach, zależnie od tego, gdzie nie sięgnął krem.'
  ),
  noun(
    'gardło',
    'горло',
    'a throat',
    'Bociana chroni *gardło* trzema szalikami, nawet kiedy w lipcu idzie po lody.'
  ),
  noun(
    'policzek',
    'щека',
    'a cheek',
    'Ciocia całuje mnie w *policzek* trzy razy i za każdym razem zostawia szminkę.'
  ),
  noun(
    'czoło',
    'лоб',
    'a forehead',
    'Profesor podniósł okulary na *czoło* i przez pół godziny szukał ich po gabinecie.'
  ),
  noun(
    'szyja',
    'шея',
    'a neck',
    'Żeby zobaczyć obraz ponad głowami tłumu, Teodor wyciągnął *szyję* jak żuraw.'
  ),
  noun(
    'dłoń',
    'ладонь, кисть руки',
    'a hand, a palm',
    'Dzejson ma *dłoń* jak łopata, a grzywki przycina co do milimetra.'
  ),
  noun(
    'oddech',
    'дыхание, вдох',
    'a breath',
    'Przed egzaminem ustnym wzięłam głęboki *oddech* i zapomniałam, co chciałam powiedzieć.'
  ),
  verb(
    'oddychać',
    'дышать',
    'to breathe',
    'Pan Rudek śpi i *oddycha* tak równo, że nikt nie śmie włączyć telewizora.'
  ),
  verb(
    'ziewać',
    'зевать',
    'to yawn',
    'Pan Rudek *ziewnął* tak szeroko, że kanarek zajrzał mu do środka.',
    { pair: 'ziewnąć' }
  ),
  verb(
    'drapać się',
    'чесаться, почёсываться',
    'to scratch yourself',
    'Na zebraniu wszyscy *drapią się* po głowie, a pomysłu jak nie było, tak nie ma.',
    { pair: 'podrapać się' }
  ),
  verb(
    'trząść się',
    'трястись, дрожать',
    'to shake, to shiver',
    'Galaretka *trzęsie się* na talerzu, ilekroć ktoś przechodzi przez kuchnię.',
    { pair: 'zatrząść się' }
  ),
  noun(
    'drzemka',
    'короткий сон, дрёма',
    'a nap',
    '*Drzemka* pana Rudka miała trwać kwadrans, a przerwała ją dopiero poranna śmieciarka.'
  ),
  noun(
    'nadgarstek',
    'запястье',
    'a wrist',
    'Na lewym *nadgarstku* Teodor ma zegarek, a na prawym drugi, zapasowy.'
  ),
  noun(
    'pięta',
    'пятка',
    'a heel',
    'W maju kąpałam się w Bałtyku. No dobrze, kąpała się jedna *pięta*.',
    { like: ['obcas'] }
  ),
  noun(
    'warga',
    'губа',
    'a lip',
    'Z nerwów przygryzłam *wargę*, a egzaminator zapytał tylko o pogodę.',
    { like: ['usta'] }
  ),
  noun(
    'wątroba',
    'печень',
    'a liver',
    'Po świętach moja *wątroba* prosi o kaszę, a w lodówce został sam bigos.'
  ),
  noun(
    'nerka',
    'почка (орган); сумка-бананка',
    'a kidney; a bum bag',
    'Pij więcej wody, *nerki* ci podziękują. Kawa się nie liczy, sprawdzałam.'
  ),
  verb(
    'klęczeć',
    'стоять на коленях',
    'to kneel',
    'Teodor od godziny *klęczy* przed pralką i czyta jej na głos instrukcję.',
    { like: ['kucać'], pair: 'uklęknąć' }
  ),
  verb(
    'kucać',
    'сидеть на корточках',
    'to squat, to crouch',
    'Szarlotka *kuca* przed piekarnikiem i szeptem prosi ciasto, żeby urosło.',
    { also: ['przykucnąć'], like: ['klęczeć'], pair: 'kucnąć' }
  ),
  verb(
    'połykać',
    'глотать',
    'to swallow',
    'Syn *połyka* pierogi w całości, a potem pyta, z czym były.',
    { also: ['łykać', 'łyknąć', 'przełykać', 'przełknąć'], pair: 'połknąć' }
  ),
  verb(
    'żuć',
    'жевать',
    'to chew',
    'Krowa na łące spokojnie *żuje* i patrzy na nasz pociąg, który znowu stoi.',
    { also: ['przeżuwać'] }
  ),
  verb(
    'czesać się',
    'причёсываться',
    'to do your hair, to comb your hair',
    '*Uczesałam się* przed lustrem, a na przystanku wiatr uczesał mnie jeszcze raz, po swojemu.',
    { pair: 'uczesać się' }
  ),
  verb(
    'drzemać',
    'дремать',
    'to doze, to nap',
    'Pan Rudek nie śpi, on tylko *drzemie*, i dlatego słyszy, że ktoś otwiera jego czekoladę.',
    { also: ['przysypiać'], like: ['spać', 'drzemka'] }
  ),
  verb(
    'chrapać',
    'храпеть',
    'to snore',
    'Nagrałam mężowi, jak *chrapie*. Twierdzi, że to nagranie traktora.'
  ),
];

export const gaps: Record<string, Gap> = {
  ramię: [
    'Cały dzień nosiłam ciężką torbę i teraz boli mnie prawe ___, na którym wisiał pasek.',
    'ramię | kolano | czoło',
  ],
  łokieć: [
    'Sweter przetarł mi się na ___, bo całymi dniami opieram rękę o biurko.',
    'łokciu | kolanie | czole',
  ],
  kolano: [
    'Spodnie są dziurawe, a pod dziurą widać zdarte ___. Znowu był mecz na asfalcie.',
    'kolano | gardło | ucho',
  ],
  paznokieć: [
    'Wczoraj byłam u manikiurzystki, a dziś otwierałam puszkę palcami i od razu złamałam ___!',
    'paznokieć | łokieć | nos',
  ],
  kręgosłup: [
    'Od siedzenia przy komputerze boli mnie cały ___, od karku aż po krzyż.',
    'kręgosłup | brzuch | policzek',
  ],
  żołądek: [
    'Z pustym ___ nie da się myśleć, więc najpierw zjedzmy śniadanie.',
    'żołądkiem | uchem | policzkiem',
  ],
  mózg: [
    'Po trzech godzinach matematyki mój ___ odmówił dalszego myślenia.',
    'mózg | nos | brzuch',
  ],
  kość: [
    'Na zdjęciu rentgenowskim widać, że ___ w palcu nie jest pęknięta.',
    'kość | skóra | żyła',
  ],
  mięsień: [
    'Wczoraj pierwszy raz ćwiczyłam i dziś przy każdym kroku boli mnie każdy ___ w nogach.',
    'mięsień | język | ząb',
  ],
  skóra: [
    'Posmaruj się kremem z filtrem, bo twoja jasna ___ spali się na słońcu w pięć minut.',
    'skóra | kość | wątroba',
  ],
  gardło: [
    'Dziś nie mogę śpiewać ani głośno mówić, bo okropnie boli mnie ___.',
    'gardło | oko | łokieć',
  ],
  policzek: [
    'Od bolącego zęba spuchł mi ___ i z jednej strony wyglądam jak chomik.',
    'policzek | kręgosłup | palec',
  ],
  czoło: [
    'Mama dotknęła dłonią mojego ___ i od razu powiedziała, że mam gorączkę.',
    'czoła | paznokcia | buta',
  ],
  szyja: [
    'Owiń ___ szalikiem, bo na moście strasznie wieje i znowu stracisz głos.',
    'szyję | nogę | rękę',
  ],
  dłoń: [
    'Pisałam egzamin trzy godziny i teraz ___, w której trzymałam długopis, zupełnie mi zdrętwiała.',
    'dłoń | szyja | stopa',
  ],
  oddech: [
    'Wbiegłam na czwarte piętro i przez minutę nie mogłam złapać ___.',
    'oddechu | autobusu | pociągu',
  ],
  oddychać: [
    'Tak tu duszno, że nie ma czym ___. Otwórz wreszcie okno!',
    'oddychać | pisać | płacić',
  ],
  ziewać: [
    'Spałam tylko trzy godziny i od rana nie mogę przestać ___. Nawet mocna kawa nie pomaga.',
    'ziewać | kichać | kaszleć',
  ],
  'drapać się': [
    'Komar ugryzł mnie w plecy i od godziny nie mogę przestać się ___.',
    'drapać | czesać | golić',
  ],
  'trząść się': [
    'Woda w jeziorze była tak zimna, że po wyjściu zaczęłam się cała ___.',
    'trząść | pocić | malować',
  ],
  drzemka: [
    'Po obiedzie muszę na chwilę zamknąć oczy: krótka ___ i mogę pracować dalej.',
    'drzemka | kłótnia | kolacja',
  ],
  nadgarstek: [
    'Tata nosi zegarek na lewym ___, chociaż godzinę i tak sprawdza w telefonie.',
    'nadgarstku | kolanie | łokciu',
  ],
  pięta: ['Nowe buty tak obtarły mi ___, że do domu wracałam boso.', 'pięty | kolana | łokcie'],
  warga: [
    'Na mrozie pękają mi ___, więc zawsze mam w kieszeni pomadkę ochronną.',
    'wargi | uszy | stopy',
  ],
  wątroba: [
    'Po badaniach lekarz kazał mi oszczędzać ___: nic smażonego i ani kropli alkoholu.',
    'wątrobę | nogę | rękę',
  ],
  nerka: [
    'Zdrowy człowiek ma dwie ___ i jedną z nich może oddać choremu.',
    'nerki | nogi | wątroby',
  ],
  klęczeć: [
    'Spodnie mam brudne tylko na kolanach, bo pół dnia ___ w ogródku przy kwiatach.',
    'klęczałam | siedziałam | stałam',
  ],
  kucać: [
    'Najtańszy makaron leży na najniższej półce. Muszę ___, żeby przeczytać cenę.',
    'kucnąć | wstać | podskoczyć',
  ],
  połykać: [
    'Proszę nie dzielić ani nie gryźć tej tabletki, tylko całą ___ i popić wodą.',
    'połknąć | pogryźć | podzielić',
  ],
  żuć: [
    'Przy starcie samolotu zawsze ___ gumę, żeby nie zatkało mi uszu.',
    'żuję | wyrzucam | przyklejam',
  ],
  'czesać się': [
    'Nie mam ani grzebienia, ani szczotki, więc ___ się palcami.',
    'czeszę | myję | golę',
  ],
  drzemać: [
    'Dziadek ___ w fotelu z zamkniętymi oczami, ale na słowo „obiad” od razu się budzi.',
    'drzemie | czyta | je',
  ],
  chrapać: [
    'Brat zasypia pierwszy i ___ tak głośno, że reszta namiotu nie śpi do rana.',
    'chrapie | ziewa | tupie',
  ],
};

export const signs: Record<string, Sign> = {
  ramię: 'mdi:human-handsup',
  łokieć: 'mdi:angle-acute',
  kolano: 'mdi:human-walker',
  paznokieć: 'mdi:nail',
  kręgosłup: 'mdi:sitemap',
  żołądek: 'mdi:stomach',
  mózg: 'mdi:head-flash',
  kość: 'mdi:bone',
  mięsień: 'mdi:gymnastics',
  skóra: 'mdi:texture-box',
  gardło: 'mdi:microphone',
  policzek: 'mdi:emoticon-kiss',
  czoło: 'mdi:head',
  szyja: 'mdi:tie',
  dłoń: 'mdi:hand-front-right',
  oddech: 'mdi:diving-snorkel',
  oddychać: 'mdi:lungs',
  ziewać: 'mdi:moon-waning-crescent',
  'drapać się': 'mdi:rake',
  'trząść się': 'mdi:vibrate',
  drzemka: 'mdi:power-sleep',
  nadgarstek: 'mdi:watch-variant',
  pięta: 'fa:shoe-prints',
  warga: 'fa:face-kiss',
  klęczeć: 'fa:person-praying',
  połykać: 'fa:pills',
  żuć: 'fa:teeth-open',
  'czesać się': 'mdi:vanity-light',
  drzemać: 'mdi:seat-recline-extra',
  chrapać: 'mdi:volume-vibrate',
};
