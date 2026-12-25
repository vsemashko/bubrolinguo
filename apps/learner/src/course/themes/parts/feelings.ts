import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  other(
    'cierpliwy',
    'терпеливый',
    'patient',
    'Szarlotka jest *cierpliwa*. Od wtorku czeka, aż pan Rudek pochwali jej sernik.'
  ),
  other(
    'uparty',
    'упрямый',
    'stubborn',
    'Pan Rudek jest tak *uparty*, że nawigacja w końcu przyznała mu rację.'
  ),
  other(
    'nieśmiały',
    'застенчивый, робкий',
    'shy',
    'Nasz nowy kolega jest *nieśmiały*. Wczoraj powiedział pierwsze słowo: „przepraszam”. Do drukarki.',
    { also: ['wstydliwy'] }
  ),
  other(
    'leniwy',
    'ленивый',
    'lazy',
    'W sobotę jestem *leniwa*, a w niedzielę odpoczywam po sobocie.'
  ),
  other(
    'szczery',
    'искренний, откровенный',
    'sincere, frank',
    'Dzejson poprosił o *szczerą* opinię. Teraz prosi tylko o miłą.'
  ),
  other(
    'zazdrosny',
    'ревнивый, завистливый',
    'jealous, envious',
    'Nasz kot jest *zazdrosny* o telefon. Siada na nim, zanim zdążę odebrać.'
  ),
  other(
    'dumny',
    'гордый',
    'proud',
    'Dzejson jest *dumny* z szafy, którą sam złożył. Zostały mu tylko cztery śrubki.'
  ),
  verb(
    'martwić się',
    'беспокоиться, переживать',
    'to worry',
    'Nie *martw się*, profesor na pewno wróci. Zostawił tu buty.',
    { also: ['niepokoić się', 'przejmować się'], like: ['denerwować się'], pair: 'zmartwić się' }
  ),
  verb(
    'denerwować się',
    'нервничать, злиться',
    'to be nervous, to get annoyed',
    'Bociana *denerwuje się* przed koncertem, a sąsiedzi – w trakcie.',
    { also: ['stresować się', 'złościć się'], like: ['martwić się'], pair: 'zdenerwować się' }
  ),
  verb(
    'nudzić się',
    'скучать от безделья',
    'to be bored',
    'Na zebraniu tak się *nudziłam*, że przeczytałam instrukcję na gaśnicy. Dwa razy.',
    { like: ['tęsknić'], pair: 'znudzić się' }
  ),
  verb(
    'zaskoczyć',
    'удивить, застать врасплох',
    'to surprise',
    'Chcieliśmy *zaskoczyć* Teodora tortem. Czekał na nas w drzwiach z talerzykami.',
    { also: ['zdziwić'], pair: 'zaskakiwać' }
  ),
  verb(
    'tęsknić',
    'скучать по кому-то, тосковать',
    'to miss somebody',
    '*Tęsknię* za swoim łóżkiem. Rozstaliśmy się dziś o szóstej rano.',
    { like: ['nudzić się'], pair: 'zatęsknić' }
  ),
  verb(
    'żałować',
    'жалеть о чём-то',
    'to regret',
    'Sam obciąłem sobie włosy i bardzo tego *żałuję*. Dzejson płakał.',
    { pair: 'pożałować' }
  ),
  noun(
    'wada',
    'недостаток, минус',
    'a flaw, a drawback',
    'To świetne mieszkanie. Jedyna *wada*: nad nami śpiewa Bociana.',
    { also: ['minus'], like: ['usterka'] }
  ),
  noun(
    'zaleta',
    'достоинство, плюс',
    'an advantage, a good point',
    'Schody mają jedną wielką *zaletę*: nie psują się w piątek wieczorem.',
    { also: ['plus', 'atut'] }
  ),
  noun('zaufanie', 'доверие', 'trust', 'Mam do was pełne *zaufanie*, ale pączki i tak policzyłam.'),
  noun(
    'radość',
    'радость',
    'joy',
    'Bociana śpiewała z *radości* tak głośno, że w całym bloku zadrżały szyby.'
  ),
  noun(
    'strach',
    'страх',
    'fear',
    '*Strach* przed dentystą mija mi zwykle dopiero na schodach, w drodze do domu.'
  ),
  verb(
    'przestraszyć się',
    'испугаться',
    'to get scared',
    'Kot *przestraszył się* odkurzacza i od rana mieszka na szafie.'
  ),
  noun(
    'złość',
    'злость',
    'anger',
    'Ze *złości* kopnęłam walizkę i wtedy okazało się, że w środku są książki.'
  ),
  other(
    'wściekły',
    'взбешённый',
    'furious',
    'Byłam tak *wściekła* na automat z biletami, że kupiłam bilet u człowieka.'
  ),
  noun(
    'ulga',
    'облегчение',
    'relief',
    'Co za *ulga*: to nie moje auto stoi tam z mandatem za wycieraczką.'
  ),
  noun(
    'nadzieja',
    'надежда',
    'hope',
    'Profesor ma *nadzieję*, że okulary same wrócą, i na razie czyta z daleka.'
  ),
  noun(
    'rozczarowanie',
    'разочарование',
    'a disappointment',
    'Nowy serial okazał się *rozczarowaniem*, więc Karolina obejrzała go tylko dwa razy.'
  ),
  noun(
    'zachwyt',
    'восторг',
    'delight',
    'Turyści z *zachwytem* fotografowali zamek, który okazał się hotelem.'
  ),
  verb(
    'wzruszyć się',
    'растрогаться',
    'to be moved',
    'Dzejson *wzruszył się* na reklamie proszku i udawał, że coś mu wpadło do oka.',
    { pair: 'wzruszać się' }
  ),
  other(
    'wdzięczny',
    'благодарный',
    'grateful',
    'Byłabym *wdzięczna*, gdyby ktoś wreszcie oddał mój parasol.'
  ),
  noun(
    'niepokój',
    'тревога',
    'anxiety',
    'Z *niepokojem* słucham ciszy w pokoju, w którym bawi się troje dzieci.'
  ),
  noun(
    'nastrój',
    'настроение',
    'a mood',
    'Pan Rudek jest dziś w tak dobrym *nastroju*, że aż się o niego martwimy.'
  ),
  verb(
    'cieszyć się',
    'радоваться',
    'to be glad',
    'Babcia *ucieszyła się* z naszej wizyty i od razu uznała, że jesteśmy za chudzi.',
    { pair: 'ucieszyć się' }
  ),
  verb(
    'śmiać się',
    'смеяться',
    'to laugh',
    'Karolina *śmiała się* na antenie tak długo, że prognozę pogody dokończył za nią kolega.'
  ),
  verb(
    'uwielbiać',
    'обожать',
    'to adore',
    'Szarlotka *uwielbia* gości, zwłaszcza takich, którzy proszą o dokładkę.'
  ),
  verb(
    'nienawidzić',
    'ненавидеть',
    'to hate',
    'Dzejson *nienawidzi* poniedziałków, choć w poniedziałki salon jest zamknięty.'
  ),
  noun(
    'ciekawość',
    'любопытство',
    'curiosity',
    '*Ciekawość* kazała mi otworzyć piekarnik i ciasto natychmiast opadło.'
  ),
  other(
    'wrażliwy',
    'чувствительный',
    'sensitive',
    'Bociana ma tak *wrażliwe* ucho, że słyszy, jak czajnik fałszuje.'
  ),
  noun(
    'odwaga',
    'смелость',
    'courage',
    'Pan Rudek zebrał się na *odwagę* i zapytał sąsiadkę, czy mogłaby śpiewać ciszej.'
  ),
  noun(
    'pewność siebie',
    'уверенность в себе',
    'self-confidence',
    'Dzejson ma tyle *pewności siebie*, że doradza fryzurę nawet pomnikom.'
  ),
  noun(
    'szczęście',
    'счастье',
    'happiness, luck',
    'Do *szczęścia* brakuje mi tylko drugiego koca i żeby nikt nie dzwonił.'
  ),
  other(
    'zadowolony',
    'довольный',
    'pleased',
    'Pan Rudek wyszedł z urzędu *zadowolony*, więc pewnie pomylił budynki.'
  ),
];

