import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'urząd skarbowy',
    'налоговая инспекция',
    'the tax office',
    'Z *urzędu skarbowego* przyszła koperta. Zanim ją otworzyłem, wyjąłem kalkulator.',
    { also: ['skarbówka'], like: ['urząd', 'podatek'] }
  ),
  verb(
    'pobrać numerek',
    'взять талончик в очередь',
    'to take a queue ticket',
    '*Pobrałam numerek* i od razu mnie wywołali. Nawet nie zdążyłam usiąść.',
    { pair: 'pobierać numerek', also: ['wziąć numerek', 'pobrać bilet'], like: ['numerek'] }
  ),
  other(
    'kto jest ostatni',
    'кто последний в очереди?',
    'who’s last in the queue?',
    'Przepraszam, *kto jest ostatni*? Kolejka zakręca za róg i tam się rozdziela.',
    {
      also: [
        'kto ostatni',
        'kto jest ostatni w kolejce',
        'kto ostatni w kolejce',
        'kto jest na końcu kolejki',
      ],
    }
  ),
  other(
    'do którego okienka mam podejść',
    'к какому окошку мне подойти?',
    'which counter should I go to?',
    '*Do którego okienka mam podejść*? Na ekranie widzę tylko swój numer.',
    {
      also: ['do którego okienka podejść', 'do którego okienka mam iść', 'do którego okienka'],
      like: ['okienko'],
    }
  ),
  verb(
    'wypełnić wniosek',
    'заполнить заявление',
    'to fill in an application form',
    'Usiadłem, żeby *wypełnić wniosek*. Długopis na sznurku nie sięga do krzesła.',
    {
      pair: 'wypełniać wniosek',
      also: ['wypełnić formularz wniosku'],
      like: ['wypełnić', 'wniosek'],
    }
  ),
  noun(
    'rubryka',
    'графа, поле в бланке',
    'a field on a form',
    'W *rubryce* „zawód” syn wpisał „pirat”. W tym roku to już trzeci zawód.',
    { also: ['pole', 'pole formularza'], like: ['pole'] }
  ),
  other(
    'drukowanymi literami',
    'печатными буквами',
    'in block letters',
    'Adres wpisałem *drukowanymi literami*. Tym razem nawet ja mogę go przeczytać.',
    { also: ['literami drukowanymi', 'pismem drukowanym'] }
  ),
  other(
    'gdzie mam się podpisać',
    'где мне расписаться?',
    'where should I sign?',
    'A *gdzie mam się podpisać*? – Tu, gdzie pan położył telefon.',
    {
      also: [
        'gdzie się podpisać',
        'gdzie mam podpisać',
        'gdzie złożyć podpis',
        'gdzie mam złożyć podpis',
      ],
      like: ['podpisać', 'podpis'],
    }
  ),
  noun(
    'oryginał',
    'оригинал, подлинник',
    'an original document',
    'Na kopii mam plamę po kawie. Na *oryginale* też, tylko w kolorze.',
    { also: ['oryginał dokumentu'], like: ['dokument'] }
  ),
  other(
    'czy wystarczy kopia',
    'достаточно ли копии?',
    'will a copy do?',
    'Mam skan i wydruk. *Czy wystarczy kopia*, czy mam wrócić po oryginał?',
    {
      also: [
        'wystarczy kopia',
        'czy kopia wystarczy',
        'czy wystarczy kserokopia',
        'czy wystarczy ksero',
      ],
    }
  ),
  noun(
    'urząd stanu cywilnego',
    'загс',
    'the civil registry office',
    'Przed *urzędem stanu cywilnego* stały trzy panny młode. Fotograf miał pełne ręce roboty.',
    { also: ['USC'], like: ['urząd', 'akt urodzenia'] }
  ),
  noun(
    'odpis',
    'официальная копия документа',
    'an official copy of a document',
    'Babcia zamówiła *odpis* aktu małżeństwa. Dziadek pyta, czy szykuje się powtórka.',
    { also: ['urzędowa kopia'], like: ['kopia', 'akt urodzenia'] }
  ),
  noun(
    'wnioskodawca',
    'заявитель',
    'an applicant',
    'Na końcu formularza jest miejsce na podpis *wnioskodawcy*. Wreszcie wiem, gdzie się podpisać.',
    { also: ['wnioskodawczyni', 'osoba składająca wniosek'], like: ['wniosek'] }
  ),
  noun(
    'pełnomocnik',
    'представитель по доверенности',
    'an authorised representative',
    'Moim *pełnomocnikiem* jest brat. Przed wizytą w urzędzie dzwoni do mnie co pięć minut.',
    {
      also: ['pełnomocniczka', 'upoważniony przedstawiciel'],
      like: ['pełnomocnictwo', 'przedstawiciel'],
    }
  ),
  verb(
    'dołączyć do wniosku',
    'приложить к заявлению',
    'to attach to an application',
    'Zamiast zdjęcia *dołączyłem do wniosku* przepis na sernik. Oba pliki nazywały się „nowy”.',
    { pair: 'dołączać do wniosku', also: ['załączyć do wniosku'], like: ['załącznik', 'dołączyć'] }
  ),
  verb(
    'uzupełnić braki',
    'добавить недостающие данные или документы',
    'to supply missing details',
    'Wróciłam *uzupełnić braki*. Tym razem oprócz zdjęć mam też okulary do czytania.',
    {
      pair: 'uzupełniać braki',
      also: ['uzupełnić brakujące dokumenty', 'uzupełnić brakujące dane'],
    }
  ),
  noun(
    'opłata skarbowa',
    'госпошлина',
    'stamp duty',
    'Mam potwierdzenie przelewu. Gdzie je pokazać? Chodzi o *opłatę skarbową*.',
    { like: ['opłata', 'podatek'] }
  ),
  noun(
    'numer sprawy',
    'номер дела, обращения',
    'a case reference number',
    'Zapisałam *numer sprawy* na paragonie. Teraz szukam paragonu za bułki.',
    { also: ['znak sprawy', 'sygnatura sprawy'], like: ['numer', 'numerek'] }
  ),
  other(
    'czy muszę przyjść osobiście',
    'мне обязательно приходить лично?',
    'do I have to come in person?',
    '*Czy muszę przyjść osobiście*, czy te dokumenty mogę wysłać pocztą?',
    {
      also: [
        'muszę przyjść osobiście',
        'czy trzeba przyjść osobiście',
        'czy muszę stawić się osobiście',
        'czy muszę przyjść sam',
        'czy muszę przyjść sama',
      ],
      like: ['osobiście'],
    }
  ),
  other(
    'kiedy mogę odebrać dokument',
    'когда я могу забрать документ?',
    'when can I collect the document?',
    '*Kiedy mogę odebrać dokument*? – Już teraz. – A ja właśnie kupiłem kawę na godzinę czekania.',
    {
      also: [
        'kiedy można odebrać dokument',
        'kiedy będę mógł odebrać dokument',
        'kiedy będę mogła odebrać dokument',
        'kiedy mogę odebrać dokumenty',
      ],
      like: ['odebrać', 'dokument'],
    }
  ),
];

