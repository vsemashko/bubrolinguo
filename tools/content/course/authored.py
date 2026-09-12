"""Original authoring source. Export only against a matching app contract.

No runtime generation, network calls, or third-party dependencies.
"""


def bi(en, ru):
    return {"en": en, "ru": ru}


def choice(en, ru, options, correct, why_en, why_ru, objective):
    return dict(kind="choice", prompt=bi(en, ru), options=options,
                correct=correct, explanation=bi(why_en, why_ru), objective=objective)


def typed(en, ru, answer, why_en, why_ru, objective, variants=()):
    return dict(kind="typed", prompt=bi(en, ru), answer=answer,
                variants=list(variants), explanation=bi(why_en, why_ru), objective=objective)


def blank(en, ru, sentence, answer, why_en, why_ru, objective):
    return dict(kind="fill_blank", prompt=bi(en, ru), sentence=sentence,
                answer=answer, variants=[], explanation=bi(why_en, why_ru), objective=objective)


def match(pairs, objective):
    return dict(kind="matching", prompt=bi("Match each Polish phrase to its meaning.",
                "Соедините каждую польскую фразу с её значением."),
                pairs=[dict(pl=p, meaning=bi(e, r)) for p, e, r in pairs],
                explanation=bi("Compare the whole phrase with each meaning.",
                               "Сопоставьте всю фразу с каждым значением."), objective=objective)


def listen(script, answer, objective, variants=()):
    return dict(kind="listening", prompt=bi("Listen and type the Polish words you hear.",
                "Послушайте и напишите услышанные польские слова."),
                script=script, answer=answer, variants=list(variants),
                explanation=bi("Listen again and compare your answer with the transcript.",
                               "Послушайте ещё раз и сравните свой ответ с текстом записи."), objective=objective)


GREET = "greet-register"
NAME = "introduce-name"
ASK = "ask-name"
POLITE = "courtesy"
WELL = "wellbeing"
FROM = "origin-residence"
REPAIR = "repair-exchange"
CAFE = "cafe-exchange"
INTEGRATE = "integrate-exchange"

