import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'era',
    'эра, эпоха',
    'an era',
    'Dzejson mówi, że w salonie zaczęła się nowa *era*. Kupił drugą suszarkę.',
    { also: ['epoka'], like: ['okres'] }
  ),
  noun(
    'kongres',
    'конгресс, большой съезд',
    'a congress',
    'Profesor pojechał na *kongres* i od razu zgubił identyfikator.',
    { also: ['zjazd'], like: ['konferencja'] }
  ),
  noun(
    'godność',
    'достоинство',
    'dignity',
    'Pan Rudek z *godnością* wstał z leżaka, a leżak wstał razem z nim.',
    { like: ['duma', 'honor', 'zaleta'] }
  ),
  other(
    'nerwowy',
    'нервный',
    'nervous, edgy',
    'Przed egzaminem Teodor robi się *nerwowy* i układa długopisy według wzrostu.'
  ),
  verb(
    'testować',
    'тестировать, испытывать',
    'to test, to try out',
    'Dzejson *testuje* nowy żel na własnej fryzurze, żeby nie zepsuć cudzej.',
    {
      also: ['wypróbować'],
      like: ['spróbować', 'sprawdzić', 'odczuwać', 'test'],
      pair: 'przetestować',
    }
  ),
  other(
    'olbrzymi',
    'громадный, гигантский',
    'enormous, giant',
    'Dzieci ulepiły *olbrzymiego* bałwana i teraz nie da się otworzyć garażu.',
    { also: ['ogromny', 'gigantyczny'], like: ['ogromny', 'wielki', 'duży', 'potężny'] }
  ),
  other(
    'mroczny',
    'мрачный, тёмный и жуткий',
    'dark, gloomy',
    'Piwnica jest *mroczna* i tajemnicza, dopóki ktoś nie wkręci żarówki.',
    { like: ['ciemny', 'ciemno'] }
  ),
  noun(
    'finanse',
    'финансы, денежные дела',
    'finances, money matters',
    'Moje *finanse* mają się dobrze do mniej więcej dziesiątego każdego miesiąca.',
    { like: ['pieniądze', 'budżet'] }
  ),
  noun(
    'odejście',
    'уход (с работы, из группы)',
    'leaving, departure',
    'Po *odejściu* kierownika nikt nie wie, jak się włącza ekspres do kawy.',
    { like: ['wyjście', 'opieka', 'wyjazd'] }
  ),
  noun(
    'paszport',
    'загранпаспорт',
    'a passport',
    'Spakowałem wszystko oprócz *paszportu*. On został w domu pilnować mieszkania.'
  ),
  verb(
    'rozbić',
    'разбить (вдребезги; палатку)',
    'to break, to smash; to pitch',
    '*Rozbiłem* kubek szefa. Od dziś przynoszę mu kawę w swoim.',
    { also: ['stłuc'], like: ['stłuc', 'rozwalić', 'złamać', 'przerwa', 'boisko'] }
  ),
  noun(
    'powiązanie',
    'связь, взаимосвязь',
    'a link, a connection',
    'Naukowcy badają *powiązanie* snu z pamięcią, a pan Rudek pomaga, jak umie.',
    {
      also: ['związek'],
      like: ['połączenie', 'związek', 'relacja', 'zasięg', 'sieć', 'kontakt', 'link'],
    }
  ),
  verb(
    'wyskoczyć',
    'выскочить, выпрыгнуть',
    'to jump out, to pop out',
    'Z tostera *wyskoczyły* dwie grzanki i jedna łyżeczka, której szukaliśmy od wtorku.'
  ),
  other(
    'marny',
    'жалкий, никудышный',
    'poor, meagre, lousy',
    'Dostałem *marną* porcję: trzy pierogi i bardzo dużo talerza.',
    { like: ['kiepski', 'słaby', 'żałosny', 'biedny'] }
  ),
  noun(
    'komisarz',
    'комиссар (полиции, ЕС)',
    'a commissioner, inspector',
    'W serialu *komisarz* rozwiązuje każdą sprawę, zanim wystygnie mu kawa.',
    { like: ['inspektor'] }
  ),
  noun(
    'gust',
    'вкус (эстетический), предпочтения',
    'taste',
    'Dzejson ma świetny *gust*, o czym sam chętnie informuje klientów.',
    { also: ['smak'], like: ['smak', 'spróbować'] }
  ),
  other(
    'seksowny',
    'сексуальный, соблазнительный',
    'sexy',
    'Dzejson uważa, że fartuch fryzjera jest bardzo *seksowny*. Fartuch nie komentuje.',
    { like: ['atrakcyjny'] }
  ),
  verb(
    'pokryć',
    'покрыть (слоем; расходы)',
    'to cover',
    'Śnieg *pokrył* całe podwórko i nareszcie nikt nie pyta, kto miał zgrabić liście.',
    { like: ['przykryć', 'zastępstwo'] }
  ),
  noun(
    'korporacja',
    'корпорация',
    'a corporation',
    'W *korporacji* nawet ciasto na urodziny ma swój arkusz w komputerze.',
    { like: ['firma', 'przedsiębiorstwo'] }
  ),
  other(
    'smaczny',
    'вкусный',
    'tasty',
    'Zupa wyszła bardzo *smaczna*. Szkoda, że przepisu już nikt nie odtworzy.',
    { like: ['pyszny', 'doskonały'] }
  ),
  noun(
    'zwolennik',
    'сторонник',
    'a supporter, an advocate',
    'Jestem *zwolennikiem* wczesnego wstawania, ale tylko u innych.',
    { like: ['fan', 'kibic'] }
  ),
  verb(
    'zamieszkać',
    'поселиться',
    'to settle, to move in to live',
    'Po ślubie *zamieszkali* u jej rodziców „na miesiąc”. Było to trzy wiosny temu.',
    { also: ['wprowadzić się'], like: ['wprowadzić się'] }
  ),
  other(
    'słusznie',
    'справедливо, правильно (поступить)',
    'rightly',
    '*Słusznie* wzięłaś parasol, bo zaraz będzie lało.',
    { like: ['racja', 'dobrze'] }
  ),
  noun(
    'aktorka',
    'актриса',
    'an actress',
    '*Aktorka* zapomniała tekstu i tak długo milczała, że dostała nagrodę za głębię.'
  ),
  noun(
    'zatoka',
    'залив; карман для автобуса',
    'a bay, a gulf',
    'Nad *zatoką* wiało tak, że lody trzeba było trzymać oburącz.'
  ),
  noun(
    'rozprawa',
    'судебное заседание; научный трактат',
    'a court hearing, a treatise',
    '*Rozprawa* trwała krótko: sąsiad przyznał, że to jego drzewo.',
    { like: ['proces'] }
  ),
  noun(
    'moneta',
    'монета',
    'a coin',
    'W kieszeni mam jedną *monetę* i trzy guziki, które udają monety.'
  ),
  noun(
    'chaos',
    'хаос, неразбериха',
    'chaos',
    'W kuchni panuje *chaos*, czyli Szarlotka coś piecze na święta.',
    { also: ['zamieszanie'], like: ['bałagan'] }
  ),
  other(
    'ciemno',
    'темно',
    'dark (it is dark)',
    'W grudniu wychodzę do pracy, kiedy jest *ciemno*, i wracam, kiedy jest ciemno.',
    { like: ['ciemność', 'ciemny', 'mroczny'] }
  ),
  noun(
    'asystent',
    'ассистент, помощник руководителя',
    'an assistant',
    'Nowy *asystent* profesora zajmuje się głównie szukaniem profesora.',
    { like: ['sekretarz', 'zastępca'] }
  ),
  noun('lalka', 'кукла', 'a doll', '*Lalka* mojej córki ma więcej butów niż ja.'),
  noun(
    'wstęp',
    'вступление; вход (право войти)',
    'an introduction, admission',
    '*Wstęp* do książki ma czterdzieści stron, a sama książka trzydzieści.',
    { like: ['wprowadzenie', 'wejście'] }
  ),
  other(
    'powietrzny',
    'воздушный',
    'air, aerial',
    'Wnuk zbudował zamek z poduszek i ogłosił, że to baza sił *powietrznych*.',
    { like: ['lotniczy', 'wietrzyć', 'powietrze'] }
  ),
  noun(
    'zarządzanie',
    'управление, менеджмент',
    'management',
    'Studiowała *zarządzanie*, a w domu i tak rządzi kalendarz na lodówce.',
    { like: ['administracja', 'prowadzenie', 'departament', 'zarząd'] }
  ),
  verb(
    'wyrwać',
    'вырвать, выдернуть',
    'to pull out, to tear out',
    'Wiatr *wyrwał* mi z ręki listę zakupów i teraz kupuję z pamięci.',
    { like: ['wyciągnąć', 'zerwać', 'wycofać się'], pair: 'wyrywać' }
  ),
  noun(
    'prezentacja',
    'презентация',
    'a presentation',
    '*Prezentacja* miała sto slajdów, a pytanie z sali było jedno: kiedy przerwa.',
    { like: ['pokaz'] }
  ),
  verb(
    'podlegać',
    'подчиняться, подлежать',
    'to report to, to be subject to',
    'Pan Rudek twierdzi, że nie *podlega* nikomu, i zaraz idzie wynieść śmieci.'
  ),
  other(
    'w międzyczasie',
    'тем временем, в промежутке',
    'in the meantime',
    'Ciasto się piecze, a *w międzyczasie* zjemy to, które miało być na jutro.',
    { also: ['tymczasem'], like: ['tymczasem', 'jednocześnie'] }
  ),
  noun(
    'ziemniak',
    'картофелина, картошка',
    'a potato',
    'Obrałem jednego *ziemniaka* i uznałem, że dziś będzie makaron.',
    { also: ['kartofel', 'pyra'] }
  ),
  noun(
    'bezdomny',
    'бездомный человек',
    'a homeless person',
    'Schronisko dla *bezdomnych* szuka wolontariuszy do kuchni.'
  ),
  noun(
    'czapka',
    'шапка, кепка',
    'a cap, a hat',
    'Babcia sprawdza, czy mam *czapkę*, nawet przez telefon.',
    { like: ['kapelusz'] }
  ),
  noun(
    'szyba',
    'оконное стекло',
    'a windowpane',
    'Kot siedzi za *szybą* i obraża gołębia bez żadnego ryzyka.',
    { like: ['szkło', 'okno'] }
  ),
  noun(
    'zaburzenie',
    'расстройство, нарушение',
    'a disorder, a disturbance',
    'Lekarka mówi, że przyczyną moich *zaburzeń* snu jest telefon pod poduszką.'
  ),
  noun(
    'pomnik',
    'памятник',
    'a monument, a statue',
    'Umówiliśmy się pod *pomnikiem*, a w tym mieście jest ich ze czterdzieści.',
    { like: ['rzeźba', 'zabytek'] }
  ),
  noun(
    'link',
    'ссылка (в интернете)',
    'a link (online)',
    'Babcia przysłała mi *link* do przepisu i do niego przepis na kartce, na wszelki wypadek.',
    { like: ['związek', 'powiązanie'] }
  ),
  verb(
    'obowiązywać',
    'действовать (о правилах)',
    'to be in force, to apply',
    'W naszym domu *obowiązuje* cisza, dopóki pan Rudek nie skończy drzemki.',
    { like: ['działać', 'stosować'] }
  ),
  noun(
    'równowaga',
    'равновесие, баланс',
    'balance',
    'Stałem na jednej nodze i trzymałem *równowagę*, dopóki nie zadzwonił telefon.'
  ),
  verb(
    'zaznaczyć',
    'отметить, пометить',
    'to mark, to tick',
    '*Zaznaczyłam* w kalendarzu urlop na czerwono i teraz oglądam go codziennie.',
    { like: ['podkreślić', 'ocena', 'znak'], pair: 'zaznaczać' }
  ),
  verb(
    'toczyć się',
    'катиться; идти (о разговоре)',
    'to roll; to go on',
    'Po kuchni *toczy się* pomarańcza i jak zwykle skończy pod szafą.',
    { like: ['trwać', 'iść', 'padać'] }
  ),
  noun(
    'tron',
    'трон',
    'a throne',
    'Fotel przed telewizorem to w tym domu *tron* i właśnie trwa walka o władzę.'
  ),
  noun(
    'jabłko',
    'яблоко',
    'an apple',
    'Wziąłem do pracy *jabłko*. Leży na biurku i patrzy, jak jem pączka.'
  ),
  noun(
    'cywilizacja',
    'цивилизация',
    'civilisation',
    'Po tygodniu pod namiotem wróciliśmy do *cywilizacji*, czyli do prysznica.'
  ),
  other(
    'bolesny',
    'болезненный (причиняющий боль)',
    'painful',
    'Spotkanie bosej stopy z klockiem w nocy jest krótkie i *bolesne*.'
  ),
  noun(
    'licencja',
    'лицензия',
    'a licence',
    '*Licencja* na program wygasła dokładnie w dniu oddania raportu.',
    { like: ['zezwolenie', 'pozwolenie'] }
  ),
  noun(
    'laptop',
    'ноутбук',
    'a laptop',
    'Kot uważa, że *laptop* to podgrzewane łóżko z klawiszami.',
    { also: ['notebook'], like: ['komputer'] }
  ),
  other(
    'siódmy',
    'седьмой',
    'seventh',
    'Dopiero *siódmy* klucz pasował. Szkoda, że do drzwi sąsiada.'
  ),
  other(
    'wstępny',
    'предварительный; вступительный',
    'preliminary, initial',
    'Mam *wstępny* plan na sobotę: wstać, a potem się zobaczy.'
  ),
  verb(
    'obsługiwać',
    'обслуживать; управлять (прибором)',
    'to serve, to operate',
    'Jeden kelner *obsługuje* dwadzieścia stolików i biega tak, jakby było ich dwóch.',
    { like: ['zarządzać', 'rządzić', 'podać', 'służyć', 'funkcjonować'], pair: 'obsłużyć' }
  ),
  other(
    'radiowy',
    'радио- (передача, станция)',
    'radio (adjective)',
    'Pan Rudek ma *radiowy* głos, zwłaszcza kiedy czyta sąsiadom regulamin.',
    { like: ['radio'] }
  ),
  noun(
    'dieta',
    'диета; суточные',
    'a diet; a daily allowance',
    'Jestem na *diecie* od poniedziałku. Od którego, jeszcze nie ustaliłam.'
  ),
  other(
    'pyszny',
    'очень вкусный, объедение',
    'delicious',
    'Sernik był tak *pyszny*, że zostały po nim tylko wyrzuty sumienia.',
    { like: ['smaczny', 'doskonały'] }
  ),
  verb(
    'ciąć',
    'резать, стричь (ножницами)',
    'to cut, to snip',
    'Dzejson *tnie* włosy szybko, a opowiada o tym długo.',
    { also: ['kroić'], like: ['kroić', 'strzyc', 'odciąć', 'cięcie'], pair: 'pociąć' }
  ),
  other(
    'dolny',
    'нижний',
    'lower, bottom',
    'Czekolada leży na *dolnej* półce, żeby dzieci myślały, że to nie ona.',
    { like: ['dół', 'dno'] }
  ),
  noun(
    'obrót',
    'оборот; поворот вокруг оси',
    'a turnover; a turn',
    'Po trzecim *obrocie* na karuzeli pan Rudek przestał udawać, że mu się podoba.',
    { like: ['kolej', 'kręcić'] }
  ),
  other(
    'pomocny',
    'услужливый; полезный в деле',
    'helpful',
    'Dziecko chciało być *pomocne* i umyło telefon.',
    { also: ['przydatny'], like: ['przydatny', 'uprzejmy', 'życzliwy'] }
  ),
  noun(
    'ciuch',
    'шмотка',
    'a piece of clothing (informal)',
    'Kolejny *ciuch* nie mieści się w szafie, więc chyba trzeba kupić drugą szafę.',
    { also: ['ubranie'], like: ['ubranie'] }
  ),
  noun(
    'stado',
    'стадо, стая',
    'a herd, a flock',
    'Pod moim balkonem zebrało się *stado* gołębi i czeka, jakby miało zebranie wspólnoty.',
    { also: ['chmara'] }
  ),
  noun(
    'publiczność',
    'публика, зрители',
    'an audience, the public',
    '*Publiczność* klaskała tak długo, że Bociana zaśpiewała bis, którego nie było w planie.',
    { also: ['widownia'], like: ['widz', 'publiczny', 'państwowy'] }
  ),
  other(
    'znaczny',
    'значительный, немалый',
    'considerable',
    '*Znaczna* część mojej pensji mieszka teraz w lodówce.',
    { like: ['spory', 'duży'] }
  ),
  other(
    'legalny',
    'законный, легальный',
    'legal, lawful',
    'Spanie w pracy w przerwie jest *legalne*, pan Rudek sprawdził to dwa razy.',
    { also: ['zgodny z prawem'], like: ['prawny'] }
  ),
  noun(
    'dystans',
    'дистанция, расстояние',
    'a distance',
    'Kot zachowuje *dystans* do gości, ale nie do ich kanapek.',
    { also: ['odległość'], like: ['odległość'] }
  ),
  noun(
    'cios',
    'удар (рукой; судьбы)',
    'a blow, a punch',
    'Wiadomość, że cukiernia jest w poniedziałki zamknięta, to dla nas ciężki *cios*.',
    { like: ['uderzenie', 'wiać'] }
  ),
  verb(
    'winić',
    'винить',
    'to blame',
    'Za przypalony obiad *winię* kuchenkę, bo ona nie może się bronić.',
    { also: ['obwiniać'], like: ['oskarżyć', 'wina', 'winny'] }
  ),
  noun(
    'ceremonia',
    'церемония',
    'a ceremony',
    '*Ceremonia* parzenia kawy u Dzejsona trwa dłużej niż strzyżenie.',
    { like: ['uroczystość'] }
  ),
  noun(
    'obsesja',
    'навязчивая идея, одержимость',
    'an obsession',
    'Teodor ma *obsesję* na punkcie równo wiszących ręczników.',
    { also: ['mania'] }
  ),
  noun(
    'zlecenie',
    'заказ на работу, поручение',
    'a job, a commission',
    'Dostałam pilne *zlecenie* na piątek, czyli na wczoraj.',
    { like: ['zamówienie', 'polecenie', 'zadanie', 'praca', 'robota', 'komisja'] }
  ),
  noun(
    'żądanie',
    'требование (настойчивое)',
    'a demand',
    'Przystanek na *żądanie*: trzeba nacisnąć przycisk, a nie tylko bardzo chcieć.',
    { like: ['żądać'] }
  ),
];

