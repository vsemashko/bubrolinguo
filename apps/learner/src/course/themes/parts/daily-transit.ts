import type { Gap, Word } from '../../vocabulary.ts';
import { noun, other, verb } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'bilet miesięczny',
    'проездной на месяц',
    'a monthly pass',
    'Mam już *bilet miesięczny*, ale wciąż szukam drobnych przy każdym wejściu do autobusu.',
    { also: ['bilet na miesiąc', 'miesięczny'], like: ['bilet', 'abonament'] }
  ),
  noun(
    'bilet jednorazowy',
    'билет на одну поездку',
    'a single-ride ticket',
    'Kupiłem w biletomacie *bilet jednorazowy*. Teraz szukam okularów, żeby go przeczytać.',
    { also: ['bilet na jeden przejazd'], like: ['bilet'] }
  ),
  noun(
    'tramwaj',
    'трамвай',
    'a tram',
    'Pod oknem dzwoni *tramwaj*. Mój budzik może już iść na emeryturę.'
  ),
  noun(
    'przystanek na żądanie',
    'остановка по требованию',
    'a request stop',
    'Babcia pyta, czy na *przystanku na żądanie* można też zażądać ławki.',
    { like: ['przystanek'] }
  ),
  other(
    'czy ten autobus jedzie do centrum',
    'этот автобус идёт в центр?',
    'does this bus go to the city centre?',
    'Przepraszam, *czy ten autobus jedzie do centrum*? W drugą stronę już raz pojechałem.',
    {
      also: [
        'ten autobus jedzie do centrum',
        'czy ten autobus jedzie do centrum miasta',
        'czy tym autobusem dojadę do centrum',
        'czy dojadę tym autobusem do centrum',
      ],
    }
  ),
  other(
    'gdzie mam się przesiąść',
    'где мне сделать пересадку?',
    'where should I change?',
    'Wiem, że najpierw jadę metrem, a potem tramwajem. Tylko *gdzie mam się przesiąść*?',
    { also: ['gdzie się przesiąść', 'gdzie mam przesiąść się', 'gdzie muszę się przesiąść'] }
  ),
  verb(
    'jechać z przesiadką',
    'ехать с пересадкой',
    'to travel with a change',
    'Wolę *jechać z przesiadką* niż wstać o czwartej rano na jedyny bezpośredni pociąg.',
    {
      also: ['jechać z jedną przesiadką', 'podróżować z przesiadką'],
      like: ['przesiadka', 'przesiąść się'],
    }
  ),
  other(
    'wysiadam na następnym',
    'я выхожу на следующей остановке',
    'I’m getting off at the next stop',
    'Czy mogę przejść? *Wysiadam na następnym*, a mój plecak utknął między siedzeniami.',
    {
      also: [
        'wysiadam na następnym przystanku',
        'na następnym wysiadam',
        'wysiadam na kolejnym',
        'wysiadam na kolejnym przystanku',
      ],
      like: ['wysiąść'],
    }
  ),
  noun(
    'pętla',
    'разворотное кольцо, конечная',
    'a bus or tram turning loop',
    'Obudziłem się na *pętli*. W tramwaju zostałem tylko ja. I czyjaś rękawiczka.'
  ),
  noun(
    'komunikacja zastępcza',
    'временный транспорт на замену',
    'a replacement transport service',
    'Na czas remontu torów uruchomiono *komunikację zastępczą*. Teraz pod oknem mam autobus.',
    { also: ['transport zastępczy'], like: ['komunikacja', 'transport'] }
  ),
  other(
    'poproszę bilet w obie strony',
    'билет туда и обратно, пожалуйста',
    'a return ticket, please',
    '– *Poproszę bilet w obie strony*. – A dokąd? – Wiedziałam, że o czymś zapomniałam.',
    {
      also: [
        'poproszę o bilet w obie strony',
        'bilet w obie strony proszę',
        'poproszę bilet tam i z powrotem',
        'poproszę o bilet tam i z powrotem',
        'proszę bilet w obie strony',
      ],
    }
  ),
  noun(
    'pociąg bezpośredni',
    'прямой поезд, без пересадок',
    'a direct train',
    'Z trzema walizkami i kotem szukam tylko *pociągu bezpośredniego*.',
    { also: ['bezpośredni pociąg', 'pociąg bez przesiadek'], like: ['pociąg', 'bezpośredni'] }
  ),
  other(
    'z którego peronu odjeżdża pociąg',
    'с какой платформы отправляется поезд?',
    'which platform does the train leave from?',
    'Wie pani, *z którego peronu odjeżdża pociąg* do Gdyni? Tablica właśnie zgasła.',
    {
      also: [
        'z jakiego peronu odjeżdża pociąg',
        'z którego peronu odjeżdża ten pociąg',
        'z jakiego peronu odjedzie pociąg',
        'z którego peronu odjedzie pociąg',
      ],
    }
  ),
  noun(
    'wagon',
    'вагон',
    'a train carriage',
    'Mój *wagon* jest na samym końcu pociągu. Oczywiście stoję na drugim końcu peronu.'
  ),
  noun(
    'konduktor',
    'проводник в поезде',
    'a train conductor',
    '*Konduktor* sprawdził nasze bilety. Syn poprosił, żeby teraz sprawdził też bilet misia.'
  ),
  noun(
    'miejscówka',
    'бронь конкретного места в поезде',
    'a seat reservation on a train',
    'Mam *miejscówkę* przy oknie. Widok na morze zasłania mi tylko śpiący tata.',
    { also: ['rezerwacja miejsca'], like: ['miejsce', 'miejsce przy oknie'] }
  ),
  noun(
    'miejsce przy oknie',
    'место у окна',
    'a window seat',
    'Zawsze proszę o *miejsce przy oknie*, a potem całą drogę czytam książkę.',
    { also: ['miejsce koło okna'], like: ['miejsce', 'miejscówka'] }
  ),
  other(
    'czy to miejsce jest wolne',
    'это место свободно?',
    'is this seat free?',
    '– *Czy to miejsce jest wolne*? – Tak, mój plecak może usiąść u mnie na kolanach.',
    { also: ['czy tu jest wolne', 'czy tu wolne', 'to miejsce jest wolne', 'czy tu można usiąść'] }
  ),
  verb(
    'zdążyć na przesiadkę',
    'успеть на пересадку',
    'to make a connection',
    'Teodor *zdążył na przesiadkę*, ale jego plecak został w pierwszym pociągu.',
    { pair: 'zdążać na przesiadkę', like: ['zdążyć', 'przesiadka', 'przesiąść się'] }
  ),
  verb(
    'jechać na gapę',
    'ехать зайцем, без билета',
    'to ride without a ticket',
    'Tata kupił bilet nawet dla psa. Tylko pchła *jechała na gapę*.',
    { also: ['jeździć na gapę', 'jechać bez biletu'] }
  ),
];

