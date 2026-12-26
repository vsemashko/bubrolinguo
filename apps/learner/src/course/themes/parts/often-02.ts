import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  other(
    'bez',
    'без',
    'without',
    'Szafa przyszła *bez* instrukcji, więc na razie mamy bardzo drogą układankę.'
  ),
  noun(
    'praca',
    'работа',
    'work, a job',
    'Zmieniłam *pracę* na bliższą i teraz spóźniam się tylko pięć minut.',
    {
      like: [
        'zadanie',
        'zawód',
        'stanowisko',
        'etat',
        'pracować',
        'robota',
        'działać',
        'dzieło',
        'zlecenie',
      ],
    }
  ),
  noun(
    'oko',
    'глаз',
    'an eye',
    'Rano otwieram jedno *oko*, sprawdzam pogodę i zamykam je z powrotem.'
  ),
  other(
    'przed',
    'перед; до (по времени)',
    'before; in front of',
    '*Przed* egzaminem umiałem wszystko. Na egzaminie umiałem się podpisać.',
    { like: ['zanim', 'naprzeciwko', 'nim'] }
  ),
  other(
    'nigdy',
    'никогда',
    'never',
    '*Nigdy* nie jem po ósmej wieczorem. O siódmej pięćdziesiąt dziewięć jem bardzo szybko.'
  ),
  other(
    'tutaj',
    'здесь, сюда',
    'here',
    'Proszę podpisać *tutaj*, tutaj i tutaj, a potem możemy zacząć od formalności.',
    { also: ['tu'], like: ['tu', 'na miejscu'] }
  ),
  other(
    'właśnie',
    'именно; только что, как раз',
    'exactly; just now',
    '*Właśnie* umyłam okna, więc za godzinę na pewno spadnie deszcz.',
    { like: ['niedawno', 'dopiero', 'właściwie', 'teraz', 'akurat', 'dokładnie'] }
  ),
  other(
    'zawsze',
    'всегда',
    'always',
    '*Zawsze* wybieram najkrótszą kolejkę i zawsze stoję w niej najdłużej.',
    { like: ['ciągle', 'zwykle'] }
  ),
  noun(
    'pani',
    'дама; вы (женщине)',
    'a lady; you (polite, to a woman)',
    '*Pani* z okienka numer trzy wysłała mnie do okienka numer dwa. Potem sama się do niego przesiadła.',
    { like: ['kobieta', 'dama'] }
  ),
  other(
    'jako',
    'в качестве, как',
    'as, in the role of',
    'Krzesło w mojej sypialni od dawna pracuje *jako* szafa.',
    { like: ['jak', 'gdy'] }
  ),
  other(
    'pod',
    'под',
    'under; just outside (a town)',
    'Klucz leży *pod* wycieraczką, czyli tam, gdzie każdy szuka najpierw.',
    { like: ['przy'] }
  ),
  verb(
    'rozumieć',
    'понимать',
    'to understand',
    'Kiedy pani mówi wolno, *rozumiem* wszystko. Kiedy szybko, tylko kiwam głową.',
    { like: ['wiedzieć', 'dobrze rozumiem, że'], pair: 'zrozumieć' }
  ),
  other(
    'wiele',
    'многое, многие; много (книжн.)',
    'many, much',
    '*Wiele* można wybaczyć człowiekowi, który przynosi do biura świeże drożdżówki.',
    { like: ['dużo', 'mnóstwo', 'większość', 'kilka', 'sporo', 'o wiele', 'znacznie'] }
  ),
  noun(
    'osoba',
    'человек (при счёте), лицо',
    'a person',
    'Tort był dla dwunastu *osób*. Zjedliśmy go we dwoje, bo reszta się spóźniła.',
    { like: ['człowiek', 'ktoś', 'twarz', 'oblicze'] }
  ),
  noun(
    'rzecz',
    'вещь',
    'a thing',
    'Teodor wozi w bagażniku same potrzebne *rzeczy* i jedną niepotrzebną, na szczęście.',
    { like: ['przedmiot', 'sprawa'] }
  ),
  verb(
    'stać',
    'стоять',
    'to stand',
    'Korek ma trzy kilometry. My *stoimy*, a ślimak na poboczu właśnie nas wyprzedził.',
    { like: ['stanąć', 'znosić', 'postawić', 'cierpieć', 'wytrzymać'] }
  ),
  other(
    'naprawdę',
    'действительно, на самом деле',
    'really, truly',
    'Obiecałem, że wstanę o piątej. Nikt nie wierzył, że *naprawdę* to zrobię, ja też nie.',
    {
      also: ['rzeczywiście', 'faktycznie'],
      like: ['oczywiście', 'dosłownie', 'właściwie', 'na pewno', 'serio'],
    }
  ),
  other(
    'przy',
    'у, возле, при',
    'at, by, next to',
    'Najlepsze rozmowy zawsze odbywają się *przy* lodówce, po północy.',
    { like: ['u', 'pod', 'nad', 'obok', 'o'] }
  ),
  noun(
    'prawda',
    'правда',
    'the truth',
    'Cała *prawda* o mojej diecie leży w koszu, przykryta gazetą.',
    { like: ['racja', 'naprawdę', 'serio'] }
  ),
  other(
    'nikt',
    'никто',
    'nobody',
    'Zapytałem, kto zjadł ostatni kawałek. *Nikt*. Ten nikt ma okruszki na brodzie.',
    { like: ['żaden'] }
  ),
  noun(
    'koniec',
    'конец',
    'an end',
    'Na *końcu* kolejki zawsze stoi ktoś, kto pyta, czy to koniec kolejki.',
    { like: ['zakończenie', 'finał'] }
  ),
  noun(
    'świat',
    'мир',
    'a world',
    'Chciałam objechać cały *świat*, ale na razie trzy razy objechałam rondo.',
    { like: ['ziemia', 'pokój', 'światowy'] }
  ),
  verb(
    'dziękować',
    'благодарить',
    'to thank',
    '*Dziękuję* za zaproszenie. Nie przyjdę, ale ciasto chętnie odbiorę.',
    { like: ['dzięki', 'dzięki, że', 'wdzięczny'], pair: 'podziękować' }
  ),
  other(
    'dzięki',
    'спасибо (по-дружески); благодаря',
    'thanks; thanks to',
    '*Dzięki* nawigacji zwiedziliśmy pięć pól i jedno podwórko.',
    { like: ['dziękować', 'dzięki, że', 'z powodu'] }
  ),
  verb(
    'wrócić',
    'вернуться',
    'to come back, to return',
    'Wyszłam tylko po chleb, *wróciłam* z fikusem. Chleba nie ma.',
    { like: ['zawrócić', 'przyjść', 'powrócić', 'zwrot', 'powrót', 'zwrócić'], pair: 'wracać' }
  ),
  other(
    'dużo',
    'много',
    'a lot, much, many',
    'Mam *dużo* czasu, tylko zawsze nie wtedy, kiedy trzeba.',
    { like: ['wiele', 'mnóstwo', 'bardzo', 'więcej', 'sporo', 'o wiele', 'znacznie'] }
  ),
  verb('pomóc', 'помочь', 'to help', 'Syn *pomógł* mi zmywać i teraz mamy trzy talerze.', {
    like: ['wspierać', 'przydać się', 'pomoc'],
    pair: 'pomagać',
  }),
  verb(
    'wyglądać',
    'выглядеть',
    'to look (tired, smart)',
    'Na zdjęciu do paszportu *wyglądam* jak ktoś, kogo nie należy wpuszczać.',
    { like: ['wydawać się', 'wygląd', 'patrzeć', 'spojrzenie'] }
  ),
  other(
    'albo',
    'или',
    'or',
    'W niedzielę biegam *albo* śpię dłużej. Na razie sen prowadzi dwanaście do zera.',
    { also: ['lub'], like: ['lub', 'czy', 'bądź'] }
  ),
  other(
    'niż',
    'чем (при сравнении)',
    'than',
    'Mój pies ma więcej zdjęć *niż* ja i na wszystkich wyszedł lepiej.',
    { like: ['czym'] }
  ),
  verb(
    'znać',
    'знать (кого, что), быть знакомым',
    'to know (a person, a place)',
    '*Znam* tę trasę na pamięć, dlatego nawigacja jest na mnie obrażona.',
    { like: ['wiedzieć', 'rozumieć', 'umieć'] }
  ),
  other(
    'wielki',
    'очень большой; великий',
    'great, huge',
    'Mam na weekend *wielkie* plany. Kanapa już o nich wie.',
    {
      like: [
        'duży',
        'ogromny',
        'olbrzymi',
        'potężny',
        'świetny',
        'świetnie',
        'super',
        'fajnie',
        'wspaniale',
      ],
    }
  ),
  other(
    'u',
    'у (кого-то)',
    'at (somebody’s place)',
    'Byłam *u* fryzjera i teraz mam czapkę na każdą pogodę.',
    { like: ['przy', 'nad', 'w', 'o'] }
  ),
  verb(
    'znaleźć',
    'найти',
    'to find',
    'Szukałam pilota, a *znalazłam* trzy inne. Żaden nie jest nasz.',
    { like: ['odkryć', 'wyszukać', 'odnaleźć', 'stwierdzić'], pair: 'znajdować' }
  ),
  noun(
    'problem',
    'проблема',
    'a problem',
    'Mamy *problem*: tort jest na trzecim piętrze, a winda ma dziś wolne.',
    { also: ['kłopot'], like: ['sprawa', 'usterka', 'kłopot', 'trudność'] }
  ),
  verb(
    'zobaczyć',
    'увидеть',
    'to see, to catch sight of',
    'Kiedy *zobaczyłam* cenę, odłożyłam ten wazon tak ostrożnie jak jajko.',
    { like: ['widzieć', 'obejrzeć', 'zauważyć', 'spojrzeć', 'dostrzec', 'ujrzeć'] }
  ),
  other(
    'kilka',
    'несколько',
    'a few, several',
    '„Zostanę tylko *kilka* minut” – powiedziała ciocia i poprosiła o drugą poduszkę.',
    { also: ['parę'], like: ['wiele', 'trochę', 'parę', 'nieco', 'mało'] }
  ),
  other(
    'mały',
    'маленький',
    'small, little',
    'Kuchnia jest tak *mała*, że gotujemy na zmianę, a jemy w przedpokoju.',
    { like: ['niewielki', 'malutki', 'drobny', 'trochę', 'mało'] }
  ),
  other(
    'duży',
    'большой',
    'big, large',
    'Ta torba jest *duża*, więc drobne rzeczy mają się gdzie schować.',
    { like: ['wielki', 'ogromny', 'spory', 'olbrzymi'] }
  ),
  noun(
    'kobieta',
    'женщина',
    'a woman',
    'Ciocia to *kobieta* czynu: zanim wstaliśmy, pomalowała płot.',
    { like: ['pani', 'dziewczyna'] }
  ),
  other(
    'trochę',
    'немного, чуть-чуть',
    'a little, a bit',
    'Mówię *trochę* po polsku, a po kawie dużo i bardzo szybko.',
    { like: ['kilka', 'dość', 'nieco', 'troszkę', 'odrobina', 'mały', 'mało', 'kawałek'] }
  ),
  other(
    'żaden',
    'ни один, никакой',
    'no, not any',
    'Mam w szufladzie dwadzieścia długopisów i *żaden* nie pisze.',
    { like: ['nikt'] }
  ),
  other(
    'daleko',
    'далеко',
    'far, a long way',
    'Hotel nie jest *daleko* od morza, jeśli ktoś ma helikopter.',
    { like: ['o wiele', 'daleki'] }
  ),
  verb(
    'wyjść',
    'выйти',
    'to go out, to leave',
    '*Wyszłam* z biura punktualnie i ochroniarz zapytał, czy coś się stało.',
    {
      like: [
        'wyjechać',
        'odejść',
        'wysiąść',
        'uciec',
        'opuścić',
        'ukazać się',
        'zostawić',
        'pozostawić',
      ],
      pair: 'wychodzić',
    }
  ),
  verb('czekać', 'ждать', 'to wait', '*Czekam* na hydraulika. Miał być między ósmą a wiosną.', {
    like: ['spodziewać się', 'oczekiwać'],
    pair: 'poczekać',
  }),
  other(
    'drugi',
    'второй; другой (из двух)',
    'second; the other',
    'Pierwszy naleśnik jest na próbę, *drugi* dla kucharza, a trzeci już zimny.',
    { like: ['inny', 'kolejny', 'sekunda'] }
  ),
  other(
    'można',
    'можно',
    'one can, it is allowed',
    'W tym pokoju *można* siedzieć, leżeć i mieszkać, ale nie jednocześnie.',
    { also: ['wolno'], like: ['może', 'wolno'] }
  ),
  noun(
    'stan',
    'состояние',
    'a state, a condition',
    'Samochód jest w dobrym *stanie*, tylko kierowca wymaga remontu.',
    { like: ['sytuacja', 'majątek', 'warunek', 'państwo', 'stwierdzić'] }
  ),
  verb(
    'pisać',
    'писать',
    'to write',
    '*Piszę* pamiętnik. Na razie wszystkie strony są o tym, że pada.',
    { like: ['odpisać', 'zapisać się'], pair: 'napisać' }
  ),
  other(
    'aby',
    'чтобы (книжн.)',
    'in order to, so that',
    'Wstałam o piątej, *aby* mieć czas dla siebie. Spędziłam go na szukaniu kawy.',
    { also: ['żeby', 'by'], like: ['żeby', 'by'] }
  ),
  other(
    'zły',
    'плохой; сердитый, злой',
    'bad; angry',
    'Jestem *zły* na budzik. On tylko wykonywał swoją pracę.',
    { like: ['okropny', 'wściekły', 'złośliwy', 'kiepski'] }
  ),
  other(
    'ostatni',
    'последний',
    'last',
    'To już naprawdę *ostatni* odcinek, powtarzam sobie od północy.',
    { like: ['zeszły', 'trwać', 'wytrzymać'] }
  ),
  other(
    'więcej',
    'больше (по количеству)',
    'more',
    'Im *więcej* sprzątam, tym mniej rzeczy mogę potem znaleźć.',
    { like: ['dużo', 'ponad'] }
  ),
  other('stary', 'старый', 'old', '*Stary* rower skrzypi tak głośno, że dzwonek jest zbędny.', {
    like: ['używany', 'dawny'],
  }),
  noun(
    'sposób',
    'способ',
    'a way, a method',
    'Mam *sposób* na długie zebrania: siadam między drzwiami a ciastkami.',
    { also: ['metoda'], like: ['możliwość', 'rozwiązanie', 'metoda', 'droga'] }
  ),
  other(
    'wszyscy',
    'все (о людях)',
    'everybody, all',
    '*Wszyscy* mówili, że się nie da. Potem przyszła babcia z młotkiem.',
    { like: ['każdy', 'wszystko', 'większość'] }
  ),
  verb(
    'potrzebować',
    'нуждаться (в чём-то)',
    'to need',
    '*Potrzebuję* urlopu po urlopie, najlepiej w tym samym hotelu.',
    { like: ['musieć', 'wymagać', 'przydać się', 'trzeba', 'potrzeba'] }
  ),
  verb(
    'lubić',
    'любить (что-то), хорошо относиться',
    'to like',
    '*Lubię* deszcz, kiedy ja jestem w domu, a on nie.',
    {
      like: ['podobać się', 'uwielbiać', 'kochać', 'smakować', 'jak', 'jakby', 'niczym'],
      pair: 'polubić',
    }
  ),
  verb(
    'żyć',
    'жить, быть живым',
    'to live, to be alive',
    'Moja babcia *żyje* w zgodzie ze wszystkimi oprócz kreta w ogrodzie.',
    { like: ['mieszkać', 'na żywo'] }
  ),
  noun(
    'miasto',
    'город',
    'a town, a city',
    'To takie małe *miasto*, że korek robią dwa samochody i traktor.',
    { like: ['miasteczko', 'miejski'] }
  ),
  noun(
    'rodzina',
    'семья',
    'a family',
    'W mojej *rodzinie* wszyscy mówią naraz i wszyscy mają rację.',
    { like: ['rodzeństwo', 'małżeństwo', 'rodzinny'] }
  ),
  verb('pracować', 'работать', 'to work', '*Pracuję* z domu, a dom pracuje przeciwko mnie.', {
    like: ['działać', 'praca', 'dzieło', 'robota'],
    pair: 'popracować',
  }),
  verb('kochać', 'любить (всем сердцем)', 'to love', '*Kocham* cię, ale ten koc jest mój.', {
    like: ['lubić', 'uwielbiać', 'zakochać się', 'miłość'],
    pair: 'pokochać',
  }),
  other(
    'dlatego',
    'поэтому',
    'that’s why, so',
    'Teodor nie lubi niespodzianek i *dlatego* wszystkie ma wpisane w kalendarz.',
    { like: ['więc', 'ponieważ', 'zatem', 'tak', 'taki'] }
  ),
  other(
    'lub',
    'или (на письме)',
    'or (in writing)',
    'Na drzwiach sklepu wisi kartka: zaraz wracam *lub* nie.',
    { also: ['albo'], like: ['albo', 'czy', 'bądź'] }
  ),
  verb(
    'dostać',
    'получить',
    'to get, to receive',
    'Na urodziny *dostałem* perkusję, a rodzice stopery do uszu.',
    {
      also: ['otrzymać'],
      like: ['odebrać', 'otrzymać', 'uzyskać', 'zyskać', 'przyjąć'],
      pair: 'dostawać',
    }
  ),
  verb(
    'przyjść',
    'прийти',
    'to come (on foot)',
    'Goście *przyszli* godzinę za wcześnie i zobaczyli, jak naprawdę mieszkamy.',
    {
      like: ['wrócić', 'dotrzeć', 'pojawić się', 'dojechać', 'przyjechać', 'przybyć', 'nadejść'],
      pair: 'przychodzić',
    }
  ),
  noun(
    'droga',
    'дорога, путь',
    'a road, a way',
    'Ta *droga* na skróty zajęła nam tylko trzy godziny.',
    { like: ['trasa', 'szlak', 'kierunek', 'przejście', 'ulica', 'ścieżka', 'tor', 'sposób'] }
  ),
  other(
    'nad',
    'над; у (воды)',
    'above, over; by (water)',
    'Lampa wisi *nad* stołem dokładnie na wysokości mojego czoła.',
    { like: ['przy', 'ponad', 'u'] }
  ),
  verb('zabić', 'убить', 'to kill', 'Nocny mróz *zabił* wszystkie pomidory na naszym balkonie.', {
    like: ['zamordować'],
    pair: 'zabijać',
  }),
  verb(
    'grać',
    'играть (во что-то, на чём-то)',
    'to play (a game, music)',
    'W karty *gram* z babcią. Ona oszukuje, a ja udaję, że nie widzę.',
    { like: ['bawić się', 'zabawa'], pair: 'zagrać' }
  ),
  other('trzy', 'три', 'three', 'Byliśmy w *trzech* sklepach po jedną żarówkę i kupiliśmy wiadro.'),
  verb(
    'wziąć',
    'взять',
    'to take',
    '„*Weź* kurtkę” – powiedziała mama. Miała rację, ale nigdy jej tego nie powiem.',
    { like: ['brać', 'zabrać', 'złapać', 'odebrać', 'trwać', 'zająć', 'podjąć'] }
  ),
  noun('godzina', 'час', 'an hour', 'Ostatnia *godzina* przed wyjściem mija w pięć minut.', {
    like: ['kwadrans', 'doba', 'chwila'],
  }),
  other(
    'ważny',
    'важный; действительный (билет)',
    'important; valid',
    '*Ważna* wiadomość: winda znowu jeździ, ale sama decyduje dokąd.',
    { like: ['główny', 'niezbędny', 'poważny', 'aktualny', 'istotny', 'kluczowy'] }
  ),
  noun('szkoła', 'школа', 'a school', 'W *szkole* najlepiej szło mi na przerwach.', {
    like: ['uczelnia', 'przedszkole', 'szkolny'],
  }),
  verb(
    'słuchać',
    'слушать',
    'to listen to',
    'Dzieci mnie nie *słuchają*, ale szelest cukierka słyszą z drugiego piętra.',
    { like: ['usłyszeć', 'słychać'], pair: 'posłuchać' }
  ),
  noun(
    'ojciec',
    'отец',
    'a father',
    'Mój *ojciec* naprawi wszystko, a mama wie, kogo potem wezwać.',
    { also: ['tata'], like: ['tata'] }
  ),
  verb(
    'jechać',
    'ехать',
    'to go (by car, bus, train)',
    '*Jedziemy* na tydzień, a nasze bagaże wyglądają na przeprowadzkę.',
    { like: ['wyjechać', 'dojechać', 'prowadzić', 'iść'], pair: 'pojechać' }
  ),
  other(
    'dziś',
    'сегодня',
    'today',
    '*Dziś* jest pierwszy dzień diety, więc jem jak ktoś, kto zaczyna jutro.',
    { also: ['dzisiaj'], like: ['dzisiaj', 'teraz'] }
  ),
  noun(
    'zdjęcie',
    'фотография, снимок',
    'a photo',
    'Na *zdjęciu* z wakacji widać mój palec i kawałek Wenecji.',
    { also: ['fotografia', 'fotka'], like: ['obraz', 'fotografia'] }
  ),
  other(
    'oczywiście',
    'конечно, разумеется',
    'of course',
    '*Oczywiście*, że pamiętam. Tylko przypomnij mi, o czym mówimy.',
    {
      also: ['jasne', 'naturalnie'],
      like: ['naprawdę', 'na pewno', 'pewnie', 'oczywisty', 'naturalnie', 'owszem'],
    }
  ),
  verb(
    'pamiętać',
    'помнить',
    'to remember',
    '*Pamiętam* numer telefonu z dzieciństwa, ale hasła sprzed tygodnia już nie.',
    { like: ['przypomnieć sobie', 'zapamiętać', 'wspomnieć'] }
  ),
  noun(
    'pomoc',
    'помощь',
    'help',
    'Dziękuję za *pomoc*, sama kleiłabym tę tapetę dwa razy krócej.',
    { like: ['pomóc', 'rada', 'wsparcie'] }
  ),
  other('niech', 'пусть', 'let (him, her, them)', '*Niech* telefon dzwoni, ja teraz jem zupę.', {
    like: ['pozwolić'],
  }),
  other('ile', 'сколько', 'how much, how many', '*Ile* razy mam powtarzać, że nic nie mówiłem?', {
    like: ['tyle'],
  }),
  other(
    'wtedy',
    'тогда',
    'then, at that time',
    'Miałem *wtedy* siedem lat i chciałem zostać strażakiem albo tramwajem.',
    { also: ['wówczas'], like: ['potem', 'kiedyś', 'wówczas', 'następnie'] }
  ),
  noun(
    'pieniądze',
    'деньги',
    'money',
    '*Pieniądze* szczęścia nie dają, dlatego oddałem wszystkie za nowy rower.',
    { like: ['gotówka', 'waluta', 'oszczędności', 'kasa', 'finanse'] }
  ),
  other(
    'szybko',
    'быстро',
    'quickly, fast',
    'Weekend minął tak *szybko*, że w poniedziałek poprosiłam o powtórkę.',
    { also: ['prędko'], like: ['wkrótce', 'od razu', 'natychmiast', 'prędko', 'szybki', 'post'] }
  ),
];

