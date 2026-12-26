import type { Words } from '../../../concert/words.ts';
import { easier, gap, harder, scene, tiles, translate, write, type Draft } from '../../author.ts';

/** Ten rows, one for every place of the lesson: an easier, a similar and a harder exercise. */
export const variants: Draft[][] = [
  // 1. So that’s how it is: czyli.
  [
    easier(
      tiles(
        ['То есть это был твой брат-близнец?', 'So that was your twin brother?'],
        [
          'Czyli to był twój brat bliźniak?',
          'Czyli był to twój brat bliźniak?',
          'Czyli to twój brat bliźniak był?',
          'Czyli twój brat bliźniak to był?',
          'Czyli to był twój bliźniak?',
        ],
        'było brata twoja',
        [
          'Глагол согласуется с братом, а не со словом to.',
          'The verb agrees with the brother, not with to.',
        ],
        [
          'Czyli – «то есть», «значит»: наконец всё сходится. To był brat, но to była siostra.',
          'Czyli, “so”, shows that the penny has dropped. It’s to był brat, but to była siostra.',
        ]
      )
    ),
    tiles(
      [
        'То есть свадьбы не будет, а оркестр всё равно приедет?',
        'So the wedding’s off, but the band’s coming anyway?',
      ],
      [
        'Czyli wesela nie będzie, a orkiestra i tak przyjedzie?',
        'Czyli nie będzie wesela, a orkiestra i tak przyjedzie?',
        'Czyli wesela nie będzie, a i tak przyjedzie orkiestra?',
        'Czyli nie będzie wesela, a i tak przyjedzie orkiestra?',
        'Czyli wesela nie będzie, a i tak orkiestra przyjedzie?',
        'Czyli nie będzie wesela, a i tak orkiestra przyjedzie?',
        'Czyli wesela nie będzie, a orkiestra przyjedzie i tak?',
        'Czyli nie będzie wesela, a orkiestra przyjedzie i tak?',
        'Czyli orkiestra i tak przyjedzie, a wesela nie będzie?',
        'Czyli orkiestra i tak przyjedzie, a nie będzie wesela?',
        'Czyli i tak przyjedzie orkiestra, a wesela nie będzie?',
      ],
      'wesele wszystko jedno',
      [
        '«Всё равно» здесь значит «несмотря ни на что».',
        '“Anyway” is two very short words in Polish.',
      ],
      [
        '«Всё равно» здесь – i tak, а wszystko jedno – «мне без разницы». После nie będzie стоит родительный: wesela.',
        'I tak is “anyway”, while wszystko jedno is “I don’t mind either way”. Nie będzie takes the genitive: wesela.',
      ]
    ),
    harder(
      tiles(
        [
          'То есть кот знает, как открыть холодильник, а ты до сих пор не знаешь, как включить стиральную машину?',
          'So the cat knows how to open the fridge, and you still don’t know how to switch on the washing machine?',
        ],
        [
          'Czyli kot wie, jak otworzyć lodówkę, a ty wciąż nie wiesz, jak włączyć pralkę?',
          'Czyli kot wie, jak otworzyć lodówkę, a ty wciąż nie wiesz, jak pralkę włączyć?',
          'Czyli kot wie, jak lodówkę otworzyć, a ty wciąż nie wiesz, jak włączyć pralkę?',
          'Czyli kot wie, jak lodówkę otworzyć, a ty wciąż nie wiesz, jak pralkę włączyć?',
          'Czyli ty wciąż nie wiesz, jak włączyć pralkę, a kot wie, jak otworzyć lodówkę?',
          'Czyli wciąż nie wiesz, jak włączyć pralkę, a kot wie, jak otworzyć lodówkę?',
        ],
        'zna lodówką pralka',
        [
          'В польском два глагола «знать». Какой из них стоит перед jak?',
          'Polish has two verbs for “know”. Which one goes before jak?',
        ],
        [
          'Перед jak, że, gdzie нужен wiedzieć: kot wie, jak… А znać – это знать кого-то или что-то: kot zna sąsiadów.',
          'Before jak, że or gdzie you need wiedzieć: kot wie, jak… Znać is for people and things: kot zna sąsiadów.',
        ]
      )
    ),
  ],
  // 2. The parts of mieć na myśli.
  [
    easier(
      gap(
        'Ktoś tu strasznie chrapie. Nie ty, kochanie! ___ na myśli psa.',
        ['Mam', 'Jestem', 'Myślę'],
        0,
        [
          'Вместе с na myśli получится «иметь в виду».',
          'Together with na myśli it makes the phrase for “to mean”.',
        ],
        [
          'Mam na myśli – я имею в виду. Глагол myślę обходится без na myśli: myślę o psie.',
          'Mam na myśli is “I mean”. Myślę, “I think”, goes without na myśli: myślę o psie.',
        ]
      )
    ),
    gap(
      'Krzyżówka: „domowy tyran”, trzy litery. Mąż twierdzi, że autor miał na myśli ___.',
      ['kot', 'kota', 'kotem'],
      1,
      [
        'Кого? Не забудь, что ответ живой и пушистый.',
        'It’s the object here, and a living creature at that.',
      ],
      [
        'Mieć na myśli kogo? – kota, винительный падеж. Кстати, в слове mąż тоже три буквы.',
        'Mieć na myśli takes the accusative: kota. Mąż, by the way, has three letters too.',
      ]
    ),
    harder(
      gap(
        'Trener obiecał „lekką rozgrzewkę”, ___ na myśli dziesięć kilometrów pod górę.',
        ['mieć', 'mający', 'mając'],
        2,
        ['По-русски здесь было бы «имея в виду».', 'English would have “meaning” here.'],
        [
          'Mając – деепричастие, «имея»: обещал одно, имея в виду другое. Mający, «имеющий», стоит при существительном: trener mający poczucie humoru.',
          'Mając, “having”, goes with the verb: he promised one thing, having another in mind. Mający describes a noun: trener mający poczucie humoru.',
        ]
      )
    ),
  ],
  // 3. What it’s about: chodzi o.
  [
    easier(
      tiles(
        ['Нам надо поговорить: речь о твоих носках.', 'We need to talk: it’s about your socks.'],
        [
          'Musimy porozmawiać: chodzi o twoje skarpetki.',
          'Musimy porozmawiać: o twoje skarpetki chodzi.',
        ],
        'twoich skarpetek chodzimy',
        [
          'После chodzi o падеж не тот, что после mówić o.',
          'Chodzi o and mówić o take different cases.',
        ],
        [
          'Chodzi o co? – o twoje skarpetki, винительный падеж. А глагол всегда в единственном числе, сколько бы носков ни было.',
          'Chodzi o takes the accusative: twoje skarpetki. And it’s always chodzi, however many socks there are.',
        ]
      )
    ),
    tiles(
      ['Тебе нужен совет или сочувствие?', 'Are you after advice or sympathy?'],
      [
        'Chodzi ci o radę czy o współczucie?',
        'Chodzi ci o radę czy współczucie?',
        'O radę ci chodzi czy o współczucie?',
        'O radę chodzi ci czy o współczucie?',
        'O radę czy o współczucie ci chodzi?',
        'O radę czy współczucie ci chodzi?',
        'O radę ci chodzi czy współczucie?',
        'Chodzi ci o współczucie czy o radę?',
        'Chodzi ci o współczucie czy radę?',
        'O współczucie ci chodzi czy o radę?',
      ],
      'radzie współczuciu cię',
      ['Спроси иначе: «ты о совете или…?»', 'Ask it another way: “do you mean advice or…?”'],
      [
        'Chodzi ci o co? – винительный падеж: o radę, o współczucie. Один такой вопрос экономит час ненужных советов.',
        'Chodzi ci o takes the accusative: o radę, o współczucie. Asking this first can save you an hour of the wrong one.',
      ]
    ),
    harder(
      tiles(
        [
          'Если непонятно, в чём дело, значит, дело в деньгах.',
          'If you can’t tell what it’s about, it’s about money.',
        ],
        [
          'Jak nie wiadomo, o co chodzi, to chodzi o pieniądze.',
          'Jak nie wiadomo, o co chodzi, to o pieniądze chodzi.',
          'Jak nie wiadomo, o co chodzi, chodzi o pieniądze.',
          'Jak nie wiadomo, o co chodzi, to o pieniądze.',
          'Chodzi o pieniądze, jak nie wiadomo, o co chodzi.',
        ],
        'czym pieniędzy wiedzieć',
        [
          'Jak здесь – «если». И одно выражение пригодится дважды.',
          'Jak is “if” here, and you’ll need one expression twice.',
        ],
        [
          'Любимая польская поговорка. Nie wiadomo – «неизвестно», а jak в разговоре часто заменяет jeśli.',
          'A favourite Polish saying. Nie wiadomo is “nobody knows”, and in speech jak often stands in for jeśli.',
        ]
      )
    ),
  ],
  // 4. Read a message and spot the misunderstanding.
  [
    easier(
      scene(
        'Kim jest pan Marek?',
        {
          lines: [
            ['karolina', 'Podobno dziś w gabinecie to lekarz się pomylił. Jak to było?'],
            [
              'rudek',
              'Lekarz mówi: „Proszę się rozebrać”, a pan Marek na to: „Ale ja przyszedłem naprawić okno!”',
            ],
          ],
        },
        ['Pacjentem.', 'Fachowcem.', 'Lekarzem.'],
        1,
        ['Зачем он пришёл?', 'What has he come to do?'],
        [
          'Он пришёл чинить окно, значит, он мастер – fachowiec. А врач принял его за пациента.',
          'He’s come to fix the window, so he’s a fachowiec, a tradesman. The doctor has taken him for a patient.',
        ]
      )
    ),
    scene(
      'Czego brakuje na torcie?',
      {
        lines: [
          [
            'szarlotka',
            'Dzień dobry! Zamawiałam przez telefon tort: napis „Sto lat, Basiu”, a pod spodem serce. Na moim torcie jest tylko napis: „Sto lat, Basiu, a pod spodem serce”.',
          ],
          ['dzejson', 'Ale przecież słowo „serce” jest na końcu!'],
        ],
      },
      ['Imienia.', 'Życzeń.', 'Rysunku.'],
      2,
      [
        'Сравни заказ и надпись: что поняли слишком буквально?',
        'Compare the order with the writing on the cake. What was taken too literally?',
      ],
      [
        'Сердце нужно было нарисовать, а его написали словом. Имя и пожелание sto lat на месте.',
        'The heart was meant to be drawn, not spelled out. The name and the wishes, sto lat, are both there.',
      ]
    ),
    harder(
      scene(
        'Dlaczego redakcja proponuje wodę?',
        {
          lines: [
            ['bociana', 'Czytam ten przepis trzeci raz. Naprawdę cała szklanka?'],
            [
              'teodor',
              'Sprostowanie: we wczorajszym przepisie na rosół napisaliśmy „szklanka soli”, a mieliśmy na myśli szczyptę. Czytelników, którzy już spróbowali, zapraszamy na szklankę wody.',
            ],
          ],
        },
        [
          'Bo rosół wyszedł za słony.',
          'Bo w przepisie zabrakło wody.',
          'Bo rosół wszystkim smakował.',
        ],
        0,
        ['Сколько соли положили читатели?', 'How much salt did the readers put in?'],
        [
          'Szklanka – стакан, szczypta – щепотка. Кто варил бульон по вчерашнему рецепту, тому теперь очень хочется пить.',
          'Szklanka is a glassful, szczypta is a pinch. Anyone who followed yesterday’s recipe is now very thirsty.',
        ]
      )
    ),
  ],
  // 5. What do you mean, in your own words.
  [
    easier(
      translate(
        ['Ты понимаешь, что я имею в виду?', 'Do you know what I mean?'],
        [
          'Rozumiesz, co mam na myśli',
          'Wiesz, co mam na myśli',
          'Czy rozumiesz, co mam na myśli',
          'Czy wiesz, co mam na myśli',
          'Rozumiesz, o co mi chodzi',
          'Wiesz, o co mi chodzi',
          'Czy rozumiesz, o co mi chodzi',
          'Czy wiesz, o co mi chodzi',
          'Rozumiesz, o czym mówię',
          'Wiesz, o czym mówię',
          'Czy rozumiesz, o czym mówię',
          'Czy wiesz, o czym mówię',
          'Rozumiesz, co chcę powiedzieć',
          'Wiesz, co chcę powiedzieć',
          'Czy rozumiesz, co chcę powiedzieć',
          'Czy wiesz, co chcę powiedzieć',
          'Czy ty rozumiesz, co mam na myśli',
          'Czy ty wiesz, co mam na myśli',
          'Ty rozumiesz, co mam na myśli',
          'Ty wiesz, co mam na myśli',
          'Rozumiesz, co ja mam na myśli',
          'Wiesz, co ja mam na myśli',
          'Rozumiesz, o czym ja mówię',
          'Wiesz, o czym ja mówię',
          'Rozumiesz, o co chodzi',
          'Wiesz, o co chodzi',
          'Czy rozumiesz, o co chodzi',
          'Czy wiesz, o co chodzi',
          'Rozumiecie, co mam na myśli',
          'Wiecie, co mam na myśli',
          'Rozumie pan, co mam na myśli',
          'Wie pan, co mam na myśli',
          'Rozumie pani, co mam na myśli',
          'Wie pani, co mam na myśli',
        ],
        [
          'Начать можно и с «понимаешь», и со «знаешь».',
          'You can start with either “understand” or “know”.',
        ],
        [
          'Rozumiesz, co mam na myśli? или попроще: wiesz, o co mi chodzi? Перед co и o co нужна запятая.',
          'Rozumiesz, co mam na myśli? or, more casually, wiesz, o co mi chodzi? Both need a comma in the middle.',
        ]
      )
    ),
    translate(
      ['Надеюсь, ты не имеешь в виду мою причёску.', 'I hope you don’t mean my haircut.'],
      [
        'Mam nadzieję, że nie masz na myśli mojej fryzury',
        'Mam nadzieję, że nie masz na myśli mojego uczesania',
        'Mam nadzieję, że nie masz na myśli moich włosów',
        'Mam nadzieję, że mojej fryzury nie masz na myśli',
        'Mam nadzieję, że nie masz mojej fryzury na myśli',
        'Mam nadzieję, że nie moją fryzurę masz na myśli',
        'Mam nadzieję, że nie chodzi ci o moją fryzurę',
        'Mam nadzieję, że nie o moją fryzurę ci chodzi',
        'Mam nadzieję, że nie chodzi o moją fryzurę',
        'Mam nadzieję, że nie chodzi ci o moje uczesanie',
        'Mam nadzieję, że nie chodzi ci o moje włosy',
        'Mam nadzieję, że nie mówisz o mojej fryzurze',
        'Mam nadzieję, że nie o mojej fryzurze mówisz',
        'Mam nadzieję, że nie mówisz o moich włosach',
        'Mam nadzieję, że nie mówisz o moim uczesaniu',
        'Mam nadzieję, że nie ma pan na myśli mojej fryzury',
        'Mam nadzieję, że nie ma pani na myśli mojej fryzury',
        'Oby nie chodziło ci o moją fryzurę',
      ],
      ['Отрицание меняет падеж.', 'The negative changes the case.'],
      [
        'Masz na myśli moją fryzurę, но nie masz na myśli mojej fryzury: после отрицания родительный. «Надеюсь» – mam nadzieję.',
        'Masz na myśli moją fryzurę, but nie masz na myśli mojej fryzury: after nie comes the genitive. “I hope” is mam nadzieję.',
      ]
    ),
    harder(
      translate(
        [
          'Женщина, которую ты имеешь в виду, стоит за тобой и всё слышит.',
          'The woman you mean is standing behind you and can hear everything.',
        ],
        [
          'Kobieta, którą masz na myśli, stoi za tobą i wszystko słyszy',
          'Kobieta, którą masz na myśli, stoi za tobą i słyszy wszystko',
          'Ta kobieta, którą masz na myśli, stoi za tobą i wszystko słyszy',
          'Ta kobieta, którą masz na myśli, stoi za tobą i słyszy wszystko',
          'Kobieta, którą ty masz na myśli, stoi za tobą i wszystko słyszy',
          'Kobieta, którą masz na myśli, stoi tuż za tobą i wszystko słyszy',
          'Kobieta, którą masz na myśli, stoi tuż za tobą i słyszy wszystko',
          'Kobieta, którą masz na myśli, stoi za twoimi plecami i wszystko słyszy',
          'Kobieta, którą masz na myśli, właśnie stoi za tobą i wszystko słyszy',
          'Kobieta, którą masz na myśli, stoi właśnie za tobą i wszystko słyszy',
          'Pani, którą masz na myśli, stoi za tobą i wszystko słyszy',
          'Pani, którą masz na myśli, stoi za tobą i słyszy wszystko',
          'Ta pani, którą masz na myśli, stoi za tobą i wszystko słyszy',
          'Ta pani, którą masz na myśli, stoi za tobą i słyszy wszystko',
          'Kobieta, o którą ci chodzi, stoi za tobą i wszystko słyszy',
          'Kobieta, o którą ci chodzi, stoi za tobą i słyszy wszystko',
          'Ta kobieta, o którą ci chodzi, stoi za tobą i wszystko słyszy',
          'Ta kobieta, o którą ci chodzi, stoi za tobą i słyszy wszystko',
          'Pani, o którą ci chodzi, stoi za tobą i wszystko słyszy',
          'Ta pani, o którą ci chodzi, stoi za tobą i wszystko słyszy',
          'Kobieta, o której mówisz, stoi za tobą i wszystko słyszy',
          'Kobieta, o której mówisz, stoi za tobą i słyszy wszystko',
          'Ta kobieta, o której mówisz, stoi za tobą i wszystko słyszy',
          'Ta kobieta, o której mówisz, stoi za tobą i słyszy wszystko',
          'Pani, o której mówisz, stoi za tobą i wszystko słyszy',
          'Ta pani, o której mówisz, stoi za tobą i wszystko słyszy',
          'Za tobą stoi kobieta, którą masz na myśli, i wszystko słyszy',
          'Kobieta, którą ma pan na myśli, stoi za panem i wszystko słyszy',
          'Kobieta, którą ma pani na myśli, stoi za panią i wszystko słyszy',
        ],
        [
          '«Которую» по-польски стоит в том же падеже, что и по-русски.',
          'English leaves out “who” in the middle. Polish never does.',
        ],
        [
          'Masz na myśli кого? – którą, винительный. Стоит за кем? – za tobą, творительный. И говори потише.',
          '“The woman you mean” is kobieta, którą masz na myśli, and “can hear” is simply słyszy. Now keep your voice down.',
        ]
      )
    ),
  ],
  // 6. Misunderstandings and what comes of them.
  [
    easier(
      tiles(
        ['Этот счёт – какое-то недоразумение!', 'This bill must be some kind of misunderstanding!'],
        [
          'Ten rachunek to jakieś nieporozumienie!',
          'Ten rachunek to nieporozumienie jakieś!',
          'To jakieś nieporozumienie, ten rachunek!',
          'To nieporozumienie jakieś, ten rachunek!',
        ],
        'jakiś rachunku porozumienie',
        ['Какого рода недоразумение в польском?', 'What gender is a misunderstanding in Polish?'],
        [
          'Nieporozumienie – среднего рода, поэтому jakieś. Так ворчат на всё, что никуда не годится: на счёт, на фильм, на погоду.',
          'Nieporozumienie is neuter, so it’s jakieś. Poles grumble like this about anything that’s just not right: a bill, a film, the weather.',
        ]
      )
    ),
    tiles(
      [
        'Из-за этого недоразумения у нас теперь триста вареников.',
        'Because of that misunderstanding, we’ve now got three hundred pierogi.',
      ],
      [
        'Przez to nieporozumienie mamy teraz trzysta pierogów.',
        'Przez to nieporozumienie teraz mamy trzysta pierogów.',
        'Mamy teraz trzysta pierogów przez to nieporozumienie.',
        'Teraz mamy trzysta pierogów przez to nieporozumienie.',
        'Teraz przez to nieporozumienie mamy trzysta pierogów.',
        'Mamy teraz przez to nieporozumienie trzysta pierogów.',
        'Teraz mamy przez to nieporozumienie trzysta pierogów.',
        'Mamy przez to nieporozumienie teraz trzysta pierogów.',
        'Trzysta pierogów mamy teraz przez to nieporozumienie.',
      ],
      'tego nieporozumienia pierogi',
      [
        '«Из-за» здесь – przez. Какой падеж нужен после него?',
        '“Because of” is przez here. Which case does it take?',
      ],
      [
        'Przez + винительный называет причину, которой никто не рад: przez korki, przez to nieporozumienie. Вареники, пожалуй, исключение.',
        'Przez plus the accusative names a cause nobody’s happy about: przez korki, przez to nieporozumienie. Pierogi may be the exception.',
      ]
    ),
    harder(
      tiles(
        [
          'Всё это недоразумение началось с того, что бабушка отправила не тот смайлик.',
          'This whole misunderstanding started when Grandma sent the wrong emoji.',
        ],
        [
          'Całe to nieporozumienie zaczęło się od tego, że babcia wysłała nie tę emotkę.',
          'To całe nieporozumienie zaczęło się od tego, że babcia wysłała nie tę emotkę.',
          'Całe nieporozumienie zaczęło się od tego, że babcia wysłała nie tę emotkę.',
          'Całe to nieporozumienie się zaczęło od tego, że babcia wysłała nie tę emotkę.',
          'To całe nieporozumienie się zaczęło od tego, że babcia wysłała nie tę emotkę.',
          'Całe to nieporozumienie zaczęło się od tego, że babcia nie tę emotkę wysłała.',
          'To całe nieporozumienie zaczęło się od tego, że babcia nie tę emotkę wysłała.',
          'Całe to nieporozumienie zaczęło się od tego, że nie tę emotkę wysłała babcia.',
          'Zaczęło się całe to nieporozumienie od tego, że babcia wysłała nie tę emotkę.',
          'Zaczęło się to całe nieporozumienie od tego, że babcia wysłała nie tę emotkę.',
          'Całe to nieporozumienie od tego się zaczęło, że babcia wysłała nie tę emotkę.',
          'Od tego się zaczęło całe to nieporozumienie, że babcia wysłała nie tę emotkę.',
          'Od tego, że babcia wysłała nie tę emotkę, zaczęło się całe to nieporozumienie.',
          'Od tego, że babcia wysłała nie tę emotkę, zaczęło się to całe nieporozumienie.',
          'Od tego, że babcia wysłała nie tę emotkę, całe to nieporozumienie się zaczęło.',
        ],
        'tej emotki zaczął',
        [
          'Смайлик она всё-таки отправила. Где тогда место для nie?',
          'She did send an emoji. So where does nie go?',
        ],
        [
          'Nie tę emotkę – «не тот смайлик»: nie стоит перед местоимением. Babcia nie wysłała tej emotki значило бы, что она его вообще не отправила.',
          'Nie tę emotkę is “the wrong emoji”: nie goes before the pronoun. Babcia nie wysłała tej emotki would mean she never sent it.',
        ]
      )
    ),
  ],
  // 7. By ear: what was really meant.
  [
    easier(
      scene(
        'Z kim rozmawia Szarlotka?',
        {
          listen:
            'Cześć, mamo! Kupisz mi coś słodkiego? Ojej, przepraszam, panie dyrektorze, to pomyłka!',
          actor: 'szarlotka',
        },
        ['Z mamą.', 'Z cukiernikiem.', 'Z szefem.'],
        2,
        [
          'Послушай, какое обращение звучит в конце.',
          'Listen to how she addresses the person at the end.',
        ],
        [
          'Panie dyrektorze – так обращаются к директору. Мамин номер она набрала слишком быстро и дозвонилась шефу.',
          'Panie dyrektorze is how you address a director. She dialled Mum a little too fast and got her boss.',
        ]
      )
    ),
    scene(
      'Co jest nie tak ze ścianą?',
      {
        listen:
          'Dzień dobry, tu Teodor. Ściana już stoi, dziękuję. Sąsiedzi robią sobie z nią zdjęcia jak z wieżą w Pizie. Kiedy może pan ją poprawić?',
        actor: 'teodor',
      },
      ['Nie stoi prosto.', 'Jest za wysoka.', 'Jeszcze jej nie ma.'],
      0,
      ['Чем знаменита башня в Пизе?', 'What is the tower in Pisa famous for?'],
      [
        'В Пизе фотографируются у падающей башни. Значит, стена стоит криво, а для Теодора это катастрофа.',
        'In Pisa, people pose with the Leaning Tower. So the wall isn’t straight, and for Teodor that’s a disaster.',
      ]
    ),
    harder(
      scene(
        'Co chciała powiedzieć Karolina?',
        {
          listen:
            'Burmistrz serdecznie przeprasza na otwarcie mostu. Oj, przejęzyczyłam się: zaprasza! Chociaż po trzech latach opóźnienia jedno i drugie ma sens.',
          actor: 'karolina',
        },
        [
          'Burmistrz przeprasza za opóźnienie otwarcia.',
          'Burmistrz zaprasza na otwarcie mostu.',
          'Otwarcie mostu przesuną o kolejne trzy lata.',
        ],
        1,
        [
          'Она сама себя поправила. Какое слово верное?',
          'She corrects herself. Which word does she settle on?',
        ],
        [
          'Przejęzyczyłam się – «я оговорилась»: не przeprasza, «извиняется», а zaprasza, «приглашает». Остальное – её шутка.',
          'Przejęzyczyłam się is “I misspoke”: not przeprasza, “apologises”, but zaprasza, “invites”. The rest is her own joke.',
        ]
      )
    ),
  ],
  // 8. Who means whom, and what.
  [
    easier(
      tiles(
        ['Я никого не имею в виду, папа!', 'I don’t mean anyone in particular, Dad!'],
        [
          'Nikogo nie mam na myśli, tato!',
          'Nie mam nikogo na myśli, tato!',
          'Nie mam na myśli nikogo, tato!',
          'Nikogo na myśli nie mam, tato!',
          'Tato, nikogo nie mam na myśli!',
          'Tato, nie mam nikogo na myśli!',
          'Tato, nie mam na myśli nikogo!',
          'Nikogo, tato, nie mam na myśli!',
          'Nie mam, tato, nikogo na myśli!',
        ],
        'nikt nikomu myślę',
        ['Кого? И второе отрицание не забудь.', 'Whom? And Polish needs a second negative.'],
        [
          'Кого? – nikogo, это форма слова nikt, и глагол всё равно с nie. Дальше папа догадается сам.',
          'Nikogo is the object form of nikt, and the verb still needs nie. Dad can work out the rest.',
        ]
      )
    ),
    tiles(
      [
        'Шеф говорит, что мы справимся, а имеет в виду меня.',
        'The boss says we’ll manage, but he means me.',
      ],
      [
        'Szef mówi, że damy radę, a ma na myśli mnie.',
        'Szef mówi, że damy radę, a na myśli ma mnie.',
        'Szef mówi, że damy radę, a ma mnie na myśli.',
        'Szef mówi, że damy radę, a mnie ma na myśli.',
      ],
      'rady mną myśl',
      [
        '«Справиться» по-польски – это «дать» одну вещь.',
        'To manage, in Polish, is to “give” something.',
      ],
      [
        'Damy radę, но nie damy rady. А ma na myśli кого? – mnie, винительный падеж.',
        'Damy radę, but nie damy rady. And ma na myśli takes the accusative: mnie.',
      ]
    ),
    harder(
      tiles(
        [
          'Учительница спрашивает, что имел в виду поэт, а поэт сидит за последней партой и молчит.',
          'The teacher’s asking what the poet meant, and the poet’s sitting at the back of the class, saying nothing.',
        ],
        [
          'Nauczycielka pyta, co poeta miał na myśli, a poeta siedzi w ostatniej ławce i milczy.',
          'Nauczycielka pyta, co miał na myśli poeta, a poeta siedzi w ostatniej ławce i milczy.',
          'Nauczycielka pyta, co miał poeta na myśli, a poeta siedzi w ostatniej ławce i milczy.',
          'Nauczycielka pyta, co poeta miał na myśli, a poeta w ostatniej ławce siedzi i milczy.',
          'Nauczycielka pyta, co miał na myśli poeta, a poeta w ostatniej ławce siedzi i milczy.',
          'Nauczycielka pyta, co miał poeta na myśli, a poeta w ostatniej ławce siedzi i milczy.',
          'Nauczycielka pyta, co poeta miał na myśli, a w ostatniej ławce siedzi poeta i milczy.',
          'Nauczycielka pyta, co miał na myśli poeta, a w ostatniej ławce siedzi poeta i milczy.',
          'Nauczycielka pyta, co miał poeta na myśli, a w ostatniej ławce siedzi poeta i milczy.',
          'Nauczycielka pyta, co poeta miał na myśli, a w ostatniej ławce siedzi i milczy poeta.',
          'Nauczycielka pyta, co poeta miał na myśli, a poeta siedzi i milczy w ostatniej ławce.',
          'Nauczycielka pyta, co miał na myśli poeta, a poeta siedzi i milczy w ostatniej ławce.',
          'Nauczycielka pyta, co miał poeta na myśli, a poeta siedzi i milczy w ostatniej ławce.',
          'Poeta siedzi w ostatniej ławce i milczy, a nauczycielka pyta, co poeta miał na myśli.',
          'Poeta siedzi w ostatniej ławce i milczy, a nauczycielka pyta, co miał na myśli poeta.',
        ],
        'miała ostatnią ławka',
        ['Poeta кончается на -a, но какого он рода?', 'Poeta ends in -a, but what gender is it?'],
        [
          'Poeta – мужского рода, как kolega: poeta miał. А co poeta miał na myśli? – вечный вопрос польских уроков литературы.',
          'Poeta is masculine despite the -a, just like kolega: poeta miał. Co poeta miał na myśli? is the eternal question of Polish literature lessons.',
        ]
      )
    ),
  ],
  // 9. Clear it up in writing.
  [
    easier(
      write(
        [
          'Ты понятия не имеешь, что будет завтра. Уточни.',
          'You’ve no idea what’s happening tomorrow. Find out.',
        ],
        'Jutro? Masz na myśli urodziny Karoliny?',
        'Dzejson reminds the learner about tomorrow and says that he has already bought balloons. The learner has no idea what it is about. Ask what he means or offer a guess, such as somebody’s birthday. One short question is enough.',
        [
          'Угадай: к какому празднику покупают шарики?',
          'Take a guess: what do people buy balloons for?',
        ],
        [
          'Masz na myśli urodziny Karoliny? звучит лучше, чем признание, что всё вылетело из головы.',
          'Masz na myśli urodziny Karoliny? sounds so much better than admitting you’ve forgotten.',
        ],
        [['dzejson', 'Pamiętaj o jutrze! Kupiłem już balony.']]
      )
    ),
    write(
      [
        'Вежливо уточни, о чём речь. Может, это вообще не твоё.',
        'Politely find out what he means. It may not even be yours.',
      ],
      'Dzień dobry, panie Rudku! Co dokładnie ma pan na myśli? Jeśli psa, to nie mój.',
      'Pan Rudek tells the learner to remove “that thing” from in front of his door and says that it has been looking at him since yesterday. Ask politely what he means, addressing him as pan. A guess or a denial is welcome.',
      [
        'К Рудеку обращаются pan, а глагол ставят в третье лицо.',
        'Call him pan and put the verb in the third person.',
      ],
      [
        'Co ma pan na myśli? звучит спокойно. O co panu chodzi? легко принять за «что вам надо?».',
        'Co ma pan na myśli? sounds calm. O co panu chodzi? can easily come across as “What’s your problem?”.',
      ],
      [['rudek', 'Proszę zabrać to coś sprzed moich drzwi. Od wczoraj na mnie patrzy.']]
    ),
    harder(
      write(
        [
          'Твоё «наконец-то» было о пицце: её как раз привезли. Объясни недоразумение и утешь Бочану.',
          'Your “at last” was about the pizza, which had just arrived. Clear up the misunderstanding and cheer Bociana up.',
        ],
        'Kochana Bociano, to nieporozumienie! Chodziło mi o pizzę, bo właśnie ją przywieźli. Bez ciebie w operze będzie za cicho, więc nie kończ kariery!',
        'Explain to Bociana, an opera singer, that “at last” was about the pizza that had just arrived, not about the end of her career. Comfort her or ask her to keep singing. Two to four sentences are enough.',
        [
          'Сначала назови это недоразумением, потом скажи, о чём была речь на самом деле.',
          'First call it a misunderstanding, then say what you really meant.',
        ],
        [
          'Chodziło mi o… говорят все одинаково, а miałem или miałam na myśli зависит от того, кто говорит.',
          'Chodziło mi o… is the same for everyone, while miałem or miałam na myśli depends on who’s speaking.',
        ],
        [
          [
            'bociana',
            'Ogłosiłam na próbie, że kończę karierę, a ty na to: „Nareszcie!”. Płakałam do rana.',
          ],
        ]
      )
    ),
  ],
  // 10. Have I got this right?
  [
    easier(
      tiles(
        ['Я правильно понимаю, что платишь ты?', 'Am I right that you’re paying?'],
        [
          'Dobrze rozumiem, że ty płacisz?',
          'Dobrze rozumiem, że płacisz ty?',
          'Dobrze rozumiem, że płacisz?',
        ],
        'rozumie płacić tobie',
        ['Кто платит? От этого зависит форма глагола.', 'Who’s paying? The verb has to show it.'],
        [
          'Dobrze rozumiem, że…? – вежливый способ всё выяснить до того, как принесут счёт. Ty выделяет, кто именно платит.',
          'Dobrze rozumiem, że…? is a polite way to settle things before the bill comes. Ty stresses who’s paying.',
        ]
      )
    ),
    tiles(
      [
        'Я правильно понимаю, что приём только через два года?',
        'Am I right that the appointment isn’t for another two years?',
      ],
      [
        'Dobrze rozumiem, że wizyta jest dopiero za dwa lata?',
        'Dobrze rozumiem, że wizyta dopiero za dwa lata?',
        'Dobrze rozumiem, że dopiero za dwa lata jest wizyta?',
        'Dobrze rozumiem, że wizyta jest za dwa lata dopiero?',
      ],
      'tylko lat wizytę',
      [
        '«Только» здесь о времени: не раньше.',
        '“Not for another…” comes out as a single word in Polish.',
      ],
      [
        'Dopiero – «не раньше», и ждать придётся долго. Dwa lata, но pięć lat.',
        'Dopiero, “not until”, shows there’s a long wait ahead. And it’s dwa lata, but pięć lat.',
      ]
    ),
    harder(
      tiles(
        [
          'Если я правильно понимаю, наш сын продал твой велосипед, чтобы купить тебе подарок.',
          'If I’ve got this right, our son sold your bike to buy you a present.',
        ],
        [
          'Jeśli dobrze rozumiem, nasz syn sprzedał twój rower, żeby kupić ci prezent.',
          'Jeśli dobrze rozumiem, nasz syn sprzedał twój rower, żeby ci kupić prezent.',
          'Jeśli dobrze rozumiem, nasz syn sprzedał twój rower, żeby ci prezent kupić.',
          'Jeśli dobrze rozumiem, nasz syn, żeby kupić ci prezent, sprzedał twój rower.',
          'Jeśli dobrze rozumiem, nasz syn, żeby ci kupić prezent, sprzedał twój rower.',
          'Jeśli dobrze rozumiem, żeby kupić ci prezent, nasz syn sprzedał twój rower.',
          'Jeśli dobrze rozumiem, żeby ci kupić prezent, nasz syn sprzedał twój rower.',
          'Jeśli dobrze rozumiem, twój rower sprzedał nasz syn, żeby kupić ci prezent.',
          'Jeśli dobrze rozumiem, twój rower sprzedał nasz syn, żeby ci kupić prezent.',
          'Nasz syn, jeśli dobrze rozumiem, sprzedał twój rower, żeby kupić ci prezent.',
          'Nasz syn, jeśli dobrze rozumiem, sprzedał twój rower, żeby ci kupić prezent.',
          'Nasz syn sprzedał twój rower, żeby kupić ci prezent, jeśli dobrze rozumiem.',
          'Nasz syn sprzedał twój rower, żeby ci kupić prezent, jeśli dobrze rozumiem.',
        ],
        'cię kupił roweru',
        ['Купить кому? Краткая форма.', 'Buy a present for whom? Use the short form.'],
        [
          'Продаёт и покупает один и тот же человек, поэтому после żeby инфинитив: żeby kupić. Купить кому? – ci, а cię – это «тебя».',
          'The same person sells and buys, so żeby takes an infinitive: żeby kupić. Ci is “for you”, while cię is “you” as the object.',
        ]
      )
    ),
  ],
];

