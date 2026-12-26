import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'uroda',
    'красота (внешность)',
    'beauty, good looks',
    'Babcia twierdzi, że *urodę* mam po niej, i prosi o zwrot.',
    { like: ['piękno', 'wygląd'] }
  ),
  noun(
    'krawat',
    'галстук',
    'a tie',
    'Teodor ma jeden *krawat* na śluby, egzaminy i rozmowy z bankiem.',
    { like: ['remis'] }
  ),
  noun(
    'dynia',
    'тыква',
    'a pumpkin',
    'Kupiliśmy *dynię* na zupę, ale dzieci dały jej imię. Jemy kanapki.'
  ),
  noun(
    'czaszka',
    'череп',
    'a skull',
    'W gabinecie biologii stoi plastikowa *czaszka*. Nowi uczniowie mówią jej dzień dobry.'
  ),
  noun(
    'biegun',
    'полюс',
    'a pole (of the Earth)',
    'Na *biegunie* noc trwa pół roku. Pan Rudek pyta, czy można tam wynająć pokój.'
  ),
  noun(
    'dworzec',
    'вокзал',
    'a railway station, a bus station',
    '*Dworzec* jest po remoncie: nowe ławki, nowy zegar, to samo opóźnienie.',
    { like: ['stacja', 'przystanek', 'peron'] }
  ),
  noun(
    'stołek',
    'табуретка',
    'a stool',
    'Mamy w kuchni cztery krzesła i jeden *stołek* dla tego, kto się spóźni.',
    { also: ['taboret'], like: ['krzesło', 'ławka'] }
  ),
  noun(
    'pozory',
    'видимость, обманчивое впечатление',
    'appearances (often false)',
    '*Pozory* mylą: najgroźniejszy pies na osiedlu boi się motyli.',
    { like: ['wygląd', 'wrażenie'] }
  ),
  noun(
    'woń',
    'аромат; запах (книжн.)',
    'a scent, an odour',
    'Cały dom obudziła *woń* świeżego chleba. O czwartej rano, bo Szarlotka nie mogła spać.',
    { like: ['zapach'] }
  ),
  noun(
    'zasadzka',
    'засада',
    'an ambush',
    'Dzieci urządziły *zasadzkę* na Mikołaja, ale wszystkie zasnęły przed dziesiątą.',
    { like: ['pułapka'] }
  ),
  noun(
    'pamiętnik',
    'личный дневник',
    'a diary, a journal',
    'Znalazłem swój *pamiętnik* sprzed dwudziestu lat. Głównie jadłem i się nudziłem.',
    { like: ['dziennik'] }
  ),
  noun(
    'fabuła',
    'сюжет',
    'a plot, a storyline',
    '*Fabuła* serialu jest prosta: on wyjechał, ona czeka, widzowie zasypiają.',
    { like: ['historia', 'opowieść', 'treść', 'scenariusz', 'działka', 'akcja'] }
  ),
  noun(
    'listonosz',
    'почтальон',
    'a postman',
    '*Listonosz* zna wszystkie psy na naszej ulicy po imieniu i po głosie.'
  ),
  noun(
    'mielizna',
    'мель, отмель',
    'a shallow, a sandbar',
    'Statek stoi na *mieliźnie* od wtorku. Kapitan mówi, że podziwia widoki.',
    { like: ['płytki'] }
  ),
  noun(
    'rozkosz',
    'наслаждение, блаженство',
    'delight, bliss',
    'Zdjąć eleganckie buty po całym weselu: czysta *rozkosz*, nawet na parkingu.',
    { like: ['przyjemność', 'radość', 'szczęście', 'zachwyt'] }
  ),
  noun(
    'płot',
    'забор',
    'a fence',
    '*Płot* dzieli dwa ogrody, ale jabłka i plotki przechodzą bez problemu.',
    { also: ['ogrodzenie'], like: ['mur', 'brama', 'odbiór'] }
  ),
  noun(
    'lada',
    'прилавок в магазине',
    'a counter (in a shop)',
    'Szarlotka stoi za *ladą* od szóstej, a kolejka od piątej.',
    { like: ['stoisko', 'kasa', 'półka'] }
  ),
  noun(
    'bańka',
    'мыльный пузырь',
    'a bubble, a soap bubble',
    'Dzieci puszczają *bańki*, a pan profesor mierzy, ile sekund przetrwa każda z nich.'
  ),
  noun(
    'ukrop',
    'кипяток',
    'boiling water',
    'Herbata u Szarlotki to *ukrop*. Pierwszy łyk o piątej, drugi o szóstej.',
    { also: ['wrzątek'] }
  ),
  noun(
    'frajer',
    'лох, простофиля',
    'a sucker, a mug',
    'Zapłaciłem na lotnisku dwadzieścia złotych za wodę. *Frajer* miesiąca to ja.',
    { also: ['naiwniak', 'jeleń'], like: ['idiota', 'głupi', 'morda', 'gęba', 'kubek'] }
  ),
  noun(
    'krewny',
    'родственник',
    'a relative',
    'Na weselu poznałam *krewnego*, o którym rodzina dotąd milczała. Świetnie tańczy.',
    { like: ['rodzina', 'kuzyn', 'przodek', 'rodzeństwo'] }
  ),
  noun(
    'jagoda',
    'черника',
    'a bilberry, a blueberry',
    'Kto zjadł wszystkie *jagody*? Proszę pokazać język.',
    { also: ['czarna jagoda', 'borówka'], like: ['owoc'] }
  ),
  noun(
    'uprawa',
    'выращивание (растений)',
    'growing, cultivation (of plants)',
    '*Uprawa* papryki na balkonie: trzy miesiące pracy, dwie papryki, ogromna duma.'
  ),
  other(
    'chytry',
    'жадный; хитрый',
    'greedy; sly',
    'Wujek jest *chytry*: zaprasza na kawę, ale kawę trzeba przynieść.',
    { like: ['skąpy'] }
  ),
  other(
    'chudy',
    'худой, тощий; нежирный',
    'thin, skinny; lean',
    'Zrobiłam *chudy* rosół z jednej marchewki. Nikt nie prosi o dokładkę.',
    { like: ['szczupły', 'cienki', 'rzadki', 'oprzeć'] }
  ),
  other(
    'niedbały',
    'небрежный',
    'careless, sloppy',
    'Nad tą *niedbałą* fryzurą Dzejson pracował dwie godziny.',
    { like: ['leniwy', 'roztargniony'] }
  ),
  other(
    'przytomny',
    'в сознании; сообразительный',
    'conscious; quick-thinking',
    'Budzik dzwoni o piątej, ale *przytomny* jestem dopiero w tramwaju, trzy przystanki za pracą.',
    { like: ['rozsądny', 'inteligentny', 'świadomy'] }
  ),
  other(
    'owocny',
    'плодотворный',
    'fruitful, productive',
    'To było *owocne* zebranie: ustaliliśmy termin następnego.',
    { like: ['skuteczny'] }
  ),
  verb(
    'hodować',
    'разводить, выращивать',
    'to breed, to raise, to grow',
    'Pan profesor *hoduje* w lodówce nowe gatunki sera. Całkiem przypadkowo.',
    { like: ['uprawiać', 'sadzić', 'wychować', 'karmić', 'rosnąć', 'rasa'], pair: 'wyhodować' }
  ),
  verb(
    'kpić',
    'насмехаться, издеваться',
    'to mock, to scoff at',
    'Ten automat ze mnie *kpi*: wziął pięć złotych i wyświetlił „smacznego”.',
    { like: ['śmiać się', 'żartować', 'ubliżać', 'lekceważyć'], pair: 'zakpić' }
  ),
  verb(
    'ubliżać',
    'оскорблять (словами)',
    'to insult',
    'Nikt tu nikomu nie *ubliżał*. Powiedziałam tylko, że zupa jest odważna.',
    { like: ['kpić', 'lekceważyć', 'krytykować'], pair: 'ubliżyć' }
  ),
];

