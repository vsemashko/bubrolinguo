import type { Glyph } from '../../../ui/Key';
import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb } from './make.ts';

export const vocabulary: Word[] = [
  verb(
    'przymierzyć',
    'примерить',
    'to try on',
    'Bociana *przymierzyła* wszystkie kapelusze i kupiła parasol.',
    { pair: 'przymierzać' }
  ),
  noun(
    'promocja',
    'акция, скидка',
    'a special offer',
    'Kupiłem osiem kilo cytryn, bo była *promocja*.',
    { like: ['oferta', 'za darmo'] }
  ),
  noun('paragon', 'чек', 'a receipt', 'Bez *paragonu* nic nie wymienią, a mój zjadł pies.'),
  noun(
    'zwrot',
    'возврат',
    'a return, a refund',
    'Na *zwrot* mamy czternaście dni, ale nie dotyczy to prezentów od cioci.',
    { like: ['oddać', 'wymienić'] }
  ),
  verb(
    'wymienić',
    'обменять, заменить',
    'to exchange, to replace',
    'Chciałabym *wymienić* te buty na większe. Albo nogi na mniejsze.',
    { pair: 'wymieniać', like: ['zamienić się'] }
  ),
  noun(
    'reklamacja',
    'жалоба на купленную вещь',
    'a complaint about a product',
    'Złożyłam *reklamację*, bo ten budzik mnie nie budzi, tylko usypia.'
  ),
  noun(
    'gwarancja',
    'гарантия',
    'a guarantee',
    'Pralka zepsuła się dzień po upływie *gwarancji*. Punktualna maszyna!'
  ),
  noun(
    'rozmiar',
    'размер',
    'a size',
    'W jednym sklepie mam *rozmiar* S, w drugim L. Zgadnij, do którego wracam.',
    { also: ['wielkość'] }
  ),
  noun(
    'koszyk',
    'корзинка',
    'a basket',
    'Weszłam tylko po mleko, a w *koszyku* mam już lampę, kapcie i dwa kaktusy.'
  ),
  noun(
    'dostawa',
    'доставка',
    'a delivery',
    '*Dostawa* będzie między ósmą a szesnastą, czyli na pewno wtedy, kiedy będę pod prysznicem.'
  ),
  noun('jakość', 'качество', 'quality', 'To parasol najwyższej *jakości*, tylko nie lubi deszczu.'),
  noun(
    'opakowanie',
    'упаковка',
    'a pack, packaging',
    'Nożyczki są w tak mocnym *opakowaniu*, że bez nożyczek go nie otworzysz.'
  ),
  noun(
    'przymierzalnia',
    'примерочная',
    'a fitting room',
    'W każdej *przymierzalni* jest takie światło, że nagle potrzebuję urlopu.'
  ),
];

export const gaps: Record<string, Gap> = {
  przymierzyć: ['Mogę ___ te spodnie? Gdzie jest kabina?', 'przymierzyć | zwiedzić | złożyć'],
  promocja: [
    'Była ___: trzy pary skarpet w cenie dwóch. Mam ich teraz dziewięćdziesiąt.',
    'promocja | przesiadka | przychodnia',
  ],
  paragon: ['Proszę zachować ___. Bez niego nie oddamy pieniędzy.', 'paragon | katar | obowiązek'],
  zwrot: ['Buty są za małe, więc proszę o ___ pieniędzy.', 'zwrot | nocleg | objaw'],
  wymienić: [
    'Ten sweter ma trzy rękawy. Czy mogę go ___ na normalny?',
    'wymienić | załatwić | wypełnić',
  ],
  reklamacja: [
    'Parasol przecieka, więc sklep musi przyjąć moją ___.',
    'reklamację | receptę | wycieczkę',
  ],
  gwarancja: [
    'Zegarek jest jeszcze na ___, więc naprawią go za darmo.',
    'gwarancji | wycieczce | recepcie',
  ],
  rozmiar: [
    'Ten sweter sięga mi do kolan. Poproszę mniejszy ___ albo pasek.',
    'rozmiar | nocleg | peron',
  ],
  koszyk: [
    'Weź ___ zamiast wózka, bo do wózka znowu zmieści się telewizor.',
    'koszyk | sufit | wykład',
  ],
  dostawa: [
    'Zamówiłam szafę z ___ do domu. Kurier uznał, że dom zaczyna się przy śmietniku.',
    'dostawą | powodzią | podwyżką',
  ],
  jakość: [
    'Te buty są tak dobrej ___, że chodzę w nich dziesiąty rok, a znudziły mi się w drugim.',
    'jakości | kołysanki | powodzi',
  ],
  opakowanie: [
    'Zjadłem całe ___ ciastek. Było na nim napisane „otwórz tutaj”, więc otworzyłem.',
    'opakowanie | szkolenie | nieporozumienie',
  ],
  przymierzalnia: [
    'Te spodnie proszę przymierzyć w ___, a nie za regałem z makaronem.',
    'przymierzalni | umowie | wymówce',
  ],
};

export const signs: Record<string, Glyph> = {
  przymierzyć: 'shirt',
  promocja: 'pricetags',
  paragon: 'receipt',
  zwrot: 'return-up-back',
  wymienić: 'repeat',
  reklamacja: 'alert-circle',
  gwarancja: 'shield-checkmark',
  rozmiar: 'resize',
  koszyk: 'basket',
  dostawa: 'rocket',
  jakość: 'thumbs-up',
  opakowanie: 'archive',
  przymierzalnia: 'body',
};
