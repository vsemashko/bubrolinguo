import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  other(
    'głupi',
    'глупый, дурацкий',
    'stupid, silly',
    'Nie ma *głupich* pytań. Są tylko pytania zadane w piątek przed piątą.',
    { also: ['niemądry'] }
  ),
  noun('córka', 'дочь', 'a daughter', 'Nasza *córka* ma pięć lat i odpowiedź na wszystko.'),
  other(
    'różny',
    'разный, различный',
    'various, different',
    'W tej szufladzie leżą *różne* kable. Żaden do niczego nie pasuje.',
    { also: ['rozmaity'], like: ['inny'] }
  ),
  noun(
    'krew',
    'кровь',
    'blood',
    'Na badanie *krwi* trzeba przyjść na czczo, czyli w złym humorze.'
  ),
  verb(
    'nazywać się',
    'называться; носить фамилию',
    'to be called',
    'Nasz pies *nazywa się* Prezes i zachowuje się zgodnie z imieniem.'
  ),
  verb(
    'uczyć się',
    'учиться, учить; выучить',
    'to learn, to study',
    '*Uczę się* polskiego w tramwaju. Cały wagon zna już liczebniki.',
    { like: ['studiować', 'uczyć', 'dowiedzieć się'], pair: 'nauczyć się' }
  ),
  noun(
    'punkt',
    'пункт; очко, балл',
    'a point',
    'Do zdania testu zabrakło mi jednego *punktu* i pięciu minut.',
    { like: ['sens'] }
  ),
  verb(
    'oznaczać',
    'означать, значить',
    'to mean, to signify',
    'Czerwone światło *oznacza* „stój”, nawet jeśli bardzo się spieszysz.',
    { also: ['znaczyć'], like: ['znaczyć', 'mieć na myśli', 'złośliwy'] }
  ),
  other(
    'czarny',
    'чёрный',
    'black',
    'Piję *czarną* kawę, bo mleko znowu skończyło się przede mną.'
  ),
  noun(
    'brak',
    'нехватка, отсутствие',
    'a lack, a shortage',
    'Z *braku* miejsca trzymam zimowe buty w piekarniku. I tak nic nie piekę.'
  ),
  noun(
    'chłopiec',
    'мальчик',
    'a boy',
    'Mały *chłopiec* z trzeciego piętra pyta wszystkich, czy mają psa.',
    { like: ['chłopak', 'dzieciak'] }
  ),
  other(
    'polski',
    'польский',
    'Polish',
    '*Polska* kuchnia ma wiele zalet. Jedna z nich to dokładka.'
  ),
  noun(
    'szef',
    'начальник, шеф',
    'a boss',
    'Mój *szef* mówi, że ma czas dla każdego, i zamyka drzwi.',
    { also: ['kierownik', 'przełożony'], like: ['kierownik', 'dyrektor', 'rządzić'] }
  ),
  other('cztery', 'четыре', 'four', 'Stół ma *cztery* nogi, a mimo to się kiwa.'),
  noun(
    'numer',
    'номер',
    'a number (of a phone, a flat)',
    'Daj mi swój *numer*. Dzwonię tylko w sprawach bardzo ważnych albo bardzo nudnych.',
    { like: ['liczba'] }
  ),
  noun(
    'prezydent',
    'президент; мэр города',
    'a president, a city mayor',
    '*Prezydent* miasta otworzył nowy most i od razu stanął na nim w korku.'
  ),
  other(
    'świetny',
    'отличный, замечательный',
    'great, excellent',
    'Masz *świetny* pomysł. Teraz tylko znajdź kogoś, kto go wykona.',
    {
      also: ['znakomity', 'super'],
      like: [
        'wspaniały',
        'doskonały',
        'super',
        'cudowny',
        'fantastyczny',
        'genialny',
        'wielki',
        'fajnie',
        'wspaniale',
      ],
    }
  ),
  noun(
    'lekarz',
    'врач',
    'a doctor',
    '*Lekarz* zapytał, ile śpię. Odpowiedziałem, że w poczekalni całkiem długo.',
    { also: ['doktor'], like: ['doktor'] }
  ),
  verb('spać', 'спать', 'to sleep', 'Kiedy pan Rudek *śpi*, cała kamienica chodzi na palcach.', {
    like: ['sen'],
  }),
  noun(
    'broń',
    'оружие',
    'a weapon, arms',
    'W muzeum leży stara *broń* za szybą, a obok tabliczka „Nie dotykać”.'
  ),
  other(
    'ciekawy',
    'интересный; любопытный',
    'interesting, curious',
    'Czytałam bardzo *ciekawy* artykuł o tym, dlaczego nie warto czytać po północy. Była trzecia.',
    { also: ['interesujący'], like: ['interesujący'] }
  ),
  verb(
    'sprawić',
    'сделать так, что; доставить (радость)',
    'to make happen, to give (joy)',
    'Ten prezent *sprawił* mi taką radość, że przez chwilę nie narzekałam.',
    { like: ['powodować', 'dostarczyć', 'dać', 'nadać', 'udzielić'], pair: 'sprawiać' }
  ),
  other(
    'możliwy',
    'возможный',
    'possible',
    'Jeśli to *możliwe*, proszę przyjść przed ósmą i przynieść cierpliwość.',
    { like: ['potencjalny', 'prawdopodobny'] }
  ),
  noun(
    'siostra',
    'сестра',
    'a sister',
    'Z *siostrą* pożyczamy sobie ubrania: ja jej zawsze, ona mi nigdy.'
  ),
  verb(
    'przypominać',
    'напоминать',
    'to remind, to resemble',
    'Telefon *przypomina* mi o wszystkim, oprócz tego, gdzie leży.',
    { pair: 'przypomnieć' }
  ),
  noun(
    'ruch',
    'движение',
    'movement, traffic',
    'W piątek po południu *ruch* jest tak duży, że pieszy z walizką wygrywa z taksówką.'
  ),
  noun(
    'drzwi',
    'дверь',
    'a door',
    'Kot miauczy pod *drzwiami*, żeby wyjść, a minutę później, żeby wejść.'
  ),
  noun(
    'mąż',
    'муж',
    'a husband',
    'Mój *mąż* od rana szuka okularów. Nie mówię mu, że ma je na nosie.',
    { also: ['małżonek'] }
  ),
  noun(
    'ulica',
    'улица',
    'a street',
    'Nasza *ulica* jest tak cicha, że słychać, jak pan Rudek narzeka na hałas.',
    { like: ['dwór'] }
  ),
  noun(
    'pies',
    'собака, пёс',
    'a dog',
    'Mój *pies* nie słucha nikogo, chyba że ktoś otwiera lodówkę.'
  ),
  other(
    'biały',
    'белый',
    'white',
    'Kupiłam *białą* kanapę, więc od miesiąca nikt na niej nie usiadł.'
  ),
  verb(
    'wykonać',
    'выполнить; исполнить',
    'to carry out, to perform',
    'Bociana *wykonała* arię tak głośno, że sąsiedzi klaskali z trzeciego bloku.',
    {
      also: ['zrobić'],
      like: ['robić', 'dokonać', 'przeprowadzić', 'zrealizować', 'spełnić', 'wystąpić'],
      pair: 'wykonywać',
    }
  ),
  verb(
    'przyjąć',
    'принять',
    'to accept, to receive',
    'Pani doktor *przyjmuje* od ósmej, a kolejka ustawia się już od siódmej.',
    {
      also: ['zaakceptować'],
      like: ['odebrać', 'zaakceptować', 'podjąć', 'dostać', 'otrzymać'],
      pair: 'przyjmować',
    }
  ),
  verb(
    'dojść',
    'дойти, добраться',
    'to get to, to reach',
    'Do sklepu *dojdziesz* w pięć minut, a z powrotem z zakupami w dwadzieścia.',
    { like: ['dotrzeć', 'dojechać', 'osiągnąć', 'sięgnąć'], pair: 'dochodzić' }
  ),
  other(
    'miły',
    'приятный, милый; любезный',
    'nice, pleasant, kind',
    'Pan w okienku był tak *miły*, że przez chwilę myślałam, że to nie urząd.',
    {
      also: ['sympatyczny'],
      like: ['uprzejmy', 'życzliwy', 'przyjemny', 'kochanie', 'gatunek', 'rodzaj', 'typ', 'ładny'],
    }
  ),
  other(
    'wspaniały',
    'великолепный, чудесный',
    'wonderful, splendid',
    'Widok z okna jest *wspaniały*, jeśli się wychylić i nie patrzeć na parking.',
    { like: ['świetny', 'doskonały', 'niezwykły', 'cudowny', 'fantastyczny'] }
  ),
  noun(
    'milion',
    'миллион',
    'a million',
    'Obiecałem *milion* razy, że posprzątam. Wciąż zbieram siły na pierwszy.'
  ),
  other(
    'długi',
    'длинный; долгий',
    'long',
    'Kolejka była tak *długa*, że poznałam całe życie pana przede mną.'
  ),
  noun(
    'fakt',
    'факт',
    'a fact',
    '*Fakt*, że zaspałem, nie zmienia faktu, że budzik też nie jest bez winy.'
  ),
  noun(
    'odpowiedź',
    'ответ',
    'an answer',
    'Czekam na *odpowiedź* z urzędu. Zdążyłam w tym czasie posadzić drzewko.',
    { like: ['odpowiedzieć'] }
  ),
  noun(
    'rozmowa',
    'разговор, беседа',
    'a conversation, a talk',
    'Krótka *rozmowa* z ciocią trwa godzinę i kończy się przepisem na bigos.',
    { like: ['rozmawiać'] }
  ),
  verb(
    'zająć',
    'занять (место, время)',
    'to take (a seat, time)',
    'Remont miał *zająć* dwa tygodnie. Minęły trzy miesiące, a my wciąż zmywamy w wannie.',
    { like: ['trwać', 'wziąć', 'brać', 'podjąć'], pair: 'zajmować' }
  ),
  noun(
    'tysiąc',
    'тысяча',
    'a thousand',
    'Do sylwestra mam *tysiąc* rzeczy do zrobienia i zero ochoty.'
  ),
  verb(
    'zginąć',
    'погибнуть; пропасть',
    'to die, to go missing',
    'Znowu *zginął* mi długopis. Podejrzewam szufladę.',
    { like: ['zniknąć', 'zgubić się', 'zaginąć', 'umrzeć'], pair: 'ginąć' }
  ),
  other(
    'ostatnio',
    'в последнее время; недавно',
    'lately, recently',
    '*Ostatnio* gotuję zdrowo. Rodzina zamawia pizzę tylko po cichu.',
    { also: ['niedawno'], like: ['niedawno'] }
  ),
  noun(
    'powrót',
    'возвращение',
    'a return',
    '*Powrót* z urlopu boli najbardziej, kiedy czeka skrzynka z czterystoma mailami.',
    { like: ['zwrot', 'wrócić', 'zwrócić', 'powrócić'] }
  ),
  verb(
    'lecieć',
    'лететь',
    'to fly',
    '*Lecę* na urlop z jedną walizką. Wracam z dwiema i siatką serów.',
    { like: ['latać', 'mucha'], pair: 'polecieć' }
  ),
  verb(
    'gadać',
    'болтать (разг.)',
    'to chat, to gab',
    'Sąsiadki *gadają* na schodach, a na trzecim piętrze kipi zupa.',
    { also: ['rozmawiać'], like: ['rozmawiać', 'plotkować'], pair: 'pogadać' }
  ),
  noun(
    'język',
    'язык',
    'a language, a tongue',
    'Znam trzy *języki*, ale po tym obiedzie nie ruszy się żaden.',
    { like: ['mowa'] }
  ),
  noun(
    'klasa',
    'класс (в школе; уровень)',
    'a class, a classroom',
    'Nasza *klasa* spotyka się po dwudziestu latach i wszyscy udają, że nic się nie zmienili.'
  ),
  noun(
    'rodzaj',
    'вид, род',
    'a kind, a type',
    'Są dwa *rodzaje* ludzi: ci, którzy przychodzą za wcześnie, i ci, na których czekają.',
    { like: ['gatunek', 'typ', 'widok', 'życzliwy', 'dobry', 'miły'] }
  ),
  other(
    'pięć',
    'пять',
    'five',
    '„Daj mi *pięć* minut”, powiedział i zniknął w łazience na pół godziny.'
  ),
  other(
    'wczoraj',
    'вчера',
    'yesterday',
    '*Wczoraj* obiecałam sobie, że pójdę spać wcześnie. Dziś obiecuję to jeszcze raz.'
  ),
  other(
    'świetnie',
    'отлично, замечательно',
    'great, excellently',
    'Idzie mi *świetnie*: w godzinę napisałam tytuł.',
    {
      also: ['znakomicie', 'super'],
      like: ['doskonały', 'świetny', 'super', 'doskonale', 'wspaniale', 'fajnie', 'wielki'],
    }
  ),
  other(
    'przeciwko',
    'против',
    'against',
    'Cały dom głosował *przeciwko* nowej farbie na klatce, bo róż już mieli.',
    { also: ['przeciw'], like: ['wbrew', 'przeciw'] }
  ),
];

