import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'prawnik',
    'юрист, адвокат',
    'a lawyer',
    'Zanim podpiszesz tę umowę, pokaż ją *prawnikowi*.',
    { also: ['adwokat', 'radca prawny'], like: ['adwokat', 'obrońca'] }
  ),
  noun(
    'kamera',
    'камера (для съёмки)',
    'a camera (for video)',
    'Na spotkaniu online moja *kamera* pokazuje głównie sufit.',
    { like: ['cela'] }
  ),
  noun(
    'misja',
    'миссия, важное задание',
    'a mission',
    'Moja *misja* na dziś to kupić chleb i nie kupić nic więcej.',
    { also: ['zadanie'], like: ['zadanie'] }
  ),
  noun(
    'studia',
    'учёба в вузе',
    'university studies',
    'Na trzecim roku *studiów* nauczyłem się gotować makaron na pięć sposobów.',
    { like: ['uczelnia', 'uniwersytet', 'nauka'] }
  ),
  noun(
    'kot',
    'кот, кошка',
    'a cat',
    'Nasz *kot* uważa, że każde pudełko zamówiono właśnie dla niego.'
  ),
  noun(
    'policjant',
    'полицейский',
    'a police officer',
    '*Policjant* wytłumaczył nam spokojnie, jak dojść na dworzec.',
    { like: ['policyjny'] }
  ),
  other(
    'nieco',
    'несколько, чуть',
    'somewhat, slightly',
    'Dzisiaj jest *nieco* cieplej, więc zdjąłem jeden z trzech swetrów.',
    { also: ['trochę', 'troszkę'], like: ['trochę', 'lekko', 'troszkę', 'kilka', 'parę'] }
  ),
  other(
    'ktokolwiek',
    'кто угодно, кто бы ни',
    'anyone, whoever',
    '*Ktokolwiek* zjadł ostatni kawałek sernika, niech teraz upiecze nowy.',
    { like: ['ktoś', 'każdy'] }
  ),
  other(
    'poprzez',
    'посредством, через (способ)',
    'through, by means of',
    'Dzieci uczą się najlepiej *poprzez* zabawę.',
    { also: ['przez', 'za pomocą'], like: ['przez', 'dzięki', 'za'] }
  ),
  other('lewy', 'левый', 'left', 'Włożyłem *lewy* but na prawą nogę i jakoś doszedłem do kuchni.'),
  noun(
    'wola',
    'воля, желание',
    'will',
    'Mam silną *wolę*: trzy razy dziennie postanawiam nie jeść słodyczy.',
    { like: ['chęć', 'życzenie'] }
  ),
  noun(
    'stopa',
    'ступня',
    'a foot (body part)',
    'Po całym dniu zwiedzania moje *stopy* proszą o miskę z zimną wodą.',
    { like: ['noga'] }
  ),
  noun('piwo', 'пиво', 'beer', 'Po wycieczce zamówiliśmy jedno *piwo* i dwie duże lemoniady.'),
  noun(
    'partner',
    'партнёр',
    'a partner',
    'Mój *partner* i ja mamy wspólne konto, ale osobne kołdry.',
    { also: ['partnerka'], like: ['mąż', 'towarzysz'] }
  ),
  other(
    'wiadomo',
    'известно, ясное дело',
    'as everyone knows',
    '*Wiadomo*, że autobus przyjedzie, kiedy tylko przestaniesz go wypatrywać.',
    { like: ['oczywiście'] }
  ),
  other(
    'domowy',
    'домашний',
    'home-made, household',
    '*Domowy* sernik znika szybciej, niż się piekł.'
  ),
  other(
    'francuski',
    'французский',
    'French',
    'Oglądam *francuski* film bez napisów i rozumiem tylko „bonjour”.'
  ),
  verb(
    'jeździć',
    'ездить',
    'to go by vehicle, to ride',
    'Teodor *jeździ* do pracy rowerem i przyjeżdża przed autobusem.',
    { like: ['jechać', 'podróżować'] }
  ),
  noun('lekcja', 'урок', 'a lesson', 'Ostatnia *lekcja* w piątek trwa dla mnie ze trzy dni.', {
    like: ['zajęcia'],
  }),
  other(
    'zdecydowanie',
    'определённо, однозначно',
    'definitely, decidedly',
    'Ten fotel jest *zdecydowanie* za wygodny, żeby w nim pracować.',
    { like: ['na pewno', 'koniecznie', 'oczywiście'] }
  ),
  other(
    'wolno',
    'можно (разрешено); медленно',
    'allowed; slowly',
    'W czytelni nie *wolno* jeść, więc chrupię bardzo po cichu.',
    { also: ['powoli'], like: ['można', 'powoli'] }
  ),
  other(
    'poprzedni',
    'предыдущий, прежний',
    'previous, former',
    '*Poprzedni* lokator zostawił nam kaktusa i trzy klucze do niczego.',
    { like: ['dawny', 'były', 'ostatni', 'zeszły'] }
  ),
  verb(
    'utrzymać',
    'удержать; содержать (семью)',
    'to keep up, to support',
    'Nie *utrzymam* tylu toreb naraz, weź przynajmniej jajka.',
    {
      like: [
        'trzymać',
        'zachować',
        'zawierać',
        'powstrzymać',
        'wspierać',
        'wsparcie',
        'popierać',
        'poparcie',
      ],
      pair: 'utrzymywać',
    }
  ),
  noun(
    'morze',
    'море',
    'the sea',
    'Nad *morzem* było tak wietrznie, że lody jedliśmy w kurtkach.',
    { like: ['ocean', 'morski'] }
  ),
  noun(
    'rzeczywistość',
    'действительность, реальность',
    'reality',
    'Urlop się skończył i *rzeczywistość* czekała na mnie w skrzynce mailowej.',
    { like: ['prawda'] }
  ),
  noun(
    'idiota',
    'идиот',
    'an idiot',
    'Czytałem instrukcję trzy razy i nadal czuję się jak *idiota*.',
    { also: ['głupek', 'kretyn'], like: ['głupi'] }
  ),
  noun(
    'kultura',
    'культура; воспитанность',
    'culture; good manners',
    'W weekend stawiam na *kulturę*: rano muzeum, wieczorem serial o muzeum.',
    { like: ['sztuka', 'cywilizacja'] }
  ),
  other(
    'strasznie',
    'ужасно; очень',
    'terribly, awfully',
    '*Strasznie* lubię ten serial, chociaż nikt w nim niczego nie robi.',
    { also: ['okropnie'], like: ['bardzo', 'niezwykle'] }
  ),
  other(
    'siedem',
    'семь',
    'seven',
    'Kupiłem *siedem* jogurtów, po jednym na każdy dzień, i wszystkie zjadłem w poniedziałek.'
  ),
  verb(
    'cierpieć',
    'страдать; терпеть (не выносить)',
    'to suffer; to stand',
    'Buty są przepiękne, tylko moje stopy *cierpią* przy każdym kroku.',
    { like: ['nienawidzić', 'boleć', 'znosić', 'postawić', 'stać', 'wytrzymać'] }
  ),
  noun('kod', 'код', 'a code', '*Kod* do domofonu pamięta u nas tylko listonosz.', {
    like: ['hasło', 'numer', 'kodeks'],
  }),
  noun(
    'sezon',
    'сезон',
    'a season',
    '*Sezon* na truskawki trwa krótko, więc jemy je nawet na kolację.',
    { like: ['okres', 'pora roku', 'pora'] }
  ),
  verb(
    'obawiać się',
    'опасаться',
    'to fear, to be worried',
    '*Obawiam się*, że te truskawki nie dotrwają do wieczora.',
    { also: ['bać się', 'lękać się'], like: ['martwić się', 'bać się', 'strach', 'obawa'] }
  ),
  other(
    'wart',
    'стоящий (того, чтобы)',
    'worth',
    'Ten serial jest *wart* jednej nieprzespanej nocy, ale nie trzech.',
    { like: ['cenny', 'wartość'] }
  ),
  noun(
    'minister',
    'министр',
    'a government minister',
    '*Minister* przeczytał oświadczenie i nie odpowiedział na żadne pytanie.',
    { like: ['premier'] }
  ),
  verb(
    'poświęcić',
    'посвятить, уделить; пожертвовать',
    'to devote, to sacrifice',
    'Proszę *poświęcić* mi pięć minut, a oddam cztery.',
    { pair: 'poświęcać' }
  ),
  verb(
    'poinformować',
    'сообщить, уведомить',
    'to inform, to let know',
    'Bank grzecznie *poinformował* mnie, że jestem mu nadal drogi.',
    {
      also: ['powiadomić', 'zawiadomić'],
      like: ['powiedzieć', 'zgłosić', 'ogłosić', 'przekazać'],
      pair: 'informować',
    }
  ),
  noun(
    'dno',
    'дно',
    'the bottom (of a cup, of the sea)',
    'Na *dnie* plecaka znalazłam bułkę z zeszłego tygodnia.',
    { like: ['dół', 'dolny'] }
  ),
  verb(
    'zwrócić',
    'вернуть (вещь, деньги)',
    'to return, to give back',
    'Kolega *zwrócił* mi książkę po roku, za to z zakładką.',
    { also: ['oddać'], like: ['oddać', 'zwrot', 'wrócić', 'powrót', 'powrócić'], pair: 'zwracać' }
  ),
  noun('metr', 'метр', 'a metre', 'Mój balkon ma dwa *metry* i ambicje ogrodu botanicznego.'),
  noun(
    'teoria',
    'теория',
    'a theory',
    'W *teorii* wstaję o szóstej, w praktyce rozmawiam z budzikiem.'
  ),
  noun(
    'adres',
    'адрес',
    'an address',
    'Podałem kurierowi stary *adres*, więc paczka odwiedziła moją przeszłość.'
  ),
  noun(
    'dziadek',
    'дедушка',
    'a grandfather',
    '*Dziadek* twierdzi, że nie śpi, tylko ogląda mecz przez powieki.'
  ),
  other(
    'niedługo',
    'скоро; недолго',
    'soon; not for long',
    '*Niedługo* wracam, możecie już zacząć chować bałagan.',
    { also: ['wkrótce'], like: ['wkrótce', 'zaraz', 'krótko'] }
  ),
  other(
    'południowy',
    'южный; полуденный',
    'southern; midday',
    'W *południowych* Włoszech kolację je się wtedy, kiedy ja już śpię.'
  ),
  noun('ego', 'эго, самолюбие', 'an ego', 'Jego *ego* weszło do pokoju chwilę przed nim.'),
  other(
    'smutny',
    'грустный, печальный',
    'sad',
    'Pusta lodówka to *smutny* widok, zwłaszcza o północy.',
    { like: ['przykro'] }
  ),
  other(
    'rosyjski',
    'русский (о языке, стране)',
    'Russian',
    'Mówię po polsku z *rosyjskim* akcentem i coraz mniej się tym przejmuję.'
  ),
  noun(
    'wojsko',
    'армия, войска',
    'the army',
    'Kuzyn poszedł do *wojska* i nauczył się ścielić łóżko bez zagnieceń.',
    { also: ['armia'], like: ['armia'] }
  ),
  verb('udawać', 'притворяться', 'to pretend', 'Kiedy dzwoni budzik, *udaję*, że to u sąsiada.', {
    like: ['kłamać'],
  }),
  other(
    'niemożliwy',
    'невозможный',
    'impossible',
    'Złożyć mapę tak, jak była złożona na początku, to zadanie prawie *niemożliwe*.'
  ),
  other(
    'póki',
    'пока (пока длится)',
    'while, as long as',
    'Jedz, *póki* gorące, bo potem będzie już tylko pożywne.',
    { also: ['dopóki'], like: ['dopóki', 'na razie', 'cześć', 'chwila', 'zaś'] }
  ),
  noun('planeta', 'планета', 'a planet', 'Mój pokój po weekendzie wygląda jak nieznana *planeta*.'),
  noun(
    'wieść',
    'весть, известие',
    'news, tidings',
    '*Wieść* o darmowym cieście rozeszła się po biurze w trzy sekundy.',
    { also: ['wiadomość', 'nowina'], like: ['wiadomość', 'informacja', 'dziennik'] }
  ),
  other(
    'łatwy',
    'лёгкий, нетрудный',
    'easy',
    'Przepis jest tak *łatwy*, że udał się nawet za trzecim razem.',
    { also: ['prosty'], like: ['prosty', 'lekki'] }
  ),
  other(
    'niemiecki',
    'немецкий',
    'German',
    'W *niemieckim* słowo potrafi być dłuższe niż mój urlop.'
  ),
  verb(
    'powstrzymać',
    'удержать, остановить (от чего-то)',
    'to hold back, to stop',
    'Przed dokładką *powstrzyma* mnie tylko pusty garnek.',
    {
      also: ['powstrzymać się'],
      like: ['zatrzymać', 'utrzymać', 'przestać', 'zatrzymać się', 'stanąć'],
      pair: 'powstrzymywać',
    }
  ),
  noun(
    'tajemnica',
    'тайна, секрет',
    'a secret, a mystery',
    'Przepis na ten bigos to rodzinna *tajemnica*, czyli nikt go nie zapisał.',
    { also: ['sekret'], like: ['sekret', 'zagadka', 'tajny'] }
  ),
  verb(
    'stwierdzić',
    'констатировать, заключить',
    'to state, to find',
    'Po godzinie sprzątania *stwierdziłem*, że bałagan tylko zmienił miejsce.',
    {
      like: [
        'uznać',
        'twierdzić',
        'powiedzieć',
        'ocenić',
        'państwo',
        'stan',
        'znaleźć',
        'odnaleźć',
      ],
      pair: 'stwierdzać',
    }
  ),
  noun('radio', 'радио', 'a radio', 'W kuchni *radio* gra od rana, a ja udaję, że znam tekst.', {
    like: ['radiowy'],
  }),
  noun(
    'weekend',
    'выходные (суббота и воскресенье)',
    'a weekend',
    '*Weekend* trwa dwa dni, ale plany mam na dziesięć.'
  ),
  verb(
    'pragnąć',
    'жаждать, очень желать',
    'to long for, to desire',
    '*Pragnę* tylko jednego: żeby ktoś inny dziś pozmywał.',
    { like: ['marzyć', 'chcieć', 'życzyć', 'pragnienie'] }
  ),
  other(
    'wojskowy',
    'военный',
    'military',
    'Włożyłem *wojskową* kurtkę, ale szefowa i tak zauważyła mnie za drukarką.'
  ),
  noun(
    'wejście',
    'вход',
    'an entrance',
    'Przy *wejściu* wisi kartka „Zaraz wracam”. Wisi tam od wczoraj.',
    { like: ['wstęp'] }
  ),
  noun(
    'profesor',
    'профессор; учитель лицея',
    'a professor',
    '*Profesor* szukał okularów, aż znalazł je na własnym nosie.',
    { like: ['nauczyciel', 'naukowiec'] }
  ),
  verb(
    'odnaleźć',
    'отыскать, найти (пропавшее)',
    'to find, to track down',
    'Po latach *odnalazłem* przyjaciela z przedszkola, nadal jest mi winien klocek.',
    { also: ['znaleźć'], like: ['znaleźć', 'odkryć', 'stwierdzić'] }
  ),
  noun(
    'ryba',
    'рыба',
    'a fish',
    'Złowiłem *rybę* tak małą, że sama przeprosiła i wróciła do wody.'
  ),
  other(
    'ów',
    'тот самый (книжное)',
    'that (bookish)',
    '*Ów* słynny sernik skończył się, zanim ktokolwiek zdążył zrobić zdjęcie.',
    { also: ['tamten'], like: ['tamten', 'ten', 'dany', 'właściwy', 'to', 'że', 'który', 'iż'] }
  ),
  other(
    'dobranoc',
    'спокойной ночи',
    'good night',
    'Powiedziałem *dobranoc* i jeszcze dwie godziny czytałem o wielorybach.'
  ),
];

