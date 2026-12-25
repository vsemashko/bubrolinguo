import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'hasło',
    'пароль',
    'a password',
    'Ustawiłam tak bezpieczne *hasło*, że sama nie mogę się zalogować.'
  ),
  noun(
    'zasięg',
    'связь, сигнал сети',
    'phone signal',
    'W górach nie mam *zasięgu*, więc szef musi sam o wszystkim decydować.',
    { also: ['sygnał'] }
  ),
  noun(
    'ekran',
    'экран',
    'a screen',
    'Przetarłam *ekran* rękawem i niechcący zadzwoniłam do byłego szefa.'
  ),
  noun(
    'klawiatura',
    'клавиатура',
    'a keyboard',
    'Kot zasnął na *klawiaturze* i wysłał klientowi trzy strony litery „j”.'
  ),
  noun(
    'drukarka',
    'принтер',
    'a printer',
    'Ta *drukarka* wyczuwa, kiedy się spieszysz, i wtedy się zacina.'
  ),
  noun(
    'plik',
    'файл',
    'a file',
    'Ostateczna wersja umowy jest w *pliku* „ostateczna, poprawiona, naprawdę”.'
  ),
  noun(
    'ładowarka',
    'зарядка для телефона',
    'a charger',
    'Mam w domu sześć *ładowarek* i żadna nie pasuje do tego telefonu.'
  ),
  noun(
    'aplikacja',
    'приложение в телефоне',
    'an app',
    '*Aplikacja* przypomina mi, żebym rzadziej patrzyła w telefon. Co dziesięć minut.'
  ),
  noun(
    'powiadomienie',
    'уведомление',
    'a notification',
    'Wyciszyłam wszystkie *powiadomienia* i pierwszy raz od roku usłyszałam ptaki.'
  ),
  verb(
    'zalogować się',
    'войти в аккаунт',
    'to log in',
    'Próbuję *zalogować się* do banku, ale system nie wierzy, że ja to ja.',
    { pair: 'logować się' }
  ),
  verb(
    'pobrać',
    'скачать',
    'to download',
    'Profesor *pobrał* aplikację do ćwiczenia pamięci i od razu o niej zapomniał.',
    { also: ['ściągnąć'], pair: 'pobierać' }
  ),
  verb(
    'usunąć',
    'удалить',
    'to delete, to remove',
    'Miałam *usunąć* stare zdjęcia, a oglądałam je do północy.',
    { also: ['skasować'], pair: 'usuwać' }
  ),
  verb(
    'wyłączyć',
    'выключить',
    'to turn off, to switch off',
    'Przed koncertem proszę *wyłączyć* telefony i obudzić pana Rudka.',
    { pair: 'wyłączać' }
  ),
  verb(
    'nagrać',
    'записать звук или видео',
    'to record',
    'Bociana *nagrała* mi sygnał budzika i teraz razem ze mną wstaje cała ulica.',
    { pair: 'nagrywać' }
  ),
  verb(
    'kliknąć',
    'кликнуть',
    'to click',
    'Żeby się zapisać, wystarczy raz *kliknąć*. Żeby się wypisać, trzeba wysłać list.',
    { pair: 'klikać' }
  ),
  verb(
    'udostępnić',
    'поделиться (файлом, ссылкой)',
    'to share (a file, a link)',
    'Szarlotka *udostępniła* przepis na sernik, ale bez najważniejszego składnika.',
    { pair: 'udostępniać' }
  ),
  noun(
    'strona',
    'страница, сайт',
    'a page, a website',
    'Na *stronie* urzędu jest wszystko oprócz godzin, w których urząd pracuje.'
  ),
  noun(
    'wyszukiwarka',
    'поисковик',
    'a search engine',
    'Wpisałam w *wyszukiwarkę* „ciasto bez pieczenia” i dostałam milion przepisów z piekarnikiem.'
  ),
  noun(
    'przeglądarka',
    'браузер',
    'a browser',
    'Mam otwartych w *przeglądarce* sześćdziesiąt kart i każda jest bardzo ważna.'
  ),
  verb(
    'wyszukać',
    'найти через поиск',
    'to search out, to look up',
    '*Wyszukałam* w sieci przepis na bułeczki i od razu poszłam po drożdże.',
    { pair: 'wyszukiwać' }
  ),
  verb(
    'skopiować',
    'скопировать',
    'to copy',
    '*Skopiowałem* przepis od Szarlotki słowo w słowo, a ciasto i tak wyszło inne.',
    { pair: 'kopiować' }
  ),
  verb(
    'wkleić',
    'вставить скопированное',
    'to paste',
    'Zamiast linku do przepisu *wkleiłam* cioci listę swoich długów.',
    { pair: 'wklejać' }
  ),
  verb(
    'wydrukować',
    'распечатать',
    'to print',
    '*Wydrukowałem* bilet na wszelki wypadek, a potem na wszelki wypadek jeszcze dwa.',
    { pair: 'drukować' }
  ),
  verb(
    'wysłać',
    'отправить',
    'to send',
    '*Wysłałam* życzenia o północy, żeby być pierwsza. Był dopiero listopad.',
    { pair: 'wysyłać' }
  ),
  verb(
    'odpisać',
    'ответить на сообщение',
    'to write back',
    'Pan Rudek *odpisuje* po tygodniu jednym słowem i uważa to za długi list.',
    { pair: 'odpisywać' }
  ),
  verb(
    'oddzwonić',
    'перезвонить',
    'to call back',
    'Obiecał *oddzwonić* za pięć minut. Nie powiedział tylko, którego dnia.',
    { pair: 'oddzwaniać' }
  ),
  noun(
    'aktualizacja',
    'обновление программы',
    'an update',
    'Telefon poprosił o *aktualizację* dokładnie w chwili, gdy dzwonił szef.'
  ),
  verb(
    'zawiesić się',
    'зависнуть',
    'to freeze, to crash',
    'Komputer *zawiesił się* sekundę przed tym, jak kliknęłam „zapisz”.',
    { also: ['zaciąć się'], pair: 'zawieszać się' }
  ),
  noun(
    'połączenie',
    'соединение, звонок',
    'a connection, a call',
    'Mam trzy nieodebrane *połączenia* od babci, czyli zupa już stygnie.'
  ),
  noun(
    'urządzenie',
    'устройство, прибор',
    'a device',
    'Dzejson kupił *urządzenie* do masażu i już trzeci dzień czyta instrukcję.',
    { like: ['sprzęt'] }
  ),
  noun(
    'sprzęt',
    'техника, оборудование',
    'equipment, kit',
    'Teodor ma taki *sprzęt* do kawy, że na samą kawę zabrakło mu pieniędzy.',
    { like: ['urządzenie'] }
  ),
  noun(
    'sieć',
    'сеть, связь',
    'a network',
    'Żeby złapać *sieć*, na działce trzeba stanąć na taborecie i nie oddychać.',
    { like: ['zasięg'] }
  ),
  noun(
    'wtyczka',
    'вилка электроприбора',
    'a plug',
    'Profesor szukał usterki godzinę, a *wtyczka* leżała sobie spokojnie na podłodze.'
  ),
  verb(
    'rozładować się',
    'разрядиться',
    'to run out of battery',
    'Telefon *rozładował się* w kolejce, więc musiałem patrzeć na ludzi.',
    { also: ['paść'], pair: 'rozładowywać się' }
  ),
  verb(
    'zablokować',
    'заблокировать',
    'to block, to lock',
    'Trzy razy wpisałem złe hasło i bank *zablokował* mnie na dobę.',
    { pair: 'blokować' }
  ),
  noun(
    'nadawca',
    'отправитель',
    'a sender',
    '*Nadawca* paczki podpisał się „Twój cichy wielbiciel”. Poznałam po piśmie: to mama.'
  ),
  noun(
    'odbiorca',
    'получатель, адресат',
    'a recipient',
    '*Odbiorca* przelewu to ja, więc proszę się nie krępować przy wpisywaniu kwoty.'
  ),
];

