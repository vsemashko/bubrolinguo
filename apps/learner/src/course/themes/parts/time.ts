import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'wiek',
    'возраст; век',
    'age; a century',
    'W *wieku* pięciu lat chciałam zostać tramwajem. Praca motorniczego mnie nie interesowała.',
    { also: ['stulecie'] }
  ),
  noun(
    'chwila',
    'минутка, момент',
    'a moment, a while',
    '„Poczekaj *chwilę*” – powiedziała Szarlotka i włączyła piekarnik.',
    { also: ['moment', 'chwilka', 'chwileczka'] }
  ),
  other(
    'przedwczoraj',
    'позавчера',
    'the day before yesterday',
    '*Przedwczoraj* umyłem auto, więc od wczoraj pada.',
    { also: ['dwa dni temu'] }
  ),
  other(
    'wkrótce',
    'скоро, вскоре',
    'soon',
    '„*Wkrótce* otwarcie!” – obiecuje kartka na drzwiach. Zdążyła już pożółknąć.',
    { also: ['niedługo', 'niebawem'] }
  ),
  other(
    'niedawno',
    'недавно',
    'recently, not long ago',
    '*Niedawno* kupiłam storczyk, a on już wygląda, jakby chciał wrócić do sklepu.',
    { also: ['ostatnio'] }
  ),
  other(
    'wreszcie',
    'наконец-то',
    'at last',
    '*Wreszcie* znalazłam idealne mieszkanie. Ogłoszenie było z zeszłego roku.',
    { also: ['nareszcie'], like: ['w końcu'] }
  ),
  other(
    'nagle',
    'вдруг, внезапно',
    'suddenly',
    'Film był smutny, cała sala płakała i *nagle* ktoś otworzył chipsy.',
    { also: ['niespodziewanie', 'raptem'] }
  ),
  other(
    'ciągle',
    'всё время, постоянно',
    'all the time, constantly',
    'Ktoś *ciągle* zjada mi jogurt w pracy. Teraz podpisuję go „lekarstwo”.',
    { also: ['wciąż', 'stale', 'cały czas', 'bez przerwy'], like: ['jeszcze'] }
  ),
  other(
    'zwykle',
    'обычно',
    'usually',
    '*Zwykle* nie jem po osiemnastej, dlatego kolację zaczynam o siedemnastej pięćdziesiąt.',
    { also: ['zazwyczaj', 'przeważnie', 'z reguły'] }
  ),
  other(
    'od razu',
    'сразу',
    'right away',
    'Dzejson *od razu* poznał, że grzywkę obcięłam sama. Usiadł i poprosił o wodę.',
    { also: ['z miejsca'], like: ['natychmiast'] }
  ),
  other(
    'natychmiast',
    'немедленно',
    'immediately',
    '„Proszę *natychmiast* zejść z dachu!” – krzyczy pan Rudek do gołębi.',
    { also: ['niezwłocznie', 'bezzwłocznie'], like: ['od razu'] }
  ),
  other(
    'na razie',
    'пока, на данный момент',
    'for now',
    '*Na razie* śpię na podłodze. Łóżko już przyjechało, instrukcja jeszcze nie.',
    { also: ['póki co', 'chwilowo'], like: ['tymczasem'] }
  ),
  other(
    'w końcu',
    'в конце концов',
    'in the end',
    'Dwie godziny wybieraliśmy film i *w końcu* poszliśmy spać.',
    { also: ['ostatecznie', 'koniec końców'], like: ['wreszcie'] }
  ),
  other(
    'najpierw',
    'сначала, сперва',
    'first, to begin with',
    '*Najpierw* kawa, potem rozmowa. Kto zmieni kolejność, sam sobie winien.',
    { also: ['na początku', 'w pierwszej kolejności'] }
  ),
  other(
    'jednocześnie',
    'одновременно',
    'at the same time',
    'Nie umiem *jednocześnie* iść i szukać kluczy. Dlatego pół torebki leży na chodniku.',
    { also: ['równocześnie', 'w tym samym czasie'], like: ['naraz'] }
  ),
  other(
    'z góry',
    'заранее',
    'in advance',
    'Fachowiec wziął całość *z góry*. Teraz mamy jego wizytówkę i dziurę w ścianie.',
    { also: ['zawczasu', 'wcześniej'], like: ['na zapas'] }
  ),
  verb(
    'spóźnić się',
    'опоздать',
    'to be late',
    '*Spóźniłam się* na szkolenie z punktualności. Na szczęście prowadząca jeszcze bardziej.',
    { pair: 'spóźniać się' }
  ),
  verb(
    'trwać',
    'длиться, продолжаться',
    'to last, to take (time)',
    'Zebranie miało *trwać* kwadrans. Właśnie zamawiamy kolację.',
    { pair: 'potrwać' }
  ),
  verb(
    'minąć',
    'пройти (о времени), миновать',
    'to pass, to go by',
    '*Minęły* dwa tygodnie urlopu, a ja wciąż szukam idealnego miejsca na ręcznik.',
    { also: ['upłynąć', 'przejść'], pair: 'mijać' }
  ),
  noun(
    'przyszłość',
    'будущее',
    'the future',
    'Wróżka widzi *przyszłość*, ale prosi, żeby wcześniej umówić wizytę.'
  ),
  noun(
    'przeszłość',
    'прошлое',
    'the past',
    'W *przeszłości* był tu bank, dlatego drzwi do naszej łazienki ważą pół tony.'
  ),
  other(
    'zeszły',
    'прошлый',
    'last (week, year)',
    'W *zeszłym* tygodniu zgubiłem kalendarz, więc nie wiem, co mnie ominęło w tym.',
    { also: ['ubiegły', 'poprzedni', 'miniony'] }
  ),
  noun(
    'doba',
    'сутки',
    'twenty-four hours, a day and a night',
    '*Doba* ma za mało godzin, a serial za dużo odcinków.',
    { also: ['dwadzieścia cztery godziny'] }
  ),
  noun(
    'południe',
    'полдень; юг',
    'noon; the south',
    'Spotykamy się w *południe*, bo rano żadne z nas nie odpowiada za swoje słowa.'
  ),
  noun(
    'północ',
    'полночь; север',
    'midnight; the north',
    'O *północy* w lodówce pali się światło, a przed nią stoi cała rodzina.'
  ),
  noun(
    'budzik',
    'будильник',
    'an alarm clock',
    'Ustawiłam pięć *budzików*. Obudził się cały blok oprócz mnie.'
  ),
  other(
    'co drugi dzień',
    'через день',
    'every other day',
    'Ćwiczę *co drugi dzień*. Dzisiaj, tak jak wczoraj, wypada ten pierwszy.',
    { also: ['co dwa dni'] }
  ),
  other(
    'w samą porę',
    'как раз вовремя',
    'just in time',
    'Przyszliście *w samą porę*, właśnie skończyliśmy zmywać.',
    { also: ['w porę', 'na czas', 'akurat na czas'] }
  ),
  noun(
    'pośpiech',
    'спешка',
    'a hurry, haste',
    'W *pośpiechu* spakowałam na urlop trzy szczoteczki do zębów i ani jednej koszulki.'
  ),
  verb(
    'spieszyć się',
    'спешить, торопиться',
    'to hurry, to be in a hurry',
    'Nie *spiesz się* tak z tą prezentacją, spotkanie odwołali w zeszłym tygodniu.',
    { also: ['śpieszyć się', 'pośpieszyć się'], pair: 'pospieszyć się' }
  ),
  verb(
    'zwlekać',
    'медлить, откладывать',
    'to put off, to delay',
    '*Zwlekałam* z wizytą u fryzjera tak długo, że moja fryzura znów jest modna.',
    { also: ['odkładać na później', 'ociągać się'] }
  ),
  other(
    'tymczasem',
    'тем временем',
    'meanwhile',
    'Rozmawiałam przez telefon, a *tymczasem* makaron zamienił się w jedną dużą kluskę.',
    { also: ['w tym czasie', 'w międzyczasie'], like: ['na razie', 'natomiast'] }
  ),
  other(
    'tymczasowy',
    'временный',
    'temporary',
    '„To tylko *tymczasowa* półka” – powiedział dziadek pół wieku temu.',
    { also: ['chwilowy', 'prowizoryczny'] }
  ),
];

