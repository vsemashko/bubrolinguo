import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'święto',
    'праздник (день в календаре)',
    'a holiday, a feast',
    'Dla psa każde *święto* to przede wszystkim kawałki, które spadają ze stołu.'
  ),
  noun(
    'wigilia',
    'сочельник',
    'Christmas Eve',
    'Na *Wigilię* robimy tyle pierogów, że lepimy je od rana na dwie zmiany.'
  ),
  noun(
    'opłatek',
    'рождественская облатка',
    'a Christmas wafer',
    'Dziadek trzyma *opłatek* i składa życzenia tak długo, że barszcz stygnie.'
  ),
  noun(
    'choinka',
    'новогодняя ёлка',
    'a Christmas tree',
    'Nasza *choinka* stoi krzywo, więc oglądamy ją z przechyloną głową.'
  ),
  noun(
    'kolęda',
    'рождественская песня',
    'a Christmas carol',
    'Po trzeciej *kolędzie* okazuje się, że drugą zwrotkę zna tylko babcia.'
  ),
  noun(
    'prezent',
    'подарок',
    'a present, a gift',
    'Najlepszy *prezent* dla pana Rudka to godzina ciszy, najlepiej ładnie zapakowana.'
  ),
  noun(
    'pisanka',
    'пасхальное расписное яйцо',
    'a painted Easter egg',
    'Moja pierwsza *pisanka* wyglądała jak mapa pogody, ale mama i tak ją pochwaliła.'
  ),
  noun(
    'sylwester',
    'новогодняя ночь (31 декабря)',
    'New Year’s Eve',
    'W tym roku spędzam *sylwestra* z psem, więc o północy siedzimy pod stołem.'
  ),
  noun(
    'fajerwerki',
    'фейерверк',
    'fireworks',
    '*Fajerwerki* trwały pięć minut, a pies był obrażony do rana.'
  ),
  noun(
    'życzenia',
    'поздравления, пожелания',
    'wishes, greetings',
    '*Życzenia* od cioci są tak długie, że czytamy je na raty.'
  ),
  noun(
    'imieniny',
    'именины',
    'a name day',
    'Na *imieninach* cioci ciasto znika, zanim goście zdążą usiąść.'
  ),
  noun(
    'przebranie',
    'маскарадный костюм',
    'a fancy-dress costume',
    'W tym *przebraniu* smoka tata nie zmieścił się w drzwiach przedszkola.'
  ),
  noun(
    'zwyczaj',
    'обычай',
    'a custom',
    'U nas jest *zwyczaj*, że kto ostatni wstanie od stołu, ten zmywa.'
  ),
  verb(
    'obchodzić',
    'отмечать, праздновать',
    'to celebrate',
    'Pies *obchodzi* urodziny dwa razy w roku, bo nikt nie pamięta, kiedy się urodził.',
    { also: ['świętować'] }
  ),
  noun(
    'uroczystość',
    'торжество, церемония',
    'a ceremony',
    '*Uroczystość* trwała dwie godziny, z czego półtorej przemawiał dyrektor.'
  ),
  noun(
    'cmentarz',
    'кладбище',
    'a cemetery',
    'Pierwszego listopada cały *cmentarz* świeci tysiącami małych płomieni.'
  ),
  noun(
    'znicz',
    'лампада на могилу',
    'a grave candle',
    'Zapalony wieczorem *znicz* jeszcze rano świecił ciepłym światłem.'
  ),
  noun(
    'niespodzianka',
    'сюрприз',
    'a surprise',
    '*Niespodzianka* udała się świetnie, tylko solenizant poszedł wcześniej spać.'
  ),
  verb(
    'udekorować',
    'украсить',
    'to decorate',
    'Dzieci *udekorowały* tort tak hojnie, że samego tortu już nie widać.',
    { also: ['ozdobić'], pair: 'dekorować' }
  ),
  noun(
    'ozdoba',
    'украшение (для дома, ёлки)',
    'a decoration',
    'Ta *ozdoba* z makaronu ma piętnaście lat i nadal wisi na choince na honorowym miejscu.'
  ),
  noun(
    'gospodarz',
    'хозяин (принимающий гостей)',
    'a host',
    '*Gospodarz* tak zachęcał do dokładki, że goście wychodzili przez drzwi bokiem.'
  ),
];

