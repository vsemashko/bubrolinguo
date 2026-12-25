import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'środowisko',
    'окружающая среда; круг людей',
    'an environment',
    'Teodor tak dba o *środowisko*, że każdą kartkę zapisuje z obu stron i jeszcze na marginesach.'
  ),
  noun(
    'śmieci',
    'мусор',
    'rubbish',
    'Dzejson wynosi *śmieci* po dwa worki w każdej ręce i nazywa to treningiem.'
  ),
  noun(
    'śmietnik',
    'мусорные баки во дворе, помойка',
    'a bin area',
    'Przy *śmietniku* sąsiadki wymieniają wiadomości szybciej niż w internecie.'
  ),
  verb(
    'segregować',
    'сортировать (мусор)',
    'to sort waste',
    'Karolina tak starannie *segreguje* śmieci, że torebkę po herbacie rozbiera na części.',
    { also: ['sortować'], pair: 'posegregować' }
  ),
  noun(
    'odpady',
    'отходы',
    'waste',
    'Kuchenne *odpady* z cukierni to głównie skorupki, bo reszta nigdy nie zostaje.'
  ),
  noun(
    'makulatura',
    'макулатура',
    'waste paper',
    'Ulotki spod drzwi idą prosto na *makulaturę*, zanim zdążą coś zaproponować.'
  ),
  noun(
    'butelka',
    'бутылка',
    'a bottle',
    'Bociana nosi ze sobą *butelkę* letniej wody i traktuje ją jak członka zespołu.'
  ),
  noun(
    'puszka',
    'жестяная банка',
    'a tin, a can',
    'Ostatnia *puszka* brzoskwiń stoi w szafce na czarną godzinę, czyli do wtorku.'
  ),
  noun(
    'zanieczyszczenie',
    'загрязнение',
    'pollution',
    'Aplikacja pokazuje dziś takie *zanieczyszczenie*, że wietrzę mieszkanie tylko w myślach.'
  ),
  noun(
    'spaliny',
    'выхлопные газы',
    'exhaust fumes',
    'Autobus odjechał i zostawił mi na pocieszenie swoje *spaliny*.'
  ),
  noun(
    'komin',
    'дымовая труба',
    'a chimney',
    'Z *komina* cukierni od rana pachnie cynamonem, a kolejka idzie za nosem.'
  ),
  verb(
    'zużyć',
    'израсходовать; расходовать',
    'to use up',
    'Na jeden tort *zużyłam* dziesięć jajek i całą cierpliwość.',
    { also: ['wykorzystać'], pair: 'zużywać' }
  ),
  verb(
    'marnować',
    'тратить впустую',
    'to waste',
    'Nie będę *marnować* wieczoru na instrukcję, skoro szafa już prawie stoi.',
    { pair: 'zmarnować' }
  ),
  verb(
    'chronić',
    'защищать, беречь',
    'to protect',
    'Czapka *chroni* uszy przed mrozem, a przed fryzjerem chroni tylko wymówka.',
    { pair: 'ochronić' }
  ),
  noun(
    'ocieplenie',
    'потепление; утепление',
    'warming; insulation',
    'Po *ociepleniu* bloku pan Rudek zdjął jeden sweter z trzech.'
  ),
  other(
    'odnawialny',
    'возобновляемый',
    'renewable',
    'Moja cierpliwość nie jest *odnawialna*, a w kolejce przede mną stoi jeszcze osiem osób.'
  ),
  noun(
    'węgiel',
    'уголь',
    'coal',
    'W piwnicy u dziadka *węgiel* leży równiej niż książki na moich półkach.'
  ),
  noun(
    'gatunek',
    'вид (животных); сорт',
    'a species; a kind',
    'Są dwa *gatunki* gości: ci, którzy zdejmują buty, i ci, którzy pytają, czy muszą.'
  ),
  verb(
    'wyginąć',
    'вымереть (о виде)',
    'to die out',
    'Budki telefoniczne *wyginęły*, a kolejki do okienka trzymają się świetnie.',
    { also: ['wymrzeć'] }
  ),
  other(
    'jednorazowy',
    'одноразовый',
    'disposable',
    'Mój zapał do porządków okazał się *jednorazowy*.'
  ),
  other(
    'szkodliwy',
    'вредный',
    'harmful',
    'Czytanie przepisu na pączki przed snem jest *szkodliwe* dla postanowień.'
  ),
  verb(
    'szkodzić',
    'вредить',
    'to harm',
    '„Jeden spacer jeszcze nikomu nie *zaszkodził*” – stwierdził pies i przyniósł smycz.',
    { pair: 'zaszkodzić' }
  ),
];

