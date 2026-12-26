import type { Gap, Word } from '../../vocabulary.ts';
import { verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  verb(
    'mieć muchy w nosie',
    'быть не в духе, дуться',
    'to be in a huff, to be grumpy',
    'Od rana *ma muchy w nosie*, bo ktoś zjadł jej jogurt. Podpisany!',
    { like: ['wstać lewą nogą', 'strzelić focha', 'obrażać się', 'zły'] }
  ),
  verb(
    'mieć dwie lewe ręce',
    'быть неумехой, руки-крюки',
    'to be all thumbs',
    '*Mam dwie lewe ręce*. Nawet herbatę z torebki robię według instrukcji.'
  ),
  verb(
    'mieć węża w kieszeni',
    'скупиться, жаться из-за денег',
    'to be tight-fisted, to be a skinflint',
    'Szef *ma węża w kieszeni*: na urodziny firmy kupił jedną drożdżówkę i dwadzieścia widelczyków.',
    { like: ['skąpy', 'oszczędzać'] }
  ),
  verb(
    'chodzić z głową w chmurach',
    'витать в облаках',
    'to have one’s head in the clouds',
    'Zakochał się i *chodzi z głową w chmurach*. Wczoraj chciał zapłacić w sklepie kartą do biblioteki.',
    {
      also: ['bujać w obłokach', 'mieć głowę w chmurach'],
      like: ['marzyć', 'spaść z księżyca', 'patrzeć przez różowe okulary', 'roztargniony'],
    }
  ),
  verb(
    'mieć głowę na karku',
    'иметь голову на плечах',
    'to have a good head on one’s shoulders',
    'Szarlotka *ma głowę na karku*: sprzedaje ciasto pod siłownią. Przy wyjściu.',
    { like: ['nie w ciemię bity', 'mieć nosa', 'mądry', 'rozsądny', 'inteligentny'] }
  ),
  verb(
    'mieć nosa',
    'иметь нюх, чутьё на что-то',
    'to have a nose for something',
    'Mama *ma nosa*: dzwoni dokładnie wtedy, kiedy jem na obiad chipsy.',
    { also: ['mieć nosa do', 'mieć wyczucie'], like: ['mieć głowę na karku', 'nie w ciemię bity'] }
  ),
  verb(
    'mieć złote ręce',
    'быть мастером, золотые руки',
    'to be brilliant with one’s hands',
    'Dziadek *ma złote ręce*: z zepsutej pralki zrobił karuzelę dla kur.',
    { like: ['złota rączka', 'zdolny'] }
  ),
  other(
    'słomiany zapał',
    'быстро гаснущий энтузиазм',
    'short-lived enthusiasm',
    'To był *słomiany zapał*: karnet na cały rok, nowy strój, bidon i jeden trening.'
  ),
  other(
    'czarna owca',
    'паршивая овца, позор семьи',
    'the black sheep',
    'W rodzinie sami dentyści i jedna *czarna owca*: kuzyn otworzył fabrykę cukierków.'
  ),
  other(
    'gruba ryba',
    'важная шишка, большой человек',
    'a bigwig, a big shot',
    'W Warszawie to *gruba ryba*, a u mamy nadal wynosi śmieci.',
    { also: ['szycha'] }
  ),
  verb(
    'zachować zimną krew',
    'сохранить хладнокровие',
    'to keep one’s cool',
    'Bociana *zachowała zimną krew*: zapomniała słów arii i zaśpiewała menu z bufetu.',
    {
      also: ['nie stracić głowy'],
      like: ['spokojny', 'uspokoić się', 'mieć grubą skórę'],
      pair: 'zachowywać zimną krew',
    }
  ),
  other(
    'dusza towarzystwa',
    'душа компании',
    'the life and soul of the party',
    'Na weselu wujek to *dusza towarzystwa*, a w poniedziałek w okienku mówi tylko „następny”.'
  ),
  verb(
    'mieć grubą skórę',
    'быть непробиваемым, необидчивым',
    'to be thick-skinned',
    'Na poczcie trzeba *mieć grubą skórę*. Po obu stronach okienka.',
    { like: ['zachować zimną krew'] }
  ),
  verb(
    'trzymać język za zębami',
    'держать язык за зубами',
    'to keep one’s mouth shut',
    '*Trzymaj język za zębami*, to ma być niespodzianka. Szarlotka już wie, więc wie cały blok.',
    { like: ['milczeć', 'utrzymać w tajemnicy'] }
  ),
  verb(
    'mieć na końcu języka',
    'вертится на языке',
    'to have it on the tip of one’s tongue',
    '*Mam na końcu języka* imię tego aktora. Od kolacji nikt w domu nie śpi.'
  ),
  verb(
    'zapomnieć języka w gębie',
    'проглотить язык, онеметь',
    'to be lost for words, to get tongue-tied',
    'Przed kamerą *zapomniałem języka w gębie*. Za to w domu mówiłem do północy.'
  ),
  verb(
    'robić dobrą minę do złej gry',
    'делать хорошую мину при плохой игре',
    'to put a brave face on it',
    'Na kempingu leje trzeci dzień, a my *robimy dobrą minę do złej gry* i mówimy, że to spa.',
    { like: ['zachować zimną krew', 'udawać'] }
  ),
  verb(
    'patrzeć przez różowe okulary',
    'смотреть сквозь розовые очки',
    'to look through rose-tinted glasses',
    'Zakochani *patrzą przez różowe okulary*. Po ślubie idą do okulisty.',
    { also: ['patrzeć na świat przez różowe okulary'], like: ['chodzić z głową w chmurach'] }
  ),
  verb(
    'patrzeć przez palce',
    'смотреть сквозь пальцы',
    'to turn a blind eye',
    'Na spóźnienia szefowa *patrzy przez palce*. Sama przychodzi o jedenastej.',
    { also: ['przymykać oko', 'patrzeć przez palce na'], like: ['ignorować'] }
  ),
  verb(
    'nosić na rękach',
    'носить на руках, души не чаять',
    'to treat somebody like royalty',
    'Po wygranym meczu miasto *nosi na rękach* bramkarza. Po przegranym bramkarz wraca tramwajem.',
    { like: ['kochać', 'uwielbiać', 'rozpieszczać'] }
  ),
  verb(
    'wejść na głowę',
    'сесть на голову, обнаглеть',
    'to walk all over somebody',
    'Dzieci *weszły na głowę* nowej niani. Obiad jedzą pod stołem, a ona z nimi.',
    { also: ['wejść komuś na głowę', 'wleźć na głowę'], pair: 'wchodzić na głowę' }
  ),
  verb(
    'żyć jak pies z kotem',
    'жить как кошка с собакой',
    'to fight like cat and dog',
    'Moje siostry *żyją jak pies z kotem*, a mój pies i mój kot śpią w jednym koszyku.',
    { also: ['żyć jak kot z psem'], like: ['drzeć koty', 'kłócić się'] }
  ),
  verb(
    'drzeć koty',
    'быть на ножах, враждовать',
    'to be at loggerheads',
    'Nasi dziadkowie *drą koty* o to, czyje ogórki są lepsze. Wnuki jedzą z obu słoików.',
    {
      also: ['drzeć z kimś koty', 'drzeć ze sobą koty'],
      like: ['żyć jak pies z kotem', 'kłócić się'],
    }
  ),
  other(
    'jak dwie krople wody',
    'как две капли воды',
    'like two peas in a pod',
    'Są podobni *jak dwie krople wody*, ale jeden śpiewa, a drugi na szczęście nie.',
    { like: ['tak samo', 'podobny'] }
  ),
  verb(
    'spaść z księżyca',
    'с луны свалиться',
    'to have been living under a rock',
    'Nie słyszałeś o koncercie? Chyba *spadłeś z księżyca*, plakaty wiszą nawet w windzie.',
    { also: ['urwać się z choinki'], like: ['chodzić z głową w chmurach'] }
  ),
  verb(
    'wstać lewą nogą',
    'встать не с той ноги',
    'to get out of bed on the wrong side',
    'Lepiej nie dzwoń teraz do szefowej, *wstała lewą nogą* i skrzyczała już drukarkę.',
    { like: ['mieć muchy w nosie', 'zły'] }
  ),
  verb(
    'mieć serce na dłoni',
    'быть добрейшей души человеком',
    'to have a heart of gold',
    'Ciocia *ma serce na dłoni*. Kto wpadnie na minutę, wychodzi z obiadem na trzy dni.',
    { also: ['mieć złote serce', 'mieć dobre serce'], like: ['dobry', 'życzliwy', 'hojny'] }
  ),
  verb(
    'wyjść z siebie',
    'выйти из себя',
    'to lose one’s temper',
    'Nawet Teodor *wyszedł z siebie*, kiedy infolinia po godzinie powiedziała „do widzenia”.',
    {
      like: ['wpaść w złość', 'stracić cierpliwość', 'denerwować się', 'wściekły'],
      pair: 'wychodzić z siebie',
    }
  ),
  verb(
    'zadzierać nosa',
    'задирать нос',
    'to be stuck-up, to put on airs',
    'Dostała rolę w reklamie sera i już *zadziera nosa*. O tramwaju mówi „mój kierowca czeka”.',
    { like: ['dumny jak paw', 'zarozumiały'] }
  ),
  verb(
    'mieć bzika na punkcie',
    'быть помешанным на чём-то',
    'to be crazy about something',
    'Teodor *ma bzika na punkcie* porządku: nawet makaron leży u niego według długości.',
    {
      also: ['mieć fioła na punkcie', 'mieć hopla na punkcie', 'mieć kota na punkcie'],
      like: ['uwielbiać', 'kochać', 'interesować się', 'szaleć', 'pasja', 'fan'],
    }
  ),
  verb(
    'chodzić własnymi drogami',
    'быть самому по себе',
    'to go one’s own way',
    'Kot *chodzi własnymi drogami*, ale o siódmej wszystkie prowadzą do miski.',
    { also: ['chodzić swoimi drogami', 'iść własną drogą'] }
  ),
  other(
    'bratnia dusza',
    'родственная душа',
    'a soulmate, a kindred spirit',
    'Też nie znosisz kolendry i karaoke? Wreszcie *bratnia dusza*!',
    { also: ['pokrewna dusza'], like: ['przyjaciel'] }
  ),
  other(
    'w gorącej wodzie kąpany',
    'нетерпеливый, горячая голова',
    'impatient, always in a rush',
    'Jest *w gorącej wodzie kąpany*: życzenia świąteczne wysłał nam w październiku.',
    { also: ['w gorącej wodzie kąpana', 'niecierpliwy'] }
  ),
  verb(
    'mieć oczy dookoła głowy',
    'смотреть в оба, всё замечать',
    'to have eyes in the back of one’s head',
    'Przy trojaczkach musisz *mieć oczy dookoła głowy* i trzecią rękę na smoczek.',
    { also: ['mieć oczy naokoło głowy', 'mieć oczy wokół głowy'], like: ['uważać'] }
  ),
  verb(
    'spać jak suseł',
    'спать как сурок',
    'to sleep like a log',
    'Dzwoniły trzy budziki, a on *spał jak suseł*. Obudziło go dopiero słowo „pizza”.',
    { also: ['spać jak kamień', 'spać jak zabity', 'spać jak niemowlę'], like: ['spać'] }
  ),
  other(
    'głodny jak wilk',
    'голодный как волк',
    'as hungry as a wolf, starving',
    'Byłem *głodny jak wilk*, więc zjadłem kanapkę kolegi. Potem jego jabłko. Potem przeprosiłem.',
    { also: ['głodna jak wilk'], like: ['głodny'] }
  ),
  other(
    'zdrowy jak ryba',
    'здоров как бык',
    'as fit as a fiddle',
    'Lekarz mówi, że jestem *zdrowy jak ryba*. A ja już napisałem szefowi o katarze.',
    {
      also: ['zdrowa jak ryba', 'zdrów jak ryba', 'zdrowy jak rydz', 'zdrowy jak koń'],
      like: ['zdrowy'],
    }
  ),
  other(
    'uparty jak osioł',
    'упрямый как осёл',
    'as stubborn as a mule',
    'Nawigacja każe zawrócić, ale on jest *uparty jak osioł* i jedzie prosto do jeziora.',
    { also: ['uparta jak osioł'], like: ['uparty'] }
  ),
  other(
    'dumny jak paw',
    'гордый как павлин',
    'as proud as a peacock',
    'Syn pierwszy raz sam założył buty i jest *dumny jak paw*. Lewy jest na prawej nodze.',
    { also: ['dumna jak paw'], like: ['dumny', 'zadzierać nosa'] }
  ),
  verb(
    'wpaść w oko',
    'приглянуться',
    'to catch somebody’s eye',
    'Jedna lampa *wpadła w oko* całej rodzinie, ale każdy widział ją w innym pokoju.',
    {
      also: ['wpaść komuś w oko', 'spodobać się'],
      like: ['podobać się', 'zakochać się'],
      pair: 'wpadać w oko',
    }
  ),
  other(
    'nie w ciemię bity',
    'не промах, не лыком шит',
    'nobody’s fool',
    'Siedmiolatek jest *nie w ciemię bity*: za ciszę w samochodzie bierze złotówkę od kilometra.',
    {
      also: ['nie w ciemię bita'],
      like: ['mieć głowę na karku', 'mądry', 'mieć nosa', 'inteligentny'],
    }
  ),
];

