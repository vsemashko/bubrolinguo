import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  verb(
    'zmienić',
    'изменить, поменять',
    'to change',
    'Dzejson *zmienił* kolor włosów z brązowego na rudy i mama spytała go, do kogo przyszedł.',
    { like: ['wymienić'], pair: 'zmieniać' }
  ),
  verb(
    'zwiększyć',
    'увеличить',
    'to increase',
    'Teodor *zwiększył* liczbę budzików z dwóch do pięciu. Teraz budzi też drugie piętro.',
    { like: ['zmienić'], pair: 'zwiększać' }
  ),
  verb(
    'zmniejszyć',
    'уменьшить',
    'to reduce',
    'Miałem *zmniejszyć* ilość kawy, więc kupiłem mniejszy kubek. Piję teraz dwa razy częściej.',
    { like: ['zmienić', 'skrócić'], pair: 'zmniejszać' }
  ),
  verb(
    'skrócić',
    'сократить, укоротить',
    'to shorten',
    'Postanowiliśmy *skrócić* sobie drogę przez las. Wróciliśmy w poniedziałek.',
    { like: ['zmniejszyć', 'zmienić'], pair: 'skracać' }
  ),
  verb(
    'pogorszyć się',
    'ухудшиться',
    'to get worse',
    'Moje pismo *pogorszyło się* tak, że w sklepie nie umiem przeczytać własnej listy.',
    { like: ['zmienić'], pair: 'pogarszać się' }
  ),
  verb(
    'rozwijać',
    'развивать',
    'to develop',
    'Mama każe mi *rozwijać* talenty. Na razie najlepiej wychodzi mi leżenie.',
    { like: ['zwiększyć'], pair: 'rozwinąć' }
  ),
  verb(
    'powodować',
    'вызывать, быть причиной',
    'to cause',
    'Kartka „darmowe ciasto” *spowodowała* korek na naszym korytarzu.',
    { pair: 'spowodować' }
  ),
  verb(
    'zniknąć',
    'исчезнуть',
    'to disappear',
    'Z lodówki *zniknął* tort. Śledztwo prowadzi Dzejson, ten z okruszkami na koszulce.',
    { pair: 'znikać' }
  ),
  verb(
    'pojawić się',
    'появиться',
    'to appear, to turn up',
    'Wystarczy otworzyć chipsy, a w kuchni *pojawia się* cała rodzina.',
    { also: ['zjawić się'], pair: 'pojawiać się' }
  ),
  verb(
    'stać się',
    'стать; случиться',
    'to become; to happen',
    'Odkąd mam w biurku ładowarkę do każdego telefonu, *stałam się* najpopularniejszą osobą w pracy.',
    { pair: 'stawać się' }
  ),
  verb(
    'zostawić',
    'оставить',
    'to leave (behind)',
    'Na czas urlopu *zostawiliśmy* babci klucze, kwiaty i czekoladę. Klucze i kwiaty nadal są.',
    { pair: 'zostawiać' }
  ),
  verb(
    'brakować',
    'не хватать',
    'to be missing, to be short of',
    'Mieszkanie jest idealne. *Brakuje* w nim tylko okien i podłogi.',
    { pair: 'zabraknąć' }
  ),
  verb(
    'wystarczyć',
    'хватить, быть достаточно',
    'to be enough',
    'Nie nakładaj mi więcej pierogów, trzy talerze *wystarczą*. Na razie.',
    { also: ['starczyć'], like: ['dość'], pair: 'wystarczać' }
  ),
  verb(
    'dodać',
    'добавить',
    'to add',
    'Szarlotka *dodała* do ciasta chili i czeka, kto pierwszy coś powie.',
    { pair: 'dodawać' }
  ),
  verb(
    'zawierać',
    'содержать (в составе)',
    'to contain',
    'Ten sok *zawiera* wodę, cukier i zdjęcie pomarańczy.'
  ),
  noun(
    'większość',
    'большинство, большая часть',
    'the majority, most',
    'Przez *większość* dnia profesor szuka okularów. Wieczorem znajduje cudze.',
    { like: ['mnóstwo'] }
  ),
  noun(
    'mnóstwo',
    'множество, очень много',
    'lots of, loads of',
    'Zostało nam *mnóstwo* czasu, więc jak zwykle się spóźnimy.',
    { also: ['masa', 'pełno'], like: ['większość', 'dość'] }
  ),
  other(
    'prawie',
    'почти, чуть не',
    'almost',
    'Jestem *prawie* gotowa. Znajdź sobie krzesło i dobrą książkę.',
    { also: ['niemal'], like: ['około', 'dość'] }
  ),
  other(
    'około',
    'около, примерно',
    'about, around',
    'Pociąg przyjedzie *około* ósmej. Rano czy wieczorem, tego nie powiedzieli.',
    { also: ['mniej więcej', 'koło'], like: ['prawie'] }
  ),
  other(
    'ponad',
    'больше, свыше (числа)',
    'over, more than',
    'Egzamin trwał *ponad* godzinę: sześćdziesiąt minut pisania i dziesięć szukania długopisu.',
    { also: ['powyżej', 'więcej niż'], like: ['około'] }
  ),
  other(
    'zbyt',
    'слишком',
    'too (much)',
    'Łóżko było *zbyt* wygodne, żeby zdążyć na poranny wykład.',
    { also: ['za'], like: ['dość'] }
  ),
  other(
    'dość',
    'довольно; хватит',
    'quite; enough',
    'Egzamin był podobno *dość* łatwy. Tak mówi pani, która go układała.',
    { also: ['dosyć'], like: ['zbyt', 'wystarczyć', 'prawie'] }
  ),
  other(
    'o wiele',
    'намного, гораздо',
    'much, far (better, more)',
    'Obiad smakuje *o wiele* lepiej, kiedy gotuje go ktoś inny.',
    { also: ['znacznie', 'dużo'] }
  ),
  verb(
    'zniszczyć',
    'испортить, уничтожить',
    'to destroy, to ruin',
    'Pies *zniszczył* poradnik „Jak wychować psa”. Zęby ma, jak widać, zdrowe.',
    { pair: 'niszczyć' }
  ),
  verb(
    'dotyczyć',
    'касаться (темы, дела)',
    'to concern, to be about',
    'Zebranie *dotyczyło* oszczędzania czasu i trwało cztery godziny.'
  ),
  verb(
    'zależeć',
    'зависеть; быть важным',
    'to depend; to matter',
    'Pan Rudek jest miły albo nie. *Zależy*, czy ktoś go obudził.'
  ),
  verb(
    'należeć',
    'принадлежать',
    'to belong',
    'Ten parasol nie *należy* do mnie. Poprzedni też nie należał.'
  ),
  verb(
    'stracić',
    'потерять, лишиться',
    'to lose (time, a job)',
    '*Straciłam* pół dnia w kolejce, a okienko zamknęli dokładnie przede mną.',
    { like: ['zgubić'], pair: 'tracić' }
  ),
  verb(
    'zyskać',
    'получить, выиграть (время)',
    'to gain',
    'Przełożyli egzamin i *zyskałam* dwa dni na naukę. Zaczęłam od mycia okien.',
    { like: ['wygrać'], pair: 'zyskiwać' }
  ),
];