# Options are intentionally authored semantic/register/form confusions, not random words.
# Correct indexes belong only to this private authoring source; export assigns stable IDs.
LESSONS = [
 dict(title=bi("Hello and goodbye", "Приветствие и прощание"), objective=GREET,
 support=bi("Dzień dobry = a polite daytime hello. Cześć = hi/bye among people on informal terms. Do widzenia = polite goodbye. Dobry wieczór = good evening; dobranoc = good night before sleep.",
 "Dzień dobry — вежливое дневное приветствие. Cześć — привет/пока при общении на ты. Do widzenia — вежливое прощание. Dobry wieczór — добрый вечер; dobranoc — спокойной ночи перед сном."), items=[
 choice("Greet a new adult neighbour during the day.", "Поздоровайтесь днём с новым взрослым соседом.", ["Dzień dobry!", "Do widzenia!", "Dobranoc!", "Dziękuję!"], 0, "Dzień dobry is a polite daytime greeting.", "Dzień dobry — вежливое дневное приветствие.", GREET),
 match([("Dzień dobry!", "Hello (polite, daytime)", "Здравствуйте (днём)"), ("Do widzenia!", "Goodbye (polite)", "До свидания"), ("Cześć!", "Hi / bye (informal)", "Привет / пока")], GREET),
 choice("You meet a neighbour in the evening. Choose the greeting.", "Вы встречаете соседа вечером. Выберите приветствие.", ["Dobranoc!", "Dobry wieczór!", "Do widzenia!", "Dziękuję!"], 1, "Dobry wieczór greets someone in the evening; dobranoc is a good-night wish.", "Dobry wieczór — вечернее приветствие; dobranoc — пожелание спокойной ночи.", GREET),
 blank("Complete the polite daytime greeting.", "Дополните вежливое дневное приветствие.", "Dzień ___.", "dobry", "The phrase is dzień dobry.", "Устойчивое приветствие: dzień dobry.", GREET),
 listen("Dzień dobry!", "Dzień dobry!", GREET),
 typed("Write the polite goodbye: ‘Goodbye.’", "Напишите вежливое прощание: «До свидания». ", "Do widzenia!", "Use do widzenia when leaving.", "При прощании используйте do widzenia.", GREET),
 choice("Your friend says ‘Cześć!’ on arrival. What fits?", "Друг при встрече говорит «Cześć!». Что подходит в ответ?", ["Dobranoc!", "Do widzenia!", "Cześć!", "Przepraszam!"], 2, "Cześć also works as a friendly reply to a greeting.", "Cześć подходит и для ответного дружеского приветствия.", GREET),
 typed("Write ‘Good evening.’", "Напишите «Добрый вечер». ", "Dobry wieczór!", "Keep wieczór with ó in the model spelling.", "В образце слова wieczór пишется ó.", GREET),
 ]),
 dict(title=bi("Say your name", "Представьтесь"), objective=NAME,
 support=bi("Mam na imię… introduces your first name. Nazywam się… introduces your name (often full name). Jestem… can introduce you too. Use the phrase requested in each practice item.",
 "Mam na imię… — меня зовут (имя). Nazywam się… — меня зовут (часто имя и фамилия). Jestem… тоже подходит для представления. В задании используйте указанную фразу."), items=[
 choice("Which phrase says ‘My first name is Anna’?", "Какая фраза означает «Меня зовут Анна» (имя)?", ["Mam na imię Anna.", "Mam na imię kawa.", "Do widzenia, Anna!", "Dzień dobry, Anna!"], 0, "Mam na imię introduces a first name.", "Mam na imię используется, чтобы назвать своё имя.", NAME),
 blank("Anna introduces herself. Complete the phrase.", "Анна представляется. Дополните фразу.", "Mam na ___ Anna.", "imię", "The fixed phrase is mam na imię.", "Устойчивая фраза: mam na imię.", NAME),
 match([("Mam na imię Anna.", "My first name is Anna.", "Меня зовут Анна."), ("Nazywam się Jan Nowak.", "My name is Jan Nowak.", "Меня зовут Ян Новак."), ("Jestem Anna.", "I am Anna.", "Я Анна.")], NAME),
 listen("Mam na imię Anna.", "Mam na imię Anna.", NAME),
 typed("Introduce yourself as Jan. Use ‘Mam na imię…’. (Fictional role.)", "Представьтесь Яном. Используйте «Mam na imię…». (Вымышленная роль.)", "Mam na imię Jan.", "Names remain in their naming form here.", "Имя здесь остаётся в исходной форме.", NAME),
 blank("Complete Jan Nowak's introduction.", "Дополните представление Яна Новака.", "Nazywam ___ Jan Nowak.", "się", "Nazywam się needs się.", "В выражении nazywam się нужно się.", NAME),
 choice("Anna introduces herself with ‘Jestem…’. Choose her sentence.", "Анна представляется с помощью «Jestem…». Выберите её фразу.", ["Jesteś Anna.", "Jestem Anna.", "Jestem imię.", "Do widzenia, Anna!"], 1, "Jestem means I am; jesteś means you are.", "Jestem — форма первого лица (я); jesteś — второго (ты). В русском языке связка в настоящем времени обычно опускается.", NAME),
 typed("Say ‘My name is Jan Nowak.’ Use ‘Nazywam się…’.", "Скажите «Меня зовут Ян Новак». Используйте «Nazywam się…».", "Nazywam się Jan Nowak.", "Keep się in this expression.", "Не пропускайте się в этом выражении.", NAME),
 ]),
 dict(title=bi("Ask a name", "Спросите, как зовут собеседника"), objective=ASK,
 support=bi("Jak masz na imię? = What is your first name? Use it with someone you address informally. Miło mi = Nice to meet you. A ty? = And you? Formal name questions come in a later topic.",
 "Jak masz na imię? — Как тебя зовут? Используйте при общении на ты. Miło mi — Очень приятно. A ty? — А ты? Вопросы об имени при обращении на вы появятся в одной из следующих тем."), items=[
 choice("Ask a new classmate their first name informally.", "Спросите имя нового одногруппника на ты.", ["Mam na imię Anna.", "Jak masz na imię?", "Do widzenia!", "Dziękuję!"], 1, "Jak masz na imię? asks a first name.", "Jak masz na imię? — вопрос об имени.", ASK),
 blank("Complete ‘What is your first name?’ (informal).", "Дополните «Как тебя зовут?».", "Jak ___ na imię?", "masz", "Use masz for you; mam is for I.", "Masz — форма для ты; mam — для я.", ASK),
 match([("Jak masz na imię?", "What is your first name? (informal)", "Как тебя зовут?"), ("Miło mi.", "Nice to meet you.", "Очень приятно."), ("A ty?", "And you? (informal)", "А ты?")], ASK),
 listen("Jak masz na imię?", "Jak masz na imię?", ASK),
 choice("‘Jak masz na imię?’ — Reply as Anna.", "«Jak masz na imię?» — Ответьте от имени Анны.", ["Do widzenia!", "Mam na imię Anna.", "Dobry wieczór!", "Jak masz na imię?"], 1, "Answer the name question with your name.", "На вопрос об имени ответьте своим именем.", ASK),
 typed("Write ‘Nice to meet you.’ Use the short phrase ‘Miło…’.", "Напишите «Очень приятно». Используйте короткую фразу «Miło…».", "Miło mi.", "Miło mi is the short polite response to an introduction.", "Miło mi — короткая вежливая реакция на знакомство.", ASK),
 blank("Ask the question back: ‘And you?’ (informal).", "Задайте встречный вопрос «А ты?».", "A ___?", "ty", "Ty is the informal singular you.", "Ty — обращение ты к одному человеку.", ASK),
 typed("Ask ‘What is your first name?’ informally. Use ‘Jak masz…’.", "Спросите «Как тебя зовут?». Используйте «Jak masz…».", "Jak masz na imię?", "Keep na in jak masz na imię.", "Не пропускайте na в jak masz na imię.", ASK),
 ]),
 dict(title=bi("Small courtesies", "Вежливые слова"), objective=POLITE,
 support=bi("Dziękuję = thank you. Proszę can mean please, you're welcome, or here you are when handing something over; the situation tells you which. Przepraszam = excuse me / sorry. Tak = yes; nie = no.",
 "Dziękuję — спасибо. Proszę может означать пожалуйста в просьбе, в ответ на благодарность или при передаче предмета; значение зависит от ситуации. Przepraszam — извините. Tak — да; nie — нет."), items=[
 choice("Someone helps you. Thank them.", "Вам помогли. Поблагодарите.", ["Dziękuję!", "Dobranoc!", "Nie!", "Jak masz na imię?"], 0, "Dziękuję expresses thanks.", "Dziękuję выражает благодарность.", POLITE),
 match([("Dziękuję.", "Thank you.", "Спасибо."), ("Przepraszam.", "Excuse me / sorry.", "Извините."), ("Proszę.", "Please / you're welcome.", "Пожалуйста.")], POLITE),
 blank("Complete the thanks.", "Дополните благодарность.", "___ bardzo!", "Dziękuję", "Dziękuję bardzo means thank you very much.", "Dziękuję bardzo — большое спасибо.", POLITE),
 listen("Dziękuję bardzo.", "Dziękuję bardzo.", POLITE),
 choice("You accidentally bump into someone. What fits?", "Вы случайно задели человека. Что подходит?", ["Dobry wieczór!", "Przepraszam!", "Mam na imię Jan.", "Tak!"], 1, "Przepraszam can apologize for a small mistake.", "Przepraszam подходит для извинения за небольшую оплошность.", POLITE),
 typed("Write a neutral, one-word ‘Thank you’ to an adult stranger.", "Напишите нейтральное «Спасибо» одним словом для незнакомого взрослого.", "Dziękuję.", "The model spelling has ę and ę.", "В образце слова dziękuję две буквы ę.", POLITE),
 match([("Tak.", "Yes.", "Да."), ("Nie.", "No.", "Нет."), ("Dziękuję bardzo.", "Thank you very much.", "Большое спасибо.")], POLITE),
 choice("You hand someone a cup. They say ‘Dziękuję’. Choose ‘You're welcome’.", "Вы подали человеку чашку. Он говорит «Dziękuję». Выберите «Пожалуйста» в ответ.", ["Proszę.", "Dobranoc.", "Przepraszam.", "Nie."], 0, "Here proszę responds to thanks.", "Здесь proszę — ответ на благодарность.", POLITE),
 ]),
 dict(title=bi("How are you?", "Как дела?"), objective=WELL,
 support=bi("Co słychać? = How are things? Dobrze = well; świetnie = great; tak sobie = so-so. A u ciebie? = And how about you? These are informal exchanges.",
 "Co słychać? — Как дела? Dobrze — хорошо; świetnie — отлично; tak sobie — так себе. A u ciebie? — А у тебя? Это общение на ты."), items=[
 choice("Ask a friend how things are.", "Спросите друга, как дела.", ["Jak masz na imię?", "Co słychać?", "Dobranoc!", "Mam na imię Anna."], 1, "Co słychać? asks how things are.", "Co słychać? — вопрос о том, как дела.", WELL),
 match([("Dobrze.", "Well.", "Хорошо."), ("Świetnie!", "Great!", "Отлично!"), ("Tak sobie.", "So-so.", "Так себе.")], WELL),
 blank("Complete ‘How are things?’", "Дополните «Как дела?».", "Co ___?", "słychać", "The expression is co słychać.", "Устойчивое выражение: co słychać.", WELL),
 listen("Dobrze, dziękuję.", "Dobrze, dziękuję.", WELL, ["Dobrze dziękuję."]),
 choice("‘Co słychać?’ — Choose the response meaning ‘So-so’.", "«Co słychać?» — Выберите ответ «Так себе».", ["Świetnie!", "Tak sobie.", "Do widzenia!", "Miło mi."], 1, "Tak sobie is a neutral answer when things are only okay.", "Tak sobie — нейтральный ответ, когда дела не особенно хороши.", WELL),
 typed("Ask ‘And how about you?’ Use ‘A u…’ informally.", "Спросите «А у тебя?». Используйте «A u…».", "A u ciebie?", "After u use ciebie here, not ty.", "После u здесь нужна форма ciebie, а не ty.", WELL),
 blank("Complete the response: ‘Well, thank you.’", "Дополните ответ «Хорошо, спасибо».", "Dobrze, ___.", "dziękuję", "Dziękuję adds thanks to the reply.", "Dziękuję добавляет благодарность к ответу.", WELL),
 typed("Write the two-word question ‘How are things?’", "Напишите вопрос из двух слов «Как дела?».", "Co słychać?", "The model spelling uses ł and ć.", "В образце słychać есть ł и ć.", WELL),
 ]),
 dict(title=bi("Where are you from?", "Откуда ты?"), objective=FROM,
 support=bi("Skąd jesteś? = Where are you from? (informal). Jestem z Polski = I am from Poland. Mieszkam w Warszawie = I live in Warsaw. Learn these as useful chunks: Polska → z Polski; Warszawa → w Warszawie. Full case patterns come later.",
 "Skąd jesteś? — Откуда ты? Jestem z Polski — Я из Польши. Mieszkam w Warszawie — Я живу в Варшаве. Учите как готовые сочетания: Polska → z Polski; Warszawa → w Warszawie. Полные модели падежей появятся позже."), items=[
 choice("Ask a classmate where they are from.", "Спросите одногруппника, откуда он или она.", ["Co słychać?", "Skąd jesteś?", "Jak masz na imię?", "Miło mi."], 1, "Skąd asks where from, not what name.", "Skąd спрашивает откуда, а не как зовут.", FROM),
 match([("Jestem z Polski.", "I am from Poland.", "Я из Польши."), ("Mieszkam w Warszawie.", "I live in Warsaw.", "Я живу в Варшаве."), ("Skąd jesteś?", "Where are you from? (informal)", "Откуда ты?")], FROM),
 blank("Say you are from Poland.", "Скажите, что вы из Польши.", "Jestem z ___.", "Polski", "After z meaning from, Polska becomes Polski.", "После z в значении из форма Polska меняется на Polski.", FROM),
 listen("Jestem z Polski.", "Jestem z Polski.", FROM),
 choice("Choose the correctly formed sentence ‘I live in Warsaw’.", "Выберите правильно построенную фразу «Я живу в Варшаве».", ["Mieszkam w Warszawa.", "Mieszkam z Warszawie.", "Mieszkam w Warszawie.", "Jestem z Polski."], 2, "Use w Warszawie for location; z Polski describes origin.", "W Warszawie указывает место проживания; z Polski — происхождение.", FROM),
 typed("Write ‘I am from Poland.’ Use ‘Jestem…’.", "Напишите «Я из Польши». Используйте «Jestem…».", "Jestem z Polski.", "Use Polski after z in this phrase.", "В этой фразе после z нужна форма Polski.", FROM, ["Ja jestem z Polski."]),
 blank("Complete ‘I live in Warsaw.’", "Дополните «Я живу в Варшаве».", "Mieszkam w ___.", "Warszawie", "Learn w Warszawie as one useful chunk for now.", "Пока запомните w Warszawie как готовое сочетание.", FROM),
 typed("Ask ‘Where are you from?’ informally. Use ‘Skąd…’.", "Спросите «Откуда ты?». Используйте «Skąd…».", "Skąd jesteś?", "Jesteś is the you-form, while jestem is the I-form.", "Jesteś — форма для ты, а jestem — для я.", FROM, ["Skąd ty jesteś?"]),
 ]),
 dict(title=bi("Ask for another try", "Попросите повторить"), objective=REPAIR,
 support=bi("Nie rozumiem = I don't understand. Proszę powtórzyć = Please repeat. Proszę mówić wolniej = Please speak more slowly. These polite request chunks work without choosing pan/pani yet.",
 "Nie rozumiem — Я не понимаю. Proszę powtórzyć — Повторите, пожалуйста. Proszę mówić wolniej — Говорите, пожалуйста, медленнее. Эти вежливые просьбы пока не требуют выбора pan/pani."), items=[
 choice("You did not understand. Choose the honest response.", "Вы не поняли. Выберите соответствующую фразу.", ["Rozumiem.", "Nie rozumiem.", "Świetnie!", "Miło mi."], 1, "Nie makes rozumiem negative.", "Nie образует отрицание с rozumiem.", REPAIR),
 match([("Nie rozumiem.", "I don't understand.", "Я не понимаю."), ("Proszę powtórzyć.", "Please repeat.", "Повторите, пожалуйста."), ("Proszę mówić wolniej.", "Please speak more slowly.", "Говорите, пожалуйста, медленнее.")], REPAIR),
 blank("Politely ask someone to repeat.", "Вежливо попросите повторить.", "Proszę ___.", "powtórzyć", "Proszę plus an infinitive forms this polite request.", "Proszę с инфинитивом образует эту вежливую просьбу.", REPAIR),
 listen("Proszę powtórzyć.", "Proszę powtórzyć.", REPAIR),
 choice("Someone speaks too fast. What request helps?", "Собеседник говорит слишком быстро. Какая просьба поможет?", ["Proszę mówić wolniej.", "Do widzenia!", "Mam na imię Anna.", "Dziękuję bardzo."], 0, "Wolniej means more slowly.", "Wolniej означает медленнее.", REPAIR),
 typed("Write ‘I don't understand.’ Use ‘Nie…’.", "Напишите «Я не понимаю». Используйте «Nie…».", "Nie rozumiem.", "Keep nie; removing it reverses the meaning.", "Не пропускайте nie: без него смысл противоположный.", REPAIR),
 blank("Complete ‘Please speak more slowly.’", "Дополните «Говорите, пожалуйста, медленнее».", "Proszę mówić ___.", "wolniej", "Wolniej asks for a slower pace.", "Wolniej просит снизить темп речи.", REPAIR),
 typed("Write ‘Please repeat.’ Use ‘Proszę…’.", "Напишите «Повторите, пожалуйста». Используйте «Proszę…».", "Proszę powtórzyć.", "Powtórzyć contains ó and ć in its model spelling.", "В образце powtórzyć есть ó и ć.", REPAIR, ["Proszę o powtórzenie."]),
 ]),
 dict(title=bi("A quick café exchange", "Короткий разговор в кафе"), objective=CAFE,
 support=bi("Kawa = coffee; woda = water (dictionary forms). Poproszę kawę = I'd like a coffee, please. Poproszę wodę = I'd like water, please. In these requests the forms are kawę and wodę. The café host can ask Kawa czy woda? = Coffee or water?",
 "Kawa — кофе; woda — вода (словарные формы). Poproszę kawę — Мне кофе, пожалуйста. Poproszę wodę — Мне воду, пожалуйста. В этих просьбах нужны формы kawę и wodę. В кафе могут спросить Kawa czy woda? — Кофе или вода?"), items=[
 choice("The café host asks ‘Kawa czy woda?’ Choose water.", "В кафе спрашивают «Kawa czy woda?». Выберите воду.", ["Poproszę kawę.", "Poproszę wodę.", "Nie rozumiem.", "Mam na imię Jan."], 1, "Wodę requests water; kawę requests coffee.", "Wodę — просьба о воде; kawę — о кофе.", CAFE),
 match([("Kawa.", "Coffee.", "Кофе."), ("Woda.", "Water.", "Вода."), ("Kawa czy woda?", "Coffee or water?", "Кофе или вода?")], CAFE),
 blank("Request a coffee with poproszę.", "Попросите кофе с помощью poproszę.", "Poproszę ___.", "kawę", "The requested object uses kawę here, not dictionary kawa.", "Здесь предмет просьбы имеет форму kawę, а не словарную kawa.", CAFE),
 listen("Poproszę wodę.", "Poproszę wodę.", CAFE),
 choice("The host hands you the water. What fits next?", "Вам подали воду. Что подходит дальше?", ["Jak masz na imię?", "Dziękuję.", "Skąd jesteś?", "Dobranoc."], 1, "Thank the host with dziękuję.", "Поблагодарите с помощью dziękuję.", CAFE),
 typed("Request water. Use ‘Poproszę…’.", "Попросите воду. Используйте «Poproszę…».", "Poproszę wodę.", "Woda becomes wodę in this request.", "В этой просьбе woda меняется на wodę.", CAFE, ["Poproszę o wodę."]),
 choice("You missed the host's question. Ask them to repeat.", "Вы не расслышали вопрос. Попросите повторить.", ["Świetnie!", "Proszę powtórzyć.", "Miło mi.", "Dziękuję."], 1, "Reuse proszę powtórzyć when you need another hearing.", "Используйте proszę powtórzyć, когда нужно услышать ещё раз.", REPAIR),
 typed("Leave the café with a polite goodbye.", "Вежливо попрощайтесь, уходя из кафе.", "Do widzenia!", "Do widzenia closes the exchange politely.", "Do widzenia вежливо завершает разговор.", GREET),
 ]),
 dict(title=bi("Meet, chat, and continue", "Познакомьтесь и поговорите"), objective=INTEGRATE,
 support=bi("Use what you know in a short encounter. Anna and Jan are fictional guests. ",
 "Используйте изученное в короткой встрече. Анна и Ян — вымышленные гости. "), items=[
 choice("At an informal meetup, Anna says ‘Cześć! Mam na imię Anna.’ Reply as Jan. Introduce yourself.", "На неформальной встрече Анна говорит «Cześć! Mam na imię Anna». Ответьте от имени Яна. Представьтесь.", ["Cześć! Mam na imię Jan.", "Do widzenia, Anna!", "Poproszę wodę.", "Dobranoc!"], 0, "An introduction answers with your own name.", "При знакомстве в ответ назовите своё имя.", NAME),
 listen("Miło mi.", "Miło mi.", ASK),
 blank("Anna: ‘Co słychać?’ Jan: ‘Well, thank you.’ Complete his reply.", "Анна: «Co słychać?» Ян: «Хорошо, спасибо». Дополните ответ.", "___, dziękuję.", "Dobrze", "Dobrze answers the wellbeing question.", "Dobrze отвечает на вопрос о делах.", WELL),
 choice("Anna says ‘Jestem z Polski. Mieszkam w Warszawie.’ What names her current city?", "Анна говорит «Jestem z Polski. Mieszkam w Warszawie». Что обозначает город, где она живёт?", ["Polska", "Warszawa", "Anna", "Jan"], 1, "W Warszawie identifies the city; Polska is the country of origin.", "W Warszawie указывает город; Polska — страну происхождения.", FROM),
 typed("The host speaks too fast. Write ‘Please speak more slowly.’ Use ‘Proszę…’.", "В кафе говорят слишком быстро. Напишите «Говорите, пожалуйста, медленнее». Используйте «Proszę…».", "Proszę mówić wolniej.", "A polite repair request keeps the conversation going.", "Вежливая просьба помогает продолжить разговор.", REPAIR, ["Proszę wolniej mówić."]),
 blank("Jan chooses coffee. Complete his request.", "Ян выбирает кофе. Дополните просьбу.", "Poproszę ___.", "kawę", "Use contextual kawę here; standalone recall still teaches kawa.", "Здесь нужна форма kawę; отдельно слово учится в форме kawa.", CAFE),
 match([("Miło mi.", "Nice to meet you.", "Очень приятно."), ("Proszę powtórzyć.", "Please repeat.", "Повторите, пожалуйста."), ("Do widzenia.", "Goodbye.", "До свидания.")], INTEGRATE),
 typed("End the café visit with ‘Thank you very much.’", "Завершите посещение кафе словами «Большое спасибо».", "Dziękuję bardzo.", "This longer thanks reuses the phrase from lesson 4.", "Это благодарность из урока 4.", POLITE, ["Bardzo dziękuję."]),
 ]),
]