export const gaps: Record<string, Gap> = {
  wiek: [
    'W formularzu pytają o ___ dziecka. Synek kazał wpisać: cztery i pół, prawie pięć lat.',
    'wiek | wzrost | adres',
  ],
  chwila: [
    'Masz wolną ___ czy bardzo się spieszysz? Opowiem ci wszystko w trzy minuty.',
    'chwilę | kanapę | półkę',
  ],
  przedwczoraj: [
    'Dziś jest piątek, a u dentysty byłam w środę, czyli ___. Cukierki jem już od wczoraj.',
    'przedwczoraj | wczoraj | pojutrze',
  ],
  wkrótce: [
    'Nie rób dużych zakupów, bo ___ wyjeżdżamy na urlop. Lodówka też ma mieć wolne.',
    'wkrótce | rzadko | niedawno',
  ],
  niedawno: [
    'Mama zrobiła prawo jazdy ___, więc na rondzie jeszcze głośno liczy zjazdy.',
    'niedawno | dawno | pojutrze',
  ],
  wreszcie: [
    'Po tygodniu czekania kaloryfery ___ zrobiły się ciepłe. Hurra, można zdjąć czapki!',
    'wreszcie | niestety | jeszcze',
  ],
  nagle: [
    'Jechałam spokojnie przez wieś, aż tu ___ przed rower wyskoczyła kura. Hamowałyśmy obie.',
    'nagle | powoli | zwykle',
  ],
  ciągle: [
    'Internet ___ się rozłącza, dziś już siódmy raz. Zaczynamy rozmawiać przy obiedzie.',
    'ciągle | raz na rok | wkrótce',
  ],
  zwykle: [
    '___ piję kawę bez cukru, ale dziś jest poniedziałek, więc wyjątkowo poproszę trzy łyżeczki.',
    'Zwykle | Rzadko | Niedawno',
  ],
  'od razu': [
    'Zjedz te lody ___, bo w tym upale za minutę zostanie ci sam patyk.',
    'od razu | za godzinę | powoli',
  ],
  natychmiast: [
    'Z tostera leci dym! Wyłącz go ___, a zdjęcie zrobisz potem.',
    'natychmiast | jutro | regularnie',
  ],
  'na razie': [
    'Stół kupimy po wypłacie, a ___ obiad jemy na kartonie. Z widokiem na drugi karton.',
    'na razie | na zawsze | za rok',
  ],
  'w końcu': [
    'Szukaliśmy skrótu trzy godziny, aż ___ wróciliśmy na ten sam parking.',
    'w końcu | na początku | na razie',
  ],
  najpierw: [
    '___ zdejmij z pizzy folię, a dopiero potem włącz piekarnik. Odwrotną kolejność już sprawdziliśmy.',
    'Najpierw | Później | Jednocześnie',
  ],
  jednocześnie: [
    'Telefon i domofon zadzwoniły ___, w tej samej sekundzie. Odebrałam czajnik.',
    'jednocześnie | po kolei | na zmianę',
  ],
  'z góry': [
    'Za kurs płaci się ___, jeszcze przed pierwszą lekcją. Potem nikt już nie ucieka.',
    'z góry | na końcu | po egzaminie',
  ],
  'spóźnić się': [
    'Pociąg odjeżdża punktualnie. Jeśli się ___, następny będzie dopiero wieczorem, a bar na dworcu jest nieczynny.',
    'spóźnisz | pospieszysz | spakujesz',
  ],
  trwać: [
    'Lot ___ dwie godziny, a kolejka do odprawy drugie tyle. Pociągiem byłoby szybciej.',
    'trwa | spędza | odpoczywa',
  ],
  minąć: [
    'Ból głowy wreszcie ___ i mogę normalnie pracować. Szkoda, miałam dobrą wymówkę.',
    'minął | wrócił | został',
  ],
  przyszłość: [
    'Córka chętnie opowiada o swojej ___: zostanie piratem, a potem bibliotekarką.',
    'przyszłości | przeszłości | rodzinie',
  ],
  przeszłość: [
    'Historyk świetnie zna ___ naszej ulicy: wie nawet, kto trzysta lat temu nie płacił czynszu.',
    'przeszłość | przyszłość | teraźniejszość',
  ],
  zeszły: [
    'W ___ sobotę zgubiłam parasol. Dziś go widziałam, ma nową właścicielkę.',
    'zeszłą | przyszłą | każdą',
  ],
  doba: [
    'Ten sklep jest czynny całą ___, więc po ogórki możesz iść nawet o trzeciej w nocy.',
    'dobę | przerwę | zimę',
  ],
  południe: [
    'W lutym uciekamy na ___, bo mamy dość śniegu i mrozu. Szalik zostaje w domu.',
    'południe | północ | lodowisko',
  ],
  północ: [
    'Nowy Rok zaczyna się o ___, ale dziadek składa życzenia już o ósmej wieczorem i idzie spać.',
    'północy | świcie | zmierzchu',
  ],
  budzik: [
    'Zaspałam, bo zapomniałam nastawić ___. Obudził mnie dopiero telefon z pracy.',
    'budzik | czajnik | piekarnik',
  ],
  'co drugi dzień': [
    'Kwiaty podlewam ___: w poniedziałek, w środę, w piątek. W weekend radzą sobie same.',
    'co drugi dzień | raz w tygodniu | raz w miesiącu',
  ],
  'w samą porę': [
    'Zdjęłam mleko z kuchenki ___: jeszcze sekunda i myłabym całą kuchnię.',
    'w samą porę | za późno | bez powodu',
  ],
  pośpiech: [
    'Spokojnie, nie ma ___. Do odjazdu zostały dwie godziny, zdążymy jeszcze zjeść obiad.',
    'pośpiechu | czasu | szansy',
  ],
  'spieszyć się': [
    'Sklep zamykają za pięć minut. ___ się, bo na kolację zostaną nam same oliwki.',
    'Pospiesz | Spóźnij | Zdrzemnij',
  ],
  zwlekać: [
    'Nie ___ z zapisem na kurs tańca, zostały tylko dwa miejsca. Jedno obok pana Rudka.',
    'zwlekaj | przesadzaj | walcz',
  ],
  tymczasem: [
    'W ogłoszeniu był cichy pokój, a ___ pod oknem mamy dyskotekę.',
    'tymczasem | dlatego | najpierw',
  ],
  tymczasowy: [
    'To mieszkanie jest tylko ___, za miesiąc przeprowadzamy się do własnego. Dlatego nie wieszam obrazów.',
    'tymczasowe | przytulne | umeblowane',
  ],
};