export const gaps: Record<string, Gap> = {
  zmienić: [
    'Szef ___ godzinę zebrania z dziewiątej na siódmą. Poduszki można przynieść własne.',
    'zmienił | sprawdził | zapamiętał',
  ],
  zwiększyć: [
    'Gości jest trzydziestu, a siedzieć może dziesięciu. Trzeba ___ liczbę krzeseł, więc idę po taborety.',
    'zwiększyć | zmniejszyć | skrócić',
  ],
  zmniejszyć: [
    'Pieniądze kończą się nam w połowie miesiąca. Trzeba ___ wydatki, więc w restauracji będziemy tylko czytać menu.',
    'zmniejszyć | zwiększyć | powtórzyć',
  ],
  skrócić: [
    'Mam na scenie pięć minut, a moje przemówienie trwa dwadzieścia. Muszę je ___, więc żegnajcie, anegdoty.',
    'skrócić | przedłużyć | powtórzyć',
  ],
  'pogorszyć się': [
    'Rano tylko kropiło, a teraz leje i grzmi. Pogoda się ___, więc piknik jest na dywanie.',
    'pogorszyła | poprawiła | uspokoiła',
  ],
  rozwijać: [
    'Czytanie kryminałów ___ wyobraźnię: od wczoraj boję się własnej piwnicy.',
    'rozwija | usypia | wyłącza',
  ],
  powodować: [
    'Śnieg ___ duże opóźnienia pociągów, więc na peronie lepimy już trzeciego bałwana.',
    'powoduje | skraca | usuwa',
  ],
  zniknąć: [
    'W pralce ___ mi skarpetki: wkładam dziesięć, a wyjmuję siedem.',
    'znikają | schną | pachną',
  ],
  'pojawić się': [
    'Przestało padać i na niebie ___ się tęcza. Na ulicy od razu trzydzieści osób wyjęło telefony.',
    'pojawiła | schowała | spóźniła',
  ],
  'stać się': [
    'Kucharz z naszej stołówki nagrał film o kluskach, ___ się gwiazdą internetu i teraz fani proszą go o autograf.',
    'stał | zachwycił | znudził',
  ],
  zostawić: [
    'Wracam późno, ale ___ ci obiad na kuchence. Wystarczy go podgrzać i głośno pochwalić.',
    'zostawiłam | zjadłam | wyrzuciłam',
  ],
  brakować: [
    'Dziś nie będzie pizzy. ___ nam sera, sosu i mąki, za to pudełko mamy piękne.',
    'Brakuje | Wystarcza | Przybywa',
  ],
  wystarczyć: [
    'Na cały weekend ___ mi jedna książka i jeden koc. Po co mi aż trzy walizki?',
    'wystarczy | przeszkodzi | zginie',
  ],
  dodać: [
    'Zupa nie ma smaku, ___ trochę soli. Trochę, a nie całe opakowanie!',
    'dodaj | usuń | wyrzuć',
  ],
  zawierać: [
    'Masz uczulenie na mleko, a ten sos ___ śmietanę. Zjem go więc za ciebie, nie dziękuj.',
    'zawiera | zastępuje | udaje',
  ],
  większość: [
    'Siedemnaście osób z dwudziestu, czyli ___ grupy, woli sernik. Pozostałe trzy jeszcze go nie próbowały.',
    'większość | połowa | reszta',
  ],
  mnóstwo: [
    'W lesie było ___ grzybów. Wróciliśmy z pełnymi koszami, plecakami i czapkami.',
    'mnóstwo | bardzo mało | tylko kilka',
  ],
  prawie: [
    'Przeczytałam ___ całą książkę. Zostały dwie strony, a ja nadal nie wiem, kto ukradł obraz.',
    'prawie | nawet | naprawdę',
  ],
  około: [
    'Wrócę ___ dziewiątej: może kwadrans wcześniej, a może kwadrans później. Zależy, ile ciocia ma do opowiedzenia.',
    'około | do | od',
  ],
  ponad: [
    'Muszę dopłacić, bo moja walizka waży ___ dziesięć kilo, a limit to równo dziesięć. Kapelusza jednak nie wyjmę.',
    'ponad | prawie | tylko',
  ],
  zbyt: [
    'Szafa ma metr, a drzwi osiemdziesiąt centymetrów. Szafa jest więc ___ szeroka i na razie stoi na klatce.',
    'zbyt | równie | niezbyt',
  ],
  dość: [
    'Mam już ___ tego hałasu! Wiercą od rana i nawet kołdra na głowie nie pomaga.',
    'dość | za mało | niewiele',
  ],
  'o wiele': [
    'Pociąg jedzie dwie godziny, a autobus siedem. Pociąg jest więc ___ szybszy, ale nie pokazują w nim filmów.',
    'o wiele | o kwadrans | tylko trochę',
  ],
  zniszczyć: [
    'Nie pierz tego swetra w dziewięćdziesięciu stopniach, bo go ___. Chyba że ma być dla lalki.',
    'zniszczysz | naprawisz | zgubisz',
  ],
  dotyczyć: [
    'Moje ogłoszenie ___ sprzedaży roweru, a nie pracy w cyrku. Proszę już nie pytać o lwa.',
    'dotyczy | odmawia | unika',
  ],
  zależeć: [
    'Tramwaj czy spacer? Wszystko ___ od pogody, a o piątej rano ona sama jeszcze nie wie.',
    'zależy | odpoczywa | ucieka',
  ],
  należeć: [
    'Ten pies nie ___ do nas. On tylko codziennie je śniadanie w naszej kuchni, a potem wraca do siebie.',
    'należy | zagląda | wchodzi',
  ],
  stracić: [
    'Zamknęli fabrykę i wujek ___ pracę. Odpoczywał dwa dni, a teraz naprawia nam wszystko po kolei.',
    'stracił | dostał | wybrał',
  ],
  zyskać: [
    'Odkąd można tu wypić dobrą kawę, księgarnia ___ wielu klientów. Niektórzy kupują nawet książki.',
    'zyskała | straciła | przestraszyła',
  ],
};

