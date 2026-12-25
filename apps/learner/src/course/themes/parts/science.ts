import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'naukowiec',
    'учёный',
    'a scientist',
    '*Naukowiec* z naszej klatki świetnie wytłumaczył, czemu winda stoi. Windy to nie ruszyło.'
  ),
  verb(
    'zbadać',
    'обследовать, изучить',
    'to examine, to research',
    'Lekarka *zbadała* mnie w pięć minut, a recepty szukała w komputerze przez kwadrans.',
    { pair: 'badać' }
  ),
  verb(
    'odkryć',
    'открыть, обнаружить неизвестное',
    'to discover',
    '*Odkryłam*, że na końcu naszej ulicy sprzedają świetny chleb. Po pięciu latach.',
    { pair: 'odkrywać' }
  ),
  noun(
    'wynalazek',
    'изобретение',
    'an invention',
    'Najlepszy *wynalazek* w naszym biurze to drzwi, które da się zamknąć.'
  ),
  noun(
    'wynik',
    'результат, итог',
    'a result, a score',
    '*Wynik* meczu poznałem po tym, jak głośno trzasnęły drzwi na dole.'
  ),
  noun(
    'wzór',
    'формула; узор',
    'a formula, a pattern',
    'Ten *wzór* był taki długi, że nauczycielka skończyła go na ścianie.'
  ),
  noun(
    'siła',
    'сила',
    'strength, force',
    'Nie mam *siły* wstać, więc bardzo poważnie rozważam spanie na dywanie.'
  ),
  noun(
    'ciepło',
    'тепло',
    'warmth, heat',
    'Stary piec daje tyle *ciepła*, że pan Rudek przeniósł do kuchni łóżko polowe.',
    { like: ['upał'] }
  ),
  noun(
    'powierzchnia',
    'поверхность; площадь',
    'a surface, an area',
    'Na *powierzchni* zupy pływał jeden samotny kawałek marchewki.'
  ),
  noun(
    'kształt',
    'форма, очертания',
    'a shape',
    'Ta chmura ma *kształt* czajnika, więc chyba czas na herbatę.'
  ),
  noun(
    'koło',
    'круг; колесо',
    'a circle, a wheel',
    'Narysowałem *koło* od ręki i wyszło jajko, całkiem zresztą ładne.'
  ),
  noun(
    'kąt',
    'угол (в комнате, в геометрии)',
    'an angle, a corner',
    'W *kącie* stoi rower treningowy, który bardzo dobrze sprawdza się jako wieszak.'
  ),
  noun('gwiazda', 'звезда', 'a star', '*Gwiazda* wieczoru spóźniła się, bo nie mogła zaparkować.'),
  noun(
    'powietrze',
    'воздух',
    'air',
    'Na wsi *powietrze* jest tak czyste, że mieszczuch przez pierwszy dzień tylko kicha.'
  ),
  noun(
    'złoto',
    'золото',
    'gold',
    'Pirat z naszego przedszkola zakopał *złoto* w piaskownicy i zapomniał gdzie.'
  ),
  noun(
    'drewno',
    'дерево (материал), древесина',
    'wood',
    'Ta podłoga z *drewna* skrzypi tak, że nie da się po cichu dojść do lodówki.'
  ),
  noun(
    'szkło',
    'стекло',
    'glass',
    'Butelki i słoiki to *szkło*, a wieczko od słoika to już filozofia segregacji.'
  ),
  verb(
    'zmierzyć',
    'измерить',
    'to measure',
    '*Zmierzyłam* kanapę trzy razy i za każdym razem była za duża.',
    { pair: 'mierzyć' }
  ),
  verb(
    'obliczyć',
    'вычислить, рассчитать',
    'to calculate',
    'Teodor *obliczył*, ile czasu tracimy na szukanie kluczy, i sam się przestraszył.',
    { pair: 'obliczać' }
  ),
  noun(
    'liczba',
    'число, количество',
    'a number',
    '*Liczba* butów w przedpokoju znacznie przekracza liczbę domowników.'
  ),
  noun(
    'połowa',
    'половина',
    'a half',
    '*Połowa* sukcesu to dobry przepis, druga połowa to pamiętać o piekarniku.'
  ),
  noun(
    'sztuczna inteligencja',
    'искусственный интеллект',
    'artificial intelligence',
    '*Sztuczna inteligencja* zaplanowała mi dzień co do minuty i zapomniała o obiedzie.'
  ),
];

