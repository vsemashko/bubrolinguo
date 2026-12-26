import type { Gap, Word } from '../../vocabulary.ts';
import { noun, other, verb } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'kasa samoobsługowa',
    'касса самообслуживания',
    'a self-checkout',
    'Przy *kasie samoobsługowej* robię wszystko sam, nawet proszę o pomoc.',
    { like: ['kasa'] }
  ),
  other(
    'czy mogę zapłacić kartą',
    'можно заплатить картой?',
    'can I pay by card?',
    'Przepraszam, *czy mogę zapłacić kartą*? Mam przy sobie tylko dwa grosze.',
    {
      also: [
        'czy można zapłacić kartą',
        'czy można płacić kartą',
        'czy mogę płacić kartą',
        'mogę zapłacić kartą',
        'można zapłacić kartą',
        'czy można kartą',
        'można kartą',
        'czy przyjmują państwo karty',
      ],
    }
  ),
  other(
    'zapłacę gotówką',
    'я заплачу наличными',
    'I’ll pay in cash',
    'Dziś *zapłacę gotówką*. Wreszcie zamknę portfel bez pomocy kolana.',
    { also: ['płacę gotówką', 'gotówką proszę', 'będę płacić gotówką', 'zapłacę w gotówce'] }
  ),
  noun(
    'płatność zbliżeniowa',
    'бесконтактная оплата',
    'a contactless payment',
    '*Płatność zbliżeniowa* zegarkiem trwała sekundę. Zdejmowanie rękawiczek zajęło mi minutę.',
    { also: ['płatność bezstykowa', 'płacenie zbliżeniowe'], like: ['płatność'] }
  ),
  verb(
    'przyłożyć kartę',
    'приложить карту',
    'to tap a card',
    'Trzeba *przyłożyć kartę* trochę wyżej, tam, gdzie miga zielona lampka.',
    { pair: 'przykładać kartę', also: ['zbliżyć kartę', 'przyłożyć kartę do terminala'] }
  ),
  other(
    'mam swoją torbę',
    'у меня есть свой пакет',
    'I have my own bag',
    'Dziękuję, *mam swoją torbę*. Tylko muszę ją znaleźć w drugiej torbie.',
    {
      also: [
        'mam własną torbę',
        'mam swoją siatkę',
        'mam własną siatkę',
        'mam swoją reklamówkę',
        'mam swoją',
        'dziękuję mam swoją',
      ],
    }
  ),
  other(
    'poproszę paragon',
    'дайте чек, пожалуйста',
    'a receipt, please',
    '*Poproszę paragon*, chcę sprawdzić, ile kosztowały same truskawki.',
    { also: ['poproszę o paragon', 'paragon proszę', 'proszę o paragon', 'paragon poproszę'] }
  ),
  noun(
    'kasjer',
    'кассир',
    'a cashier',
    '*Kasjer* pamięta kod każdej bułki, a ja nie pamiętam, po co tu przyszłam.',
    { also: ['kasjerka'], like: ['sprzedawca'] }
  ),
  noun(
    'skaner',
    'сканер',
    'a scanner',
    '*Skaner* piszczy przy każdej puszce, a mój syn piszczy razem z nim.',
    { also: ['czytnik kodów', 'czytnik kodów kreskowych'] }
  ),
  noun(
    'banknot',
    'купюра, банкнота',
    'a banknote',
    'Automat trzy razy oddał mi ten sam *banknot*. Chyba też oszczędza.'
  ),
  noun(
    'reklamówka',
    'полиэтиленовый пакет',
    'a plastic shopping bag',
    'W szufladzie pod zlewem mieszka *reklamówka* pełna innych reklamówek.',
    { also: ['torba foliowa', 'foliówka', 'siatka foliowa'], like: ['torba', 'siatka'] }
  ),
  verb(
    'zeskanować kod kreskowy',
    'отсканировать штрихкод',
    'to scan a barcode',
    'Jak mam *zeskanować kod kreskowy*, skoro ktoś nakleił na nim cenę?',
    { pair: 'skanować kod kreskowy', also: ['odczytać kod kreskowy', 'zeskanować kod paskowy'] }
  ),
  verb(
    'anulować',
    'отменить, аннулировать',
    'to cancel, to void',
    'Czy da się *anulować* tę pozycję? Nie kupuję przecież całej skrzynki.',
    { also: ['unieważnić'], like: ['odwołać', 'usunąć'] }
  ),
  noun(
    'karta stałego klienta',
    'карта постоянного покупателя',
    'a loyalty card',
    'Mam *kartę stałego klienta* w sklepie, do którego chodzę raz w roku.',
    { also: ['karta lojalnościowa', 'karta klienta'], like: ['karta'] }
  ),
  other(
    'na półce była inna cena',
    'на полке была другая цена',
    'there was a different price on the shelf',
    'Przepraszam, *na półce była inna cena*. Mogę pokazać zdjęcie.',
    {
      also: [
        'na półce cena była inna',
        'na półce była inna cena niż przy kasie',
        'cena na półce była inna',
      ],
    }
  ),
  noun(
    'dowód zakupu',
    'подтверждение покупки',
    'proof of purchase',
    'Mam *dowód zakupu*, ale pies zdążył zjeść róg paragonu.',
    { also: ['potwierdzenie zakupu'], like: ['paragon'] }
  ),
  verb(
    'złożyć reklamację',
    'подать претензию по поводу товара',
    'to make a complaint about a product',
    'Chcę *złożyć reklamację*. Ten termos trzyma ciepło tylko z zewnątrz.',
    {
      pair: 'składać reklamację',
      also: ['zgłosić reklamację', 'zareklamować towar', 'wnieść reklamację'],
      like: ['reklamacja'],
    }
  ),
  verb(
    'zwrócić towar',
    'вернуть товар',
    'to return an item',
    'Czy mogę *zwrócić towar* w innym sklepie tej samej sieci?',
    {
      pair: 'zwracać towar',
      also: ['oddać towar', 'zwrócić produkt', 'oddać produkt', 'dokonać zwrotu towaru'],
      like: ['oddać', 'zwrócić', 'zwrot'],
    }
  ),
  other(
    'czy mogę to wymienić',
    'можно это обменять?',
    'can I exchange this?',
    '*Czy mogę to wymienić* na mniejszy rozmiar? Ten sweter pasuje na nas oboje naraz.',
    {
      also: [
        'czy można to wymienić',
        'mogę to wymienić',
        'czy da się to wymienić',
        'czy mogę wymienić ten produkt',
      ],
    }
  ),
  noun(
    'zwrot na kartę',
    'возврат денег на карту',
    'a refund to the card',
    'Zanim dostałem *zwrot na kartę*, zdążyłem już wybrać nową parę butów.',
    { also: ['zwrot pieniędzy na kartę', 'zwrot środków na kartę'], like: ['zwrot'] }
  ),
];

