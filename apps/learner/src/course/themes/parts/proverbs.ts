import type { Gap, Word } from '../../vocabulary.ts';
import { other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  other(
    'lepiej późno niż wcale',
    'лучше поздно, чем никогда',
    'better late than never',
    'Dyplom odebrałam po pięciu latach. *Lepiej późno niż wcale*, choć ramka już wyszła z mody.',
    { also: ['lepiej późno niż nigdy'] }
  ),
  other(
    'bez pracy nie ma kołaczy',
    'без труда не вытащишь и рыбку из пруда',
    'no pain, no gain',
    'Trzy godziny robiłam sernik. *Bez pracy nie ma kołaczy*, a z pracą, jak widać, też różnie bywa.'
  ),
  other(
    'gdzie kucharek sześć, tam nie ma co jeść',
    'у семи нянек дитя без глазу',
    'too many cooks spoil the broth',
    'Pomagali wszyscy goście. *Gdzie kucharek sześć, tam nie ma co jeść*, więc zamówiliśmy pizzę.',
    { also: ['gdzie kucharek sześć tam nie ma co jeść', 'gdzie kucharek sześć'] }
  ),
  other(
    'nie chwal dnia przed zachodem słońca',
    'не говори гоп, пока не перепрыгнешь',
    'don’t count your chickens before they hatch',
    'Prowadzimy trzy do zera, ale *nie chwal dnia przed zachodem słońca*. To dopiero pierwsza połowa.'
  ),
  other(
    'nie wszystko złoto, co się świeci',
    'не всё то золото, что блестит',
    'all that glitters is not gold',
    'Hotel miał mieć basen. *Nie wszystko złoto, co się świeci*: na miejscu był plakat z basenem.',
    { also: ['nie wszystko złoto co się świeci'] }
  ),
  other(
    'kto pyta, nie błądzi',
    'язык до Киева доведёт',
    'it never hurts to ask',
    'Zapytałem o drogę pięć osób i znam już pięć dróg. *Kto pyta, nie błądzi*, tylko długo wybiera.',
    { also: ['kto pyta nie błądzi'] }
  ),
  other(
    'apetyt rośnie w miarę jedzenia',
    'аппетит приходит во время еды',
    'the more you have, the more you want',
    'Miałem kupić jedną roślinę, mam dżunglę. *Apetyt rośnie w miarę jedzenia*, a okien nie przybywa.'
  ),
  other(
    'co nagle, to po diable',
    'поспешишь – людей насмешишь',
    'haste makes waste',
    'Wysłałam szefowi maila w trzy sekundy, bez załącznika i z całusem. *Co nagle, to po diable*.',
    { also: ['co nagle to po diable'] }
  ),
  other(
    'prawdziwych przyjaciół poznaje się w biedzie',
    'друзья познаются в беде',
    'a friend in need is a friend indeed',
    '*Prawdziwych przyjaciół poznaje się w biedzie* i przy noszeniu pralki na czwarte piętro.',
    { also: ['przyjaciół poznaje się w biedzie', 'prawdziwego przyjaciela poznaje się w biedzie'] }
  ),
  other(
    'wszędzie dobrze, ale w domu najlepiej',
    'в гостях хорошо, а дома лучше',
    'there’s no place like home',
    'Po tygodniu w hotelu witam się z własną kanapą. *Wszędzie dobrze, ale w domu najlepiej*.',
    { also: ['wszędzie dobrze, ale najlepiej w domu'] }
  ),
  other(
    'jak sobie pościelesz, tak się wyśpisz',
    'как постелешь, так и поспишь',
    'you’ve made your bed, now lie in it',
    '*Jak sobie pościelesz, tak się wyśpisz*, mówił dziadek i sam spał do południa.',
    { also: ['jak sobie pościelisz, tak się wyśpisz'] }
  ),
  other(
    'co kraj, to obyczaj',
    'в каждой стране свои обычаи',
    'every country has its own customs',
    'Dwanaście dań na jedną kolację? *Co kraj, to obyczaj*. Poproszę tylko o większy talerz.',
    { also: ['co kraj to obyczaj'] }
  ),
  other(
    'pierwsze koty za płoty',
    'первый блин комом',
    'the first go is always the hardest',
    'Pierwsza jazda za mną. *Pierwsze koty za płoty*, a ten płot podobno da się naprawić.'
  ),
  other(
    'do trzech razy sztuka',
    'бог троицу любит',
    'third time lucky',
    'Dwa razy spaliłem ryż. *Do trzech razy sztuka*, pomyślałem i spaliłem garnek.'
  ),
  other(
    'nie ma dymu bez ognia',
    'нет дыма без огня',
    'there’s no smoke without fire',
    'W biurze mówią o podwyżkach. *Nie ma dymu bez ognia*, ale szef twierdzi, że to czajnik.'
  ),
  other(
    'cicha woda brzegi rwie',
    'в тихом омуте черти водятся',
    'still waters run deep',
    'Wszyscy bali się karaoke, a nieśmiała księgowa śpiewała do rana. *Cicha woda brzegi rwie*.'
  ),
  other(
    'darowanemu koniowi w zęby się nie zagląda',
    'дарёному коню в зубы не смотрят',
    'don’t look a gift horse in the mouth',
    'Dostałem sweter w renifery. *Darowanemu koniowi w zęby się nie zagląda*, ale reniferom można.',
    {
      also: [
        'darowanemu koniowi nie zagląda się w zęby',
        'darowanemu koniowi w zęby się nie patrzy',
      ],
    }
  ),
];