export const gaps: Record<string, Gap> = {
  święto: [
    'Jedenasty listopada to ___ państwowe: urzędy są zamknięte, a na domach wiszą flagi.',
    'święto | zebranie | przyjęcie',
  ],
  wigilia: [
    'Zaczyna się ___: na stole dwanaście potraw, pod obrusem sianko, a dzieci wypatrują pierwszej gwiazdki.',
    'wigilia | przeprowadzka | rocznica',
  ],
  opłatek: [
    'Przed wieczerzą wigilijną każdy bierze do ręki ___, łamie się nim z bliskimi i składa im życzenia.',
    'opłatek | widelec | talerz',
  ],
  choinka: [
    'Postawiliśmy w salonie ___, powiesiliśmy na niej bombki i teraz w całym domu pachnie lasem.',
    'choinkę | szafę | lampę',
  ],
  kolęda: [
    'Po kolacji tata siada do pianina i gra ___, a wszyscy śpiewają o nocy w Betlejem.',
    'kolędę | gamę | reklamę',
  ],
  prezent: [
    'Dostałam od siostry ciepły sweter. To najlepszy ___, jaki od lat znalazłam pod choinką.',
    'prezent | opłatek | rachunek',
  ],
  pisanka: [
    'Pomalowałam jajko w czerwone i żółte wzory i tak powstała moja pierwsza ___.',
    'pisanka | kiełbasa | babka',
  ],
  sylwester: [
    'Dziś ___: o północy powiemy sobie „Szczęśliwego Nowego Roku!”, a jutro śpimy do południa.',
    'sylwester | adwent | karnawał',
  ],
  fajerwerki: [
    'W całym mieście huczą ___, a niebo nad rynkiem robi się zielone, złote i czerwone.',
    'fajerwerki | tramwaje | silniki',
  ],
  życzenia: [
    'Zadzwoniłam do babci z ___: zdrowia, szczęścia i stu lat!',
    'życzeniami | zakupami | pretensjami',
  ],
  imieniny: [
    'Dziś w kalendarzu jest moje imię, więc to moje ___ i w biurze czekają na mnie kwiaty.',
    'imieniny | wakacje | zajęcia',
  ],
  przebranie: [
    'Na bal karnawałowy syn potrzebuje ___ pirata: kapelusza, opaski na oko i szabli.',
    'przebrania | zdjęcia | imienia',
  ],
  zwyczaj: [
    'Żaden przepis tego nie nakazuje, po prostu taki ___: w lany poniedziałek oblewamy się wodą.',
    'zwyczaj | rozkaz | podatek',
  ],
  obchodzić: [
    'W sobotę dziadkowie ___ pięćdziesiątą rocznicę ślubu i zapraszają całą rodzinę.',
    'obchodzą | ukrywają | przegapiają',
  ],
  uroczystość: [
    'Gra orkiestra, goście są w garniturach, a rektor wręcza dyplomy. To bardzo ważna ___.',
    'uroczystość | rozmowa | kontrola',
  ],
  cmentarz: [
    'Jutro Wszystkich Świętych, więc jedziemy na ___, żeby zapalić lampki na grobie dziadków.',
    'cmentarz | dworzec | rynek',
  ],
  znicz: [
    'Przy grobie babci zapaliłam ___ i postawiłam obok białe chryzantemy.',
    'znicz | wieniec | wazon',
  ],
  niespodzianka: [
    'Nie mów tacie o przyjęciu ani słowa, bo to ma być ___.',
    'niespodzianka | pomyłka | tradycja',
  ],
  udekorować: [
    'Przed świętami dzieci ___ pierniki lukrem i kolorową posypką.',
    'dekorują | smażą | kroją',
  ],
  ozdoba: [
    'Babcia sama zrobiła tę słomianą gwiazdkę. To najstarsza ___ na naszej choince.',
    'ozdoba | przyprawa | żarówka',
  ],
  gospodarz: [
    'To jego dom, więc na przyjęciu ___ wita gości w drzwiach i bierze od nich płaszcze.',
    'gospodarz | listonosz | kierowca',
  ],
};

export const signs: Record<string, Sign> = {
  święto: 'mdi:calendar',
  wigilia: 'mdi:candle',
  opłatek: 'mdi:bread-slice',
  choinka: 'mdi:pine-tree',
  kolęda: 'mdi:music',
  prezent: 'mdi:package-variant-closed',
  pisanka: 'mdi:egg-easter',
  sylwester: 'mdi:firework',
  fajerwerki: 'mdi:flare',
  życzenia: 'fa:envelope-open-text',
  imieniny: 'mdi:cupcake',
  przebranie: 'mdi:drama-masks',
  zwyczaj: 'mdi:calendar-refresh',
  obchodzić: 'mdi:glass-flute',
  uroczystość: 'mdi:ribbon',
  cmentarz: 'mdi:grave-stone',
  znicz: 'mdi:oil-lamp',
  niespodzianka: 'mdi:treasure-chest',
  udekorować: 'mdi:brush',
  ozdoba: 'mdi:ornament',
  gospodarz: 'mdi:home-account',
};