export const gaps: Record<string, Gap> = {
  era: [
    'Kiedyś rachunki płaciło się na poczcie, a dziś mamy ___ płatności telefonem.',
    'erę | przerwę | rocznicę',
  ],
  kongres: [
    'W Krakowie trwa międzynarodowy ___ lekarzy: przyjechało dwa tysiące osób z czterdziestu krajów.',
    'kongres | dyżur | urlop',
  ],
  godność: [
    'Potknęła się na środku sceny, ale spokojnie wstała, poprawiła suknię i wyszła z ___, jak królowa.',
    'godnością | płaczem | krzykiem',
  ],
  nerwowy: [
    'Szef był dziś ___: co chwilę patrzył na zegarek i warczał na wszystkich.',
    'nerwowy | spokojny | zadowolony',
  ],
  testować: [
    'Zanim kupimy te słuchawki, chcę je ___ w sklepie i posłuchać, jak grają.',
    'przetestować | zapakować | zareklamować',
  ],
  olbrzymi: [
    'Na urodziny dostała ___ pluszowego słonia, który nie mieści się w drzwiach.',
    'olbrzymiego | maleńkiego | płaskiego',
  ],
  mroczny: [
    'Ten film jest tak ___, że potem spałam przy zapalonym świetle.',
    'mroczny | wesoły | pogodny',
  ],
  finanse: [
    'Teodor pilnuje domowych ___: ma tabelkę, w której widać każdą wydaną złotówkę.',
    'finansów | zapasów | porządków',
  ],
  odejście: [
    'Po ___ Bociany chór śpiewa ciszej, a soprany nie mają się za kim schować.',
    'odejściu | przyjściu | powrocie',
  ],
  paszport: [
    'Lecimy do Japonii, więc muszę sprawdzić, czy mój ___ jest jeszcze ważny.',
    'paszport | meldunek | paragon',
  ],
  rozbić: [
    'Uważaj z tym wazonem, bo go ___ i babcia będzie płakać.',
    'rozbijesz | podlejesz | wytrzesz',
  ],
  powiązanie: [
    'Policja sprawdza, czy istnieje jakieś ___ między tymi dwiema kradzieżami.',
    'powiązanie | skrzyżowanie | porozumienie',
  ],
  wyskoczyć: [
    'Pilnuj zupy, muszę ___ do sklepu po mleko, wrócę za pięć minut.',
    'wyskoczyć | napisać | zapukać',
  ],
  marny: [
    'Zarobki są tu ___, więc po miesiącu wszyscy szukają czegoś lepiej płatnego.',
    'marne | wysokie | doskonałe',
  ],
  komisarz: [
    'Sprawę włamania prowadzi ___ z komendy miejskiej, przesłuchał już wszystkich sąsiadów.',
    'komisarz | świadek | lokator',
  ],
  gust: [
    'Te żółte zasłony i fioletowy dywan? Cóż, o ___ się nie dyskutuje.',
    'gustach | rachunkach | terminach',
  ],
  seksowny: [
    'Ta czerwona sukienka jest tak ___, że mąż na jej widok zapomniał, po co wszedł do pokoju.',
    'seksowna | zwyczajna | skromna',
  ],
  pokryć: [
    'Proszę się nie martwić: firma ___ wszystkie koszty delegacji, razem z hotelem.',
    'pokryje | zgubi | zwiększy',
  ],
  korporacja: [
    'Po pięciu latach pracy w wielkiej ___ Teodor marzy o małej firmie, w której znałby wszystkich.',
    'korporacji | kamienicy | kolejce',
  ],
  smaczny: [
    'Ten chleb z małej piekarni jest tak ___, że zjadamy go bez niczego.',
    'smaczny | czerstwy | spalony',
  ],
  zwolennik: [
    'Teodor jest wielkim ___ jazdy na rowerze, do pracy pedałuje nawet w styczniu.',
    'zwolennikiem | przeciwnikiem | wrogiem',
  ],
  zamieszkać: [
    'W maju ___ razem, więc jeden z naszych dwóch odkurzaczy trzeba sprzedać.',
    'zamieszkamy | posprzątamy | wyjedziemy',
  ],
  słusznie: [
    'Sąsiedzi ___ się skarżą: wiercenie w niedzielę o siódmej rano to przesada.',
    'słusznie | błędnie | niepotrzebnie',
  ],
  aktorka: [
    'Ta ___ grała w naszym teatrze Julię, a teraz występuje w popularnym serialu.',
    'aktorka | pielęgniarka | urzędniczka',
  ],
  zatoka: [
    'Gdańsk leży nad ___, więc z centrum można popłynąć statkiem aż na Hel.',
    'zatoką | doliną | pustynią',
  ],
  rozprawa: [
    'Sąd wyznaczył ___ na czwartek o dziewiątej, więc świadkowie muszą wziąć wolne.',
    'rozprawę | wycieczkę | imprezę',
  ],
  moneta: [
    'Do wózka w sklepie potrzebna jest ___, a ja mam tylko kartę.',
    'moneta | naklejka | koperta',
  ],
  chaos: [
    'Po zmianie rozkładu na dworcu zapanował ___: nikt nie wiedział, z którego peronu jedzie.',
    'chaos | porządek | spokój',
  ],
  ciemno: [
    'W piwnicy jest tak ___, że słoik z dżemem znalazłem po omacku.',
    'ciemno | jasno | czysto',
  ],
  asystent: [
    'Dyrektor nie umawia spotkań sam, robi to jego ___, który zna cały kalendarz na pamięć.',
    'asystent | pacjent | lokator',
  ],
  lalka: [
    'Dziewczynka czesze swoją ___, ubiera ją i kładzie spać w pudełku po butach.',
    'lalkę | gitarę | rakietę',
  ],
  wstęp: [
    'W niedzielę ___ do muzeum jest bezpłatny, więc kolejka sięga aż do rynku.',
    'wstęp | klucz | telefon',
  ],
  powietrzny: [
    'Z powodu burzy ruch ___ wstrzymano i samoloty czekały na ziemi trzy godziny.',
    'powietrzny | drogowy | wodny',
  ],
  zarządzanie: [
    'Syn studiuje ___, bo chce kiedyś kierować dużą firmą. Na razie kieruje mną.',
    'zarządzanie | pielęgniarstwo | malarstwo',
  ],
  wyrwać: [
    'Na działce trzeba ___ chwasty, zanim zasłonią całe pomidory.',
    'wyrwać | podlać | posadzić',
  ],
  prezentacja: [
    'Jutro mam ___ przed całym działem, więc wieczorem poprawiam slajdy.',
    'prezentację | drzemkę | randkę',
  ],
  podlegać: [
    'W naszej firmie informatycy ___ bezpośrednio dyrektorowi, więc to on daje im zadania.',
    'podlegają | szkodzą | dziękują',
  ],
  'w międzyczasie': [
    'Pranie będzie się kręcić godzinę, ___ zdążę wyskoczyć po zakupy.',
    'w międzyczasie | w zeszłym roku | przed tygodniem',
  ],
  ziemniak: [
    'Na obiad będzie schabowy z kapustą i młodymi ___ z koperkiem.',
    'ziemniakami | truskawkami | pączkami',
  ],
  bezdomny: [
    'Noclegownia przy dworcu jest dla ___: kto nie ma domu, może tu przespać noc i zjeść ciepłą zupę.',
    'bezdomnych | urzędników | kierowców',
  ],
  czapka: [
    'Na dworze minus dziesięć, więc załóż ___, bo zmarzną ci uszy.',
    'czapkę | spódnicę | obrączkę',
  ],
  szyba: ['Piłka trafiła w okno i ___ pękła na pół.', 'szyba | firanka | gazeta'],
  zaburzenie: [
    'Od miesięcy prawie nie śpi w nocy. Lekarz mówi, że to ___ snu i da się je leczyć.',
    'zaburzenia | zalety | wspomnienia',
  ],
  pomnik: [
    'Na rynku stoi ___ poety: turyści robią sobie przy nim zdjęcia, a gołębie siadają mu na głowie.',
    'pomnik | parkomat | przystanek',
  ],
  link: ['Wyślę ci ___ do tej strony na czacie, wystarczy kliknąć.', 'link | paragon | bilet'],
  obowiązywać: [
    'Od stycznia będą ___ nowe ceny biletów, więc kupuję miesięczny jeszcze w grudniu.',
    'obowiązywać | protestować | przeszkadzać',
  ],
  równowaga: [
    'Na oblodzonym chodniku straciłam ___ i usiadłam w zaspie.',
    'równowagę | apetyt | gwarancję',
  ],
  zaznaczyć: [
    'W ankiecie proszę ___ krzyżykiem tylko jedną odpowiedź.',
    'zaznaczyć | opowiedzieć | przemilczeć',
  ],
  'toczyć się': [
    'Piłka ___ prosto na ulicę, więc pies pobiegł za nią.',
    'toczyła się | chowała się | kołysała się',
  ],
  tron: [
    'W wielkiej sali zamku król siedział na ___ i słuchał gości z dalekich krajów.',
    'tronie | dachu | trawniku',
  ],
  jabłko: [
    'Na szarlotkę potrzebuję kilograma ___, najlepiej kwaśnych.',
    'jabłek | buraków | ziemniaków',
  ],
  cywilizacja: [
    'Profesor wykłada o dawnych ___, które zostawiły po sobie piramidy i pismo.',
    'cywilizacjach | autostradach | korporacjach',
  ],
  bolesny: [
    'Zastrzyk był tak ___, że jeszcze wieczorem nie mogłem usiąść.',
    'bolesny | przyjemny | zabawny',
  ],
  licencja: [
    'Żeby wozić ludzi taksówką, trzeba mieć ___ i samochód po przeglądzie.',
    'licencję | drabinę | rezerwację',
  ],
  laptop: [
    'Pracuję w pociągu, więc zawsze biorę ze sobą ___ i ładowarkę.',
    'laptop | telewizor | odkurzacz',
  ],
  siódmy: ['Niedziela to ___ dzień tygodnia.', 'siódmy | trzeci | piąty'],
  wstępny: [
    'To tylko ___ wycena, dokładną kwotę podamy po obejrzeniu dachu.',
    'wstępna | ostateczna | dokładna',
  ],
  obsługiwać: [
    'Dziadek nie umie ___ nowego pilota, więc ogląda to, co akurat leci.',
    'obsługiwać | czyścić | pakować',
  ],
  radiowy: [
    'Nie mam telewizora, ale przy śniadaniu słucham porannej audycji ___.',
    'radiowej | telewizyjnej | gazetowej',
  ],
  dieta: ['Lekarz kazał mi przejść na ___ i odstawić smażone.', 'dietę | emeryturę | zwolnienie'],
  pyszny: [
    'Babcia zrobiła tak ___ pierogi, że wszyscy wzięli dokładkę.',
    'pyszne | twarde | przesolone',
  ],
  ciąć: [
    'Tych nożyczek używam do papieru, nie wolno nimi ___ materiału.',
    'ciąć | prasować | farbować',
  ],
  dolny: ['Zakupy połóż na ___ półce, bo do górnej nie sięgnę.', 'dolnej | najwyższej | wyższej'],
  obrót: [
    'Sklep miał w grudniu rekordowe ___, bo wszyscy kupowali prezenty.',
    'obroty | straty | zaległości',
  ],
  pomocny: [
    'Pani w informacji była bardzo ___: narysowała mi drogę i sprawdziła autobus.',
    'pomocna | opryskliwa | roztargniona',
  ],
  ciuch: [
    'W sobotę idziemy po nowe ___, bo ze starych dżinsów wyrosłem w pasie.',
    'ciuchy | firanki | kafelki',
  ],
  stado: [
    'Na łące pasie się ___ krów, a pies pilnuje, żeby żadna nie odeszła.',
    'stado | grono | pasmo',
  ],
  publiczność: [
    'Aktorzy trzy razy wychodzili do ukłonów, bo ___ nie przestawała bić brawa.',
    'publiczność | kurtyna | dekoracja',
  ],
  znaczny: [
    'Remont pochłonął ___ sumę, za te pieniądze kupilibyśmy nowy samochód.',
    'znaczną | drobną | śmieszną',
  ],
  legalny: [
    'Proszę się nie martwić, parkowanie tutaj jest w pełni ___, mandatu nie będzie.',
    'legalne | niebezpieczne | zabronione',
  ],
  dystans: [
    'Bieg na ___ dziesięciu kilometrów zaczyna się o dziewiątej przy stadionie.',
    'dystansie | wysokości | głębokości',
  ],
  cios: ['Bokser zadał celny ___ i sędzia przerwał walkę.', 'cios | skok | okrzyk'],
  winić: [
    'Autobus utknął w śniegu, więc nie ___ kierowcy za spóźnienie, robił, co mógł.',
    'wiń | chwal | całuj',
  ],
  ceremonia: [
    '___ rozdania dyplomów zacznie się o jedenastej w auli, z rektorem i przemówieniami.',
    'Ceremonia | Przerwa | Kolejka',
  ],
  obsesja: [
    'Ona myje podłogę dwa razy dziennie i jeszcze po każdym gościu: porządek to jej ___.',
    'obsesja | alergia | porażka',
  ],
  zlecenie: [
    'Jestem grafikiem i w tym tygodniu mam trzy pilne ___: dwa plakaty i logo dla piekarni.',
    'zlecenia | zaświadczenia | pokwitowania',
  ],
  żądanie: [
    'Autobus zatrzymuje się tu tylko na ___, więc naciśnij przycisk wcześniej.',
    'żądanie | zmianę | zapas',
  ],
};

export const signs: Record<string, Sign> = {
  olbrzymi: 'mdi:size-xxxl',
  finanse: 'mdi:checkbook',
  pokryć: 'mdi:layers',
  aktorka: 'mdi:movie-open-play',
  wyrwać: 'mdi:pliers',
  zaznaczyć: 'mdi:marker',
  'toczyć się': 'mdi:bowling',
  laptop: 'mdi:laptop',
  radiowy: 'mdi:radio',
  pyszny: 'mdi:food-croissant',
  obrót: 'mdi:rotate-right',
  dystans: 'mdi:social-distance-2-meters',
  zlecenie: 'mdi:clipboard-play',
};
