import type { Gap, Word } from '../../vocabulary.ts';
import { verb } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  verb(
    'położyć',
    'положить (плашмя)',
    'to lay, to put down',
    '*Położyłam* okulary w bezpiecznym miejscu i od tej pory nikt ich nie widział.',
    { pair: 'kłaść' }
  ),
  verb(
    'postawić',
    'поставить (стоймя)',
    'to stand, to put upright',
    '*Postawiłem* kawę tuż przy klawiaturze i od razu poczułem, że to błąd.',
    { pair: 'stawiać' }
  ),
  verb(
    'powiesić',
    'повесить',
    'to hang (on a wall)',
    '*Powiesiliśmy* obraz i dopiero wtedy zauważyliśmy, że jest do góry nogami.',
    { pair: 'wieszać' }
  ),
  verb('trzymać', 'держать', 'to hold, to keep', 'Pan Rudek *trzyma* pilota nawet przez sen.', {
    pair: 'potrzymać',
  }),
  verb(
    'podnieść',
    'поднять',
    'to lift, to pick up',
    'Dzejson *podniósł* szafę jedną ręką, a potem przez tydzień o tym opowiadał.',
    { pair: 'podnosić' }
  ),
  verb(
    'upuścić',
    'уронить (из рук)',
    'to drop',
    'Kelner *upuścił* tacę i cała sala zaczęła bić brawo.',
    { pair: 'upuszczać' }
  ),
  verb(
    'zdjąć',
    'снять (с себя, с полки)',
    'to take off, to take down',
    'Profesor *zdjął* czapkę dopiero w lipcu, bo wcześniej o niej nie pamiętał.',
    { pair: 'zdejmować' }
  ),
  verb(
    'włożyć',
    'положить внутрь, вложить',
    'to put into',
    '*Włożyłem* klucze do lodówki, a mleko prawie do kieszeni.',
    { pair: 'wkładać' }
  ),
  verb(
    'wyjąć',
    'вынуть, достать изнутри',
    'to take out from inside',
    'Czarodziej *wyjął* z kapelusza paragon i sam wyglądał na zaskoczonego.',
    { pair: 'wyjmować' }
  ),
  verb(
    'przykryć',
    'накрыть (сверху)',
    'to cover',
    'Teodor *przykrył* rower plandeką tak starannie, że sąsiedzi pytają o nowy samochód.',
    { pair: 'przykrywać' }
  ),
  verb(
    'owinąć',
    'обернуть, замотать',
    'to wrap around',
    'Babcia *owinęła* wnuka szalikiem tak, że został tylko nos.',
    { pair: 'owijać' }
  ),
  verb(
    'związać',
    'связать (верёвкой, лентой)',
    'to tie together',
    'Karolina *związała* włosy i od razu wygląda, jakby miała plan.',
    { pair: 'wiązać' }
  ),
  verb(
    'połączyć',
    'соединить',
    'to connect, to join',
    'Nic tak nie *łączy* lokatorów jak zepsuta winda.',
    { pair: 'łączyć' }
  ),
  verb(
    'podzielić',
    'разделить',
    'to divide',
    '*Podzieliliśmy* obowiązki sprawiedliwie: on je, a ja zmywam.',
    { pair: 'dzielić' }
  ),
  verb(
    'podrzeć',
    'порвать (бумагу, ткань)',
    'to tear up',
    'Pies *podarł* instrukcję, więc regał składaliśmy na wyczucie.',
    { pair: 'drzeć' }
  ),
  verb(
    'dotknąć',
    'дотронуться, потрогать',
    'to touch',
    'Profesor *dotknął* ławki, żeby sprawdzić, czy farba jest świeża. Była.',
    { pair: 'dotykać' }
  ),
  verb(
    'nacisnąć',
    'нажать',
    'to press',
    '*Nacisnęłam* wszystkie przyciski po kolei i pilot nadal mnie ignoruje.',
    { pair: 'naciskać' }
  ),
  verb(
    'pomachać',
    'помахать',
    'to wave',
    '*Pomachałem* radośnie komuś na przystanku, a to był ktoś zupełnie obcy.',
    { pair: 'machać' }
  ),
  verb(
    'wskazać',
    'указать (на что-то)',
    'to point out, to indicate',
    'Zapytany o drogę, pan Rudek *wskazał* kierunek, nie otwierając oczu.',
    { pair: 'wskazywać' }
  ),
  verb(
    'nalać',
    'налить',
    'to pour',
    'Kelner *nalał* wody z taką powagą, jakby to był najlepszy szampan.',
    { pair: 'nalewać' }
  ),
  verb(
    'stłuc',
    'разбить (стекло, посуду)',
    'to break (glass, china)',
    'Profesor *stłukł* okulary i szukał ich kawałków w drugich okularach.',
    { pair: 'tłuc' }
  ),
  verb(
    'zbudować',
    'построить',
    'to build',
    'Dzieci *zbudowały* z poduszek zamek i pobierają opłatę za wejście.',
    { pair: 'budować' }
  ),
  verb(
    'użyć',
    'использовать, применить',
    'to use',
    'Do otwarcia słoika Dzejson *użył* całej swojej siły, a na końcu łyżeczki.',
    { pair: 'używać' }
  ),
  verb(
    'korzystać',
    'пользоваться (чем-то доступным)',
    'to make use of',
    'Kot *korzysta* z mojego fotela częściej niż ja.',
    { like: ['użyć'], pair: 'skorzystać' }
  ),
  verb(
    'zapiąć',
    'застегнуть',
    'to fasten, to do up',
    'Profesor *zapiął* płaszcz na wszystkie guziki, tylko każdy o jedną dziurkę za wysoko.',
    { pair: 'zapinać' }
  ),
  verb(
    'odłożyć',
    'отложить, убрать на место',
    'to put away, to put aside',
    '*Odłożyłem* telefon o dziesiątej, a potem jeszcze raz o pierwszej.',
    { pair: 'odkładać' }
  ),
];