export const gaps: Record<string, Gap> = {
  cierpliwy: [
    'Nauczycielka tłumaczy nam to już dziesiąty raz i ciągle się uśmiecha. Jest bardzo ___.',
    'cierpliwa | zazdrosna | leniwa',
  ],
  uparty: [
    'Pokazałam mu mapę i dwa znaki, a on dalej twierdzi, że to w lewo. Jest strasznie ___!',
    'uparty | nieśmiały | leniwy',
  ],
  nieśmiały: [
    'Mój brat jest bardzo ___. Czerwieni się, nawet kiedy kelnerka pyta, co podać.',
    'nieśmiały | uparty | leniwy',
  ],
  leniwy: [
    'Nie chce mi się wstać po pilota, więc oglądam program o traktorach. Tak, jestem ___.',
    'leniwy | zazdrosny | nieśmiały',
  ],
  szczery: [
    'Powiedz mi, co naprawdę myślisz o tej zupie. Bądź ze mną ___, pizza już jedzie.',
    'szczery | nieśmiały | uparty',
  ],
  zazdrosny: [
    'Rozmawiałam z listonoszem pięć minut, a mój chłopak zrobił się ___. Teraz listy odbiera tylko on.',
    'zazdrosny | leniwy | nieśmiały',
  ],
  dumny: [
    'Córka dostała szóstkę z matematyki. Jestem tak ___, że pokazałam jej zeszyt nawet kierowcy autobusu.',
    'dumna | nieśmiała | leniwa',
  ],
  'martwić się': [
    'Babcia ___ się, że zmarzniemy, i pakuje nam po trzy szaliki. Lecimy do Grecji.',
    'martwi | wstydzi | umawia',
  ],
  'denerwować się': [
    'Przed egzaminem na prawo jazdy tak się ___, że szukałam pasów na krześle w poczekalni.',
    'denerwowałam | kłóciłam | umawiałam',
  ],
  'nudzić się': [
    'W tym filmie przez trzy godziny nic się nie działo. Tak się ___, że policzyłem wszystkie fotele w sali.',
    'nudziłem | wstydziłem | kłóciłem',
  ],
  zaskoczyć: [
    'Egzaminator mnie ___: zamiast o gramatykę zapytał o przepis na bigos.',
    'zaskoczył | ostrzygł | naprawił',
  ],
  tęsknić: [
    'Mieszkam w Krakowie od roku i dalej ___ za morzem. Mewy z telefonu to nie to samo.',
    'tęsknię | żartuję | odmawiam',
  ],
  żałować: [
    'Nie poszłam na ten koncert i teraz bardzo ___. Podobno tańczył nawet pan Rudek.',
    'żałuję | zwiedzam | żartuję',
  ],
  wada: [
    'Ten zegarek jest piękny i tani. Ma tylko jedną małą ___: nie chodzi.',
    'wadę | pamiątkę | gwarancję',
  ],
  zaleta: [
    'Nasz sąsiad chrapie, wierci i śpiewa, ale ma jedną ___: często wyjeżdża.',
    'zaletę | kaucję | pieczątkę',
  ],
  zaufanie: [
    'Dałam Teodorowi klucze do mieszkania, bo mam do niego pełne ___. I kota, którego trzeba karmić.',
    'zaufanie | skierowanie | doświadczenie',
  ],
  radość: [
    'Dzieci aż skakały z ___, bo zamiast sprawdzianu całą klasą poszły na lody.',
    'radości | rozpaczy | zazdrości',
  ],
  strach: [
    'Ze ___ przed małym pieskiem listonosz wskoczył na płot i nie chciał zejść.',
    'strachu | śmiechu | wstydu',
  ],
  'przestraszyć się': [
    'Pies tak się ___, gdy w kuchni coś huknęło, że schował się pod łóżkiem.',
    'przestraszył | ucieszył | wzruszył',
  ],
  złość: [
    'Z trudem opanował ___, kiedy drukarka po raz piąty pożarła mu kartkę.',
    'złość | radość | wdzięczność',
  ],
  wściekły: [
    'Pan Rudek jest ___, bo ktoś od szóstej rano wierci mu nad głową.',
    'wściekły | zadowolony | wdzięczny',
  ],
  ulga: [
    'Odetchnęłam z ___, bo klucze, których szukałam od godziny, były w mojej kieszeni.',
    'ulgą | żalem | niechęcią',
  ],
  nadzieja: [
    'Mam ___, że jutro nie będzie padać, bo inaczej z pikniku zostaną mokre kanapki.',
    'nadzieję | obawę | pretensję',
  ],
  rozczarowanie: [
    'Nie kryłam ___, bo liczyłam na czekoladki, a w pudełku leżały same guziki.',
    'rozczarowania | szczęścia | zadowolenia',
  ],
  zachwyt: [
    'Goście patrzyli na tort z takim ___, że nikt nie miał serca go pokroić.',
    'zachwytem | obrzydzeniem | znudzeniem',
  ],
  'wzruszyć się': [
    'Mama tak się ___, kiedy dostała od nas album ze starymi zdjęciami, że szukała chusteczek.',
    'wzruszyła | zdenerwowała | przestraszyła',
  ],
  wdzięczny: [
    'Pies ze schroniska patrzył na nią ___ oczami, bo wreszcie dostał miskę i ciepły kąt.',
    'wdzięcznymi | wściekłymi | znudzonymi',
  ],
  niepokój: [
    'Jest już po północy, a ona nie odbiera telefonu. Rodziców ogarnia coraz większy ___.',
    'niepokój | spokój | zachwyt',
  ],
  nastrój: [
    'Mam dziś tak świetny ___, że nawet korek na moście nie potrafi mnie zdenerwować.',
    'nastrój | słuch | refleks',
  ],
  'cieszyć się': [
    'Dzieci ___ się, że w nocy spadł śnieg, i już szukają sanek w piwnicy.',
    'cieszą | martwią | wstydzą',
  ],
  'śmiać się': [
    'Dowcip był tak śmieszny, że wszyscy ___ się z niego aż do łez.',
    'śmiali | złościli | nudzili',
  ],
  uwielbiać: [
    'Tak ___ tę piosenkę, że od rana słucham jej w kółko.',
    'uwielbiam | omijam | wyłączam',
  ],
  nienawidzić: [
    'Tak ___ tego budzika, że najchętniej wyrzuciłabym go przez okno.',
    'nienawidzę | potrzebuję | pilnuję',
  ],
  ciekawość: [
    'Z ___ zajrzałam do pudełka, chociaż ktoś napisał na nim „nie otwierać”.',
    'ciekawości | grzeczności | lenistwa',
  ],
  wrażliwy: [
    'Mam ___ skórę, więc po zwykłym proszku do prania od razu robi się czerwona.',
    'wrażliwą | odporną | grubą',
  ],
  odwaga: [
    'Potrzeba dużo ___, żeby powiedzieć szefowi prosto w oczy, że się myli.',
    'odwagi | strachu | lenistwa',
  ],
  'pewność siebie': [
    'Po trzech udanych lekcjach jazdy nabrał takiej ___, że zaczął poprawiać instruktora.',
    'pewności siebie | nieśmiałości | skromności',
  ],
  szczęście: [
    'Co za ___! Spóźniłam się na pociąg, ale on przyjechał jeszcze później i zdążyłam.',
    'szczęście | rozczarowanie | zmartwienie',
  ],
  zadowolony: [
    'Szefowa przeczytała nasz raport i była tak ___, że od razu dała nam podwyżkę.',
    'zadowolona | zmartwiona | znudzona',
  ],
};

