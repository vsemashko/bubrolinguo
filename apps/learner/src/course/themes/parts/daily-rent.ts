import type { Gap, Word } from '../../vocabulary.ts';
import { noun, other, verb } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  other(
    'czy ogłoszenie jest aktualne',
    'объявление ещё актуально?',
    'is the listing still active?',
    'Dzień dobry, dzwonię w sprawie kawalerki. *Czy ogłoszenie jest aktualne*?',
    {
      also: [
        'czy ogłoszenie jest jeszcze aktualne',
        'czy ogłoszenie jest nadal aktualne',
        'czy to ogłoszenie jest aktualne',
        'czy to ogłoszenie jest jeszcze aktualne',
        'czy oferta jest aktualna',
        'czy oferta jest jeszcze aktualna',
        'czy oferta jest nadal aktualna',
      ],
      like: ['wolne od zaraz'],
    }
  ),
  noun(
    'wynajem',
    'аренда, сдача внаём',
    'rental, renting or letting',
    'Znalazłam mieszkanie na *wynajem* w Poznaniu, dwa kroki od pracy i trzy od piekarni.',
    { also: ['najem'], like: ['wynajmować', 'umowa najmu', 'czynsz'] }
  ),
  other(
    'kiedy można obejrzeć mieszkanie',
    'когда можно посмотреть квартиру?',
    'when can I view the flat?',
    'Zdjęcia są ładne, ale na żadnym nie widać łazienki. *Kiedy można obejrzeć mieszkanie*?',
    {
      also: [
        'kiedy mogę obejrzeć mieszkanie',
        'kiedy możemy obejrzeć mieszkanie',
        'kiedy mógłbym obejrzeć mieszkanie',
        'kiedy mogłabym obejrzeć mieszkanie',
        'kiedy moglibyśmy obejrzeć mieszkanie',
        'kiedy można zobaczyć mieszkanie',
        'kiedy mogę zobaczyć mieszkanie',
      ],
    }
  ),
  noun(
    'metraż',
    'площадь в квадратных метрах',
    'floor area in square metres',
    '*Metraż* kawalerki od razu mi się spodobał. Właściciel doliczył jednak balkon i piwnicę.',
    { also: ['powierzchnia'], like: ['powierzchnia', 'wymiar'] }
  ),
  other(
    'bez pośredników',
    'без посредников',
    'without agents',
    'W ogłoszeniu było „*bez pośredników*”. Na spotkanie i tak przyszła mama właściciela.',
    { also: ['bez pośrednika', 'bez udziału pośredników'], like: ['pośrednik'] }
  ),
  other(
    'wolne od zaraz',
    'свободно, можно заселиться сразу',
    'available to move into immediately',
    'Mieszkanie jest *wolne od zaraz*, a mój jedyny kolega z autem dopiero od piątku.',
    { also: ['dostępne od zaraz', 'wolne od razu', 'dostępne od razu'] }
  ),
  other(
    'ile wynosi kaucja',
    'какую сумму нужно оставить в залог?',
    'how much is the deposit?',
    'Czynsz znam, ale *ile wynosi kaucja*? Chcę policzyć, ile potrzebuję na początek.',
    {
      also: [
        'ile dokładnie wynosi kaucja',
        'jaka jest kaucja',
        'jak wysoka jest kaucja',
        'ile trzeba wpłacić kaucji',
      ],
      like: ['kaucja', 'zwrot kaucji'],
    }
  ),
  noun(
    'umowa najmu',
    'договор аренды',
    'a tenancy agreement',
    'W *umowie najmu* jest miejsce na dwa podpisy. Kot już zostawił trzeci.',
    { also: ['umowa wynajmu'], like: ['umowa', 'wynajem', 'zawrzeć umowę'] }
  ),
  other(
    'co jest wliczone w cenę',
    'что входит в стоимость?',
    'what is included in the price?',
    '– *Co jest wliczone w cenę*? – Internet i miejsce w garażu. Rower musi spać na balkonie.',
    {
      also: [
        'co dokładnie jest wliczone w cenę',
        'co jest w cenie',
        'co obejmuje cena',
        'co wchodzi w cenę',
        'co wliczono w cenę',
      ],
    }
  ),
  noun(
    'czynsz administracyjny',
    'плата за содержание дома',
    'building service charges',
    'Po remoncie windy wzrósł *czynsz administracyjny*. Mieszkam na parterze.',
    {
      also: ['opłata administracyjna', 'opłaty administracyjne'],
      like: ['czynsz', 'opłaty za media'],
    }
  ),
  other(
    'opłaty za media',
    'плата за коммунальные услуги',
    'utility charges',
    'Cena w ogłoszeniu wyglądała świetnie. Na dole drobnym drukiem było „plus *opłaty za media*”.',
    {
      also: ['rachunki za media', 'koszty mediów'],
      like: ['media', 'czynsz administracyjny', 'czynsz'],
    }
  ),
  noun(
    'zaliczka',
    'аванс, предоплата',
    'an advance payment',
    'Stolarz wziął *zaliczkę* na drewno. Na razie mam tylko zdjęcie deski.',
    { also: ['przedpłata'], like: ['kaucja', 'opłata'] }
  ),
  noun(
    'wodomierz',
    'счётчик воды',
    'a water meter',
    'Właściciel pyta o *wodomierz*. Chyba właśnie na nim stoi mój szampon.',
    { also: ['licznik wody'], like: ['licznik'] }
  ),
  verb(
    'spisać stan licznika',
    'записать показания счётчика',
    'to note down a meter reading',
    'Proszę *spisać stan licznika* prądu. Tylko tym razem bez numeru seryjnego.',
    {
      pair: 'spisywać stan licznika',
      also: ['zapisać stan licznika', 'spisać licznik', 'odczytać i zapisać stan licznika'],
      like: ['licznik', 'wodomierz'],
    }
  ),
  verb(
    'zgłosić usterkę',
    'сообщить о неисправности',
    'to report a fault',
    'Chcę *zgłosić usterkę* domofonu. Naciskam szóstkę, a odzywa się cały blok.',
    {
      pair: 'zgłaszać usterkę',
      also: ['zgłosić awarię', 'poinformować o usterce', 'zgłosić uszkodzenie'],
      like: ['zgłosić', 'usterka', 'awaria'],
    }
  ),
  noun(
    'wyciek',
    'протечка, утечка',
    'a leak',
    'Pod pralką jest kałuża. Oby to był mały *wyciek*, a nie początek remontu.',
    { also: ['przeciek'], like: ['przeciekać', 'cieknie kran'] }
  ),
  other(
    'cieknie kran',
    'кран течёт',
    'the tap is leaking',
    'W kuchni *cieknie kran*. Wczoraj kapał co minutę, dziś już znam jego rytm na pamięć.',
    { also: ['kran cieknie', 'kapie z kranu', 'z kranu kapie'], like: ['kran', 'ciec', 'wyciek'] }
  ),
  other(
    'nie ma ciepłej wody',
    'нет горячей воды',
    'there’s no hot water',
    'Od rana *nie ma ciepłej wody*. Pierwszy raz w życiu cieszę się, że dziś idę na basen.',
    { also: ['brak ciepłej wody', 'nie leci ciepła woda', 'nie ma gorącej wody'] }
  ),
  verb(
    'przedłużyć umowę',
    'продлить договор',
    'to extend a contract',
    'Chcemy *przedłużyć umowę* o rok. W końcu nauczyliśmy się kodu do bramy.',
    {
      pair: 'przedłużać umowę',
      also: ['przedłużyć umowę najmu', 'odnowić umowę'],
      like: ['umowa najmu', 'zawrzeć umowę', 'umowa'],
    }
  ),
  noun(
    'zwrot kaucji',
    'возврат залога',
    'a deposit refund',
    'Kiedy mogę liczyć na *zwrot kaucji*? Właściciel nowego mieszkania też prosi o kaucję.',
    { also: ['oddanie kaucji'], like: ['kaucja', 'ile wynosi kaucja'] }
  ),
];

