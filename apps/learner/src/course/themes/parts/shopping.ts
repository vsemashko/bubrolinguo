import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  verb(
    'przymierzyć',
    'примерить',
    'to try on',
    'Bociana *przymierzyła* wszystkie kapelusze i kupiła parasol.',
    { pair: 'przymierzać' }
  ),
  noun(
    'promocja',
    'акция, скидка',
    'a special offer',
    'Kupiłem osiem kilo cytryn, bo była *promocja*.',
    { like: ['oferta', 'za darmo'] }
  ),
  noun('paragon', 'чек', 'a receipt', 'Bez *paragonu* nic nie wymienią, a mój zjadł pies.'),
  noun(
    'zwrot',
    'возврат',
    'a return, a refund',
    'Na *zwrot* mamy czternaście dni, ale nie dotyczy to prezentów od cioci.',
    { like: ['oddać', 'wymienić'] }
  ),
  verb(
    'wymienić',
    'обменять, заменить',
    'to exchange, to replace',
    'Chciałabym *wymienić* te buty na większe. Albo nogi na mniejsze.',
    { like: ['zamienić się'], pair: 'wymieniać' }
  ),
  noun(
    'reklamacja',
    'жалоба на купленную вещь',
    'a complaint about a product',
    'Złożyłam *reklamację*, bo ten budzik mnie nie budzi, tylko usypia.'
  ),
  noun(
    'gwarancja',
    'гарантия',
    'a guarantee',
    'Pralka zepsuła się dzień po upływie *gwarancji*. Punktualna maszyna!'
  ),
  noun(
    'rozmiar',
    'размер',
    'a size',
    'W jednym sklepie mam *rozmiar* S, w drugim L. Zgadnij, do którego wracam.',
    { also: ['wielkość'] }
  ),
  noun(
    'koszyk',
    'корзинка',
    'a basket',
    'Weszłam tylko po mleko, a w *koszyku* mam już lampę, kapcie i dwa kaktusy.'
  ),
  noun(
    'dostawa',
    'доставка',
    'a delivery',
    '*Dostawa* będzie między ósmą a szesnastą, czyli na pewno wtedy, kiedy będę pod prysznicem.'
  ),
  noun('jakość', 'качество', 'quality', 'To parasol najwyższej *jakości*, tylko nie lubi deszczu.'),
  noun(
    'opakowanie',
    'упаковка',
    'a pack, packaging',
    'Nożyczki są w tak mocnym *opakowaniu*, że bez nożyczek go nie otworzysz.'
  ),
  noun(
    'przymierzalnia',
    'примерочная',
    'a fitting room',
    'W każdej *przymierzalni* jest takie światło, że nagle potrzebuję urlopu.'
  ),
  noun(
    'sprzedawca',
    'продавец',
    'a shop assistant',
    '*Sprzedawca* tak długo zachwalał mikser, że w końcu sam go kupił.'
  ),
  noun(
    'wyprzedaż',
    'распродажа',
    'a clearance sale',
    'Na *wyprzedaży* kupiłam trzy swetry i żadnego, którego potrzebowałam.'
  ),
  noun(
    'zniżka',
    'скидка',
    'a discount',
    'Z Kartą Dużej Rodziny mamy *zniżkę* na basen, więc pływamy całą drużyną.',
    { also: ['rabat'], like: ['promocja'] }
  ),
  noun(
    'metka',
    'бирка, ярлык с ценой',
    'a price tag or label',
    'Profesor wygłosił cały wykład w marynarce z *metką* na rękawie.'
  ),
  noun(
    'półka',
    'полка',
    'a shelf',
    'Przy *półce* z dżemami Szarlotka przeczytała wszystkie składy i poszła zrobić własny.'
  ),
  noun(
    'wózek',
    'тележка; коляска',
    'a trolley, a pram',
    'Wziąłem *wózek*, który skręcał tylko w lewo, i zwiedziłem cały dział z karmą.'
  ),
  noun(
    'siatka',
    'пакет, авоська',
    'a carrier bag',
    'Zawsze noszę w kieszeni *siatkę*, a w domu mam ich jeszcze sto.'
  ),
  noun(
    'paczka',
    'посылка; пачка',
    'a parcel, a packet',
    'Czekałam na *paczkę* cały dzień, a kurier zadzwonił, kiedy myłam głowę.',
    { also: ['przesyłka'] }
  ),
  noun(
    'towar',
    'товар',
    'goods',
    'Sprzedawca na targu kładzie najładniejszy *towar* na wierzchu, a resztę pod spodem.'
  ),
  noun(
    'wybór',
    'выбор, ассортимент',
    'a choice, a selection',
    'Przy takim *wyborze* jogurtów pan Rudek bierze ten sam co zawsze.'
  ),
  verb(
    'opłacać się',
    'окупаться, быть выгодным',
    'to be worth it',
    'Bilet miesięczny bardzo się *opłaca*, o ile człowiek nie pracuje z łóżka.',
    { pair: 'opłacić się' }
  ),
  other(
    'dostępny',
    'доступный, имеющийся в продаже',
    'available',
    'Ten fotel jest *dostępny* w trzech kolorach, z czego dwa to szary.'
  ),
  other(
    'używany',
    'подержанный, бывший в употреблении',
    'second-hand',
    'Kupiłem *używane* pianino, a potem przez tydzień szukałem kogoś, kto je wniesie.',
    { also: ['z drugiej ręki'] }
  ),
  noun(
    'stoisko',
    'прилавок, отдел, лоток',
    'a stall or counter',
    'Przy *stoisku* z serami Dzejson spróbował dziewięciu gatunków, po czym kupił bułkę.'
  ),
  noun(
    'targ',
    'базар, рынок',
    'an outdoor market',
    'Na *targu* pani od jajek wie o osiedlu więcej niż administracja.'
  ),
  verb(
    'dopłacić',
    'доплатить',
    'to pay extra',
    'Za frytki do zestawu trzeba *dopłacić*, za keczup do frytek też.',
    { pair: 'dopłacać' }
  ),
  verb(
    'targować się',
    'торговаться',
    'to haggle',
    'Teodor *targuje się* z kalkulatorem w ręku, więc sprzedawcy wolą od razu się poddać.',
    { pair: 'potargować się' }
  ),
  verb(
    'sprzedać',
    'продать',
    'to sell',
    'Dzejson chciał *sprzedać* hantle, ale nikt nie dał rady ich odebrać.',
    { pair: 'sprzedawać' }
  ),
  verb(
    'dostarczyć',
    'доставить',
    'to deliver',
    'Obiecali *dostarczyć* szafę między ósmą a dwudziestą, więc znam już swój przedpokój na pamięć.',
    { pair: 'dostarczać' }
  ),
  noun(
    'okazja',
    'выгодная покупка; случай',
    'a bargain, a chance',
    'Ta kanapa to była *okazja*: za pół ceny, tyle że nie mieści się w drzwiach.'
  ),
  noun(
    'podróbka',
    'подделка',
    'a fake',
    'Zegarek okazał się *podróbką*: w sklepie chodził, a w domu od razu stanął.',
    { like: ['fałszywy'] }
  ),
];