export const gaps: Record<string, Gap> = {
  naukowiec: [
    'Moja siostra chce zostać ___: marzy o laboratorium i własnych badaniach.',
    'naukowcem | kierowcą | hydraulikiem',
  ],
  zbadać: [
    'Lekarz musi cię najpierw ___, a dopiero potem wypisze receptę.',
    'zbadać | wychować | zatrudnić',
  ],
  odkryć: [
    'Marzy, żeby ___ nową planetę i nazwać ją imieniem swojego chomika.',
    'odkryć | posprzątać | wynająć',
  ],
  wynalazek: [
    'To genialny ___: kubek, który sam miesza herbatę. Szkoda, że sam się nie myje.',
    'wynalazek | przepis | rachunek',
  ],
  wynik: [
    'Czekamy na ___ badań. Laboratorium wyśle je mailem w piątek.',
    'wyniki | paragony | bagaże',
  ],
  wzór: ['Na fizyce zapisaliśmy ___, z którego można obliczyć prędkość.', 'wzór | wiersz | plakat'],
  siła: [
    'Dzejson ma tyle ___, że sam wniósł pralkę na czwarte piętro.',
    'siły | szamponu | czynszu',
  ],
  ciepło: [
    'Zamknij okno, bo całe ___ ucieka na ulicę, a rachunki płacimy my.',
    'ciepło | pranie | drewno',
  ],
  powierzchnia: [
    'To mieszkanie ma czterdzieści metrów kwadratowych ___, z czego jedną czwartą zajmuje korytarz.',
    'powierzchni | wysokości | szerokości',
  ],
  kształt: [
    'Szarlotka wycięła ciasteczka w ___ serca, ale w piecu zrobiły się z nich ziemniaki.',
    'kształcie | zapachu | sprawie',
  ],
  koło: [
    'Przebiłem oponę, więc muszę zdjąć tylne ___ i zanieść je do serwisu.',
    'koło | siodełko | lusterko',
  ],
  kąt: [
    'W tym trójkącie jeden ___ ma dziewięćdziesiąt stopni, więc nazywamy go prostym.',
    'kąt | bok | dach',
  ],
  gwiazda: ['Noc jest bezchmurna, więc za miastem widać każdą ___.', 'gwiazdę | plamę | kroplę'],
  powietrze: [
    'Otwórz na chwilę okno, bo w pokoju nie ma czym oddychać. Potrzebne nam świeże ___.',
    'powietrze | pieczywo | mleko',
  ],
  złoto: [
    'Ten pierścionek jest ze ___, dlatego kosztuje tyle co używany samochód.',
    'złota | szkła | sznurka',
  ],
  drewno: [
    'Stolarz zrobił nam półki z jasnego ___, które jeszcze pachnie lasem.',
    'drewna | szkła | złota',
  ],
  szkło: [
    'Uważaj, gdzie stajesz! Rozbiłam słoik i na podłodze leży ___.',
    'szkło | drewno | pranie',
  ],
  zmierzyć: [
    'Zanim kupisz szafę, ___ dokładnie wnękę. Na oko wszystko się zmieści.',
    'zmierz | policz | wyłącz',
  ],
  obliczyć: [
    'Potrafisz ___, ile farby pójdzie na te cztery ściany?',
    'obliczyć | pomalować | zakręcić',
  ],
  liczba: [
    'Siedem to moja szczęśliwa ___. Dlatego mieszkam pod siódemką.',
    'liczba | pogoda | ulica',
  ],
  połowa: [
    'Zjedliśmy już prawie ___ tortu, a solenizant nie zdjął jeszcze płaszcza.',
    'połowę | świeczkę | serwetkę',
  ],
  'sztuczna inteligencja': [
    'Ten obrazek narysowała ___, dlatego koń ma na nim pięć nóg.',
    'sztuczna inteligencja | komunikacja miejska | cisza nocna',
  ],
};

export const signs: Record<string, Sign> = {
  naukowiec: 'mdi:test-tube',
  zbadać: 'mdi:microscope',
  odkryć: 'mdi:compass',
  wynalazek: 'mdi:atom',
  wynik: 'mdi:scoreboard',
  wzór: 'mdi:function',
  siła: 'mdi:engine',
  ciepło: 'mdi:heat-wave',
  powierzchnia: 'mdi:texture',
  kształt: 'mdi:hexagon',
  koło: 'mdi:circle',
  kąt: 'mdi:angle-obtuse',
  gwiazda: 'mdi:star-box',
  powietrze: 'mdi:weather-windy',
  złoto: 'mdi:gold',
  drewno: 'mdi:tree',
  szkło: 'mdi:glass-mug',
  zmierzyć: 'mdi:tape-measure',
  obliczyć: 'mdi:calculator',
  liczba: 'mdi:tally-mark-3',
  połowa: 'mdi:fraction-one-half',
  'sztuczna inteligencja': 'mdi:robot',
};
