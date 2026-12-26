import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  other(
    'dziennie',
    'в день, ежедневно',
    'a day, daily',
    'Teodor wypija *dziennie* osiem szklanek wody i ma to rozpisane w tabelce.',
    { like: ['codziennie', 'dzień', 'dziennik', 'codzienny'] }
  ),
  noun(
    'ćwiczenie',
    'упражнение; тренировка',
    'an exercise, a drill',
    'To *ćwiczenie* na plecy jest proste: trzeba tylko wstać z kanapy.',
    { like: ['trening', 'zadanie', 'wiertarka', 'wiercić', 'ćwiczyć'] }
  ),
  other(
    'jednakże',
    'однако же (книжн.)',
    'however, nevertheless',
    'Regulamin pozwala trzymać rower na klatce, *jednakże* nie na trzecim schodku.',
    { like: ['jednak', 'natomiast', 'mimo to'] }
  ),
  verb(
    'otoczyć',
    'окружить',
    'to surround',
    'Dziennikarze *otoczyli* mistrzynię, a ona chciała tylko do toalety.',
    { pair: 'otaczać' }
  ),
  noun(
    'środa',
    'среда (день недели)',
    'Wednesday',
    'W *środę* mam wolne, więc nastawiam budzik tylko z przyzwyczajenia.'
  ),
  verb(
    'rozważyć',
    'взвесить (все за и против)',
    'to consider, to weigh up',
    'Muszę *rozważyć* wszystkie za i przeciw, zanim kupię czwarty czajnik.',
    { like: ['zastanowić się', 'ocenić', 'uważać', 'uznać'], pair: 'rozważać' }
  ),
  noun(
    'kuzyn',
    'двоюродный брат',
    'a (male) cousin',
    'Mój *kuzyn* wpada tylko na chwilę, a potem pyta, gdzie jest druga poduszka.'
  ),
  noun(
    'blok',
    'многоквартирный дом; блок',
    'a block of flats, a block',
    'W naszym *bloku* każdy wie, kto smaży rybę i o której.',
    { like: ['kamienica', 'zablokować'] }
  ),
  noun(
    'idea',
    'идея (замысел, идеал)',
    'an idea, an ideal',
    '*Idea* była piękna: jeden wspólny grill dla całego osiedla i żadnych kłótni o węgiel.',
    { like: ['pomysł', 'pojęcie', 'idealny'] }
  ),
  verb(
    'gwarantować',
    'гарантировать',
    'to guarantee',
    'Kucharz *gwarantuje*, że zupa jest świeża, bo jeszcze wczoraj była kurczakiem i marchewką.',
    { like: ['obiecać', 'gwarancja'], pair: 'zagwarantować' }
  ),
  noun(
    'krzyż',
    'крест; поясница',
    'a cross, the lower back',
    'Zielony *krzyż* nad drzwiami oznacza aptekę. Ta na rogu jest czynna do północy.',
    { like: ['przejść', 'przekroczyć'] }
  ),
  noun(
    'departament',
    'департамент, управление',
    'a department (in a ministry)',
    'Pismo krąży po *departamentach* tak długo, że nie ma już na nim miejsca na pieczątki.',
    { like: ['zarządzanie'] }
  ),
  noun(
    'czyn',
    'поступок, деяние',
    'a deed, an act',
    'Oddać ostatni kawałek sernika to *czyn*, o którym rodzina mówi latami.',
    { like: ['akt', 'postępować'] }
  ),
  noun(
    'ciężarówka',
    'грузовик, фура',
    'a lorry, a truck',
    'Przed klatką stanęła *ciężarówka* z kanapą, a w windzie mieszczą się tylko poduszki.',
    { also: ['tir'] }
  ),
  noun('głód', 'голод', 'hunger', 'O północy budzi mnie *głód*, a lodówka udaje, że nic nie wie.'),
  other(
    'bezpośredni',
    'прямой, непосредственный',
    'direct, straightforward',
    'Do Zakopanego mamy *bezpośredni* pociąg, więc nikt nie zgubi walizki na przesiadce.',
    { like: ['szczery', 'prosty', 'kierować'] }
  ),
  noun(
    'stowarzyszenie',
    'объединение, ассоциация',
    'an association, a society',
    'Nasze *stowarzyszenie* miłośników ciszy spotyka się raz w miesiącu i głośno się kłóci.',
    { like: ['społeczeństwo'] }
  ),
  noun(
    'terrorysta',
    'террорист',
    'a terrorist',
    'W tym filmie *terrorysta* porywa samolot, a pilot zachowuje zimną krew.'
  ),
  noun('śnieg', 'снег', 'snow', 'Spadł pierwszy *śnieg* i całe miasto zdziwiło się jak co roku.', {
    like: ['padać'],
  }),
  noun(
    'siedziba',
    'штаб-квартира, местонахождение',
    'headquarters, a seat',
    'Nowa *siedziba* firmy ma szklane ściany i jeden działający ekspres.',
    { like: ['miejsce', 'siedzenie'] }
  ),
  noun(
    'rasa',
    'порода; раса',
    'a breed, a race',
    'Jakiej *rasy* jest ten pies? Z tyłu jamnik, z przodu niespodzianka.',
    { like: ['gatunek', 'pędzić', 'wyścig'] }
  ),
  other('nisko', 'низко', 'low', 'Jaskółki latają *nisko*, więc babcia już zbiera pranie.', {
    like: ['niski'],
  }),
  noun(
    'zestaw',
    'набор, комплект',
    'a set, a kit',
    'W pudełku jest *zestaw* do naprawy roweru: łatki, klej i numer do mechanika.',
    { like: ['kolekcja', 'rekrutacja', 'sprzęt', 'zadać', 'zajść', 'wyznaczyć'] }
  ),
  verb(
    'poruszać się',
    'передвигаться, двигаться',
    'to move about, to get around',
    'Po mieście *poruszam się* rowerem, a zimą głównie narzekając.'
  ),
  verb(
    'studiować',
    'учиться в вузе',
    'to study at university',
    'Dzejson *studiuje* zaocznie dietetykę i na zajęcia przychodzi z białkiem w słoiku.'
  ),
  noun(
    'pisanie',
    'писание, письмо (процесс)',
    'writing',
    'Do *pisania* pracy siadam zawsze po sprzątaniu. Praca ma jedno zdanie, a mieszkanie lśni.',
    { like: ['list', 'pismo'] }
  ),
  noun(
    'rewolucja',
    'революция',
    'a revolution',
    'Nowy odkurzacz to w naszym domu *rewolucja*: nawet Teodor się uśmiechnął.'
  ),
  noun(
    'mail',
    'имейл, электронное письмо',
    'an email',
    'Wysłałam *maila* o piątej rano, żeby szef widział, że nie śpię.',
    { also: ['e-mail', 'wiadomość'], like: ['wiadomość'] }
  ),
  noun(
    'utrata',
    'потеря, утрата',
    'loss',
    '*Utrata* pilota do telewizora oznacza trzy godziny jednego kanału.',
    { like: ['strata'] }
  ),
  noun(
    'przewaga',
    'перевес, преимущество',
    'an advantage, a lead',
    'Nasza drużyna miała dużą *przewagę* aż do początku meczu.',
    { like: ['zaleta', 'korzyść', 'smycz', 'prowadzić', 'prowadzenie'] }
  ),
  noun(
    'koszula',
    'рубашка, сорочка',
    'a shirt',
    'Biała *koszula* i sos pomidorowy zawsze się jakoś znajdą.'
  ),
  other(
    'godny',
    'достойный',
    'worthy',
    'To *godny* przeciwnik: w szachy gra słabo, ale potrafi czekać.'
  ),
  other(
    'delikatny',
    'нежный, деликатный',
    'delicate, gentle',
    'Ten sweter jest tak *delikatny*, że pralka patrzy na niego ze strachem.',
    { like: ['miękki', 'kruchy', 'wrażliwy'] }
  ),
  other(
    'genialny',
    'гениальный',
    'brilliant, of genius',
    'Miałem *genialny* pomysł w nocy, a rano zostało z niego słowo „łyżka”.',
    { like: ['doskonały', 'zdolny'] }
  ),
  noun(
    'medal',
    'медаль',
    'a medal',
    'Za umycie okien przed świętami należy mi się *medal* i kawa.'
  ),
  noun(
    'oskarżenie',
    'обвинение',
    'an accusation, a charge',
    '*Oskarżenie* o zjedzenie sernika odrzucam, choć mam okruchy na swetrze.',
    { like: ['ładować', 'ładunek'] }
  ),
  noun(
    'telewizor',
    'телевизор',
    'a television set',
    '*Telewizor* gra, pan Rudek śpi, ale spróbuj tylko zmienić kanał.'
  ),
  verb(
    'urodzić',
    'родить',
    'to give birth to',
    'Siostra *urodziła* córkę i od tej pory nikt w rodzinie nie śpi.',
    { pair: 'rodzić' }
  ),
  noun(
    'spojrzenie',
    'взгляд',
    'a look, a glance',
    'Jedno *spojrzenie* Szarlotki i ręka sama odkłada drugą babeczkę.',
    { like: ['wzrok', 'pogląd', 'wyglądać', 'patrzeć'] }
  ),
  noun(
    'korekta',
    'корректура, поправка',
    'proofreading, a correction',
    'Po *korekcie* z mojego listu zostały przecinki i „pozdrawiam”.'
  ),
  noun(
    'platforma',
    'платформа (помост, сервис)',
    'a platform',
    'Nowa *platforma* do nauki wita mnie codziennie i liczy, ile dni mnie nie było.',
    { like: ['peron'] }
  ),
  noun(
    'ministerstwo',
    'министерство',
    'a ministry',
    '*Ministerstwo* obiecało prostsze formularze i opublikowało instrukcję na czterdzieści stron.'
  ),
  noun(
    'domek',
    'домик',
    'a little house, a cabin',
    'Wynajęliśmy *domek* nad jeziorem, z widokiem na inne domki.'
  ),
  other(
    'odnośnie',
    'относительно, по поводу (офиц.)',
    'regarding, concerning',
    'Mam pytanie *odnośnie* do urlopu: czy można go wziąć do emerytury?',
    { also: ['w sprawie'], like: ['dotyczyć'] }
  ),
  other(
    'aktywny',
    'активный, деятельный',
    'active',
    'Dzejson jest tak *aktywny*, że robi przysiady nawet przy myciu głowy klientom.',
    { also: ['czynny'] }
  ),
  verb(
    'zabronić',
    'запретить',
    'to forbid, to ban',
    'Lekarz *zabronił* mi dźwigać, więc zakupy niesie kot. Na razie bez efektu.',
    { also: ['zakazać'], like: ['zakaz', 'zakazać'], pair: 'zabraniać' }
  ),
  other('nudny', 'скучный', 'boring', 'Film był tak *nudny*, że nawet popcorn zasnął w misce.'),
  noun(
    'cierpienie',
    'страдание',
    'suffering',
    'Nasze *cierpienie* na siłowni trwało godzinę, a Dzejson nazwał je rozgrzewką.',
    { like: ['ból'] }
  ),
  noun(
    'poznanie',
    'познание; знакомство',
    'getting to know, cognition',
    '*Poznanie* sąsiadów zajęło mi rok, a ich psa trzy sekundy.',
    { like: ['znajomość'] }
  ),
  verb(
    'wołać',
    'звать (голосом), кричать',
    'to call, to shout for',
    'Mama *woła* na obiad trzeci raz i za czwartym idzie po kabel od internetu.',
    { like: ['krzyczeć', 'połączenie', 'dzwonić', 'nazwać', 'wezwanie'], pair: 'zawołać' }
  ),
  noun(
    'obrońca',
    'защитник; адвокат',
    'a defender, a defence lawyer',
    'Nasz *obrońca* stoi pod bramką i z kimś rozmawia przez płot.',
    { like: ['prawnik'] }
  ),
  verb(
    'towarzyszyć',
    'сопровождать, составлять компанию',
    'to accompany',
    'Kiedy gotuję, pies wiernie mi *towarzyszy*, na wypadek gdyby coś spadło.'
  ),
  verb(
    'wpuścić',
    'впустить',
    'to let in',
    'Nie *wpuszczę* cię do kuchni, dopóki nie umyjesz rąk i nie oddasz łyżki.',
    { like: ['przepuścić'], pair: 'wpuszczać' }
  ),
  other(
    'niezależny',
    'независимый',
    'independent',
    'Kot jest *niezależny*: sam decyduje, kiedy mam mu służyć.'
  ),
  noun(
    'pasażer',
    'пассажир',
    'a passenger',
    'Jeden *pasażer* wsiadł z drabiną i teraz cały tramwaj stoi inaczej.'
  ),
  noun(
    'reguła',
    'правило, закономерность',
    'a rule, the norm',
    '*Reguła* jest prosta: kto ostatni zjadł chleb, ten idzie do sklepu.',
    { also: ['zasada'], like: ['zasada', 'przepis', 'rządzić'] }
  ),
  noun(
    'wyjaśnienie',
    'объяснение',
    'an explanation',
    'Czekam na *wyjaśnienie*, dlaczego w lodówce stoi pilot.',
    { like: ['tłumaczenie'] }
  ),
  noun(
    'salon',
    'гостиная; салон',
    'a living room, a salon',
    'W *salonie* stoi kanapa, na której wolno leżeć wszystkim poza psem, więc śpi tam pies.'
  ),
  noun(
    'miasteczko',
    'городок',
    'a small town',
    'W naszym *miasteczku* wiadomość o nowej pizzerii dotarła szybciej niż sama pizza.'
  ),
  verb(
    'różnić się',
    'отличаться',
    'to differ',
    'Bliźniaki *różnią się* tylko tym, że jeden zawsze wie, gdzie jest drugi.'
  ),
  noun(
    'odbiór',
    'получение, забор; приём',
    'collection, reception',
    '*Odbiór* paczki zajmuje minutę, a szukanie kodu w telefonie kwadrans.',
    {
      like: [
        'zasięg',
        'wizyta',
        'technika',
        'zdobycie',
        'kolekcja',
        'zbiórka',
        'zbiór',
        'przyjęcie',
      ],
    }
  ),
  noun(
    'wtorek',
    'вторник',
    'Tuesday',
    'We *wtorek* wszystko idzie dobrze, pewnie dlatego, że to nie poniedziałek.'
  ),
  noun(
    'dama',
    'дама',
    'a lady',
    'Babcia chodzi na targ w kapeluszu i rękawiczkach jak prawdziwa *dama*, a targuje się jak nikt.'
  ),
  other(
    'byle',
    'лишь бы; кое-как',
    'just so long as, any old',
    'Zjem wszystko, *byle* szybko i byle nie brukselkę.'
  ),
  noun(
    'struktura',
    'структура, строение',
    'a structure, a make-up',
    '*Struktura* naszej rodziny jest prosta: babcia rządzi, reszta udaje, że nie.',
    { like: ['budowa', 'skład'] }
  ),
  other(
    'dotąd',
    'до сих пор; досюда',
    'so far, up to now',
    '*Dotąd* wszystkie moje rośliny przeżyły, ale mam je od wczoraj.',
    { like: ['jeszcze', 'na razie'] }
  ),
  other(
    'wyborczy',
    'избирательный, предвыборный',
    'electoral, election',
    'Lokal *wyborczy* mieści się w szkole, więc dorośli znowu boją się sali gimnastycznej.',
    { like: ['wybory'] }
  ),
  verb(
    'wykluczyć',
    'исключить (вариант, человека)',
    'to rule out, to exclude',
    'Nie *wykluczam*, że to ja zjadłem ciasto, ale dowody wskazują na psa.',
    { pair: 'wykluczać' }
  ),
  verb(
    'pozbawić',
    'лишить',
    'to deprive, to strip of',
    'Nocny koncert sąsiadki *pozbawił* mnie snu i wiary w soprany.'
  ),
  noun(
    'strategia',
    'стратегия, план действий',
    'a strategy',
    'Moja *strategia* na święta: jeść wolno i długo.',
    { like: ['plan'] }
  ),
  noun(
    'republika',
    'республика',
    'a republic',
    'Profesor tak długo mówił o *republice* rzymskiej, że ostygła mu zupa.'
  ),
  other(
    'dodatkowo',
    'дополнительно, вдобавок',
    'additionally, on top of that',
    'Przesyłka kosztuje *dodatkowo* dwanaście złotych, a paczka waży tyle co list.',
    { like: ['poza tym'] }
  ),
  noun(
    'ludzkość',
    'человечество',
    'humankind',
    '*Ludzkość* poleciała na Księżyc, a kołdrę w poszwę nadal wkładamy we dwoje i z instrukcją.',
    { like: ['społeczeństwo'] }
  ),
  other(
    'spod',
    'из-под',
    'from under',
    'Kot wyszedł *spod* łóżka z miną, jakby to my go tam schowaliśmy.',
    { like: ['sprzed'] }
  ),
  noun(
    'galeria',
    'галерея; торговый центр',
    'a gallery, a shopping centre',
    'Poszliśmy do *galerii* po skarpetki i wróciliśmy z mikserem.'
  ),
  other(
    'wieczny',
    'вечный',
    'eternal, everlasting',
    '*Wieczny* student to ktoś, kto zna wszystkie zniżki, ale nie zna ani jednego terminu.'
  ),
  noun(
    'założenie',
    'исходная посылка; основание (фирмы)',
    'an assumption, a founding',
    'Plan miał jedno *założenie*: że dzieci będą spać do ósmej.'
  ),
  noun('miliard', 'миллиард', 'a billion', 'Gdybym miał *miliard*, kupiłbym ciszę w całym bloku.'),
  noun(
    'podział',
    'раздел, деление, распределение',
    'a division, a split',
    '*Podział* obowiązków w domu: ja gotuję, on zmywa, pies sprząta okruchy.',
    { like: ['dział'] }
  ),
  noun(
    'miara',
    'мера, мерка',
    'a measure, a measurement',
    'Krawiec zdjął ze mnie *miarę* i długo milczał.',
    { like: ['rozmiar', 'zmierzyć'] }
  ),
  noun(
    'papieros',
    'сигарета',
    'a cigarette',
    'Na przystanku obowiązuje zakaz palenia, więc *papieros* musi poczekać w paczce.'
  ),
  other(
    'zaledwie',
    'всего лишь; едва',
    'merely, only',
    'Sprzątałem *zaledwie* godzinę, a czuję się, jakbym przeniósł dom.',
    { also: ['tylko', 'ledwie'], like: ['tylko', 'dopiero', 'jedyny', 'jedynie'] }
  ),
  noun(
    'kółko',
    'кружок, колечко; колесо',
    'a small circle, a little wheel',
    'Zaznaczyłem datę w kalendarzu czerwonym *kółkiem* i zapomniałem, po co.',
    { like: ['koło'] }
  ),
  other(
    'cudownie',
    'чудесно',
    'wonderfully',
    'Po tygodniu na wsi śpię *cudownie*, tylko kogut ma inne zdanie.',
    { also: ['wspaniale'] }
  ),
  verb(
    'ominąć',
    'обойти, миновать; пропустить',
    'to go round, to miss out',
    'Kto wychodzi z imprezy o dziewiątej, tego *ominie* tort.',
    { like: ['unikać', 'minąć', 'ominie mnie', 'opuścić', 'przegapić'], pair: 'omijać' }
  ),
  noun(
    'młodzież',
    'молодёжь',
    'young people, youth',
    'Latem nad jeziorem jest pełno *młodzieży*, gitar i komarów.',
    { like: ['nastolatek', 'młodość'] }
  ),
];