export const gaps: Record<string, Gap> = {
  'lepiej późno niż wcale': [
    'Oddaję ci książkę po dwóch latach, bo właśnie znalazłam ją za szafą. Lepiej ___ niż wcale.',
    'późno | głośno | blisko',
  ],
  'bez pracy nie ma kołaczy': [
    'Egzamin sam się nie zda, więc wyłączam telefon i siadam do zadań. Bez pracy nie ma ___.',
    'kołaczy | pierogów | naleśników',
  ],
  'gdzie kucharek sześć, tam nie ma co jeść': [
    'Pięć osób poprawiało ten plakat i zniknęła z niego data. Gdzie ___ sześć, tam nie ma co jeść.',
    'kucharek | kelnerek | klientek',
  ],
  'nie chwal dnia przed zachodem słońca': [
    'Autobus na razie jedzie punktualnie, ale czekają nas jeszcze dwie przesiadki. Nie ___ dnia przed zachodem słońca.',
    'chwal | sprzedawaj | pożyczaj',
  ],
  'nie wszystko złoto, co się świeci': [
    'Telefon za pół ceny był piękny, ale po tygodniu przestał dzwonić. Nie wszystko ___, co się świeci.',
    'złoto | drewno | masło',
  ],
  'kto pyta, nie błądzi': [
    'Najpierw spytałam w okienku, który formularz wybrać, i wszystko poszło gładko. Kto pyta, nie ___.',
    'błądzi | tańczy | pływa',
  ],
  'apetyt rośnie w miarę jedzenia': [
    'Zaczęło się od jednego znaczka, dziś kolekcja zajmuje dwa pokoje. ___ rośnie w miarę jedzenia.',
    'Apetyt | Talerz | Widelec',
  ],
  'co nagle, to po diable': [
    'Pakowałem się w pięć minut i mam cztery ładowarki, a żadnych spodni. Co nagle, to po ___.',
    'diable | aniele | smoku',
  ],
  'prawdziwych przyjaciół poznaje się w biedzie': [
    'Zostałam bez pracy i tylko dwie koleżanki dzwonią co wieczór. Prawdziwych ___ poznaje się w biedzie.',
    'przyjaciół | kierowców | tancerzy',
  ],
  'wszędzie dobrze, ale w domu najlepiej': [
    'Urlop był cudowny, ale tęskniłam za swoim łóżkiem i kubkiem. Wszędzie dobrze, ale ___ najlepiej.',
    'w domu | w hotelu | na lotnisku',
  ],
  'jak sobie pościelesz, tak się wyśpisz': [
    'Wzięłaś nocną zmianę z własnej woli, a teraz narzekasz. Jak sobie pościelesz, tak się ___.',
    'wyśpisz | wykąpiesz | najesz',
  ],
  'co kraj, to obyczaj': [
    'Tam przy wejściu zdejmuje się buty, a tu nikt o to nie prosi. Co kraj, to ___.',
    'obyczaj | bagaż | sufit',
  ],
  'pierwsze koty za płoty': [
    'Pierwszy chleb był twardy jak cegła, drugi zniknął w kwadrans. Pierwsze koty za ___.',
    'płoty | mosty | kominy',
  ],
  'do trzech razy sztuka': [
    'Dwa razy nie zastałam pani dyrektor, więc jutro idę znowu. Do ___ razy sztuka.',
    'trzech | pięciu | dziesięciu',
  ],
  'nie ma dymu bez ognia': [
    'Od miesiąca plotkowali, że zamkną naszą stołówkę, i dziś przyszło pismo. Nie ma ___ bez ognia.',
    'dymu | deszczu | lodu',
  ],
  'cicha woda brzegi rwie': [
    'Przez cały rok prawie nic nie mówił, a na koniec wygrał konkurs kabaretowy. ___ woda brzegi rwie.',
    'Cicha | Ciepła | Mineralna',
  ],
  'darowanemu koniowi w zęby się nie zagląda': [
    'Rower po cioci skrzypi, ale był za darmo. Darowanemu koniowi w ___ się nie zagląda.',
    'zęby | uszy | kopyta',
  ],
};

export const signs: Record<string, Sign> = {};
