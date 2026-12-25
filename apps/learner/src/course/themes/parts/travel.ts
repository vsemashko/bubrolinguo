import type { Glyph } from '../../../ui/Key';
import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb } from './make.ts';

export const vocabulary: Word[] = [
  noun(
    'nocleg',
    'ночлег',
    'a place to stay the night',
    'Znaleźliśmy *nocleg* nad samym jeziorem. Dokładniej mówiąc, w łódce.'
  ),
  verb(
    'zarezerwować',
    'забронировать',
    'to book',
    '*Zarezerwowałam* pokój z widokiem na morze. Widać je z dachu.',
    { pair: 'rezerwować' }
  ),
  noun(
    'bagaż',
    'багаж',
    'luggage',
    'Mój *bagaż* poleciał do Lizbony, a ja wylądowałem w Gdańsku.',
    { like: ['walizka'] }
  ),
  noun(
    'lotnisko',
    'аэропорт',
    'an airport',
    'Na *lotnisko* przyjechaliśmy pięć godzin przed odlotem, bo profesor lubi mieć zapas.'
  ),
  noun(
    'peron',
    'платформа',
    'a platform',
    'Pociąg odjeżdża z *peronu* drugiego, a my stoimy na piątym.'
  ),
  noun(
    'przesiadka',
    'пересадка',
    'a change of trains or buses',
    'Na *przesiadkę* mamy sześć minut i trzy walizki.'
  ),
  noun(
    'wycieczka',
    'экскурсия, поездка',
    'a trip',
    'Szkolna *wycieczka* zgubiła się w muzeum i znalazła w bufecie.'
  ),
  noun(
    'przewodnik',
    'путеводитель, экскурсовод',
    'a guide, a guidebook',
    'Według *przewodnika* zamek jest za rogiem. Tylko że przewodnik ma czterdzieści lat.'
  ),
  verb(
    'zwiedzać',
    'осматривать город, музей',
    'to go sightseeing',
    'Dzejson *zwiedza* zamek i mówi tylko: „Kto tak krzywo położył te cegły?”.',
    { pair: 'zwiedzić' }
  ),
  noun(
    'pamiątka',
    'сувенир',
    'a souvenir',
    'Z każdej podróży Szarlotka przywozi *pamiątkę*, najczęściej kamień.'
  ),
  verb(
    'spakować się',
    'собрать вещи',
    'to pack',
    'Teodor *spakował się* w lutym. Wyjeżdża w sierpniu.',
    { pair: 'pakować się' }
  ),
  verb(
    'zgubić się',
    'заблудиться, потеряться',
    'to get lost',
    'Nie *zgubiliśmy się*, tylko zwiedzamy las, którego nie ma na mapie.',
    { also: ['zabłądzić'], pair: 'gubić się' }
  ),
  noun(
    'plecak',
    'рюкзак',
    'a backpack',
    'Dzejson niesie cztery *plecaki* i pana Rudka, któremu bardzo się to podoba.'
  ),
  noun(
    'namiot',
    'палатка',
    'a tent',
    'Rozbiliśmy *namiot* po ciemku, a rano okazało się, że na rondzie.'
  ),
  verb(
    'wypożyczyć',
    'взять напрокат',
    'to rent for a while',
    'Nad morzem *wypożyczyliśmy* rower na cztery osoby. Pedałuje tylko Dzejson.',
    { pair: 'wypożyczać', like: ['wynajmować', 'pożyczyć'] }
  ),
  noun(
    'granica',
    'граница',
    'a border',
    'Przekroczyliśmy *granicę* trzy razy, bo profesor szukał toalety.'
  ),
  noun(
    'wyspa',
    'остров',
    'an island',
    'Na tej *wyspie* nie ma internetu, więc turyści pierwszy raz zobaczyli morze.'
  ),
  noun(
    'szlak',
    'туристическая тропа, маршрут',
    'a hiking trail',
    '*Szlak* zaczyna się za hotelem, a dla pana Rudka od razu się kończy.'
  ),
];

