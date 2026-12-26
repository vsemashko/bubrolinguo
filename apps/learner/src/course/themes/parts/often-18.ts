import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  verb(
    'ograniczyć',
    'ограничить',
    'to limit, to cut down on',
    'Szarlotka chce *ograniczyć* słodycze, więc piecze mniejsze ciasta. Za to dwa.',
    { also: ['zredukować'], like: ['zmniejszyć', 'skrócić', 'ograniczenie'], pair: 'ograniczać' }
  ),
  noun(
    'potwór',
    'чудовище, монстр',
    'a monster',
    'Mój stary odkurzacz wyje jak *potwór* i wciąga głównie firanki.',
    { also: ['monstrum'], like: ['bestia'] }
  ),
  verb(
    'wynikać',
    'следовать, вытекать',
    'to follow from, to result',
    'Z rachunku *wynika*, że ktoś w tym domu kąpie się trzy godziny.',
    { like: ['podążać', 'wynik', 'skutek', 'efekt', 'rezultat'] }
  ),
  verb(
    'wykazać',
    'показать, проявить; выявить',
    'to show, to demonstrate',
    'Test *wykazał*, że mam duszę artysty. Na razie ta dusza siedzi w księgowości.',
    {
      also: ['udowodnić'],
      like: ['odkryć', 'udowodnić', 'pokazać', 'wywołać', 'przedstawienie', 'pokaz'],
      pair: 'wykazywać',
    }
  ),
  noun(
    'obawa',
    'опасение',
    'a worry, a fear',
    'Mam *obawy*, że ten tort nie zmieści się w drzwiach.',
    { also: ['lęk'], like: ['strach', 'niepokój', 'martwić się', 'przejmować się', 'obawiać się'] }
  ),
  other(
    'podwójny',
    'двойной',
    'double',
    'Poproszę *podwójne* espresso, bo czeka mnie zebranie o budżecie.',
    { also: ['dwukrotny'] }
  ),
  noun(
    'pogoda',
    'погода',
    'the weather',
    '*Pogoda* była tak ładna, że nikt nie chciał siedzieć nad raportem.',
    { like: ['klimat'] }
  ),
  other(
    'ależ',
    'да что вы, ну конечно же; ну и',
    'why, but of course; what a',
    '*Ależ* ten sernik pachnie! Zostanę jeszcze na pięć minut albo dwa kawałki.',
    { like: ['ale', 'dlaczego', 'czemu'] }
  ),
  noun(
    'posiadanie',
    'владение, обладание',
    'possession, ownership',
    '*Posiadanie* psa oznacza spacer o szóstej rano, także w niedzielę.',
    { like: ['własność'] }
  ),
  noun(
    'stop',
    'стоп; знак «стоп»',
    'stop!; a stop sign',
    '*Stop*! Najpierw zdejmij buty, potem wejdź na dywan.',
    { also: ['stój'] }
  ),
  noun(
    'praktyka',
    'практика',
    'practice, a placement',
    'W teorii umiem piec chleb. *Praktyka* leży twarda na stole.',
    { also: ['staż'], like: ['doświadczenie', 'ćwiczenie'] }
  ),
  noun(
    'wyścig',
    'гонка, забег наперегонки',
    'a race',
    '*Wyścig* na hulajnogach wygrała babcia. Trenowała po cichu od marca.',
    { like: ['zawody', 'bieg', 'pędzić', 'rasa'] }
  ),
  noun(
    'pełnia',
    'полнолуние; расцвет, полнота',
    'a full moon; fullness',
    'Dziś *pełnia*, więc pan Rudek ma nowe wytłumaczenie, dlaczego jest zły.'
  ),
  verb(
    'porzucić',
    'бросить, покинуть',
    'to abandon, to give up',
    'Teodor *porzucił* plan remontu, gdy policzył puszki farby i wolne soboty.',
    {
      like: ['zrezygnować', 'zostawić', 'pozostawić', 'opuścić', 'rzucić', 'poddać się'],
      pair: 'porzucać',
    }
  ),
  verb(
    'włączyć',
    'включить',
    'to switch on, to include',
    '*Włącz* czajnik, a ja poszukam czegoś, co udaje obiad.',
    { also: ['zapalić'], like: ['uruchomić', 'zapalić', 'obejmować'], pair: 'włączać' }
  ),
  noun(
    'głosowanie',
    'голосование',
    'a vote, voting',
    '*Głosowanie* w sprawie koloru klatki trwało dłużej niż samo malowanie.',
    { like: ['wybory', 'głosować', 'głos'] }
  ),
  verb(
    'padać',
    'идти (о дожде, снеге); падать',
    'to rain, to snow; to fall',
    '*Pada* od rana, a parasol stoi sobie w domu, suchy i zadowolony.',
    {
      also: ['lać'],
      like: ['upaść', 'spaść', 'iść', 'toczyć się', 'deszcz', 'paść', 'upadek', 'śnieg'],
    }
  ),
  noun(
    'księga',
    'большая книга, фолиант',
    'a large book, a register',
    'Ta *księga* z przepisami waży tyle, że Szarlotka nie potrzebuje siłowni.',
    { also: ['tom'], like: ['książka'] }
  ),
  noun(
    'ścieżka',
    'тропинка, дорожка',
    'a path',
    '*Ścieżka* skracała drogę o pięć minut i wydłużała pranie o godzinę.',
    { also: ['dróżka'], like: ['szlak', 'droga', 'chodnik', 'tor'] }
  ),
  other(
    'winny',
    'виноватый; должный',
    'guilty, to blame; owing',
    'Pies ma *winną* minę, a z blatu zniknął kotlet.',
    { like: ['odpowiedzialny', 'wina', 'winić'] }
  ),
  other(
    'wprost',
    'прямо, напрямик',
    'directly, bluntly',
    'Powiedziałem *wprost*, że nie lubię szpinaku. Dostałem drugą porcję za szczerość.',
    { also: ['prosto'], like: ['prosto', 'bezpośrednio', 'szczerze'] }
  ),
  noun(
    'album',
    'альбом',
    'an album',
    'W *albumie* jest sto zdjęć morza i jedno moje, z zamkniętymi oczami.',
    { like: ['płyta'] }
  ),
  verb(
    'pozostawić',
    'оставить (книжное)',
    'to leave (behind)',
    'Film *pozostawił* mnie z pytaniem: po co kupiłem tyle popcornu?',
    {
      also: ['zostawić'],
      like: ['zostawić', 'porzucić', 'odejść', 'wyjść', 'opuścić'],
      pair: 'pozostawiać',
    }
  ),
  other(
    'istotny',
    'существенный, важный',
    'significant, essential',
    'Mój tort jest jak ten ze zdjęcia, z jedną *istotną* różnicą: tamten stoi.',
    { also: ['ważny', 'znaczący'], like: ['ważny', 'główny', 'niezbędny', 'kluczowy'] }
  ),
  noun(
    'norma',
    'норма',
    'a norm, the usual thing',
    'Spóźniony autobus to u nas *norma*, punktualny budzi podejrzenia.',
    { also: ['standard'], like: ['zasada', 'standard', 'reguła'] }
  ),
  noun(
    'detektyw',
    'детектив, сыщик',
    'a detective',
    'Gdy ginie sernik, budzi się we mnie *detektyw* z lupą i widelcem.',
    { like: ['agent'] }
  ),
  noun(
    'tłum',
    'толпа',
    'a crowd',
    '*Tłum* pod cukiernią w tłusty czwartek widać nawet z kosmosu.',
    { like: ['tłok', 'mnóstwo'] }
  ),
  noun(
    'funkcja',
    'функция; должность',
    'a function, a feature; a post',
    'Telefon ma tysiąc *funkcji*, a ja używam budzika i latarki.',
    {
      like: [
        'stanowisko',
        'zadanie',
        'rola',
        'wpis',
        'post',
        'poczta',
        'posterunek',
        'funkcjonować',
        'cecha',
      ],
    }
  ),
  noun(
    'załoga',
    'экипаж, команда судна',
    'a crew',
    '*Załoga* promu się uśmiecha, chociaż buja już trzecią godzinę.',
    { like: ['zespół', 'drużyna', 'ekipa', 'personel'] }
  ),
  noun(
    'pokaz',
    'показ, демонстрация',
    'a show, a demonstration',
    'Dzejson dał *pokaz* siły i otworzył słoik. Potem przez godzinę o tym mówił.',
    { like: ['wystawa', 'przedstawienie', 'występ', 'prezentacja', 'pokazać', 'wykazać'] }
  ),
  other(
    'rzadko',
    'редко',
    'rarely, seldom',
    '*Rzadko* gotuję, więc straż pożarna może spać spokojnie.'
  ),
  other(
    'praktycznie',
    'практически; с пользой',
    'practically',
    'Obiad jest *praktycznie* gotowy, brakuje tylko obiadu.',
    { like: ['prawie', 'właściwie', 'niemal'] }
  ),
  other(
    'ciepły',
    'тёплый',
    'warm',
    'Po *ciepłej* zupie świat wygląda o wiele lepiej, nawet poniedziałek.',
    { like: ['gorący'] }
  ),
  noun(
    'kilometr',
    'километр',
    'a kilometre',
    'Przeszedłem *kilometr* po kuchni, szukając okularów, które miałem na głowie.'
  ),
  verb(
    'upaść',
    'упасть',
    'to fall down',
    'Kanapka *upadła* masłem do dołu, jak przystało na kanapkę.',
    { also: ['przewrócić się'], like: ['spaść', 'przewrócić się', 'padać', 'paść'], pair: 'upadać' }
  ),
  noun(
    'pozwolenie',
    'разрешение, позволение',
    'permission, a permit',
    'Kot śpi na laptopie i nie pyta nikogo o *pozwolenie*.',
    { also: ['zezwolenie', 'zgoda'], like: ['zezwolenie', 'zgoda', 'licencja'] }
  ),
  noun(
    'edukacja',
    'образование, обучение',
    'education',
    'Moja *edukacja* kulinarna skończyła się na jajku na twardo.',
    { also: ['wykształcenie'], like: ['nauka', 'szkolenie'] }
  ),
  noun('sukienka', 'платье', 'a dress', '*Sukienka* w grochy ma kieszenie i to jej główna zaleta.'),
  noun(
    'przywódca',
    'лидер, вождь',
    'a leader',
    'Dzieci wybrały *przywódcę* wyprawy do lasu: tego, który ma kanapki.',
    { also: ['lider'], like: ['kierownik', 'lider', 'szef'] }
  ),
  noun(
    'myślenie',
    'мышление, размышление',
    'thinking',
    '*Myślenie* boli tylko pierwsze pięć minut, potem przychodzi drzemka.',
    { like: ['myśl'] }
  ),
  noun(
    'grób',
    'могила',
    'a grave',
    'Na *grobie* pradziadka zawsze stoją świeże kwiaty i jeden mały znicz.',
    { like: ['cmentarz'] }
  ),
  noun(
    'podejście',
    'подход, отношение; попытка',
    'an approach; an attempt',
    'Szarlotka ma naukowe *podejście* do sernika: waży nawet rodzynki.',
    { also: ['nastawienie'], like: ['stosunek', 'postawa', 'próba', 'zbliżyć się'] }
  ),
  noun(
    'prasa',
    'пресса, печать',
    'the press, newspapers',
    'Pan Rudek czyta *prasę* sprzed tygodnia i jeszcze niczym się nie denerwuje.',
    { like: ['czasopismo', 'gazeta', 'media', 'pieczątka', 'nacisnąć', 'prasowy'] }
  ),
  verb(
    'ignorować',
    'игнорировать, не замечать',
    'to ignore',
    'Kot *ignoruje* nową zabawkę i z zachwytem wchodzi do pudełka po niej.',
    { also: ['lekceważyć'], like: ['lekceważyć'], pair: 'zignorować' }
  ),
  noun(
    'opis',
    'описание',
    'a description',
    '*Opis* w sklepie mówił „cicha pralka”. Pralka ma inne zdanie.',
    { like: ['określenie'] }
  ),
  noun(
    'ogród',
    'сад, огород',
    'a garden',
    'W moim *ogrodzie* najlepiej rośnie to, czego nie sadziłem.',
    { like: ['działka', 'park'] }
  ),
  verb(
    'ponieść',
    'понести (расходы, потери)',
    'to bear, to incur',
    'Kto rozlał sok na laptopa, *poniesie* konsekwencje i pójdzie po ręczniki.',
    { like: ['znosić', 'niedźwiedź'], pair: 'ponosić' }
  ),
  other(
    'królewski',
    'королевский',
    'royal',
    'Na targu kupiłem iście *królewski* fotel. Zajmuje pół mojej kawalerki.'
  ),
  noun(
    'odrobina',
    'капелька, чуточка',
    'a tiny bit',
    '*Odrobina* cierpliwości i ten słoik się otworzy. Albo pójdziemy po Dzejsona.',
    { also: ['trochę', 'krztyna'], like: ['trochę', 'troszkę'] }
  ),
  other(
    'zaś',
    'же, а (книжное)',
    'whereas, while',
    'Kot śpi na parapecie, pies *zaś* pod stołem, a ja pracuję.',
    { also: ['natomiast'], like: ['natomiast', 'jednak', 'a', 'przecież', 'chwila', 'póki'] }
  ),
  noun('pizza', 'пицца', 'a pizza', '*Pizza* z ananasem dzieli tę rodzinę bardziej niż spadek.'),
  noun(
    'ośrodek',
    'центр (заведение), база',
    'a centre, a resort',
    '*Ośrodek* obiecywał ciszę. Nie wspomniał o żabach.',
    { like: ['przychodnia', 'centrum', 'baza'] }
  ),
  other(
    'przeciwny',
    'против; противоположный',
    'opposed; opposite',
    'Cała rodzina chce pod namiot, tylko babcia jest *przeciwna*. Pamięta poprzedni raz.',
    {
      also: ['odmienny'],
      like: ['przeciw', 'przeciwko', 'naprzeciwko', 'przeciwieństwo', 'przeciwnie'],
    }
  ),
  noun(
    'post',
    'пост (в соцсетях); пост (религиозный)',
    'a post; a fast',
    'Dodałem *post* o zdrowym śniadaniu, a zaraz potem zjadłem drugie, z pączkiem.',
    {
      also: ['wpis'],
      like: [
        'wpis',
        'komentarz',
        'posterunek',
        'stanowisko',
        'funkcja',
        'poczta',
        'szybko',
        'szybki',
      ],
    }
  ),
  other(
    'absolutnie',
    'абсолютно, совершенно',
    'absolutely',
    '– Czy mogę pożyczyć wiertarkę? – *Absolutnie*! To znaczy: absolutnie nie.',
    {
      also: ['całkowicie', 'zupełnie'],
      like: ['oczywiście', 'całkowicie', 'zupełnie', 'całkiem', 'kompletnie'],
    }
  ),
  verb(
    'zmierzać',
    'направляться; клонить (к чему-то)',
    'to head, to be getting at',
    'Pan Rudek w szlafroku *zmierza* do kiosku i nie przyjmuje w tej sprawie pytań.',
    { also: ['kierować się', 'dążyć'], like: ['głowa', 'dyrektor', 'łeb'] }
  ),
  noun(
    'kryzys',
    'кризис',
    'a crisis',
    'W domu *kryzys*: skończyła się kawa, a sklep otwierają o dziesiątej.'
  ),
  noun(
    'nienawiść',
    'ненависть',
    'hatred',
    'Jego *nienawiść* do brukselki przetrwała przedszkole, studia i ślub.'
  ),
  noun(
    'strażnik',
    'сторож, охранник, стражник',
    'a guard, a warden',
    'Pies to *strażnik* kuchni: nikt nie otworzy lodówki bez jego wiedzy.',
    { also: ['ochroniarz', 'wartownik'], like: ['straż'] }
  ),
  verb(
    'porwać',
    'похитить, унести',
    'to snatch, to kidnap',
    'Wiatr *porwał* mój parasol i teraz sąsiedzi mają o jeden więcej.',
    { also: ['ukraść'], like: ['ukraść'], pair: 'porywać' }
  ),
  other(
    'w lewo',
    'налево',
    'to the left',
    'Mapa mówi *w lewo*, pan Rudek mówi w prawo, a sklep i tak zamknięty.'
  ),
  verb(
    'stosować',
    'применять, использовать',
    'to apply, to use',
    'Na katar *stosuję* rosół, herbatę z miodem i narzekanie.',
    {
      also: ['używać'],
      like: ['użyć', 'korzystać', 'wykorzystać', 'użycie', 'obowiązywać'],
      pair: 'zastosować',
    }
  ),
  verb(
    'zranić',
    'ранить, обидеть',
    'to hurt, to wound',
    'Uwaga o krzywym torcie *zraniła* Szarlotkę, ale tort i tak zjedli.',
    { also: ['skrzywdzić'], like: ['skaleczyć się', 'skrzywdzić', 'rana', 'boleć'], pair: 'ranić' }
  ),
  noun(
    'wyjazd',
    'отъезд, поездка; выезд',
    'a trip, a departure; an exit',
    'Przed *wyjazdem* sprawdzam gaz trzy razy, a potem dzwonię do sąsiadki.',
    {
      also: ['podróż'],
      like: ['wycieczka', 'podróż', 'wyprawa', 'potknąć się', 'wyjście', 'odejście'],
    }
  ),
  other(
    'krajowy',
    'отечественный, внутренний',
    'domestic, national',
    '*Krajowy* czosnek leży obok importowanego i patrzy na niego z góry.',
    { also: ['miejscowy'], like: ['narodowy', 'państwowy', 'wewnętrzny'] }
  ),
  other(
    'zagraniczny',
    'заграничный, иностранный',
    'foreign',
    '*Zagraniczny* serial leci bez napisów, więc oglądamy brwi aktorów.',
    { like: ['obcy', 'międzynarodowy'] }
  ),
  noun('kradzież', 'кража', 'a theft', '*Kradzież* ostatniego pieroga wstrząsnęła całą rodziną.', {
    like: ['włamanie', 'napad'],
  }),
  noun('wirus', 'вирус', 'a virus', 'Komputer ma *wirusa*, a ja mam alibi na niewysłany raport.'),
  other(
    'religijny',
    'религиозный; верующий',
    'religious',
    'Szopka przy choince to w wielu domach żywa tradycja *religijna*.',
    { also: ['wierzący'] }
  ),
  noun(
    'zainteresowanie',
    'интерес, увлечение',
    'interest',
    'Jej *zainteresowanie* ogórkami trwało całe lato i zajęło całą kuchnię.',
    { also: ['ciekawość'], like: ['ciekawość', 'pasja', 'odsetki', 'interes'] }
  ),
  noun(
    'wydanie',
    'издание, выпуск; выдача',
    'an edition, an issue',
    'W nowym *wydaniu* przepisów Szarlotki nie ma błędów, są za to plamy z kremu.',
    { like: ['wersja', 'odcinek', 'sprawa', 'kwestia', 'wystawić'] }
  ),
  noun(
    'magia',
    'магия, волшебство',
    'magic',
    'Masło i cukier w piecu to dla mnie *magia*. Szarlotka mówi, że chemia.',
    { also: ['czary'] }
  ),
  other(
    'oficjalnie',
    'официально',
    'officially',
    '*Oficjalnie* jestem na diecie, a nieoficjalnie mam w szufladzie czekoladę.',
    { like: ['publicznie'] }
  ),
  verb(
    'dostrzec',
    'заметить, разглядеть',
    'to spot, to perceive',
    'W tej stercie prania trudno *dostrzec* krzesło, ale ono tam jest.',
    {
      also: ['zauważyć', 'zobaczyć'],
      like: ['zauważyć', 'widać', 'zobaczyć', 'ujrzeć'],
      pair: 'dostrzegać',
    }
  ),
  noun(
    'zarząd',
    'правление, руководство фирмы',
    'a board, the management',
    '*Zarząd* kazał oszczędzać, więc ciastka na zebraniu liczy się na sztuki.',
    {
      also: ['dyrekcja'],
      like: ['kierownik', 'administracja', 'pokład', 'tablica', 'deska', 'zarządzanie'],
    }
  ),
  noun(
    'wymiana',
    'обмен; замена',
    'an exchange, a replacement',
    '*Wymiana* żarówki trwała minutę, a szukanie drabiny godzinę.',
    { also: ['zamiana'], like: ['zamiana', 'wymienić'] }
  ),
  noun(
    'paliwo',
    'топливо, горючее',
    'fuel',
    'Moim *paliwem* jest kawa, a samochód ma jeszcze droższe nałogi.',
    { also: ['benzyna'] }
  ),
];

