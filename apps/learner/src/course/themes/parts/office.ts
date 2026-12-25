import type { Glyph } from '../../../ui/Key';
import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb } from './make.ts';

export const vocabulary: Word[] = [
  noun(
    'urząd',
    'учреждение, ведомство',
    'a public office',
    'W *urzędzie* są cztery okienka i jedna pani.'
  ),
  noun(
    'wniosek',
    'заявление',
    'an application',
    'Do *wniosku* trzeba dołączyć dwa zdjęcia i dużo cierpliwości.'
  ),
  verb(
    'wypełnić',
    'заполнить',
    'to fill in',
    'Proszę *wypełnić* ten formularz jeszcze raz, tym razem po polsku.',
    { pair: 'wypełniać' }
  ),
  verb(
    'złożyć',
    'подать документы',
    'to submit',
    'Dokumenty *złożyłem* w maju, a w czerwcu cały urząd się przeprowadził.',
    { pair: 'składać' }
  ),
  noun(
    'zaświadczenie',
    'справка',
    'a certificate',
    'Potrzebuję *zaświadczenia*, że nie potrzebuję zaświadczenia.'
  ),
  noun('opłata', 'плата, сбор', 'a fee', 'Czy za to czekanie jest jakaś dodatkowa *opłata*?', {
    like: ['czynsz', 'kaucja'],
  }),
  verb(
    'odebrać',
    'забрать, получить',
    'to collect, to pick up',
    'Dowód można *odebrać* od poniedziałku. Ten smutny pan na zdjęciu to ja.',
    { pair: 'odbierać' }
  ),
  verb(
    'załatwić',
    'уладить, оформить',
    'to get something sorted out',
    'Chciałam *załatwić* wszystko w jeden dzień. Dziś mija trzeci tydzień.',
    { pair: 'załatwiać' }
  ),
  noun(
    'karta pobytu',
    'вид на жительство',
    'a residence card',
    'Czekałam na *kartę pobytu* tak długo, że na zdjęciu mam jeszcze grzywkę.'
  ),
  noun(
    'dowód osobisty',
    'удостоверение личности',
    'an ID card',
    'Na zdjęciu do *dowodu osobistego* nie wolno się uśmiechać. Pan Rudek nie miał z tym problemu.',
    { also: ['dowód'] }
  ),
  noun(
    'podpis',
    'подпись',
    'a signature',
    'To nie pająk, tylko *podpis* dyrektora. Proszę go nie zdmuchiwać.'
  ),
  noun(
    'załącznik',
    'вложение, приложение к документу',
    'an attachment',
    'Napisałam „w *załączniku* przesyłam umowę” i oczywiście niczego nie dołączyłam.'
  ),
  noun(
    'pieczątka',
    'печать, штамп',
    'a rubber stamp',
    'Bez *pieczątki* to nie jest dokument, tylko kartka z marzeniami.',
    { also: ['pieczęć', 'stempel'] }
  ),
  verb('przedłużyć', 'продлить', 'to extend', 'Czy można *przedłużyć* urlop aż do emerytury?', {
    pair: 'przedłużać',
  }),
  noun(
    'formularz',
    'бланк, форма',
    'a form',
    'Ten *formularz* pyta o wszystko oprócz tego, po co przyszedłem.',
    { like: ['wniosek'] }
  ),
  noun(
    'obywatelstwo',
    'гражданство',
    'citizenship',
    'Do wniosku o *obywatelstwo* dołączyłam certyfikat z polskiego i na wszelki wypadek zdjęcie pierogów.'
  ),
];

export const gaps: Record<string, Gap> = {
  urząd: [
    'Nowy dowód wyrabia się w ___ miasta, w pokoju, którego nikt nie może znaleźć.',
    'urzędzie | bagażu | noclegu',
  ],
  wniosek: [
    'Złożyłam ___ o paszport. Na zdjęciu wyglądam, jakbym już uciekała.',
    'wniosek | bagaż | paragon',
  ],
  wypełnić: [
    'Proszę ___ wszystkie rubryki, także tę z imieniem dziadka sąsiada.',
    'wypełnić | wyzdrowieć | zwiedzić',
  ],
  złożyć: [
    'Podanie trzeba ___ do piątku, a jest czwartek, dwudziesta trzecia.',
    'złożyć | przymierzyć | zatrudnić',
  ],
  zaświadczenie: [
    'Bank chce ode mnie ___ o zarobkach. Wysłałem im smutne zdjęcie portfela.',
    'zaświadczenie | skierowanie | lotnisko',
  ],
  opłata: [
    '___ za paszport wynosi sto czterdzieści złotych. Uśmiech pani w okienku jest gratis.',
    'Opłata | Wycieczka | Recepta',
  ],
  odebrać: ['Paczkę może pan ___ w kiosku do dwudziestej.', 'odebrać | wyzdrowieć | zatrudnić'],
  załatwić: [
    'Nie martw się biletami, ja wszystko ___. Znam bileterkę.',
    'załatwię | przymierzę | wyzdrowieję',
  ],
  'karta pobytu': [
    'Dostałam w urzędzie ___, więc mogę tu legalnie mieszkać i legalnie narzekać na pogodę.',
    'kartę pobytu | klatkę schodową | ciszę nocną',
  ],
  'dowód osobisty': [
    'Kasjerka nie wierzy, że jestem dorosły, i prosi o ___ osobisty. Mam czterdzieści lat. Kocham ten sklep.',
    'dowód | parasol | garnek',
  ],
  podpis: [
    'Umowa bez ___ jest nieważna, więc proszę mi oddać ten długopis.',
    'podpisu | kataru | upału',
  ],
  załącznik: [
    'Faktura jest w ___ do tego maila. Proszę usiąść, zanim pani ją otworzy.',
    'załączniku | plecaku | garnku',
  ],
  pieczątka: [
    'Pani w okienku przybiła ___ tak mocno, że obudziła ochroniarza.',
    'pieczątkę | przesiadkę | gorączkę',
  ],
  przedłużyć: [
    'Umowa kończyła się w czerwcu, ale właścicielka ___ ją o rok. Bardzo lubi nasz sernik.',
    'przedłużyła | usmażyła | podlała',
  ],
  formularz: [
    'Proszę wypełnić ___ drukowanymi literami. Kwiatków na marginesie nie trzeba rysować.',
    'formularz | parasol | kaloryfer',
  ],
  obywatelstwo: [
    'Mam podwójne ___, czyli dwa paszporty i dwa razy więcej urzędów.',
    'obywatelstwo | lotnisko | jezioro',
  ],
};

export const signs: Record<string, Glyph> = {
  urząd: 'library',
  wniosek: 'document-text',
  wypełnić: 'create',
  złożyć: 'folder-open',
  zaświadczenie: 'clipboard',
  opłata: 'cash',
  odebrać: 'cube',
  załatwić: 'checkmark-done',
  'karta pobytu': 'earth',
  'dowód osobisty': 'id-card',
  podpis: 'pencil',
  załącznik: 'attach',
  pieczątka: 'checkmark-circle',
  przedłużyć: 'refresh',
  formularz: 'list',
  obywatelstwo: 'flag',
};