export const gaps: Record<string, Gap> = {
  nocleg: ['Ostatni pociąg uciekł, więc szukamy ___ na jedną noc.', 'noclegu | kataru | paragonu'],
  zarezerwować: [
    'Szefie, ___ stolik na ósmą, ale oni dalej nie wiedzą, że przyjdzie trzydzieści osób.',
    'zarezerwowałam | przymierzyłam | wypełniłam',
  ],
  bagaż: [
    'Moja walizka się nie zmieściła, więc musiałem dopłacić za dodatkowy ___.',
    'bagaż | objaw | kaszel',
  ],
  lotnisko: [
    'Taksówka na ___ kosztowała więcej niż sam lot.',
    'lotnisko | zaświadczenie | zwolnienie',
  ],
  peron: ['Nasz pociąg stoi już na ___ trzecim. Biegiem!', 'peronie | bagażu | paragonie'],
  przesiadka: [
    'Jedziemy z ___ w Kutnie. Mamy tam trzy godziny, czyli dwa obiady.',
    'przesiadką | receptą | podwyżką',
  ],
  wycieczka: [
    'W sobotę jedziemy na ___ w góry. Pan Rudek zabiera poduszkę.',
    'wycieczkę | receptę | reklamację',
  ],
  przewodnik: [
    'Nasz ___ mówił tak ciekawie, że cała grupa zapomniała obejrzeć zamek.',
    'przewodnik | bagaż | katar',
  ],
  zwiedzać: [
    'Nie lubię ___ muzeów w kapciach, zwłaszcza w cudzych.',
    'zwiedzać | przeziębiać | zatrudniać',
  ],
  pamiątka: [
    'Kupiłam ci ___ z Zakopanego: ciupagę z napisem „Gdańsk”.',
    'pamiątkę | gwarancję | podwyżkę',
  ],
  'spakować się': [
    'Na dwa tygodnie ___ się do jednego małego plecaka. Po drodze kupiłam walizkę.',
    'spakowałam | przeziębiłam | obraziłam',
  ],
  'zgubić się': [
    'W tym centrum handlowym łatwo się ___. Szukałam wyjścia, a znalazłam trzecią parę butów.',
    'zgubić | podpisać | wypełnić',
  ],
  plecak: [
    'W góry weź ___, a nie walizkę na kółkach. Kozice będą się śmiać.',
    'plecak | peron | czynsz',
  ],
  namiot: [
    'W hotelu nie było miejsc, więc spaliśmy w ___ nad rzeką. Obudziły nas kaczki.',
    'namiocie | paragonie | odkurzaczu',
  ],
  wypożyczyć: [
    'Nie kupuj nart na jeden weekend, tylko je ___. W piwnicy stoją już cztery pary.',
    'wypożycz | wypełnij | podlej',
  ],
  granica: [
    'Na ___ sprawdzali nam paszporty, a babcia częstowała wszystkich pierogami.',
    'granicy | kołysance | recepcie',
  ],
  wyspa: [
    'Na ___ można dopłynąć tylko promem, więc listonosz bywa tu raz w miesiącu.',
    'wyspę | receptę | umowę',
  ],
  szlak: [
    'Żółtym ___ wejdziemy na szczyt w dwie godziny. Z profesorem w pięć, bo zbiera liście.',
    'szlakiem | katarem | paragonem',
  ],
};

export const signs: Record<string, Glyph> = {
  nocleg: 'moon',
  zarezerwować: 'calendar',
  bagaż: 'bag-handle',
  lotnisko: 'airplane',
  peron: 'train',
  przesiadka: 'swap-horizontal',
  wycieczka: 'walk',
  przewodnik: 'map',
  zwiedzać: 'camera',
  pamiątka: 'gift',
  'spakować się': 'file-tray-full',
  'zgubić się': 'compass',
  plecak: 'bag',
  namiot: 'bonfire',
  wypożyczyć: 'bicycle',
  granica: 'globe',
  wyspa: 'boat',
  szlak: 'location',
};
