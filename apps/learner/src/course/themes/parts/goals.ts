import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'cel',
    'цель',
    'an aim, a goal',
    'Mój *cel* na ten tydzień to odpisać na wszystkie maile, nawet te z maja.'
  ),
  verb(
    'osiągnąć',
    'достичь, добиться',
    'to achieve, to reach',
    'Po roku ćwiczeń *osiągnęłam* tyle, że pan Rudek przestał stukać w ścianę.',
    { like: ['dotrzeć'], pair: 'osiągać' }
  ),
  noun(
    'sukces',
    'успех',
    'a success',
    'Kolacja to wielki *sukces*: nikt nie zapytał, gdzie zamówić pizzę.'
  ),
  noun(
    'porażka',
    'поражение, неудача',
    'a defeat, a failure',
    'Mój pierwszy sernik to była *porażka*, ale łyżeczką dało się go zjeść.'
  ),
  noun(
    'marzenie',
    'мечта',
    'a dream, a wish',
    'Moje *marzenie* to tydzień, w którym nic się nie psuje.'
  ),
  verb(
    'marzyć',
    'мечтать',
    'to dream, to long for',
    '*Marzę* o kanapie, a do końca zmiany zostało pięć godzin.'
  ),
  verb(
    'zaplanować',
    'запланировать',
    'to plan',
    'Teodor *zaplanował* urlop co do minuty, łącznie ze spontanicznym spacerem.',
    { pair: 'planować' }
  ),
  verb(
    'starać się',
    'стараться',
    'to try hard, to make an effort',
    'Naprawdę *staram się* nie jeść ciastek przed obiadem. Czasem wytrzymuję pięć minut.',
    { pair: 'postarać się' }
  ),
  verb(
    'udać się',
    'получиться, удаться',
    'to work out, to manage',
    '*Udało* mi się kupić ostatni bilet, i to przy oknie.',
    { like: ['poradzić sobie', 'dać radę'], pair: 'udawać się' }
  ),
  noun(
    'rozwiązanie',
    'решение, выход из положения',
    'a solution',
    'Mam *rozwiązanie*: zamówmy pizzę i udawajmy, że to był plan.'
  ),
  verb(
    'rozwiązać',
    'решить (задачу, проблему)',
    'to solve',
    'Profesor *rozwiązał* trudne równanie, a potem nie umiał otworzyć jogurtu.',
    { like: ['postanowić'], pair: 'rozwiązywać' }
  ),
  verb(
    'poradzić sobie',
    'справиться',
    'to cope, to manage',
    '*Poradziłam sobie* z szafą bez instrukcji. Zostało tylko jedenaście śrubek.',
    { like: ['dać radę'], pair: 'radzić sobie' }
  ),
  verb(
    'poddać się',
    'сдаться',
    'to give up',
    'Po godzinie walki ze słoikiem *poddałem się* i zjadłem chleb bez dżemu.',
    { pair: 'poddawać się' }
  ),
  noun('wysiłek', 'усилие', 'an effort', 'Wstanie o piątej wymagało ode mnie ogromnego *wysiłku*.'),
  noun(
    'wyzwanie',
    'вызов, трудная задача',
    'a challenge',
    'Obiad dla dwunastu osób z jedną patelnią to niezłe *wyzwanie*.'
  ),
  noun('szansa', 'шанс', 'a chance', 'Jest *szansa*, że autobus przyjedzie. Mała, ale stoimy.', {
    like: ['okazja'],
  }),
  noun(
    'możliwość',
    'возможность',
    'a possibility, an option',
    'Mamy *możliwość* płacenia w ratach, więc pralka będzie całkiem nasza dopiero za trzy lata.'
  ),
  verb(
    'przygotować',
    'приготовить, подготовить',
    'to prepare',
    '*Przygotowałem* prezentację na poniedziałek. Brakuje tylko treści.',
    { pair: 'przygotowywać' }
  ),
  verb(
    'pokonać',
    'победить, преодолеть',
    'to beat, to overcome',
    '*Pokonałam* cztery piętra z dwiema zgrzewkami wody i żądam medalu.',
    { pair: 'pokonywać' }
  ),
  verb(
    'zasłużyć',
    'заслужить',
    'to deserve, to earn',
    'Po takim tygodniu *zasłużyłeś* na drzemkę z wyłączonym telefonem.',
    { pair: 'zasługiwać' }
  ),
  noun(
    'przeszkoda',
    'препятствие, помеха',
    'an obstacle',
    'Jedyna *przeszkoda* w porannym bieganiu to poranek.'
  ),
  other(
    'zdolny',
    'способный, одарённый',
    'gifted, capable',
    '*Zdolny* z ciebie człowiek: nawet wodę umiesz przypalić.'
  ),
  verb(
    'spełnić',
    'исполнить (желание)',
    'to fulfil, to grant',
    'Mąż *spełnił* moją prośbę i wyniósł choinkę. W kwietniu.',
    { pair: 'spełniać' }
  ),
  verb(
    'odważyć się',
    'осмелиться, решиться',
    'to dare',
    'W końcu *odważyłam się* zapytać, co właściwie jest w tej zupie.',
    { pair: 'odważać się' }
  ),
  verb(
    'postanowić',
    'решить, принять решение',
    'to decide',
    '*Postanowiliśmy* oszczędzać i żeby to uczcić, poszliśmy do restauracji.',
    { pair: 'postanawiać' }
  ),
];

