import type { Gap, Word } from '../../vocabulary.ts';
import { verb } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  verb(
    'przepisać',
    'переписать; выписать (лекарство)',
    'to copy out; to prescribe',
    'Lekarka *przepisała* mi spokój i dwa tygodnie urlopu. Szef tej recepty nie przyjął.',
    { like: ['skopiować', 'wypisać', 'zapisać', 'wystawić'], pair: 'przepisywać' }
  ),
  verb(
    'dopisać',
    'дописать, приписать (ещё что-то)',
    'to add (in writing)',
    'Nauczycielka *dopisała* pod moją pracą: „Proszę spać w nocy”.',
    { like: ['dodać', 'wpisać', 'zapisać', 'dołożyć', 'dosypać'], pair: 'dopisywać' }
  ),
  verb(
    'wypisać',
    'выписать (из больницы, из текста)',
    'to discharge (a patient); to write out',
    '*Wypisz* z tekstu wszystkie czasowniki, także te, których się boisz.',
    { like: ['przepisać', 'wypełnić', 'zapisać', 'wystawić'], pair: 'wypisywać' }
  ),
  verb(
    'wyrobić',
    'оформить (паспорт); с się – успеть',
    'to get (an ID); with się: to finish in time',
    'Muszę *wyrobić* nowy paszport, bo na starym zdjęciu nie poznaje mnie nawet mama.',
    { like: ['załatwić', 'zdążyć', 'dostać'], pair: 'wyrabiać' }
  ),
  verb(
    'dorobić',
    'подработать; сделать ещё один (ключ)',
    'to earn extra; to have (a key) copied',
    'Wieczorami *dorabiam* jako statysta w serialu. Wczoraj zagrałem plecy kelnera.',
    { like: ['zarobić'], pair: 'dorabiać' }
  ),
  verb(
    'przerobić',
    'переделать (одно в другое)',
    'to alter, to convert',
    'Teodor *przerobił* piwnicę na warsztat i teraz rower śpi w salonie.',
    { like: ['zmienić', 'poprawić'], pair: 'przerabiać' }
  ),
  verb(
    'odrobić',
    'сделать (уроки); наверстать',
    'to do (homework); to make up for',
    'Syn *odrabia* lekcje pod stołem, bo przy stole podobno nie ma atmosfery.',
    { like: ['uczynić', 'robić'], pair: 'odrabiać' }
  ),
  verb(
    'podrobić',
    'подделать',
    'to forge, to fake',
    'Ktoś *podrobił* ten obraz tak dobrze, że muzeum woli nie pytać, który jest prawdziwy.',
    { like: ['skopiować', 'podróbka', 'fałszywy', 'sztuczny'], pair: 'podrabiać' }
  ),
  verb(
    'nastawić',
    'поставить (будильник, суп), настроить',
    'to set (an alarm); to put on (to cook)',
    '*Nastawiłam* zupę, usiadłam na minutę i obudził mnie czujnik dymu.',
    {
      like: [
        'ustawić',
        'włączyć',
        'postawić',
        'założyć',
        'puszczać',
        'nałożyć',
        'zadać',
        'zajść',
        'zestaw',
        'wyznaczyć',
      ],
      pair: 'nastawiać',
    }
  ),
  verb(
    'odstawić',
    'отставить; отказаться (от кофе)',
    'to put aside; to give up (coffee, a drug)',
    '*Odstawiłam* kawę na całe trzy godziny. Biuro prosi, żebym do niej wróciła.',
    {
      like: ['odłożyć', 'przestać', 'zrezygnować', 'rzucić', 'poddać się', 'porzucić'],
      pair: 'odstawiać',
    }
  ),
  verb(
    'donieść',
    'принести ещё; донести, сообщить',
    'to bring more; to inform, to tell on',
    'Kelner *donosi* bułki, a my udajemy, że to wciąż te pierwsze.',
    { like: ['przynieść', 'zgłosić', 'poinformować', 'dostarczyć', 'dać znać'], pair: 'donosić' }
  ),
  verb(
    'unieść',
    'поднять, удержать (на весу)',
    'to lift, to be able to carry',
    'Ta torba waży czterdzieści kilo. *Uniosę* ją najwyżej wzrokiem.',
    { like: ['podnieść', 'nieść', 'utrzymać', 'powstrzymać', 'winda'], pair: 'unosić' }
  ),
  verb(
    'dołożyć',
    'доложить, добавить (ещё)',
    'to add, to put on some more',
    'Do prezentu *dołożyłam* paragon, bo znam gust mojej siostry.',
    { like: ['dodać', 'dopłacić', 'nałożyć', 'dosypać', 'dopisać'], pair: 'dokładać' }
  ),
  verb(
    'nałożyć',
    'положить (на тарелку); нанести (крем)',
    'to serve (food); to put on (cream, paint)',
    'Krem trzeba *nałożyć* na noc, a rano udawać, że działa.',
    {
      like: [
        'założyć',
        'położyć',
        'dołożyć',
        'włożyć',
        'puszczać',
        'nastawić',
        'podać',
        'służyć',
        'obsługiwać',
      ],
      pair: 'nakładać',
    }
  ),
  verb(
    'dopytać',
    'уточнить, спросить ещё раз',
    'to ask one more thing, to check',
    'Hydraulik powiedział, że zaraz będzie. Wolałam *dopytać*, czy jeszcze w tym miesiącu.',
    {
      like: ['wypytać', 'upewnić się', 'pytać', 'sprawdzić', 'kontrola', 'kontrolować'],
      pair: 'dopytywać',
    }
  ),
  verb(
    'wypytać',
    'расспросить, выспросить (обо всём)',
    'to question, to ask all about',
    'Dzejson *wypytał* mnie o całe życie, zanim skończył obcinać grzywkę.',
    { like: ['dopytać', 'pytać', 'pytanie'], pair: 'wypytywać' }
  ),
  verb(
    'rozmyślić się',
    'передумать',
    'to change one’s mind',
    'Zamówił zupę, *rozmyślił się*, zamówił pierogi i zjadł moje frytki.',
    { also: ['zmienić zdanie'], like: ['zastanowić się', 'zrezygnować', 'wycofać się'] }
  ),
  verb(
    'zamyślić się',
    'задуматься, уйти в свои мысли',
    'to be lost in thought',
    'Pan Rudek *zamyślił się* nad krzyżówką tak głęboko, że zaczął chrapać.',
    { like: ['zastanowić się', 'myśleć'] }
  ),
  verb(
    'przeczekać',
    'переждать',
    'to wait out, to sit out',
    'Wyprzedaż najlepiej *przeczekać* w domu, z dala od portfela.',
    { like: ['odczekać', 'czekać', 'przetrwać', 'wytrzymać'] }
  ),
  verb(
    'odczekać',
    'выждать (какое-то время)',
    'to wait (a set time)',
    'Farba miała działać pół godziny. *Odczekałam* dwa odcinki serialu i mam włosy jak marchewka.',
    { like: ['przeczekać', 'czekać'] }
  ),
  verb(
    'wygadać się',
    'проболтаться; выговориться',
    'to let a secret slip; to talk it out',
    'Karolina *wygadała się* o niespodziance. Na antenie.',
    { like: ['przyznać się', 'zdradzić'] }
  ),
  verb(
    'zagadać',
    'заговорить (с кем-то первым)',
    'to start talking to, to chat up',
    'W windzie ktoś do mnie *zagadał*. Od razu widać, że mieszka tu od niedawna.',
    { like: ['odezwać się', 'rozmawiać', 'gadać'], pair: 'zagadywać' }
  ),
  verb(
    'przespać się',
    'поспать, вздремнуть',
    'to get some sleep, to take a nap',
    '*Prześpij się* w pociągu, a ja popilnuję kanapek.',
    { also: ['zdrzemnąć się'], like: ['spać', 'wyspać się', 'zasnąć', 'drzemać'] }
  ),
  verb(
    'zaspać',
    'проспать (встать слишком поздно)',
    'to oversleep',
    '*Zaspałam*, ale za to jestem jedyną wypoczętą osobą na tym zebraniu.',
    { like: ['spóźnić się', 'przespać się'] }
  ),
  verb(
    'wyspać się',
    'выспаться',
    'to get enough sleep',
    '*Wyspałam się* i nagle polubiłam całą rodzinę.',
    { like: ['przespać się', 'spać', 'odpocząć', 'odespać'], pair: 'wysypiać się' }
  ),
  verb(
    'odespać',
    'отоспаться (после недосыпа)',
    'to catch up on lost sleep',
    '*Odsypiam* urlop z dziećmi. Potrzebny mi jeszcze jeden urlop.',
    { like: ['wyspać się', 'przespać się', 'odpocząć'], pair: 'odsypiać' }
  ),
  verb(
    'obejść się',
    'обойтись (без чего-то)',
    'to do without, to manage without',
    '„*Obejdę się* bez deseru” – powiedziała Szarlotka i wszyscy zaczęli się martwić.',
    { like: ['poradzić sobie'], pair: 'obchodzić się' }
  ),
  verb(
    'przejść się',
    'пройтись, прогуляться',
    'to go for a walk, to take a stroll',
    '*Przejdę się* po bułki. Jeśli nie wrócę do obiadu, szukajcie mnie w kawiarni.',
    { also: ['pospacerować', 'przespacerować się'], like: ['spacer', 'iść', 'chodzić'] }
  ),
  verb(
    'rozejść się',
    'разойтись, расстаться',
    'to split up; to go separate ways',
    '*Rozeszli się* dwa lata temu, ale hasło do filmów nadal mają wspólne.',
    { like: ['rozstać się', 'odejść'], pair: 'rozchodzić się' }
  ),
  verb(
    'dosiąść się',
    'подсесть (к кому-то за стол)',
    'to join somebody at their table',
    'Karolina *dosiadła się* do obcych ludzi i wstała od stołu z trójką znajomych.',
    {
      also: ['przysiąść się'],
      like: ['usiąść', 'dołączyć', 'przyłączyć się', 'przesiąść się'],
      pair: 'dosiadać się',
    }
  ),
  verb(
    'przesiąść się',
    'пересесть, сделать пересадку',
    'to change (trains), to move to another seat',
    'W Łodzi *przesiedliśmy się* w bardzo wygodny pociąg jadący w złą stronę.',
    {
      like: ['przesiadka', 'wsiąść', 'reszta', 'zmienić', 'zmiana', 'odmiana'],
      pair: 'przesiadać się',
    }
  ),
  verb(
    'zasiedzieć się',
    'засидеться (в гостях)',
    'to stay too long',
    'Profesor *zasiedział się* w bibliotece i rano sam ją otworzył.',
    { like: ['zostać', 'siedzieć'] }
  ),
  verb(
    'dosypać',
    'досыпать, подсыпать',
    'to add (sugar, flour)',
    'Ktoś *dosypał* soli do cukiernicy i całe biuro obudziło się po pierwszym łyku kawy.',
    { like: ['dodać', 'posolić', 'dołożyć', 'dopisać'], pair: 'dosypywać' }
  ),
  verb(
    'rozsypać',
    'рассыпать',
    'to spill (something dry), to scatter',
    'Ktoś *rozsypał* przed blokiem puzzle. Ułożyłam już całe niebo.',
    { like: ['rozlać', 'upuścić'], pair: 'rozsypywać' }
  ),
  verb(
    'przelać',
    'перевести (деньги); перелить',
    'to transfer (money); to pour over',
    '*Przelałam* ci dwadzieścia złotych za obiad. W tytule wpisałam „pyszne”.',
    {
      like: ['wpłacić', 'płacić', 'wysłać', 'przesłać', 'przekazać', 'przenieść'],
      pair: 'przelewać',
    }
  ),
  verb(
    'rozlać',
    'разлить, пролить',
    'to spill (a liquid)',
    '*Rozlałam* sok na klawiaturę i teraz litera „e” działa, kiedy chce.',
    { like: ['zalać', 'rozsypać', 'nalać'], pair: 'rozlewać' }
  ),
  verb(
    'dolać',
    'долить, подлить',
    'to top up, to pour some more',
    'Do zupy dwa razy *dolaliśmy* wody, a goście chwalą lekką kuchnię.',
    { like: ['nalać', 'dodać'], pair: 'dolewać' }
  ),
  verb(
    'dobiec',
    'добежать; доноситься (о звуке)',
    'to run as far as; to reach (of a sound)',
    '*Dobiegłam* do autobusu w ostatniej sekundzie. Niestety był to autobus szkolny.',
    {
      like: ['dotrzeć', 'zdążyć', 'dojść', 'osiągnąć', 'sięgnąć', 'osiągnąć cel'],
      pair: 'dobiegać',
    }
  ),
  verb(
    'wybiec',
    'выбежать',
    'to run out, to rush out',
    '*Wybiegłam* z domu w dwóch różnych butach. W pracy pytali, gdzie takie kupić.',
    { like: ['wyjść', 'uciec', 'wyskoczyć'], pair: 'wybiegać' }
  ),
  verb(
    'przecenić',
    'уценить; переоценить',
    'to mark down; to overestimate',
    '*Przecenili* ten płaszcz dzień po tym, jak go kupiłam. Omijam teraz tę ulicę.',
    { pair: 'przeceniać' }
  ),
  verb(
    'przejeść się',
    'объесться; приесться',
    'to overeat; to become boring',
    'Na weselu *przejadłam się* przy pierwszym daniu, a było ich jeszcze siedem.',
    { also: ['objeść się'], like: ['najeść się'] }
  ),
  verb(
    'zjechać',
    'съехать (с горы, с дороги)',
    'to go down; to pull off (a road)',
    'Na szczyt wjechałem w kwadrans, a *zjeżdżałem* do wieczora, głównie na plecach.',
    { like: ['zejść', 'skręcić', 'ściągnąć'], pair: 'zjeżdżać' }
  ),
  verb(
    'podjechać',
    'подъехать',
    'to drive up, to pull up',
    'Autobus *podjechał* punktualnie i cały przystanek ze zdziwieniem spojrzał na zegarki.',
    { like: ['podejść', 'przyjechać', 'dojechać', 'zbliżyć się'], pair: 'podjeżdżać' }
  ),
];

