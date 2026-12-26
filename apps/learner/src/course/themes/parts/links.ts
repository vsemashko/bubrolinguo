import type { Gap, Word } from '../../vocabulary.ts';
import { other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  other(
    'chociaż',
    'хотя',
    'although',
    '*Chociaż* mam dwie lewe ręce, sam powiesiłem półkę. Krzywa jest tylko ściana.',
    { also: ['choć'], like: ['mimo to', 'przynajmniej'] }
  ),
  other(
    'mimo to',
    'несмотря на это',
    'in spite of that, still',
    'Przepis był prosty. *Mimo to* zupa wyszła z garnka i poszła zwiedzać kuchnię.',
    { also: ['pomimo to'], like: ['jednak', 'chociaż', 'wbrew'] }
  ),
  other(
    'jednak',
    'однако, всё-таки',
    'however, after all',
    'Miałem być na diecie, *jednak* pizza wiedziała, gdzie mieszkam.',
    { also: ['jednakże'], like: ['mimo to', 'natomiast', 'z drugiej strony', 'zresztą'] }
  ),
  other(
    'natomiast',
    'а вот, тогда как',
    'whereas',
    'Szarlotka piecze, *natomiast* Dzejson próbuje. Oboje mówią, że to ciężka praca.',
    { also: ['zaś'], like: ['jednak', 'z drugiej strony'] }
  ),
  other(
    'żeby',
    'чтобы',
    'so that, in order to',
    'Szarlotka schowała sernik, *żeby* doczekał do niedzieli. Nie doczekał.',
    { also: ['aby', 'by'] }
  ),
  other(
    'gdyby',
    'если бы',
    'if (it were so)',
    '*Gdyby* tramwaj przyjechał punktualnie, nikt nie byłby na to gotowy.',
    { also: ['jakby', 'jeśliby'] }
  ),
  other(
    'chyba że',
    'если только не',
    'unless',
    'W sobotę się wyśpię, *chyba że* ktoś nade mną kupił nową wiertarkę.'
  ),
  other(
    'pod warunkiem, że',
    'при условии, что',
    'on condition that',
    'Zaśpiewam na waszym ślubie *pod warunkiem, że* najpierw dostanę obiad.',
    { also: ['pod warunkiem że', 'o ile'] }
  ),
  other(
    'dopóki',
    'пока, до тех пор пока',
    'as long as',
    '*Dopóki* ciasto jest w piekarniku, nikt z gości nie wychodzi.',
    { also: ['póki'], like: ['zanim', 'na razie'] }
  ),
  other(
    'odkąd',
    'с тех пор как',
    'ever since',
    '*Odkąd* mamy zmywarkę, kłócimy się tylko o to, kto ją rozładuje.',
    { also: ['od kiedy'] }
  ),
  other(
    'poza tym',
    'кроме того, к тому же',
    'besides, apart from that',
    'Zebranie jest za długie. *Poza tym* skończyły się ciastka, więc nie ma po co siedzieć.',
    { also: ['oprócz tego', 'ponadto'], like: ['oprócz', 'zresztą'] }
  ),
  other(
    'oprócz',
    'кроме, помимо',
    'except, apart from',
    '*Oprócz* pana Rudka na próbę chóru przyszli wszyscy. On słyszał ją z domu.',
    { also: ['poza', 'prócz'], like: ['poza tym'] }
  ),
  other(
    'zamiast',
    'вместо',
    'instead of',
    '*Zamiast* budzika mam remont piętro wyżej. Zaczyna się o siódmej i nie ma opcji drzemki.',
    { like: ['za mnie'] }
  ),
  other(
    'z powodu',
    'из-за, по причине',
    'because of',
    '*Z powodu* braku prądu zjedliśmy kolację przy świecach i wszystkie lody z zamrażarki.',
    { also: ['przez', 'ze względu na'] }
  ),
  other(
    'wbrew',
    'вопреки',
    'contrary to, against',
    '*Wbrew* prognozie świeci słońce. Stoję w kaloszach i czuję się oszukana.',
    { like: ['mimo to'] }
  ),
  other(
    'według',
    'по мнению, согласно',
    'according to',
    '*Według* nawigacji jesteśmy już w hotelu. Według mnie w jeziorze.',
    { also: ['zdaniem'] }
  ),
  other(
    'między innymi',
    'в том числе, среди прочего',
    'among other things',
    'Na strychu znaleźliśmy *między innymi* trzy choinki i dziadka, który ich szukał.',
    { also: ['w tym', 'm.in.'] }
  ),
  other(
    'przede wszystkim',
    'прежде всего',
    'above all, first and foremost',
    'W hotelu liczy się *przede wszystkim* śniadanie. Łóżko mam też w domu.',
    { like: ['zwłaszcza'] }
  ),
  other(
    'zwłaszcza',
    'особенно',
    'especially',
    'Lubię niespodzianki, *zwłaszcza* te, o których wiem wcześniej.',
    { also: ['szczególnie'], like: ['przede wszystkim'] }
  ),
  other(
    'raczej',
    'скорее, пожалуй',
    'rather, more likely',
    'To *raczej* nie jest skrót. Mijamy ten sam kiosk trzeci raz.',
    { like: ['chyba', 'prawdopodobnie'] }
  ),
  other(
    'chyba',
    'наверное, кажется',
    'I think, I suppose',
    '*Chyba* pomyliłam mieszkania, bo tu jest porządek.',
    { also: ['pewnie'], like: ['raczej', 'prawdopodobnie', 'podobno'] }
  ),
  other(
    'prawdopodobnie',
    'вероятно',
    'probably',
    'Jeśli ktoś dzwoni o szóstej rano, to *prawdopodobnie* budzik.',
    { also: ['najprawdopodobniej', 'zapewne'], like: ['chyba', 'raczej', 'podobno'] }
  ),
  other(
    'w każdym razie',
    'в любом случае, так или иначе',
    'in any case, at any rate',
    'Może to sztuka, a może awaria. *W każdym razie* z sufitu kapie.',
    { also: ['tak czy inaczej', 'tak czy owak'], like: ['zresztą', 'przynajmniej'] }
  ),
  other(
    'z drugiej strony',
    'с другой стороны',
    'on the other hand',
    'Nasza winda jeździ wolno. *Z drugiej strony* schody w ogóle nie jeżdżą.',
    { like: ['jednak', 'natomiast'] }
  ),
  other(
    'coraz',
    'всё (больше, лучше, хуже)',
    'more and more, -er and -er',
    '*Coraz* lepiej mówię po polsku. Wczoraj ktoś się ze mną pokłócił!'
  ),
  other(
    'przynajmniej',
    'по крайней мере, хотя бы',
    'at least',
    'Obiad się przypalił, ale *przynajmniej* wiem, że czujnik dymu działa.',
    { also: ['co najmniej'], like: ['chociaż', 'w każdym razie'] }
  ),
  other('nawet', 'даже', 'even', 'Dzejson podnosi wszystko, *nawet* krzesło razem z klientem.'),
  other(
    'wcale',
    'вовсе (не), совсем (не)',
    'not at all',
    '*Wcale* nie śpię, tylko oglądam film z zamkniętymi oczami.',
    { also: ['bynajmniej'], like: ['w ogóle'] }
  ),
  other(
    'zresztą',
    'впрочем',
    'anyway, for that matter',
    'Nie oglądam tego serialu. *Zresztą* wczoraj był bardzo słaby odcinek.',
    { like: ['poza tym', 'w każdym razie', 'jednak'] }
  ),
  other(
    'inaczej',
    'иначе, по-другому',
    'differently, otherwise',
    'Umawialiśmy się *inaczej*: ty gotujesz, a ja chwalę.',
    { also: ['w przeciwnym razie'] }
  ),
  other(
    'właściwie',
    'собственно, вообще-то',
    'actually, strictly speaking',
    'Wszedłem do piwnicy i stoję. Po co ja tu *właściwie* przyszedłem?',
    { also: ['w zasadzie', 'w sumie'], like: ['w ogóle', 'zresztą'] }
  ),
  other(
    'w razie czego',
    'если что, в случае чего',
    'if anything comes up, if need be',
    '*W razie czego* dzwoń. Telefon mam wyciszony, ale do świąt na pewno oddzwonię.',
    {
      also: ['jakby co', 'gdyby coś', 'w razie potrzeby'],
      like: ['na wszelki wypadek', 'w razie potrzeby'],
    }
  ),
  other(
    'od czasu do czasu',
    'время от времени, иногда',
    'from time to time, now and then',
    '*Od czasu do czasu* gotuję coś zdrowego, żeby pizza nie czuła się zbyt pewnie.',
    { also: ['czasami', 'czasem', 'co jakiś czas', 'niekiedy', 'raz na jakiś czas'] }
  ),
];