export const signs: Record<string, Sign> = {
  cierpliwy: 'timer',
  uparty: 'hand-left',
  nieśmiały: 'mic-off',
  leniwy: 'battery-dead',
  szczery: 'chatbox-ellipses',
  zazdrosny: 'eye',
  dumny: 'mdi:account-star',
  'martwić się': 'mdi:head-alert',
  'denerwować się': 'nuclear',
  'nudzić się': 'ellipsis-horizontal',
  zaskoczyć: 'alert',
  tęsknić: 'telescope',
  żałować: 'arrow-undo',
  wada: 'remove-circle',
  zaleta: 'add-circle',
  zaufanie: 'heart-circle',
  radość: 'mdi:emoticon-excited',
  strach: 'mdi:spider',
  'przestraszyć się': 'mdi:ghost',
  złość: 'mdi:emoticon-devil',
  wściekły: 'mdi:volcano',
  ulga: 'mdi:weather-partly-rainy',
  nadzieja: 'mdi:anchor',
  rozczarowanie: 'mdi:emoticon-confused',
  zachwyt: 'mdi:heart-flash',
  'wzruszyć się': 'mdi:heart-outline',
  wdzięczny: 'mdi:hands-pray',
  niepokój: 'mdi:alert-decagram',
  nastrój: 'mdi:theme-light-dark',
  'cieszyć się': 'mdi:emoticon-happy',
  'śmiać się': 'mdi:emoticon-lol',
  uwielbiać: 'mdi:heart-multiple',
  nienawidzić: 'mdi:heart-broken',
  ciekawość: 'mdi:lightbulb-question',
  wrażliwy: 'mdi:feather',
  odwaga: 'mdi:shield-crown',
  'pewność siebie': 'mdi:mirror',
  szczęście: 'mdi:clover',
  zadowolony: 'mdi:emoticon-cool',
};