export const gaps: Record<string, Gap> = {
  'mieć muchy w nosie': [
    'Daj mu spokój, od rana ma muchy w ___, na wszystko narzeka i z nikim nie rozmawia.',
    'nosie | uchu | oku',
  ],
  'mieć dwie lewe ręce': [
    'Nie proś mnie o skręcenie szafy, bo ___ i u mnie nawet nowy stołek się chwieje.',
    'mam dwie lewe ręce | mam węża w kieszeni | mam oczy dookoła głowy',
  ],
  'mieć węża w kieszeni': [
    'Nigdy nie postawi nikomu nawet kawy i zawsze „zapomina” portfela. Chyba ma ___ w kieszeni.',
    'węża | kota | szczura',
  ],
  'chodzić z głową w chmurach': [
    'Ciągle ___: znowu wsiadłam nie do tego autobusu i zapomniałam, dokąd jadę.',
    'chodzę z głową w chmurach | trzymam język za zębami | patrzę przez palce',
  ],
  'mieć głowę na karku': [
    'Nie martw się o nią, w obcym mieście da sobie radę, przecież ma głowę na ___.',
    'karku | łokciu | brzuchu',
  ],
  'mieć nosa': [
    'Miałaś ___, że kupiłaś bilety wcześniej! Dziś w kasie nie ma już ani jednego.',
    'nosa | palca | zęba',
  ],
  'mieć złote ręce': [
    'Nasza ciocia ___: sama szyje sukienki, naprawia zegarki i odnawia stare krzesła.',
    'ma złote ręce | ma dwie lewe ręce | ma muchy w nosie',
  ],
  'słomiany zapał': [
    'Kupił gitarę, a po trzech dniach schował ją do szafy. Jak zwykle ___ zapał.',
    'słomiany | drewniany | wełniany',
  ],
  'czarna owca': [
    'Cała rodzina pracuje w banku, tylko wujek gra na ulicy na bębnach. Taka z niego czarna ___.',
    'owca | koza | krowa',
  ],
  'gruba ryba': [
    'Kto to był? Jakaś ___: miał kierowcę i ochronę, a dyrektor sam otwierał mu drzwi.',
    'gruba ryba | czarna owca | bratnia dusza',
  ],
  'zachować zimną krew': [
    'Kiedy stanęła winda i zgasło światło, tylko ona ___ i spokojnie wezwała pomoc.',
    'zachowała zimną krew | straciła cierpliwość | wyszła z siebie',
  ],
  'dusza towarzystwa': [
    'Na każdej imprezie żartuje, tańczy i wszystkich ze sobą poznaje. Prawdziwa ___ towarzystwa.',
    'dusza | ręka | noga',
  ],
  'mieć grubą skórę': [
    'Złośliwe komentarze jej nie ruszają: ___ i z najgorszych jeszcze się śmieje.',
    'ma grubą skórę | ma węża w kieszeni | ma dwie lewe ręce',
  ],
  'trzymać język za zębami': [
    'Nikt nie może się dowiedzieć o przyjęciu, więc trzymajcie język za ___.',
    'zębami | uszami | plecami',
  ],
  'mieć na końcu języka': [
    'Zaraz, zaraz, jak on się nazywał? Mam to nazwisko na końcu ___!',
    'języka | nosa | palca',
  ],
  'zapomnieć języka w gębie': [
    'Marzyła o spotkaniu z tym pisarzem, a kiedy go zobaczyła, ___ i tylko kiwała głową.',
    'zapomniała języka w gębie | wstała lewą nogą | spadła z księżyca',
  ],
  'robić dobrą minę do złej gry': [
    'Prezent był okropny, ale robiła dobrą ___ do złej gry i pięknie podziękowała.',
    'minę | kartę | rolę',
  ],
  'patrzeć przez różowe okulary': [
    'Ona ___ i każdego uważa za anioła, nawet tego, kto już dwa razy ją oszukał.',
    'patrzy przez różowe okulary | ma oczy dookoła głowy | zadziera nosa',
  ],
  'patrzeć przez palce': [
    'Mama zwykle patrzy na bałagan przez ___, ale przed wizytą babci każe wszystko sprzątnąć.',
    'palce | uszy | zęby',
  ],
  'nosić na rękach': [
    'Szczęściara z niej: mąż ją ___, gotuje, sprząta i nigdy nie zapomina o rocznicy.',
    'nosi na rękach | ma w nosie | nabija w butelkę',
  ],
  'wejść na głowę': [
    'Nie pozwalaj mu na wszystko, bo w końcu wejdzie ci na ___.',
    'głowę | szyję | brodę',
  ],
  'żyć jak pies z kotem': [
    'Bracia od lat ___: kłócą się o ogród, o garaż i o to, kto pierwszy zaczął.',
    'żyją jak pies z kotem | śpią jak susły | mają serce na dłoni',
  ],
  'drzeć koty': [
    'Te dwie rodziny drą ze sobą ___ o płot, który stoi dziesięć centymetrów za daleko.',
    'koty | psy | myszy',
  ],
  'jak dwie krople wody': [
    'Bliźniaczki są podobne jak dwie ___ wody, nawet babcia musi zapytać o imię.',
    'krople | szklanki | butelki',
  ],
  'spaść z księżyca': [
    'Nie wiesz, że w niedziele duże sklepy są zwykle zamknięte? Chyba ___, przecież mieszkasz tu od lat!',
    'spadłeś z księżyca | wyszedłeś z siebie | wstałeś lewą nogą',
  ],
  'wstać lewą nogą': [
    'Dlaczego dziś na wszystkich krzyczysz? Znowu wstałaś ___ nogą?',
    'lewą | prawą | bosą',
  ],
  'mieć serce na dłoni': [
    'Nasza szefowa ___: zawiozła chorego kolegę do szpitala i czekała z nim do rana.',
    'ma serce na dłoni | zadziera nosa | ma muchy w nosie',
  ],
  'wyjść z siebie': [
    'Kiedy po raz trzeci zgubili mu walizkę, ___ i krzyczał na całe lotnisko.',
    'wyszedł z siebie | zachował zimną krew | patrzył przez palce',
  ],
  'zadzierać nosa': [
    'Odkąd awansował, zadziera ___ i dawnym kolegom nie mówi nawet „dzień dobry”.',
    'nosa | ucha | czoła',
  ],
  'mieć bzika na punkcie': [
    'Mój brat ma ___ na punkcie pociągów: rozkład jazdy zna na pamięć i czyta go do poduszki.',
    'bzika | pecha | nosa',
  ],
  'chodzić własnymi drogami': [
    'Od dziecka lubi ___: cała klasa grała w piłkę, a on budował ule. Dziś jest pszczelarzem w górach.',
    'chodzić własnymi drogami | trzymać język za zębami | żyć jak pies z kotem',
  ],
  'bratnia dusza': [
    'Lubi te same książki i filmy i tak samo jak ja milczy przy śniadaniu. To moja ___.',
    'bratnia dusza | gruba ryba | czarna owca',
  ],
  'w gorącej wodzie kąpany': [
    'Nie poczeka nawet minuty na odpowiedź, od razu dzwoni drugi raz. Jest w gorącej ___ kąpany.',
    'wodzie | zupie | kawie',
  ],
  'mieć oczy dookoła głowy': [
    'Na dworcu ktoś kradnie telefony, więc miej ___ dookoła głowy.',
    'oczy | uszy | ręce',
  ],
  'spać jak suseł': [
    'W nocy była straszna burza, a ty spałeś jak ___ i nic nie słyszałeś.',
    'suseł | wilk | paw',
  ],
  'głodny jak wilk': [
    'Od śniadania nic nie jadłem, jestem ___ i zjem wszystko, co masz w lodówce.',
    'głodny jak wilk | zdrowy jak ryba | dumny jak paw',
  ],
  'zdrowy jak ryba': [
    'Dziadek ma osiemdziesiąt lat, codziennie pływa i jest zdrowy jak ___.',
    'ryba | sowa | mrówka',
  ],
  'uparty jak osioł': [
    'Nie przekonasz go, jest uparty jak ___ i zawsze robi po swojemu.',
    'osioł | zając | motyl',
  ],
  'dumny jak paw': [
    'Moja córka wygrała konkurs i chodzę ___, opowiadam o tym nawet obcym ludziom w windzie.',
    'dumny jak paw | głodny jak wilk | uparty jak osioł',
  ],
  'wpaść w oko': [
    'Ta zielona sukienka od razu wpadła mi w ___, ale potem zobaczyłam cenę.',
    'oko | ucho | czoło',
  ],
  'nie w ciemię bity': [
    'Sprzedawca auta chciał go oszukać, ale dziadek jest ___ i najpierw sprawdził licznik.',
    'nie w ciemię bity | w gorącej wodzie kąpany | głodny jak wilk',
  ],
};

export const signs: Record<string, Sign> = {};
