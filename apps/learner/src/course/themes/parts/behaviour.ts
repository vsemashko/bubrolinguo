import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'zachowanie',
    'поведение',
    'behaviour',
    '*Zachowanie* psa u fryzjera było wzorowe. Gorzej z właścicielem.'
  ),
  verb(
    'zachowywać się',
    'вести себя',
    'to behave',
    'Dzieci *zachowują się* cicho, więc idę sprawdzić, co zepsuły.',
    { pair: 'zachować się' }
  ),
  other(
    'grzeczny',
    'вежливый, послушный',
    'polite, well-behaved',
    'Byłam dziś bardzo *grzeczna*, więc należy mi się druga porcja.',
    { like: ['uprzejmy'] }
  ),
  other(
    'bezczelny',
    'наглый',
    'cheeky, brazen',
    '*Bezczelny* gołąb zabrał mi frytkę prosto z ręki i nawet nie odleciał.'
  ),
  other(
    'złośliwy',
    'ехидный, вредный',
    'spiteful, mean',
    'Moja *złośliwa* drukarka działa tylko wtedy, kiedy nic nie jest pilne.'
  ),
  verb(
    'szanować',
    'уважать',
    'to respect',
    '*Szanuję* twoje zdanie, ale ananas na tej pizzy nie zostanie.'
  ),
  verb(
    'wspierać',
    'поддерживать (человека)',
    'to support',
    'Rodzina bardzo mnie *wspiera*, zwłaszcza w jedzeniu tego, co ugotuję.',
    { pair: 'wesprzeć' }
  ),
  verb(
    'oszukać',
    'обмануть',
    'to cheat, to trick',
    '*Oszukałam* budzik: nastawiłam go wcześniej i śpię dalej z czystym sumieniem.',
    { pair: 'oszukiwać' }
  ),
  verb(
    'kłamać',
    'врать, лгать',
    'to lie, to tell lies',
    'Nie umiem *kłamać*: od razu czerwienią mi się uszy.',
    { pair: 'skłamać' }
  ),
  verb(
    'dotrzymać',
    'сдержать (слово)',
    'to keep (your word)',
    'Profesor obiecał oddać książkę w piątek i *dotrzymał* słowa. Nie powiedział, w który.',
    { pair: 'dotrzymywać' }
  ),
  verb(
    'obiecać',
    'пообещать',
    'to promise',
    '*Obiecałam* sobie, że nie kupię więcej kubków. Ten jest ostatni, trzeci z kolei.',
    { pair: 'obiecywać' }
  ),
  verb(
    'wybaczyć',
    'простить',
    'to forgive',
    '*Wybaczę* ci spóźnienie, jeśli w tej torbie są drożdżówki.',
    { pair: 'wybaczać' }
  ),
  verb(
    'przesadzać',
    'преувеличивать, перебарщивать',
    'to exaggerate, to overdo it',
    'Ja nie *przesadzam*, ta kolejka naprawdę kończyła się w sąsiednim województwie.',
    { pair: 'przesadzić' }
  ),
  noun(
    'wina',
    'вина',
    'fault, blame',
    'To nie moja *wina*, że ciasto samo zniknęło z blachy. Prawie samo.'
  ),
  verb(
    'przyznać się',
    'признаться, сознаться',
    'to admit, to own up',
    '*Przyznaję się*: to ja przestawiłem zegar, żeby wyjść wcześniej.',
    { pair: 'przyznawać się' }
  ),
  verb(
    'lekceważyć',
    'пренебрегать',
    'to disregard, to make light of',
    'Pan Rudek *lekceważy* prognozy i wierzy tylko w to, co widzi przez zamknięte okno.',
    { pair: 'zlekceważyć' }
  ),
  noun(
    'nawyk',
    'привычка',
    'a habit',
    'Mam zdrowy *nawyk*: przed wyjściem sprawdzam żelazko, a potem jeszcze z przystanku.'
  ),
  verb(
    'przyzwyczaić się',
    'привыкнуть',
    'to get used to',
    'Do nowego budzika *przyzwyczaiłem się* tak bardzo, że przestałem go słyszeć.',
    { pair: 'przyzwyczajać się' }
  ),
  other(
    'rozsądny',
    'разумный, благоразумный',
    'sensible, reasonable',
    'Jestem *rozsądna*: przymierzyłam trzy pary butów, a kupiłam tylko dwie.'
  ),
  other(
    'ostrożny',
    'осторожный',
    'careful, cautious',
    'Jestem *ostrożny*: gorącą herbatę piję dopiero wtedy, gdy zupełnie wystygnie.'
  ),
  other(
    'roztargniony',
    'рассеянный',
    'absent-minded',
    '*Roztargniony* profesor zaniósł pranie na wykład, a notatki zostawił w pralce.'
  ),
  noun(
    'gaduła',
    'болтун, болтушка',
    'a chatterbox',
    'Fryzjer *gaduła* strzyże godzinę, a obcina dwa centymetry.'
  ),
  other('hojny', 'щедрый', 'generous', '*Hojna* z ciebie osoba: oddajesz mi całą brukselkę.'),
  other(
    'skromny',
    'скромный',
    'modest',
    '*Skromny* to on nie jest: powiesił w przedpokoju dyplom z kursu parkowania.'
  ),
  other(
    'towarzyski',
    'общительный',
    'sociable, outgoing',
    'Mój pies jest bardziej *towarzyski* niż ja i to on poznał wszystkich na osiedlu.'
  ),
];

