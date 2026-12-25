import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'skarga',
    'жалоба',
    'a complaint',
    'W administracji leży już gruba teczka, a w niej same *skargi* na windę.'
  ),
  verb(
    'skarżyć się',
    'жаловаться',
    'to complain',
    'Teodor nigdy nie *skarży się* na korki, bo wychodzi z domu przed nimi.',
    { like: ['narzekać'], pair: 'poskarżyć się' }
  ),
  verb(
    'narzekać',
    'ворчать, сетовать',
    'to grumble',
    'Na przystanku wszyscy *narzekają* na autobus, dopóki nie przyjedzie.',
    { like: ['skarżyć się'] }
  ),
  noun(
    'awantura',
    'скандал, шумная ссора',
    'a row',
    'O ostatni kawałek sernika wybuchła w biurze prawdziwa *awantura*.'
  ),
  verb(
    'zakłócać',
    'нарушать (тишину, порядок)',
    'to disturb',
    'Nic tak nie *zakłóca* spokoju w bloku jak darmowe próbki w sklepie obok.',
    { like: ['przeszkadzać'], pair: 'zakłócić' }
  ),
  verb(
    'tupać',
    'топать',
    'to stamp one’s feet',
    'Mój siostrzeniec *tupie*, kiedy słyszy słowo „kąpiel”, a potem nie chce wyjść z wanny.',
    { pair: 'tupnąć' }
  ),
  verb(
    'szczekać',
    'лаять',
    'to bark',
    'Pies za płotem *szczeka* na listonosza tak sumiennie, jakby miał to w umowie.',
    { pair: 'szczeknąć' }
  ),
  verb(
    'trzasnąć',
    'хлопнуть, громко стукнуть',
    'to slam',
    'Przeciąg *trzasnął* oknem akurat w środku drzemki pana Rudka.',
    { pair: 'trzaskać' }
  ),
  noun(
    'głośnik',
    'колонка, динамик',
    'a loudspeaker',
    'Mój nowy *głośnik* jest mniejszy od kubka, a słychać go aż w piwnicy.'
  ),
  verb(
    'podsłuchiwać',
    'подслушивать',
    'to eavesdrop',
    'Niechcący *podsłuchałam* w tramwaju cały przepis na żurek.',
    { pair: 'podsłuchać' }
  ),
  noun(
    'plotka',
    'сплетня, слух',
    'gossip, a rumour',
    '*Plotka* o podwyżce obeszła biuro szybciej niż sama podwyżka.'
  ),
  verb(
    'plotkować',
    'сплетничать',
    'to gossip',
    'U fryzjera można się ostrzyc, ale większość przychodzi *poplotkować*.',
    { pair: 'poplotkować' }
  ),
  verb(
    'wtrącać się',
    'вмешиваться, встревать',
    'to butt in',
    'Nie *wtrącam się*, ale ta zupa właśnie kipi.',
    { pair: 'wtrącić się' }
  ),
  verb(
    'znosić',
    'терпеть, выносить',
    'to stand, to bear',
    'Jakoś *znoszę* remont za ścianą, dopóki nie zaczyna się w niedzielę.',
    { pair: 'znieść' }
  ),
  noun(
    'spokój',
    'покой, спокойствие',
    'peace and quiet',
    'Po wyjeździe gości w domu zapanował taki *spokój*, że słychać było lodówkę.',
    { like: ['cisza'] }
  ),
  verb(
    'krzyczeć',
    'кричать',
    'to shout',
    'Trener *krzyczy* tak głośno, że drużyna z sąsiedniego boiska też biega szybciej.',
    { pair: 'krzyknąć' }
  ),
  verb(
    'obudzić',
    'разбудить',
    'to wake somebody up',
    'O szóstej *obudziła* mnie śmieciarka, punktualniejsza od mojego budzika.',
    { pair: 'budzić' }
  ),
  verb(
    'hałasować',
    'шуметь',
    'to make noise',
    'Kto *hałasuje* o północy, ten rano mówi, że to na pewno nie on.'
  ),
  noun(
    'podwórko',
    'двор (у дома)',
    'a yard',
    'Na *podwórku* stoi jedna ławka i wszyscy udają, że nie jest ich ulubiona.'
  ),
  other(
    'życzliwy',
    'доброжелательный',
    'kind, friendly',
    'Nawet najbardziej *życzliwy* sąsiad nie pożyczy wiertarki w niedzielę o świcie.'
  ),
];