export const gaps: Record<string, Gap> = {
  przepisać: [
    'Kawa zalała mi zeszyt, więc całą niedzielę będę ___ notatki na czysto.',
    'przepisywać | podpisywać | dopisywać',
  ],
  dopisać: [
    'Na liście zakupów brakuje mleka i chleba. ___ je na końcu, zanim wyjdę do sklepu.',
    'Dopisz | Przepisz | Podpisz',
  ],
  wypisać: [
    'Dziadek czuje się już świetnie, więc jutro ___ go ze szpitala do domu.',
    'wypiszą | przepiszą | dopiszą',
  ],
  wyrobić: [
    'Mój dowód jest już nieważny, więc jutro idę do urzędu, żeby ___ sobie nowy.',
    'wyrobić | odrobić | przerobić',
  ],
  dorobić: [
    'Pensja jest mała, więc w weekendy mój brat ___ jako kelner na weselach.',
    'dorabia | przerabia | podrabia',
  ],
  przerobić: [
    'Stare dżinsy były już za krótkie, więc ciocia ___ je na torbę. Kieszenie się przydały.',
    'przerobiła | podrobiła | odrobiła',
  ],
  odrobić: [
    'Kto już ___ lekcje, może iść na boisko. Reszta najpierw kończy matematykę.',
    'odrobił | wyrobił | zarobił',
  ],
  podrobić: [
    'Syn ___ mój podpis na usprawiedliwieniu, ale tak ładnie, że nauczycielka od razu wiedziała, że to nie ja.',
    'podrobił | wyrobił | zarobił',
  ],
  nastawić: [
    'Egzamin jest o ósmej. ___ sobie budzik na szóstą i połóż telefon daleko od łóżka.',
    'Nastaw | Odstaw | Wystaw',
  ],
  odstawić: [
    'Lekarz kazał mi ___ sól i cukier, więc obiady smakują teraz jak gazeta.',
    'odstawić | przedstawić | nastawić',
  ],
  donieść: [
    'Przyszło osiem osób, a krzeseł mamy tu pięć. ___ jeszcze trzy z kuchni.',
    'Donieś | Odnieś | Unieś',
  ],
  unieść: [
    '___ trochę kanapę, a ja wyjmę spod niej klucze. Tylko nie puszczaj, dopóki mam tam rękę.',
    'Unieś | Przynieś | Wynieś',
  ],
  dołożyć: [
    'Ogień w kominku prawie zgasł. ___ drewna, bo zaraz będziemy siedzieć w kurtkach.',
    'Dołóż | Odłóż | Rozłóż',
  ],
  nałożyć: [
    'Przed wyjściem na plażę ___ na nos grubą warstwę kremu i wyglądała jak bałwan na urlopie.',
    'nałożyła | odłożyła | złożyła',
  ],
  dopytać: [
    'Urzędniczka wyjaśniła mi prawie wszystko, muszę tylko ___ o jeden szczegół: gdzie jest kasa.',
    'dopytać | odpytać | przepytać',
  ],
  wypytać: [
    'Na rodzinnym obiedzie ciocie ___ mnie o wszystko: gdzie pracuję, ile zarabiam i kiedy ślub.',
    'wypytywały | prosiły | oskarżały',
  ],
  'rozmyślić się': [
    'Buty z internetu można zwrócić w ciągu czternastu dni, jeśli się pan ___.',
    'rozmyśli | zamyśli | domyśli',
  ],
  'zamyślić się': [
    'Przepraszam, ___ się i nie słyszałam ani słowa. O czym mówiłeś?',
    'zamyśliłam | rozmyśliłam | domyśliłam',
  ],
  przeczekać: [
    'Ulewa zaraz minie. Wejdźmy do kawiarni i ___ ją przy gorącej herbacie.',
    'przeczekajmy | doczekajmy | zaczekajmy',
  ],
  odczekać: [
    'Wyłącz router, ___ trzydzieści sekund i włącz go jeszcze raz.',
    'odczekaj | doczekaj | zaoszczędź',
  ],
  'wygadać się': [
    'Nie mów bratu o prezencie, bo zaraz się ___ i nie będzie żadnej niespodzianki.',
    'wygada | dogada | nagada',
  ],
  zagadać: [
    'Podoba ci się ta dziewczyna? Nie stój pod ścianą, tylko podejdź i ___ do niej.',
    'zagadaj | wygadaj | przegadaj',
  ],
  'przespać się': [
    'Nie odpowiadaj od razu na taką ofertę. ___ się z tym i zadzwoń do nich jutro.',
    'Prześpij | Przebierz | Przejedz',
  ],
  zaspać: [
    'Budzik nie zadzwonił, więc ___ i na egzamin wpadłam pół godziny po czasie.',
    'zaspałam | zdążyłam | zasnęłam',
  ],
  'wyspać się': [
    'Wiertarka od siódmej, a w nocy impreza za ścianą. Kiedy ja mam się ___?',
    'wyspać | obudzić | spóźnić',
  ],
  odespać: [
    'Egzaminy już za mną, teraz muszę ___ trzy nieprzespane noce.',
    'odespać | zaspać | odwołać',
  ],
  'obejść się': [
    'Sól się skończyła? Nie szkodzi, ___ się bez niej, ser i tak jest słony.',
    'obejdziemy | rozejdziemy | pogodzimy',
  ],
  'przejść się': [
    'Siedzimy przy stole od trzech godzin. ___ się po parku, zanim podadzą drugi deser.',
    'Przejdźmy | Przesiądźmy | Prześpijmy',
  ],
  'rozejść się': [
    'Mecz się skończył i kibice powoli ___ się do domów.',
    'rozchodzą | obchodzą | zatrzymują',
  ],
  'dosiąść się': [
    'Przepraszam, nie ma już wolnych stolików. Czy mogę się do pani ___?',
    'dosiąść | rozsiąść | zasiedzieć',
  ],
  'przesiąść się': [
    'Ten autobus nie jedzie do centrum. Przy szpitalu musisz się ___ w tramwaj.',
    'przesiąść | dosiąść | rozsiąść',
  ],
  'zasiedzieć się': [
    'Ojej, już pierwsza w nocy! ___ się u was, a mieliśmy wpaść tylko na kwadrans.',
    'Zasiedzieliśmy | Przesiedliśmy | Dosiedliśmy',
  ],
  dosypać: [
    'Ta herbata wcale nie jest słodka. ___ mi jeszcze łyżeczkę cukru.',
    'Dosyp | Dolej | Rozsyp',
  ],
  rozsypać: [
    'Torba pękła i ryż ___ się po całej kuchni. Do świąt będę go znajdować w szufladach.',
    'rozsypał | rozlał | dosypał',
  ],
  przelać: [
    'Proszę ___ czynsz na konto właściciela do dziesiątego dnia miesiąca.',
    'przelać | rozlać | nalać',
  ],
  rozlać: [
    'Kelner potknął się i ___ zupę na podłogę. Kucharz już nalewa drugą porcję.',
    'rozlał | podlał | dolał',
  ],
  dolać: [
    'Herbata jest dla mnie za mocna. ___ mi, proszę, trochę gorącej wody.',
    'Dolej | Dosyp | Wylej',
  ],
  dobiec: [
    'W maratonie wystartowało sto osób, ale do mety ___ tylko siedemdziesiąt. Reszta wróciła tramwajem.',
    'dobiegło | wybiegło | odbiegło',
  ],
  wybiec: [
    'Dzwonek! Dzieci w sekundę ___ z klasy, a w środku został tylko nauczyciel.',
    'wybiegły | wbiegły | podbiegły',
  ],
  przecenić: [
    'Po świętach sklep ___ bombki o siedemdziesiąt procent, więc mam zapas na dziesięć lat.',
    'przecenił | docenił | wycenił',
  ],
  'przejeść się': [
    'Boli mnie brzuch, bo ___ się tortem. Trzy kawałki to jednak za dużo.',
    'przejadłam | podzieliłam | pobrudziłam',
  ],
  zjechać: [
    'Kończy nam się paliwo. Na najbliższym węźle ___ z autostrady i poszukaj stacji.',
    'zjedź | wjedź | podjedź',
  ],
  podjechać: [
    'Mam dwie ciężkie walizki. Niech taksówka ___ pod same drzwi, a nie na drugą stronę ulicy.',
    'podjedzie | odjedzie | wyjedzie',
  ],
};

