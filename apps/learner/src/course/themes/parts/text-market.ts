import type { Gap, Word } from '../../vocabulary.ts';
import { other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  other(
    'oddam za darmo',
    'отдам бесплатно',
    'I’m giving it away for free',
    'Sąsiedzi, *oddam za darmo* dwa krzesła. Kot zostaje u mnie.',
    {
      also: ['oddam bezpłatnie', 'oddam gratis', 'oddam za free', 'oddam nieodpłatnie'],
      like: ['za darmo', 'oddać', 'chętnie przygarnę'],
    }
  ),
  other(
    'stan bardzo dobry',
    'состояние очень хорошее',
    'in very good condition',
    'Sprzedam kurtkę po córce. *Stan bardzo dobry*, prawie jej nie nosiła.',
    { also: ['bardzo dobry stan', 'w bardzo dobrym stanie', 'stan jest bardzo dobry', 'stan bdb'] }
  ),
  other(
    'jaka cena',
    'какая цена?',
    'how much is it?',
    '– *Jaka cena* za ten fotel z drugiego zdjęcia? – Sto złotych.',
    {
      also: [
        'jaka jest cena',
        'ile kosztuje',
        'ile to kosztuje',
        'ile za to',
        'za ile',
        'w jakiej cenie',
      ],
      like: ['ile za całość', 'cena', 'cena do negocjacji'],
    }
  ),
  other(
    'odbiór osobisty',
    'самовывоз',
    'collection in person',
    'Tylko *odbiór osobisty* w Gdańsku. Nie mam jak zapakować tego lustra.',
    {
      also: ['odbiór we własnym zakresie', 'odbiór własny', 'odbiór na miejscu'],
      like: ['odebrać', 'gdzie można odebrać', 'do odbioru od zaraz'],
    }
  ),
  other(
    'ile za całość',
    'сколько за всё вместе?',
    'how much for the lot?',
    '– *Ile za całość*? Chcę kupić wszystkie tomy. – Za komplet czterdzieści.',
    {
      also: [
        'ile za wszystko',
        'ile za cały zestaw',
        'ile za komplet',
        'jaka cena za całość',
        'ile kosztuje całość',
        'ile za wszystko razem',
      ],
      like: ['jaka cena', 'cena do negocjacji'],
    }
  ),
  other(
    'czy są jakieś wady',
    'есть ли какие-нибудь дефекты?',
    'are there any faults?',
    'Zdjęcia wyglądają świetnie. *Czy są jakieś wady*, których na nich nie widać?',
    {
      also: [
        'są jakieś wady',
        'czy ma jakieś wady',
        'czy to ma jakieś wady',
        'czy są wady',
        'czy są jakieś uszkodzenia',
        'czy ma jakieś uszkodzenia',
      ],
      like: ['wada', 'stan bardzo dobry'],
    }
  ),
  other(
    'cena do negocjacji',
    'торг уместен',
    'price negotiable',
    'Rower miejski, pięćset złotych. *Cena do negocjacji*, bo trzeba wymienić opony.',
    {
      also: [
        'do negocjacji',
        'cena jest do negocjacji',
        'można negocjować cenę',
        'cena do uzgodnienia',
        'można się targować',
      ],
      like: ['targować się', 'jaka cena', 'ile za całość'],
    }
  ),
  other(
    'mogę prosić o wymiary',
    'можно узнать точные размеры вещи?',
    'could I have the measurements?',
    '– *Mogę prosić o wymiary* biurka? – Jasne, zaraz zmierzę blat.',
    {
      also: [
        'czy mogę prosić o wymiary',
        'można prosić o wymiary',
        'czy można prosić o wymiary',
        'poproszę o wymiary',
        'proszę o wymiary',
        'jakie są wymiary',
        'jakie wymiary',
        'mogę prosić o wymiary w centymetrach',
      ],
      like: ['rozmiar', 'można prosić o więcej zdjęć'],
    }
  ),
  other(
    'czy można zarezerwować',
    'можно забронировать?',
    'could you hold it for me?',
    '– *Czy można zarezerwować* tę lampę do jutra? – Tak, odłożę ją dla pani.',
    {
      also: [
        'czy mogę zarezerwować',
        'czy można to zarezerwować',
        'czy mogę to zarezerwować',
        'można zarezerwować',
        'mogę zarezerwować',
        'da się zarezerwować',
        'czy da się zarezerwować',
        'czy można prosić o rezerwację',
      ],
      like: ['zarezerwować', 'ustawiam się w kolejce'],
    }
  ),
  other(
    'to ja biorę',
    'тогда я беру!',
    'I’ll take it then!',
    '– Do roweru dorzucę jeszcze koszyk. – *To ja biorę*!',
    {
      also: [
        'biorę',
        'to biorę',
        'ja biorę',
        'ja wezmę',
        'biorę to',
        'to ja wezmę',
        'w takim razie biorę',
        'w takim razie wezmę',
        'to wezmę',
      ],
      like: ['chętnie przygarnę', 'kupić'],
    }
  ),
  other(
    'kto pierwszy, ten lepszy',
    'кто первый, того и тапки',
    'first come, first served',
    'Mam dwa wolne bilety. Nie robię rezerwacji, *kto pierwszy, ten lepszy*!',
    {
      also: ['decyduje kolejność zgłoszeń'],
      like: ['pierwszy', 'ustawiam się w kolejce'],
    }
  ),
  other(
    'można prosić o więcej zdjęć',
    'можно ещё несколько фотографий?',
    'could I see some more photos?',
    '– *Można prosić o więcej zdjęć*? – Tak, zrobię kilka przy dziennym świetle.',
    {
      also: [
        'czy można prosić o więcej zdjęć',
        'mogę prosić o więcej zdjęć',
        'czy mogę prosić o więcej zdjęć',
        'poproszę o więcej zdjęć',
        'można więcej zdjęć',
        'czy można dostać więcej zdjęć',
        'można prosić o dodatkowe zdjęcia',
      ],
      like: ['zdjęcie', 'mogę prosić o wymiary'],
    }
  ),
  other(
    'czy jest możliwość wysyłki',
    'возможна ли отправка?',
    'can you post it?',
    '– Mieszkam w Łodzi. *Czy jest możliwość wysyłki*? – Tak, do paczkomatu.',
    {
      also: [
        'jest możliwość wysyłki',
        'czy możliwa jest wysyłka',
        'czy wysyłka jest możliwa',
        'czy można wysłać',
        'czy może pan wysłać',
        'czy może pani wysłać',
        'czy jest opcja wysyłki',
        'wysyła pan',
        'wysyła pani',
        'czy pan wysyła',
        'czy pani wysyła',
        'możliwa wysyłka',
      ],
      like: ['wysyłka w cenie', 'nadać paczkę'],
    }
  ),
  other(
    'chętnie przygarnę',
    'с удовольствием заберу себе',
    'I’d love to give it a home',
    'Jeśli ktoś ma za dużo sadzonek pomidorów, *chętnie przygarnę* kilka na balkon.',
    {
      also: [
        'przygarnę',
        'z chęcią przygarnę',
        'chętnie wezmę',
        'chętnie przyjmę',
        'z chęcią wezmę',
        'chętnie zabiorę',
      ],
      like: ['to ja biorę', 'oddam za darmo'],
    }
  ),
  other(
    'do odbioru od zaraz',
    'можно забрать прямо сейчас',
    'ready to collect straight away',
    'Karton po przeprowadzce, *do odbioru od zaraz*. W środku jest jeszcze folia bąbelkowa.',
    {
      also: [
        'do odbioru od ręki',
        'do odbioru od razu',
        'można odebrać od razu',
        'można odebrać od zaraz',
        'można odebrać już teraz',
        'można odebrać teraz',
        'można odebrać od ręki',
      ],
      like: ['wolne od zaraz', 'odbiór osobisty', 'od ręki'],
    }
  ),
  other(
    'wysyłka w cenie',
    'пересылка включена в цену',
    'postage included',
    'Za obie gry sześćdziesiąt złotych, *wysyłka w cenie*.',
    {
      also: [
        'wysyłka jest w cenie',
        'przesyłka w cenie',
        'wysyłka wliczona w cenę',
        'koszt wysyłki w cenie',
        'wysyłka wliczona',
        'dostawa w cenie',
        'z wysyłką w cenie',
      ],
      like: ['czy jest możliwość wysyłki', 'co jest wliczone w cenę'],
    }
  ),
  other(
    'ustawiam się w kolejce',
    'я в очередь, если не заберут',
    'I’ll join the queue in case they back out',
    'Widzę, że ktoś już pytał o fotelik. *Ustawiam się w kolejce*.',
    {
      also: [
        'staję w kolejce',
        'ustawiam się w kolejkę',
        'ustawię się w kolejce',
        'też się ustawiam w kolejce',
        'jestem następna w kolejce',
        'jestem następny w kolejce',
      ],
      like: ['kolejka', 'czy można zarezerwować'],
    }
  ),
  other(
    'gdzie można odebrać',
    'где можно забрать?',
    'where can I collect it?',
    '– *Gdzie można odebrać* książki? – Przy metrze na Bielanach.',
    {
      also: [
        'gdzie mogę odebrać',
        'gdzie można to odebrać',
        'gdzie mogę to odebrać',
        'gdzie jest odbiór',
        'gdzie do odbioru',
        'w jakim miejscu można odebrać',
        'gdzie odbiór',
      ],
      like: ['odbiór osobisty', 'proszę o adres'],
    }
  ),
  other(
    'proszę o adres',
    'пришлите адрес, пожалуйста',
    'please send me the address',
    'Będę po pracy. *Proszę o adres* i numer mieszkania.',
    {
      also: [
        'poproszę o adres',
        'prosimy o adres',
        'poprosimy o adres',
        'czy mogę prosić o adres',
        'proszę o podanie adresu',
        'proszę podać adres',
        'poproszę adres',
        'proszę wysłać mi adres',
        'proszę o przesłanie adresu',
        'proszę przesłać adres',
        'podeślij adres, proszę',
      ],
      like: ['gdzie można odebrać', 'adres'],
    }
  ),
  other(
    'już nieaktualne',
    'уже неактуально',
    'no longer relevant or available',
    '– Czy półka jest jeszcze do wzięcia? – Niestety, *już nieaktualne*. Sąsiad ją zabrał.',
    {
      also: [
        'nieaktualne',
        'już nieaktualna',
        'już nieaktualny',
        'ogłoszenie nieaktualne',
        'już nie ma',
        'już poszło',
        'już odebrane',
        'ogłoszenie już nieaktualne',
        'już niedostępne',
        'oferta już nieaktualna',
      ],
      like: ['nieaktualny', 'czy ogłoszenie jest aktualne'],
    }
  ),
];

