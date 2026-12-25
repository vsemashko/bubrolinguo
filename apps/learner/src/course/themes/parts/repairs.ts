import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'narzędzie',
    'инструмент (для работы)',
    'a tool',
    'Profesor uważa, że nóż do masła to uniwersalne *narzędzie*. Śruby w jego domu są innego zdania.'
  ),
  noun(
    'młotek',
    'молоток',
    'a hammer',
    'Dzejson tak mocno trzyma *młotek*, że gwóźdź sam ze strachu wchodzi w ścianę.'
  ),
  noun(
    'gwóźdź',
    'гвоздь',
    'a nail',
    'Ten *gwóźdź* wystaje od lata i zdążył już podrzeć dwa swetry.'
  ),
  verb(
    'wbić',
    'забить (гвоздь)',
    'to hammer in',
    'Teodor *wbił* gwóźdź za pierwszym razem i rozejrzał się, czy ktoś to widział.',
    { like: ['wbijać'], pair: 'wbijać' }
  ),
  verb(
    'przykręcić',
    'прикрутить',
    'to screw on',
    'Profesor *przykręcił* półkę bardzo starannie, razem z firanką.',
    { like: ['przykręcać'], pair: 'przykręcać' }
  ),
  noun('klej', 'клей', 'glue', 'Ten *klej* łączy wszystko w trzy sekundy, najchętniej palce.'),
  verb(
    'skleić',
    'склеить',
    'to glue together',
    'Szarlotka *skleiła* dwie połówki ciasta kremem i nikt nie zauważył katastrofy.',
    { also: ['posklejać'], like: ['kleić'], pair: 'kleić' }
  ),
  noun(
    'taśma',
    'лента (клейкая и не только), скотч',
    'tape',
    '*Taśma* klejąca zawsze chowa swój koniec, kiedy bardzo się spieszysz.'
  ),
  noun(
    'farba',
    'краска',
    'paint',
    'Na puszce *farba* nazywała się „poranna mgła”, a na ścianie okazała się po prostu szara.'
  ),
  verb(
    'malować',
    'красить (стены), писать красками',
    'to paint',
    'Teodor *maluje* ściany według planu: jedna dziennie i ani centymetra więcej.',
    { like: ['pomalować'], pair: 'pomalować' }
  ),
  noun(
    'pędzel',
    'кисть (для краски)',
    'a paintbrush',
    'Profesor włożył *pędzel* do herbaty, a łyżeczką próbował pomalować ramkę.'
  ),
  noun(
    'drabina',
    'стремянка, приставная лестница',
    'a ladder',
    '*Drabina* była o jeden szczebel za krótka, więc Teodor wrócił z dłuższą.'
  ),
  noun(
    'kabel',
    'кабель, провод',
    'a cable',
    'W szufladzie leży *kabel* od czegoś, czego nikt już nie pamięta, więc nie wolno go wyrzucić.'
  ),
  noun(
    'część',
    'часть, деталь',
    'a part',
    'Po złożeniu krzesła została jedna *część* i Dzejson udaje, że to prezent od producenta.',
    { also: ['element'], like: ['szczegół'] }
  ),
  noun(
    'remont',
    'ремонт (квартиры, дома, дороги)',
    'renovation work',
    '*Remont* łazienki miał trwać tydzień i właśnie obchodzi pierwsze urodziny.'
  ),
  verb(
    'pęknąć',
    'треснуть, лопнуть',
    'to crack, to burst',
    'Lustro *pękło* w dniu przeprowadzki i wszyscy zgodnie spojrzeli na Dzejsona.',
    { like: ['pękać'], pair: 'pękać' }
  ),
  verb(
    'przeciekać',
    'протекать',
    'to leak through',
    'Dach *przecieka* tylko wtedy, kiedy pada, więc w słoneczne dni nikt o nim nie pamięta.',
    { like: ['ciec'] }
  ),
  verb(
    'zatkać się',
    'засориться',
    'to get blocked',
    'Odpływ *zatkał się* akurat w dniu, w którym wszyscy postanowili umyć włosy.',
    { also: ['zapchać się'], like: ['zatykać się'], pair: 'zatykać się' }
  ),
  verb(
    'rozebrać',
    'разобрать (на части)',
    'to take apart',
    'Teodor *rozebrał* toster, żeby zobaczyć, co w nim stuka, i znalazł rodzynkę.',
    { also: ['rozłożyć'], like: ['rozbierać'], pair: 'rozbierać' }
  ),
  noun(
    'bezpiecznik',
    'предохранитель, «пробка»',
    'a fuse',
    'Jeden *bezpiecznik* stoi między czajnikiem, suszarką i ciemnością.'
  ),
  noun(
    'instrukcja',
    'инструкция',
    'instructions',
    '*Instrukcja* ma czterdzieści stron, z czego po polsku pół, i to o wyrzucaniu opakowania.'
  ),
];

