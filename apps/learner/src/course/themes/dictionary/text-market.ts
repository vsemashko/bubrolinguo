import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  'oddam za darmo': page(
    [
      'Ktoś może wziąć ode mnie tę rzecz bez płacenia.',
      'Так предлагают вещь бесплатно в объявлении или соседском чате.',
      'You’re offering something for someone to take without paying.',
    ],
    [
      ['*oddam za darmo* książki', 'отдам книги бесплатно', 'giving away books for free'],
      ['*oddam za darmo* cały komplet', 'отдам весь комплект даром', 'giving away the whole set'],
      [
        '*oddam za darmo* lub zamienię',
        'отдам даром или обменяю',
        'free to a good home or available to swap',
      ],
      [
        '*oddam za darmo* sąsiadom',
        'отдам соседям бесплатно',
        'free for anyone in the neighbourhood',
      ],
    ],
    [
      [
        '– Ile za te słoiki? – *Oddam za darmo*, tylko przyjdź z torbą.',
        '– Сколько за эти банки? – Отдам бесплатно, только приходи с сумкой.',
        '– How much for the jars? – You can have them for free, just bring a bag.',
      ],
      [
        '*Oddam za darmo* biurko po synu. Już z niego wyrósł.',
        'Отдам бесплатно письменный стол сына. Он из него уже вырос.',
        'I’m giving away my son’s desk. He’s outgrown it.',
      ],
      [
        'Mam siedem sadzonek mięty. Pięć *oddam za darmo*.',
        'У меня семь саженцев мяты. Пять отдам даром.',
        'I’ve got seven little mint plants. I’m giving five away for free.',
      ],
    ],
    [
      [
        '*oddam za darmo*, tylko odbiór osobisty',
        'отдам даром, только самовывоз',
        'free, collection only',
      ],
      [
        '*oddam za darmo* komuś z okolicy',
        'отдам даром кому-нибудь из соседей',
        'free to someone local',
      ],
    ],
    [
      'Так пишут в заголовке объявления. В короткой переписке за вещь могут попросить, например, шоколадку. Тогда пишут Oddam za czekoladę.',
      'A common listing title. If the owner wants a small token such as a bar of chocolate, they might write Oddam za czekoladę.',
    ]
  ),
  'stan bardzo dobry': page(
    [
      'Rzecz była używana, ale prawie tego nie widać.',
      'Так описывают вещь, которой пользовались, но следов носки или использования почти нет.',
      'The item has been used but shows very little wear.',
    ],
    [
      [
        'płaszcz, *stan bardzo dobry*',
        'пальто в очень хорошем состоянии',
        'coat in very good condition',
      ],
      [
        '*stan bardzo dobry*, bez plam',
        'состояние очень хорошее, без пятен',
        'very good condition, no stains',
      ],
      [
        '*stan bardzo dobry* jak na swój wiek',
        'для своих лет состояние очень хорошее',
        'very good condition for its age',
      ],
      [
        '*stan bardzo dobry*, jak na zdjęciach',
        'состояние очень хорошее, как на фото',
        'very good condition, as pictured',
      ],
    ],
    [
      [
        '– Jak wygląda okładka? – *Stan bardzo dobry*, nawet rogi są całe.',
        '– Как обложка? – В очень хорошем состоянии, даже уголки целые.',
        '– What’s the cover like? – Very good condition, even the corners are intact.',
      ],
      [
        'Łyżwy po jednym sezonie, *stan bardzo dobry*. Dorzucę pokrowiec.',
        'Коньки после одного сезона, состояние очень хорошее. Отдам вместе с чехлом.',
        'Skates used for one season, in very good condition. I’ll throw in the bag.',
      ],
      [
        'Sprzedam lampę z lat siedemdziesiątych. *Stan bardzo dobry*, działa bez zarzutu.',
        'Продам лампу семидесятых годов. В очень хорошем состоянии, работает безупречно.',
        'Selling a lamp from the seventies. Very good condition, works perfectly.',
      ],
    ],
    [
      ['w *bardzo dobrym stanie*', 'в очень хорошем состоянии', 'in very good condition'],
      ['*stan bdb*', 'сост. очень хорошее', 'very good cond.'],
    ],
    [
      'В объявлениях bdb расшифровывается как bardzo dobry. В полном предложении привычнее сказать Buty są w bardzo dobrym stanie.',
      'In listings bdb stands for bardzo dobry. In a full sentence, try Buty są w bardzo dobrym stanie.',
    ]
  ),
  'jaka cena': page(
    [
      'Pytasz, ile trzeba zapłacić za konkretną rzecz.',
      'Коротко спрашиваете, сколько стоит конкретная вещь.',
      'A short way to ask how much a particular item costs.',
    ],
    [
      ['*jaka cena* za sztukę?', 'сколько за штуку?', 'how much per item?'],
      ['*jaka cena* za parę?', 'сколько за пару?', 'how much for the pair?'],
      ['*jaka cena* z wysyłką?', 'сколько с пересылкой?', 'how much including postage?'],
      ['*jaka cena* bez dodatków?', 'сколько без аксессуаров?', 'how much without the extras?'],
    ],
    [
      [
        '– Dzień dobry, *jaka cena* za czerwoną torbę? – Trzydzieści złotych.',
        '– Здравствуйте, сколько стоит красная сумка? – Тридцать злотых.',
        '– Hello, how much is the red bag? – Thirty złoty.',
      ],
      [
        'Widzę dwa rowerki. *Jaka cena* za ten mniejszy?',
        'Вижу два детских велосипеда. Сколько стоит тот, что поменьше?',
        'I can see two children’s bikes. How much is the smaller one?',
      ],
      [
        '– *Jaka jest cena* zestawu bez pudełka? – Bez pudełka będzie taniej o dychę.',
        '– Сколько стоит набор без коробки? – Без коробки на десятку дешевле.',
        '– How much is the set without the box? – A tenner less without it.',
      ],
    ],
    [
      ['a *jaka cena* za drugi?', 'а второй сколько стоит?', 'and how much is the second one?'],
      [
        'przepraszam, *jaka jest cena*?',
        'извините, сколько это стоит?',
        'excuse me, how much is it?',
      ],
    ],
    [
      'Короткое Jaka cena? в комментарии может звучать сухо. Незнакомому продавцу можно написать Dzień dobry, ile kosztuje ta lampa?',
      'Jaka cena? can sound abrupt on its own. A friendly first message would be Dzień dobry, ile kosztuje ta lampa?',
    ]
  ),
  'odbiór osobisty': page(
    [
      'Osoba, która bierze rzecz, sama przyjeżdża po nią w ustalone miejsce.',
      'За вещью приезжают сами в оговорённое место.',
      'The person taking the item comes to collect it at an agreed place.',
    ],
    [
      ['tylko *odbiór osobisty*', 'только самовывоз', 'collection only'],
      ['możliwy *odbiór osobisty*', 'возможен самовывоз', 'collection available'],
      ['*odbiór osobisty* po pracy', 'самовывоз после работы', 'collection after work'],
      ['*odbiór osobisty* w centrum', 'самовывоз в центре города', 'collection in the city centre'],
    ],
    [
      [
        '– Wysyła pani rośliny? – Nie, tylko *odbiór osobisty*. Boję się o liście.',
        '– Вы отправляете растения? – Нет, только самовывоз. Боюсь за листья.',
        '– Do you post plants? – No, collection only. I’m worried about the leaves.',
      ],
      [
        'Przy *odbiorze osobistym* mogę pokazać, jak złożyć wózek.',
        'При самовывозе могу показать, как сложить коляску.',
        'If you collect it in person, I can show you how to fold the pushchair.',
      ],
      [
        'Wolę *odbiór osobisty*, bo mieszkam dwie ulice dalej.',
        'Мне удобнее забрать лично, я живу через две улицы.',
        'I’d prefer to collect it in person as I live two streets away.',
      ],
    ],
    [
      [
        '*odbiór osobisty* po uzgodnieniu terminu',
        'самовывоз по предварительной договорённости',
        'collection by arrangement',
      ],
      ['przy *odbiorze osobistym*', 'при самовывозе', 'when collecting in person'],
    ],
    [
      'Tylko odbiór osobisty означает, что пересылки нет. Если стоит możliwy odbiór osobisty, самовывоз предлагается как один из вариантов.',
      'Tylko odbiór osobisty rules out postage. Możliwy odbiór osobisty offers collection as an option.',
    ]
  ),
  'ile za całość': page(
    [
      'Pytasz o jedną cenę za wszystkie rzeczy razem.',
      'Так спрашивают общую цену за все вещи сразу.',
      'You’re asking for a single price for all the items together.',
    ],
    [
      [
        '*ile za całość* z dostawą?',
        'сколько за всё с доставкой?',
        'how much for the lot with delivery?',
      ],
      ['a *ile za całość*?', 'а за всё вместе сколько?', 'and how much for everything?'],
      [
        '*ile za całość* bez transportu?',
        'сколько за всё без доставки?',
        'how much for the lot without delivery?',
      ],
      [
        '*ile za całość* przy odbiorze osobistym?',
        'сколько за всё при самовывозе?',
        'how much for the lot if I collect?',
      ],
    ],
    [
      [
        '– Chcę wziąć wszystkie sześć kubków. *Ile za całość*? – Niech będzie pięćdziesiąt.',
        '– Хочу взять все шесть кружек. Сколько за всё? – Пусть будет пятьдесят.',
        '– I’d like all six mugs. How much for the lot? – Let’s say fifty.',
      ],
      [
        'Podane ceny są za sztukę. *Ile za całość*, jeśli wezmę też stojak?',
        'Указаны цены за штуку. Сколько за всё, если я возьму и подставку?',
        'The prices are per item. How much for everything if I take the stand too?',
      ],
      [
        '– *Ile za całość*? – Stół i cztery krzesła razem kosztują trzysta złotych.',
        '– Сколько за всё вместе? – Стол и четыре стула вместе стоят триста злотых.',
        '– How much for the lot? – The table and four chairs together cost three hundred złoty.',
      ],
    ],
    [
      ['to *ile za całość*?', 'так сколько за всё?', 'so how much for the lot?'],
      ['*ile kosztuje całość*?', 'сколько стоит всё вместе?', 'how much does the whole lot cost?'],
    ],
    [
      'Za całość — за всё вместе. Чтобы уточнить цену за одну вещь из набора, спросите Ile za sztukę? Или назовите вещь, например Ile za sam stół?',
      'Za całość means for everything together. To ask about one item, use Ile za sztukę? or name it, for example Ile za sam stół?',
    ]
  ),
  'czy są jakieś wady': page(
    [
      'Chcesz wiedzieć, czy coś jest uszkodzone albo nie działa tak, jak powinno.',
      'Так уточняют, есть ли у вещи повреждения или неисправности.',
      'You want to know whether anything is damaged or doesn’t work properly.',
    ],
    [
      [
        '*czy są jakieś wady* poza tą rysą?',
        'есть ли дефекты, кроме этой царапины?',
        'are there any faults apart from that scratch?',
      ],
      [
        '*czy są jakieś wady* materiału?',
        'есть ли дефекты ткани?',
        'are there any flaws in the fabric?',
      ],
      ['*czy są jakieś wady* ukryte?', 'есть ли скрытые дефекты?', 'are there any hidden faults?'],
      [
        '*czy są jakieś wady* lakieru?',
        'есть ли дефекты покрытия?',
        'are there any flaws in the paintwork?',
      ],
    ],
    [
      [
        '– *Czy są jakieś wady*? – Brakuje jednego guzika przy rękawie.',
        '– Есть какие-нибудь дефекты? – На рукаве не хватает одной пуговицы.',
        '– Are there any faults? – There’s a button missing on the sleeve.',
      ],
      [
        'Telefon jest dość tani. *Czy są jakieś wady*, o których powinnam wiedzieć?',
        'Телефон довольно дешёвый. Есть какие-нибудь недостатки, о которых мне стоит знать?',
        'The phone’s quite cheap. Are there any issues I should know about?',
      ],
      [
        '– A poza pękniętym uchwytem *są jakieś wady*? – Nie, reszta jest cała.',
        '– А кроме треснувшей ручки есть дефекты? – Нет, остальное целое.',
        '– Apart from the cracked handle, are there any other faults? – No, the rest is intact.',
      ],
    ],
    [
      ['*czy ma jakieś wady*?', 'есть ли у вещи какие-то недостатки?', 'does it have any faults?'],
      [
        '*czy są jeszcze jakieś wady*?',
        'есть ещё какие-нибудь дефекты?',
        'are there any other faults?',
      ],
    ],
    [
      'В объявлении wada означает изъян вещи. Если интересуют только следы носки, можно спросить Czy widać ślady noszenia?',
      'In a listing wada means a flaw in the item. For signs of wear on clothing, ask Czy widać ślady noszenia?',
    ]
  ),
  'cena do negocjacji': page(
    [
      'Sprzedający podaje kwotę, ale można zaproponować inną.',
      'Продавец указал цену и готов обсудить другую сумму.',
      'The seller has named a price and is open to other offers.',
    ],
    [
      ['*cena do negocjacji* na miejscu', 'торг при встрече', 'price negotiable in person'],
      [
        '*cena do negocjacji* przy zakupie obu',
        'если берёте обе вещи, возможен торг',
        'open to offers if you buy both',
      ],
      [
        '*cena do negocjacji* w granicach rozsądku',
        'разумный торг уместен',
        'open to reasonable offers',
      ],
      ['*cena do niewielkiej negocjacji*', 'возможен небольшой торг', 'slightly negotiable'],
    ],
    [
      [
        '– Czy *cena jest do negocjacji*? – A ile może pan dać?',
        '– Цена обсуждается? – А сколько вы можете предложить?',
        '– Is the price negotiable? – How much could you offer?',
      ],
      [
        'Sprzedam gitarę z futerałem. *Cena do negocjacji* po obejrzeniu instrumentu.',
        'Продам гитару с футляром. Торг после осмотра инструмента.',
        'Selling a guitar with a case. Open to offers once you’ve seen the instrument.',
      ],
      [
        '– W opisie jest „*cena do negocjacji*”. Może trzysta? – Za trzysta pięćdziesiąt oddam.',
        '– В описании написано «торг уместен». Может, триста? – За триста пятьдесят отдам.',
        '– The listing says “open to offers”. How about three hundred? – I’ll let it go for three fifty.',
      ],
    ],
    [
      ['czy *cena do negocjacji*?', 'торг возможен?', 'is the price negotiable?'],
      ['*cena do uzgodnienia*', 'цену можно обсудить', 'price to be agreed'],
    ],
    [
      '«Можно дешевле?» по-польски будет Można taniej? В первом сообщении мягче звучит Dzień dobry, czy cena jest do negocjacji?',
      'Można taniej? means “Can you go lower?” A gentler opening is Dzień dobry, czy cena jest do negocjacji?',
    ]
  ),
  'mogę prosić o wymiary': page(
    [
      'Prosisz o konkretne liczby, na przykład długość i szerokość rzeczy.',
      'Так просят указать точные размеры вещи, например длину и ширину.',
      'You’re asking for actual measurements, such as length and width.',
    ],
    [
      [
        '*mogę prosić o wymiary* szafy?',
        'можно узнать размеры шкафа?',
        'could I have the measurements of the wardrobe?',
      ],
      [
        '*mogę prosić o wymiary* w centymetrach?',
        'можно размеры в сантиметрах?',
        'could I have the measurements in centimetres?',
      ],
      [
        '*mogę prosić o wymiary* po złożeniu?',
        'можно узнать размеры в сложенном виде?',
        'could I get the folded dimensions?',
      ],
      [
        '*mogę prosić o wymiary* wewnętrzne?',
        'можно узнать внутренние размеры?',
        'could I have the internal measurements?',
      ],
    ],
    [
      [
        '– *Mogę prosić o wymiary* sukienki? – Proszę chwilę poczekać, szukam centymetra.',
        '– Можно узнать замеры платья? – Подождите минутку, ищу сантиметровую ленту.',
        '– Could I have the measurements of the dress? – Just a moment, I’m looking for my tape measure.',
      ],
      [
        'Mam małą windę. *Mogę prosić o wymiary* kanapy bez nóg?',
        'У меня маленький лифт. Можно узнать размеры дивана без ножек?',
        'My lift is small. Could I have the measurements of the sofa with the legs off?',
      ],
      [
        '– *Czy mogę prosić o wymiary* ramy? – Podać rozmiar zdjęcia czy całej ramy?',
        '– Можно узнать размеры рамы? – Указать размер фотографии или всей рамы?',
        '– Could I have the measurements of the frame? – Do you need the picture size or the whole frame?',
      ],
    ],
    [
      ['*poproszę o wymiary*', 'пришлите размеры, пожалуйста', 'the measurements, please'],
      [
        '*mogę prosić o dokładne wymiary*?',
        'можно узнать точные размеры?',
        'could I have the exact measurements?',
      ],
    ],
    [
      'Для одежды Jaki rozmiar? — «Какой размер по бирке?» В ответ на просьбу о wymiary ждут конкретных замеров, например длины рукава.',
      'For clothes, Jaki rozmiar? asks for the size on the label. Wymiary means actual measurements such as sleeve length.',
    ]
  ),
  'czy można zarezerwować': page(
    [
      'Pytasz, czy ktoś odłoży dla ciebie rzecz na pewien czas.',
      'Так спрашивают, можно ли на время отложить вещь для вас.',
      'You’re asking someone to hold the item for you for a while.',
    ],
    [
      [
        '*czy można zarezerwować* do wieczora?',
        'можно забронировать до вечера?',
        'could you hold it until this evening?',
      ],
      [
        '*czy można zarezerwować* na godzinę?',
        'можно отложить на час?',
        'could you hold it for an hour?',
      ],
      [
        '*czy można zarezerwować* oba bilety?',
        'можно забронировать оба билета?',
        'could I reserve both tickets?',
      ],
      [
        '*czy można zarezerwować* tę niebieską?',
        'можно отложить вот эту синюю?',
        'could I reserve the blue one?',
      ],
    ],
    [
      [
        '– *Czy można zarezerwować* krzesła do soboty? – Niestety, jutro się wyprowadzam.',
        '– Можно забронировать стулья до субботы? – К сожалению, я завтра съезжаю.',
        '– Could you hold the chairs until Saturday? – I’m afraid I’m moving out tomorrow.',
      ],
      [
        'Muszę najpierw zmierzyć ścianę. *Czy można zarezerwować* półkę na chwilę?',
        'Мне нужно сначала измерить стену. Можно ненадолго отложить полку?',
        'I need to measure the wall first. Could you hold the shelf for a little while?',
      ],
      [
        '– *Czy mogę zarezerwować* ten zestaw? – Tak, odłożę go dla pana.',
        '– Можно забронировать этот набор? – Да, отложу его для вас.',
        '– Could I reserve this set? – Yes, I’ll put it aside for you.',
      ],
    ],
    [
      [
        '*można zarezerwować* do rana?',
        'можно отложить до утра?',
        'could you hold it until the morning?',
      ],
      ['*czy można to zarezerwować*?', 'можно это забронировать?', 'could I reserve it?'],
    ],
    [
      'Do jutra значит «до завтра», а na jutro — «на завтра». В переписке о вещи чаще указывают, до какого момента просят её отложить.',
      'Do jutra means “until tomorrow”. Na jutro means “for tomorrow”. For an item on sale, say how long you’d like it held for.',
    ]
  ),
  'to ja biorę': page(
    [
      'Decydujesz się na rzecz i chcesz ją kupić albo zabrać.',
      'Так дают понять, что решение принято и вещь берут.',
      'You’ve decided you want the item and are ready to take it.',
    ],
    [
      ['*to ja biorę* obie', 'тогда я беру обе', 'I’ll take both then'],
      [
        '*to ja biorę* ten większy',
        'тогда я возьму тот, что побольше',
        'I’ll take the bigger one then',
      ],
      ['*to ja biorę* cały zestaw', 'тогда я беру весь набор', 'I’ll take the whole set then'],
      [
        '*to ja biorę*, jeśli można',
        'тогда я возьму, если можно',
        'I’ll take it then, if that’s all right',
      ],
    ],
    [
      [
        '– Została już tylko zielona. – *To ja biorę*, taki kolor mi pasuje.',
        '– Осталась только зелёная. – Тогда я беру, мне подходит этот цвет.',
        '– Only the green one’s left. – I’ll take it then, that colour works for me.',
      ],
      [
        '– Kto chce dwa bilety na jutro? – *To ja biorę*! Mam akurat wolne.',
        '– Кто хочет два билета на завтра? – Тогда я беру! У меня как раз выходной.',
        '– Who wants two tickets for tomorrow? – I’ll take them! It’s my day off.',
      ],
      [
        'Jeśli cena jest za parę, *to ja biorę*.',
        'Если цена за пару, тогда я беру.',
        'If that’s the price for the pair, I’ll take them.',
      ],
    ],
    [
      ['dobra, *to biorę*', 'ладно, тогда беру', 'all right, I’ll take it'],
      ['*to ja wezmę*', 'тогда я возьму', 'I’ll take it then'],
    ],
    [
      'Короткое Biorę! часто встречается в комментариях под объявлением. Вежливый вариант в личном сообщении — Chętnie kupię ten zestaw.',
      'A quick Biorę! is common in comments under a listing. Chętnie kupię ten zestaw is a friendly way to express interest in a private message.',
    ]
  ),
  'kto pierwszy, ten lepszy': page(
    [
      'Rzecz dostanie osoba, która zgłosi się albo przyjdzie najszybciej.',
      'Вещь достанется тому, кто первым откликнется или придёт.',
      'The item goes to whoever gets in touch or turns up first.',
    ],
    [
      [
        'decyduje zasada „*kto pierwszy, ten lepszy*”',
        'действует правило «кто первый успел, тот и получил»',
        'it’s first come, first served',
      ],
      [
        '*kto pierwszy, ten lepszy*, bez rezerwacji',
        'кто первый успел, того и вещь, без брони',
        'first come, first served, no reservations',
      ],
      [
        'jak zawsze, *kto pierwszy, ten lepszy*',
        'как всегда, кто успел, тот и забрал',
        'first come, first served as usual',
      ],
      [
        'tym razem *kto pierwszy, ten lepszy*',
        'в этот раз достанется первому',
        'this time it’s first come, first served',
      ],
    ],
    [
      [
        '– Zostawisz mi jedną sadzonkę? – Tym razem *kto pierwszy, ten lepszy*.',
        '– Оставишь мне один саженец? – В этот раз кто успел, тот и забрал.',
        '– Could you save me one seedling? – It’s first come, first served this time.',
      ],
      [
        'Mamy trzy wolne miejsca na warsztatach. *Kto pierwszy, ten lepszy*!',
        'У нас три свободных места на мастер-классе. Кто первый успел, тот и попал!',
        'We have three places left on the workshop. First come, first served!',
      ],
      [
        '– Jak wybierasz chętnych? – Patrzę na godzinę komentarza. *Kto pierwszy, ten lepszy*.',
        '– Как выбираешь из желающих? – Смотрю на время комментария. Кто раньше написал, тому и отдам.',
        '– How do you pick someone? – I check when they commented. First come, first served.',
      ],
    ],
    [
      [
        'na zasadzie „*kto pierwszy, ten lepszy*”',
        'по принципу «кто первый успел, тот и получил»',
        'on a first come, first served basis',
      ],
      [
        'obowiązuje „*kto pierwszy, ten lepszy*”',
        'достанется тому, кто успеет первым',
        'it’s first come, first served',
      ],
    ],
    [
      'В группе это может быть первый комментарий или первый приезд. Чтобы уточнить, спросите Liczy się kolejność zgłoszeń czy odbioru?',
      '“First” may mean first to comment or first to turn up. To ask which, try Liczy się kolejność zgłoszeń czy odbioru?',
    ]
  ),
  'można prosić o więcej zdjęć': page(
    [
      'Chcesz zobaczyć rzecz z innej strony albo dokładniej obejrzeć jakiś szczegół.',
      'Так просят дополнительные фотографии, чтобы рассмотреть вещь с другой стороны или вблизи.',
      'You’re asking for extra photos to see another angle or a detail more clearly.',
    ],
    [
      [
        '*można prosić o więcej zdjęć* butów?',
        'можно ещё фотографии туфель?',
        'could I see more photos of the shoes?',
      ],
      [
        '*można prosić o więcej zdjęć* środka?',
        'можно ещё фото изнутри?',
        'could I see more pictures of the inside?',
      ],
      [
        '*można prosić o więcej zdjęć* w świetle dziennym?',
        'можно ещё фото при дневном свете?',
        'could I see more photos in daylight?',
      ],
      [
        '*można prosić o więcej zdjęć* tej rysy?',
        'можно ещё фото этой царапины?',
        'could I see more photos of that scratch?',
      ],
    ],
    [
      [
        '– *Można prosić o więcej zdjęć*? – Co pokazać? – Podeszwy i obcasy, jeśli można.',
        '– Можно ещё фотографии? – Что показать? – Подошвы и каблуки, если можно.',
        '– Could I see some more photos? – Of what? – The soles and heels, please.',
      ],
      [
        'Bardzo podoba mi się ta komoda. *Można prosić o więcej zdjęć* szuflad?',
        'Мне очень нравится этот комод. Можно ещё фотографии ящиков?',
        'I really like this chest of drawers. Could I see more pictures of the drawers?',
      ],
      [
        '– *Czy mogę prosić o więcej zdjęć*? – Właśnie dodałam dwa do ogłoszenia.',
        '– Можно ещё несколько фотографий? – Я как раз добавила две к объявлению.',
        '– Could I see some more photos? – I’ve just added two to the listing.',
      ],
    ],
    [
      ['*poproszę o więcej zdjęć*', 'пришлите ещё фото, пожалуйста', 'some more pictures, please'],
      [
        '*można prosić o dodatkowe zdjęcia*?',
        'можно дополнительные фотографии?',
        'could I see some extra pictures?',
      ],
    ],
    [
      'После więcej ставят форму zdjęć. Если нужен один снимок поближе, кратко спросите Można prosić o zbliżenie?',
      'Use zdjęć after więcej. For a single close-up, ask Można prosić o zbliżenie?',
    ]
  ),
  'czy jest możliwość wysyłki': page(
    [
      'Chcesz wiedzieć, czy sprzedający może wysłać rzecz zamiast czekać, aż ktoś ją odbierze.',
      'Так уточняют, готов ли продавец отправить вещь, если забрать её лично не получится.',
      'You want to know whether the seller can send the item to you so you don’t have to collect it.',
    ],
    [
      [
        '*czy jest możliwość wysyłki* kurierem?',
        'можно отправить курьером?',
        'can you send it by courier?',
      ],
      [
        '*czy jest możliwość wysyłki* pocztą?',
        'возможна отправка по почте?',
        'can you send it by post?',
      ],
      [
        '*czy jest możliwość wysyłki* do paczkomatu?',
        'можно отправить в постамат?',
        'can you send it to a parcel locker?',
      ],
      [
        '*czy jest możliwość wysyłki* za granicę?',
        'возможна отправка за границу?',
        'can you send it abroad?',
      ],
    ],
    [
      [
        '– *Czy jest możliwość wysyłki* do Krakowa? – Tak, jeśli pokryje pani koszt przesyłki.',
        '– Возможна отправка в Краков? – Да, если вы оплатите пересылку.',
        '– Could you send it to Kraków? – Yes, if you cover the postage.',
      ],
      [
        'Nie mam auta. *Czy jest możliwość wysyłki* tego fotelika kurierem?',
        'У меня нет машины. Можно отправить это детское кресло курьером?',
        'I don’t have a car. Could you send the child seat by courier?',
      ],
      [
        '– *Czy możliwa jest wysyłka* obu gier w jednej paczce? – Tak, zmieszczą się.',
        '– Можно отправить обе игры одной посылкой? – Да, они поместятся.',
        '– Can you send both games in one parcel? – Yes, they’ll fit.',
      ],
    ],
    [
      ['*jest możliwość wysyłki*?', 'есть возможность отправить?', 'is postage an option?'],
      ['*czy wysyłka jest możliwa*?', 'возможна ли пересылка?', 'is delivery available?'],
    ],
    [
      'Нейтральный вопрос незнакомому продавцу. Короткое Wysyła pan? или Wysyła pani? тоже подойдёт. О цене отдельно спрашивают Ile kosztuje wysyłka?',
      'A neutral question for a seller. Wysyła pan? or Wysyła pani? is shorter. For the cost, ask Ile kosztuje wysyłka?',
    ]
  ),
  'chętnie przygarnę': page(
    [
      'W rozmowie o rzeczach dajesz znać, że z przyjemnością weźmiesz coś, czego ktoś już nie potrzebuje.',
      'Дружелюбный отклик на предложение отдать ненужную вещь. Её с радостью заберут и найдут ей применение.',
      'A friendly way to say you’d love to take something someone no longer needs.',
    ],
    [
      [
        '*chętnie przygarnę* kwiatki',
        'с удовольствием заберу цветы',
        'I’d love to take the plants',
      ],
      [
        '*chętnie przygarnę* resztki włóczki',
        'с радостью возьму остатки пряжи',
        'I’d gladly take any leftover yarn',
      ],
      ['*chętnie przygarnę* oba', 'с удовольствием заберу оба', 'I’d happily take both'],
      [
        'jeśli zostały, *chętnie przygarnę*',
        'если остались, с радостью заберу',
        'I’d love to have them if there are any left',
      ],
    ],
    [
      [
        '– Komu oddać puzzle z mapą Polski? – *Chętnie przygarnę* do świetlicy!',
        '– Кому отдать пазл с картой Польши? – С удовольствием заберу для продлёнки!',
        '– Who’d like a jigsaw map of Poland? – I’d love it for the after-school club!',
      ],
      [
        'Jeśli komuś zostały kartony po przeprowadzce, *chętnie przygarnę* kilka.',
        'Если у кого-то после переезда остались коробки, с радостью заберу несколько.',
        'If anyone has boxes left over from moving, I’d gladly take a few.',
      ],
      [
        '– Oddam stary fotel. – *Chętnie przygarnę*! Mój kot też jest za.',
        '– Отдам старое кресло. – С удовольствием заберу! Мой кот тоже за.',
        '– I’m giving away an old armchair. – I’d love to give it a home! My cat agrees.',
      ],
    ],
    [
      ['*z chęcią przygarnę*', 'с радостью заберу', 'I’d gladly take it'],
      [
        '*chętnie przygarnę*, jeśli można',
        'если можно, с удовольствием заберу',
        'I’d love it, if that’s all right',
      ],
    ],
    [
      'Przygarnąć обычно значит «приютить». О чайнике или кресле это звучит тепло и немного шутливо. Для обычной покупки подойдёт Chętnie kupię.',
      'Przygarnąć usually means to take someone in. It’s affectionate and playful about a kettle or chair. For an ordinary purchase, try Chętnie kupię.',
    ]
  ),
  'do odbioru od zaraz': page(
    [
      'Rzecz jest już gotowa i można po nią przyjechać bez czekania.',
      'Вещь уже готова, и за ней можно приехать прямо сейчас.',
      'The item is ready and you can come and collect it straight away.',
    ],
    [
      [
        '*do odbioru od zaraz* na Mokotowie',
        'можно забрать прямо сейчас на Мокотуве',
        'ready to collect now in Mokotów',
      ],
      ['wszystko *do odbioru od zaraz*', 'всё уже можно забирать', 'all ready to collect now'],
      [
        '*do odbioru od zaraz* w sklepie',
        'можно забрать прямо сейчас в магазине',
        'ready to collect in store now',
      ],
      [
        'paczka *do odbioru od zaraz*',
        'посылку уже можно забрать',
        'parcel ready to collect straight away',
      ],
    ],
    [
      [
        '– Kiedy można przyjechać po stolik? – Jest *do odbioru od zaraz*.',
        '– Когда можно приехать за столиком? – Хоть сейчас.',
        '– When can I pick up the little table? – It’s ready to collect right now.',
      ],
      [
        'Regał już rozkręcony, *do odbioru od zaraz*. Zmieści się w aucie.',
        'Стеллаж уже разобран, можно забирать хоть сейчас. Он поместится в машину.',
        'The shelving unit is already dismantled and ready to collect. It’ll fit in a car.',
      ],
      [
        '– Buty miały być jutro. – Już są, *do odbioru od zaraz*!',
        '– Туфли должны были прийти завтра. – Они уже здесь, можно забирать прямо сейчас!',
        '– The shoes were due tomorrow. – They’re here and ready to collect now!',
      ],
    ],
    [
      [
        'gotowe *do odbioru od zaraz*',
        'уже готово, можно забрать',
        'ready for immediate collection',
      ],
      ['*do odbioru od razu*', 'можно забрать сразу', 'available to collect immediately'],
    ],
    [
      'Od zaraz означает «начиная с этого момента». Если нужно указать крайний срок, пишут, например, Do odbioru do piątku — «Забрать до пятницы».',
      'Od zaraz means “from now on”. A collection deadline takes do, for example Do odbioru do piątku means “Collect by Friday”.',
    ]
  ),
  'wysyłka w cenie': page(
    [
      'Podana kwota obejmuje już koszt wysłania rzeczy.',
      'В указанную сумму уже входит стоимость пересылки.',
      'The price shown already covers the cost of sending the item.',
    ],
    [
      [
        '*wysyłka w cenie* zestawu',
        'пересылка входит в цену набора',
        'postage included in the price of the set',
      ],
      [
        '*wysyłka w cenie* przy zakupie dwóch sztuk',
        'при покупке двух штук пересылка включена в цену',
        'postage included if you buy two',
      ],
      [
        '*wysyłka w cenie* na terenie Polski',
        'пересылка по Польше включена в цену',
        'postage within Poland included',
      ],
      [
        '*wysyłka w cenie* czy osobno?',
        'пересылка входит в цену или оплачивается отдельно?',
        'is postage included or extra?',
      ],
    ],
    [
      [
        '– To już z przesyłką? – Tak, *wysyłka w cenie*.',
        '– Это уже с пересылкой? – Да, пересылка входит в цену.',
        '– Is that including postage? – Yes, postage is included.',
      ],
      [
        'Cała seria kosztuje sto złotych. *Wysyłka w cenie*, jeśli weźmiesz wszystkie części.',
        'Вся серия стоит сто злотых. Если возьмёшь все части, пересылка включена в цену.',
        'The whole series costs a hundred złoty. Postage is included if you take every volume.',
      ],
      [
        '– *Wysyłka w cenie*? – Do paczkomatu tak, za kuriera trzeba dopłacić.',
        '– Пересылка включена в цену? – В постамат да, за курьера нужно доплатить.',
        '– Is postage included? – To a locker, yes. Courier delivery costs extra.',
      ],
    ],
    [
      ['*wysyłka jest w cenie*', 'пересылка уже входит в стоимость', 'postage is included'],
      ['*przesyłka w cenie*', 'пересылка включена в цену', 'postage included'],
    ],
    [
      'Вопрос Wysyłka w cenie? уточняет, надо ли доплачивать. Отдельная строка Cena + wysyłka означает, что пересылку прибавят к цене.',
      'Wysyłka w cenie? asks whether postage is included. Cena + wysyłka means the postage is added to the price.',
    ]
  ),
  'ustawiam się w kolejce': page(
    [
      'Ktoś zgłosił się wcześniej. Piszesz, że też chcesz tę rzecz, jeśli poprzednia osoba się rozmyśli.',
      'Так в комментариях занимают очередь на случай, если предыдущий желающий откажется от вещи.',
      'Someone got there first. You’d like a turn if the person ahead of you changes their mind.',
    ],
    [
      ['też *ustawiam się w kolejce*', 'я тоже встаю в очередь', 'I’ll join the queue too'],
      [
        '*ustawiam się w kolejce* po książki',
        'встану в очередь за книгами',
        'I’ll join the queue for the books',
      ],
      ['*ustawiam się w kolejce* za Anią', 'встану в очередь за Аней', 'I’ll go after Ania'],
      [
        '*ustawiam się w kolejce*, gdyby coś się zmieniło',
        'встану в очередь на случай, если что-то изменится',
        'I’ll join the queue in case anything changes',
      ],
    ],
    [
      [
        '– Mam już dwie chętne osoby. – To *ustawiam się w kolejce* jako trzecia.',
        '– Уже есть двое желающих. – Тогда я встаю в очередь третьей.',
        '– Two people have already asked for it. – I’ll be third in the queue then.',
      ],
      [
        '*Ustawiam się w kolejce* po lampkę, gdyby nikt się po nią nie zgłosił.',
        'Встану в очередь за лампой на случай, если за ней никто не придёт.',
        'I’d like to be next in line for the lamp in case no one comes for it.',
      ],
      [
        '– Krzesełko jest zarezerwowane do jutra. – Jasne, *ustawiam się w kolejce*.',
        '– Стульчик в брони до завтра. – Понятно, тогда встану в очередь.',
        '– The little chair is reserved until tomorrow. – No problem, I’ll join the queue.',
      ],
    ],
    [
      ['*ustawię się w kolejce*', 'займу очередь', 'I’ll get in line'],
      [
        'jeśli można, *ustawiam się w kolejce*',
        'если можно, встану в очередь',
        'if that’s OK, I’ll join the queue',
      ],
    ],
    [
      'В группе это заявка в комментариях. Короче звучит Jestem następna или Jestem następny — «Я следующая» или «Я следующий».',
      'In a group it’s a way of putting your name down in the comments. Jestem następna or Jestem następny is a shorter “I’m next”.',
    ]
  ),
  'gdzie można odebrać': page(
    [
      'Pytasz o miejsce, do którego trzeba przyjść po rzecz.',
      'Так спрашивают, куда прийти за вещью.',
      'You’re asking where to go to pick the item up.',
    ],
    [
      [
        '*gdzie można odebrać* paczkę?',
        'где можно забрать посылку?',
        'where can I collect the parcel?',
      ],
      [
        '*gdzie można odebrać* klucze?',
        'где можно забрать ключи?',
        'where can I pick up the keys?',
      ],
      [
        'a *gdzie można odebrać* resztę?',
        'а где можно забрать остальное?',
        'and where can I collect the rest?',
      ],
      [
        '*gdzie dokładnie można odebrać*?',
        'где именно можно забрать?',
        'where exactly can I collect it?',
      ],
    ],
    [
      [
        '– *Gdzie można odebrać* stół? – W Poznaniu, niedaleko dworca.',
        '– Где можно забрать стол? – В Познани, недалеко от вокзала.',
        '– Where can I collect the table? – In Poznań, near the station.',
      ],
      [
        'Dzień dobry, *gdzie można odebrać* zamówione zdjęcia?',
        'Здравствуйте, где можно забрать заказанные фотографии?',
        'Hello, where can I pick up the photos I ordered?',
      ],
      [
        '– *Gdzie mogę odebrać* rower? – Przy wejściu do garażu. Zaraz zejdę.',
        '– Где я могу забрать велосипед? – У въезда в гараж. Я сейчас спущусь.',
        '– Where can I collect the bike? – By the garage entrance. I’ll be right down.',
      ],
    ],
    [
      ['*gdzie można to odebrać*?', 'где это можно забрать?', 'where can I pick it up?'],
      [
        '*gdzie można odebrać* osobiście?',
        'где можно забрать лично?',
        'where can I collect it in person?',
      ],
    ],
    [
      'Gdzie? — «где?», Kiedy? — «когда?». Обе детали можно уточнить одной фразой Gdzie i kiedy można odebrać?',
      'Gdzie? asks where and Kiedy? asks when. For both, try Gdzie i kiedy można odebrać?',
    ]
  ),
  'proszę o adres': page(
    [
      'Prosisz drugą osobę, żeby napisała dokładnie, dokąd masz przyjechać lub coś wysłać.',
      'Так просят прислать точный адрес для встречи или отправки посылки.',
      'You’re asking for the exact address to go to or send something to.',
    ],
    [
      [
        '*proszę o adres* odbioru',
        'пришлите адрес самовывоза, пожалуйста',
        'please send the collection address',
      ],
      [
        '*proszę o adres* do wysyłki',
        'пришлите адрес для отправки, пожалуйста',
        'please send the delivery address',
      ],
      [
        '*proszę o adres* z kodem pocztowym',
        'пришлите адрес с почтовым индексом',
        'please send the address including the postcode',
      ],
      [
        '*proszę o adres* w wiadomości prywatnej',
        'пришлите адрес в личном сообщении',
        'please send the address in a private message',
      ],
    ],
    [
      [
        '– Pasuje mi środa. *Proszę o adres*. – Wyślę po południu.',
        '– Мне подходит среда. Пришлите адрес, пожалуйста. – Пришлю после обеда.',
        '– Wednesday suits me. Please send me the address. – I’ll send it this afternoon.',
      ],
      [
        'Mam już pudełko na talerze. *Proszę o adres* do wysyłki.',
        'У меня уже есть коробка для тарелок. Пришлите адрес для отправки.',
        'I’ve got a box for the plates now. Please send me the delivery address.',
      ],
      [
        '– *Poproszę o adres* i numer klatki. – Już wysyłam, dorzucę też zdjęcie wejścia.',
        '– Пришлите, пожалуйста, адрес и номер подъезда. – Уже отправляю, добавлю и фото входа.',
        '– Could I have the address and entrance number? – Sending them now. I’ll add a photo of the entrance too.',
      ],
    ],
    [
      [
        '*proszę o dokładny adres*',
        'пришлите точный адрес, пожалуйста',
        'please send the full address',
      ],
      [
        '*poproszę o adres* na priv',
        'пришлите адрес в личку, пожалуйста',
        'please message me the address privately',
      ],
    ],
    [
      'Proszę o adres — нейтральная просьба. Выражение na priv значит «в личку». В более официальной переписке пишут w wiadomości prywatnej.',
      'Proszę o adres is a neutral request. Na priv means “by private message”. In a more formal exchange, use w wiadomości prywatnej.',
    ]
  ),
  'już nieaktualne': page(
    [
      'Dajesz znać, że ogłoszenie lub prośba nie są już aktualne.',
      'Так сообщают, что объявление или просьба уже неактуальны.',
      'You’re saying a listing or request is no longer current.',
    ],
    [
      [
        'niestety, *już nieaktualne*',
        'к сожалению, уже неактуально',
        'sorry, it’s no longer available',
      ],
      [
        'ogłoszenie *już nieaktualne*',
        'объявление уже неактуально',
        'the listing is no longer current',
      ],
      ['dziękuję, *już nieaktualne*', 'спасибо, уже неактуально', 'thanks, it’s gone now'],
      ['*już nieaktualne*, odebrane', 'уже неактуально, забрали', 'no longer available, collected'],
    ],
    [
      [
        '– Można jeszcze kupić bilety? – Przykro mi, *już nieaktualne*.',
        '– Билеты ещё можно купить? – Мне жаль, уже неактуально.',
        '– Can I still buy the tickets? – Sorry, they’re no longer available.',
      ],
      [
        'Sąsiedzi, *już nieaktualne*! Szafka ma nowy dom, dzięki za wiadomości.',
        'Соседи, уже неактуально! Шкафчик нашёл новый дом, спасибо за сообщения.',
        'Neighbours, it’s gone now! The cabinet has a new home. Thanks for your messages.',
      ],
      [
        '– Nadal szukasz biurka? – Nie, *już nieaktualne*, wczoraj znalazłam.',
        '– Всё ещё ищешь письменный стол? – Нет, уже неактуально, вчера нашла.',
        '– Still looking for a desk? – No, I’m sorted now. I found one yesterday.',
      ],
    ],
    [
      ['*już nieaktualne*, sprzedane', 'уже неактуально, продано', 'no longer available, sold'],
      ['*już poszło*', 'уже забрали', 'it’s gone'],
    ],
    [
      'Форма nieaktualne относится к слову ogłoszenie. С oferta пишут Oferta jest już nieaktualna. Разговорное Już poszło значит «Уже забрали».',
      'Nieaktualne agrees with ogłoszenie. With oferta, write Oferta jest już nieaktualna. The informal Już poszło means “It’s gone”.',
    ]
  ),
};