export const gaps: Record<string, Gap> = {
  dziennie: [
    'Piję trzy kawy ___, więc w tydzień wychodzi ich dwadzieścia jeden.',
    'dziennie | rocznie | miesięcznie',
  ],
  ćwiczenie: [
    'W podręczniku na stronie dziesiątej jest ___ z luką do wypełnienia.',
    'ćwiczenie | zdjęcie | ogłoszenie',
  ],
  jednakże: [
    'Oferta jest ciekawa, ___ nie możemy jej przyjąć z powodu ceny.',
    'jednakże | więc | czyli',
  ],
  otoczyć: [
    'Chcemy ___ ogródek płotem, żeby pies sąsiadów nie wchodził na grządki.',
    'otoczyć | przekopać | podlać',
  ],
  środa: ['Dziś wtorek, a paczka przyjdzie jutro, czyli w ___.', 'środę | piątek | sobotę'],
  rozważyć: [
    'Proszę spokojnie ___ naszą ofertę i dać znać do piątku.',
    'rozważyć | przegapić | wymyślić',
  ],
  kuzyn: ['Syn mojej cioci to mój ___.', 'kuzyn | wujek | dziadek'],
  blok: ['Mieszkam w ___ z wielkiej płyty, na dziesiątym piętrze.', 'bloku | domku | namiocie'],
  idea: [
    'Sama ___ ogródka na dachu jest świetna, gorzej z noszeniem tam ziemi po schodach.',
    'idea | pogoda | winda',
  ],
  gwarantować: [
    'Producent ___, że zegarek nie przepuści wody, a jeśli przepuści, wymieni go za darmo.',
    'gwarantuje | narzeka | zapomina',
  ],
  krzyż: [
    'Na szczycie Giewontu stoi wysoki metalowy ___, który widać z Zakopanego.',
    'krzyż | basen | parking',
  ],
  departament: [
    'W Ministerstwie Finansów jest osobny ___, który zajmuje się tylko podatkiem VAT.',
    'departament | formularz | korytarz',
  ],
  czyn: ['Dość już obietnic, pora przejść od słów do ___.', 'czynów | zdań | plotek'],
  ciężarówka: [
    'Piętnaście ton piasku przywiozła nam wielka ___.',
    'ciężarówka | hulajnoga | taksówka',
  ],
  głód: ['Od rana nic nie jadłem i teraz czuję wilczy ___.', 'głód | strach | wstyd'],
  bezpośredni: [
    'Nie musimy się przesiadać, z Warszawy do Gdyni jest ___ pociąg.',
    'bezpośredni | opóźniony | zatłoczony',
  ],
  stowarzyszenie: [
    'Właściciele działek założyli ___, żeby razem walczyć o asfalt na drodze.',
    'stowarzyszenie | schronisko | wypracowanie',
  ],
  terrorysta: [
    'Kogoś, kto używa przemocy, żeby zastraszyć ludzi i coś wymusić, nazywamy ___.',
    'terrorystą | świadkiem | kłamcą',
  ],
  śnieg: ['W nocy spadł ___ i rano dzieci od razu poszły lepić bałwana.', 'śnieg | deszcz | grad'],
  siedziba: [
    'Główna ___ firmy mieści się w Krakowie, a sklepy są w całej Polsce.',
    'siedziba | szefowa | reklama',
  ],
  rasa: ['Owczarek niemiecki to popularna ___ psów.', 'rasa | wada | sierść'],
  nisko: [
    'Samolot leciał tak ___, że widać było okna i numery na skrzydle.',
    'nisko | wysoko | daleko',
  ],
  zestaw: [
    'Dostałem w prezencie ___ garnków: trzy duże, dwa małe i patelnię.',
    'zestaw | przepis | rachunek',
  ],
  'poruszać się': [
    'Po operacji kolana dziadek ___ o kulach.',
    'porusza się | czesze się | przegląda się',
  ],
  studiować: [
    'Moja siostra ___ medycynę na uniwersytecie, jest już na trzecim roku.',
    'studiuje | leczy | sprzedaje',
  ],
  pisanie: [
    'Od ___ długopisem przez trzy godziny boli mnie ręka.',
    'pisania | czytania | mówienia',
  ],
  rewolucja: [
    'W osiemnastym wieku we Francji wybuchła ___, o której uczymy się w szkole.',
    'rewolucja | powódź | wichura',
  ],
  mail: [
    'Sprawdź skrzynkę, przed chwilą wysłałem ci ___ z załącznikiem.',
    'maila | paczkę | przelew',
  ],
  utrata: [
    'Nagła ___ pracy zmusiła go do szukania tańszego mieszkania.',
    'utrata | podwyżka | premia',
  ],
  przewaga: ['Po pierwszej połowie nasi mieli dwa gole ___.', 'przewagi | remisu | porażki'],
  koszula: ['Do garnituru włożyłem białą ___ i granatowy krawat.', 'koszulę | spódnicę | kołdrę'],
  godny: ['Ten zabytek jest ___ uwagi, koniecznie go zobaczcie.', 'godny | pełen | pewien'],
  delikatny: [
    'Ona ma bardzo ___ skórę i po mydle od razu robi się czerwona.',
    'delikatną | grubą | odporną',
  ],
  genialny: [
    'To był ___ plan: nikt na niego wcześniej nie wpadł, a problem zniknął w jeden dzień.',
    'genialny | nudny | zbędny',
  ],
  medal: [
    'Pływaczka zajęła pierwsze miejsce i na jej szyi zawisł złoty ___.',
    'medal | szalik | krawat',
  ],
  oskarżenie: [
    'To niesprawiedliwe ___: w dniu, kiedy zepsuła się drukarka, byłem na urlopie.',
    'oskarżenie | życzenie | zaproszenie',
  ],
  telewizor: [
    'Kupiliśmy nowy ___ z dużym ekranem, teraz mecz widać z przedpokoju.',
    'telewizor | grzejnik | czajnik',
  ],
  urodzić: [
    'Kuzynka jest w dziewiątym miesiącu i lada dzień ___ synka.',
    'urodzi | wychowa | rozpieści',
  ],
  spojrzenie: [
    'Nie powiedziała ani słowa, ale jej groźne ___ wystarczyło: zdjąłem buty z kanapy.',
    'spojrzenie | pytanie | polecenie',
  ],
  korekta: [
    'Przed drukiem tekst idzie do ___, żeby ktoś wyłapał literówki.',
    'korekty | kosza | prasowania',
  ],
  platforma: [
    'Wykłady i materiały znajdziesz na internetowej ___ uczelni.',
    'platformie | drabinie | reklamie',
  ],
  ministerstwo: [
    '___ Edukacji ogłosiło, kiedy w tym roku zaczynają się ferie w szkołach.',
    'Ministerstwo | Schronisko | Przedszkole',
  ],
  domek: [
    'Na działce stoi mały drewniany ___ z gankiem, w którym śpimy latem.',
    'domek | stolik | rower',
  ],
  odnośnie: [
    'Mam pytanie ___ do ogłoszenia: czy to mieszkanie jest jeszcze wolne?',
    'odnośnie | zgodnie | blisko',
  ],
  aktywny: [
    'Po osiemdziesiątce babcia nadal jest bardzo ___: pływa, tańczy i uczy się włoskiego.',
    'aktywna | leniwa | zmęczona',
  ],
  zabronić: [
    'Rodzice ___ mu grać po dziesiątej wieczorem i zabrali na noc kabel.',
    'zabronili | pozwolili | doradzili',
  ],
  nudny: ['Wykład był tak ___, że pół sali ziewało.', 'nudny | ciekawy | krótki'],
  cierpienie: [
    'Lekarze robią wszystko, żeby zmniejszyć ___ pacjentów po operacji.',
    'cierpienie | zaufanie | szczęście',
  ],
  poznanie: [
    'Chodzimy po mieście pieszo, bo to najlepszy sposób na ___ go od środka.',
    'poznanie | sprzątanie | zbudowanie',
  ],
  wołać: [
    'Pies gdzieś się schował i nie przychodzi, chociaż ___ go od pięciu minut.',
    'wołam | głaszczę | karmię',
  ],
  obrońca: [
    'Na sali sądowej ___ oskarżonego prosił o łagodniejszy wyrok.',
    'obrońca | dziennikarz | sędzia',
  ],
  towarzyszyć: [
    'Babcia boi się sama iść do urzędu, więc będę jej ___.',
    'towarzyszyć | przeszkadzać | zazdrościć',
  ],
  wpuścić: [
    'Zapomniałem kluczy i czekam pod drzwiami, aż żona mnie ___.',
    'wpuści | wypuści | opuści',
  ],
  niezależny: [
    'Odkąd ma własne pieniądze i mieszkanie, jest całkiem ___ od rodziców.',
    'niezależny | zależny | gorszy',
  ],
  pasażer: [
    'Kierowca autobusu poprosił, żeby każdy ___ pokazał ważny bilet.',
    'pasażer | pieszy | sąsiad',
  ],
  reguła: [
    'Zwykle się spóźnia, więc dzisiejsza punktualność to wyjątek od ___.',
    'reguły | recepty | diety',
  ],
  wyjaśnienie: [
    'Rachunek za prąd wzrósł trzy razy i proszę o ___, skąd taka kwota.',
    'wyjaśnienie | przebaczenie | pozwolenie',
  ],
  salon: [
    'Gości przyjmujemy w ___, bo tam jest kanapa, telewizor i najwięcej miejsca.',
    'salonie | łazience | windzie',
  ],
  miasteczko: [
    'Urodziłam się w małym ___ z jednym rynkiem, jedną apteką i pociągiem dwa razy dziennie.',
    'miasteczku | mieszkaniu | jeziorze',
  ],
  'różnić się': [
    'Te dwa telefony prawie niczym się nie ___: mają inny tylko kolor obudowy.',
    'różnią | kłócą | psują',
  ],
  odbiór: [
    'Zamówiona kurtka dojechała do sklepu i czeka na ___ do piątku, potem wróci do magazynu.',
    'odbiór | remont | urlop',
  ],
  wtorek: [
    'Po poniedziałku przychodzi ___ i tydzień wreszcie nabiera rozpędu.',
    'wtorek | czwartek | piątek',
  ],
  dama: ['W talii kart jest król, ___ i walet.', 'dama | żona | matka'],
  byle: ['Możemy jechać dokądkolwiek, ___ daleko od biura.', 'byle | coraz | wcale'],
  struktura: [
    'Ten ser ma ciekawą ___: jest twardy z wierzchu i kremowy w środku.',
    'strukturę | cenę | datę',
  ],
  dotąd: [
    'Mieszkam tu dziesięć lat i nigdy ___ nie zgubiłem klucza. Dzisiaj to pierwszy raz.',
    'dotąd | wkrótce | zaraz',
  ],
  wyborczy: [
    'Głosowanie trwa od rana do wieczora, a lokal ___ zamyka się o dwudziestej pierwszej.',
    'wyborczy | gimnastyczny | gastronomiczny',
  ],
  wykluczyć: [
    'Lekarz chce zrobić badanie, żeby ___, że to alergia.',
    'wykluczyć | zapomnieć | obiecać',
  ],
  pozbawić: [
    'Awaria prądu może ___ całą dzielnicę światła na kilka godzin.',
    'pozbawić | nauczyć | dostarczyć',
  ],
  strategia: [
    'Trener i zawodnicy ustalili ___ na mecz: bronić się i czekać na kontrę.',
    'strategię | datę | koszulkę',
  ],
  republika: [
    'W ___ głową państwa nie jest król, lecz prezydent.',
    'republice | monarchii | rodzinie',
  ],
  dodatkowo: [
    'Śniadanie nie jest wliczone w cenę pokoju, płaci się za nie ___.',
    'dodatkowo | bezpłatnie | rocznie',
  ],
  ludzkość: [
    'Wynalezienie koła to jedno z największych osiągnięć w dziejach ___.',
    'ludzkości | rodziny | firmy',
  ],
  spod: ['Klucz leżał pod wycieraczką, więc wyjęła go ___ wycieraczki.', 'spod | znad | bez'],
  galeria: [
    'W sobotę w ___ handlowej są takie tłumy, że trudno znaleźć miejsce na parkingu.',
    'galerii | bibliotece | aptece',
  ],
  wieczny: [
    'Na starym pomniku ktoś napisał, że pamięć o bohaterach będzie ___.',
    'wieczna | chwilowa | wczorajsza',
  ],
  założenie: [
    'Wychodzę z ___, że lepiej zapytać dwa razy, niż raz się zgubić.',
    'założenia | mieszkania | spotkania',
  ],
  miliard: ['Na świecie żyje ponad osiem ___ ludzi.', 'miliardów | tysięcy | setek'],
  podział: [
    'Rodzeństwo pokłóciło się o ___ majątku: kto dostanie dom, a kto działkę?',
    'podział | zakup | wynajem',
  ],
  miara: ['Ten garnitur nie jest ze sklepu, krawiec uszył go na ___.', 'miarę | wagę | godzinę'],
  papieros: [
    'Przed wejściem do szpitala wisi tabliczka, że nie wolno palić, więc schował ___ z powrotem do paczki.',
    'papierosa | cukierka | ołówek',
  ],
  zaledwie: [
    'Na wykład przyszło ___ pięć osób, choć sala ma dwieście miejsc.',
    'zaledwie | aż | przeszło',
  ],
  kółko: ['Walizka jeździ krzywo, bo urwało jej się jedno ___.', 'kółko | uszko | dno'],
  cudownie: ['Na urlopie było ___, więc za rok jedziemy tam znowu.', 'cudownie | okropnie | nudno'],
  ominąć: [
    'Na środku chodnika jest wielka kałuża, więc musimy ją ___ trawnikiem.',
    'ominąć | napełnić | obejrzeć',
  ],
  młodzież: [
    'Do klubu można należeć od trzynastego do osiemnastego roku życia, więc przychodzi tam sama ___.',
    'młodzież | obsługa | ochrona',
  ],
};

export const signs: Record<string, Sign> = {
  idea: 'mdi:lightbulb-on-50',
  krzyż: 'mdi:cross-celtic',
  ciężarówka: 'mdi:truck-trailer',
  śnieg: 'mdi:weather-snowy-heavy',
  'poruszać się': 'mdi:human-scooter',
  telewizor: 'mdi:television-box',
  korekta: 'mdi:spellcheck',
  domek: 'mdi:yurt',
  nudny: 'mdi:chat-sleep',
  wpuścić: 'mdi:login',
  pasażer: 'mdi:elevator-passenger',
  'różnić się': 'mdi:not-equal',
  struktura: 'mdi:molecule',
  wieczny: 'mdi:all-inclusive',
  podział: 'mdi:division-box',
  papieros: 'mdi:cigar',
  ominąć: 'mdi:transit-detour',
  młodzież: 'mdi:skateboarding',
};
