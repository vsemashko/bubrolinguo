import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'kawalerka',
    'квартира-студия, однушка',
    'a studio flat',
    'Moja *kawalerka* jest tak mała, że z łóżka mieszam zupę.'
  ),
  noun(
    'parter',
    'первый этаж (на уровне земли)',
    'a ground floor',
    'Na *parterze* jest sklep, więc cały blok wie, o której przyjeżdża dostawa.'
  ),
  noun(
    'winda',
    'лифт',
    'a lift',
    '*Winda* stanęła między piętrami, a Bociana od razu zaczęła próbę. Akustyka świetna.'
  ),
  noun(
    'osiedle',
    'жилой квартал, микрорайон',
    'a housing estate',
    'Nasze *osiedle* ma tak podobne bloki, że raz próbowałem otworzyć cudze drzwi.'
  ),
  noun(
    'przeprowadzka',
    'переезд (в новое жильё)',
    'a house move',
    'Po trzeciej *przeprowadzce* przestałem kupować rzeczy cięższe niż poduszka.'
  ),
  verb(
    'przeprowadzić się',
    'переехать (на новую квартиру)',
    'to move house',
    '*Przeprowadziliśmy się* nad morze i nagle wszyscy kuzyni sobie o nas przypomnieli.',
    { pair: 'przeprowadzać się' }
  ),
  noun(
    'pośrednik',
    'посредник, риелтор',
    'an agent, a go-between',
    '*Pośrednik* nazwał piwnicę z oknem „klimatycznym apartamentem”.'
  ),
  noun(
    'ogrzewanie',
    'отопление',
    'heating',
    '*Ogrzewanie* włączyli w maju, akurat na pierwszy upał.'
  ),
  noun(
    'licznik',
    'счётчик',
    'a meter',
    '*Licznik* prądu kręci się jak szalony, a w domu świeci się jedna lampka.'
  ),
  noun(
    'współlokator',
    'сосед по квартире',
    'a flatmate',
    'Mój *współlokator* ćwiczy na flecie tylko wtedy, kiedy mam egzamin.'
  ),
  noun(
    'wypowiedzenie',
    'уведомление о расторжении',
    'a notice (to end)',
    'Właściciel dostał nasze *wypowiedzenie* i nagle obiecał naprawić kran.'
  ),
  verb(
    'zmieścić się',
    'поместиться',
    'to fit in',
    'Wszystkie buty Bociany *zmieściły się* w szafie. Ubrania mieszkają teraz w wannie.',
    { pair: 'mieścić się' }
  ),
  other(
    'przestronny',
    'просторный',
    'spacious',
    'Łazienka jest *przestronna*: można się w niej obrócić, byle ostrożnie.'
  ),
  noun(
    'okolica',
    'окрестности, район вокруг дома',
    'a neighbourhood',
    'W tej *okolicy* jest tak spokojnie, że gołębie chodzą na palcach.',
    { like: ['dzielnica'] }
  ),
  noun(
    'widok',
    'вид (из окна)',
    'a view',
    'Płacimy za *widok* na park, a oglądamy głównie rusztowanie.'
  ),
  verb(
    'obejrzeć',
    'осмотреть, посмотреть',
    'to have a look at',
    '*Obejrzeliśmy* pięć mieszkań i w szóstym chcieliśmy już tylko usiąść.',
    { also: ['zobaczyć'], pair: 'oglądać' }
  ),
  verb(
    'odnowić',
    'отремонтировать, обновить',
    'to redecorate, to renew',
    '*Odnowiliśmy* kuchnię i teraz szkoda w niej cokolwiek gotować.',
    { pair: 'odnawiać' }
  ),
  noun(
    'wyposażenie',
    'оснащение, обстановка и техника',
    'fittings and equipment',
    '*Wyposażenie* kawalerki to łóżko, czajnik i optymizm.'
  ),
  verb(
    'zadomowić się',
    'обжиться, освоиться на новом месте',
    'to settle in',
    'Kot *zadomowił się* w godzinę. Nam zajęło to całą zimę.'
  ),
];

