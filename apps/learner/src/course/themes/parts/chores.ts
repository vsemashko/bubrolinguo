import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'żelazko',
    'утюг',
    'an iron',
    'Profesor wrócił z przystanku sprawdzić, czy wyłączył *żelazko*. Nie włączał go od maja.'
  ),
  verb(
    'prasować',
    'гладить (утюгом)',
    'to iron',
    'Teodor *prasuje* koszule w niedzielę, od razu na cały tydzień i w kolejności dni.',
    { like: ['wyprasować'], pair: 'wyprasować' }
  ),
  verb(
    'zamiatać',
    'подметать',
    'to sweep',
    'Dzejson *zamiata* salon tak energicznie, że klienci podnoszą nogi.',
    { like: ['zamieść'], pair: 'zamieść' }
  ),
  noun(
    'ścierka',
    'тряпка',
    'a cloth',
    '*Ścierka* do naczyń zniknęła i od tego dnia Szarlotka wyciera talerze fartuchem.'
  ),
  noun(
    'gąbka',
    'губка',
    'a sponge',
    'Profesor wytarł *gąbką* tablicę, a potem z rozpędu umył nią swój kubek.'
  ),
  noun(
    'proszek',
    'порошок',
    'powder',
    'Karolina wsypała tyle *proszku*, że piana wyszła z pralki i zajęła łazienkę.'
  ),
  noun(
    'płyn',
    'жидкое средство, жидкость',
    'a liquid',
    '*Płyn* do płukania pachnie łąką, chociaż na żadnej łące tak nie pachnie.'
  ),
  noun(
    'kurz',
    'пыль',
    'dust',
    '*Kurz* na pianinie leżał tak długo, że Bociana zapisała na nim nuty.'
  ),
  noun(
    'brud',
    'грязь, нечистота',
    'dirt',
    'Po remoncie *brud* był wszędzie, nawet w zamkniętej cukiernicy.'
  ),
  noun(
    'kosz',
    'корзина, мусорное ведро',
    'a bin, a basket',
    '*Kosz* na śmieci jest pełny, ale każdy dokłada coś na czubek i udaje, że nie widzi.',
    { like: ['koszyk'] }
  ),
  verb(
    'poukładać',
    'разложить по местам',
    'to tidy, to arrange',
    'W niedzielę Teodor *poukładał* przyprawy według alfabetu. Pieprz protestował.',
    { like: ['układać'], pair: 'układać' }
  ),
  verb(
    'pościelić',
    'застелить постель',
    'to make a bed',
    'Dzejson *pościelił* łóżko tak gładko, że żal mu było się w nim położyć.',
    { also: ['posłać'], like: ['ścielić'], pair: 'ścielić' }
  ),
  verb(
    'wietrzyć',
    'проветривать',
    'to air',
    'Szarlotka *wietrzy* kuchnię po pieczeniu i pół ulicy nagle robi się głodne.',
    { like: ['wywietrzyć'], pair: 'wywietrzyć' }
  ),
  noun(
    'szczotka',
    'щётка',
    'a brush',
    'Dzejson ma w salonie tyle *szczotek*, że każdemu włosowi mógłby dać osobną.'
  ),
  verb(
    'rozwiesić',
    'развесить',
    'to hang out',
    'Profesor *rozwiesił* pranie i dopiero potem przypomniał sobie, że go nie wyprał.',
    { like: ['rozwieszać'], pair: 'rozwieszać' }
  ),
  verb(
    'namoczyć',
    'замочить (в воде)',
    'to soak',
    'Szarlotka *namoczyła* fasolę na noc i rano zdziwiła się, że jest jej dwa razy więcej.',
    { like: ['moczyć'], pair: 'moczyć' }
  ),
  noun(
    'porządek',
    'порядок',
    'order, tidiness',
    'Na biurku panuje *porządek*, bo wszystko leży teraz pod biurkiem.'
  ),
  verb(
    'zabrudzić',
    'испачкать',
    'to make dirty',
    'Dzejson włożył białe spodnie i *zabrudził* je, zanim zdążył zapiąć pasek.',
    { also: ['ubrudzić'], like: ['brudzić'], pair: 'brudzić' }
  ),
  verb(
    'spłukać',
    'сполоснуть, смыть водой',
    'to rinse off',
    '*Spłukałem* pianę i dopiero wtedy zobaczyłem, że to był szampon dla psa.',
    { like: ['spłukiwać'], pair: 'spłukiwać' }
  ),
  noun(
    'mydło',
    'мыло',
    'soap',
    'W hotelu dają *mydło* wielkości znaczka, ale za to pięknie zapakowane.'
  ),
  noun(
    'grzebień',
    'расчёска, гребень',
    'a comb',
    'Dzejson nosi *grzebień* za uchem, tak jak inni noszą ołówek.',
    { like: ['szczotka'] }
  ),
  noun(
    'chusteczka',
    'носовой платок (и бумажный)',
    'a tissue, a handkerchief',
    'Siedziałam w kinie obok Dzejsona i *chusteczki* skończyły nam się już na reklamach.',
    { like: ['serwetka'] }
  ),
  noun(
    'miotła',
    'метла',
    'a broom',
    'Kupiłam nową *miotłę*. Zięć pyta, ile pali na sto kilometrów.',
    { like: ['szczotka'] }
  ),
  noun(
    'ściereczka',
    'тряпочка; кухонное полотенце',
    'a small cloth, a tea towel',
    'Teodor ma osobną *ściereczkę* do okularów, do ekranu i do pozostałych ściereczek.',
    { like: ['ścierka', 'gąbka', 'ręcznik', 'serwetka'] }
  ),
  verb(
    'odkurzać',
    'пылесосить',
    'to vacuum, to hoover',
    'Goście dzwonią z dołu, więc jedno z nas *odkurza*, a drugie chowa resztę pod łóżko.',
    { like: ['posprzątać', 'zamiatać'], pair: 'odkurzyć' }
  ),
];

