import type { Glyph } from '../../../ui/Key';
import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb } from './make.ts';

export const vocabulary: Word[] = [
  noun(
    'przychodnia',
    'поликлиника',
    'a clinic',
    'W *przychodni* pan Rudek opowiada o swoim kolanie każdemu, kto usiądzie obok.'
  ),
  noun(
    'skierowanie',
    'направление к врачу',
    'a referral',
    'Bez *skierowania* nie zapiszą pana do kardiologa.'
  ),
  noun(
    'badanie',
    'обследование, анализ',
    'a medical test',
    'Na *badanie* krwi trzeba przyjść bez śniadania, więc wszyscy w kolejce są źli.'
  ),
  noun(
    'recepta',
    'рецепт на лекарство',
    'a prescription',
    'Lekarka wypisała mi *receptę* na tydzień bez telefonu.'
  ),
  noun(
    'lek',
    'лекарство',
    'a medicine',
    'Ten *lek* bierze się po jedzeniu, więc pan Rudek je teraz sześć razy dziennie.',
    { also: ['lekarstwo'] }
  ),
  noun(
    'objaw',
    'симптом',
    'a symptom',
    'Nie czytaj o *objawach* w internecie, bo znajdziesz u siebie wszystkie.',
    { also: ['symptom'] }
  ),
  noun('kaszel', 'кашель', 'a cough', 'Ten *kaszel* słychać aż na parterze. Idź do lekarza!'),
  noun('katar', 'насморк', 'a runny nose', 'Mam taki *katar*, że zupa pachnie mi jak woda.'),
  verb(
    'przeziębić się',
    'простудиться',
    'to catch a cold',
    'Bociana *przeziębiła się* i śpiewa teraz niżej niż Dzejson.',
    { pair: 'przeziębiać się' }
  ),
  noun(
    'zwolnienie',
    'больничный',
    'sick leave',
    'Jestem na *zwolnieniu* do piątku, a szef i tak dzwoni codziennie.',
    { also: ['zwolnienie lekarskie'] }
  ),
  verb(
    'wyzdrowieć',
    'выздороветь',
    'to recover',
    'Profesor *wyzdrowiał* w niedzielę wieczorem, akurat na poniedziałkowe zebranie.',
    { pair: 'zdrowieć' }
  ),
  noun('ból', 'боль', 'a pain', 'Na *ból* głowy pan Rudek poleca ciszę, najlepiej trzydniową.'),
  noun(
    'karetka',
    'скорая',
    'an ambulance',
    'Zanim przyjechała *karetka*, sąsiadka zdążyła zaparzyć wszystkim melisę.',
    { also: ['ambulans', 'pogotowie'] }
  ),
  noun(
    'uczulenie',
    'аллергия',
    'an allergy',
    'Mam *uczulenie* na orzechy, kurz i słowo „natychmiast”.',
    { also: ['alergia'] }
  ),
  noun(
    'ciśnienie',
    'давление',
    'blood pressure, pressure',
    'Kiedy sąsiad wyciąga wiertarkę, panu Rudkowi skacze *ciśnienie*.'
  ),
  noun(
    'zastrzyk',
    'укол',
    'an injection',
    'Dzejson podnosi sto kilo, ale przed *zastrzykiem* trzyma pielęgniarkę za rękę.'
  ),
  noun(
    'plaster',
    'пластырь',
    'a sticking plaster',
    'Naklej mi drugi *plaster*, bo dinozaur na pierwszym czuje się samotny.'
  ),
  noun(
    'siniak',
    'синяк',
    'a bruise',
    'Skąd ten *siniak*? Szedłem w nocy do kuchni i stół mi nie ustąpił.'
  ),
  verb(
    'skaleczyć się',
    'порезаться, пораниться',
    'to cut oneself',
    'Teodor *skaleczył się* kartką z życzeniami zdrowia.',
    { also: ['zranić się', 'zaciąć się'], pair: 'kaleczyć się' }
  ),
  verb(
    'zemdleć',
    'упасть в обморок',
    'to faint',
    'Profesor prawie *zemdlał*, kiedy student oddał pracę przed terminem.',
    { also: ['stracić przytomność'], pair: 'mdleć' }
  ),
  verb(
    'schudnąć',
    'похудеть',
    'to lose weight',
    '*Schudłam* dwa kilo! Wczoraj ważyłam się w zimowych butach.',
    { pair: 'chudnąć' }
  ),
];