export const gaps: Record<string, Gap> = {
  skarga: [
    'Od tygodnia leje nam się z sufitu, więc napisaliśmy do administracji ___.',
    'skargę | receptę | umowę',
  ],
  'skarżyć się': [
    'Pani z parteru trzyma się za głowę i ___ na hałas. Teodor kupił perkusję.',
    'skarży się | zapisuje się | umawia się',
  ],
  narzekać: [
    'Słońce świeci, zupa pyszna, a pan Rudek i tak ___, że jest mu za jasno i za smacznie.',
    'narzeka | zapomina | obiecuje',
  ],
  awantura: [
    'O jedno miejsce do parkowania wybuchła taka ___, że słychać ją było na czwartym piętrze.',
    'awantura | kolejka | usterka',
  ],
  zakłócać: [
    'Po dziesiątej wieczorem nie wolno ___ ciszy nocnej, więc wiercić będę dopiero rano.',
    'zakłócać | przestrzegać | żałować',
  ],
  tupać: [
    'Dzieci nad nami tak ___, że u nas w kuchni kołysze się lampa.',
    'tupią | szepczą | rysują',
  ],
  szczekać: [
    'Nasz pies zaczyna ___, gdy tylko ktoś zadzwoni domofonem.',
    'szczekać | miauczeć | czytać',
  ],
  trzasnąć: [
    'Tak się zdenerwował, że ___ drzwiami, aż ze ściany spadł kalendarz.',
    'trzasnął | tupnął | mrugnął',
  ],
  głośnik: [
    'Muzyka z telefonu była za cicha, więc podłączyliśmy go do dużego ___.',
    'głośnika | kaloryfera | czajnika',
  ],
  podsłuchiwać: [
    'Przyłożyła szklankę do ściany, żeby ___, o co się tam kłócą.',
    'podsłuchać | zapomnieć | przetłumaczyć',
  ],
  plotka: [
    'To tylko ___: nikt nie widział, żeby ten aktor naprawdę mieszkał w naszym bloku.',
    'plotka | instrukcja | opłata',
  ],
  plotkować: [
    'Obie panie siedzą na ławce i ___ o tym, kto z kim był w cukierni.',
    'plotkują | marzą | chrapią',
  ],
  'wtrącać się': [
    'Rozmawiam z mamą, a brat ciągle się ___ do naszej rozmowy ze swoimi radami.',
    'wtrąca | uśmiecha | przeprowadza',
  ],
  znosić: [
    'Nie ___ upału, dlatego latem siedzę przy zasłoniętych oknach.',
    'znoszę | unikam | zauważam',
  ],
  spokój: [
    'Po całym dniu hałasu marzę tylko o tym, żeby mieć w domu święty ___.',
    'spokój | remont | alarm',
  ],
  krzyczeć: ['Przez tę wiertarkę nic nie słyszę, musisz ___!', 'krzyczeć | szeptać | milczeć'],
  obudzić: [
    'Idź na palcach, bo ___ dziecko, które wreszcie zasnęło.',
    'obudzisz | uśpisz | nakarmisz',
  ],
  hałasować: [
    'Dziadek śpi po obiedzie, więc nie wolno ___: nawet pionki stawiamy po cichu.',
    'hałasować | czytać | odpoczywać',
  ],
  podwórko: [
    'Dzieci grają w piłkę na ___ między blokami, a rodzice patrzą z okien.',
    'podwórku | suficie | parapecie',
  ],
  życzliwy: [
    'Pani w okienku była bardzo ___: wyjaśniła mi wszystko dwa razy i pożyczyła długopis.',
    'życzliwa | leniwa | zazdrosna',
  ],
};

export const signs: Record<string, Sign> = {
  skarga: 'mdi:file-alert',
  'skarżyć się': 'mdi:comment-alert',
  narzekać: 'mdi:emoticon-frown',
  awantura: 'mdi:fire',
  zakłócać: 'mdi:alarm-bell',
  tupać: 'mdi:shoe-sneaker',
  szczekać: 'mdi:dog-side',
  trzasnąć: 'mdi:door',
  głośnik: 'mdi:speaker',
  podsłuchiwać: 'mdi:ear-hearing',
  plotka: 'mdi:chat',
  plotkować: 'mdi:chat-processing',
  'wtrącać się': 'mdi:hand-pointing-up',
  znosić: 'mdi:weight',
  spokój: 'mdi:meditation',
  krzyczeć: 'mdi:bullhorn',
  obudzić: 'mdi:alarm',
  hałasować: 'mdi:volume-high',
  podwórko: 'mdi:fence',
  życzliwy: 'mdi:heart',
};