export const gaps: Record<string, Gap> = {
  'urząd skarbowy': [
    'Kto wysłał mi pismo w sprawie podatku dochodowego? – To ___, tu jest pieczątka.',
    'urząd skarbowy | urząd stanu cywilnego | urząd pocztowy',
  ],
  'pobrać numerek': [
    'Ten automat ustala kolejność obsługi. Żeby stanąć w kolejce, muszę ___.',
    'pobrać numerek | wypłacić gotówkę | kupić kawę',
  ],
  'kto jest ostatni': [
    'Kolejka jest długa i nie widzę, gdzie się kończy. Przepraszam, ___?',
    'kto jest ostatni | kto jest pierwszy | kto jest drugi',
  ],
  'do którego okienka mam podejść': [
    'Widzę pięć okienek. ___? – Do czwartego, obok drzwi.',
    'Do którego okienka mam podejść | O której mam wrócić | Kto jest ostatni',
  ],
  'wypełnić wniosek': [
    'Dostałem pusty formularz i długopis. Muszę jeszcze ___, zanim go złożę.',
    'wypełnić wniosek | wycofać wniosek | odebrać paszport',
  ],
  rubryka: [
    'W formularzu obok pola na imię jest pusta ___ na nazwisko.',
    'rubryka | koperta | pieczątka',
  ],
  'drukowanymi literami': [
    'Nie łącz liter, pisz jak w książce. Nazwisko trzeba tu wpisać ___.',
    'drukowanymi literami | własnymi słowami | pełnymi zdaniami',
  ],
  'gdzie mam się podpisać': [
    'Mam już długopis. ___? – Na dole, w polu „podpis”.',
    'Gdzie mam się podpisać | Gdzie mam czekać | Gdzie mogę usiąść',
  ],
  oryginał: [
    'Zrobiłam dwie kopie. Teraz mam trzy identyczne kartki i nie wiem, która z nich to ___.',
    'oryginał | termin | podpis',
  ],
  'czy wystarczy kopia': [
    'Oryginał został w domu. ___? – Tak, poproszę tylko o ksero.',
    'Czy wystarczy kopia | Czy mam po niego wrócić | Czy muszę pokazać oryginał',
  ],
  'urząd stanu cywilnego': [
    'Z tego budynku wychodzi para młoda. Na tablicy przy wejściu są słowa „Urząd ___ Cywilnego”.',
    'Stanu | Ruchu | Handlu',
  ],
  odpis: [
    'Proszę o urzędową kopię aktu urodzenia. – Woli pani ___ skrócony czy zupełny?',
    'odpis | podpis | adres',
  ],
  wnioskodawca: [
    'To ja składam wniosek we własnej sprawie. W formularzu występuję więc jako ___.',
    'wnioskodawca | tłumacz | świadek',
  ],
  pełnomocnik: [
    'Upoważniłam pana Marka do podpisania umowy w moim imieniu. Podpisze ją jako mój ___.',
    'pełnomocnik | sąsiad | klient',
  ],
  'dołączyć do wniosku': [
    'Klikam „Dodaj załącznik”, żeby ___ skan umowy. Chcę wysłać oba pliki razem.',
    'dołączyć do wniosku | usunąć z telefonu | wysłać osobno',
  ],
  'uzupełnić braki': [
    'W piśmie proszą o brakujące dokumenty. Żeby ___, wystarczy donieść dwa zdjęcia.',
    'uzupełnić braki | wycofać wniosek | zamknąć konto',
  ],
  'opłata skarbowa': [
    'W kasie urzędu pytam, ile wynosi opłata ___ za wydanie zaświadczenia.',
    'skarbowa | parkingowa | lotniskowa',
  ],
  'numer sprawy': [
    'Mam kilka spraw w tym urzędzie. Żeby urzędnik znalazł właściwą, podaję mu ___ z pisma.',
    'numer sprawy | numer sali | numer mieszkania',
  ],
  'czy muszę przyjść osobiście': [
    'Mieszkam daleko. ___? – Nie, może pani wysłać kogoś z pełnomocnictwem.',
    'Czy muszę przyjść osobiście | Czy mogę wysłać pełnomocnika | Czy ktoś może przyjść za mnie',
  ],
  'kiedy mogę odebrać dokument': [
    'Wniosek już złożony. ___? – Dokument będzie gotowy do odbioru w piątek.',
    'Kiedy mogę odebrać dokument | Gdzie mam się podpisać | Ile kosztuje odpis',
  ],
};

export const signs: Record<string, Sign> = {
  rubryka: 'grid',
  oryginał: 'document-lock',
  odpis: 'copy',
  wnioskodawca: 'person-outline',
  pełnomocnik: 'people-circle-outline',
};
