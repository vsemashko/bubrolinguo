import type { Glyph } from '../../../ui/Key';
import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb } from './make.ts';

export const vocabulary: Word[] = [
  noun(
    'burza',
    'гроза',
    'a thunderstorm',
    'W czasie *burzy* pies siedzi pod łóżkiem, a obok niego pan Rudek.',
    { like: ['ulewa'] }
  ),
  noun(
    'ulewa',
    'ливень',
    'a downpour',
    'Umyłem samochód i od razu przyszła *ulewa*. Działa za każdym razem.',
    { also: ['ulewny deszcz'], like: ['burza'] }
  ),
  noun(
    'upał',
    'жара',
    'heat, a heatwave',
    'W takie *upały* pan Rudek codziennie odwiedza bank, bo mają tam klimatyzację.'
  ),
  noun(
    'mróz',
    'мороз',
    'a frost, freezing weather',
    'Jest dwadzieścia stopni *mrozu*, a Dzejson nadal chodzi w krótkim rękawku.'
  ),
  noun(
    'mgła',
    'туман',
    'a fog',
    '*Mgła* była tak gęsta, że profesor przez kwadrans czekał na autobus przed czyimś garażem.'
  ),
  noun(
    'błoto',
    'грязь на земле',
    'mud',
    'Pies wrócił ze spaceru cały w *błocie* i od razu położył się na białej kanapie.'
  ),
  noun('cień', 'тень', 'a shadow, shade', 'Usiądźmy w *cieniu*, bo moje lody to już prawie zupa.'),
  noun(
    'prognoza',
    'прогноз',
    'a forecast',
    'Według *prognozy* miało dziś nie padać. Do pracy prawie dopłynąłem.',
    { also: ['prognoza pogody'] }
  ),
  noun(
    'parasol',
    'зонт',
    'an umbrella',
    'Profesor zostawił w tramwaju już trzeci *parasol*. Za to w domu ma cztery cudze.',
    { also: ['parasolka'] }
  ),
  noun(
    'kałuża',
    'лужа',
    'a puddle',
    'Na całej ulicy jest jedna *kałuża*, a profesor i tak w nią wszedł.'
  ),
  noun(
    'komar',
    'комар',
    'a mosquito',
    'Całą noc polowałam na jednego *komara*. Rano on wyglądał lepiej niż ja.'
  ),
  noun(
    'grzyb',
    'гриб',
    'a mushroom',
    'Po czterech godzinach w lesie mamy jednego *grzyba* i trzy wersje tego, kto go znalazł.'
  ),
  noun(
    'liść',
    'лист на дереве',
    'a leaf',
    'Teodor zgrabił wszystkie *liście* i dokładnie wtedy zaczęło wiać.'
  ),
  noun(
    'jezioro',
    'озеро',
    'a lake',
    'Szukaliśmy *jeziora* bez ludzi. Wszyscy wpadli na ten sam pomysł.'
  ),
  verb(
    'zmarznąć',
    'замёрзнуть',
    'to get cold',
    'Tak *zmarzłam* na przystanku, że przytuliłam się do automatu z kawą.',
    { pair: 'marznąć' }
  ),
  verb(
    'wiać',
    'дуть (о ветре)',
    'to blow (of the wind)',
    'Nad morzem tak *wiało*, że ręcznik pana Rudka wrócił do hotelu przed nim.',
    { pair: 'zawiać' }
  ),
];

export const gaps: Record<string, Gap> = {
  burza: [
    'Błyska się i grzmi, czyli ___ jest blisko. Pies już siedzi w szafie.',
    'burza | mgła | kałuża',
  ],
  ulewa: [
    'W taką ___ ulice zamieniają się w rzeki, a parasol tylko przeszkadza.',
    'ulewę | mgłę | podwyżkę',
  ],
  upał: ['W taki ___ nawet gołębie na rynku szukają cienia i zimnej wody.', 'upał | mróz | katar'],
  mróz: [
    'Przez tydzień był taki ___, że zamarzło jezioro, a cała wieś wyjęła łyżwy.',
    'mróz | upał | hałas',
  ],
  mgła: [
    'Przez tę ___ nie widać nawet końca ulicy. Do piekarni prowadzi nas zapach.',
    'mgłę | kałużę | prognozę',
  ],
  błoto: [
    'Po deszczu na tej ścieżce jest takie ___, że zostały w nim moje kalosze.',
    'błoto | ciśnienie | uczulenie',
  ],
  cień: ['Słońce pali, a jedyny ___ na tej plaży rzuca budka z lodami.', 'cień | bagaż | mandat'],
  prognoza: [
    'Wczorajsza ___ w radiu zapowiadała słońce, a na przystanku wszyscy stoją mokrzy i źli.',
    'prognoza | przesiadka | kałuża',
  ],
  parasol: [
    'Pada, a mój ___ znowu się nie otwiera. Kupiłem go na wyprzedaży, w słoneczny dzień.',
    'parasol | szlak | urlop',
  ],
  kałuża: [
    'Syn wskoczył w największą ___ na podwórku i ochlapał trzy sąsiadki. Przeprosił dwie.',
    'kałużę | mgłę | wiertarkę',
  ],
  komar: [
    'Zamknij okno, bo wleci ___ i będzie mi bzyczał nad uchem do rana.',
    'komar | liść | grzyb',
  ],
  grzyb: [
    'Nie wkładaj tego ___ do koszyka! Muchomor jest piękny, ale tylko na zdjęciu.',
    'grzyba | komara | plecaka',
  ],
  liść: [
    'Z drzewa przed blokiem spadł ostatni ___. Można schować grabie i wyjąć sanki.',
    'liść | komar | grzyb',
  ],
  jezioro: [
    'Domek stoi nad samym ___, więc kąpiemy się przed śniadaniem, a ryby patrzą.',
    'jeziorem | lotniskiem | skrzyżowaniem',
  ],
  zmarznąć: [
    'Włóż czapkę i rękawiczki, bo ___. Na przystanku wieje, a autobus jak zwykle się spóźni.',
    'zmarzniesz | schudniesz | zaśniesz',
  ],
  wiać: [
    'Trzymaj kapelusz, bo na moście zawsze ___. W marcu straciłam tam dwa szaliki.',
    'wieje | pasuje | smakuje',
  ],
};

export const signs: Record<string, Glyph> = {
  burza: 'thunderstorm',
  ulewa: 'rainy',
  upał: 'sunny',
  mróz: 'sparkles',
  mgła: 'cloud',
  błoto: 'brush',
  cień: 'contrast',
  prognoza: 'partly-sunny',
  parasol: 'umbrella',
  kałuża: 'radio-button-on',
  komar: 'bug',
  grzyb: 'flower',
  liść: 'leaf',
  jezioro: 'image',
  zmarznąć: 'cloudy-night',
  wiać: 'balloon',
};