export const gaps: Record<string, Gap> = {
  środowisko: [
    'Dzikie wysypiska i dym z byle jakich pieców niszczą nasze naturalne ___.',
    'środowisko | lotnisko | ognisko',
  ],
  śmieci: [
    'Wychodzisz? To wynieś po drodze ___, bo z kosza pod zlewem już się wysypują.',
    'śmieci | zakupy | meble',
  ],
  śmietnik: [
    'Śmieciarka przyjeżdża w środy i opróżnia ___ za naszym blokiem.',
    'śmietnik | garaż | balkon',
  ],
  segregować: [
    'U nas trzeba ___ odpady: papier do niebieskiego pojemnika, a szkło do zielonego.',
    'segregować | mieszać | gotować',
  ],
  odpady: [
    'Obierki i resztki warzyw to ___ bio, więc wrzucamy je do brązowego pojemnika.',
    'odpady | przepisy | zakupy',
  ],
  makulatura: [
    'Stare gazety, ulotki i zapisane zeszyty to ___. Ich miejsce jest w niebieskim pojemniku.',
    'makulatura | porcelana | elektronika',
  ],
  butelka: [
    'Nie zgniataj plastikowej ___ po wodzie, bo automat w sklepie jej nie przyjmie i kaucja przepadnie.',
    'butelki | torebki | łyżki',
  ],
  puszka: [
    'Ta fasola jest w metalowej ___, więc potrzebny będzie otwieracz.',
    'puszce | torebce | doniczce',
  ],
  zanieczyszczenie: [
    'Tu prawie wszyscy ogrzewają domy węglem, dlatego zimą rośnie ___ powietrza.',
    'zanieczyszczenie | ciśnienie | opóźnienie',
  ],
  spaliny: [
    'Nie trzymaj włączonego silnika pod blokiem, bo ___ wpadają ludziom przez okna do mieszkań.',
    'spaliny | liście | ulotki',
  ],
  komin: [
    'Z ___ nad dachem unosi się siwy dym, więc ktoś już napalił w piecu.',
    'komina | garażu | przystanku',
  ],
  zużyć: [
    'Jeśli bierzesz krótki prysznic, możesz ___ o wiele mniej wody niż przy kąpieli w wannie.',
    'zużyć | wypić | zamrozić',
  ],
  marnować: [
    'Nie ___ jedzenia: z wczorajszych ziemniaków i jednego jajka wyjdą świetne placki.',
    'marnuj | przypalaj | próbuj',
  ],
  chronić: ['Na plaży kapelusz i krem mają ___ skórę przed słońcem.', 'chronić | grzać | prasować'],
  ocieplenie: [
    'Z powodu ___ klimatu lodowce w górach są z roku na rok mniejsze.',
    'ocieplenia | ochłodzenia | ogłoszenia',
  ],
  odnawialny: [
    'Wiatr i słońce to ___ źródła energii: w przeciwieństwie do węgla nigdy się nie skończą.',
    'odnawialne | jednorazowe | podziemne',
  ],
  węgiel: [
    'Dziadek pali w piecu ___, dlatego w piwnicy wszędzie jest czarny pył.',
    'węglem | gazem | drewnem',
  ],
  gatunek: ['Ryś jest w Polsce pod ochroną, bo to rzadki ___.', 'gatunek | kwiat | grzyb'],
  wyginąć: [
    'Żubry o mało nie ___, ale ludzie w porę zaczęli je chronić i dziś znów chodzą po puszczy.',
    'wyginęły | wyrosły | wyzdrowiały',
  ],
  jednorazowy: [
    'Na piknik weźmy zwykłe talerze zamiast ___, będzie o wiele mniej śmieci.',
    'jednorazowych | porcelanowych | czystych',
  ],
  szkodliwy: [
    'Dym z palonego plastiku jest bardzo ___ dla zdrowia, więc plastiku nie wrzuca się do pieca.',
    'szkodliwy | przydatny | obojętny',
  ],
  szkodzić: [
    'Za dużo soli ___ zdrowiu, więc lekarka kazała mi odstawić solone paluszki.',
    'szkodzi | pomaga | służy',
  ],
};

export const signs: Record<string, Sign> = {
  środowisko: 'mdi:leaf-circle',
  śmieci: 'mdi:delete',
  śmietnik: 'mdi:trash-can',
  segregować: 'mdi:sort',
  odpady: 'mdi:delete-circle',
  makulatura: 'mdi:newspaper',
  butelka: 'mdi:bottle-wine',
  puszka: 'mdi:pail',
  zanieczyszczenie: 'mdi:smog',
  spaliny: 'mdi:smoke',
  komin: 'mdi:fireplace',
  zużyć: 'mdi:battery',
  marnować: 'mdi:currency-eur',
  chronić: 'mdi:shield-home',
  ocieplenie: 'mdi:earth-arrow-up',
  odnawialny: 'mdi:solar-panel',
  węgiel: 'mdi:gas-burner',
  gatunek: 'mdi:dna',
  wyginąć: 'mdi:skull',
  jednorazowy: 'mdi:delete-empty',
  szkodliwy: 'mdi:biohazard',
  szkodzić: 'mdi:smoking',
};