export const gaps: Record<string, Gap> = {
  prawnik: [
    'Mój brat skończył prawo i broni klientów w sądzie: jest dobrym ___.',
    'prawnikiem | policjantem | hydraulikiem',
  ],
  kamera: [
    'Włącz ___ w laptopie, chcemy cię widzieć, a nie tylko słyszeć.',
    'kamerę | muzykę | klawiaturę',
  ],
  misja: [
    'Sonda poleciała na Marsa z ważną ___: ma zbadać skały i szukać wody.',
    'misją | przesyłką | receptą',
  ],
  studia: [
    'Żeby zostać lekarzem, trzeba skończyć sześcioletnie ___ medyczne.',
    'studia | zabiegi | wakacje',
  ],
  kot: ['Nasz ___ miauczy pod lodówką, chociaż jadł pięć minut temu.', 'kot | pies | żółw'],
  policjant: [
    'Na skrzyżowaniu nie działały światła, więc ruchem kierował ___.',
    'policjant | pasażer | fryzjer',
  ],
  nieco: ['Zupa jest ___ za słona, ale da się ją zjeść.', 'nieco | wcale | nigdy'],
  ktokolwiek: [
    'Nie otwieraj nikomu, ___ by dzwonił, nawet jeśli to ktoś z kwiatami.',
    'ktokolwiek | cokolwiek | nikt',
  ],
  poprzez: [
    'Zapisy na kurs przyjmujemy wyłącznie ___ formularz na naszej stronie.',
    'poprzez | ponad | pod',
  ],
  lewy: [
    'W Anglii, inaczej niż w Polsce, samochody jeżdżą po ___ stronie drogi.',
    'lewej | prawej | tylnej',
  ],
  wola: ['Nikt mnie nie zmuszał, przyszedłem tu z własnej ___.', 'woli | racji | wiedzy'],
  stopa: ['Nowy but jest za ciasny i uwiera mnie w lewą ___.', 'stopę | dłoń | szyję'],
  piwo: ['Kelner przyniósł mi małe ___ z grubą pianą, pachnące chmielem.', 'piwo | mleko | ciasto'],
  partner: [
    'Do tanga trzeba dwojga, a mój ___ nie przyszedł, więc ćwiczę z krzesłem.',
    'partner | sędzia | kibic',
  ],
  wiadomo: ['___, że w grudniu dni są krótkie, to żadna nowość.', 'Wiadomo | Wolno | Warto'],
  domowy: [
    'Nie chcę ciasta z supermarketu, wolę ___, prosto z pieca mojej babci.',
    'domowe | surowe | sztuczne',
  ],
  francuski: [
    'Uczę się ___, bo od września będę pracować w Paryżu.',
    'francuskiego | niemieckiego | rosyjskiego',
  ],
  jeździć: [
    'Codziennie ___ do biura metrem, bo w centrum nie ma gdzie zaparkować.',
    'jeżdżę | chodzę | pływam',
  ],
  lekcja: [
    'Dzwonek! Koniec ___, chowamy zeszyty i biegniemy na przerwę.',
    'lekcji | wycieczki | wizyty',
  ],
  zdecydowanie: [
    'Morze czy góry? ___ góry, nie mam co do tego żadnych wątpliwości.',
    'Zdecydowanie | Prawdopodobnie | Ewentualnie',
  ],
  wolno: ['Mama w końcu pozwoliła: ___ mi dziś oglądać film do północy!', 'wolno | trudno | nudno'],
  poprzedni: [
    'Mój ___ szef nigdy się nie uśmiechał, a obecny śmieje się nawet z faktur.',
    'poprzedni | następny | obecny',
  ],
  utrzymać: [
    'Z jednej skromnej pensji trudno ___ czteroosobową rodzinę.',
    'utrzymać | zaprosić | zawieźć',
  ],
  morze: ['Bałtyk to ___, a nie jezioro, choć latem tłok jest taki sam.', 'morze | góra | wyspa'],
  rzeczywistość: [
    'Na zdjęciu hotel miał basen, a ___ okazała się inna: miska na balkonie.',
    'rzeczywistość | kultura | nadzieja',
  ],
  idiota: [
    'Przeproś brata! Nazwałeś go ___, a to bardzo obraźliwe słowo.',
    'idiotą | geniuszem | mistrzem',
  ],
  kultura: [
    'Żeby lepiej poznać ___ tego kraju, chodzę do muzeów, na koncerty i na targ.',
    'kulturę | pogodę | walutę',
  ],
  strasznie: ['Jestem ___ głodny, bo od rana nic nie jadłem.', 'strasznie | wcale | rzadko'],
  siedem: ['Tydzień ma ___ dni, z czego dla mnie liczą się dwa.', 'siedem | sześć | osiem'],
  cierpieć: [
    'Nie ___ brukselki, od samego jej zapachu uciekam z kuchni.',
    'cierpię | żałuję | unikam',
  ],
  kod: [
    'Żeby zapłacić BLIK-iem, wpisujesz sześciocyfrowy ___ z aplikacji w telefonie.',
    'kod | adres | podpis',
  ],
  sezon: [
    'W lipcu nad morzem jest pełnia ___, więc za pokój płaci się podwójnie.',
    'sezonu | remontu | tygodnia',
  ],
  'obawiać się': [
    'Szybciej! Trochę się ___, że nie zdążymy na ten pociąg.',
    'obawiam | cieszę | dziwię',
  ],
  wart: ['Ten film jest ___ obejrzenia, naprawdę ci go polecam.', 'wart | pełen | pewien'],
  minister: [
    '___ zdrowia zapowiedział w wiadomościach nowe zasady dla przychodni.',
    'Minister | Burmistrz | Kelner',
  ],
  poświęcić: [
    'Teodor ___ całą sobotę na układanie śrubek według długości.',
    'poświęcił | pożyczył | zapłacił',
  ],
  poinformować: [
    'Proszę nas ___ o zmianie adresu, inaczej listy pójdą na stary.',
    'poinformować | pocieszyć | przeprosić',
  ],
  dno: ['Klucze zawsze leżą na samym ___ torby, pod wszystkim innym.', 'dnie | brzegu | wierzchu'],
  zwrócić: [
    'Buty są za małe, więc muszę je ___ w sklepie i odzyskać pieniądze.',
    'zwrócić | wyrzucić | zgubić',
  ],
  metr: [
    'Ten stół ma trzy ___ długości i nie mieści się w naszej kuchni.',
    'metry | litry | kilogramy',
  ],
  teoria: [
    'W ___ wszystko wygląda na proste, gorzej z praktyką.',
    'teorii | praktyce | rzeczywistości',
  ],
  adres: ['Kurier nie trafił do nas, bo w zamówieniu był błędny ___.', 'adres | rozmiar | kolor'],
  dziadek: ['Tata mojej mamy to mój ___.', 'dziadek | wujek | wnuk'],
  niedługo: ['Pociąg będzie ___, za jakieś pięć minut.', 'niedługo | niedawno | nieraz'],
  południowy: [
    'Nasz balkon jest ___, więc słońce grzeje go prawie cały dzień.',
    'południowy | północny | zachodni',
  ],
  ego: ['Po jednym komplemencie jego ___ przestało się mieścić w windzie.', 'ego | imię | biurko'],
  smutny: [
    '– Skąd te łzy? Dlaczego jesteś taki ___? – Bo naszą cukiernię zamknęli na cały miesiąc.',
    'smutny | wesoły | dumny',
  ],
  rosyjski: [
    'Czechow pisał swoje sztuki i opowiadania w języku ___.',
    'rosyjskim | niemieckim | japońskim',
  ],
  wojsko: [
    'Podczas powodzi przyjechało ___: żołnierze układali na wałach worki z piaskiem.',
    'wojsko | pogotowie | radio',
  ],
  udawać: ['Dzieci ___, że śpią, a pod kołdrą świeci telefon.', 'udają | wiedzą | widzą'],
  niemożliwy: [
    'Nie da się, to po prostu ___: doba ma tylko dwadzieścia cztery godziny.',
    'niemożliwe | konieczne | łatwe',
  ],
  póki: ['Trzeba kuć żelazo, ___ gorące.', 'póki | żeby | czy'],
  planeta: [
    'Mars to ___, na której nikt jeszcze nie otworzył cukierni.',
    'planeta | gwiazda | wyspa',
  ],
  wieść: [
    'Wszyscy czekali na wyniki, aż wreszcie przyszła dobra ___: zdaliśmy.',
    'wieść | pogoda | lekcja',
  ],
  łatwy: [
    'Egzamin był tak ___, że wszyscy dostali piątki, nawet ci, którzy nie otworzyli książki.',
    'łatwy | długi | trudny',
  ],
  niemiecki: [
    'Berlin to stolica państwa, w którym mówi się w języku ___.',
    'niemieckim | francuskim | rosyjskim',
  ],
  powstrzymać: [
    'Tort był dla gości, ale nie umiałem się ___ i zjadłem jeden kawałek.',
    'powstrzymać | przebrać | umówić',
  ],
  tajemnica: [
    'Nikomu nie mów o przyjęciu niespodziance, to nasza ___.',
    'tajemnica | różnica | reklama',
  ],
  stwierdzić: [
    'Mechanik obejrzał auto i ___, że trzeba wymienić hamulce.',
    'stwierdził | obiecał | podziękował',
  ],
  radio: ['W samochodzie słuchamy ___, żeby wiedzieć, gdzie są korki.', 'radia | muzyki | silnika'],
  weekend: ['Sobota i niedziela to razem ___.', 'weekend | kwartał | miesiąc'],
  pragnąć: [
    'Po tygodniu remontu ___ tylko ciszy i gorącej kąpieli.',
    'pragnę | unikam | nienawidzę',
  ],
  wojskowy: [
    'Dziadek służył w armii i do dziś trzyma w szafie swój ___ mundur.',
    'wojskowy | kąpielowy | kucharski',
  ],
  wejście: [
    '___ do muzeum jest od strony parku, a nie od ulicy.',
    'Wejście | Zaproszenie | Zadanie',
  ],
  profesor: [
    'Wykład z historii prowadzi stary ___, który pamięta wszystkie daty, a nie pamięta, gdzie ma klucze.',
    'profesor | uczeń | kelner',
  ],
  odnaleźć: [
    'Po długich poszukiwaniach archiwista zdołał ___ list sprzed stu lat.',
    'odnaleźć | ominąć | napisać',
  ],
  ryba: ['___ nic nie mówi, ale za to świetnie pływa.', 'Ryba | Papuga | Kura'],
  ów: ['W ___ czasach nikt jeszcze nie nosił telefonu w kieszeni.', 'owych | każdych | których'],
  dobranoc: ['Gaszę światło, ___, śpijcie dobrze!', 'dobranoc | smacznego | dzień dobry'],
};

export const signs: Record<string, Sign> = {
  kamera: 'mdi:video-vintage',
  misja: 'mdi:target-account',
  piwo: 'mdi:beer',
  domowy: 'mdi:home-thermometer',
  francuski: 'mdi:eiffel-tower',
  jeździć: 'mdi:car-convertible',
  morze: 'mdi:waves-arrow-right',
  kod: 'mdi:code-braces',
  poinformować: 'mdi:information-box',
  zwrócić: 'mdi:credit-card-refund',
  metr: 'mdi:ruler-square-compass',
  teoria: 'mdi:math-integral',
  adres: 'mdi:mailbox',
  udawać: 'mdi:guy-fawkes-mask',
  planeta: 'mdi:orbit',
  wieść: 'mdi:message-badge',
  tajemnica: 'mdi:eye-lock-open',
  radio: 'mdi:radio-fm',
  wejście: 'mdi:door-sliding-open',
};
