import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'sztuka',
    'искусство; штука',
    'art; a piece',
    'Szarlotka uważa, że *sztuka* to przede wszystkim równo posmarowany tort.'
  ),
  noun(
    'widz',
    'зритель',
    'a viewer, a spectator',
    'Jeden *widz* śmiał się tak zaraźliwie, że aktorzy zapomnieli tekstu.'
  ),
  noun(
    'przedstawienie',
    'спектакль, представление',
    'a show, a performance',
    'W szkolnym *przedstawieniu* grałam drzewo i nikt nie miał do mnie uwag.'
  ),
  verb(
    'wystąpić',
    'выступить',
    'to perform, to appear',
    '*Wystąpiłem* w telewizji na dwie sekundy, jako plecy w kolejce.',
    { pair: 'występować' }
  ),
  noun(
    'oklaski',
    'аплодисменты',
    'applause',
    '*Oklaski* były tak głośne, że pan Rudek w trzecim rzędzie się obudził.'
  ),
  noun(
    'reżyser',
    'режиссёр',
    'a director (film, theatre)',
    '*Reżyser* mówi „ostatni raz” i wszyscy wiedzą, że to dopiero połowa.'
  ),
  noun(
    'powieść',
    'роман (книга)',
    'a novel',
    'Zaczęłam grubą *powieść* na plaży i skończyłam ją przy choince.'
  ),
  noun(
    'opowiadanie',
    'рассказ',
    'a short story',
    'Napisałem *opowiadanie* o kaloryferze i wszyscy pytają, czy to prawdziwa historia.'
  ),
  noun(
    'wiersz',
    'стихотворение',
    'a poem',
    'Napisałam *wiersz* o wiośnie i utknęłam na rymie do słowa „parapet”.'
  ),
  noun(
    'pisarz',
    'писатель',
    'a writer',
    '*Pisarz* twierdzi, że ciężko pracuje, kiedy patrzy przez okno.'
  ),
  noun(
    'bohater',
    'герой',
    'a hero, a main character',
    '*Bohater* filmu przez dwie godziny szuka kluczy, które ma w kieszeni.'
  ),
  noun(
    'tytuł',
    'название (книги, фильма); титул',
    'a title',
    'Film ma tak długi *tytuł*, że nie zmieścił się na bilecie.'
  ),
  noun(
    'okładka',
    'обложка',
    'a book cover',
    'Kupiłam książkę dla *okładki* i okazało się, że środek też jest niezły.'
  ),
  noun(
    'tłumacz',
    'переводчик',
    'a translator, an interpreter',
    '*Tłumacz* przez minutę szukał polskiego słowa i w końcu pokazał rękami.'
  ),
  noun(
    'malarz',
    'художник-живописец; маляр',
    'a painter',
    'Umówiliśmy się z *malarzem* na poniedziałek, tylko nie ustaliliśmy, na który.'
  ),
  noun(
    'obraz',
    'картина',
    'a painting, a picture',
    'Nasz *obraz* wisiał do góry nogami przez miesiąc i goście go chwalili.'
  ),
  noun(
    'rzeźba',
    'скульптура',
    'a sculpture',
    'Dzejson długo oglądał *rzeźbę* atlety i zapytał, ile razy w tygodniu ćwiczył.'
  ),
  noun(
    'wystawa',
    'выставка; витрина',
    'an exhibition',
    'Na *wystawie* psów mój jamnik wygrał w kategorii „upór”, której nie było.'
  ),
  verb(
    'stworzyć',
    'создать, сотворить',
    'to create',
    '*Stworzyłam* nową sałatkę z tego, co zostało, i nikt nie pyta o przepis.',
    { pair: 'tworzyć' }
  ),
  noun(
    'dzieło',
    'произведение, творение',
    'a work (of art)',
    'Mój pierwszy sweter to *dzieło* z jednym rękawem dłuższym od drugiego.'
  ),
  noun(
    'chór',
    'хор',
    'a choir',
    'W naszym *chórze* jest dwadzieścia sopranów i jeden bas, bardzo dzielny.'
  ),
  noun(
    'skrzypce',
    'скрипка',
    'a violin',
    'Wyjęłam *skrzypce* po dziesięciu latach i pies natychmiast poprosił o spacer.'
  ),
  noun(
    'recenzja',
    'рецензия, отзыв',
    'a review',
    'Ciasto dostało w domu jedną *recenzję*: pustą blachę.'
  ),
  noun(
    'kurtyna',
    'театральный занавес',
    'a stage curtain',
    '*Kurtyna* poszła w górę, a na scenie stał elektryk z drabiną. Dostał duże brawa.',
    { like: ['zasłona', 'firanka'] }
  ),
];