export const gaps: Record<string, Gap> = {
  przymierzyć: ['Mogę ___ te spodnie? Gdzie jest kabina?', 'przymierzyć | zwiedzić | złożyć'],
  promocja: [
    'Była ___: trzy pary skarpet w cenie dwóch. Mam ich teraz dziewięćdziesiąt.',
    'promocja | przesiadka | przychodnia',
  ],
  paragon: ['Proszę zachować ___. Bez niego nie oddamy pieniędzy.', 'paragon | katar | obowiązek'],
  zwrot: ['Buty są za małe, więc proszę o ___ pieniędzy.', 'zwrot | nocleg | objaw'],
  wymienić: [
    'Ten sweter ma trzy rękawy. Czy mogę go ___ na normalny?',
    'wymienić | załatwić | wypełnić',
  ],
  reklamacja: [
    'Parasol przecieka, więc sklep musi przyjąć moją ___.',
    'reklamację | receptę | wycieczkę',
  ],
  gwarancja: [
    'Zegarek jest jeszcze na ___, więc naprawią go za darmo.',
    'gwarancji | wycieczce | recepcie',
  ],
  rozmiar: [
    'Ten sweter sięga mi do kolan. Poproszę mniejszy ___ albo pasek.',
    'rozmiar | nocleg | peron',
  ],
  koszyk: [
    'Weź ___ zamiast wózka, bo do wózka znowu zmieści się telewizor.',
    'koszyk | sufit | wykład',
  ],
  dostawa: [
    'Zamówiłam szafę z ___ do domu. Kurier uznał, że dom zaczyna się przy śmietniku.',
    'dostawą | powodzią | podwyżką',
  ],
  jakość: [
    'Te buty są tak dobrej ___, że chodzę w nich dziesiąty rok, a znudziły mi się w drugim.',
    'jakości | kołysanki | powodzi',
  ],
  opakowanie: [
    'Zjadłem całe ___ ciastek. Było na nim napisane „otwórz tutaj”, więc otworzyłem.',
    'opakowanie | szkolenie | nieporozumienie',
  ],
  przymierzalnia: [
    'Te spodnie proszę przymierzyć w ___, a nie za regałem z makaronem.',
    'przymierzalni | umowie | wymówce',
  ],
  sprzedawca: [
    'Nie wiem, gdzie tu są baterie. Zapytaj ___, przecież to on układa towar na półkach.',
    'sprzedawcę | klienta | kierowcę',
  ],
  wyprzedaż: [
    'Koniec zimy to w sklepach ___: ciepłe kurtki kosztują połowę tego co w listopadzie.',
    'wyprzedaż | podwyżka | reklamacja',
  ],
  zniżka: [
    'Uczniowie mają w tym kinie ___, dlatego płacą za bilet mniej niż dorośli.',
    'zniżkę | karę | opłatę',
  ],
  metka: [
    'Zanim włożysz ten nowy sweter, odetnij ___ z ceną, bo wszyscy zobaczą, ile kosztował.',
    'metkę | kieszeń | kołnierz',
  ],
  półka: [
    'Słoik z miodem stoi na najwyższej ___, więc bez drabinki go nie dosięgnę.',
    'półce | podłodze | poduszce',
  ],
  wózek: [
    'Weź od razu ___, bo dwóch zgrzewek wody i worka ziemniaków w rękach nie doniesiesz.',
    'wózek | paragon | parasol',
  ],
  siatka: ['Nie mam w co zapakować zakupów. Ma pani może jakąś ___?', 'siatkę | metkę | receptę'],
  paczka: [
    'Kurier nie zastał mnie w domu, dlatego ___ czeka na mnie w automacie obok sklepu.',
    'paczka | kasjerka | wizyta',
  ],
  towar: [
    'Do sklepu przyjechał nowy ___, więc od rana wszyscy układają go na półkach.',
    'towar | klient | paragon',
  ],
  wybór: [
    'W tej herbaciarni jest ogromny ___: czterdzieści gatunków samej zielonej! Nie umiem się zdecydować.',
    'wybór | tłok | rachunek',
  ],
  'opłacać się': [
    'Nie ___ jechać po tańsze masło na drugi koniec miasta, bo bilety kosztują więcej, niż zaoszczędzisz.',
    'opłaca się | wstydzi się | boi się',
  ],
  dostępny: [
    'Ten model jest ___ tylko przez internet, więc w zwykłym sklepie go nie kupisz.',
    'dostępny | wyprzedany | zatłoczony',
  ],
  używany: [
    'To ___ rower: ktoś jeździł na nim przede mną i dlatego kosztował o połowę mniej.',
    'używany | nowiutki | drogi',
  ],
  stoisko: [
    'Twaróg dostaniesz na ___ z nabiałem, tym na końcu hali po prawej stronie.',
    'stoisku | skrzyżowaniu | wieszaku',
  ],
  targ: ['W sobotę rano idę na ___ po jajka i warzywa prosto od rolników.', 'targ | mecz | pocztę'],
  dopłacić: [
    'Walizka waży za dużo, więc przy odprawie musisz ___ pięćdziesiąt złotych.',
    'dopłacić | zarobić | dostać',
  ],
  'targować się': [
    'Na pchlim targu warto ___, bo sprzedawcy zawsze podają cenę z zapasem.',
    'targować się | obrażać się | spieszyć się',
  ],
  sprzedać: [
    'Chcę ___ stary fotel, dlatego wrzuciłem do internetu ogłoszenie ze zdjęciem i ceną.',
    'sprzedać | zatrzymać | wyrzucić',
  ],
  dostarczyć: [
    'Zamówiłam lodówkę i kurier ma ją ___ w piątek pod same drzwi.',
    'dostarczyć | naprawić | zgubić',
  ],
  okazja: [
    'Dwa płaszcze w cenie jednego? Taka ___ szybko się nie powtórzy, bierzemy!',
    'okazja | podwyżka | pogoda',
  ],
  podróbka: [
    'To nie jest oryginał, tylko tania ___: w nazwie firmy na bucie brakuje jednej litery.',
    'podróbka | skarpetka | przymierzalnia',
  ],
};