/** Translations of words that are not in words.ts yet. */
export const words: Words = {
  anulować: ['отменить, аннулировать', 'to cancel, to void'],
  autor: ['автор', 'the author'],
  balony: ['шарики', 'balloons'],
  basiu: ['Бася', 'Basia'],
  brakuje: ['не хватает', 'is missing'],
  burmistrz: ['мэр', 'the mayor'],
  'chciała powiedzieć': ['хотела сказать', 'meant to say'],
  chociaż: ['хотя', 'although'],
  chrapie: ['храпит', 'is snoring'],
  czytelników: ['читателей', 'readers'],
  domowy: ['домашний', 'domestic'],
  'jak z wieżą': ['как с башней', 'like with the tower'],
  'jedno i drugie': ['и то и другое', 'both'],
  'jest nie tak': ['не так', 'is wrong'],
  jutrze: ['завтрашнем дне', 'tomorrow'],
  kilometrów: ['километров', 'kilometres'],
  'kim jest': ['кто', 'who is'],
  kochanie: ['дорогой, дорогая', 'darling'],
  'kończę karierę': ['заканчиваю карьеру', 'I’m ending my career'],
  krzyżówka: ['кроссворд', 'a crossword'],
  którzy: ['которые', 'who'],
  kupiłem: ['я купил', 'I bought'],
  kupisz: ['купишь', 'will you buy'],
  'latach opóźnienia': ['лет задержки', 'years of delay'],
  lekarz: ['врач', 'the doctor'],
  lekką: ['лёгкую', 'light'],
  litery: ['буквы', 'letters'],
  marek: ['Марек', 'Marek'],
  'marek na to': ['Марек в ответ', 'Marek replies'],
  'mąż twierdzi': ['муж утверждает', 'my husband claims'],
  'miał na myśli': ['имел в виду', 'meant'],
  'mieliśmy na myśli': ['мы имели в виду', 'we meant'],
  moich: ['моих, моей', 'my'],
  moim: ['моём', 'my'],
  mostu: ['моста', 'the bridge'],
  'może pan': ['вы сможете', 'can you'],
  'na myśli': ['в виду', 'in mind'],
  napis: ['надпись', 'the words, the writing'],
  napisaliśmy: ['мы написали', 'we wrote'],
  naprawić: ['починить', 'to fix'],
  nareszcie: ['наконец-то', 'at last'],
  obiecał: ['пообещал', 'promised'],
  'od wczoraj': ['со вчерашнего дня', 'since yesterday'],
  ogłosiłam: ['я объявила', 'I announced'],
  oj: ['ой', 'oops'],
  ojej: ['ой', 'oh dear'],
  otwarcie: ['открытие', 'the opening'],
  pamiętaj: ['помни', 'remember'],
  'panie dyrektorze': ['господин директор', 'sir (to a director)'],
  patrzy: ['смотрит', 'is looking'],
  pizie: ['Пизе', 'Pisa'],
  płakałam: ['я плакала', 'I cried'],
  'pod górę': ['в гору', 'uphill'],
  'pod spodem': ['внизу', 'underneath'],
  poprawić: ['исправить', 'fix'],
  próbie: ['репетиции', 'the rehearsal'],
  'przejęzyczyłam się': ['я оговорилась', 'I misspoke'],
  przepis: ['рецепт', 'a recipe'],
  przepisie: ['рецепте', 'the recipe'],
  przeprasza: ['просит прощения', 'apologises'],
  'przez telefon': ['по телефону', 'by phone'],
  rana: ['утра', 'the morning'],
  redakcja: ['редакция', 'the editors'],
  'robią sobie': ['делают', 'are taking'],
  rosół: ['куриный бульон', 'chicken broth'],
  rozgrzewkę: ['разминку', 'a warm-up'],
  sąsiedzi: ['соседи', 'neighbours'],
  serce: ['сердце', 'a heart'],
  serdecznie: ['сердечно', 'warmly'],
  'się pomylił': ['ошибся', 'made a mistake'],
  'się rozebrać': ['раздеться', 'to undress'],
  słodkiego: ['сладкого', 'sweet'],
  soli: ['соли', 'of salt'],
  sprostowanie: ['поправка', 'correction'],
  spróbowali: ['попробовали', 'have tried it'],
  sprzed: ['от', 'from in front of'],
  'sto lat': ['с днём рождения', 'happy birthday'],
  strasznie: ['ужасно', 'terribly'],
  szczyptę: ['щепотку', 'a pinch'],
  szklanka: ['стакан', 'a glass'],
  szklankę: ['стакан', 'a glass'],
  ściana: ['стена', 'the wall'],
  ścianą: ['стеной', 'the wall'],
  'to pomyłka': ['ошиблась номером', 'wrong number'],
  torcie: ['торте', 'the cake'],
  trener: ['тренер', 'the coach'],
  trzeci: ['третий', 'third'],
  'ty na to': ['ты в ответ', 'you replied'],
  tyran: ['тиран', 'tyrant'],
  'w gabinecie': ['в кабинете', 'in the doctor’s office'],
  wczorajszym: ['вчерашнем', 'yesterday’s'],
  we: ['в', 'in'],
  wodę: ['воду', 'water'],
  wody: ['воды', 'of water'],
  'z kim': ['с кем', 'who with'],
  'z nią': ['с ней', 'with it'],
  'zabrać to coś': ['убрать эту штуку', 'to take that thing away'],
  zamawiałam: ['я заказывала', 'I ordered'],
  zaprasza: ['приглашает', 'invites'],
  'zapraszamy na': ['приглашаем на', 'we invite to'],
  zdjęcia: ['фотографии', 'photos'],
  ze: ['с', 'with'],
};
