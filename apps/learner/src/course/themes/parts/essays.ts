import type { Gap, Word } from '../../vocabulary.ts';
import { verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  other(
    'moim zdaniem',
    'по-моему, на мой взгляд',
    'in my opinion',
    '*Moim zdaniem* to komedia. Zdaniem reżysera film jest bardzo smutny.',
    {
      also: ['według mnie', 'w mojej opinii'],
      like: [
        'z mojego punktu widzenia',
        'o ile wiem',
        'według',
        'uważać',
        'sądzić',
        'opinia',
        'chyba',
      ],
    }
  ),
  other(
    'z jednej strony',
    'с одной стороны',
    'on the one hand',
    '*Z jednej strony* kocham góry, z drugiej najładniej wyglądają z leżaka.',
    { like: ['po pierwsze', 'co prawda'] }
  ),
  other(
    'po pierwsze',
    'во-первых',
    'first of all, firstly',
    '*Po pierwsze*, nie krzyczę. Po drugie, mam po prostu taki głos.',
    { like: ['z jednej strony', 'przede wszystkim', 'najpierw'] }
  ),
  other(
    'po drugie',
    'во-вторых',
    'secondly, second of all',
    'Po pierwsze, nie jadłem twojej czekolady. *Po drugie*, była za słodka.',
    { like: ['poza tym', 'z drugiej strony', 'ponadto', 'dodatkowo', 'co więcej'] }
  ),
  other(
    'na przykład',
    'например',
    'for example',
    'Mam swoje zasady. *Na przykład* nie prasuję w niedzielę. W inne dni też nie.',
    { also: ['przykładowo', 'np.'], like: ['przykład', 'między innymi', 'choćby'] }
  ),
  other(
    'w związku z tym',
    'в связи с этим',
    'in view of this, consequently',
    'Winda nie działa. *W związku z tym* trening mamy dziś za darmo.',
    {
      also: ['wobec tego'],
      like: ['dlatego', 'więc', 'zatem', 'w rezultacie', 'dzięki temu', 'z powodu'],
    }
  ),
  other(
    'w przeciwieństwie do',
    'в отличие от',
    'unlike, in contrast to',
    '*W przeciwieństwie do* brata umiem gotować. On za to umie wprosić się na obiad.',
    {
      also: ['w odróżnieniu od'],
      like: ['w porównaniu z', 'natomiast', 'wbrew', 'wręcz przeciwnie'],
    }
  ),
  other(
    'w porównaniu z',
    'по сравнению с',
    'compared with',
    '*W porównaniu z* naszą łazienką szafa jest całkiem przestronna.',
    {
      also: ['w porównaniu do', 'w zestawieniu z'],
      like: ['w przeciwieństwie do', 'porównać', 'pod względem'],
    }
  ),
  other(
    'w zależności od',
    'в зависимости от',
    'depending on',
    'Droga do pracy trwa kwadrans albo godzinę, *w zależności od* humoru tramwaju.',
    { also: ['zależnie od'], like: ['zależeć', 'według', 'pod względem'] }
  ),
  other(
    'mimo że',
    'несмотря на то, что',
    'even though, despite the fact that',
    '*Mimo że* budzik dzwonił trzy razy, wygrało łóżko.',
    {
      also: ['pomimo że', 'mimo iż', 'chociaż', 'choć'],
      like: ['chociaż', 'choć', 'mimo', 'pomimo', 'mimo to', 'co prawda', 'choćby'],
    }
  ),
  other(
    'wręcz przeciwnie',
    'как раз наоборот',
    'quite the opposite',
    'Nie jestem zły, *wręcz przeciwnie*. Drzwi trzasnęły z radości.',
    {
      also: ['wprost przeciwnie', 'przeciwnie', 'wręcz odwrotnie'],
      like: ['przeciwnie', 'wręcz', 'w przeciwieństwie do', 'inaczej', 'natomiast'],
    }
  ),
  other(
    'co więcej',
    'более того, мало того',
    'what’s more',
    'Listonosz naprawdę zapukał do drzwi. *Co więcej*, miał paczkę, a nie awizo.',
    {
      also: ['mało tego', 'na dodatek', 'w dodatku', 'ponadto'],
      like: [
        'ponadto',
        'poza tym',
        'dodatkowo',
        'tym bardziej, że',
        'po drugie',
        'również',
        'warto zauważyć, że',
      ],
    }
  ),
  other(
    'w rezultacie',
    'в итоге, в результате',
    'as a result',
    'Każdy myślał, że bilety kupi ktoś inny. *W rezultacie* mamy tylko popcorn.',
    {
      also: ['w efekcie', 'w konsekwencji', 'w wyniku tego'],
      like: [
        'rezultat',
        'wynik',
        'skutek',
        'w końcu',
        'ostatecznie',
        'w związku z tym',
        'dlatego',
        'dzięki temu',
      ],
    }
  ),
  other(
    'dzięki temu',
    'благодаря этому',
    'thanks to this, that way',
    'Zostawiłem telefon w domu i *dzięki temu* wiem, jak wygląda moja ulica.',
    {
      also: ['w ten sposób'],
      like: ['dzięki', 'w rezultacie', 'w związku z tym', 'dlatego', 'przez'],
    }
  ),
  other(
    'pod względem',
    'в плане, по (цене, качеству)',
    'in terms of, as regards',
    '*Pod względem* liczby schodów to mieszkanie jest lepsze niż siłownia.',
    {
      also: ['jeśli chodzi o', 'w kwestii'],
      like: ['jeśli chodzi o', 'odnośnie', 'w porównaniu z', 'z mojego punktu widzenia', 'kwestia'],
    }
  ),
  other(
    'podsumowując',
    'подводя итог',
    'to sum up',
    '*Podsumowując*: plan był świetny, tylko nikt go nie przeczytał.',
    {
      also: ['reasumując', 'w podsumowaniu'],
      like: ['krótko mówiąc', 'na zakończenie', 'zatem', 'czyli', 'ogólnie', 'ostatecznie'],
    }
  ),
  other(
    'tym bardziej, że',
    'тем более что',
    'all the more so since',
    'Wracajmy pieszo, *tym bardziej, że* ostatni autobus właśnie nam pomachał.',
    {
      also: ['tym bardziej że', 'zwłaszcza że', 'szczególnie że'],
      like: ['zwłaszcza', 'szczególnie', 'ponieważ', 'skoro', 'co więcej'],
    }
  ),
  other(
    'nie da się ukryć, że',
    'нельзя не признать, что',
    'there’s no denying that',
    '*Nie da się ukryć, że* sufit malowałem sam. Podłogę przy okazji też.',
    {
      also: ['nie da się ukryć', 'trzeba przyznać, że', 'trudno ukryć, że'],
      like: [
        'nie ulega wątpliwości, że',
        'warto zauważyć, że',
        'jak wiadomo',
        'oczywiście',
        'niestety',
      ],
    }
  ),
  other(
    'warto zauważyć, że',
    'стоит отметить, что',
    'it’s worth noting that',
    '*Warto zauważyć, że* w tym barze świeża jest na pewno farba na ścianach.',
    {
      also: ['warto zaznaczyć, że', 'warto podkreślić, że', 'należy zauważyć, że'],
      like: ['warto', 'zauważyć', 'podkreślić', 'nie da się ukryć, że', 'co więcej'],
    }
  ),
  other(
    'nie ulega wątpliwości, że',
    'нет сомнений, что',
    'there is no doubt that',
    '*Nie ulega wątpliwości, że* ktoś jadł tu chipsy. Dowody leżą na całej kanapie.',
    {
      also: ['nie ulega wątpliwości', 'nie ma wątpliwości, że', 'bez wątpienia', 'niewątpliwie'],
      like: ['wątpliwość', 'nie da się ukryć, że', 'na pewno', 'oczywiście', 'jak wiadomo'],
    }
  ),
  other(
    'jak wiadomo',
    'как известно',
    'as everyone knows',
    '*Jak wiadomo*, najlepszą drogę zawsze zna pasażer.',
    {
      also: ['jak wszyscy wiedzą', 'jak wiemy'],
      like: [
        'wiadomo',
        'oczywiście',
        'nie ulega wątpliwości, że',
        'nie da się ukryć, że',
        'o ile wiem',
        'podobno',
      ],
    }
  ),
  other(
    'z mojego punktu widzenia',
    'с моей точки зрения',
    'from my point of view',
    '*Z mojego punktu widzenia* koncert był o plecach wysokiego pana przede mną.',
    { also: ['z mojej perspektywy'], like: ['moim zdaniem', 'według', 'pod względem', 'punkt'] }
  ),
  other(
    'jeśli chodzi o',
    'что касается',
    'as for, when it comes to',
    '*Jeśli chodzi o* sport, jestem w świetnej formie. Kibicuję codziennie.',
    {
      also: ['jeżeli chodzi o', 'jeśli idzie o', 'co do'],
      like: ['pod względem', 'odnośnie', 'chodzi mi o', 'dotyczyć'],
    }
  ),
  other(
    'na dłuższą metę',
    'в долгосрочной перспективе',
    'in the long run',
    'Mieszkanie u teściów jest tanie, ale *na dłuższą metę* taniej wychodzi hotel.',
    {
      also: ['w dłuższej perspektywie', 'w dłuższym okresie'],
      like: ['długo', 'w końcu', 'ostatecznie'],
    }
  ),
  other(
    'w gruncie rzeczy',
    'по сути, в сущности',
    'basically, at heart',
    'Narzekam na tę pracę, ale *w gruncie rzeczy* ją lubię. Zwłaszcza w piątki.',
    {
      also: ['w zasadzie', 'w istocie', 'tak naprawdę', 'w sumie'],
      like: ['właściwie', 'naprawdę', 'ogólnie', 'faktycznie', 'w ogóle', 'krótko mówiąc'],
    }
  ),
  other(
    'co prawda',
    'хоть и, правда (дальше «но»)',
    'admittedly, it’s true that',
    '*Co prawda* nie umiem tańczyć, ale nikt tego wesela nie zapomni.',
    {
      also: ['wprawdzie', 'to prawda, że'],
      like: ['chociaż', 'choć', 'mimo że', 'z jednej strony', 'owszem', 'prawda', 'serio'],
    }
  ),
  other(
    'bez względu na',
    'независимо от, невзирая на',
    'regardless of',
    'Autobus odjeżdża punktualnie *bez względu na* to, kto za nim biegnie.',
    { also: ['niezależnie od'], like: ['niezależnie', 'mimo', 'pomimo', 'wbrew'] }
  ),
  other(
    'na podstawie',
    'на основании, на основе',
    'on the basis of, based on',
    'Film *na podstawie* tej książki jest piękny. Szkoda, że o czymś innym.',
    { also: ['w oparciu o'], like: ['według', 'zgodnie z', 'dzięki'] }
  ),
  other(
    'krótko mówiąc',
    'короче говоря',
    'in short, in a nutshell',
    'Śnieg, korek i dziura w rękawiczce. *Krótko mówiąc*, poniedziałek.',
    {
      also: ['w skrócie', 'jednym słowem'],
      like: ['krótko', 'podsumowując', 'czyli', 'ogólnie', 'w gruncie rzeczy'],
    }
  ),
  other(
    'na zakończenie',
    'в заключение, под конец',
    'in conclusion, to finish',
    '*Na zakończenie* zebrania szef zapytał, czy są pytania. Nikt nawet nie mrugnął.',
    {
      also: ['na koniec', 'kończąc'],
      like: ['zakończenie', 'podsumowując', 'w końcu', 'wreszcie', 'ostatecznie', 'skończyć'],
    }
  ),
  other(
    'o ile wiem',
    'насколько я знаю',
    'as far as I know',
    '*O ile wiem*, klucze masz ty. A skoro pytasz mnie, to chyba jednak ja.',
    {
      also: ['z tego, co wiem', 'o ile mi wiadomo', 'o ile się nie mylę'],
      like: ['podobno', 'chyba', 'prawdopodobnie', 'jak wiadomo', 'moim zdaniem', 'raczej'],
    }
  ),
  other(
    'ewentualnie',
    'или же, как вариант',
    'possibly, or alternatively',
    'Mogę w środę, *ewentualnie* w czwartek. W piątek umówiłam się z wanną.',
    {
      also: ['względnie', 'w ostateczności', 'albo', 'lub'],
      like: ['albo', 'lub', 'bądź', 'może', 'w razie potrzeby', 'ostatecznie', 'prawdopodobnie'],
    }
  ),
  other(
    'w odpowiedzi na',
    'в ответ на',
    'in reply to, in response to',
    '*W odpowiedzi na* pytanie „kto pozmywa?” zapadła piękna cisza.',
    { also: ['odpowiadając na'], like: ['odpowiedź', 'odnośnie', 'w związku z tym'] }
  ),
  other(
    'z poważaniem',
    'с уважением (в конце письма)',
    'yours faithfully, yours sincerely',
    'Skarga była bardzo ostra, ale i tak kończyła się słowami „*Z poważaniem*”.',
    {
      also: ['z wyrazami szacunku', 'z szacunkiem', 'łączę wyrazy szacunku'],
      like: ['szacunek', 'pozdrawiać'],
    }
  ),
  verb(
    'zwracać się z prośbą o',
    'обращаться с просьбой о',
    'to request (formally)',
    '„*Zwracam się z prośbą o* ciszę” – napisał pan Rudek. Drukował to pół nocy.',
    { also: ['zwrócić się z prośbą o', 'uprzejmie prosić o'], like: ['prosić', 'prośba'] }
  ),
  other(
    'z góry dziękuję',
    'заранее спасибо',
    'thank you in advance',
    '*Z góry dziękuję* za pomoc przy przeprowadzce. Mieszkam na piątym piętrze.',
    {
      also: ['dziękuję z góry', 'z góry dzięki'],
      like: ['z góry', 'dziękować', 'dzięki', 'dzięki, że'],
    }
  ),
  other(
    'uprzejmie informuję, że',
    'довожу до вашего сведения, что',
    'I would like to inform you that',
    '*Uprzejmie informuję, że* na schodach nie wolno grać w kręgle. Nawet w niedzielę.',
    {
      also: [
        'uprzejmie informuję',
        'informuję, że',
        'uprzejmie informujemy, że',
        'pragnę poinformować, że',
      ],
      like: ['poinformować', 'zgłosić', 'informacja'],
    }
  ),
  other(
    'w załączniku',
    'во вложении, в приложении',
    'attached, in the attachment',
    '*W załączniku* miało być CV, a było zdjęcie rosołu. Oddzwonili po pięciu minutach.',
    { also: ['w załączeniu'], like: ['załącznik'] }
  ),
  other(
    'w razie potrzeby',
    'при необходимости, если понадобится',
    'if necessary, if need be',
    'Idę na drzemkę. *W razie potrzeby* proszę obudzić kogoś innego.',
    {
      also: ['jeśli będzie trzeba', 'w razie konieczności', 'gdyby było trzeba'],
      like: ['potrzeba', 'ewentualnie', 'na wszelki wypadek'],
    }
  ),
  other(
    'zgodnie z',
    'в соответствии с, согласно',
    'in accordance with, according to',
    '*Zgodnie z* instrukcją szafę składa się w godzinę. Składamy ją od soboty.',
    {
      also: ['w zgodzie z', 'stosownie do', 'według'],
      like: ['zgodnie', 'według', 'na podstawie', 'w związku z tym'],
    }
  ),
];