export const gaps: Record<string, Gap> = {
  przychodnia: [
    'Zadzwoń do ___ przed ósmą, bo potem nie ma już wolnych numerków do lekarza.',
    'przychodni | wycieczki | promocji',
  ],
  skierowanie: [
    'Lekarz rodzinny dał mi ___ do specjalisty. Wizyta będzie za rok i dwa miesiące.',
    'skierowanie | szkolenie | lotnisko',
  ],
  badanie: [
    'Jutro mam ___ wzroku. Uczę się tych liter na pamięć.',
    'badanie | zaproszenie | doświadczenie',
  ],
  recepta: [
    'Tych tabletek nie sprzedadzą pani bez ___ od lekarza.',
    'recepty | podwyżki | pamiątki',
  ],
  lek: ['Czy ten ___ na gardło musi być taki gorzki?', 'lek | bagaż | wniosek'],
  objaw: ['Pierwszy ___ grypy? Nagle zgadzam się ze wszystkimi.', 'objaw | peron | paragon'],
  kaszel: [
    'Na każdym koncercie w najcichszym momencie słychać czyjś ___.',
    'kaszel | bagaż | nocleg',
  ],
  katar: [
    'Mam okropny ___. Zużyłem już trzy paczki chusteczek i jedną firankę.',
    'katar | wniosek | nocleg',
  ],
  'przeziębić się': [
    'Włóż szalik, bo się ___ i znowu będę ci robić herbatę z miodem.',
    'przeziębisz | upewnisz | dogadasz',
  ],
  zwolnienie: [
    'Lekarka dała mi ___ na pięć dni. Mam leżeć, pić herbatę i nie czytać maili z pracy.',
    'zwolnienie | lotnisko | szkolenie',
  ],
  wyzdrowieć: [
    'Leż w łóżku, aż ___. Naczynia poczekają na ciebie w zlewie.',
    'wyzdrowiejesz | zarezerwujesz | zatrudnisz',
  ],
  ból: [
    'Skąd ten ___ w plecach? W sobotę pomagałem wnosić pianino na piąte piętro.',
    'ból | katar | urlop',
  ],
  karetka: [
    'Dzwoń po ___, pan na przystanku upadł i nie może wstać. Ja z nim zostanę.',
    'karetkę | pamiątkę | wypłatę',
  ],
  uczulenie: [
    'Syn ma ___ na sierść, więc zamiast kota mamy żółwia. Żółw też jest niezadowolony.',
    'uczulenie | zwolnienie | doświadczenie',
  ],
  ciśnienie: [
    'Proszę położyć rękę na stole, zmierzę pani ___. Nie rozmawiamy teraz o teściowej.',
    'ciśnienie | uczulenie | doświadczenie',
  ],
  zastrzyk: [
    'Pielęgniarka zrobiła mi ___ w ramię tak szybko, że nie zdążyłem się przestraszyć.',
    'zastrzyk | przelew | nocleg',
  ],
  plaster: [
    'To tylko małe skaleczenie. Nakleimy ___ i za dwa dni nie będzie śladu.',
    'plaster | paragon | parasol',
  ],
  siniak: [
    'Po zderzeniu z szafką został mi na kolanie fioletowy ___. Szafka nie ma nawet rysy.',
    'siniak | paragon | peron',
  ],
  'skaleczyć się': [
    'Ostrożnie z tym nożem, bo się ___! Teodor wczoraj go naostrzył.',
    'skaleczysz | spakujesz | przeziębisz',
  ],
  zemdleć: [
    'Otwórzcie okno! Jest tak duszno, że zaraz ktoś ___, a to dopiero początek zebrania.',
    'zemdleje | zmarznie | wyzdrowieje',
  ],
  schudnąć: [
    'Żeby ___, szef zrezygnował z windy. Z pączków na zebraniach jeszcze nie.',
    'schudnąć | zmarznąć | zaparkować',
  ],
};

export const signs: Record<string, Glyph> = {
  przychodnia: 'medkit',
  skierowanie: 'trail-sign',
  badanie: 'pulse',
  recepta: 'reader',
  lek: 'medical',
  objaw: 'thermometer',
  kaszel: 'megaphone',
  katar: 'water',
  'przeziębić się': 'snow',
  zwolnienie: 'bed',
  wyzdrowieć: 'fitness',
  ból: 'flash',
  karetka: 'call',
  uczulenie: 'paw',
  ciśnienie: 'heart-half',
  zastrzyk: 'eyedrop',
  plaster: 'bandage',
  siniak: 'ellipse',
  'skaleczyć się': 'cut',
  zemdleć: 'eye-off',
  schudnąć: 'scale',
};