export const gaps: Record<string, Gap> = {
  położyć: [
    'Proszę ___ dowód na ladzie, zaraz go zeskanuję i oddam.',
    'położyć | podrzeć | zgubić',
  ],
  postawić: [
    '___ garnek na stole, ale najpierw podłóż pod niego deskę.',
    'Postaw | Powieś | Zapnij',
  ],
  powiesić: [
    'Mokry płaszcz ___ na wieszaku w łazience, niech nie kapie na kanapę.',
    'powieś | postaw | naciśnij',
  ],
  trzymać: ['Możesz mi na chwilę ___ torbę? Muszę zawiązać but.', 'potrzymać | wyprać | stłuc'],
  podnieść: [
    'Spadła ci rękawiczka. Lepiej ją ___, zanim ktoś po niej przejdzie.',
    'podnieść | wyprasować | zaszyć',
  ],
  upuścić: ['Trzymaj tort obiema rękami, żeby go nie ___.', 'upuścić | przypalić | posolić'],
  zdjąć: [
    'Podłoga jest świeżo umyta, więc ___ buty i wejdź w samych skarpetkach.',
    'zdejmij | zawiąż | przymierz',
  ],
  włożyć: [
    'Lody trzeba od razu ___ do zamrażarki, bo inaczej będzie z nich zupa.',
    'włożyć | wylać | wyjąć',
  ],
  wyjąć: [
    'Zanim nastawisz pranie, ___ chusteczki z kieszeni, bo potem będą wszędzie.',
    'wyjmij | podrzyj | rozwieś',
  ],
  przykryć: ['___ zupę pokrywką, żeby za szybko nie wystygła.', 'Przykryj | Usmaż | Podlej'],
  owinąć: [
    'Przed przeprowadzką ___ szklanki gazetami, żeby się nie potłukły.',
    'owiń | podpisz | umyj',
  ],
  związać: [
    'Stare gazety trzeba ___ sznurkiem, bo inaczej rozsypią się po całej klatce.',
    'związać | przeczytać | podrzeć',
  ],
  połączyć: [
    'Nowy most ma ___ oba brzegi rzeki, żeby nie trzeba było jeździć dookoła.',
    'połączyć | podzielić | przykryć',
  ],
  podzielić: [
    'Jest jedna pizza i czworo głodnych, więc trzeba ją ___ na cztery równe części.',
    'podzielić | połączyć | zbudować',
  ],
  podrzeć: [
    'Nie chcę, żeby ktoś przeczytał mój stary list, więc zaraz go ___ na drobne kawałki.',
    'podrę | przepiszę | podpiszę',
  ],
  dotknąć: [
    'Piekarnik jest jeszcze gorący. Nie ___ go, bo się oparzysz.',
    'dotykaj | unikaj | słuchaj',
  ],
  nacisnąć: [
    'Winda sama nie ruszy, trzeba jeszcze ___ guzik z numerem piętra.',
    'nacisnąć | zgubić | policzyć',
  ],
  pomachać: [
    'Kiedy pociąg ruszy, ___ mi z peronu, będę patrzeć przez okno.',
    'pomachaj | posprzątaj | ugotuj',
  ],
  wskazać: [
    'Nie wiem, który dom jest twój. ___ go palcem, to zapamiętam.',
    'Wskaż | Zbuduj | Sprzedaj',
  ],
  nalać: ['Herbata w dzbanku jest jeszcze gorąca. ___ ci filiżankę?', 'Nalać | Stłuc | Pokroić'],
  stłuc: [
    'Ostrożnie z tym lustrem! Możesz je ___ i zostanie nam tylko rama.',
    'stłuc | umyć | obejrzeć',
  ],
  zbudować: [
    'Dzieci nie mają gdzie grać w piłkę, więc gmina chce ___ przy szkole boisko.',
    'zbudować | zamknąć | sprzedać',
  ],
  użyć: [
    'Do tej plamy trzeba ___ mocniejszego płynu, bo sama woda nic nie daje.',
    'użyć | unikać | żałować',
  ],
  korzystać: [
    'Nie mam w domu drukarki, więc czasem ___ z drukarki w bibliotece.',
    'korzystam | żartuję | rezygnuję',
  ],
  zapiąć: ['___ kurtkę po samą szyję, bo na dworze strasznie wieje.', 'Zapnij | Zdejmij | Powieś'],
  odłożyć: [
    'Kiedy skończysz czytać, ___ książkę na półkę, żeby nikt nie musiał jej szukać.',
    'odłóż | przepisz | pożycz',
  ],
};