export const gaps: Record<string, Gap> = {
  chociaż: [
    'Nie wzięłam parasola, ___ od rana lało. Teraz suszę w pracy buty, skarpetki i dokumenty.',
    'chociaż | ponieważ | dopóki',
  ],
  'mimo to': [
    'Bilety były drogie, a Bociana miała katar. ___ sala była pełna i nikt nie żałował.',
    'Mimo to | Dlatego | Na przykład',
  ],
  jednak: [
    'Chciałam podlać ci kwiaty, ___ nie miałam klucza. Kaktus na szczęście o niczym nie wie.',
    'jednak | więc | bo',
  ],
  natomiast: [
    'W górach sypie śnieg, ___ nad morzem jest piętnaście stopni. A ja mam tylko jedną walizkę.',
    'natomiast | ponieważ | zanim',
  ],
  żeby: [
    'Mówię szeptem, ___ nie obudzić dziecka. Ono nie śpi i też szepcze.',
    'żeby | zamiast | gdyby',
  ],
  gdyby: ['___ ściany umiały mówić, nasze od dawna prosiłyby o ciszę.', 'Gdyby | Chociaż | Dopóki'],
  'chyba że': [
    'W sobotę myjemy okna, ___ będzie padać. Wtedy zostajemy w łóżku, a one myją się same.',
    'chyba że | dlatego że | mimo że',
  ],
  'pod warunkiem, że': [
    'Pożyczę ci parasol, ale tylko ___ do mnie wróci. Trzy poprzednie mają już nowych właścicieli.',
    'pod warunkiem, że | chyba że | mimo że',
  ],
  dopóki: [
    '___ nie znajdę kluczy, nikt stąd nie wyjdzie. Zapraszam na kolację i na śniadanie.',
    'Dopóki | Chociaż | Od kiedy',
  ],
  odkąd: [
    '___ mam psa, znam z imienia wszystkie psy na osiedlu. Właściciela ani jednego.',
    'Odkąd | Zanim | Chyba że',
  ],
  'poza tym': [
    'Nie idę na basen. Jest daleko, woda jest zimna, a ___ nie umiem pływać.',
    'poza tym | mimo to | zamiast tego',
  ],
  oprócz: ['W lodówce nie ma nic ___ światła. Idziemy na pizzę.', 'oprócz | dla | według'],
  zamiast: [
    'Kurier pomylił paczki i ___ lampy przywiózł mi czterdzieści wieszaków. Siedzę więc po ciemku.',
    'zamiast | oprócz | według',
  ],
  'z powodu': [
    'Pralnia jest dziś nieczynna ___ awarii. Akurat kiedy mam na sobie ostatnią czystą koszulę.',
    'z powodu | zamiast | mimo',
  ],
  wbrew: [
    'Instrukcja mówi jasno: najpierw nogi. Pan Rudek ___ instrukcji zaczął od drzwi. Szafa już leży.',
    'wbrew | dzięki | na podstawie',
  ],
  według: [
    '___ rozkładu autobus odjechał pięć minut temu. Na przystanku nikt go nie widział.',
    'Według | Oprócz | Podczas',
  ],
  'między innymi': [
    'W tej torebce mam ___ młotek, termos i budzik. Całej listy nie zdążę wymienić.',
    'między innymi | wyłącznie | w przeciwnym razie',
  ],
  'przede wszystkim': [
    'W nowej pracy trzeba ___ wiedzieć, gdzie jest kawa. Reszta jest mniej ważna.',
    'przede wszystkim | przy okazji | na samym końcu',
  ],
  zwłaszcza: [
    'Lubię wszystkie zupy, ___ pomidorową. Za nią oddam nawet deser.',
    'zwłaszcza | tylko | prawie',
  ],
  raczej: [
    'Ta kawalerka to ___ szafa niż mieszkanie. Z łóżka otwieram drzwi, lodówkę i okno.',
    'raczej | właśnie | prawie',
  ],
  chyba: [
    'Nie jestem pewna, ale ___ wysłałam szefowi listę zakupów. Odpisał: a chleb?',
    'chyba | na pewno | specjalnie',
  ],
  prawdopodobnie: [
    'Dokładnej godziny nie zna nikt, ale pociąg ___ ruszy około ósmej. Słyszymy to od szóstej.',
    'prawdopodobnie | punktualnie | niedawno',
  ],
  'w każdym razie': [
    'Nie wiem, czy to była sarna, czy pies. ___ nasze kanapki zniknęły.',
    'W każdym razie | Na wszelki wypadek | Na przykład',
  ],
  'z drugiej strony': [
    'Z jednej strony mam ochotę na lody, ale ___ właśnie umyłam zęby.',
    'z drugiej strony | w przeciwnym razie | dzięki temu',
  ],
  coraz: [
    'Idzie wiosna: dni są ___ dłuższe, a przerwy na kawę razem z nimi.',
    'coraz | bardzo | zbyt',
  ],
  przynajmniej: [
    'Przegraliśmy i padało. Dobrze, że ___ kiełbaski były świetne.',
    'przynajmniej | niestety | z tego powodu',
  ],
  nawet: [
    'Test był tak łatwy, że zdał go ___ kolega, który pomylił sale.',
    'nawet | tylko | dopiero',
  ],
  wcale: [
    'Miało boleć, a ___ nie bolało. Czy mogę już puścić rękę pana doktora?',
    'wcale | zawsze | coraz',
  ],
  zresztą: [
    'Nie idę na tę imprezę. Nie mam czasu, a ___ nikt mnie nie zaprosił.',
    'zresztą | inaczej | zamiast tego',
  ],
  inaczej: ['Zamknij okno, ___ gołąb znów zje mi śniadanie.', 'inaczej | dlatego | dzięki temu'],
  właściwie: [
    'Co rano mówimy sobie dzień dobry, a ___ nie wiem, jak ten pan ma na imię.',
    'właściwie | punktualnie | wzajemnie',
  ],
  'w razie czego': [
    'Pralka powinna działać, a ___ proszę dzwonić, mój numer jest na gwarancji.',
    'w razie czego | raz na zawsze | na pamięć',
  ],
  'od czasu do czasu': [
    'Nie biegam codziennie, tylko ___, zwykle kiedy ucieka mi autobus.',
    'od czasu do czasu | od rana do wieczora | z dnia na dzień',
  ],
};