export const gaps: Record<string, Gap> = {
  ograniczyć: [
    'Mam za wysokie ciśnienie, więc lekarz kazał mi ___ sól i chipsy.',
    'ograniczyć | dokupić | polubić',
  ],
  potwór: [
    'Córka twierdzi, że pod łóżkiem mieszka ___ z trzema głowami i dlatego ona nie może spać.',
    'potwór | kapeć | dywan',
  ],
  wynikać: [
    'Z twojego opisu ___, że ciasto samo wyszło z lodówki. Jakoś w to wątpię.',
    'wynika | wymaga | wymienia',
  ],
  wykazać: [
    'Badania ___, że po krótkim spacerze lepiej się myśli. Profesor chodzi już trzeci dzień.',
    'wykazały | ukryły | zgubiły',
  ],
  obawa: [
    'Mam pewne ___ co do tego planu: a jeśli nie zdążymy na ostatni pociąg?',
    'obawy | nadzieje | korzyści',
  ],
  podwójny: [
    'Frytki są dla nas dwojga, więc poproszę ___ porcję.',
    'podwójną | wczorajszą | pustą',
  ],
  pogoda: [
    'Przy takiej ___ nie idę na rower: wieje, leje i jeszcze grzmi.',
    'pogodzie | cenie | muzyce',
  ],
  ależ: ['– Czy mogę tu usiąść? – ___ oczywiście, proszę bardzo!', 'Ależ | Albo | Żeby'],
  posiadanie: [
    'Rower stoi w piwnicy nietknięty od roku. Samo jego ___ jakoś nie poprawia mi kondycji.',
    'posiadanie | pompowanie | malowanie',
  ],
  stop: ['___! Nie wchodź na pasy, jest czerwone światło.', 'Stop | Start | Brawo'],
  praktyka: [
    'Teorię znam świetnie, gorzej z ___: przeczytałem trzy książki o jeździe na rowerze i nadal się przewracam.',
    'praktyką | okładką | półką',
  ],
  wyścig: [
    'W biurze trwa codzienny ___ do ekspresu: kto pierwszy, ten ma mleko.',
    'wyścig | spacer | wykład',
  ],
  pełnia: ['Księżyc jest całkiem okrągły i jasny, bo dziś jest ___.', 'pełnia | mgła | burza'],
  porzucić: [
    'Dieta przegrała z sernikiem, więc postanowiłem ją ___ na zawsze.',
    'porzucić | przedłużyć | wydrukować',
  ],
  włączyć: ['Jest tu ciemno jak w piwnicy. Możesz ___ światło?', 'włączyć | zgasić | zasłonić'],
  głosowanie: [
    'Zrobiliśmy w biurze ___: pizza wygrała z sałatką jedenaście do jednego.',
    'głosowanie | losowanie | sprzątanie',
  ],
  padać: ['Załóż kalosze, bo od rana ___ i wszędzie są kałuże.', 'pada | świeci | świta'],
  księga: ['Goście weselni wpisują życzenia do pamiątkowej ___.', 'księgi | szafki | walizki'],
  ścieżka: [
    'Do jeziora prowadzi wąska ___ przez las, samochodem się nie da.',
    'ścieżka | autostrada | ławka',
  ],
  winny: [
    'Kto jest ___ temu, że w lodówce został tylko pusty słoik po dżemie?',
    'winny | wdzięczny | podobny',
  ],
  wprost: [
    'Nie owijaj w bawełnę i powiedz ___: smakowała ci ta zupa czy nie?',
    'wprost | tajemniczo | nigdzie',
  ],
  album: ['Wkleiłam wszystkie zdjęcia z wakacji do nowego ___.', 'albumu | paszportu | plecaka'],
  pozostawić: [
    'Proszę nie ___ bagażu bez opieki, bo obsługa wezwie służby.',
    'pozostawiać | zabierać | nosić',
  ],
  istotny: [
    'Cena nie gra roli, ___ jest tylko to, czy lodówka zmieści się w kuchni.',
    'istotne | darmowe | dziwne',
  ],
  norma: ['Pięć kaw do południa to u niej ___, tak jest każdego dnia.', 'norma | nowość | wyjątek'],
  detektyw: [
    'Wynajęła ___, żeby sprawdził, kto codziennie zjada jej jogurty w biurze.',
    'detektywa | dentystę | fryzjera',
  ],
  tłum: [
    'Na otwarcie nowej cukierni przyszedł taki ___, że ostatni klienci stali aż za rogiem.',
    'tłum | rachunek | kucharz',
  ],
  funkcja: [
    'Moja pralka ma ___ suszenia, ale i tak wieszam wszystko na balkonie.',
    'funkcję | fryzurę | przerwę',
  ],
  załoga: [
    'Kapitan i cała ___ samolotu życzą państwu miłego lotu.',
    'załoga | klasa | publiczność',
  ],
  pokaz: [
    'Wieczorem nad rzeką będzie ___ fajerwerków, więc pies zostaje w domu.',
    'pokaz | zakaz | przepis',
  ],
  rzadko: ['Chodzę do kina bardzo ___, może raz na dwa lata.', 'rzadko | często | głośno'],
  praktycznie: [
    'Remont jest ___ skończony, brakuje już tylko klamki w łazience.',
    'praktycznie | wcale | zawsze',
  ],
  ciepły: ['Załóż ___ kurtkę, bo na dworze jest minus dziesięć.', 'ciepłą | letnią | mokrą'],
  kilometr: ['Do stacji jest tylko ___, dojdziemy w kwadrans.', 'kilometr | kilogram | litr'],
  upaść: ['Uważaj na lód przed klatką, możesz ___.', 'upaść | wstać | zasnąć'],
  pozwolenie: [
    'Firma zaczęła stawiać blok bez ___ na budowę, więc urząd wstrzymał prace.',
    'pozwolenia | zaproszenia | biletu',
  ],
  edukacja: [
    'W budżecie miasta najwięcej kosztuje ___: szkoły, przedszkola i pensje nauczycieli.',
    'edukacja | komunikacja | kultura',
  ],
  sukienka: ['Kupiła na wesele zieloną ___ do samej ziemi.', 'sukienkę | rękawiczkę | skarpetkę'],
  przywódca: [
    'Grupa potrzebuje ___: ktoś musi zdecydować, czy idziemy w lewo, czy w prawo.',
    'przywódcy | słuchacza | widza',
  ],
  myślenie: [
    'Szachy uczą logicznego ___, dlatego Teodor planuje każdy ruch, nawet przy zmywaniu.',
    'myślenia | biegania | pływania',
  ],
  grób: [
    'Pierwszego listopada jedziemy na cmentarz, żeby zapalić znicz na ___ dziadków.',
    'grobie | balkonie | weselu',
  ],
  podejście: ['Zdał prawo jazdy dopiero za trzecim ___.', 'podejściem | zejściem | przejściem'],
  prasa: ['O ich ślubie pisała cała ___, nawet gazetka osiedlowa.', 'prasa | telewizja | kasa'],
  ignorować: [
    'Nie możesz wiecznie ___ rachunków. One nie znikną, jeśli na nie nie patrzysz.',
    'ignorować | opłacać | drukować',
  ],
  opis: [
    'Według ___ w internecie pokój miał widok na morze, a miał na parking.',
    'opisu | przepisu | kalendarza',
  ],
  ogród: ['Za domem mamy mały ___ z jabłonią i dwiema grządkami.', 'ogród | parking | korytarz'],
  ponieść: [
    'Kto zniszczy sprzęt w wypożyczalni, musi ___ koszty naprawy.',
    'ponieść | wynieść | zanieść',
  ],
  królewski: [
    'W Warszawie zwiedziliśmy pałac i ___ ogrody, po których spacerowali dawni władcy.',
    'królewskie | studenckie | szpitalne',
  ],
  odrobina: [
    'Do zupy dodaj już tylko ___ soli, bo i tak jest dość słona.',
    'odrobinę | wiadro | kilogram',
  ],
  zaś: ['Starszy syn jest bardzo spokojny, młodszy ___ nie usiedzi ani minuty.', 'zaś | bo | czy'],
  pizza: [
    'Na kolację zamówili ___ z serem i pieczarkami, na cienkim cieście.',
    'pizzę | zupę | sałatkę',
  ],
  ośrodek: [
    'Nad jeziorem stoi ___ wypoczynkowy z domkami i wypożyczalnią kajaków.',
    'ośrodek | urlop | zasiłek',
  ],
  przeciwny: [
    'Wszyscy byli za pizzą, tylko on był ___, bo jadł ją wczoraj na obiad i kolację.',
    'przeciwny | zadowolony | wdzięczny',
  ],
  post: [
    'Napisała długi ___ na forum osiedla o kocie, który zgubił się w sobotę.',
    'post | paragon | dyplom',
  ],
  absolutnie: [
    '– Pożyczysz mi auto na tydzień? – ___ nie! Ostatnio wróciło bez lusterka.',
    'Absolutnie | Prawie | Dopiero',
  ],
  zmierzać: ['Długo mówisz i mówisz. Do czego właściwie ___?', 'zmierzasz | pasujesz | dzwonisz'],
  kryzys: [
    'Firma przeżywa ___: klientów jest mało, a niezapłaconych rachunków dużo.',
    'kryzys | urlop | awans',
  ],
  nienawiść: [
    'W komentarzach było tyle ___ i wyzwisk, że moderator je zamknął.',
    'nienawiści | wdzięczności | życzliwości',
  ],
  strażnik: ['___ w muzeum prosi, żeby nie dotykać rzeźb.', 'Strażnik | Kelner | Listonosz'],
  porwać: [
    'Nagły wiatr ___ mu czapkę i zaniósł ją prosto do fontanny.',
    'porwał | oddał | przyszył',
  ],
  'w lewo': [
    'Idź prosto do ronda, a potem skręć ___, czyli tam, gdzie masz serce.',
    'w lewo | w prawo | z powrotem',
  ],
  stosować: ['Tę maść trzeba ___ dwa razy dziennie przez tydzień.', 'stosować | połykać | parzyć'],
  zranić: [
    'Takie słowa mogą ją bardzo ___, powiedz to jakoś łagodniej.',
    'zranić | ucieszyć | rozśmieszyć',
  ],
  wyjazd: ['Przed ___ na urlop podlej kwiaty i zakręć wodę.', 'wyjazdem | zabiegiem | egzaminem'],
  krajowy: [
    'Paczka idzie z Gdańska do Krakowa, więc to przesyłka ___.',
    'krajowa | zagraniczna | międzynarodowa',
  ],
  zagraniczny: [
    'Jedziemy do Portugalii: to nasz pierwszy ___ urlop od pięciu lat.',
    'zagraniczny | krajowy | domowy',
  ],
  kradzież: [
    'Zgłosiliśmy na policji ___ roweru: został po nim tylko przecięty łańcuch.',
    'kradzież | naprawę | sprzedaż',
  ],
  wirus: [
    'Na komputer dostał się ___ i sam wysyła do wszystkich dziwne maile.',
    'wirus | kurz | sok',
  ],
  religijny: [
    'Boże Narodzenie to święto ___, choć obchodzą je też ludzie, którzy nie chodzą do kościoła.',
    'religijne | sportowe | firmowe',
  ],
  zainteresowanie: [
    'Kurs ceramiki cieszy się takim ___, że trzeba zapisać się rok wcześniej.',
    'zainteresowaniem | spokojem | zdrowiem',
  ],
  wydanie: [
    'To drugie ___ słownika, poprawione i grubsze o sto stron.',
    'wydanie | piętro | danie',
  ],
  magia: [
    'Iluzjonista wyjął królika z pustego kapelusza. Dzieci uznały, że to ___.',
    'magia | matematyka | geografia',
  ],
  oficjalnie: [
    'Plotki krążyły od dawna, ale ___ firma ogłosiła to dopiero wczoraj.',
    'oficjalnie | potajemnie | nigdy',
  ],
  dostrzec: [
    'Mgła jest tak gęsta, że nie mogę ___ numeru tramwaju.',
    'dostrzec | powąchać | policzyć',
  ],
  zarząd: [
    'Decyzję o podwyżkach podejmie ___ firmy na spotkaniu w piątek.',
    'zarząd | klient | parter',
  ],
  wymiana: [
    'W ramach ___ studenckiej mieszkała pół roku w Lizbonie.',
    'wymiany | legitymacji | zniżki',
  ],
  paliwo: ['Samochód stanął na środku drogi, bo skończyło się ___.', 'paliwo | pranie | zebranie'],
};

export const signs: Record<string, Sign> = {
  potwór: 'mdi:space-invaders',
  podwójny: 'mdi:content-duplicate',
  pogoda: 'mdi:weather-cloudy',
  stop: 'mdi:pause-octagon',
  wyścig: 'mdi:go-kart',
  pełnia: 'mdi:moon-full',
  włączyć: 'mdi:light-switch',
  padać: 'mdi:weather-snowy',
  załoga: 'mdi:rowing',
  ciepły: 'mdi:patio-heater',
  upaść: 'mdi:slope-downhill',
  prasa: 'mdi:bulletin-board',
  ogród: 'mdi:greenhouse',
  pizza: 'mdi:pizza',
  zagraniczny: 'mdi:earth-arrow-right',
  magia: 'mdi:deathly-hallows',
};