export const signs: Record<string, Sign> = {
  położyć: 'mdi:table',
  postawić: 'mdi:bottle-soda-classic',
  powiesić: 'mdi:wallpaper',
  trzymać: 'mdi:hand-back-left',
  podnieść: 'mdi:forklift',
  upuścić: 'mdi:cellphone-arrow-down',
  zdjąć: 'mdi:shoe-formal',
  włożyć: 'mdi:tray-arrow-down',
  wyjąć: 'mdi:inbox-arrow-up',
  przykryć: 'mdi:curtains-closed',
  owinąć: 'mdi:string-lights',
  związać: 'mdi:link',
  połączyć: 'mdi:connection',
  podzielić: 'mdi:division',
  podrzeć: 'mdi:paper-cut-vertical',
  dotknąć: 'mdi:cursor-default-click',
  nacisnąć: 'mdi:button-pointer',
  pomachać: 'mdi:human-greeting',
  wskazać: 'mdi:cursor-default',
  nalać: 'mdi:kettle-pour-over',
  stłuc: 'mdi:glass-fragile',
  zbudować: 'mdi:crane',
  użyć: 'mdi:wrench',
  korzystać: 'mdi:gesture-tap',
  zapiąć: 'mdi:paperclip',
  odłożyć: 'mdi:archive-arrow-down',
};