export const signs: Record<string, Sign> = {
  chociaż: 'mdi:call-split',
  'mimo to': 'mdi:scale-unbalanced',
  jednak: 'mdi:shuffle',
  natomiast: 'mdi:compare-horizontal',
  żeby: 'mdi:target',
  gdyby: 'mdi:help-circle',
  'chyba że': 'mdi:lock-question',
  'pod warunkiem, że': 'mdi:file',
  dopóki: 'mdi:timer-sand',
  odkąd: 'mdi:timeline-clock',
  'poza tym': 'mdi:plus-thick',
  oprócz: 'mdi:minus-box',
  zamiast: 'mdi:swap-horizontal-circle',
  'z powodu': 'mdi:domino-mask',
  wbrew: 'mdi:sword-cross',
  według: 'mdi:map-legend',
  'między innymi': 'mdi:list-status',
  'przede wszystkim': 'mdi:priority-high',
  zwłaszcza: 'mdi:star-four-points-circle',
  raczej: 'mdi:equal-box',
  chyba: 'mdi:approximately-equal',
  prawdopodobnie: 'mdi:percent',
  'w każdym razie': 'mdi:checkbox-marked',
  'z drugiej strony': 'mdi:hand-pointing-right',
  coraz: 'mdi:chevron-triple-up',
  przynajmniej: 'mdi:gauge',
  nawet: 'mdi:plus-minus-box',
  wcale: 'mdi:close-thick',
  zresztą: 'mdi:hand-wave',
  inaczej: 'mdi:shuffle-disabled',
  właściwie: 'mdi:check-decagram',
  'w razie czego': 'fa:life-ring',
  'od czasu do czasu': 'mdi:metronome-tick',
};
