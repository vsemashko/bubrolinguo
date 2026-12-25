import type { Glyph } from '../../../ui/Key';
import type { Gap, Word } from '../../vocabulary.ts';
import { noun, other, verb } from './make.ts';

export const vocabulary: Word[] = [
  other(
    'cierpliwy',
    'терпеливый',
    'patient',
    'Szarlotka jest *cierpliwa*. Od wtorku czeka, aż pan Rudek pochwali jej sernik.'
  ),
  other(
    'uparty',
    'упрямый',
    'stubborn',
    'Pan Rudek jest tak *uparty*, że nawigacja w końcu przyznała mu rację.'
  ),
  other(
    'nieśmiały',
    'застенчивый, робкий',
    'shy',
    'Nasz nowy kolega jest *nieśmiały*. Wczoraj powiedział pierwsze słowo: „przepraszam”. Do drukarki.',
    { also: ['wstydliwy'] }
  ),
  other(
    'leniwy',
    'ленивый',
    'lazy',
    'W sobotę jestem *leniwa*, a w niedzielę odpoczywam po sobocie.'
  ),
  other(
    'szczery',
    'искренний, откровенный',
    'sincere, frank',
    'Dzejson poprosił o *szczerą* opinię. Teraz prosi tylko o miłą.'
  ),
  other(
    'zazdrosny',
    'ревнивый, завистливый',
    'jealous, envious',
    'Nasz kot jest *zazdrosny* o telefon. Siada na nim, zanim zdążę odebrać.'
  ),
  other(
    'dumny',
    'гордый',
    'proud',
    'Dzejson jest *dumny* z szafy, którą sam złożył. Zostały mu tylko cztery śrubki.'
  ),
  verb(
    'martwić się',
    'беспокоиться, переживать',
    'to worry',
    'Nie *martw się*, profesor na pewno wróci. Zostawił tu buty.',
    { also: ['niepokoić się', 'przejmować się'], pair: 'zmartwić się', like: ['denerwować się'] }
  ),
  verb(
    'denerwować się',
    'нервничать, злиться',
    'to be nervous, to get annoyed',
    'Bociana *denerwuje się* przed koncertem, a sąsiedzi – w trakcie.',
    { also: ['stresować się', 'złościć się'], pair: 'zdenerwować się', like: ['martwić się'] }
  ),
  verb(
    'nudzić się',
    'скучать от безделья',
    'to be bored',
    'Na zebraniu tak się *nudziłam*, że przeczytałam instrukcję na gaśnicy. Dwa razy.',
    { pair: 'znudzić się', like: ['tęsknić'] }
  ),
  verb(
    'zaskoczyć',
    'удивить, застать врасплох',
    'to surprise',
    'Chcieliśmy *zaskoczyć* Teodora tortem. Czekał na nas w drzwiach z talerzykami.',
    { also: ['zdziwić'], pair: 'zaskakiwać' }
  ),
  verb(
    'tęsknić',
    'скучать по кому-то, тосковать',
    'to miss somebody',
    '*Tęsknię* za swoim łóżkiem. Rozstaliśmy się dziś o szóstej rano.',
    { pair: 'zatęsknić', like: ['nudzić się'] }
  ),
  verb(
    'żałować',
    'жалеть о чём-то',
    'to regret',
    'Sam obciąłem sobie włosy i bardzo tego *żałuję*. Dzejson płakał.',
    { pair: 'pożałować' }
  ),
  noun(
    'wada',
    'недостаток, минус',
    'a flaw, a drawback',
    'To świetne mieszkanie. Jedyna *wada*: nad nami śpiewa Bociana.',
    { also: ['minus'], like: ['usterka'] }
  ),
  noun(
    'zaleta',
    'достоинство, плюс',
    'an advantage, a good point',
    'Schody mają jedną wielką *zaletę*: nie psują się w piątek wieczorem.',
    { also: ['plus', 'atut'] }
  ),
  noun('zaufanie', 'доверие', 'trust', 'Mam do was pełne *zaufanie*, ale pączki i tak policzyłam.'),
];