export const gaps: Record<string, Gap> = {
  kawalerka: [
    'Stać mnie tylko na ___: jeden pokój, w którym śpię, gotuję i przyjmuję gości.',
    'kawalerkę | kamienicę | willę',
  ],
  parter: [
    'Mieszkamy na ___, więc kurier puka nam prosto w okno i nie musi wchodzić po schodach.',
    'parterze | dachu | poddaszu',
  ],
  winda: [
    '___ znowu nie działa, więc wnoszę zakupy na szóste piętro po schodach.',
    'Winda | Suszarka | Drukarka',
  ],
  osiedle: [
    'Na naszym ___ jest dziesięć bloków, sklep, plac zabaw i ani jednego wolnego miejsca do parkowania.',
    'osiedlu | balkonie | korytarzu',
  ],
  przeprowadzka: [
    'Po ___ przez tydzień jedliśmy z pudełek, bo talerze leżały gdzieś na dnie kartonów.',
    'przeprowadzce | podwyżce | kąpieli',
  ],
  'przeprowadzić się': [
    'Za miesiąc ___ do większego mieszkania, więc już zbieramy kartony ze sklepu.',
    'przeprowadzimy się | zalogujemy się | zapiszemy się',
  ],
  pośrednik: [
    '___ pokazał nam trzy mieszkania i powiedział, że prowizję płacimy tylko wtedy, gdy któreś wynajmiemy.',
    'Pośrednik | Hydraulik | Dentysta',
  ],
  ogrzewanie: [
    'W mieszkaniu jest tak zimno, że siedzę w kurtce. Chyba nie działa ___.',
    'ogrzewanie | oświetlenie | żelazko',
  ],
  licznik: [
    'Zanim oddamy klucze, trzeba spisać stan ___, żeby nie płacić za prąd następnych lokatorów.',
    'licznika | balkonu | zlewu',
  ],
  współlokator: [
    'Mój ___ znowu zjadł mój jogurt, choć ma w lodówce własną półkę.',
    'współlokator | hydraulik | listonosz',
  ],
  wypowiedzenie: [
    'Mamy dość tego mieszkania, więc jeszcze dziś damy właścicielowi ___ umowy.',
    'wypowiedzenie | przedłużenie | streszczenie',
  ],
  'zmieścić się': [
    'Ta szafa jest za szeroka i na pewno się nie ___ między oknem a drzwiami.',
    'zmieści | przeprowadzi | zepsuje',
  ],
  przestronny: [
    'Salon jest tak ___, że można w nim tańczyć walca i o nic nie zahaczyć.',
    'przestronny | ciasny | zatłoczony',
  ],
  okolica: [
    'Lubimy naszą ___: obok jest park, piekarnia i przystanek tramwajowy.',
    'okolicę | windę | wannę',
  ],
  widok: [
    'Z okna mam piękny ___ na jezioro, tylko trzeba najpierw wejść na krzesło.',
    'widok | bilet | przepis',
  ],
  obejrzeć: [
    'Zanim podpiszemy umowę, chcemy ___ mieszkanie i sprawdzić, czy na ścianach nie ma grzyba.',
    'obejrzeć | zalać | wynieść',
  ],
  odnowić: [
    'Ściany są już szare i brudne, więc latem ___ cały pokój.',
    'odnowimy | zalejemy | zgubimy',
  ],
  wyposażenie: [
    'W cenie najmu jest całe ___ kuchni: lodówka, płyta, piekarnik i jeden garnek.',
    'wyposażenie | oświetlenie | malowanie',
  ],
  'zadomowić się': [
    'Mieszkam tu dopiero tydzień, ale już się ___: kapcie stoją przy drzwiach, a w sklepie mówią mi po imieniu.',
    'zadomowiłam | przeziębiłam | zgubiłam',
  ],
};

export const signs: Record<string, Sign> = {
  kawalerka: 'mdi:home-circle',
  parter: 'mdi:home-floor-g',
  winda: 'mdi:elevator',
  osiedle: 'mdi:city',
  przeprowadzka: 'mdi:dolly',
  'przeprowadzić się': 'mdi:human-dolly',
  pośrednik: 'mdi:account-supervisor-circle',
  ogrzewanie: 'mdi:radiator',
  licznik: 'mdi:meter-electric',
  współlokator: 'mdi:human-male-male',
  wypowiedzenie: 'mdi:file-sign',
  'zmieścić się': 'mdi:bag-suitcase',
  przestronny: 'mdi:overscan',
  okolica: 'mdi:map-marker-radius',
  widok: 'mdi:binoculars',
  obejrzeć: 'mdi:eye',
  odnowić: 'mdi:format-paint',
  wyposażenie: 'mdi:lamps',
  'zadomowić się': 'mdi:home',
};