export const gaps: Record<string, Gap> = {
  'czy ogłoszenie jest aktualne': [
    'Dzwonię w sprawie oferty sprzed miesiąca. Czy ogłoszenie jest jeszcze ___, czy ktoś już wynajął ten pokój?',
    'aktualne | wygodne | przestronne',
  ],
  wynajem: [
    'Nie chcę kupować mieszkania na własność. Interesuje mnie tylko ___ na pół roku.',
    'wynajem | zakup | odbiór',
  ],
  'kiedy można obejrzeć mieszkanie': [
    'Na zdjęciach nie widać kuchni, a chcę ją zobaczyć na żywo. Kiedy można ___ mieszkanie?',
    'obejrzeć | odmalować | opróżnić',
  ],
  metraż: [
    'Jedno mieszkanie ma czterdzieści metrów kwadratowych, drugie też. Oba mają ten sam ___.',
    'metraż | adres | kolor',
  ],
  'bez pośredników': [
    'Nie korzystam z usług żadnej agencji. Wynajmuję mieszkanie ___, prosto od właściciela.',
    'bez pośredników | bez okien | bez ogrzewania',
  ],
  'wolne od zaraz': [
    'Można się wprowadzić choćby dziś, mieszkanie jest ___.',
    'wolne od zaraz | zajęte do końca roku | dostępne dopiero za miesiąc',
  ],
  'ile wynosi kaucja': [
    '– ___? – Dwa tysiące złotych. Jeśli po wyprowadzce wszystko będzie w porządku, oddam całą kwotę.',
    'Ile wynosi kaucja | Ile wynosi czynsz | Ile wynosi prowizja',
  ],
  'umowa najmu': [
    'Nie kupujemy tego mieszkania, płacimy za korzystanie z niego przez rok. To umowa ___.',
    'najmu | sprzedaży | darowizny',
  ],
  'co jest wliczone w cenę': [
    '– ___? – Woda i ogrzewanie. Za prąd zapłacą państwo osobno.',
    'Co jest wliczone w cenę | Co jest za oknem | Co jest w piwnicy',
  ],
  'czynsz administracyjny': [
    'Oprócz pieniędzy dla właściciela płacimy spółdzielni ___ za utrzymanie budynku.',
    'czynsz administracyjny | podatek dochodowy | zadatek na zakup',
  ],
  'opłaty za media': [
    'Prąd, gaz i woda kosztują nas w sumie czterysta złotych miesięcznie. To nasze ___.',
    'opłaty za media | opłaty za parking | opłaty za sprzątanie',
  ],
  zaliczka: [
    'Przed rozpoczęciem pracy malarz dostał część pieniędzy. Tę ___ odliczy od końcowej kwoty.',
    'zaliczkę | podwyżkę | nagrodę',
  ],
  wodomierz: [
    'Zakręciliśmy wszystkie krany, a ___ wciąż się kręci. Gdzieś ucieka woda.',
    'wodomierz | gazomierz | wentylator',
  ],
  'spisać stan licznika': [
    'Mam już odczyt z zeszłego miesiąca. Teraz muszę ___, żeby obliczyć, ile prądu zużyliśmy.',
    'spisać stan licznika | zmierzyć szerokość okna | policzyć krzesła',
  ],
  'zgłosić usterkę': [
    'Drzwi windy nie chcą się zamknąć. Zadzwonię do administracji, żeby ___.',
    'zgłosić usterkę | wynająć garaż | odebrać klucze',
  ],
  wyciek: [
    'Woda ucieka przez pęknięcie w rurze. Hydraulik ma usunąć ___.',
    'wyciek | kamień | osad',
  ],
  'cieknie kran': [
    '– Co tak kapie w kuchni? – Znowu ___. Dokręcam go, ale woda dalej leci.',
    'cieknie kran | skrzypi stół | szumi piekarnik',
  ],
  'nie ma ciepłej wody': [
    'Z obu kranów leci tylko zimna woda. W całym bloku ___.',
    'nie ma ciepłej wody | nie ma zimnej wody | nie ma żadnej wody',
  ],
  'przedłużyć umowę': [
    'Umowa kończy się za tydzień, a obie strony chcą, żebyśmy zostali na kolejny rok. Postanowiliśmy ___.',
    'przedłużyć umowę | skrócić umowę | rozwiązać umowę',
  ],
  'zwrot kaucji': [
    'Przed wprowadzeniem się dałam właścicielowi tysiąc złotych na wypadek szkód. Teraz oddał mi te pieniądze. To ___.',
    'zwrot kaucji | zwrot podatku | zwrot kosztów podróży',
  ],
};

export const signs: Record<string, Sign> = {
  wynajem: 'home-outline',
  metraż: 'resize-outline',
  wodomierz: 'speedometer-outline',
  zaliczka: 'wallet-outline',
  wyciek: 'water-outline',
};