export const gaps: Record<string, Gap> = {
  'oddam za darmo': [
    '– Ile chcesz za te doniczki? – Nic. ___, tylko trzeba po nie przyjechać.',
    'Oddam za darmo | Sprzedam za pół ceny | Zamienię na kawę',
  ],
  'stan bardzo dobry': [
    '– Jak wygląda kurtka? – ___. Miałam ją na sobie dwa razy. Nie ma plam ani dziur.',
    'Stan bardzo dobry | Stan średni | Stan kiepski',
  ],
  'jaka cena': [
    '– Dzień dobry, interesuje mnie ten wózek. ___? – Trzysta złotych.',
    'Jaka cena | Jaki stan | Jaki kolor',
  ],
  'odbiór osobisty': [
    '– Mogę zamówić kuriera? – Nie, tylko ___. Trzeba przyjść po rower samemu.',
    'odbiór osobisty | dostawa pod drzwi | wysyłka pocztą',
  ],
  'ile za całość': [
    '– Po pięć złotych za talerz. – A ___? – Za wszystkie dwanaście razem pięćdziesiąt.',
    'ile za całość | ile za jeden | ile za wysyłkę',
  ],
  'czy są jakieś wady': [
    '– ___? – Tak, zamek w kieszeni się zacina, a na plecach jest mała plama.',
    'Czy są jakieś wady | Czy są inne rozmiary | Czy są jeszcze zdjęcia',
  ],
  'cena do negocjacji': [
    '– Czy sto złotych to ostateczna kwota? – Nie, ___. Ile pani proponuje?',
    'cena do negocjacji | cena jest stała | bez targowania',
  ],
  'mogę prosić o wymiary': [
    '– Nie wiem, czy regał się zmieści. ___? – Ma metr szerokości i dwa metry wysokości.',
    'Mogę prosić o wymiary | Mogę prosić o adres | Mogę prosić o numer telefonu',
  ],
  'czy można zarezerwować': [
    '– ___ do piątku? – Tak, odłożę dla pana i do tego czasu nikomu nie sprzedam.',
    'Czy można zarezerwować | Czy można zwrócić | Czy można wysłać',
  ],
  'to ja biorę': [
    '– Ostatni egzemplarz, chce go pani? – Tak, ___! Kiedy mam zapłacić?',
    'to ja biorę | jednak rezygnuję | jeszcze się waham',
  ],
  'kto pierwszy, ten lepszy': [
    '– Komu oddasz bilety? – Liczy się kolejność zgłoszeń. ___!',
    'Kto pierwszy, ten lepszy | Co kraj, to obyczaj | Co nagle, to po diable',
  ],
  'można prosić o więcej zdjęć': [
    '– Tu widać tylko przód. ___? – Jasne, sfotografuję też tył i oba boki.',
    'Można prosić o więcej zdjęć | Można prosić o paragon | Można prosić o wymiary',
  ],
  'czy jest możliwość wysyłki': [
    '– Mieszkam daleko. ___? – Tak, paczka dojdzie za dwa dni.',
    'Czy jest możliwość wysyłki | Czy jest możliwość zwrotu | Czy jest możliwość wymiany',
  ],
  'chętnie przygarnę': [
    '– Zostały mi cztery doniczki. Ktoś chce? – ___ dwie na balkon, jeśli jeszcze są!',
    'Chętnie przygarnę | Chętnie oddam | Chętnie sprzedam',
  ],
  'do odbioru od zaraz': [
    '– Muszę czekać do jutra? – Nie, biurko jest ___. Można przyjechać choćby teraz.',
    'do odbioru od zaraz | do odbioru za tydzień | do odbioru w przyszłym miesiącu',
  ],
  'wysyłka w cenie': [
    '– Ile mam doliczyć za przesyłkę? – Nic, ___. Jutro wyślę książki.',
    'wysyłka w cenie | wysyłka za dopłatą | tylko odbiór osobisty',
  ],
  'ustawiam się w kolejce': [
    '– Ktoś już ma przyjechać po szafkę. – To ___. Proszę dać znać, jeśli ta osoba zrezygnuje.',
    'ustawiam się w kolejce | właśnie ją odbieram | już ją mam',
  ],
  'gdzie można odebrać': [
    '– ___ ten stolik? – Na Pradze, obok parku. Podam później dokładny adres.',
    'Gdzie można odebrać | Kiedy można odebrać | Za ile można kupić',
  ],
  'proszę o adres': [
    '– Już do państwa jadę. ___ z numerem domu, wpiszę go w nawigację. – Lipowa 5, obok szkoły.',
    'Proszę o adres | Proszę o cenę | Proszę o zdjęcie',
  ],
  'już nieaktualne': [
    '– Nadal ma pani te sanki? – Nie, ___, godzinę temu ktoś je odebrał.',
    'już nieaktualne | wciąż dostępne | nadal czekają',
  ],
};

export const signs: Record<string, Sign> = {};