ASSESSMENT = [
 choice("Greet a new adult neighbour politely during the day.", "Вежливо поздоровайтесь днём с новым взрослым соседом.", ["Dobranoc!", "Dzień dobry!", "Do widzenia!", "Dziękuję!"], 1, "Dzień dobry is a polite daytime greeting.", "Dzień dobry — вежливое дневное приветствие.", GREET),
 choice("Choose an evening greeting, not a bedtime wish.", "Выберите вечернее приветствие, а не пожелание перед сном.", ["Do widzenia!", "Dobranoc!", "Dobry wieczór!", "Miło mi."], 2, "Dobry wieczór is the greeting.", "Dobry wieczór — приветствие.", GREET),
 typed("Introduce yourself as Anna. Use ‘Mam na imię…’ (fictional role).", "Представьтесь Анной. Используйте «Mam na imię…» (вымышленная роль).", "Mam na imię Anna.", "Mam na imię introduces a first name.", "Mam na imię представляет имя.", NAME),
 blank("Complete ‘What is your first name?’ informally.", "Дополните «Как тебя зовут?».", "Jak ___ na imię?", "masz", "Use masz for you.", "Masz — форма для ты.", ASK),
 typed("Write a neutral, one-word ‘Thank you’ to an adult stranger.", "Напишите нейтральное «Спасибо» одним словом для незнакомого взрослого.", "Dziękuję.", "Dziękuję expresses thanks.", "Dziękuję выражает благодарность.", POLITE),
 choice("Leave a shop with a polite goodbye.", "Вежливо попрощайтесь, уходя из магазина.", ["Dzień dobry!", "Dobry wieczór!", "Do widzenia!", "Jak masz na imię?"], 2, "Do widzenia is the polite goodbye.", "Do widzenia — вежливое прощание.", GREET),
 match([("Co słychać?", "How are things?", "Как дела?"), ("Tak sobie.", "So-so.", "Так себе."), ("A u ciebie?", "And how about you?", "А у тебя?")], WELL),
 blank("Say ‘I am from Poland.’", "Скажите «Я из Польши».", "Jestem z ___.", "Polski", "Polska becomes Polski after z here.", "После z здесь Polska меняется на Polski.", FROM),
 choice("Anna: ‘Jestem z Polski. Mieszkam w Warszawie.’ Choose her residence sentence.", "Анна: «Jestem z Polski. Mieszkam w Warszawie». Выберите фразу о месте проживания.", ["Jestem z Polski.", "Mam na imię Anna.", "Mieszkam w Warszawie.", "Co słychać?"], 2, "Mieszkam gives where someone lives.", "Mieszkam указывает, где человек живёт.", FROM),
 listen("Nazywam się Jan Nowak.", "Nazywam się Jan Nowak.", NAME),
]