export const gaps: Record<string, Gap> = {
  sztuka: [
    'Te jajka kosztują złotówkę za ___, więc biorę dziesięć i piekę biszkopt.',
    'sztukę | godzinę | minutę',
  ],
  widz: [
    'Bilet kupił prawie każdy ___ na sali: tylko jedna pani weszła za darmo, bo jest mamą aktora.',
    'widz | aktor | muzyk',
  ],
  przedstawienie: [
    'Publiczność tak klaskała, że po ___ aktorzy trzy razy wychodzili się ukłonić.',
    'przedstawieniu | śniadaniu | zebraniu',
  ],
  wystąpić: [
    'Bociana ___ w sobotę na rynku, więc od środy nie je lodów i mówi tylko szeptem.',
    'wystąpi | zaparkuje | posprząta',
  ],
  oklaski: [
    'Po ostatniej piosence ___ trwały tak długo, że Bociana zaśpiewała ją jeszcze raz.',
    'oklaski | zajęcia | wakacje',
  ],
  reżyser: [
    '___ kazał aktorom zagrać tę scenę dwanaście razy, a potem wybrał pierwszą wersję.',
    'Reżyser | Widz | Tłumacz',
  ],
  powieść: [
    'Ta ___ ma osiemset stron, więc w pociągu przeczytam najwyżej jeden rozdział.',
    'powieść | gazeta | wystawa',
  ],
  opowiadanie: [
    'To nie powieść, tylko krótkie ___: przeczytasz je, zanim zagotuje się woda na herbatę.',
    'opowiadanie | przedstawienie | śniadanie',
  ],
  wiersz: [
    'Uczeń stanął przed klasą i wyrecytował ___, niestety nie ten, który był zadany.',
    'wiersz | obraz | plakat',
  ],
  pisarz: [
    'Nie maluje i nie śpiewa, tylko pisze książki i z tego żyje: to ___.',
    'pisarz | malarz | reżyser',
  ],
  bohater: [
    'Główny ___ tej książki ma dwanaście lat i szuka w piwnicy skarbu dziadka.',
    'bohater | tłumacz | reżyser',
  ],
  tytuł: [
    'Na okładce dużymi literami widnieje ___ książki, a pod nim nazwisko autorki.',
    'tytuł | koniec | rozdział',
  ],
  okładka: [
    'Nie znam tej książki, ale czerwona ___ ze złotym smokiem bardzo mi się podoba.',
    'okładka | fabuła | recenzja',
  ],
  tłumacz: [
    'Bez ___ nie zrozumielibyśmy ani słowa z tego, co opowiadał japoński kucharz.',
    'tłumacza | malarza | kierowcy',
  ],
  malarz: [
    'Całe dnie stoi przy sztalugach i ma farbę nawet na nosie: to prawdziwy ___.',
    'malarz | pisarz | muzyk',
  ],
  obraz: [
    'Nad kanapą wisi ___ w złotej ramie, a w domu nikt nie wie, czy to las, czy zupa.',
    'obraz | żyrandol | zegar',
  ],
  rzeźba: [
    'Ta ___ z marmuru waży pół tony, więc nikt jej nie będzie przestawiał.',
    'rzeźba | recenzja | piosenka',
  ],
  wystawa: [
    'W muzeum otworzyli ___ starych rowerów i w sobotę można ją oglądać za darmo.',
    'wystawę | wycieczkę | przerwę',
  ],
  stworzyć: [
    'Nie było takiego programu, więc Teodor go ___ i teraz telefon sam przypomina, kto pierze koszulki.',
    'stworzył | usunął | zgubił',
  ],
  dzieło: [
    'Ten tort to prawdziwe ___ sztuki: aż szkoda go kroić, ale damy radę.',
    'dzieło | opowiadanie | zdjęcie',
  ],
  chór: [
    'W tym ___ śpiewa czterdzieści osób, więc jedna fałszywa nuta ginie w tłumie.',
    'chórze | duecie | tytule',
  ],
  skrzypce: [
    'Za ścianą ktoś uczy się grać na ___, bo słychać, jak smyczek piszczy na strunach.',
    'skrzypcach | organach | cymbałkach',
  ],
  recenzja: [
    'Krytyk napisał tak złą ___, że pół miasta z ciekawości poszło do teatru.',
    'recenzję | okładkę | wystawę',
  ],
  kurtyna: [
    'Aktorzy ukłonili się ostatni raz, ___ opadła i widzowie ruszyli do szatni.',
    'kurtyna | orkiestra | publiczność',
  ],
};

export const signs: Record<string, Sign> = {
  sztuka: 'mdi:palette-advanced',
  widz: 'mdi:theater',
  przedstawienie: 'mdi:curtains',
  wystąpić: 'mdi:account-music',
  oklaski: 'mdi:thumbs-up-down',
  reżyser: 'mdi:movie-open',
  powieść: 'mdi:library',
  opowiadanie: 'mdi:text-long',
  wiersz: 'mdi:fountain-pen',
  pisarz: 'mdi:typewriter',
  bohater: 'mdi:sword',
  tytuł: 'mdi:tag-text',
  okładka: 'mdi:bookmark-box',
  tłumacz: 'mdi:earth',
  malarz: 'mdi:palette-swatch',
  obraz: 'mdi:image-frame',
  rzeźba: 'mdi:cube-unfolded',
  wystawa: 'mdi:image-album',
  stworzyć: 'mdi:wizard-hat',
  dzieło: 'mdi:briefcase',
  chór: 'mdi:music-clef-treble',
  skrzypce: 'mdi:violin',
  recenzja: 'mdi:star-half-full',
  kurtyna: 'fa:masks-theater',
};
