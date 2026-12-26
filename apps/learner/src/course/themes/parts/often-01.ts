import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  verb('być', 'быть', 'to be', '*Jestem* rannym ptaszkiem, tylko że nie rano.', {
    like: ['zostać', 'znajdować się', 'stać się', 'istnieć', 'stanowić', 'bądź'],
  }),
  other('nie', 'нет; не', 'no; not', '*Nie*, nie śpię. Sprawdzam, czy kanapa jest wygodna.', {
    like: ['wcale', 'nigdy', 'nic', 'żaden'],
  }),
  other('to', 'это; то', 'this, it, that', '*To* nie bałagan, tylko kolekcja kubków po kawie.', {
    like: ['ten', 'tamten', 'on', 'stawka', 'że', 'który', 'iż', 'ów'],
  }),
  other(
    'w',
    'в, на (где, когда)',
    'in, at; on (a day)',
    'Klucze znalazły się *w* lodówce, obok telefonu.',
    { also: ['we'], like: ['na', 'do', 'w środku', 'o', 'przy', 'za', 'u'] }
  ),
  other(
    'się',
    '-ся (при глаголе)',
    'oneself, each other',
    'Drzwi *się* zacięły, więc profesor wszedł oknem. Do sąsiadów.',
    { like: ['siebie', 'sam', 'nawzajem'] }
  ),
  other('i', 'и', 'and', 'Poproszę kotlet, frytki *i* coś zdrowego, na przykład musztardę.', {
    also: ['oraz'],
    like: ['a', 'też'],
  }),
  other(
    'z',
    'с (с кем, с чем); из',
    'with; from, out of',
    'Herbata *z* miodem, koc i serial: tak wygląda mój maraton.',
    { also: ['ze'], like: ['od', 'bez', 'razem'] }
  ),
  other('na', 'на', 'on, onto; for', 'Kot śpi *na* klawiaturze i już odpisał dwóm klientom.', {
    like: ['w', 'do', 'o', 'dla', 'po', 'od'],
  }),
  other('on', 'он', 'he; it', 'Umyłem samochód i gołębie od razu *go* znalazły.', {
    like: ['ten', 'to', 'ktoś'],
  }),
  other(
    'że',
    'что (союз)',
    'that (joining two clauses)',
    'Budzik mówi, *że* jest siódma, a łóżko ma inne zdanie.',
    { like: ['żeby', 'co', 'czy', 'bo', 'iż', 'to', 'ten', 'który', 'ów'] }
  ),
  other('ten', 'этот', 'this, that', '*Ten* plecak waży tyle co ja, a spakowałam tylko kanapki.', {
    like: ['taki', 'to', 'jakiś', 'który', 'tamten', 'ów', 'że', 'iż'],
  }),
  other(
    'do',
    'до; в, к (куда)',
    'to; until',
    'Idę *do* kuchni tylko popatrzeć na sernik. Z bliska.',
    { like: ['na', 'w', 'dla', 'przed', 'aż', 'o'] }
  ),
  verb(
    'mieć',
    'иметь (у меня есть)',
    'to have',
    '*Mam* dziś godzinę wolnego i plany na cały miesiąc.',
    { like: ['trzymać', 'dostać', 'być', 'posiadać'] }
  ),
  other('ja', 'я', 'I, me', '– Kto zjadł ciasto? – *Ja*. Ktoś musiał sprawdzić, czy jest dobre.'),
  other(
    'co',
    'что (вопрос)',
    'what',
    '– *Co* robisz? – Nic. – Przecież robiłeś to wczoraj. – Nie skończyłem.',
    { like: ['kto', 'jaki', 'że', 'coś', 'który', 'cóż'] }
  ),
  other(
    'o',
    'о, об; в (о часе)',
    'about; at (a time)',
    'Wstaję *o* szóstej, a budzę się koło dziesiątej.',
    { like: ['w', 'na', 'około', 'do', 'przy', 'u'] }
  ),
  other(
    'jak',
    'как',
    'how; like, as',
    'Profesor zapytał mnie, *jak* dojść do dworca. Staliśmy na peronie.',
    { like: ['jaki', 'niż', 'kiedy', 'jako', 'jakby', 'niczym', 'lubić'] }
  ),
  other('a', 'а', 'and, but (setting two things apart)', 'Ja zmywam, *a* zmywarka odpoczywa.', {
    like: ['ale', 'i', 'natomiast', 'oraz', 'lecz'],
  }),
  other('tak', 'да; так', 'yes; so', '*Tak*, słucham. Nie, nie śpię. A która godzina?', {
    like: ['no', 'bardzo', 'taki', 'dobrze', 'oczywiście', 'więc', 'dlatego'],
  }),
  other('ale', 'но', 'but', 'Nie znam się na sztuce, *ale* ta rama jest bardzo solidna.', {
    also: ['lecz'],
    like: ['a', 'jednak', 'chociaż', 'natomiast', 'tylko'],
  }),
  verb('móc', 'мочь', 'can, to be able to', '*Możesz* mówić głośniej? Udaję, że słucham.', {
    like: ['potrafić', 'umieć', 'dać radę', 'wolno', 'puszka'],
  }),
  other(
    'ty',
    'ты',
    'you (one person)',
    '*Ty* wybierasz film, ja wybieram moment, w którym zasnę.',
    { like: ['wy', 'pan', 'pani'] }
  ),
  other(
    'który',
    'который',
    'which; who, that',
    'To jest ten klucz, *który* pasuje do wszystkich drzwi oprócz naszych.',
    { like: ['jaki', 'kto', 'ten', 'co', 'to', 'że', 'iż', 'ów'] }
  ),
  other(
    'za',
    'за; через (о времени)',
    'behind; in (an hour); for',
    '*Za* pięć minut wychodzimy, to znaczy za pół godziny.',
    { like: ['po', 'przez', 'z tyłu', 'dla', 'na', 'poprzez', 'w', 'od'] }
  ),
  other('mój', 'мой', 'my, mine', '*Moja* kawa stygnie, a zebranie dopiero się rozgrzewa.', {
    like: ['swój', 'własny', 'nasz', 'mina', 'kopalnia'],
  }),
  verb(
    'chcieć',
    'хотеть',
    'to want',
    '*Chcę* tylko zobaczyć, co jest w promocji. Taksówkę już zamówiłam.',
    { like: ['potrzebować', 'marzyć', 'woleć', 'lubić'], pair: 'zechcieć' }
  ),
  verb(
    'wiedzieć',
    'знать (факт)',
    'to know (a fact)',
    'Nikt nie *wie*, kto zaprosił wujka, nawet wujek.',
    { like: ['znać', 'umieć', 'rozumieć', 'pamiętać'] }
  ),
  other(
    'po',
    'после; за (сходить за чем-то)',
    'after; for (to fetch)',
    '*Po* urlopie potrzebuję urlopu, najlepiej od razu.',
    { like: ['za', 'potem', 'przez', 'na', 'od', 'dla'] }
  ),
  other(
    'czy',
    'ли; или (в вопросе)',
    'whether, if; or',
    '*Czy* ktoś ma pytania? Tak, słucham. Obiad jest o pierwszej.',
    { like: ['albo', 'lub', 'jeśli', 'że', 'bądź', 'gdyby', 'jeżeli'] }
  ),
  other(
    'od',
    'от; с (какого времени)',
    'from; since, for',
    '*Od* poniedziałku biegam. Dziś jest wtorek i mam wolne.',
    { like: ['z', 'odkąd', 'niż', 'sprzed', 'skoro', 'gdyż', 'na', 'za', 'po', 'dla'] }
  ),
  verb(
    'robić',
    'делать',
    'to do, to make',
    'Co *robisz*, kiedy nic nie robisz, i czy mogę dołączyć?',
    { like: ['pracować', 'działać', 'stworzyć', 'załatwić', 'uczynić', 'popełnić'], pair: 'zrobić' }
  ),
  other(
    'dla',
    'для',
    'for (somebody)',
    'To ciasto jest *dla* gości. My też kiedyś byliśmy gdzieś gośćmi.',
    { like: ['na', 'do', 'za', 'po', 'od'] }
  ),
  other(
    'tylko',
    'только',
    'only, just',
    'Zamknęłam oczy *tylko* na chwilę, a tu już napisy końcowe.',
    {
      also: ['jedynie', 'wyłącznie'],
      like: ['dopiero', 'ale', 'przynajmniej', 'zaledwie', 'jedyny', 'sprawiedliwy', 'tuż'],
    }
  ),
  other(
    'taki',
    'такой',
    'such, like this; so',
    '*Taki* ładny dzień, że szkoda go na sprzątanie. Jutro też będzie ładny.',
    { like: ['ten', 'tak', 'jaki', 'podobny', 'więc', 'dlatego'] }
  ),
  other('my', 'мы', 'we, us', '*My* nie jesteśmy spóźnieni, my robimy wejście.'),
  other(
    'siebie',
    'себя, себе',
    'oneself, each other',
    'Kupiłam *sobie* prezent. Udałam zaskoczoną.',
    { like: ['się', 'sam', 'własny', 'swój', 'nawzajem'] }
  ),
  other('bardzo', 'очень', 'very; very much', '*Bardzo* dziękuję za prezent. Co to jest?', {
    like: ['zbyt', 'dość', 'tak', 'naprawdę', 'dużo'],
  }),
  verb(
    'musieć',
    'быть должным что-то сделать',
    'to have to, must',
    '„*Musimy* już iść”, powiedziała ciocia o ósmej. O jedenastej wciąż stała w przedpokoju.',
    { like: ['powinien', 'mieć', 'trzeba', 'potrzebować'] }
  ),
  noun(
    'człowiek',
    'человек',
    'a person, a human being',
    '*Człowiek* kupuje jedną roślinę, a po roku przeprowadza się dla fikusa.',
    { like: ['osoba', 'ktoś', 'mężczyzna', 'mieszkaniec'] }
  ),
  noun('rok', 'год', 'a year', '*Rok* temu kupiłam karnet na siłownię. Zajrzę tam w przyszłym.', {
    like: ['wiek', 'pora roku'],
  }),
  other(
    'swój',
    'свой',
    'one’s own (my, his, her …)',
    'Pan Rudek pożyczył mi *swój* młotek i co godzinę pyta o jego zdrowie.',
    { like: ['własny', 'mój', 'twój', 'nasz'] }
  ),
  other(
    'przez',
    'через, сквозь; из-за',
    'through, across; because of',
    'Pan Rudek słyszy próbę chóru *przez* trzy ściany i poduszkę.',
    { like: ['za', 'po', 'z powodu', 'poprzez', 'ze względu na'] }
  ),
  other(
    'dobry',
    'хороший; добрый',
    'good; kind',
    '*Dobry* pomysł przychodzi pod prysznicem, bo tam nie ma długopisu.',
    {
      like: [
        'doskonały',
        'życzliwy',
        'grzeczny',
        'odpowiedni',
        'miły',
        'gatunek',
        'rodzaj',
        'typ',
        'dobro',
      ],
    }
  ),
  other('jeśli', 'если', 'if', '*Jeśli* nie odbieram, to albo śpię, albo udaję, że śpię.', {
    also: ['jeżeli'],
    like: ['gdy', 'gdyby', 'kiedy', 'skoro', 'czy', 'jak', 'jeżeli'],
  }),
  verb(
    'mówić',
    'говорить',
    'to speak, to say',
    'Dziadek *mówi*, że nie słyszy, ale słowo „deser” słyszy z ogrodu.',
    { like: ['rozmawiać', 'powiedzieć', 'opowiadać', 'twierdzić'] }
  ),
  noun('czas', 'время', 'time', 'Nie mam *czasu* na sport, ale za autobusem biegam codziennie.', {
    like: ['chwila', 'termin', 'godzina', 'okres', 'pora'],
  }),
  other(
    'coś',
    'что-то, что-нибудь',
    'something, anything',
    '*Coś* stuka w samochodzie. Podgłośniłem radio i po kłopocie.',
    { like: ['ktoś', 'co', 'jakiś', 'cokolwiek'] }
  ),
  other(
    'dobrze',
    'хорошо',
    'well; all right, OK',
    '*Dobrze*, że pytasz. Nie mam pojęcia, ale dobrze, że pytasz.',
    { like: ['dobry', 'tak', 'no', 'ładnie', 'cóż', 'zdrowy'] }
  ),
  verb(
    'powiedzieć',
    'сказать',
    'to say, to tell',
    '*Powiedziałem* sobie: koniec ze słodyczami. Jak zwykle nie słuchałem.',
    { like: ['mówić', 'opowiadać', 'wyjaśnić', 'odpowiedzieć'] }
  ),
  verb(
    'zostać',
    'остаться; стать (кем-то)',
    'to stay; to become',
    '*Zostań* na kolacji, ugotowałam jak dla wojska.',
    { like: ['stać się', 'być', 'czekać', 'przebywać', 'pozostać', 'pobyt'], pair: 'zostawać' }
  ),
  other(
    'wszystko',
    'всё',
    'everything, all',
    'Teodor ma *wszystko* pod kontrolą. Nawet przypadki.',
    { like: ['cały', 'wszyscy', 'każdy', 'coś', 'coraz'] }
  ),
  other('twój', 'твой', 'your, yours', '*Twoja* kolej zmywać. Moja była w zeszłym roku.', {
    like: ['swój', 'wasz', 'własny', 'pański'],
  }),
  other(
    'sam',
    'сам; один, без других',
    'oneself; alone, by oneself',
    'Złożyłem szafę *sam*. Zostały trzy śruby i jedne drzwi.',
    { like: ['samotny', 'jeden', 'siebie', 'własny', 'pewien'] }
  ),
  other(
    'jeden',
    'один (число)',
    'one',
    'Został *jeden* pączek i czterech dobrze wychowanych ludzi.',
    { like: ['sam', 'jedyny', 'pewien', 'pojedynczy'] }
  ),
  other(
    'by',
    'бы',
    'would',
    'Kto *by* pomyślał, że profesor tańczy tango? Na pewno nie profesor.',
    { like: ['żeby', 'gdyby', 'niech'] }
  ),
  noun(
    'pan',
    'господин; вы (мужчине)',
    'Mr, a gentleman; you (to a man)',
    '*Pan* w okularach był pierwszy, a pan w kapeluszu przed nim.',
    { like: ['mężczyzna', 'ty', 'wy', 'gospodarz', 'pani'] }
  ),
  other(
    'tu',
    'тут, здесь; сюда',
    'here',
    '*Tu* miał być basen. Na razie jest dziura i dwie kaczki.',
    { also: ['tutaj'], like: ['tam', 'na miejscu', 'stąd'] }
  ),
  other('bo', 'потому что', 'because', 'Nie biegam rano, *bo* jeszcze śpię. Wieczorem już śpię.', {
    also: ['ponieważ', 'gdyż', 'dlatego że'],
    like: ['skoro', 'z powodu', 'że'],
  }),
  other('teraz', 'сейчас, теперь', 'now', '*Teraz* już wiem, czego nie suszy się w mikrofalówce.', {
    like: ['na razie', 'od razu', 'zaraz', 'natychmiast', 'dziś', 'już'],
  }),
  noun('raz', 'раз', 'once, one time', 'Byłem na nartach *raz*. Góra też mnie pamięta.', {
    like: ['kiedyś', 'jeden', 'skoro'],
  }),
  other('nasz', 'наш', 'our, ours', '*Nasza* drużyna zajęła drugie miejsce. Grały dwie.', {
    like: ['własny', 'mój', 'wspólny', 'swój'],
  }),
  other(
    'więc',
    'поэтому, так что',
    'so',
    'Zapomniałem kluczy, *więc* znam już wszystkich na klatce.',
    { also: ['dlatego', 'zatem'], like: ['czyli', 'bo', 'skoro', 'tak', 'taki'] }
  ),
  other(
    'inny',
    'другой (не такой)',
    'other, different',
    'Na zdjęciu hotel był *inny*. Na zdjęciu był hotel.',
    { like: ['drugi', 'kolejny', 'cudzy', 'różny', 'nowy'] }
  ),
  verb(
    'iść',
    'идти',
    'to go, to walk',
    '*Idę* na pięć minut do sklepu z narzędziami, nie czekajcie z kolacją.',
    {
      like: ['chodzić', 'jechać', 'ruszyć', 'wyjść', 'padać', 'toczyć się', 'spacer'],
      pair: 'pójść',
    }
  ),
  other('nic', 'ничего', 'nothing', '*Nic* nie mówię. Patrzę tylko, jak parkujesz.', {
    like: ['nikt', 'żaden', 'wcale'],
  }),
  verb('myśleć', 'думать', 'to think', '*Myślałam*, że mam wolne. Telefon myślał inaczej.', {
    like: ['uważać', 'zastanowić się', 'sądzić', 'wydawać się'],
    pair: 'pomyśleć',
  }),
  noun('dzień', 'день', 'a day', 'To był ciężki *dzień*. Trwa od pół godziny.', {
    like: ['doba', 'południe', 'data', 'dziennie'],
  }),
  other('kto', 'кто', 'who', '*Kto* ostatni wychodzi, gasi światło i zjada ciastka.', {
    like: ['ktoś', 'który', 'co'],
  }),
  other('kiedy', 'когда', 'when', '– *Kiedy* skończy się remont? – To bardzo ciekawe pytanie.', {
    also: ['gdy'],
    like: ['kiedyś', 'wtedy', 'dopóki', 'odkąd', 'jak', 'jeśli'],
  }),
  verb(
    'dać',
    'дать',
    'to give',
    '*Daliśmy* dzieciom flamastry i pięć minut. Mamy teraz nowe ściany.',
    {
      like: ['podać', 'oddać', 'pożyczyć', 'dostarczyć', 'udzielić', 'sprawić', 'nadać'],
      pair: 'dawać',
    }
  ),
  other(
    'tam',
    'там; туда',
    'there',
    '*Tam*, gdzie kończy się asfalt, zaczyna się skrót profesora.',
    { like: ['tu', 'tędy', 'gdzieś', 'gdzie', 'stąd'] }
  ),
  other(
    'też',
    'тоже',
    'also, too',
    '– Nie umiem gotować. – Ja *też* nie. – To kto zaprosił gości?',
    { also: ['również', 'także'], like: ['nawet', 'jeszcze', 'i', 'oprócz', 'zbyt'] }
  ),
  other('gdzie', 'где; куда', 'where', '– *Gdzie* jest pilot? – Tam, gdzie siedzisz.', {
    like: ['dokąd', 'gdzieś', 'skąd', 'tam'],
  }),
  other('jaki', 'какой', 'what, what kind of', '– *Jaka* jest zupa dnia? – Wczorajsza.', {
    like: ['który', 'co', 'taki', 'jak', 'cóż'],
  }),
  verb('widzieć', 'видеть', 'to see', '*Widzę*, że kuchnia jest czysta. Kto tu nie gotował?', {
    like: ['zauważyć', 'spojrzeć', 'obejrzeć', 'widać', 'obserwować'],
  }),
  other(
    'no',
    'ну; ага (разговорное)',
    'well; yeah',
    '*No* dobrze, jedna partia szachów. Ale tylko do rana.',
    { like: ['tak', 'więc', 'dobrze', 'cóż', 'aha', 'zdrowy'] }
  ),
  noun(
    'życie',
    'жизнь',
    'life',
    'Całe *życie* szukam idealnej poduszki. Niech mi nikt nie przeszkadza.',
    { like: ['wiek', 'istnienie', 'życiowy'] }
  ),
  other(
    'cały',
    'весь, целый',
    'whole, all',
    '*Cały* tydzień czekałam na sobotę, a ona przyszła z odkurzaczem.',
    { like: ['każdy', 'pełny', 'wszystko', 'wszyscy', 'całość'] }
  ),
  other(
    'ktoś',
    'кто-то, кто-нибудь',
    'someone, anyone',
    '*Ktoś* zjadł moje ciasto i zostawił recenzję.',
    { like: ['kto', 'coś', 'jakiś', 'człowiek', 'ktokolwiek'] }
  ),
  other(
    'jakiś',
    'какой-то, какой-нибудь',
    'some, any',
    '*Jakiś* geniusz zapakował nożyczki tak, że bez nożyczek się do nich nie dostaniesz.',
    { like: ['pewien', 'jaki', 'ten', 'ktoś', 'jakikolwiek', 'niektóry', 'któryś'] }
  ),
  other('nowy', 'новый', 'new', '*Nowy* rok, nowe życie, ten sam budzik.', {
    like: ['świeży', 'nowoczesny', 'kolejny', 'następny', 'inny'],
  }),
  verb(
    'chodzić',
    'ходить',
    'to walk, to go (regularly)',
    '*Chodzę* na kurs tańca, a nogi chodzą, gdzie chcą.',
    { like: ['iść', 'jechać', 'wejść', 'spacer'] }
  ),
  other(
    'może',
    'может быть',
    'maybe, perhaps',
    'Nie wyrzucaj tego kabla, *może* się przyda. Tak mówił już dziadek.',
    { also: ['być może'], like: ['chyba', 'prawdopodobnie', 'podobno', 'raczej', 'pewnie'] }
  ),
  verb(
    'prosić',
    'просить',
    'to ask for, to request',
    '*Prosiłem* tylko o sól, a kucharz przyszedł porozmawiać.',
    { like: ['pytać', 'wymagać', 'namówić', 'chcieć', 'prośba'], pair: 'poprosić' }
  ),
  other(
    'każdy',
    'каждый',
    'every, each, everyone',
    '*Każdy* w rodzinie umie zmywać, ale to wielka tajemnica.',
    { like: ['cały', 'wszyscy', 'wszystko'] }
  ),
  noun(
    'miejsce',
    'место',
    'a place, a seat; room',
    'Znalazłam *miejsce* parkingowe. Zostaję tu na zawsze.',
    {
      like: [
        'okolica',
        'stanowisko',
        'punkt',
        'siedzenie',
        'umieścić',
        'siedziba',
        'pokój',
        'sala',
        'pomieszczenie',
      ],
    }
  ),
  other('dwa', 'два, две', 'two', '„*Dwie* minuty”, powiedział hydraulik i zamówił sobie obiad.', {
    like: ['oba', 'drugi', 'para', 'dwójka'],
  }),
  other(
    'gdy',
    'когда (союз, не вопрос)',
    'when, as',
    '*Gdy* tylko usiądę z kawą, wszyscy mają do mnie pytanie.',
    { also: ['kiedy'], like: ['kiedy', 'jeśli', 'jak', 'dopóki', 'odkąd', 'jako'] }
  ),
  noun('dziecko', 'ребёнок', 'a child', '*Dziecko* śpi. Od tej chwili mówimy tylko oczami.', {
    like: ['niemowlę', 'nastolatek', 'wnuk'],
  }),
  other('pierwszy', 'первый', 'first', '*Pierwszy* dzień diety był trudny. Drugiego nie było.', {
    like: ['główny', 'jeden', 'najpierw'],
  }),
  other(
    'wy',
    'вы (несколько человек)',
    'you (several people)',
    '*Wy* już jecie deser, a ja wciąż czytam menu.',
    { like: ['ty', 'pan', 'pani'] }
  ),
  noun(
    'dom',
    'дом',
    'a house, a home',
    'W *domu* wszystko w porządku, tylko kran śpiewa, a dzieci kapią.',
    { like: ['mieszkanie', 'kamienica', 'budynek', 'osiedle', 'rodzinny'] }
  ),
  noun(
    'sprawa',
    'дело, вопрос',
    'a matter, business, an issue',
    '„Mam *sprawę*”, mówi Teodor i wyjmuje segregator.',
    {
      like: [
        'rzecz',
        'problem',
        'pytanie',
        'zadanie',
        'kwestia',
        'interes',
        'robota',
        'biznes',
        'akta',
        'zajęcie',
        'działalność',
        'zależeć',
        'wystawić',
        'wydanie',
      ],
    }
  ),
  other(
    'dlaczego',
    'почему',
    'why',
    'Panie profesorze, *dlaczego* pan niesie rower, zamiast na nim jechać?',
    { also: ['czemu'], like: ['skąd', 'jak', 'czemu', 'ależ'] }
  ),
];

