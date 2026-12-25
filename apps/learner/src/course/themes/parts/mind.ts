import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'opinia',
    'мнение, отзыв',
    'an opinion, a review',
    'Pan Rudek ma *opinię* na każdy temat, także na taki, o którym jeszcze nie słyszał.',
    { like: ['zdanie', 'recenzja'] }
  ),
  verb(
    'uważać',
    'считать, полагать',
    'to think, to consider',
    '*Uważam*, że budzik powinien najpierw zapytać, jak się spało.',
    { also: ['sądzić', 'myśleć'], like: ['twierdzić'] }
  ),
  verb(
    'twierdzić',
    'утверждать',
    'to claim',
    'Reklama *twierdzi*, że ten krem cofa czas. Posmarowałam nim zegarek i nic.',
    { like: ['uważać'] }
  ),
  verb(
    'wydawać się',
    'казаться',
    'to seem',
    '*Wydaje* mi się, że to pies prowadzi tę panią na spacer, a nie odwrotnie.',
    { like: ['chyba'], pair: 'wydać się' }
  ),
  verb(
    'zgadzać się',
    'соглашаться, быть согласным',
    'to agree',
    'W mojej rodzinie wszyscy *zgadzają się* tylko co do jednego: zupa jest za gorąca.',
    { like: ['dogadać się'], pair: 'zgodzić się' }
  ),
  noun(
    'pomysł',
    'идея, задумка',
    'an idea',
    'Mój *pomysł* na sobotę to kanapa. Na niedzielę mam ten sam, tylko z kocem.'
  ),
  verb(
    'zastanowić się',
    'задуматься, обдумать',
    'to think over, to wonder',
    '*Zastanówmy się* spokojnie, kto ostatni miał klucze i dlaczego to ja.',
    { pair: 'zastanawiać się' }
  ),
  verb(
    'porównać',
    'сравнить',
    'to compare',
    '*Porównałam* oba telefony i wygrał ten, który przeżył upadek ze schodów.',
    { pair: 'porównywać' }
  ),
  verb(
    'ocenić',
    'оценить, дать оценку',
    'to assess, to judge',
    'Szarlotka *ocenia* kawiarnie po szarlotce, a Bociana po akustyce.',
    { pair: 'oceniać' }
  ),
  verb(
    'domyślić się',
    'догадаться',
    'to work out, to guess from clues',
    'Po ciszy w pokoju dzieci *domyśliłam się*, że malują ściany.',
    { like: ['zgadnąć'], pair: 'domyślać się' }
  ),
  verb(
    'zgadnąć',
    'угадать, отгадать',
    'to guess (correctly)',
    '*Zgadnij*, kto znowu wsypał sól do cukierniczki. Podpowiem: jest profesorem.',
    { also: ['odgadnąć'], like: ['domyślić się'], pair: 'zgadywać' }
  ),
  noun(
    'zagadka',
    'загадка',
    'a riddle, a mystery',
    'Najtrudniejsza *zagadka* w kuchni: do którego pojemnika pasuje ta pokrywka?'
  ),
  verb(
    'przypomnieć sobie',
    'вспомнить',
    'to remember, to recall',
    'O praniu na balkonie *przypomniałam sobie* dopiero wtedy, gdy zaczęło padać.',
    { like: ['wspomnieć'], pair: 'przypominać sobie' }
  ),
  verb(
    'wątpić',
    'сомневаться',
    'to doubt',
    '*Wątpię*, żeby ktoś zauważył moją nową fryzurę, ale na wszelki wypadek pytam wszystkich.',
    { pair: 'zwątpić' }
  ),
  verb(
    'uwierzyć',
    'поверить',
    'to believe',
    'Nie *uwierzysz*, co widziałam: pan Rudek uśmiechnął się do domofonu.',
    { pair: 'wierzyć' }
  ),
  verb(
    'wyobrazić sobie',
    'представить себе',
    'to imagine',
    '*Wyobraź sobie* mój wstyd: machałam na pożegnanie całemu pociągowi, a babcia jechała następnym.',
    { pair: 'wyobrażać sobie' }
  ),
  noun(
    'wyobraźnia',
    'воображение, фантазия',
    'imagination',
    'Moja *wyobraźnia* pracuje najlepiej o trzeciej w nocy, kiedy coś stuknie w kuchni.'
  ),
  noun(
    'pojęcie',
    'понятие',
    'a concept, a notion',
    'Nie mam *pojęcia*, kto zamówił dziesięć pizz, ale bardzo tę osobę szanuję.'
  ),
  noun(
    'powód',
    'причина',
    'a reason, a cause',
    'Mam ważny *powód*, żeby nie biegać rano: rano jeszcze śpię.',
    { also: ['przyczyna'] }
  ),
  noun(
    'skutek',
    'следствие, последствие',
    'a result, an effect',
    'Dolałem płynu na oko. *Skutek*: piana sięga już klamki i nadal rośnie.',
    { like: ['wynik', 'wpływ'] }
  ),
  noun(
    'dowód',
    'доказательство',
    'proof, evidence',
    'Jedyny *dowód*, że byłam na siłowni, to zgubiona tam skarpetka.'
  ),
  noun('racja', 'правота', 'being right', 'W kuchni *rację* ma zawsze ten, kto trzyma łyżkę.'),
  verb(
    'pomylić się',
    'ошибиться',
    'to make a mistake, to be wrong',
    'Chór *pomylił się* tylko w jednym miejscu, za to wszyscy naraz i bardzo głośno.',
    { pair: 'mylić się' }
  ),
  verb(
    'spodziewać się',
    'ожидать, предполагать',
    'to expect',
    '*Spodziewałam się* ciszy i dobrej książki, a trafiłam na wieczór karaoke.',
    { like: ['przewidzieć'] }
  ),
  verb(
    'przewidzieć',
    'предвидеть, предсказать',
    'to foresee, to predict',
    'Kupiłam piękną, szeroką kanapę, ale nie *przewidziałam*, że mam wąskie drzwi.',
    { like: ['spodziewać się'], pair: 'przewidywać' }
  ),
  other(
    'oczywisty',
    'очевидный',
    'obvious',
    'Odpowiedź była tak *oczywista*, że nikt nie miał odwagi jej powiedzieć.'
  ),
  noun(
    'wpływ',
    'влияние',
    'an influence, an effect',
    'Kawa ma na mnie dobry *wpływ*: po drugiej mówię już całymi zdaniami.',
    { like: ['skutek'] }
  ),
  other(
    'wszystko mi jedno',
    'мне всё равно',
    'I don’t mind, I don’t care',
    'Miejsce przy oknie czy przy przejściu? *Wszystko mi jedno*, byle nie na skrzydle.',
    { also: ['wszystko jedno', 'jest mi wszystko jedno', 'obojętne mi', 'jest mi obojętne'] }
  ),
];