export const gaps: Record<string, Gap> = {
  cierpliwy: [
    'Nauczycielka tłumaczy nam to już dziesiąty raz i ciągle się uśmiecha. Jest bardzo ___.',
    'cierpliwa | zazdrosna | leniwa',
  ],
  uparty: [
    'Pokazałam mu mapę i dwa znaki, a on dalej twierdzi, że to w lewo. Jest strasznie ___!',
    'uparty | nieśmiały | leniwy',
  ],
  nieśmiały: [
    'Mój brat jest bardzo ___. Czerwieni się, nawet kiedy kelnerka pyta, co podać.',
    'nieśmiały | uparty | leniwy',
  ],
  leniwy: [
    'Nie chce mi się wstać po pilota, więc oglądam program o traktorach. Tak, jestem ___.',
    'leniwy | zazdrosny | nieśmiały',
  ],
  szczery: [
    'Powiedz mi, co naprawdę myślisz o tej zupie. Bądź ze mną ___, pizza już jedzie.',
    'szczery | nieśmiały | uparty',
  ],
  zazdrosny: [
    'Rozmawiałam z listonoszem pięć minut, a mój chłopak zrobił się ___. Teraz listy odbiera tylko on.',
    'zazdrosny | leniwy | nieśmiały',
  ],
  dumny: [
    'Córka dostała szóstkę z matematyki. Jestem tak ___, że pokazałam jej zeszyt nawet kierowcy autobusu.',
    'dumna | nieśmiała | leniwa',
  ],
  'martwić się': [
    'Babcia ___ się, że zmarzniemy, i pakuje nam po trzy szaliki. Lecimy do Grecji.',
    'martwi | wstydzi | umawia',
  ],
  'denerwować się': [
    'Przed egzaminem na prawo jazdy tak się ___, że szukałam pasów na krześle w poczekalni.',
    'denerwowałam | kłóciłam | umawiałam',
  ],
  'nudzić się': [
    'W tym filmie przez trzy godziny nic się nie działo. Tak się ___, że policzyłem wszystkie fotele w sali.',
    'nudziłem | wstydziłem | kłóciłem',
  ],
  zaskoczyć: [
    'Egzaminator mnie ___: zamiast o gramatykę zapytał o przepis na bigos.',
    'zaskoczył | ostrzygł | naprawił',
  ],
  tęsknić: [
    'Mieszkam w Krakowie od roku i dalej ___ za morzem. Mewy z telefonu to nie to samo.',
    'tęsknię | żartuję | odmawiam',
  ],
  żałować: [
    'Nie poszłam na ten koncert i teraz bardzo ___. Podobno tańczył nawet pan Rudek.',
    'żałuję | zwiedzam | żartuję',
  ],
  wada: [
    'Ten zegarek jest piękny i tani. Ma tylko jedną małą ___: nie chodzi.',
    'wadę | pamiątkę | gwarancję',
  ],
  zaleta: [
    'Nasz sąsiad chrapie, wierci i śpiewa, ale ma jedną ___: często wyjeżdża.',
    'zaletę | kaucję | pieczątkę',
  ],
  zaufanie: [
    'Dałam Teodorowi klucze do mieszkania, bo mam do niego pełne ___. I kota, którego trzeba karmić.',
    'zaufanie | skierowanie | doświadczenie',
  ],
};

export const signs: Record<string, Glyph> = {
  cierpliwy: 'timer',
  uparty: 'hand-left',
  nieśmiały: 'mic-off',
  leniwy: 'battery-dead',
  szczery: 'chatbox-ellipses',
  zazdrosny: 'eye',
  dumny: 'medal',
  'martwić się': 'sad',
  'denerwować się': 'nuclear',
  'nudzić się': 'ellipsis-horizontal',
  zaskoczyć: 'alert',
  tęsknić: 'telescope',
  żałować: 'arrow-undo',
  wada: 'remove-circle',
  zaleta: 'add-circle',
  zaufanie: 'heart-circle',
};