export const gaps: Record<string, Gap> = {
  'moim zdaniem': [
    'Może się mylę, ale moim ___ ta kanapa nie zmieści się w windzie.',
    'zdaniem | pytaniem | słowem',
  ],
  'z jednej strony': [
    'Z jednej ___ marzę o psie, z drugiej ktoś będzie musiał z nim wstawać o szóstej.',
    'strony | ręki | drogi',
  ],
  'po pierwsze': [
    'Nie kupimy tej łódki. ___, mieszkamy w górach, a po drugie, nikt z nas nie umie pływać.',
    'Po pierwsze | Na przykład | Mimo to',
  ],
  'po drugie': [
    'Po pierwsze, jutro pracuję, po ___, nie mam garnituru, a po trzecie, nikt mnie nie zaprosił.',
    'drugie | czwarte | siódme',
  ],
  'na przykład': [
    'Niektóre zwierzęta przesypiają całą zimę, ___ jeż albo świstak. Co rano im zazdroszczę.',
    'na przykład | na odwrót | na pamięć',
  ],
  'w związku z tym': [
    'Pana umowa kończy się 31 maja. W ___ z tym prosimy o zwrot kluczy do tego dnia.',
    'związku | porównaniu | konflikcie',
  ],
  'w przeciwieństwie do': [
    '___ taty mama nigdy się nie gubi, bo po prostu pyta ludzi o drogę.',
    'W przeciwieństwie do | W zależności od | W imieniu',
  ],
  'w porównaniu z': [
    'W ___ z zeszłym rokiem rachunki za gaz wzrosły o dziesięć procent.',
    'porównaniu | rozmowie | zgodzie',
  ],
  'w zależności od': [
    'Bilet do teatru kosztuje od trzydziestu do stu złotych, w ___ od rzędu.',
    'zależności | odległości | odróżnieniu',
  ],
  'mimo że': [
    'Telefon nadal ma pięć procent baterii, ___ ładuje się od godziny. Kabel leży obok.',
    'mimo że | dlatego że | zwłaszcza że',
  ],
  'wręcz przeciwnie': [
    'Wcale nie jestem zmęczona, ___: mogłabym teraz tańczyć do rana.',
    'wręcz przeciwnie | na wszelki wypadek | między innymi',
  ],
  'co więcej': [
    'Ktoś znalazł mój portfel i go oddał. ___, w środku były wszystkie pieniądze.',
    'Co więcej | Co gorsza | Co do mnie',
  ],
  'w rezultacie': [
    'Zostawiliśmy na noc otwarte okno. ___ rano na dywanie leżał śnieg.',
    'W rezultacie | Na wszelki wypadek | Wręcz przeciwnie',
  ],
  'dzięki temu': [
    'Kupiliśmy bilety miesiąc wcześniej i ___ temu zapłaciliśmy połowę ceny.',
    'dzięki | wbrew | przeciwko',
  ],
  'pod względem': [
    'Oba telefony są podobne ___ ceny, ale ten robi lepsze zdjęcia.',
    'pod względem | pod wpływem | pod adresem',
  ],
  podsumowując: [
    'Na koniec wracam do pytania z pierwszego akapitu. ___, obie strony mają trochę racji.',
    'Podsumowując | Zaczynając | Przerywając',
  ],
  'tym bardziej, że': [
    'Nie zamawiaj mi drugiego deseru, ___ nie skończyłam jeszcze pierwszego.',
    'tym bardziej, że | mimo że | chyba że',
  ],
  'nie da się ukryć, że': [
    'Nie da się ___, że pies był w kuchni. Po kurczaku został tylko talerz.',
    'ukryć | schować | zamknąć',
  ],
  'warto zauważyć, że': [
    'Miasto chwali się nowym parkiem. ___ zauważyć, że nie ma w nim ani jednej ławki.',
    'Warto | Szkoda | Strach',
  ],
  'nie ulega wątpliwości, że': [
    'Nie ulega ___, że sport pomaga na stres. Potwierdza to wiele badań.',
    'wątpliwości | panice | awarii',
  ],
  'jak wiadomo': [
    'Jak ___, stolicą Polski jest Warszawa, choć w Krakowie niechętnie się o tym mówi.',
    'wiadomo | trzeba | można',
  ],
  'z mojego punktu widzenia': [
    'Z mojego punktu ___ trening o siódmej rano to zły pomysł, bo zasypiam o drugiej.',
    'widzenia | słuchania | myślenia',
  ],
  'jeśli chodzi o': [
    'Jeśli ___ o pieniądze, wszystko ustalmy jeszcze przed wyjazdem.',
    'chodzi | mówi | myśli',
  ],
  'na dłuższą metę': [
    'Kawa zamiast snu pomaga jeden dzień, ale na dłuższą ___ to się nie sprawdza.',
    'metę | ławkę | piłkę',
  ],
  'w gruncie rzeczy': [
    'On tylko tak głośno krzyczy, a ___ ma dobre serce.',
    'w gruncie rzeczy | w ostatniej chwili | w najbliższej okolicy',
  ],
  'co prawda': [
    '___ nie urodziłem się w Polsce, ale mieszkam tu już osiem lat.',
    'Co prawda | Co najmniej | Co chwila',
  ],
  'bez względu na': [
    'Bilet kosztuje tyle samo bez ___ na wiek pasażera.',
    'względu | wpływu | zgody',
  ],
  'na podstawie': [
    'Pieniądze zwracamy tylko na ___ paragonu. Zdjęcie zakupów nie wystarczy.',
    'podstawie | wystawie | dostawie',
  ],
  'krótko mówiąc': [
    'Rower ma przebitą oponę, auto stoi w warsztacie. ___, idziemy pieszo.',
    'Krótko mówiąc | Wręcz przeciwnie | Między innymi',
  ],
  'na zakończenie': [
    'To już ostatni slajd. ___ dziękuję państwu za uwagę i zapraszam na kawę.',
    'Na zakończenie | Na pamięć | Na odwrót',
  ],
  'o ile wiem': [
    'O ile ___, lekarz przyjmuje we wtorki, ale dla pewności zadzwoń do rejestracji.',
    'wiem | umiem | mogę',
  ],
  ewentualnie: [
    'Na deser poproszę sernik, ___ makowiec, jeśli sernika już nie ma.',
    'ewentualnie | codziennie | jednocześnie',
  ],
  'w odpowiedzi na': [
    'W ___ na Państwa wiadomość z 5 maja przesyłamy nasz cennik.',
    'odpowiedzi | prośbie | umowie',
  ],
  'z poważaniem': [
    'Oficjalny mail do urzędu kończymy zwykle słowami „Z ___” i podpisem.',
    'poważaniem | przerażeniem | opóźnieniem',
  ],
  'zwracać się z prośbą o': [
    'Szanowni Państwo, zwracam się z ___ o przesunięcie terminu płatności o dwa tygodnie.',
    'prośbą | groźbą | obietnicą',
  ],
  'z góry dziękuję': [
    'Proszę o przesłanie kopii umowy. ___ za pomoc.',
    'Z góry dziękuję | Bardzo przepraszam | Serdecznie zapraszam',
  ],
  'uprzejmie informuję, że': [
    'Uprzejmie ___, że w poniedziałek sekretariat będzie nieczynny.',
    'informuję | proszę | pytam',
  ],
  'w załączniku': [
    'W ___ do tego maila przesyłam skan podpisanej umowy.',
    'załączniku | słowniku | podręczniku',
  ],
  'w razie potrzeby': [
    'Ten syrop bierzemy tylko ___, kiedy kaszel nie daje spać.',
    'w razie potrzeby | w wolnej chwili | w ramach rozrywki',
  ],
  'zgodnie z': [
    '___ umową czynsz płacimy do dziesiątego dnia miesiąca.',
    'Zgodnie z | W rozmowie z | W porównaniu z',
  ],
};

export const signs: Record<string, Sign> = {};