export const gaps: Record<string, Gap> = {
  narzędzie: [
    'Młotek, piła, śrubokręt: każde z tych ___ leży u Teodora w osobnej szufladzie.',
    'narzędzi | naczyń | ubrań',
  ],
  młotek: [
    'Gwóźdź trzymam, ale ___ wpadł mi za kanapę i nie mam czym w niego uderzyć.',
    'młotek | klej | pędzel',
  ],
  gwóźdź: [
    'Żeby powiesić ten ciężki obraz, najpierw trzeba wbić w ścianę porządny ___.',
    'gwóźdź | kabel | bezpiecznik',
  ],
  wbić: [
    'Weź młotek i ___ ten gwóźdź trochę wyżej, bo obraz wisi za nisko.',
    'wbij | przyklej | pomaluj',
  ],
  przykręcić: [
    'Klamka się rusza. Weź śrubokręt i ___ ją porządnie, zanim zostanie komuś w ręce.',
    'przykręć | pomaluj | przyklej',
  ],
  klej: [
    'Ucho od kubka odpadło. Podaj mi ___, może jeszcze uda się je uratować.',
    'klej | młotek | gwóźdź',
  ],
  skleić: [
    'Wazon rozbił się na trzy kawałki, ale profesor chce go ___, zanim wróci mama.',
    'skleić | podłączyć | przykręcić',
  ],
  taśma: [
    'Przed malowaniem oklej listwy przy podłodze ___, to farba ich nie pobrudzi.',
    'taśmą | farbą | drabiną',
  ],
  farba: ['Nie opieraj się o ścianę, bo ___ jeszcze nie wyschła.', 'farba | drabina | instrukcja'],
  malować: [
    'Kupiłem wałek i dwa wiadra farby, bo w sobotę ___ sypialnię.',
    'malujemy | sprzątamy | wietrzymy',
  ],
  pędzel: [
    'Samych rogów przy suficie nie da się pomalować wałkiem. Podaj mi cienki ___.',
    'pędzel | młotek | bezpiecznik',
  ],
  drabina: [
    'Do lampy pod samym sufitem nie sięgnę. Przynieś mi ___ z piwnicy.',
    'drabinę | taśmę | farbę',
  ],
  kabel: [
    'Drukarka nie działa, bo pies przegryzł ___ i prąd do niej nie dochodzi.',
    'kabel | gwóźdź | parasol',
  ],
  część: [
    'Pralki nie da się naprawić, dopóki nie przyjdzie zamówiona ___.',
    'część | sukienka | kołdra',
  ],
  remont: [
    'Od miesiąca śpimy u znajomych, bo w mieszkaniu trwa ___: skute płytki i brak podłogi.',
    'remont | koncert | egzamin',
  ],
  pęknąć: ['Nie wlewaj wrzątku do zimnej szklanki, bo może ___.', 'pęknąć | zamarznąć | wyschnąć'],
  przeciekać: [
    'Pod zlewem codziennie zbiera się woda. Chyba rura zaczęła ___.',
    'przeciekać | stygnąć | wysychać',
  ],
  'zatkać się': [
    'Woda stoi w wannie i nie chce spłynąć. Chyba odpływ się ___.',
    'zatkał | otworzył | nagrzał',
  ],
  rozebrać: [
    'Stara szafa nie przejdzie przez drzwi w całości, trzeba ją ___ na części.',
    'rozebrać | pomalować | skleić',
  ],
  bezpiecznik: [
    'Zgasło światło, więc idę włączyć ___ w skrzynce na korytarzu.',
    'bezpiecznik | kaloryfer | domofon',
  ],
  instrukcja: [
    'Złożyłem stolik bez czytania ___ i zostały mi cztery śrubki oraz jedna noga.',
    'instrukcji | umowy | gazety',
  ],
};

export const signs: Record<string, Sign> = {
  narzędzie: 'mdi:tools',
  młotek: 'mdi:hammer-wrench',
  gwóźdź: 'mdi:screw-flat-top',
  wbić: 'mdi:hammer',
  przykręcić: 'mdi:screw-round-top',
  klej: 'mdi:bottle-tonic',
  skleić: 'mdi:puzzle',
  taśma: 'fa:tape',
  farba: 'mdi:format-color-fill',
  malować: 'mdi:palette',
  pędzel: 'mdi:draw-pen',
  drabina: 'mdi:ladder',
  kabel: 'mdi:cable-data',
  część: 'mdi:cog',
  remont: 'mdi:hard-hat',
  pęknąć: 'mdi:pipe-leak',
  przeciekać: 'mdi:leak',
  'zatkać się': 'mdi:pipe',
  rozebrać: 'mdi:cog-box',
  bezpiecznik: 'mdi:fuse',
  instrukcja: 'mdi:book-alphabet',
};