export const gaps: Record<string, Gap> = {
  'bilet miesięczny': [
    'Codziennie dojeżdżam do pracy. Chcę jeden bilet na cały maj, więc kupuję bilet ___.',
    'miesięczny | jednorazowy | dobowy',
  ],
  'bilet jednorazowy': [
    'Potrzebuję biletu tylko na jeden przejazd. W biletomacie wybieram bilet ___.',
    'jednorazowy | miesięczny | tygodniowy',
  ],
  tramwaj: [
    'Po szynach na środku ulicy jedzie czerwony ___. Dzwoni, bo na torach stoi samochód.',
    'tramwaj | autobus | rower',
  ],
  'przystanek na żądanie': [
    'Tutaj autobus zatrzymuje się tylko wtedy, gdy pasażer da znak. To ___.',
    'przystanek na żądanie | przystanek początkowy | przystanek końcowy',
  ],
  'czy ten autobus jedzie do centrum': [
    'Chcę dojechać na rynek w samym sercu miasta. Pytam kierowcę: „Czy ten autobus jedzie do ___?”',
    'centrum | lasu | portu',
  ],
  'gdzie mam się przesiąść': [
    'Mam zmienić autobus na tramwaj, ale nie znam nazwy przystanku. Pytam: „Gdzie mam się ___?”',
    'przesiąść | zameldować | przebrać',
  ],
  'jechać z przesiadką': [
    'Najpierw jadę jednym autobusem, a potem drugim. To podróż ___.',
    'z przesiadką | bez przesiadek | bez przystanków',
  ],
  'wysiadam na następnym': [
    'Jesteśmy na pierwszym z dziesięciu przystanków. Mój jest drugi, więc wysiadam na ___.',
    'następnym | ostatnim | przedostatnim',
  ],
  pętla: [
    'Na końcu trasy tramwaj zawraca po torach w kształcie koła. To tramwajowa ___.',
    'pętla | kasa | zajezdnia',
  ],
  'komunikacja zastępcza': [
    'Przez remont zamiast pociągów kursują autobusy. Na każdym widzę napis „Komunikacja ___”.',
    'zastępcza | lotnicza | morska',
  ],
  'poproszę bilet w obie strony': [
    'Jadę dziś do Łodzi, a jutro wracam. Chcę zapłacić za oba przejazdy od razu. Poproszę bilet ___.',
    'w obie strony | w jedną stronę | tylko na dziś',
  ],
  'pociąg bezpośredni': [
    'Pociąg, którym dojadę do celu bez przesiadki, to pociąg ___.',
    'bezpośredni | zastępczy | towarowy',
  ],
  'z którego peronu odjeżdża pociąg': [
    'Na dworcu są trzy perony. Pytam w informacji: „Z którego ___ odjeżdża pociąg do Katowic?”',
    'peronu | wagonu | przedziału',
  ],
  wagon: [
    'Za lokomotywą jedzie tylko jeden ___, za to piętrowy i pełen ludzi.',
    'wagon | peron | tor',
  ],
  konduktor: [
    'Kto idzie przez pociąg w mundurze, sprawdza bilety i mówi, gdzie się przesiąść? To ___.',
    'konduktor | maszynista | motorniczy',
  ],
  miejscówka: [
    'Rezerwacja konkretnego miejsca w pociągu to inaczej ___.',
    'miejscówka | przesiadka | poczekalnia',
  ],
  'miejsce przy oknie': [
    'Chcę siedzieć tuż przy szybie i oglądać krajobraz. Proszę o miejsce przy ___.',
    'oknie | przejściu | wyjściu',
  ],
  'czy to miejsce jest wolne': [
    'Na siedzeniu leży torba. Chcę tam usiąść, więc pytam: „Czy to miejsce jest ___?”',
    'wolne | ulgowe | punktualne',
  ],
  'zdążyć na przesiadkę': [
    'Za dwie minuty rusza nasz drugi pociąg. Biegnijmy na sąsiedni peron, żeby zdążyć na ___!',
    'przesiadkę | odprawę | próbę',
  ],
  'jechać na gapę': [
    'Jechać tramwajem bez biletu to inaczej jechać ___.',
    'na gapę | na skróty | na zmianę',
  ],
};

export const signs: Record<string, Sign> = {
  tramwaj: 'subway',
  pętla: 'sync-circle',
  konduktor: 'person-circle',
  wagon: 'train-outline',
  miejscówka: 'ticket',
};