export const gaps: Record<string, Gap> = {
  'kasa samoobsługowa': [
    'Chcę zeskanować zakupy i zapłacić bez pomocy kasjera. Gdzie jest ___?',
    'kasa samoobsługowa | kasa biletowa | przechowalnia bagażu',
  ],
  'czy mogę zapłacić kartą': [
    'Nie mam gotówki, ale mam kartę w portfelu. Pytam przy kasie: „___?”',
    'Czy mogę zapłacić kartą | Czy mogę rozmienić banknot | Czy mogę zapłacić bilonem',
  ],
  'zapłacę gotówką': [
    'Terminal nie działa? W takim razie ___, mam akurat dwie dychy w kieszeni.',
    'zapłacę gotówką | zapłacę kartą | zapłacę zegarkiem',
  ],
  'płatność zbliżeniowa': [
    'Wystarczył jeden ruch zegarka nad terminalem. To była ___.',
    'płatność zbliżeniowa | płatność gotówkowa | płatność przelewem',
  ],
  'przyłożyć kartę': [
    'Gdzie mam ___ kartę, żeby zapłacić zbliżeniowo? Nie widzę znaku na terminalu.',
    'przyłożyć | podpisać | przeciąć',
  ],
  'mam swoją torbę': [
    '– Doliczyć torbę? – Nie, dziękuję, ___. Już do niej pakuję zakupy.',
    'mam swoją torbę | nie mam żadnej torby | kupię dwie torby',
  ],
  'poproszę paragon': [
    'Nie potrzebuję wydruku z terminala. ___ z listą zakupów i ceną każdego produktu.',
    'Poproszę paragon | Poproszę resztę | Poproszę zniżkę',
  ],
  kasjer: [
    'Pracownik sklepu, który przy kasie skanuje zakupy i wydaje resztę, to ___.',
    'kasjer | kierowca | ochroniarz',
  ],
  skaner: [
    'Kod na puszce jest czytelny, ale ___ go nie odczytuje. Kasjer wpisuje cyfry ręcznie.',
    'skaner | kalkulator | wózek',
  ],
  banknot: [
    '– Ma pan drobne? – Niestety, mam tylko jeden ___ stuzłotowy.',
    'banknot | koszyk | paragon',
  ],
  reklamówka: [
    'Nie mam torby na zakupy. Poproszę dużą ___, najlepiej z mocnymi uchami.',
    'reklamówkę | reklamację | reklamę',
  ],
  'zeskanować kod kreskowy': [
    'Na butelce są czarne paski i cyfry. Kasa prosi, żeby ___ i odłożyć butelkę na wagę.',
    'zeskanować kod kreskowy | wpisać kod pocztowy | zmienić kod dostępu',
  ],
  anulować: [
    'Kasa policzyła dwie bułki, a biorę jedną. Czy można ___ drugą pozycję?',
    'anulować | podwoić | dodać',
  ],
  'karta stałego klienta': [
    'Na tej karcie zbiera się punkty za zakupy w naszej sieci. To ___.',
    'karta stałego klienta | karta pokładowa | karta pobytu',
  ],
  'na półce była inna cena': [
    'Przy kasie mleko kosztuje pięć złotych. Przepraszam, ale ___ – tylko trzy złote.',
    'na półce była inna cena | na półce była ta sama cena | na półce nie było ceny',
  ],
  'dowód zakupu': [
    'Sklep chce wiedzieć, czy to u nich kupiłam czajnik. Pokazuję paragon jako ___.',
    'dowód zakupu | dowód osobisty | dowód rejestracyjny',
  ],
  'złożyć reklamację': [
    'Buty rozkleiły się po jednym spacerze. Chcę oficjalnie zgłosić wadę i złożyć ___.',
    'reklamację | przysięgę | rezygnację',
  ],
  'zwrócić towar': [
    'Bluzka jest za mała. Nie chcę innego rozmiaru. Chcę ___ i odzyskać pieniądze.',
    'zwrócić towar | zatrzymać towar | zamówić towar',
  ],
  'czy mogę to wymienić': [
    'Nie chcę pieniędzy, tylko taką samą koszulę w innym rozmiarze. ___?',
    'Czy mogę to wymienić | Czy mogę dostać zwrot gotówki | Czy mogę zapłacić mniej',
  ],
  'zwrot na kartę': [
    'Chcę, żeby pieniądze wróciły na tę samą kartę, którą płaciłam. Proszę o ___.',
    'zwrot na kartę | wypłatę z kasy | wymianę towaru',
  ],
};

export const signs: Record<string, Sign> = {
  kasjer: 'storefront',
  skaner: 'barcode',
  banknot: 'cash-outline',
  reklamówka: 'bag-outline',
  anulować: 'close-circle-outline',
};