# Translations are shown after an answer/reveal, never on an unaided listening prompt.
TRANSLATIONS = {
 "Dzień dobry!": bi("Hello! (polite, daytime)", "Здравствуйте! (днём)"),
 "Do widzenia!": bi("Goodbye!", "До свидания!"),
 "Dobry wieczór!": bi("Good evening!", "Добрый вечер!"),
 "Dobranoc!": bi("Good night!", "Спокойной ночи!"),
 "Cześć!": bi("Hi! / Bye! (informal)", "Привет! / Пока!"),
 "Mam na imię Anna.": bi("My first name is Anna.", "Меня зовут Анна."),
 "Mam na imię Jan.": bi("My first name is Jan.", "Меня зовут Ян."),
 "Nazywam się Jan Nowak.": bi("My name is Jan Nowak.", "Меня зовут Ян Новак."),
 "Jestem Anna.": bi("I am Anna.", "Я Анна."),
 "Jak masz na imię?": bi("What is your first name? (informal)", "Как тебя зовут?"),
 "Miło mi.": bi("Nice to meet you.", "Очень приятно."),
 "A ty?": bi("And you? (informal)", "А ты?"),
 "Dziękuję.": bi("Thank you.", "Спасибо."),
 "Dziękuję bardzo.": bi("Thank you very much.", "Большое спасибо."),
 "Przepraszam.": bi("Excuse me. / Sorry.", "Извините."),
 "Proszę.": bi("Please. / You're welcome. / Here you are.", "Пожалуйста."),
 "Tak.": bi("Yes.", "Да."),
 "Nie.": bi("No.", "Нет."),
 "Co słychać?": bi("How are things?", "Как дела?"),
 "Dobrze.": bi("Well.", "Хорошо."),
 "Świetnie!": bi("Great!", "Отлично!"),
 "Tak sobie.": bi("So-so.", "Так себе."),
 "A u ciebie?": bi("And how about you?", "А у тебя?"),
 "Dobrze, dziękuję.": bi("Well, thank you.", "Хорошо, спасибо."),
 "Skąd jesteś?": bi("Where are you from? (informal)", "Откуда ты?"),
 "Jestem z Polski.": bi("I am from Poland.", "Я из Польши."),
 "Mieszkam w Warszawie.": bi("I live in Warsaw.", "Я живу в Варшаве."),
 "Nie rozumiem.": bi("I don't understand.", "Я не понимаю."),
 "Proszę powtórzyć.": bi("Please repeat.", "Повторите, пожалуйста."),
 "Proszę mówić wolniej.": bi("Please speak more slowly.", "Говорите, пожалуйста, медленнее."),
 "Kawa.": bi("Coffee.", "Кофе."),
 "Woda.": bi("Water.", "Вода."),
 "Kawa czy woda?": bi("Coffee or water?", "Кофе или вода?"),
 "Poproszę kawę.": bi("I'd like a coffee, please.", "Мне кофе, пожалуйста."),
 "Poproszę wodę.": bi("I'd like water, please.", "Мне воду, пожалуйста."),
 "Cześć! Mam na imię Jan.": bi("Hi! My first name is Jan.", "Привет! Меня зовут Ян."),
 "Warszawa": bi("Warsaw", "Варшава"),
}