export const gaps: Record<string, Gap> = {
  uroda: [
    'Aktorka zagrała tę rolę bez makijażu, bo nie chciała, żeby ktoś chwalił tylko jej ___.',
    'urodę | cierpliwość | pamięć',
  ],
  krawat: [
    'Do tej koszuli i garnituru pasuje granatowy ___, tylko nie umiem go zawiązać.',
    'krawat | kapelusz | zegarek',
  ],
  dynia: [
    'Dzieci wycięły w ___ oczy i uśmiech, a do środka wstawiły świeczkę.',
    'dyni | śliwce | cebuli',
  ],
  czaszka: ['Mózg ma dobrą ochronę: otacza go twarda ___.', 'czaszka | szyja | dłoń'],
  biegun: [
    'Niedźwiedź polarny mieszka w pobliżu ___ północnego, więc nasza zima to dla niego upał.',
    'bieguna | równika | dworca',
  ],
  dworzec: [
    'Pociąg do Gdańska odjeżdża za kwadrans, a ja dopiero szukam taksówki na ___.',
    'dworzec | basen | koncert',
  ],
  stołek: ['Nie oprzesz się wygodnie, bo ___ ma tylko nogi i siedzenie.', 'stołek | fotel | leżak'],
  pozory: [
    'Dom wygląda na pusty, ale to tylko ___: w środku mieszka pięć osób i papuga.',
    'pozory | koszty | przepisy',
  ],
  woń: ['Zamknij oczy i oddychaj: w ogrodzie czuć słodką ___ bzu.', 'woń | barwę | ciszę'],
  zasadzka: [
    'W filmie żołnierze ukryli się za skałami i z zaskoczenia zatrzymali konwój. To była ___.',
    'zasadzka | przerwa | ucieczka',
  ],
  pamiętnik: [
    'Wieczorem zapisuję w ___, co mnie dziś ucieszyło, a potem zamykam go na kluczyk.',
    'pamiętniku | przepisie | paragonie',
  ],
  fabuła: [
    'Ta powieść ma piękny język, ale słabą ___: przez trzysta stron nic się nie dzieje.',
    'fabułę | okładkę | dostawę',
  ],
  listonosz: [
    'Po dwunastej przychodzi ___ i wrzuca do skrzynki rachunki, a czasem nawet kartkę z wakacji.',
    'listonosz | kelner | ogrodnik',
  ],
  mielizna: [
    'Rzeka była tu zbyt płytka, więc prom utknął na ___.',
    'mieliźnie | głębinie | autostradzie',
  ],
  rozkosz: ['Pierwszy łyk zimnej wody po maratonie to prawdziwa ___.', 'rozkosz | nuda | kłótnia'],
  płot: [
    'Między ogrodem a łąką stoi drewniany ___, żeby krowy nie zjadły nam sałaty.',
    'płot | most | stół',
  ],
  lada: [
    'Ekspedientka położyła na ___ trzy sery i czekała, aż wreszcie wybiorę.',
    'ladzie | ścianie | szybie',
  ],
  bańka: [
    'Nad trawnikiem leci kolorowa ___. Dotknij jej palcem, a zniknie i zostanie tylko kropla mydła.',
    'bańka | kaczka | piłka',
  ],
  ukrop: [
    'Nie pij jeszcze, to ___! Przed chwilą zdjęłam czajnik z kuchenki.',
    'ukrop | lód | śnieg',
  ],
  frajer: [
    'Znowu dałem się oszukać tą samą sztuczką. Czuję się jak ostatni ___.',
    'frajer | oszust | złodziej',
  ],
  krewny: [
    'To mój daleki ___: jego babcia i mój dziadek byli rodzeństwem.',
    'krewny | klient | lekarz',
  ],
  jagoda: [
    'Po pierogach z ___ wszyscy mieliśmy fioletowe zęby i języki.',
    'jagodami | ziemniakami | grzybami',
  ],
  uprawa: [
    'Ta ziemia jest dobra pod ___ ziemniaków, więc rolnik posadził ich całe pole.',
    'uprawę | naprawę | wystawę',
  ],
  chytry: [
    'Nie bądź taki ___, podziel się ciastem, starczy dla wszystkich.',
    'chytry | hojny | punktualny',
  ],
  chudy: [
    'Lekarz zalecił mi ___ mięso, czyli takie, w którym prawie nie ma tłuszczu.',
    'chude | tłuste | słone',
  ],
  niedbały: [
    'Ta praca domowa jest ___: pełno w niej błędów i plam po kawie.',
    'niedbała | dokładna | idealna',
  ],
  przytomny: [
    'Ratownik mówi, że pacjent jest ___ i sam odpowiada na pytania.',
    'przytomny | nieobecny | nieprzytomny',
  ],
  owocny: [
    'Nasza współpraca była ___: w rok wydaliśmy razem trzy książki.',
    'owocna | nieudana | bezcelowa',
  ],
  hodować: [
    'Mój wujek ___ pszczoły i co roku dostajemy od niego dziesięć słoików miodu.',
    'hoduje | maluje | naprawia',
  ],
  kpić: [
    'Zamiast mi pomóc, koledzy ___ z mojego akcentu, więc przestałem się odzywać.',
    'kpili | wychodzili | rezygnowali',
  ],
  ubliżać: [
    'Kierownik przeprosił, że podczas kłótni ___ pracownikowi.',
    'ubliżył | pomógł | podziękował',
  ],
};

export const signs: Record<string, Sign> = {
  uroda: 'mdi:mirror-variant',
  krawat: 'fa:user-tie',
  dynia: 'mdi:pumpkin',
  czaszka: 'fa:skull',
  biegun: 'mdi:penguin',
  dworzec: 'fa:train',
  stołek: 'mdi:stool-outline',
  pozory: 'fa:mask',
  woń: 'fa:spray-can-sparkles',
  zasadzka: 'mdi:spider-thread',
  pamiętnik: 'mdi:notebook-heart',
  fabuła: 'mdi:movie-open-star',
  listonosz: 'mdi:mailbox-open-up',
  rozkosz: 'fa:spa',
  lada: 'fa:shop',
  bańka: 'mdi:chart-bubble',
  ukrop: 'mdi:water-thermometer',
  frajer: 'fa:face-dizzy',
  krewny: 'fa:people-roof',
  uprawa: 'fa:seedling',
  chudy: 'mdi:size-xs',
  przytomny: 'fa:eye',
  owocny: 'fa:apple-whole',
  hodować: 'fa:cow',
  kpić: 'fa:face-grin-tongue-wink',
  ubliżać: 'fa:face-angry',
};