export const gaps: Record<string, Gap> = {
  hasło: [
    'Trzy razy wpisałem złe ___ i bank zablokował mi konto. Słusznie, ja też bym sobie nie zaufał.',
    'hasło | wiadro | pranie',
  ],
  zasięg: [
    'W piwnicy nie ma ___, więc nikt się do mnie nie dodzwoni. Siedzę tu od rana i bardzo mi się podoba.',
    'zasięgu | peronu | mrozu',
  ],
  ekran: [
    'Telefon wypadł mi z ręki. Cały ___ jest popękany i wszyscy na zdjęciach mają zmarszczki.',
    'ekran | nocleg | urlop',
  ],
  klawiatura: [
    'Wylałam kawę na ___ i teraz działa tylko litera „ż”. Piszę bardzo krótkie maile.',
    'klawiaturę | wycieczkę | podwyżkę',
  ],
  drukarka: [
    'Kto włożył do ___ różowy papier? Umowa wygląda jak zaproszenie na urodziny.',
    'drukarki | gorączki | przesiadki',
  ],
  plik: [
    'Nie mogę otworzyć tego ___. Nazywa się „ważne”, więc pewnie to zdjęcie kota.',
    'pliku | kataru | peronu',
  ],
  ładowarka: [
    'Telefon zaraz padnie, a ___ została w hotelu, w gniazdku za łóżkiem. Mają tam już całą kolekcję.',
    'ładowarka | patelnia | przesiadka',
  ],
  aplikacja: [
    'Mam w telefonie ___, która liczy kroki. Dziś naliczyła osiem, wszystkie do lodówki.',
    'aplikację | piwnicę | przesiadkę',
  ],
  powiadomienie: [
    'Telefon piszczy, bo ktoś na drugim końcu Polski zjadł obiad. Jak wyłączyć te ___?',
    'powiadomienia | zaświadczenia | lotniska',
  ],
  'zalogować się': [
    'Nie mogę się ___ na swoje konto. Hasło zna tylko mój stary komputer, a on milczy.',
    'zalogować | wyprowadzić | przeziębić',
  ],
  pobrać: [
    'Formularz można ___ ze strony urzędu, jeśli strona akurat ma dobry dzień.',
    'pobrać | usmażyć | zatrudnić',
  ],
  usunąć: [
    'Przez pomyłkę ___ pół prezentacji. Szef powiedział, że wreszcie jest dobra.',
    'usunęłam | zatrudniłam | ostrzygłam',
  ],
  wyłączyć: [
    '___ wreszcie ten telewizor, bo od godziny nikt go nie ogląda, nawet kot.',
    'Wyłącz | Podlej | Zwiedź',
  ],
  nagrać: [
    'Nie mogę teraz rozmawiać. ___ wiadomość po sygnale, najlepiej w punktach.',
    'Nagraj | Podlej | Usmaż',
  ],
  kliknąć: [
    'Nie ___ w ten link! Bank nigdy nie pisze „kochany kliencie”.',
    'klikaj | skręcaj | parkuj',
  ],
  udostępnić: [
    'Teodor ___ nam swój kalendarz i teraz wszyscy wiedzą, kiedy myje okna.',
    'udostępnił | usmażył | ostrzygł',
  ],
  strona: [
    'Przeczytałem tylko pierwszą ___ umowy, a było ich jeszcze dwanaście.',
    'stronę | kopertę | wtyczkę',
  ],
  wyszukiwarka: [
    'Nie znam adresu sklepu, więc wpisuję jego nazwę w ___ i klikam pierwszy wynik.',
    'wyszukiwarkę | drukarkę | ładowarkę',
  ],
  przeglądarka: [
    'Ta strona nie otwiera się w mojej starej ___. Muszę zainstalować nowszą wersję.',
    'przeglądarce | ładowarce | klawiaturze',
  ],
  wyszukać: [
    'Chciałem ___ w internecie numer do przychodni, ale telefon właśnie zgasł.',
    'wyszukać | wypłacić | wypełnić',
  ],
  skopiować: [
    'Po co przepisywać ten długi adres ręcznie? Wystarczy go ___ i wkleić.',
    'skopiować | wyłączyć | zablokować',
  ],
  wkleić: [
    'Skopiuj numer konta, a potem ___ go w odpowiednim polu, bez przepisywania.',
    'wklej | wyłącz | zainstaluj',
  ],
  wydrukować: [
    'Urząd chce to mieć na papierze, więc muszę ___ formularz w punkcie ksero.',
    'wydrukować | zapamiętać | usunąć',
  ],
  wysłać: [
    'Musisz mi jeszcze ___ adres, bo inaczej nie trafię na twoje urodziny.',
    'wysłać | usunąć | zablokować',
  ],
  odpisać: [
    'Napisałam do niego trzy razy, a on nie raczył nawet ___, choć widzę, że czytał.',
    'odpisać | odpocząć | odkręcić',
  ],
  oddzwonić: [
    'Dzwonił pan z serwisu i prosił, żeby do niego ___ przed szesnastą.',
    'oddzwonić | odebrać | odkręcić',
  ],
  aktualizacja: [
    'Po ostatniej ___ telefon ma inne ikonki i nic nie mogę znaleźć.',
    'aktualizacji | podwyżce | rocznicy',
  ],
  'zawiesić się': [
    'Komputer znowu się ___: kursor stoi i nie reaguje na żaden klawisz.',
    'zawiesił | zalogował | zapisał',
  ],
  połączenie: [
    'Źle cię słyszę, co drugie słowo znika. Chyba mamy słabe ___.',
    'połączenie | powiadomienie | zaproszenie',
  ],
  urządzenie: [
    'To małe ___ mierzy ciśnienie i samo wysyła wynik na telefon.',
    'urządzenie | zaświadczenie | wspomnienie',
  ],
  sprzęt: [
    'Do nagrania koncertu potrzebny jest porządny ___: mikrofony, kable i statywy.',
    'sprzęt | śpiewak | przepis',
  ],
  sieć: [
    'W tej piwnicy telefon nie łapie ___, więc z rozmową wychodzę na schody.',
    'sieci | wtyczki | klawiatury',
  ],
  wtyczka: [
    'Ta ___ nie pasuje do zagranicznego gniazdka, więc biorę na wyjazd przejściówkę.',
    'wtyczka | rura | śrubka',
  ],
  'rozładować się': [
    'Telefon mi się ___ w połowie drogi i dalej szedłem na pamięć, bez mapy.',
    'rozładował | zalogował | spakował',
  ],
  zablokować: [
    'Zgubiłam kartę, więc od razu dzwonię do banku, żeby ją ___.',
    'zablokować | przymierzyć | naprawić',
  ],
  nadawca: [
    'Na paczce nie ma ___, więc nie wiem, komu mam za nią podziękować.',
    'nadawcy | ceny | gwarancji',
  ],
  odbiorca: [
    'W polu „___” wpisz imię i nazwisko osoby, która ma dostać paczkę.',
    'odbiorca | nadawca | kurier',
  ],
};