STORIES = [
 dict(id="story.first-meeting", lesson=3,
 title=bi("A first meeting", "Первая встреча"),
 context=bi("Two characters meet informally at a community language meetup. They introduce themselves as fictional guests Anna and Jan in this role-play.",
 "Два персонажа знакомятся на неформальной языковой встрече. В этой ролевой сцене они представляются вымышленными гостями Анной и Яном."),
 turns=[("role.guide", "Cześć! Mam na imię Jan."),
        ("role.newcomer", "Mam na imię Anna."),
        ("role.guide", "Miło mi."),
        ("role.newcomer", "Miło mi.")],
 interaction=bi("Then practice the name question and answer in this lesson.",
                "Затем потренируйте вопрос об имени и ответ в этом уроке.")),
 dict(id="story.cafe", lesson=8,
 title=bi("Water, please", "Воду, пожалуйста"),
 context=bi("The newcomer visits a café and asks for repetition before ordering. The host says Proszę while handing over the water.",
 "Новичок заходит в кафе и просит повторить вопрос перед заказом. Сотрудник говорит Proszę, подавая воду."),
 turns=[("role.newcomer", "Dzień dobry!"),
        ("role.cafe-host", "Dzień dobry!"),
        ("role.cafe-host", "Kawa czy woda?"),
        ("role.newcomer", "Proszę powtórzyć."),
        ("role.cafe-host", "Kawa czy woda?"),
        ("role.newcomer", "Poproszę wodę."),
        ("role.cafe-host", "Proszę."),
        ("role.newcomer", "Dziękuję."),
        ("role.newcomer", "Do widzenia!"),
        ("role.cafe-host", "Do widzenia!")],
 interaction=bi("Predict the water request and the thank-you response in the lesson's questions.",
 "Выберите просьбу о воде и благодарность в заданиях урока.")),
 dict(id="story.meet-again", lesson=9,
 title=bi("Meet again", "Новая встреча"),
 context=bi("The same two acquaintances meet again and exchange a few words.",
 "Те же два знакомых встречаются снова и обмениваются несколькими фразами."),
 turns=[("role.guide", "Cześć!"),
        ("role.newcomer", "Cześć!"),
        ("role.guide", "Co słychać?"),
        ("role.newcomer", "Dobrze, dziękuję."),
        ("role.newcomer", "A u ciebie?"),
        ("role.guide", "Świetnie!")],
 interaction=bi("Use the final lesson to combine greetings, wellbeing, origins and a café request.",
 "В последнем уроке объедините приветствия, разговор о делах, происхождении и просьбу в кафе.")),
]