export const gaps: Record<string, Gap> = {
  opinia: [
    'Przeczytałem trzydzieści ___ o tym hotelu. Połowa gości go chwali, a połowa narzeka na poduszki.',
    'opinii | reklam | umów',
  ],
  uważać: [
    'Pan Rudek ___ ten film za zbyt głośny, chociaż jest niemy.',
    'uważa | ogląda | nagrywa',
  ],
  twierdzić: [
    'Sprzedawca ___, że rower jest nowy. Nie wierzę mu, bo na siodełku rośnie mech.',
    'twierdzi | zaprzecza | zapomina',
  ],
  'wydawać się': [
    'Bilet na pociąg ___ mi się za drogi, więc pojechałam autobusem. Dwoma, bo pierwszy się zepsuł.',
    'wydał | przydał | znudził',
  ],
  'zgadzać się': [
    'Masz rację, w pełni się z tobą ___. Zapisz datę, bo drugi raz tego nie powiem.',
    'zgadzam | żegnam | kłócę',
  ],
  pomysł: [
    'Wpadłam na ___: przenieśmy zebranie do lodziarni! Nikt nie był przeciw.',
    'pomysł | słup | ślad',
  ],
  'zastanowić się': [
    'Dwie godziny się ___, który krawat założyć, a potem poszedłem w swetrze.',
    'zastanawiałem | przebierałem | goliłem',
  ],
  porównać: [
    'Zanim kupisz lodówkę, ___ ceny w kilku sklepach. Ja kupiłam w pierwszym i teraz wolę nie wiedzieć.',
    'porównaj | obniż | zapłać',
  ],
  ocenić: [
    'Jury ___ mój sernik na dziewięć punktów z dziesięciu. Dziesiąty straciłam za rodzynki.',
    'oceniło | pokroiło | zapakowało',
  ],
  'domyślić się': [
    'Nikt mi nic nie powiedział, ale po zapachu tortu ___ się, że szykujecie urodziny.',
    'domyśliłam | umówiłam | przesłyszałam',
  ],
  zgadnąć: [
    '___, ile kosztował ten sweter! Masz trzy próby. Podpowiem, że mniej niż obiad.',
    'Zgadnij | Zapomnij | Oddaj',
  ],
  zagadka: [
    'Kto wyjada mi jogurty z lodówki w pracy? To ___, którą rozwiążę jeszcze dziś.',
    'zagadka | umowa | podwyżka',
  ],
  'przypomnieć sobie': [
    'Zapisałem PIN na kartce, a teraz nie mogę sobie ___, gdzie ją schowałem.',
    'przypomnieć | pozwolić | poradzić',
  ],
  wątpić: [
    'Szef pisze „zaraz będę” już trzeci raz, więc ___, czy w ogóle wyszedł z domu.',
    'wątpię | decyduję | obiecuję',
  ],
  uwierzyć: [
    'Nikt w pracy nie ___ w moją historię o łosiu na przystanku, chociaż była prawdziwa.',
    'uwierzył | zwątpił | trafił',
  ],
  'wyobrazić sobie': [
    '___ sobie, że jesteś windą w naszym bloku. Ile plotek słyszysz w ciągu dnia?',
    'Wyobraź | Wybacz | Obiecaj',
  ],
  wyobraźnia: [
    'Syn patrzy na pusty karton i widzi statek kosmiczny. Z taką ___ nigdy nie będzie się nudził.',
    'wyobraźnią | kondycją | wymową',
  ],
  pojęcie: [
    'Nie mam ___, kto zjadł ostatnie ciastko. Cukier puder na moim swetrze to zwykły przypadek.',
    'pojęcia | zaufania | doświadczenia',
  ],
  powód: [
    'Jaki był ___ twojego spóźnienia? Tylko nie mów znowu, że zepsuł się budzik.',
    'powód | skutek | termin',
  ],
  skutek: [
    'Te tabletki na katar działają, ale mają jeden ___ uboczny: zasypiam w każdym tramwaju.',
    'skutek | składnik | przepis',
  ],
  dowód: [
    'Błoto na dywanie to najlepszy ___ na to, że ktoś nie zdjął butów. Detektyw nie jest potrzebny.',
    'dowód | wniosek | rachunek',
  ],
  racja: [
    'Mówiłaś, że będzie zimno. Siedzę na plaży w kocu i przyznaję: miałaś ___.',
    'rację | ochotę | zniżkę',
  ],
  'pomylić się': [
    'Ktoś ___ się o jedno piętro i próbuje otworzyć nasze drzwi. Mówię mu, że jego są wyżej.',
    'pomylił | założył | potknął',
  ],
  'spodziewać się': [
    'Nie ___ się, że kurier zadzwoni o szóstej rano. Otworzyłam mu w szlafroku i jednym bucie.',
    'spodziewałam | spieszyłam | nudziłam',
  ],
  przewidzieć: [
    'Teodor ___ wszystko: deszcz, korki i brak prądu. Tylko nie to, że wyjazd jest dopiero jutro.',
    'przewidział | zwiedził | spakował',
  ],
  oczywisty: [
    'Drukarka nie działała, bo nie było w niej papieru. Przyczyna była ___, a my szukaliśmy jej dwie godziny.',
    'oczywista | skomplikowana | tajna',
  ],
  wpływ: [
    'Pogoda ma na mnie ogromny ___: w słońcu sprzątam całe mieszkanie, a w deszczu tylko o tym myślę.',
    'wpływ | apetyt | widok',
  ],
  'wszystko mi jedno': [
    'Kino czy teatr? ___, byle było ciepło i siedziało się wygodnie.',
    'Wszystko mi jedno | Bardzo mi miło | Nic mi nie jest',
  ],
};