export const signs: Record<string, Sign> = {
  hasło: 'key',
  zasięg: 'cellular',
  ekran: 'phone-portrait',
  klawiatura: 'keypad',
  drukarka: 'print',
  plik: 'document',
  ładowarka: 'battery-charging',
  aplikacja: 'apps',
  powiadomienie: 'notifications',
  'zalogować się': 'log-in',
  pobrać: 'cloud-download',
  usunąć: 'trash',
  wyłączyć: 'power',
  nagrać: 'mdi:record-rec',
  kliknąć: 'navigate',
  udostępnić: 'share-social',
  strona: 'mdi:book-open-page-variant',
  wyszukiwarka: 'mdi:search-web',
  przeglądarka: 'mdi:web-box',
  wyszukać: 'mdi:telescope',
  skopiować: 'mdi:content-copy',
  wkleić: 'mdi:content-paste',
  wydrukować: 'mdi:printer-check',
  wysłać: 'mdi:send',
  odpisać: 'mdi:reply',
  oddzwonić: 'mdi:phone-return',
  aktualizacja: 'mdi:update',
  'zawiesić się': 'mdi:robot-dead',
  połączenie: 'mdi:phone-classic',
  urządzenie: 'mdi:devices',
  sprzęt: 'mdi:toolbox',
  sieć: 'mdi:network',
  wtyczka: 'mdi:power-plug',
  'rozładować się': 'mdi:car-battery',
  zablokować: 'mdi:lock-smart',
  nadawca: 'mdi:upload',
  odbiorca: 'mdi:inbox-arrow-down',
};
