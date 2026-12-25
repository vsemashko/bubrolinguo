import type { Glyph } from '../../../ui/Key';
import type { Gap, Word } from '../../vocabulary.ts';
import { noun, other, verb } from './make.ts';

export const vocabulary: Word[] = [
  noun(
    'rodzeństwo',
    'братья и сёстры',
    'brothers and sisters, siblings',
    'Mam czworo *rodzeństwa*, więc do dziś jem szybko i pilnuję talerza.',
    { also: ['bracia i siostry'] }
  ),
  noun(
    'teściowa',
    'тёща, свекровь',
    'a mother-in-law',
    'Co niedzielę gram z *teściową* w szachy. Prowadzi sto do zera i udaje, że to przypadek.'
  ),
  noun(
    'wnuk',
    'внук',
    'a grandson',
    '*Wnuk* pokazał babci, jak wysyłać zdjęcia. Teraz codziennie dostaje dwadzieścia, wszystkie z kotem.',
    { also: ['wnuczek'] }
  ),
  noun(
    'rozwód',
    'развод',
    'a divorce',
    'Po *rozwodzie* widują się częściej niż przedtem, bo oboje chodzą na spacery z tym samym psem.'
  ),
  verb(
    'urodzić się',
    'родиться',
    'to be born',
    'Profesor *urodził się* dwudziestego dziewiątego lutego i raz na cztery lata zapomina o urodzinach.',
    { also: ['przyjść na świat'], pair: 'rodzić się' }
  ),
  verb(
    'wychować',
    'воспитать, вырастить',
    'to bring up, to raise',
    'Babcia *wychowała* sześcioro dzieci, więc żaden szef nie robi na niej wrażenia.',
    { pair: 'wychowywać' }
  ),
  verb(
    'opiekować się',
    'заботиться, присматривать',
    'to look after',
    'W sierpniu *opiekuję się* kotem sąsiadów. Kot uważa, że jest odwrotnie.',
    { also: ['zajmować się', 'troszczyć się'], pair: 'zaopiekować się' }
  ),
  verb(
    'kłócić się',
    'ссориться',
    'to quarrel, to argue',
    'Moi bracia *kłócą się* o wszystko, nawet o to, kto zaczął.',
    { also: ['sprzeczać się'], pair: 'pokłócić się' }
  ),
  verb(
    'pogodzić się',
    'помириться',
    'to make up after a quarrel',
    'Rano była wielka kłótnia, ale przed obiadem się *pogodzili*, bo ktoś musiał obrać ziemniaki.',
    { pair: 'godzić się', like: ['dogadać się'] }
  ),
  verb(
    'zakochać się',
    'влюбиться',
    'to fall in love',
    'Teodor *zakochał się* w niej od razu, kiedy zobaczył, jak równo układa ręczniki.',
    { pair: 'zakochiwać się' }
  ),
  other(
    'dorosły',
    'взрослый',
    'grown-up, adult',
    'Jestem *dorosłym* człowiekiem, więc mogę zjeść tort na śniadanie. I nikomu o tym nie powiem.'
  ),
  other(
    'podobny',
    'похожий',
    'similar, alike',
    'Bliźniacy są do siebie tak *podobni*, że babcia na wszelki wypadek obu karmi dwa razy.'
  ),
  noun(
    'dzieciństwo',
    'детство',
    'childhood',
    'W *dzieciństwie* nikt nie chce spać po obiedzie, a potem każdy marzy o tym całe życie.'
  ),
  noun(
    'rocznica',
    'годовщина',
    'an anniversary',
    'Zapomniał o *rocznicy* ślubu, więc kupił trzy bukiety: za ten rok, za zeszły i na zapas.'
  ),
  noun(
    'wspomnienie',
    'воспоминание',
    'a memory',
    'Moje najmilsze *wspomnienie* z gór to dzień, kiedy padało i nikt nie kazał mi chodzić.'
  ),
  noun(
    'przyjaźń',
    'дружба',
    'a friendship',
    'Ich *przyjaźń* zaczęła się w windzie, która stanęła między piętrami na dwie godziny.'
  ),
];

