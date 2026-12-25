import type { Glyph } from '../../../ui/Key';
import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb } from './make.ts';

export const vocabulary: Word[] = [
  noun(
    'egzamin',
    'экзамен',
    'an exam',
    'Do *egzaminu* zostały dwa dni, więc Karolina umyła wszystkie okna.'
  ),
  verb(
    'zdać',
    'сдать экзамен',
    'to pass an exam',
    'Dzejson *zdał* egzamin i z radości podniósł całą komisję.',
    { pair: 'zdawać' }
  ),
  verb(
    'oblać',
    'провалить экзамен',
    'to fail an exam',
    'Profesor *oblał* własny egzamin. Zadania były naprawdę trudne.',
    { pair: 'oblewać' }
  ),
  noun(
    'ocena',
    'оценка',
    'a mark, a grade',
    'Najlepszą *ocenę* dostał student, który zapytał profesora o kota.'
  ),
  noun(
    'notatka',
    'заметка, запись',
    'a note',
    'Mam *notatki* z całego roku, ale nikt nie umie ich przeczytać, nawet ja.'
  ),
  noun(
    'wymowa',
    'произношение',
    'pronunciation',
    'Uczę się *wymowy* słowa „szczęście”, a sąsiedzi myślą, że zamiatam.'
  ),
  noun(
    'słownik',
    'словарь',
    'a dictionary',
    'Ten *słownik* waży trzy kilo, więc Dzejson podnosi go raz prawą, raz lewą ręką.'
  ),
  verb(
    'przetłumaczyć',
    'перевести на другой язык',
    'to translate',
    'Karolina *przetłumaczyła* mi długi list z urzędu jednym słowem: „nie”.',
    { pair: 'tłumaczyć' }
  ),
  verb(
    'zapamiętać',
    'запомнить',
    'to memorise',
    'Żeby *zapamiętać* nowe słowo, profesor pisze je na ręce. Dziś ma tam już całe zdanie.',
    { pair: 'zapamiętywać' }
  ),
  verb(
    'zapomnieć',
    'забыть',
    'to forget',
    'Profesor *zapomniał* parasola, więc wrócił po niego i zostawił kapelusz.',
    { pair: 'zapominać' }
  ),
  verb(
    'poprawić',
    'исправить',
    'to correct',
    'Nauczycielka *poprawiła* mi osiem błędów w słowie „cześć”.',
    { pair: 'poprawiać', like: ['naprawić'] }
  ),
  noun(
    'pomyłka',
    'ошибка по невнимательности',
    'a mistake, a mix-up',
    'Ktoś zadzwonił do mnie przez *pomyłkę* i rozmawialiśmy dwie godziny.',
    { also: ['błąd'], like: ['nieporozumienie'] }
  ),
  noun(
    'przykład',
    'пример',
    'an example',
    'Daję dzieciom dobry *przykład*: jem zupę, kiedy patrzą.'
  ),
  noun(
    'zajęcia',
    'занятия',
    'classes',
    '*Zajęcia* z jogi zaczynają się o szóstej rano. Nikt jeszcze nie sprawdził, czy to prawda.',
    { also: ['lekcje'], like: ['szkolenie', 'wykład'] }
  ),
  verb(
    'skupić się',
    'сосредоточиться',
    'to concentrate',
    'Trudno *skupić się* na pracy, kiedy u sąsiadów jest tak podejrzanie cicho.',
    { pair: 'skupiać się' }
  ),
  verb(
    'ćwiczyć',
    'упражняться, тренироваться',
    'to practise, to exercise',
    'Bociana *ćwiczy* gamy o siódmej rano, a pan Rudek ćwiczy cierpliwość.',
    { pair: 'poćwiczyć' }
  ),
];

export const gaps: Record<string, Gap> = {
  egzamin: [
    'Na ___ z polskiego miałam opowiedzieć o pogodzie. Po kwadransie poprosili, żebym przestała.',
    'egzaminie | peronie | paragonie',
  ],
  zdać: [
    'Bociana ___ egzamin ustny, chociaż wszystkie odpowiedzi zaśpiewała.',
    'zdała | zatrudniła | przymierzyła',
  ],
  oblać: [
    'Kto nie odpowie na żadne pytanie, ten ___ egzamin, nawet jeśli ma ładny krawat.',
    'obleje | podleje | zakręci',
  ],
  ocena: [
    'W polskiej szkole najlepsza ___ to szóstka. Mój brat do dziś mówi mamie, że jedynka.',
    'ocena | recepta | kołysanka',
  ],
  notatka: ['Z całego wykładu mam jedną ___: „Kupić mleko”.', 'notatkę | przesiadkę | podwyżkę'],
  wymowa: ['Muszę poprawić ___: poprosiłam o bułkę, a dostałam półkę.', 'wymowę | kaucję | powódź'],
  słownik: [
    'Nie zgaduj, sprawdź to słowo w ___, zanim wyślesz życzenia szefowej.',
    'słowniku | bagażu | odkurzaczu',
  ],
  przetłumaczyć: [
    'Ktoś ___ to menu na polski za pomocą telefonu i teraz mogę zamówić „smażony dywan”.',
    'przetłumaczył | zatrudnił | podlał',
  ],
  zapamiętać: [
    'Nie zapisuj kodu na kartce, tylko go ___. To przecież cztery zera.',
    'zapamiętaj | podlej | ostrzyż',
  ],
  zapomnieć: [
    'Weszłam do kuchni i ___, po co. Na wszelki wypadek zjadłam ciastko.',
    'zapomniałam | zażartowałam | odpoczęłam',
  ],
  poprawić: [
    'Profesor ___ wszystkie błędy czerwonym długopisem, a potem kupił nowy długopis.',
    'poprawił | wypożyczył | ostrzygł',
  ],
  pomyłka: [
    'Przepraszam, to chyba ___. Zamawiałam jedną pizzę, nie jedenaście.',
    'pomyłka | przesiadka | kołysanka',
  ],
  przykład: [
    'Nie rozumiem tej zasady. Może pani podać jakiś ___, najlepiej z kotem?',
    'przykład | sufit | katar',
  ],
  zajęcia: [
    'Zapisałam się na ___ z rysunku. Po miesiącu moje koło jest już prawie okrągłe.',
    'zajęcia | lotniska | zaświadczenia',
  ],
  'skupić się': [
    'Nie mogę się ___ na nauce, bo z kuchni pachnie sernikiem.',
    'skupić | przeziębić | wprowadzić',
  ],
  ćwiczyć: [
    'Cały tydzień ___ jedno zdanie, a pani w urzędzie odpowiedziała mi po angielsku.',
    'ćwiczyłam | strzygłam | podlewałam',
  ],
};

export const signs: Record<string, Glyph> = {
  egzamin: 'stopwatch',
  zdać: 'trophy',
  oblać: 'thumbs-down',
  ocena: 'star',
  notatka: 'journal',
  wymowa: 'ear',
  słownik: 'book',
  przetłumaczyć: 'language',
  zapamiętać: 'bookmark',
  zapomnieć: 'help-circle',
  poprawić: 'color-wand',
  pomyłka: 'close-circle',
  przykład: 'bulb',
  zajęcia: 'easel',
  'skupić się': 'locate',
  ćwiczyć: 'barbell',
};