export const gaps: Record<string, Gap> = {
  głupi: [
    'Nie jestem taki ___, żeby podawać hasło do banku obcej osobie przez telefon.',
    'głupi | mądry | ostrożny',
  ],
  córka: ['Państwo Lisowie mają dwoje dzieci: syna i ___.', 'córkę | ciocię | babcię'],
  różny: [
    'To bliźniacy, ale mają zupełnie ___ charaktery: jeden ciągle gada, a drugi milczy.',
    'różne | podobne | identyczne',
  ],
  krew: ['Jutro rano idę na pobranie ___, więc nie mogę zjeść śniadania.', 'krwi | wody | prądu'],
  'nazywać się': [
    'Dzień dobry, ___ się Anna Wilk i mam wizytę na dziesiątą.',
    'nazywam | spieszę | czuję',
  ],
  'uczyć się': [
    'Od miesiąca ___ się polskiego, więc umiem już zamówić kawę i pierogi.',
    'uczę | boję | wstydzę',
  ],
  punkt: [
    'W tym quizie za każdą dobrą odpowiedź dostaje się dwa ___, a za złą nic.',
    'punkty | błędy | minusy',
  ],
  oznaczać: [
    'Przekreślony pies na drzwiach ___, że ze zwierzętami nie wolno tu wchodzić.',
    'oznacza | zaprzecza | zapomina',
  ],
  czarny: [
    'Nosiłam węgiel bez rękawic i mam ręce ___ jak u kominiarza.',
    'czarne | białe | czyste',
  ],
  brak: [
    'Koncert odwołano z powodu ___ chętnych: bilety kupiły tylko dwie osoby.',
    'braku | nadmiaru | tłumu',
  ],
  chłopiec: [
    'W naszej klasie były same dziewczynki i jeden ___, który miał spokój w szatni.',
    'chłopiec | dziadek | wujek',
  ],
  polski: [
    'Mieszkam w Krakowie i od roku uczę się języka ___, żeby rozumieć pisma z urzędu.',
    'polskiego | chińskiego | włoskiego',
  ],
  szef: [
    'Muszę zapytać ___, czy da mi wolne w piątek, bo to on układa grafik.',
    'szefa | klienta | listonosza',
  ],
  cztery: ['Rok ma ___ pory: wiosnę, lato, jesień i zimę.', 'cztery | dwie | dwanaście'],
  numer: ['Nie mam twojego ___ telefonu, więc napisałem list.', 'numeru | koloru | zasięgu'],
  prezydent: [
    'W Polsce obywatele sami wybierają ___ w wyborach powszechnych co pięć lat.',
    'prezydenta | premiera | ministra',
  ],
  świetny: [
    'Zupa była ___, więc poprosiliśmy o dokładkę i przepis.',
    'świetna | przypalona | przesolona',
  ],
  lekarz: [
    'Od trzech dni boli mnie ucho, więc umówiłam się do ___.',
    'lekarza | fryzjera | mechanika',
  ],
  spać: ['Ciszej, bo dziecko wreszcie ___.', 'śpi | krzyczy | skacze'],
  broń: [
    'Na lotnisku nie wolno wnosić na pokład noży ani żadnej innej ___.',
    'broni | biżuterii | waluty',
  ],
  ciekawy: [
    'Wykład był tak ___, że nikt nie spojrzał ani razu na telefon.',
    'ciekawy | nudny | słaby',
  ],
  sprawić: [
    'Twoja kartka ___ mi ogromną radość, powiesiłem ją na lodówce.',
    'sprawiła | odebrała | zepsuła',
  ],
  możliwy: ['Czy to ___, żeby ktoś wypił trzy kawy i od razu zasnął?', 'możliwe | pewne | jasne'],
  siostra: ['Jestem bratem Oli, to znaczy, że Ola to moja ___.', 'siostra | żona | babcia'],
  przypominać: [
    'Zupełnie zapomniałem o dentyście, dopiero żona mi ___.',
    'przypomniała | zabroniła | przeszkodziła',
  ],
  ruch: [
    'Rano na tej ulicy jest straszny ___, więc dzieci przechodzą tylko na światłach.',
    'ruch | spokój | porządek',
  ],
  drzwi: [
    'Otwórz ___, bo kurier puka już trzeci raz i ma ciężką paczkę.',
    'drzwi | okna | szuflady',
  ],
  mąż: ['Ewa i ja wzięliśmy w maju ślub, więc teraz jestem jej ___.', 'mężem | synem | bratem'],
  ulica: [
    'Zanim przejdziesz przez ___, spójrz w lewo, w prawo i jeszcze raz w lewo.',
    'ulicę | kuchnię | piwnicę',
  ],
  pies: [
    'O szóstej rano obudził mnie ___: chciał na spacer i szczekał pod drzwiami.',
    'pies | kot | chomik',
  ],
  biały: ['Spadł śnieg i cały park zrobił się ___ jak kartka papieru.', 'biały | zielony | czarny'],
  wykonać: [
    'Ekipa miała ___ remont do maja, ale skończyła dopiero w sierpniu.',
    'wykonać | obejrzeć | odwołać',
  ],
  przyjąć: [
    'Ciocia postanowiła jednak ___ nasze zaproszenie i przyjdzie w sobotę.',
    'przyjąć | odrzucić | zgubić',
  ],
  dojść: ['Autobus nie jeździ, więc muszę ___ do pracy pieszo.', 'dojść | dopłynąć | dolecieć'],
  miły: [
    'Nasza nowa sąsiadka jest bardzo ___: przyniosła ciasto i od razu się uśmiechnęła.',
    'miła | złośliwa | ponura',
  ],
  wspaniały: [
    'Wakacje były ___: słońce, ciepłe morze i ani jednego telefonu z pracy.',
    'wspaniałe | nieudane | męczące',
  ],
  milion: [
    'Tysiąc tysięcy to ___, ale ja mam w portfelu tylko dwa złote.',
    'milion | miliard | tuzin',
  ],
  długi: ['Ten płaszcz jest na mnie za ___: ciągnie się po ziemi.', 'długi | krótki | ciepły'],
  fakt: ['To nie jest plotka, tylko ___: mam to czarno na białym w umowie.', 'fakt | żart | sen'],
  odpowiedź: [
    'W tym teście do każdego pytania są trzy ___, a tylko jedna jest prawidłowa.',
    'odpowiedzi | oceny | nagrody',
  ],
  rozmowa: [
    'Nasza ___ przez telefon trwała godzinę i rozładowała mi baterię.',
    'rozmowa | podróż | wycieczka',
  ],
  zająć: [
    'Idź po kawę, a ja ___ nam stolik przy oknie, zanim ktoś tam usiądzie.',
    'zajmę | oddam | zwolnię',
  ],
  tysiąc: ['Dziesięć banknotów po sto złotych to razem ___ złotych.', 'tysiąc | milion | miliard'],
  zginąć: [
    'Widziałeś gdzieś mój klucz? Znowu mi ___ i nie mogę wyjść.',
    'zginął | pękł | zardzewiał',
  ],
  ostatnio: [
    'Kiedyś biegałem codziennie, ale ___ nie mam na to czasu i chodzę tylko na przystanek.',
    'ostatnio | wkrótce | pojutrze',
  ],
  powrót: [
    'Jestem w delegacji, tęsknię za domem i liczę dni do ___.',
    'powrotu | awansu | egzaminu',
  ],
  lecieć: [
    'Jutro ___ do Lizbony, więc muszę dziś zrobić odprawę przez internet.',
    'lecę | piszę | dzwonię',
  ],
  gadać: ['Przyjaciółki mogą ___ przez telefon godzinami o niczym.', 'gadać | milczeć | spać'],
  język: [
    'Znam tylko jeden obcy ___, angielski, a chcę się nauczyć jeszcze hiszpańskiego.',
    'język | kraj | naród',
  ],
  klasa: ['Córka chodzi już do drugiej ___ i sama odrabia lekcje.', 'klasy | pracy | piekarni'],
  rodzaj: [
    'W piekarni mają dziesięć ___ chleba, więc stoję tam i nie mogę wybrać.',
    'rodzajów | kilogramów | litrów',
  ],
  pięć: ['Dłoń ma ___ palców, chyba że to dłoń na rysunku dziecka.', 'pięć | siedem | dziesięć'],
  wczoraj: ['___ byłem u dentysty i do dzisiaj boli mnie szczęka.', 'Wczoraj | Jutro | Pojutrze'],
  świetnie: ['Zdałaś egzamin za pierwszym razem? ___, gratuluję!', 'Świetnie | Szkoda | Niestety'],
  przeciwko: ['Nie mam nic ___ psom, ale ten jeden zjadł mi but.', 'przeciwko | dzięki | ku'],
};

export const signs: Record<string, Sign> = {
  córka: 'mdi:human-female-girl',
  'uczyć się': 'mdi:book-account',
  numer: 'mdi:dialpad',
  lekarz: 'mdi:prescription',
  spać: 'mdi:bell-sleep',
  broń: 'mdi:magazine-rifle',
  przypominać: 'mdi:bell-badge',
  drzwi: 'mdi:car-door',
  ulica: 'mdi:outdoor-lamp',
  rozmowa: 'mdi:message-reply-text',
  powrót: 'mdi:keyboard-return',
  lecieć: 'mdi:airplane-takeoff',
  gadać: 'mdi:message-fast',
  klasa: 'mdi:projector-screen',
};