export const gaps: Record<string, Gap> = {
  cel: [
    'Każdy spacer z Teodorem musi mieć jakiś ___: piekarnię, park albo chociaż ławkę.',
    'cel | termin | rozmiar',
  ],
  osiągnąć: [
    'Jeśli chcesz coś w życiu ___, wstań wreszcie z kanapy. Samo do ciebie nie przyjdzie.',
    'osiągnąć | przespać | zgubić',
  ],
  sukces: [
    'Koncert Bociany to był wielki ___: ludzie klaskali na stojąco i nie chcieli iść do domu.',
    'sukces | wstyd | wypadek',
  ],
  porażka: [
    'Przegraliśmy zero do pięciu. Taka ___ boli nawet tych, którzy patrzyli tylko jednym okiem.',
    'porażka | nagroda | pamiątka',
  ],
  marzenie: [
    'Od dziecka chcę zobaczyć zorzę polarną. To moje największe ___, większe niż nowy samochód.',
    'marzenie | wspomnienie | ubezpieczenie',
  ],
  marzyć: [
    'Nigdy nie byłem nad morzem. Jak ja ___ o takich wakacjach: fale, piasek i zero budzika!',
    'marzę | zapominam | decyduję',
  ],
  zaplanować: [
    'Warto ___ tę podróż wcześniej, bo w sierpniu trudno tam o wolny pokój.',
    'zaplanować | zapamiętać | przetłumaczyć',
  ],
  'starać się': [
    'Widać, że nowy kelner bardzo się ___: przyniósł wodę, zanim poprosiliśmy, i dwa razy wytarł stół.',
    'stara | leni | obraża',
  ],
  'udać się': [
    'Za trzecim razem wreszcie mi się ___: zamek puścił i możemy wejść do domu.',
    'udało | znudziło | śniło',
  ],
  rozwiązanie: [
    'Dwie osoby, jeden rower i wspólna droga. Teodor długo myślał i znalazł ___: jadą na zmianę.',
    'rozwiązanie | skrzyżowanie | ogłoszenie',
  ],
  rozwiązać: [
    'Matematyk obiecał, że kto ___ to zadanie, dostanie szóstkę. Na razie wszystkich boli głowa.',
    'rozwiąże | zgubi | wyrzuci',
  ],
  'poradzić sobie': [
    'Nie pomagaj mi z tą lodówką, ___ sobie. A jak mnie przygniecie, to krzyknę.',
    'poradzę | przypomnę | wyobrażę',
  ],
  'poddać się': [
    'Nogi chcą już wracać, ale do szczytu zostało sto metrów i nie wolno się teraz ___.',
    'poddać | przeziębić | przeprowadzić',
  ],
  wysiłek: [
    'Wniesienie pianina na czwarte piętro to duży ___. Dzejson sapał, a pianino nie chciało pomóc.',
    'wysiłek | odpoczynek | rozmiar',
  ],
  wyzwanie: [
    'Ugotowanie jajka na miękko to dla mnie prawdziwe ___: raz jest surowe, raz twarde jak kamień.',
    'wyzwanie | ułatwienie | zaproszenie',
  ],
  szansa: [
    'Dostaliśmy drugą ___: egzamin można poprawić w przyszłym tygodniu.',
    'szansę | przerwę | receptę',
  ],
  możliwość: [
    'Ta firma daje dużo ___: można się uczyć, jeździć za granicę i zmieniać dział.',
    'możliwości | nadgodzin | mandatów',
  ],
  przygotować: [
    'Goście będą o szóstej, a w domu nie ma nic do jedzenia. Muszę szybko ___ jakąś kolację.',
    'przygotować | wyrzucić | zapamiętać',
  ],
  pokonać: [
    'Żeby zagrać w finale, nasza drużyna musi najpierw ___ zeszłorocznych mistrzów.',
    'pokonać | zaprosić | sfotografować',
  ],
  zasłużyć: [
    'Cały dzień myłam okna, więc chyba ___ na kawałek ciasta i godzinę z książką.',
    'zasłużyłam | narzekałam | uważałam',
  ],
  przeszkoda: [
    'Po drodze do domu czekała nas jedna ___: ogromna kałuża, której nie dało się obejść.',
    'przeszkoda | przesiadka | zaleta',
  ],
  zdolny: [
    'Ta dziewczyna jest bardzo ___: zagrała całą melodię, choć słyszała ją tylko raz.',
    'zdolna | zazdrosna | nieśmiała',
  ],
  spełnić: [
    'Złota rybka obiecała ___ trzy życzenia. Przy czwartym udała, że nie słyszy.',
    'spełnić | złamać | naprawić',
  ],
  'odważyć się': [
    'Stoję na trampolinie, nogi mi się trzęsą i nie mogę się ___ na skok. Kolejka za mną rośnie.',
    'odważyć | obrazić | zapisać',
  ],
  postanowić: [
    'Po trzecim spóźnieniu ___, że od jutra budzik będzie stał na drugim końcu pokoju.',
    'postanowiłem | zapomniałem | zauważyłem',
  ],
};

export const signs: Record<string, Sign> = {
  cel: 'mdi:bullseye',
  osiągnąć: 'mdi:flag-triangle',
  sukces: 'mdi:trophy',
  porażka: 'mdi:close-octagon',
  marzenie: 'mdi:thought-bubble',
  marzyć: 'mdi:sleep',
  zaplanować: 'mdi:timetable',
  'starać się': 'mdi:arm-flex',
  'udać się': 'mdi:star-check',
  rozwiązanie: 'mdi:key-change',
  rozwiązać: 'mdi:tangram',
  'poradzić sobie': 'mdi:lifebuoy',
  'poddać się': 'mdi:emoticon-cry',
  wysiłek: 'mdi:weight-lifter',
  wyzwanie: 'mdi:boxing-glove',
  szansa: 'mdi:slot-machine',
  możliwość: 'mdi:door-open',
  przygotować: 'mdi:pot-mix',
  pokonać: 'mdi:karate',
  zasłużyć: 'mdi:seal-variant',
  przeszkoda: 'mdi:boom-gate',
  zdolny: 'mdi:star-face',
  spełnić: 'mdi:gift-open',
  'odważyć się': 'mdi:kitesurfing',
  postanowić: 'mdi:gavel',
};