export const signs: Record<string, Sign> = {
  przepisać: 'fa:copy',
  dopisać: 'fa:pen-to-square',
  wypisać: 'fa:prescription',
  wyrobić: 'fa:id-card',
  dorobić: 'fa:coins',
  przerobić: 'fa:screwdriver-wrench',
  odrobić: 'fa:book-open-reader',
  nastawić: 'mdi:alarm-multiple',
  unieść: 'fa:weight-hanging',
  dołożyć: 'fa:plus',
  dopytać: 'fa:question',
  wypytać: 'mdi:microphone-question',
  'rozmyślić się': 'fa:rotate-left',
  'zamyślić się': 'fa:cloud',
  przeczekać: 'fa:umbrella',
  odczekać: 'fa:stopwatch',
  'wygadać się': 'fa:bullhorn',
  zagadać: 'fa:message',
  'przespać się': 'fa:bed',
  zaspać: 'fa:bell-slash',
  'wyspać się': 'fa:sun',
  odespać: 'fa:moon',
  'przejść się': 'fa:person-walking',
  'rozejść się': 'mdi:source-fork',
  'dosiąść się': 'fa:chair',
  'przesiąść się': 'fa:train-subway',
  'zasiedzieć się': 'fa:couch',
  przelać: 'mdi:checkbook-arrow-right',
  rozlać: 'fa:droplet',
  dolać: 'mdi:kettle-steam',
  dobiec: 'fa:flag-checkered',
  wybiec: 'fa:person-running',
  przecenić: 'fa:percent',
  'przejeść się': 'fa:burger',
  zjechać: 'fa:person-skiing',
  podjechać: 'fa:taxi',
};