export const signs: Record<string, Sign> = {
  opinia: 'mdi:comment-account',
  uważać: 'mdi:head-cog',
  twierdzić: 'mdi:comment-processing',
  'wydawać się': 'mdi:blur-radial',
  'zgadzać się': 'mdi:hand-okay',
  pomysł: 'mdi:lightbulb',
  'zastanowić się': 'mdi:head-dots-horizontal',
  porównać: 'mdi:compare',
  ocenić: 'mdi:star',
  'domyślić się': 'mdi:head-question',
  zgadnąć: 'mdi:bullseye-arrow',
  zagadka: 'mdi:help-box',
  'przypomnieć sobie': 'mdi:history',
  wątpić: 'mdi:help-rhombus',
  uwierzyć: 'mdi:star-four-points',
  'wyobrazić sobie': 'mdi:cloud',
  wyobraźnia: 'mdi:unicorn',
  pojęcie: 'mdi:shape',
  powód: 'mdi:comment-question',
  skutek: 'mdi:arrow-decision',
  dowód: 'mdi:fingerprint',
  racja: 'mdi:head-check',
  'pomylić się': 'mdi:alert-circle',
  'spodziewać się': 'mdi:calendar-clock',
  przewidzieć: 'mdi:timeline-question',
  oczywisty: 'mdi:eye-check',
  wpływ: 'mdi:magnet-on',
  'wszystko mi jedno': 'mdi:emoticon-neutral',
};