export const gaps: Record<string, Gap> = {
  bez: ['Wyszłam z domu ___ kluczy i teraz czekam na schodach, aż wróci mąż.', 'bez | do | według'],
  praca: [
    'Codziennie o ósmej rano zaczynam ___, a o szesnastej gaszę komputer i wychodzę z biura.',
    'pracę | kolację | urlop',
  ],
  oko: ['Coś mi wpadło do ___ i teraz mrugam do wszystkich w autobusie.', 'oka | buta | ucha'],
  przed: [
    'Spotkajmy się dziesięć minut ___ filmem, żeby zdążyć kupić popcorn.',
    'przed | nad | pod',
  ],
  nigdy: [
    'Mam lęk wysokości, więc ___ nie skoczę ze spadochronem, nawet za milion złotych.',
    'nigdy | zawsze | często',
  ],
  tutaj: ['Nie idź na drugi koniec parku, usiądź ___, koło mnie.', 'tutaj | stąd | daleko'],
  właśnie: [
    'Oddzwonię za pięć minut, bo ___ płacę w kasie i nie mam wolnej ręki.',
    'właśnie | rzadko | dawno',
  ],
  zawsze: [
    'Nożyczek nie trzeba szukać, bo Teodor ___ odkłada je na to samo miejsce.',
    'zawsze | nigdy | rzadko',
  ],
  pani: [
    'Dzień dobry, pani doktor! Czy mogę ___ prosić o nową receptę?',
    'panią | kobietę | osobę',
  ],
  jako: [
    'Zanim została prawniczką, przez dwa lata pracowała ___ kelnerka w małej kawiarni.',
    'jako | niż | aby',
  ],
  pod: [
    'Zmarzłem na spacerze, więc siedzę ___ kocem i piję herbatę z imbirem.',
    'pod | nad | przed',
  ],
  rozumieć: [
    'Trzeci raz czytam ten list z urzędu i nic nie ___. Potrzebny mi tłumacz z polskiego na polski.',
    'rozumiem | piszę | słyszę',
  ],
  wiele: [
    'Byłam w tym muzeum już ___ razy i znam na pamięć nawet dowcipy przewodnika.',
    'wiele | mało | zero',
  ],
  osoba: [
    'Do naszej windy wchodzą najwyżej cztery ___, a piąty gość idzie schodami.',
    'osoby | walizki | paczki',
  ],
  rzecz: [
    'Spakuj do plecaka tylko najpotrzebniejsze ___: ręcznik, kurtkę i szczoteczkę do zębów.',
    'rzeczy | osoby | słowa',
  ],
  stać: [
    'W tramwaju nie było wolnych miejsc, więc całą drogę ___ i trzymałem się poręczy.',
    'stałem | siedziałem | leżałem',
  ],
  naprawdę: [
    'Nie żartuję, sam widziałem: ten pies ___ umie otwierać lodówkę.',
    'naprawdę | podobno | wcale',
  ],
  przy: ['Nie jedz na kanapie, usiądź z nami ___ stole.', 'przy | w | po'],
  prawda: ['Nie kłam, powiedz mi całą ___: ile kosztowały te buty?', 'prawdę | bajkę | plotkę'],
  nikt: [
    'Biuro jest zamknięte i ciemne, bo w święta zupełnie ___ tu nie pracuje.',
    'nikt | ktoś | kto',
  ],
  koniec: [
    'Przeczytałem tę powieść od początku do ___, wszystkie czterysta stron.',
    'końca | środka | połowy',
  ],
  świat: [
    'Marzy o podróży dookoła ___: najpierw Azja, potem obie Ameryki.',
    'świata | miasta | jeziora',
  ],
  dziękować: [
    'Bardzo pani ___ za pomoc, sam nie otworzyłbym tej bramy.',
    'dziękuję | współczuję | zazdroszczę',
  ],
  dzięki: [
    '___ nowym oknom w mieszkaniu jest wreszcie ciepło i cicho.',
    'Dzięki | Wbrew | Przeciwko',
  ],
  wrócić: [
    'Wczoraj późnym wieczorem ___ z gór i noc spędziłam już we własnym łóżku.',
    'wróciłam | zadzwoniłam | napisałam',
  ],
  dużo: [
    'W taki upał trzeba pić ___ wody, co najmniej dwa litry dziennie.',
    'dużo | mało | niewiele',
  ],
  pomóc: ['Nie dam rady sama, ___ mi zanieść tę kanapę na drugie piętro!', 'pomóż | każ | zabroń'],
  wyglądać: [
    'W tym garniturze ___ bardzo elegancko, tylko zdejmij metkę z rękawa.',
    'wyglądasz | patrzysz | słyszysz',
  ],
  albo: ['Albo posprzątamy teraz, ___ zrobimy to jutro przed śniadaniem.', 'albo | ani | oraz'],
  niż: [
    'Mój młodszy brat jest już wyższy ___ ja, więc rzeczy z górnej półki podaje on.',
    'niż | od | więc',
  ],
  znać: ['Nie ___ tej pani, widzę ją pierwszy raz w życiu.', 'znam | wiem | umiem'],
  wielki: [
    'Taki ___ stół nie wejdzie do naszej kuchni, przecież usiądzie przy nim dwadzieścia osób.',
    'wielki | mały | lekki',
  ],
  u: ['W sobotę nocuję ___ babci, bo rano idziemy razem na targ.', 'u | do | od'],
  znaleźć: [
    'Długo szukałem kluczy i w końcu ___ je w kieszeni płaszcza.',
    'znalazłem | zgubiłem | kupiłem',
  ],
  problem: [
    'Zadzwoniłem do serwisu i opisałem ___: pralka wyje i chodzi po łazience.',
    'problem | przepis | kształt',
  ],
  zobaczyć: [
    'Zapal światło, bo w tej piwnicy nic nie ___ i znowu uderzysz się w głowę.',
    'zobaczysz | usłyszysz | powiesz',
  ],
  kilka: ['Zostaniemy u was krótko, ___ dni, na pewno nie cały tydzień.', 'kilka | sto | dziesięć'],
  mały: [
    'To dziecko jest jeszcze za ___ na ten rower, nie sięga nogami do pedałów.',
    'małe | duże | stare',
  ],
  duży: [
    'Zamów ___ pizzę, bo jest nas pięcioro i nikt od rana nic nie jadł.',
    'dużą | małą | zimną',
  ],
  kobieta: [
    'W biurze są dwie ___ i trzech mężczyzn, czyli pięć osób i jeden działający czajnik.',
    'kobiety | drukarki | firmy',
  ],
  trochę: [
    'Dodaj tylko ___ soli, na czubek noża, bo zupa jest już prawie dobra.',
    'trochę | dużo | wiele',
  ],
  żaden: [
    'Przymierzyłam osiem sukienek i absolutnie ___ nie pasuje, więc idę na wesele w garniturze brata.',
    'żadna | jedna | druga',
  ],
  daleko: [
    'Weź taksówkę, bo na piechotę jest za ___, szłabyś ze dwie godziny.',
    'daleko | blisko | szybko',
  ],
  wyjść: [
    'Włączył się alarm i wszyscy musieli ___ z budynku na ulicę, niektórzy w piżamach.',
    'wyjść | wejść | wsiąść',
  ],
  czekać: ['Nie ___ na mnie z obiadem, wrócę dopiero wieczorem.', 'czekaj | patrz | krzycz'],
  drugi: ['Luty to ___ miesiąc w roku i na szczęście najkrótszy.', 'drugi | trzeci | ostatni'],
  można: [
    'Pukam, uchylam drzwi i pytam: „Czy ___?”, bo bez pozwolenia nie wchodzę.',
    'można | trzeba | warto',
  ],
  stan: [
    'Stół jest używany, ale w bardzo dobrym ___: żadnej rysy, nogi stoją prosto.',
    'stanie | czasie | planie',
  ],
  pisać: ['Nie mam długopisu, więc czym mam ___ ten list?', 'napisać | przeczytać | wysłać'],
  aby: ['Zadzwoniłam do hotelu, ___ potwierdzić rezerwację.', 'aby | ponieważ | dopóki'],
  zły: ['Jestem na ciebie ___! Znowu zjadłeś moje śniadanie.', 'zły | zadowolony | wdzięczny'],
  ostatni: [
    'Z całej blachy ciasta został już tylko jeden, ___ kawałek. Biegnij, bo zaraz i jego nie będzie.',
    'ostatni | następny | pierwszy',
  ],
  więcej: [
    'Wczoraj było nas troje, dziś jest dziesięcioro, więc ugotuj ___ ziemniaków niż wczoraj.',
    'więcej | mniej | tyle',
  ],
  stary: ['Ten chleb jest ___ i twardy jak kamień, kup świeży.', 'stary | miękki | ciepły'],
  sposób: ['Znasz jakiś ___ na czkawkę? Piłam już wodę do góry nogami.', 'sposób | powód | termin'],
  wszyscy: [
    'Mecz się skończył, ___ poszli do domu i na stadionie nie ma już nikogo.',
    'wszyscy | niektórzy | nieliczni',
  ],
  potrzebować: [
    'Do tego tortu ___ dziesięciu jajek, a w lodówce są tylko trzy.',
    'potrzebuję | pilnuję | unikam',
  ],
  lubić: [
    'Nie ___ rodzynek, za to siostra je uwielbia i wyjada wszystkie z mojego sernika.',
    'lubię | kroję | piekę',
  ],
  żyć: [
    'Niektóre żółwie ___ ponad sto lat, może dlatego, że nigdzie się nie spieszą.',
    'żyją | śpią | ważą',
  ],
  miasto: ['Mam dość hałasu i tłoku w ___, marzę o domku na wsi.', 'mieście | lesie | ogrodzie'],
  rodzina: [
    'Na święta przyjeżdża cała ___: rodzice, dziadkowie, ciocie i trzech kuzynów.',
    'rodzina | klasa | drużyna',
  ],
  pracować: [
    'Mam dwa etaty: rano ___ w szpitalu, a po południu w przychodni.',
    'pracuję | mieszkam | nocuję',
  ],
  kochać: [
    'Wujek ___ żonę tak samo mocno jak w dniu ślubu i codziennie jej o tym mówi.',
    'kocha | zna | pyta',
  ],
  dlatego: ['Boli mnie ząb i właśnie ___ nie jem dziś orzechów.', 'dlatego | oraz | gdyby'],
  lub: ['Wniosek można złożyć przez internet ___ osobiście w urzędzie.', 'lub | ani | niż'],
  dostać: [
    'Od babci ___ na urodziny sweter, który sama zrobiła na drutach.',
    'dostałem | wysłałem | zgubiłem',
  ],
  przyjść: [
    'Zapraszam cię na urodziny! ___ w sobotę o szóstej, będzie tort.',
    'Przyjdź | Odejdź | Wyjedź',
  ],
  droga: [
    'Śnieg zasypał jedyną ___ do wsi i autobus już dziś do nas nie dojedzie.',
    'drogę | łąkę | ławkę',
  ],
  nad: ['Tydzień spędziliśmy ___ morzem, w małym hotelu przy samej plaży.', 'nad | pod | przed'],
  zabić: [
    'Nie używaj tego środka na chwasty, bo razem z nimi ___ pszczoły.',
    'zabijesz | nakarmisz | obudzisz',
  ],
  grać: [
    'Moja córka pięknie ___ na pianinie, a cała klatka słucha przez ściany.',
    'gra | rysuje | gotuje',
  ],
  trzy: ['Trójkąt ma ___ boki, a kwadrat o jeden więcej.', 'trzy | dwa | cztery'],
  wziąć: ['Ma lać cały dzień, więc ___ parasol, bo znowu wrócisz mokry.', 'weź | zostaw | oddaj'],
  godzina: [
    'Doba ma dwadzieścia cztery ___, a ja potrzebuję trzydziestu.',
    'godziny | minuty | tygodnie',
  ],
  ważny: [
    'Nie wyrzucaj tej umowy, to ___ dokument, będzie nam potrzebny w urzędzie.',
    'ważny | zbędny | niepotrzebny',
  ],
  szkoła: [
    'Od września syn chodzi do ___, do pierwszej klasy, i plecak jest większy od niego.',
    'szkoły | przedszkola | pracy',
  ],
  słuchać: [
    'W tramwaju zakładam słuchawki i ___ muzyki, żeby nie znać cudzych sekretów.',
    'słucham | unikam | nienawidzę',
  ],
  ojciec: ['Mój ___ ma dwóch synów: mnie i młodszego brata.', 'ojciec | wujek | kuzyn'],
  jechać: ['Nie lubię latać, więc do Paryża ___ pociągiem.', 'jadę | lecę | płynę'],
  dziś: ['___ jest piątek, jutro sobota, a w głowie już niedziela.', 'Dziś | Wczoraj | Pojutrze'],
  zdjęcie: ['Uśmiechnijcie się, robię ___! Raz, dwa, trzy!', 'zdjęcie | śniadanie | pranie'],
  oczywiście: [
    '– Czy mogę otworzyć okno? – ___, proszę bardzo, tu naprawdę jest duszno.',
    'Oczywiście | Niestety | Nigdy',
  ],
  pamiętać: [
    'Nie ___, gdzie zaparkowałam, więc chodzę po parkingu i naciskam pilota.',
    'pamiętam | piszę | mówię',
  ],
  pomoc: [
    'Turysta złamał nogę na szlaku, trzeba natychmiast wezwać ___.',
    'pomoc | windę | kelnerkę',
  ],
  niech: [
    '___ pan idzie do dentysty, zanim ząb zacznie boleć jeszcze bardziej.',
    'Niech | Żeby | Gdyby',
  ],
  ile: ['– ___ masz lat? – Siedem i pół, prawie osiem.', 'Ile | Gdzie | Kiedy'],
  wtedy: [
    'W dzieciństwie mieszkałam na wsi. Nie było ___ internetu, a jakoś nikt się nie nudził.',
    'wtedy | jutro | wkrótce',
  ],
  pieniądze: [
    'Wydałam na remont wszystkie ___ i teraz do wypłaty jemy makaron.',
    'pieniądze | narzędzia | meble',
  ],
  szybko: ['Biegnij ___ po chleb, bo za trzy minuty zamykają sklep!', 'szybko | powoli | później'],
};

export const signs: Record<string, Sign> = {
  praca: 'mdi:briefcase-arrow-up-down',
  pani: 'mdi:face-woman-shimmer',
  świat: 'mdi:globe-model',
  wrócić: 'mdi:restore',
  problem: 'mdi:alert-box',
  kobieta: 'mdi:gender-female',
  pisać: 'mdi:grease-pencil',
  zły: 'mdi:robot-angry',
  miasto: 'mdi:city-switch',
  rodzina: 'mdi:human-male-female-child',
  droga: 'mdi:routes-clock',
  zabić: 'mdi:knife-military',
  grać: 'mdi:gamepad-circle',
  godzina: 'mdi:av-timer',
  szkoła: 'mdi:bus-school',
  słuchać: 'mdi:earbuds',
  jechać: 'mdi:bus-side',
  zdjęcie: 'mdi:image',
  pamiętać: 'mdi:reminder',
  pieniądze: 'mdi:wallet-bifold',
};
