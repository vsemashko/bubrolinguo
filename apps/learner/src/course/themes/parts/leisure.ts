import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'rozrywka',
    'развлечение',
    'entertainment, a pastime',
    'Dla pana Rudka najlepsza *rozrywka* to patrzeć, jak inni noszą meble.'
  ),
  noun(
    'spacer',
    'прогулка',
    'a walk',
    'Pies uważa, że *spacer* kończy się dopiero wtedy, gdy to on tak postanowi.'
  ),
  noun(
    'gra planszowa',
    'настольная игра',
    'a board game',
    'Ta *gra planszowa* ma czterdzieści stron zasad i obrazek uśmiechniętej rodziny.'
  ),
  noun(
    'krzyżówka',
    'кроссворд',
    'a crossword',
    'Pan Rudek rozwiązuje *krzyżówkę* z zamkniętymi oczami i nazywa to myśleniem.'
  ),
  noun(
    'wędka',
    'удочка',
    'a fishing rod',
    'Nowa *wędka* kosztowała tyle, że ryby powinny same ustawiać się w kolejce.'
  ),
  verb(
    'złowić',
    'поймать рыбу',
    'to catch a fish',
    'Cały dzień nad wodą, a *złowiłam* tylko jeden stary kalosz.',
    { pair: 'łowić' }
  ),
  verb(
    'zbierać',
    'собирать',
    'to gather, to collect',
    'Profesor *zbiera* paragony, bo kiedyś na pewno przyda mu się jeden z nich.',
    { pair: 'zebrać' }
  ),
  noun(
    'kolekcja',
    'коллекция',
    'a collection',
    'Moja *kolekcja* magnesów zajęła lodówkę i przymierza się do pralki.',
    { like: ['zbiórka'] }
  ),
  verb(
    'rysować',
    'рисовать карандашом',
    'to draw',
    'Szarlotka *rysuje* projekt tortu i już widać, że tort nie zmieści się w drzwiach.',
    { pair: 'narysować' }
  ),
  verb(
    'robić na drutach',
    'вязать на спицах',
    'to knit',
    'Babcia *robi na drutach* i ogląda serial, a mimo to wie, kto podkrada ciastka.',
    { also: ['dziergać'] }
  ),
  noun(
    'działka',
    'дачный участок',
    'an allotment, a plot',
    '*Działka* miała być do odpoczynku, więc od rana kopiemy, kosimy i malujemy.'
  ),
  noun(
    'ognisko',
    'костёр',
    'a bonfire, a campfire',
    '*Ognisko* paliło się świetnie, tylko dym przez cały wieczór wybierał właśnie mnie.'
  ),
  noun(
    'impreza',
    'вечеринка, тусовка',
    'a party',
    '*Impreza* skończyła się o dziesiątej, bo przyszedł pan Rudek w szlafroku.'
  ),
  noun(
    'taniec',
    'танец',
    'a dance',
    'Jego *taniec* wygląda jak szukanie zgubionego klucza na podłodze.'
  ),
  verb(
    'bawić się',
    'играть (о детях), веселиться',
    'to play, to have fun',
    'Dzieci *bawią się* pudełkiem, a drogi prezent leży obok.',
    { pair: 'pobawić się' }
  ),
  noun(
    'leżak',
    'шезлонг',
    'a deckchair',
    '*Leżak* rozłożył się dopiero wtedy, gdy już na nim siedziałam.'
  ),
  noun(
    'huśtawka',
    'качели',
    'a swing',
    '*Huśtawka* skrzypi tak, że całe osiedle wie, kiedy Karolina ma zły dzień.'
  ),
  noun(
    'wesołe miasteczko',
    'луна-парк, аттракционы',
    'a funfair',
    '*Wesołe miasteczko* przyjechało pod blok i od tej pory sąsiadom wcale nie jest wesoło.',
    { also: ['lunapark'] }
  ),
  verb(
    'majsterkować',
    'мастерить',
    'to tinker, to do DIY',
    'Pan Rudek lubi spać, a sąsiad z góry akurat lubi *majsterkować*.'
  ),
  noun(
    'nuda',
    'скука',
    'boredom',
    'Na siłowni *nuda*: znam już na pamięć cały regulamin, nawet punkt o klapkach.'
  ),
  noun(
    'sanki',
    'санки',
    'a sledge',
    'Tata kupił dzieciom *sanki* i od rana tłumaczy im, że teraz jego kolej.'
  ),
  noun(
    'grill',
    'гриль; посиделки у гриля',
    'a barbecue',
    'Zaprosiłem na *grilla* całe biuro. Przyszli wszyscy, łącznie z deszczem.',
    { like: ['ognisko', 'impreza'] }
  ),
  verb(
    'nurkować',
    'нырять (в том числе с аквалангом)',
    'to dive, to scuba-dive',
    'Dzejson *nurkuje* w basenie po cudze kolczyki, dlatego wszyscy go tam lubią.',
    { pair: 'zanurkować' }
  ),
];