export const gaps: Record<string, Gap> = {
  żelazko: [
    'Nie zostawiaj gorącego ___ na obrusie, bo zostanie po nim brązowy trójkąt.',
    'żelazka | wiadra | lustra',
  ],
  prasować: [
    'Ta lniana sukienka jest cała pognieciona. Muszę ją ___ przed ślubem kuzynki.',
    'wyprasować | wywietrzyć | zamieść',
  ],
  zamiatać: [
    'Po strzyżeniu Dzejson bierze miotłę i ___ włosy z podłogi.',
    'zamiata | prasuje | moczy',
  ],
  ścierka: [
    'Herbata płynie po całym stole. Podaj ___, zanim dojdzie do dokumentów!',
    'ścierkę | szczotkę | patelnię',
  ],
  gąbka: [
    'Nalej trochę płynu na ___ i umyj ten garnek. Samo patrzenie na niego nie pomaga.',
    'gąbkę | obrus | dywan',
  ],
  proszek: [
    'Pranie pachnie tylko wodą, bo zapomniałam wsypać do pralki ___.',
    'proszek | cukier | ryż',
  ],
  płyn: [
    'Skończył się ___ do naczyń. Z butelki wychodzi już tylko smutne bulgotanie.',
    'płyn | proszek | ręcznik',
  ],
  kurz: ['Na komodzie leży tyle ___, że można po nim pisać palcem.', 'kurzu | prania | sprzętu'],
  brud: [
    'Okna są tak czarne od ___, że o dziewiątej rano myślałem, że jeszcze jest noc.',
    'brudu | śniegu | mydła',
  ],
  kosz: [
    'Papierki po cukierkach wrzucaj do ___, a nie do kieszeni mojego płaszcza.',
    'kosza | garnka | portfela',
  ],
  poukładać: [
    'Na półkach panuje chaos. Muszę ___ książki, zanim znowu któraś spadnie mi na głowę.',
    'poukładać | podpisać | wyprasować',
  ],
  pościelić: [
    'Goście zostają na noc, więc muszę im ___ łóżko w salonie.',
    'pościelić | pomalować | spłukać',
  ],
  wietrzyć: [
    'W sypialni po całej nocy jest duszno. Otwórz okno i porządnie ją ___.',
    'wywietrz | wyprasuj | rozwieś',
  ],
  szczotka: [
    'Sierść psa wbiła się w dywan. Sama ścierka nie da rady, trzeba to wyczesać twardą ___.',
    'szczotką | poduszką | pokrywką',
  ],
  rozwiesić: [
    'Pralka właśnie skończyła. Trzeba ___ pranie na balkonie, żeby wyschło.',
    'rozwiesić | namoczyć | zabrudzić',
  ],
  namoczyć: [
    'Plama po sosie jest stara, więc najlepiej ___ obrus na noc w wodzie z proszkiem.',
    'namoczyć | wyprasować | zamieść',
  ],
  porządek: [
    'Teodor ma w szafie taki ___, że skarpetki leżą według kolorów i dni tygodnia.',
    'porządek | bałagan | hałas',
  ],
  zabrudzić: [
    'Zdejmij te buty, bo ___ dywan, a dopiero go wyczyściłam.',
    'zabrudzisz | wywietrzysz | pościelisz',
  ],
  spłukać: [
    'Umyłem włosy, ale nie zdążyłem ___ szamponu, bo zakręcili wodę. Siedzę z pianą na głowie.',
    'spłukać | otworzyć | kupić',
  ],
  mydło: ['Umyj ręce ciepłą wodą z ___, aż zrobi się dużo piany.', 'mydłem | kremem | cukrem'],
  grzebień: [
    'Fryzjer rozczesał mi mokre włosy ___, a potem wziął do ręki nożyczki.',
    'grzebieniem | ręcznikiem | szamponem',
  ],
  chusteczka: [
    'Kichasz i kichasz. Masz tu czystą ___ i wydmuchaj w nią nos.',
    'chusteczkę | szczoteczkę | rękawiczkę',
  ],
  miotła: [
    'Nie ma prądu, więc o odkurzaczu zapomnij. Podłogę zamieciemy ___.',
    'miotłą | suszarką | pralką',
  ],
  ściereczka: [
    'Umyte talerze wytrzyj do sucha czystą ___ i wstaw do szafki.',
    'ściereczką | szczotką | pokrywką',
  ],
  odkurzać: [
    'Poczekaj, nic nie słyszę, bo ___ dywan. Zaraz wyłączę i pogadamy.',
    'odkurzam | zwijam | mierzę',
  ],
};

export const signs: Record<string, Sign> = {
  żelazko: 'mdi:iron',
  prasować: 'mdi:iron-board',
  zamiatać: 'mdi:broom',
  ścierka: 'mdi:squeegee',
  gąbka: 'mdi:bucket',
  proszek: 'mdi:flask',
  płyn: 'mdi:water-circle',
  kurz: 'mdi:weather-dust',
  brud: 'mdi:bacteria',
  kosz: 'mdi:delete-variant',
  poukładać: 'mdi:bookshelf',
  pościelić: 'mdi:bed-double',
  wietrzyć: 'mdi:air-filter',
  szczotka: 'mdi:toothbrush',
  rozwiesić: 'mdi:tshirt-v',
  namoczyć: 'mdi:bathtub',
  porządek: 'mdi:order-numeric-ascending',
  zabrudzić: 'mdi:tshirt-crew',
  spłukać: 'mdi:shower-head',
  mydło: 'fa:soap',
  chusteczka: 'fa:box-tissue',
  miotła: 'fa:broom',
  odkurzać: 'mdi:robot-vacuum-variant',
};