export const signs: Record<string, Sign> = {
  zmienić: 'mdi:sync',
  zwiększyć: 'mdi:plus-circle',
  zmniejszyć: 'mdi:minus-circle',
  skrócić: 'mdi:ruler',
  'pogorszyć się': 'mdi:thumb-down',
  rozwijać: 'mdi:seed',
  powodować: 'mdi:ray-start-arrow',
  zniknąć: 'mdi:vanish',
  'pojawić się': 'mdi:creation',
  'stać się': 'mdi:auto-fix',
  zostawić: 'mdi:location-exit',
  brakować: 'mdi:progress-question',
  wystarczyć: 'mdi:check-bold',
  dodać: 'mdi:plus',
  zawierać: 'mdi:box',
  większość: 'mdi:crowd',
  mnóstwo: 'mdi:dots-grid',
  prawie: 'mdi:tilde',
  około: 'mdi:approximately-equal-box',
  ponad: 'mdi:greater-than',
  zbyt: 'mdi:weight-kilogram',
  dość: 'mdi:gauge-full',
  'o wiele': 'mdi:podium-gold',
  zniszczyć: 'mdi:bomb',
  dotyczyć: 'mdi:magnify',
  zależeć: 'mdi:source-merge',
  należeć: 'mdi:folder',
  stracić: 'mdi:cash-refund',
  zyskać: 'mdi:arrow-up-bold-circle',
};