export const gaps: Record<string, Gap> = {
  rozrywka: [
    'W tej wsi nie ma kina ani teatru, więc jedyną ___ jest bingo w remizie.',
    'rozrywką | pracą | kolacją',
  ],
  spacer: [
    'Po obiedzie chodźmy na ___ do parku, bo od siedzenia bolą mnie już plecy.',
    'spacer | wykład | zebranie',
  ],
  'gra planszowa': [
    'Na stole leży ___: jest plansza, kostka i cztery kolorowe pionki.',
    'gra planszowa | książka kucharska | gra komputerowa',
  ],
  krzyżówka: [
    'Profesor wpisuje hasła w kratki ___ i nie może znaleźć rzeki na pięć liter.',
    'krzyżówki | recepty | ulotki',
  ],
  wędka: [
    'Jedzie nad rzekę na ryby, więc bierze ze sobą ___, pudełko z robakami i składane krzesełko.',
    'wędkę | miotłę | walizkę',
  ],
  złowić: [
    'Teodor siedział nad jeziorem do wieczora i nie ___ ani jednej ryby, więc na kolację będą naleśniki.',
    'złowił | wypożyczył | narysował',
  ],
  zbierać: [
    'Jesienią chodzimy do lasu z koszykiem i ___ grzyby na zupę.',
    'zbieramy | podlewamy | sadzimy',
  ],
  kolekcja: [
    'Ma w gablocie imponującą ___ monet z różnych krajów, ułożonych od najstarszej.',
    'kolekcję | kolejkę | instrukcję',
  ],
  rysować: [
    'Weź ołówek i ___ mi, jak dojść na pocztę, bo z samego opowiadania nic nie rozumiem.',
    'narysuj | zaśpiewaj | przeczytaj',
  ],
  'robić na drutach': [
    'Moja ciocia ___ i przed zimą każdy w rodzinie dostaje od niej nowy szalik.',
    'robi na drutach | łowi na wędkę | gra na pianinie',
  ],
  działka: [
    'W każdy weekend jeździmy na ___ za miastem, gdzie mamy altankę i grządki z truskawkami.',
    'działkę | pocztę | siłownię',
  ],
  ognisko: [
    'Siedzimy wokół ___, pieczemy kiełbaski na patykach i ktoś wyciąga gitarę.',
    'ogniska | basenu | pomnika',
  ],
  impreza: [
    'W sobotę urządzam u siebie ___ urodzinową z muzyką i tortem, przyjdź koniecznie.',
    'imprezę | wycieczkę | lekcję',
  ],
  taniec: [
    'Orkiestra zaczęła grać walca, więc pan młody od razu poprosił mamę do ___.',
    'tańca | raportu | telefonu',
  ],
  'bawić się': [
    'Na dywanie dzieci ___ klockami i budują wieżę wyższą od młodszego brata.',
    'bawią się | nudzą się | żegnają się',
  ],
  leżak: [
    'Rozłożyłam na plaży ___, położyłam się na nim i po minucie już spałam.',
    'leżak | parasol | plecak',
  ],
  huśtawka: [
    'Mała siedzi na ___ i woła, żeby tata bujał ją coraz wyżej.',
    'huśtawce | ławce | kanapie',
  ],
  'wesołe miasteczko': [
    'Na błoniach stanęło ___: są karuzele, diabelski młyn i wata cukrowa.',
    'wesołe miasteczko | nowe przedszkole | małe muzeum',
  ],
  majsterkować: [
    'Teodor lubi ___: w garażu ma narzędzia, deski i pudełka ze śrubkami.',
    'majsterkować | medytować | plotkować',
  ],
  nuda: ['Na tym wykładzie jest taka ___, że nawet prowadzący ziewa.', 'nuda | kłótnia | radość'],
  sanki: [
    'Spadł śnieg, więc dzieci ciągną ___ na górkę i zjeżdżają na siedząco.',
    'sanki | narty | łyżwy',
  ],
  grill: [
    'W sobotę robimy na działce ___: ja kupię kiełbaski i węgiel, a ty przynieś sałatkę.',
    'grilla | trening | remont',
  ],
  nurkować: [
    'Wrak leży trzydzieści metrów pod wodą, więc zobaczą go tylko ci, którzy umieją ___.',
    'nurkować | żeglować | wiosłować',
  ],
};

export const signs: Record<string, Sign> = {
  rozrywka: 'mdi:popcorn',
  spacer: 'mdi:nature-people',
  'gra planszowa': 'mdi:chess-knight',
  krzyżówka: 'mdi:grid',
  wędka: 'mdi:hook',
  złowić: 'mdi:fishbowl',
  zbierać: 'mdi:basket-fill',
  kolekcja: 'mdi:album',
  rysować: 'mdi:draw',
  'robić na drutach': 'fa:socks',
  działka: 'mdi:land-fields',
  ognisko: 'mdi:campfire',
  impreza: 'mdi:balloon',
  taniec: 'mdi:dance-ballroom',
  'bawić się': 'mdi:gamepad',
  leżak: 'mdi:umbrella-beach',
  huśtawka: 'mdi:seesaw',
  'wesołe miasteczko': 'mdi:horse',
  majsterkować: 'mdi:screwdriver',
  nuda: 'fa:face-meh',
  sanki: 'mdi:sledding',
  grill: 'mdi:grill',
  nurkować: 'mdi:diving-scuba-mask',
};