export const signs: Record<string, Sign> = {
  przymierzyć: 'shirt',
  promocja: 'pricetags',
  paragon: 'receipt',
  zwrot: 'return-up-back',
  wymienić: 'repeat',
  reklamacja: 'alert-circle',
  gwarancja: 'shield-checkmark',
  rozmiar: 'resize',
  koszyk: 'basket',
  dostawa: 'rocket',
  jakość: 'thumbs-up',
  opakowanie: 'archive',
  przymierzalnia: 'body',
  sprzedawca: 'mdi:cash-register',
  wyprzedaż: 'mdi:sale',
  zniżka: 'mdi:ticket-percent',
  metka: 'mdi:label',
  półka: 'mdi:library-shelves',
  wózek: 'mdi:cart',
  siatka: 'mdi:shopping',
  paczka: 'mdi:package',
  towar: 'mdi:package-down',
  wybór: 'mdi:selection',
  'opłacać się': 'mdi:cash',
  dostępny: 'mdi:check-circle',
  używany: 'mdi:recycle',
  stoisko: 'mdi:warehouse',
  targ: 'mdi:food-apple',
  dopłacić: 'mdi:cash-plus',
  'targować się': 'mdi:account-voice',
  sprzedać: 'mdi:bank-transfer-in',
  dostarczyć: 'mdi:truck-delivery',
  okazja: 'mdi:tag-arrow-down',
  podróbka: 'mdi:trademark',
};