export const signs: Record<string, Sign> = {
  wiek: 'mdi:account-clock',
  chwila: 'mdi:camera-timer',
  przedwczoraj: 'mdi:step-backward-2',
  wkrótce: 'mdi:clock-fast',
  niedawno: 'mdi:clock-digital',
  wreszcie: 'mdi:check-all',
  nagle: 'mdi:flash',
  ciągle: 'mdi:infinity',
  zwykle: 'mdi:calendar-multiple',
  'od razu': 'mdi:lightning-bolt-circle',
  natychmiast: 'mdi:timer',
  'na razie': 'mdi:timer-pause',
  'w końcu': 'mdi:stop',
  najpierw: 'mdi:numeric',
  jednocześnie: 'mdi:call-merge',
  'z góry': 'mdi:credit-card-clock',
  'spóźnić się': 'mdi:bus-clock',
  trwać: 'mdi:timer-sand-full',
  minąć: 'mdi:timer-sand-empty',
  przyszłość: 'mdi:crystal-ball',
  przeszłość: 'mdi:archive-clock',
  zeszły: 'mdi:undo',
  doba: 'mdi:hours-24',
  południe: 'mdi:white-balance-sunny',
  północ: 'mdi:weather-night',
  budzik: 'mdi:alarm-snooze',
  'co drugi dzień': 'mdi:repeat',
  'w samą porę': 'mdi:timer-play',
  pośpiech: 'mdi:speedometer-medium',
  'spieszyć się': 'mdi:bike-fast',
  zwlekać: 'mdi:snail',
  tymczasem: 'mdi:clock-star-four-points',
  tymczasowy: 'mdi:traffic-cone',
};