export const gaps: Record<string, Gap> = {
  być: [
    'Nie chcę dziś ___ kierowcą, wolę siedzieć z tyłu i narzekać na trasę.',
    'być | mieć | mówić',
  ],
  nie: [
    '– Dziękuję za pomoc z szafą! – ___ ma za co, polecam się na przyszłość.',
    'Nie | No | Tak',
  ],
  to: ['Co ___ za hałas o piątej rano? W bloku jest cisza nocna.', 'to | tak | taki'],
  w: ['Zobaczymy się ___ środę, bo wtorek mam już cały zajęty.', 'w | na | o'],
  się: ['Z czego ___ śmiejecie? Powiedzcie, ja też chcę.', 'się | już | tam'],
  i: ['Poproszę chleb, masło ___ dwie drożdżówki. Jedna nie dojedzie do domu.', 'i | ale | gdy'],
  z: ['Poproszę herbatę ___ cytryną, ale bez cukru.', 'z | nad | pod'],
  na: ['Czekam już pół godziny ___ autobus, który podobno jeździ co pięć minut.', 'na | o | za'],
  on: ['Zapytałem o drogę pana przy kiosku, ale ___ też był turystą.', 'on | ja | ty'],
  że: ['Cieszę się, ___ już jesteś, bo sama nie otworzę tego słoika.', 'że | czy | żeby'],
  ten: ['Od lat chodzę do ___ samego fryzjera, zmienia się tylko cena.', 'tego | każdego | innego'],
  do: ['Wróciłam ___ domu po telefon, a wyszłam bez ładowarki.', 'do | dla | u'],
  mieć: ['Nie idę dziś na basen, ___ katar i głos jak stary traktor.', 'mam | robię | daję'],
  ja: ['To nie ___ zostawiłam otwarte okno, przecież dopiero wróciłam.', 'ja | ona | nikt'],
  co: ['___ robisz w sobotę? Potrzebuję kogoś z mocnymi rękami i samochodem.', 'Co | Kto | Nikt'],
  o: ['Film zaczyna się ___ ósmej, więc od siódmej szukamy pilota.', 'o | w | na'],
  jak: ['Spałam ___ kamień, nie słyszałam nawet burzy.', 'jak | gdy | niż'],
  a: ['Między dwunastą ___ pierwszą mam przerwę, proszę wtedy nie dzwonić.', 'a | ale | bo'],
  tak: ['Zupa jest ___ gorąca, że na razie jemy ją tylko wzrokiem.', 'tak | bardzo | zbyt'],
  ale: ['Hotel był nie tylko drogi, ___ także zimny i bez windy.', 'ale | że | aż'],
  móc: ['Bardzo chcę przyjść, ale nie ___, siedzę w pracy do dziewiątej.', 'mogę | umiem | lubię'],
  ty: ['Ja gotuję, a ___ zmywasz. Umowa to umowa, patelnia też się liczy.', 'ty | on | ona'],
  który: ['Szukam fryzjera, ___ nie rozmawia ze mną o pogodzie.', 'który | kto | czyj'],
  za: ['Pociąg odjeżdża ___ pięć minut, a my jeszcze szukamy peronu.', 'za | przez | pod'],
  mój: ['Oddaj, to ___ kanapka! Zrobiłem ją sobie dziś rano.', 'moja | twoja | cudza'],
  chcieć: [
    'Znowu ziewam, tak mi się ___ spać, a jest dopiero dziewiąta rano.',
    'chce | wydaje | zdaje',
  ],
  wiedzieć: [
    'Nie ___, o której wrócę, bo zebranie prowadzi ktoś, kto lubi mówić.',
    'wiem | znam | umiem',
  ],
  po: ['Wyskoczę tylko ___ mleko i za pięć minut wrócę z całą torbą.', 'po | za | nad'],
  czy: ['Kelner pyta, ___ nam smakuje, a my wszyscy mamy pełne usta.', 'czy | że | niż'],
  od: [
    'Mieszkam tu ___ dwóch lat i wciąż nie wiem, co robi ten włącznik w korytarzu.',
    'od | do | dla',
  ],
  robić: ['Po pracy ___ zakupy, bo w lodówce została tylko musztarda.', 'robię | gotuję | piszę'],
  dla: ['Bieganie jest dobre ___ zdrowia, więc patrzę na biegaczy z podziwem.', 'dla | do | od'],
  tylko: ['To nie sól, ___ cukier. Zupa będzie dziś ciekawa.', 'tylko | albo | oraz'],
  taki: [
    'Zrobił się ___ korek, że kierowcy zaczęli wymieniać się przepisami.',
    'taki | każdy | żaden',
  ],
  my: ['Sąsiedzi mają windę, a ___ mamy za to mocne nogi.', 'my | wy | oni'],
  siebie: ['Nie bierz tego do ___, szef krzyczy nawet na drukarkę.', 'siebie | ciebie | mnie'],
  bardzo: ['Dziękuję ___ za pomoc, sama nosiłabym te kartony do północy.', 'bardzo | zbyt | coraz'],
  musieć: [
    'Nikt nie ma na to ochoty, ale ___ nieść pralkę na czwarte piętro, bo winda nie działa.',
    'musimy | wolimy | lubimy',
  ],
  człowiek: [
    'Koncert był piękny, ale w kolejce do jedynej toalety stało tysiąc ___.',
    'ludzi | biletów | plakatów',
  ],
  rok: [
    '___ ma trzysta sześćdziesiąt pięć dni, a urlopu tylko dwadzieścia sześć.',
    'Rok | Miesiąc | Tydzień',
  ],
  swój: [
    'Dziecko nie chciało czapki i w końcu postawiło na ___. Idzie w kasku.',
    'swoim | moim | naszym',
  ],
  przez: [
    'Przechodzimy ___ ulicę tylko na zielonym, nawet gdy nic nie jedzie.',
    'przez | przed | ponad',
  ],
  dobry: [
    'Ta pizzeria jest naprawdę ___, w sobotę nie ma szans na wolny stolik.',
    'dobra | pusta | brudna',
  ],
  jeśli: ['Zadzwoń, ___ się zgubisz. Ja też nie wiem, gdzie to jest.', 'jeśli | chociaż | żeby'],
  mówić: ['Nie ___ tak szybko, uczę się polskiego dopiero od maja.', 'mów | jedz | biegnij'],
  czas: ['Najwyższy ___ iść spać, jest druga w nocy.', 'czas | szczyt | wzrost'],
  coś: ['Zjedz ___ ciepłego, na dworze jest minus dziesięć.', 'coś | to | wszystko'],
  dobrze: ['Egzamin poszedł mi ___, nie zrobiłem ani jednego błędu.', 'dobrze | źle | średnio'],
  powiedzieć: [
    'Czy może mi pani ___, gdzie są przymierzalnie?',
    'powiedzieć | zapytać | posłuchać',
  ],
  zostać: [
    'Idźcie beze mnie, ja ___ w domu. Ktoś musi pilnować ciasta w piekarniku.',
    'zostaję | wychodzę | wracam',
  ],
  wszystko: ['Nie martw się, ___ będzie dobrze. Najwyżej zamówimy pizzę.', 'wszystko | nic | ktoś'],
  twój: ['Ten kubek jest ___, przecież masz na nim swoje imię.', 'twój | mój | nasz'],
  sam: [
    'Nie pomagaj córce, chce zapiąć kurtkę ___. Zdążymy na drugi seans.',
    'sama | każda | inna',
  ],
  jeden: [
    'Człowiek ma dwie ręce i tylko ___ głowę, więc może czegoś zapomnieć.',
    'jedną | drugą | żadną',
  ],
  by: ['Co ___ tu zjeść, żeby się nie ruszać z kanapy?', 'by | się | czy'],
  pan: ['Przepraszam, czy ___ też czeka na windę, czy tylko tu stoi?', 'pan | ty | ja'],
  tu: ['Siadaj ___, koło mnie, a nie tam pod oknem.', 'tu | nigdzie | wszędzie'],
  bo: ['Weź sweter, ___ w kinie zawsze jest zimno.', 'bo | więc | ani'],
  teraz: ['Oddzwonię później, ___ prowadzę samochód.', 'teraz | wczoraj | kiedyś'],
  raz: [
    'Po ___ pierwszy przyszłam na zebranie przed szefem i nie wiem, co ze sobą zrobić.',
    'raz | czas | dzień',
  ],
  nasz: [
    'Wysiadajmy, to nie ___ pociąg! My jedziemy do Gdańska, a ten do Szczecina.',
    'nasz | wasz | czyjś',
  ],
  więc: ['Skończyło się mleko, ___ dziś pijemy czarną kawę.', 'więc | bo | ani'],
  inny: ['Ten klucz nie pasuje, daj mi jakiś ___.', 'inny | żaden | czyjś'],
  iść: ['Autobus się zepsuł, więc ___ do domu pieszo.', 'idę | jadę | płynę'],
  nic: ['Zgasło światło i ___ nie widać. Kto ma świeczki?', 'nic | wszystko | ktoś'],
  myśleć: [
    'Proszę mnie nie poganiać, ___ nad następnym ruchem. To szachy, nie wyścigi.',
    'myślę | patrzę | czekam',
  ],
  dzień: [
    'Luty ma dwadzieścia osiem ___, a rachunki jak w każdym miesiącu.',
    'dni | godzin | tygodni',
  ],
  kto: ['– ___ przyszedł? – Babcia. Ma trzy siatki i pyta, czy coś jedliśmy.', 'Kto | Co | Jaki'],
  kiedy: ['– ___ wracacie z urlopu? – W niedzielę wieczorem.', 'Kiedy | Skąd | Dlaczego'],
  dać: ['___ mi znać, kiedy dojedziesz na miejsce.', 'Daj | Weź | Miej'],
  tam: ['Połóż to nie tu, tylko ___, na tamtej półce.', 'tam | wtedy | nigdy'],
  też: ['– Jestem głodna. – Ja ___, chodźmy na pierogi.', 'też | wcale | coraz'],
  gdzie: ['– ___ są moje okulary? – Na pana nosie, panie profesorze.', 'Gdzie | Kiedy | Dlaczego'],
  jaki: [
    '– ___ jest twój nowy szef? – Spokojny i punktualny, ale mówi tylko o bieganiu.',
    'Jaki | Który | Czyj',
  ],
  widzieć: [
    'Zapal światło, nie ___, gdzie stoi ten fotel. Au, już wiem.',
    'widzę | słyszę | liczę',
  ],
  no: ['___ nareszcie! Myślałam, że zupa wystygnie, zanim przyjdziesz.', 'No | Lub | Niech'],
  życie: [
    '– Skoczysz ze spadochronem? – Nigdy w ___! Boję się nawet drabiny.',
    'życiu | roku | czasie',
  ],
  cały: ['W kinie ktoś ___ czas szeleścił, od reklam do napisów.', 'cały | każdy | nowy'],
  ktoś: ['Czy jest tu ___, kto umie zakręcić wodę? Szybko!', 'ktoś | coś | nic'],
  jakiś: ['Dzwonił ___ pan, nie znam go i nie podał nazwiska.', 'jakiś | znajomy | ulubiony'],
  nowy: ['Stary telefon wpadł mi do zupy, muszę kupić ___.', 'nowy | zepsuty | mokry'],
  chodzić: ['Kto znowu ___ w butach po czystym dywanie?', 'chodzi | śpi | leży'],
  może: ['Nie wiem, kto dzwonił do drzwi, ___ listonosz.', 'może | wcale | dopiero'],
  prosić: ['Dzień dobry, ___ dwie bułki. Zapłacę kartą.', 'poproszę | sprzedam | pożyczę'],
  każdy: ['Prezent dostał ___ gość, nikt nie wyszedł z pustymi rękami.', 'każdy | jeden | jakiś'],
  miejsce: ['W walizce nie ma już ___, buty pojadą na nogach.', 'miejsca | czasu | ochoty'],
  dwa: ['Zwykły rower ma ___ koła. Mój od wczoraj ma jedno.', 'dwa | trzy | cztery'],
  gdy: ['Telefon dzwoni zawsze wtedy, ___ mam mokre ręce.', 'gdy | aż | lub'],
  dziecko: [
    'Nasze ___ ma dopiero dwa lata, a już samo je zupę. Ściany też jedzą.',
    'dziecko | małżeństwo | mieszkanie',
  ],
  pierwszy: [
    'Styczeń to ___ miesiąc roku, ale portfel czuje jeszcze grudzień.',
    'pierwszy | drugi | trzeci',
  ],
  wy: ['Idźcie pierwsi, bo ___ znacie drogę, a ja tylko udaję.', 'wy | my | oni'],
  dom: ['Kupili stary ___ z czterema pokojami i ogrodem.', 'dom | garaż | namiot'],
  sprawa: ['To nie twoja ___, ile wydaję na kwiaty.', 'sprawa | strona | cena'],
  dlaczego: ['– ___ nie śpisz? – Bo za ścianą ktoś ćwiczy na trąbce.', 'Dlaczego | Kiedy | Gdzie'],
};

export const signs: Record<string, Sign> = {
  mówić: 'mdi:message-processing',
  czas: 'mdi:clock',
  powiedzieć: 'mdi:tooltip-text',
  pan: 'mdi:face-man-profile',
  iść: 'mdi:hiking',
  dzień: 'mdi:sun-clock',
  dać: 'mdi:offer',
  chodzić: 'mdi:stairs',
  miejsce: 'mdi:map-marker-circle',
  dziecko: 'mdi:car-child-seat',
};