export const gaps: Record<string, Gap> = {
  zachowanie: [
    'Twoje ___ przy stole było okropne: przerywałeś wszystkim i stukałeś łyżką o talerz.',
    'zachowanie | ubranie | nazwisko',
  ],
  'zachowywać się': [
    'W teatrze trzeba się ___ cicho, bo inni przyszli słuchać aktorów, a nie nas.',
    'zachowywać | ubierać | czesać',
  ],
  grzeczny: [
    'Ten chłopiec jest bardzo ___: przywitał się, podziękował i ustąpił miejsca w tramwaju.',
    'grzeczny | zmęczony | leniwy',
  ],
  bezczelny: [
    'Ten pan jest ___: wepchnął się przed całą kolejkę i jeszcze kazał nam przestać narzekać.',
    'bezczelny | nieśmiały | cierpliwy',
  ],
  złośliwy: [
    'Lepiej go przeproś. To była ___ uwaga, powiedziana tylko po to, żeby zrobiło mu się przykro.',
    'złośliwa | serdeczna | ostrożna',
  ],
  szanować: [
    'Nie zgadzam się z tobą, ale ___ twoje zdanie. Chętnie posłucham, dlaczego tak myślisz.',
    'szanuję | ignoruję | zapominam',
  ],
  wspierać: [
    'Kiedy szukałem pracy, siostra bardzo mnie ___: dzwoniła, dodawała otuchy i sprawdzała CV.',
    'wspierała | zaniedbywała | wyśmiewała',
  ],
  oszukać: [
    'Ten sprzedawca chciał mnie ___: za używany telefon żądał tyle co za nowy z pudełkiem.',
    'oszukać | przeprosić | pochwalić',
  ],
  kłamać: [
    'Przestań ___! Mówisz, że nie jadłeś ciasta, a masz krem na nosie.',
    'kłamać | gotować | sprzątać',
  ],
  dotrzymać: [
    'Obiecałem pomóc, więc muszę ___ słowa, chociaż przeprowadzka zaczyna się o szóstej.',
    'dotrzymać | zapomnieć | szukać',
  ],
  obiecać: [
    'Nie mogę ci niczego ___, ale postaram się być przed ósmą.',
    'obiecać | sprzedać | pożyczyć',
  ],
  wybaczyć: [
    'Nie umiem się długo gniewać, więc szybko mu ___, gdy stanął w drzwiach z kwiatami.',
    'wybaczyłam | odmówiłam | przeszkodziłam',
  ],
  przesadzać: [
    'Znowu ___! Spóźniłam się pięć minut, a ty mówisz, że czekałeś całą wieczność.',
    'przesadzasz | milczysz | odmawiasz',
  ],
  wina: ['To nie twoja ___, że pociąg się spóźnił. Nie ty go prowadzisz.', 'wina | walizka | pora'],
  'przyznać się': [
    'Przy pięciu świadkach nie miał wyjścia i ___ się, że to on porysował auto.',
    'przyznał | ucieszył | obraził',
  ],
  lekceważyć: [
    'Nie wolno ___ alarmu przeciwpożarowego, nawet jeśli wyje trzeci raz w tym tygodniu. Wszyscy na dwór!',
    'lekceważyć | słuchać | szukać',
  ],
  nawyk: [
    'Zaglądam do telefonu co minutę, chociaż nic nie przyszło. Taki głupi ___, z którym walczę.',
    'nawyk | żart | rachunek',
  ],
  'przyzwyczaić się': [
    'Po miesiącu w nowym mieszkaniu można się ___ nawet do tramwajów pod oknem.',
    'przyzwyczaić | dodzwonić | zapisać',
  ],
  rozsądny: [
    'To bardzo ___ pomysł: najpierw sprawdzić cenę, a dopiero potem się zachwycać.',
    'rozsądny | złośliwy | hojny',
  ],
  ostrożny: [
    'Bądź ___ na schodach, bo są świeżo umyte i bardzo śliskie.',
    'ostrożny | głośny | towarzyski',
  ],
  roztargniony: [
    'Jestem dziś tak ___, że włożyłem klucze do lodówki, a mleko do plecaka.',
    'roztargniony | oszczędny | skromny',
  ],
  gaduła: [
    'Straszna z niej ___: między parterem a piątym piętrem opowiedziała mi o całym urlopie.',
    'gaduła | sknera | bałaganiara',
  ],
  hojny: [
    'Dziadek jest bardzo ___: każdemu wnukowi daje kieszonkowe, a czasem i drugie.',
    'hojny | oszczędny | zazdrosny',
  ],
  skromny: [
    'Wygrała konkurs, ale jest tak ___, że mówi tylko: miałam szczęście.',
    'skromna | dumna | bezczelna',
  ],
  towarzyski: [
    'Jest bardzo ___: po godzinie na przyjęciu zna już wszystkich z imienia.',
    'towarzyski | nieśmiały | ostrożny',
  ],
};

export const signs: Record<string, Sign> = {
  zachowanie: 'mdi:account',
  'zachowywać się': 'mdi:account-child',
  grzeczny: 'mdi:hat-fedora',
  bezczelny: 'mdi:emoticon-tongue',
  złośliwy: 'mdi:snake',
  szanować: 'mdi:hand-peace',
  wspierać: 'mdi:human-cane',
  oszukać: 'mdi:cards',
  kłamać: 'mdi:tag-faces',
  dotrzymać: 'mdi:key-chain',
  obiecać: 'mdi:pen',
  wybaczyć: 'mdi:peace',
  przesadzać: 'mdi:magnify-plus',
  wina: 'mdi:hand-pointing-left',
  'przyznać się': 'mdi:hand-front-left',
  lekceważyć: 'mdi:eye-closed',
  nawyk: 'mdi:coffee-to-go',
  'przyzwyczaić się': 'mdi:repeat-once',
  rozsądny: 'mdi:yin-yang',
  ostrożny: 'mdi:hazard-lights',
  roztargniony: 'mdi:head-snowflake',
  gaduła: 'mdi:forum',
  hojny: 'mdi:gift',
  skromny: 'mdi:hand-pointing-down',
  towarzyski: 'mdi:glass-cocktail',
};