export const gaps: Record<string, Gap> = {
  rodzeństwo: [
    'Nie mam ___: ani brata, ani siostry. Dlatego w domu zawsze winny był pies.',
    'rodzeństwa | doświadczenia | zaproszenia',
  ],
  teściowa: [
    'Moja siostra i jej ___, czyli mama męża, co środę chodzą we dwie na siłownię.',
    'teściowa | przychodnia | kolejka',
  ],
  wnuk: [
    'Córka sąsiadki urodziła synka. Sąsiadka ma więc ___ i już trzysta zdjęć w telefonie.',
    'wnuka | hydraulika | właściciela',
  ],
  rozwód: [
    'Nie są już małżeństwem, bo wzięli ___, ale ekspres do kawy nadal mają wspólny.',
    'rozwód | paragon | prysznic',
  ],
  'urodzić się': [
    'Kiedy nasza córka się ___, ważyła trzy kilo i od razu miała własne zdanie.',
    'urodziła | rozłączyła | upewniła',
  ],
  wychować: [
    'Dziadkowie ___ pięcioro dzieci w dwóch pokojach. Nikt nie miał swojego, nawet dziadek.',
    'wychowali | podpisali | zarezerwowali',
  ],
  'opiekować się': [
    'Kiedy wyjeżdżam, babcia ___ się moim kotem. Potem kot nie chce wracać, bo u niej jadł rosół.',
    'opiekuje | rozłącza | psuje',
  ],
  'kłócić się': [
    'Rodzice znowu się ___ o to, kto zgubił pilota, a pilot leży w lodówce.',
    'kłócą | zapisują | wprowadzają',
  ],
  'pogodzić się': [
    'Najpierw on przeprosił, potem ona i w końcu się ___. Nikt już nie pamięta, o co poszło.',
    'pogodzili | przesłyszeli | przydali',
  ],
  'zakochać się': [
    'Dzejson ___ się w dziewczynie z piekarni i codziennie kupuje trzy chleby, choć mieszka sam.',
    'zakochał | zapisał | upewnił',
  ],
  dorosły: [
    'To bilet dla dzieci, a pan jest ___. Żona mówi co innego? I tak musi pan dopłacić.',
    'dorosły | umeblowany | zatłoczony',
  ],
  podobny: [
    'Syn jest bardzo ___ do ojca: ten sam nos, ten sam śmiech i to samo „zaraz”.',
    'podobny | aktualny | nieczynny',
  ],
  dzieciństwo: [
    'Znamy się od ___: w piaskownicy zabrał mi łopatkę i do dziś jej nie oddał.',
    'dzieciństwa | zaświadczenia | pokrętła',
  ],
  rocznica: [
    'W sobotę mamy piątą ___ ślubu. Mąż pamięta, bo kartka wisi na lodówce od stycznia.',
    'rocznicę | gwarancję | żarówkę',
  ],
  wspomnienie: [
    'Telefon ze zdjęciami wpadł do morza, ale ___ z tych wakacji nadal mam w głowie.',
    'wspomnienia | wiadra | piętra',
  ],
  przyjaźń: [
    'Od przedszkola mówią sobie wszystko i nigdy się nie obrażają. Prawdziwa ___ zdarza się rzadko.',
    'przyjaźń | przesiadka | żarówka',
  ],
};

export const signs: Record<string, Glyph> = {
  rodzeństwo: 'people-circle',
  teściowa: 'woman',
  wnuk: 'football',
  rozwód: 'heart-dislike',
  'urodzić się': 'happy',
  wychować: 'arrow-up-circle',
  'opiekować się': 'shield',
  'kłócić się': 'volume-high',
  'pogodzić się': 'git-merge',
  'zakochać się': 'heart',
  dorosły: 'man',
  podobny: 'duplicate',
  dzieciństwo: 'paper-plane',
  rocznica: 'calendar-number',
  wspomnienie: 'images',
  przyjaźń: 'infinite',
};
