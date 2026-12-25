import type { Glyph } from '../../../ui/Key';
import type { Gap, Word } from '../../vocabulary.ts';
import { noun, other, verb } from './make.ts';

export const vocabulary: Word[] = [
  noun(
    'przystanek',
    'остановка',
    'a bus or tram stop',
    'Pan Rudek siedzi na *przystanku*, choć nigdzie nie jedzie. Tam najlepiej się narzeka.'
  ),
  noun(
    'korek',
    'пробка',
    'a traffic jam',
    'Stoimy w *korku* tak długo, że znamy już imiona wszystkich psów dookoła.'
  ),
  noun(
    'skrzyżowanie',
    'перекрёсток',
    'a crossroads',
    'Na *skrzyżowaniu* Dzejson rusza ostatni, bo przepuszcza nawet gołębie.'
  ),
  noun(
    'chodnik',
    'тротуар',
    'a pavement',
    'Pan Rudek odśnieżył *chodnik* przed domem i teraz nikomu nie pozwala po nim chodzić.'
  ),
  noun(
    'przejście',
    'пешеходный переход',
    'a pedestrian crossing',
    'Na *przejściu* pies zatrzymał się na czerwonym, a profesor poszedł dalej.',
    { also: ['przejście dla pieszych', 'pasy'] }
  ),
  noun(
    'objazd',
    'объезд',
    'a diversion, a detour',
    'Przez *objazd* trafiliśmy do wsi, której nie ma na mapie, ale jest w niej świetny bar.'
  ),
  noun(
    'mandat',
    'штраф',
    'a fine',
    'Dostałem *mandat* za zbyt wolną jazdę. Policjant też nie mógł w to uwierzyć.',
    { also: ['grzywna'] }
  ),
  verb(
    'zaparkować',
    'припарковаться',
    'to park',
    'Dzejson *zaparkował* tak ciasno, że musiał wysiadać przez bagażnik.',
    { pair: 'parkować' }
  ),
  verb(
    'skręcić',
    'повернуть, свернуть',
    'to turn left or right',
    'Nawigacja kazała *skręcić* w lewo. Krowa na tej drodze była innego zdania.',
    { pair: 'skręcać' }
  ),
  verb(
    'wysiąść',
    'выйти из транспорта',
    'to get off',
    '*Wysiedliśmy* o jeden przystanek za wcześnie i odkryliśmy najlepszą cukiernię w mieście.',
    { pair: 'wysiadać' }
  ),
  noun(
    'rozkład jazdy',
    'расписание транспорта',
    'a timetable',
    'Według *rozkładu jazdy* autobus już tu jest. Tylko my go nie widzimy.',
    { like: ['grafik'] }
  ),
  noun(
    'wypadek',
    'авария, несчастный случай',
    'an accident',
    'Zderzyły się dwa wózki sklepowe. W *wypadku* ucierpiały tylko jajka.',
    { like: ['awaria'] }
  ),
  noun(
    'kierowca',
    'водитель',
    'a driver',
    '*Kierowca* poczekał na Bocianę, bo tak pięknie wołała za autobusem.'
  ),
  noun(
    'prawo jazdy',
    'водительские права',
    'a driving licence',
    'Profesor zdał na *prawo jazdy* za siódmym razem, kiedy egzaminator przeszedł na emeryturę.'
  ),
  other(
    'zatłoczony',
    'переполненный, многолюдный',
    'crowded',
    'W *zatłoczonym* tramwaju pan Rudek przez całą drogę trzymał czyjś tort.',
    { also: ['przepełniony'] }
  ),
  noun('most', 'мост', 'a bridge', 'Ten *most* budują tak długo, że rzeka zdążyła zmienić zdanie.'),
];

export const gaps: Record<string, Gap> = {
  przystanek: [
    'To jest ___ na żądanie. Jeśli nie pomachasz, autobus pojedzie dalej.',
    'przystanek | plecak | sufit',
  ],
  korek: [
    'Stoimy w ___ już godzinę, a nawigacja mówi: „Jesteś na najszybszej trasie”.',
    'korku | kwadransie | paragonie',
  ],
  skrzyżowanie: [
    'Na tym ___ zepsuły się światła i kierowcy machają do siebie: „Pan pierwszy!”.',
    'skrzyżowaniu | zaświadczeniu | zaproszeniu',
  ],
  chodnik: [
    'Nie jedź rowerem po ___, tu chodzą ludzie. Ścieżka rowerowa jest obok.',
    'chodniku | wniosku | grafiku',
  ],
  przejście: [
    'Nie przebiegaj przez ulicę, ___ dla pieszych jest dwadzieścia metrów dalej.',
    'przejście | lotnisko | wiadro',
  ],
  objazd: [
    'Główna droga jest zamknięta, więc jedziemy ___ przez trzy wsie i jedno podwórko.',
    'objazdem | czynszem | paragonem',
  ],
  mandat: [
    'Policjant wypisał mi ___ za rozmowę przez telefon. Dzwoniła mama z pytaniem, czy jadę ostrożnie.',
    'mandat | peron | katar',
  ],
  zaparkować: [
    'Gdzie mogę tu ___ samochód na godzinę? Wszędzie stoją rowery.',
    'zaparkować | podpisać | wypełnić',
  ],
  skręcić: [
    'Za apteką trzeba ___ w prawo, a potem iść prosto aż do dworca.',
    'skręcić | ściszyć | ostrzyc',
  ],
  wysiąść: [
    'Przepraszam, czy pan teraz ___? To mój przystanek, a pan stoi w drzwiach.',
    'wysiada | stygnie | zdrowieje',
  ],
  'rozkład jazdy': [
    'Sprawdź w ___, kiedy mamy ostatni autobus. Profesor zaczął opowiadać o ślimakach.',
    'rozkładzie jazdy | prawie jazdy | dowodzie osobistym',
  ],
  wypadek: [
    'Po ___ na autostradzie policja zamknęła jeden pas i wszyscy jadą bardzo wolno.',
    'wypadku | czynszu | paragonie',
  ],
  kierowca: [
    'Proszę nie rozmawiać z ___ w czasie jazdy. Zwłaszcza o tym, jak powinien jechać.',
    'kierowcą | receptą | przesiadką',
  ],
  'prawo jazdy': [
    'Żeby wypożyczyć samochód, trzeba mieć ___, a nie tylko okulary przeciwsłoneczne.',
    'prawo jazdy | rozkład jazdy | klatkę schodową',
  ],
  zatłoczony: [
    'Metro jest rano tak ___, że czytam gazetę sąsiada, nawet kiedy nie chcę.',
    'zatłoczone | umeblowane | kwaśne',
  ],
  most: [
    'Drugi brzeg Wisły widać stąd świetnie, ale najbliższy ___ jest dziesięć kilometrów dalej.',
    'most | czynsz | kaszel',
  ],
};

export const signs: Record<string, Glyph> = {
  przystanek: 'bus',
  korek: 'stop-circle',
  skrzyżowanie: 'move',
  chodnik: 'footsteps',
  przejście: 'reorder-four',
  objazd: 'arrow-redo',
  mandat: 'ban',
  zaparkować: 'car',
  skręcić: 'return-up-forward',
  wysiąść: 'exit',
  'rozkład jazdy': 'time',
  wypadek: 'warning',
  kierowca: 'speedometer',
  'prawo jazdy': 'car-sport',
  zatłoczony: 'contract',
  most: 'link',
};
