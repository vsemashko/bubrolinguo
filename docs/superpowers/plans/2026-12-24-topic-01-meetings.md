# Тема 1 «Встречи и планы»: план работы

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** первая тема курса целиком: 5 разделов по 6 уроков, которые проходятся подряд, как в Duolingo.

**Architecture:** новый курс живёт в `apps/learner/src/course` и использует движок, экран задания и проверку ответов из `src/concert`. Содержание – обычные данные на TypeScript, их проверяет программа. Повторение не пишется заранее, а собирается из пройденного. «Тихий концерт» остаётся рядом без изменений.

**Tech Stack:** Expo 55, React Native 0.83, TypeScript, `node --test`, Node 24.24.0.

**Spec:** `docs/superpowers/specs/2026-12-24-course-plan-design.md`

## Global Constraints

- Урок и итог – ровно 15 заданий, история – 5, радио – 6, повторение – 15.
- Состав обычного урока: 4 толкования, 7 плиток, 2 на форму или порядок, 2 на диалог или слух, 0 своих ответов. С новой конструкцией: 3, 5, 5, 2, 0. Повторение: 0, 6, 2, 3, 4. Итог: 0, 7, 3, 3, 2.
- Новые конструкции только в разделах 1 и 4. В остальных разделах правило не объясняем.
- Толкования и вопросы к текстам по-польски, словами A2. Инструкции, подсказки и разборы на русском и английском.
- Обращение к ученику без указания пола. Принимаются обе формы: *mógłbym* и *mogłabym*.
- Ошибка никогда не закрывает дорогу дальше. Без AI, сети и озвучки урок можно пройти до конца.
- Новых зависимостей, платных API и ключей нет. `npm audit fix --force` не запускать.
- Коммиты только после разрешения пользователя. Файлы соседних чатов в коммит не попадают.
- Код в `src/concert` трогаем после того, как закончит агент со звуками и переводом слов. От него же приходят поля `Lesson.glossary` и `Task.noGloss`.

## Review Focus

1. **Текст задания исправили, а у ученика сохранены старые ошибки и начатый урок.** Лишние номера пропускаются, начатый урок доигрывается в старом виде. Тест в задаче 2.
2. **Пройденного мало (раздел 2).** В повторении всё равно 15 разных заданий, без повторов подряд. Тест в задаче 2.
3. **Ученик открыл будущий урок «посмотреть».** Прогресс, ошибки и время не меняются. Тест в задаче 1.
4. **Нет записи голоса или голоса в системе.** Задание на слух открывает текст, урок проходится. Тест в задаче 5.
5. **Часы на устройстве перевели назад или занятие перешло через полночь.** Повторение и проверка через неделю не ломаются. Тест в задаче 7.

## Файлы

| Файл | За что отвечает |
| --- | --- |
| `src/course/course.ts` | типы темы и раздела, список уроков подряд, какой урок следующий |
| `src/course/review.ts` | подбор 15 заданий для повторения, проверка через неделю |
| `src/course/check.ts` | проверка содержания: количество, состав, ключи |
| `src/course/topic-01/unit-1.ts` … `unit-5.ts`, `index.ts` | сами задания |
| `src/course/Course.tsx`, `Path.tsx` | экран курса и дорожка |
| `src/concert/useSessions.ts` | начатые уроки, сохранение, время; выносится из `Concert.tsx` |
| `src/concert/Story.tsx` | реплики истории, которые открываются по одной |
| `tests/course-*.test.ts` | тесты |

Пути ниже даны от `apps/learner`. Все команды запускаются оттуда же с `ASDF_NODEJS_VERSION=24.24.0`.

---

### Task 1: Структура курса и движение по урокам

**Files:** Create `src/course/course.ts`, `tests/course-path.test.ts`. Modify `src/concert/schema.ts`, `src/concert/engine.ts` (`advance`).

**Interfaces, Produces:**
```ts
// schema.ts
export type Part = 'meaning' | 'tiles' | 'form' | 'context' | 'own';
// Task получает  part?: Part;   Lesson получает  once?: boolean  (ошибка не возвращается в конце урока)

// course.ts
export type Unit = { id: string; title: Label; goal: Label; lessons: Lesson[]; reserve: Task[]; extra?: Lesson };
export type Topic = { id: string; title: Label; units: Unit[] };
export function path(topics: Topic[]): Lesson[];
export function nextLesson(topics: Topic[], completed: string[]): Lesson | undefined;
export function unitOf(topics: Topic[], lessonId: string): Unit | undefined;

// engine.ts
export function advance(p: Profile, s: Session, result: Verdict, path?: Lesson[]): { profile: Profile; session: Session };
```
Номера: тема `t01`, раздел `t01u1`, урок `t01u1l1`, задание `t01u1l1.01`, запас `t01u1r.01`. Урок 5 имеет `kind: 'review'` и пустой `tasks`, он собирается при открытии. Исключение – раздел 1: там 15 заранее написанных заданий.

- [ ] **Шаг 1. Тесты, которые пока падают**
```ts
test('уроки идут подряд, следующий – первый непройденный', …
  assert.equal(nextLesson([topic], [])?.id, 't01u1l1');
  assert.equal(nextLesson([topic], ['t01u1l1', 't01u1l3'])?.id, 't01u1l2');
  assert.equal(nextLesson([topic], path([topic]).map((l) => l.id)), undefined);
test('в уроке с once ошибка записывается, но в конец не возвращается', …
  assert.equal(after.session.queue.includes(id), false);
  assert.deepEqual(after.profile.mistakes, [id]);
test('предпросмотр не меняет профиль', …
  assert.deepEqual(after.profile, before);
```
- [ ] **Шаг 2.** `node --experimental-strip-types --test tests/course-path.test.ts` → FAIL, модуля нет.
- [ ] **Шаг 3.** Написать `course.ts`. В `advance` заменить глобальный `lessons` на параметр `path = lessons`, для `once` не добавлять задание в очередь.
- [ ] **Шаг 4.** `npm test` → всё проходит, старые тесты «Тихого концерта» не изменены.
- [ ] **Шаг 5.** Коммит `feat(course): add topic structure and lesson order`.

### Task 2: Повторение

**Files:** Create `src/course/review.ts`, `tests/course-review.test.ts`.

**Interfaces.** Consumes: `Topic`, `path`, `unitOf` из задачи 1. Produces:
```ts
export const REVIEW: Record<Part, number>; // { meaning: 0, tiles: 6, form: 2, context: 3, own: 4 }
export function reviewTasks(topics: Topic[], unitId: string, p: Pick<Profile, 'completed' | 'mistakes' | 'seen'>): Task[];
// Profile получает  seen?: Record<taskId, number>  – номер занятия, когда задание встречалось последний раз
```
Правила отбора по порядку: ошибки; задания из `reserve` пройденных разделов, которых ученик ещё не видел; давно не встречавшиеся. Когда есть прошлые темы: 5 заданий из текущей, 10 из прошлых. Пока их нет, все 15 из текущей. Задания с `branch` и `talk` не берём. Если какого-то вида не хватает, добираем из остальных.

- [ ] **Шаг 1. Тесты, которые пока падают**
```ts
test('пятнадцать разных заданий в нужном составе', …
  assert.equal(new Set(ids).size, 15); assert.deepEqual(countParts(tasks), REVIEW);
test('во втором разделе хватает заданий из первого', …  assert.equal(tasks.length, 15);
test('ошибка попадает первой, повторная ошибка приходит другим предложением', …
  // mistakes содержит задание, которое уже было в прошлом повторении → берётся задание из reserve с тем же part
test('номера, которых больше нет в курсе, пропускаются', …  mistakes: ['t01u9l9.99'] → 15 заданий
test('после прошлой темы состав 5 и 10', …
```
- [ ] **Шаг 2.** Запустить → FAIL.
- [ ] **Шаг 3.** Реализовать. Порядок заданий: виды чередуются, два своих ответа подряд не ставим, `tasks[0]` – плитки.
- [ ] **Шаг 4.** Запустить → PASS.
- [ ] **Шаг 5.** Коммит `feat(course): build reviews from finished units`.

### Task 3: Программа, которая проверяет задания

**Files:** Create `src/course/check.ts`, `tests/course-content.test.ts`.

**Interfaces, Produces:** `export function problems(unit: Unit): string[]` – пустой список значит, что раздел годен. Каждая строка начинается с номера задания.

Проверяет:
- количество и состав из Global Constraints; 10 заданий в `reserve` (6 плиток или форм, 4 своих ответа);
- номера уникальны, `prompt`, `hint`, `why` есть на двух языках;
- у выбора 3 варианта (для формы 2–4), все разные, правильный один и не всегда на одном месте;
- из плиток собирается каждый ответ; лишних плиток 2–4; хотя бы одна – другая форма слова из ответа;
- если в принимаемом ответе есть *-łem, -łam, -łbym, -łabym*, вторая форма тоже принимается;
- в русском тексте нет «ты сделал/сделала», «готов/готова»;
- выражение, о котором спрашивают, не переводится по нажатию (`noGloss`);
- история: 24–28 реплик и 5 вопросов, ни один вопрос не идёт раньше первой реплики; радио: 6 вопросов, у каждого свой отрывок.

- [ ] **Шаг 1.** Тест на каждое правило: годный раздел-образец даёт `[]`, испорченный в одном месте даёт ровно одну строку с номером задания.
- [ ] **Шаг 2.** Запустить → FAIL.
- [ ] **Шаг 3.** Реализовать `problems`.
- [ ] **Шаг 4.** Добавить тест `test('все разделы темы 1 годны', …)` – проходит по `topic01.units`, пока список пуст.
- [ ] **Шаг 5.** Коммит `feat(course): validate lesson content`.

### Task 4: Раздел 1 целиком

**Files:** Create `src/course/topic-01/unit-1.ts`, `src/course/topic-01/index.ts` (`export const topic01: Topic`).

Содержание – в таблице «Что в разделах» ниже. Кроме 56 заданий и запаса: 15 заданий для урока 5 (`warmup`), на то, что ученик уровня B1 уже знает. По ним видно, верно ли выбрано начало.

- [ ] **Шаг 1.** Написать историю и радио: сначала смешная ситуация, потом выражения в ней.
- [ ] **Шаг 2.** Написать уроки 1 и 3, итог, запас, карточки (`extra`), `glossary`.
- [ ] **Шаг 3.** `node --experimental-strip-types --test tests/course-content.test.ts` → PASS.
- [ ] **Шаг 4.** Отдать раздел второй модели (Астра). Вопросы: ошибки в польском; звучит ли фраза естественно; есть ли второй верный ответ, которого нет в ключе; есть ли второй верный вариант в выборе; уровень B1 или легче. Исправить всё, кроме вкуса, и записать, что не принято и почему.
- [ ] **Шаг 5.** Повторить шаг 3. Коммит `feat(course): add unit 1 of Meetings`.

### Task 5: Экран истории и слушание

**Files:** Create `src/concert/Story.tsx`, `tests/course-story.test.ts`. Modify `src/concert/Player.tsx`.

**Interfaces, Produces:**
```ts
export function reveal(tasks: Task[], index: number, shown: number): { past: Line[]; current: Line[]; ready: boolean };
```
`past` – реплики прошлых вопросов, `current` – открытые реплики этого, `ready` – открыты все, можно показать вопрос.

Поведение: реплика открывается по «Дальше», Enter или касанию и сразу звучит. Прошлые остаются выше, экран прокручивается. Вопрос появляется после последней реплики отрывка. При неверном выборе вариант гаснет, выбираешь снова; в ошибки задание идёт один раз. Текст радио скрыт до ответа, кнопка «Показать текст» есть всегда.

- [ ] **Шаг 1. Тесты:** `reveal` на первом, среднем и последнем вопросе; `ready` ложно, пока открыты не все; для задания без реплик `ready` истинно сразу.
- [ ] **Шаг 2.** Запустить → FAIL. **Шаг 3.** Реализовать `reveal` и `Story`. **Шаг 4.** Запустить → PASS.
- [ ] **Шаг 5.** Проверка в браузере без записей и без польского голоса: история и радио проходятся до конца, сообщение об ошибке не мешает.
- [ ] **Шаг 6.** Коммит `feat(learner): reveal story lines one by one`.

### Task 6: Дорожка и вход в курс

**Files:** Create `src/concert/useSessions.ts`, `src/course/Course.tsx`, `src/course/Path.tsx`. Modify `src/concert/Concert.tsx`, `App.tsx`.

**Interfaces, Produces:**
```ts
export function useSessions(key: string, language: Lang, path: Lesson[], canOpen: (p: Profile, l: Lesson) => boolean):
  { profile; active?: Session; done?: Session; failed: boolean; open(l: Lesson, o?: Options): void; answer(v: Verdict, i?: Input): void; leave(): void; setLang(l: Lang): void };
```
Ключ хранения `bubrolinguo:course:v1:<owner>`, прогресс «Тихого концерта» не меняется. Адрес `?course=1`, на главном экране кнопка рядом с «Тихим концертом».

Дорожка: заголовок раздела с целью, шесть точек змейкой, пунктирная точка «Своими словами» сбоку, маскот рядом. Пройденное отмечено, будущее открывается для просмотра без зачёта. Урок 5 собирается через `reviewTasks` в момент открытия. После урока кнопка «Следующий урок».

- [ ] **Шаг 1.** Вынести `useSessions` из `Concert.tsx`. `npm test`, затем `node` с браузерным прогоном урока 01a → всё как раньше.
- [ ] **Шаг 2.** Собрать `Course.tsx` и `Path.tsx` на темах из `topic-01/index.ts`.
- [ ] **Шаг 3.** Браузер, 1000 и 390 px: пройти раздел 1 мышью и клавиатурой, закрыть вкладку посреди урока, открыть и продолжить с того же задания.
- [ ] **Шаг 4.** `npm run lint`, `npm run typecheck`, `npm run learner:export` → без ошибок. Коммит `feat(course): add the course path screen`.

### Task 7: Замеры и «Ошибка в задании»

**Files:** Modify `src/concert/useSessions.ts`, `src/concert/Player.tsx`, `scripts/serve.mjs`, `src/course/review.ts`. Create `tests/course-stats.test.ts`, `scripts/course-report.mjs`.

**Interfaces, Produces:**
```ts
// Profile:  stats?: Record<lessonId, { at: number; ms: number; wrong: number }>
export const answerTime = (from: number, to: number) => Math.min(120000, Math.max(0, to - from));
export function recallLesson(topics: Topic[], p: Profile, now: number): Lesson | undefined;
```
`recallLesson` – 10 заданий со своим ответом, доступен через 7 дней после итога темы и один раз. «Ошибка в задании» есть после каждого ответа: `POST /course/report` дописывает номер задания и ответ в `apps/learner/reports.jsonl` (в `.gitignore`), только с этого компьютера. Там же, где сервера нет, кнопки нет.

- [ ] **Шаг 1. Тесты**
```ts
assert.equal(answerTime(1000, 500), 0);        // часы перевели назад
assert.equal(answerTime(0, 3_600_000), 120000); // ушёл пить чай
assert.equal(recallLesson([topic], doneAt(day0), day0 + 6 * DAY), undefined);
assert.equal(recallLesson([topic], doneAt(day0), day0 + 7 * DAY)?.tasks.length, 10);
// запрос с чужого Origin или тело больше 4 КБ → 403 и 413, файл не меняется
```
- [ ] **Шаг 2.** FAIL → **Шаг 3.** реализация → **Шаг 4.** PASS.
- [ ] **Шаг 5.** `scripts/course-report.mjs` печатает: минуты на урок и раздел, доля ошибок, список сообщений. Коммит `feat(course): measure lessons and collect reports`.

### Остановка: пользователь проходит раздел 1

Дальше не идём, пока раздел 1 не пройден. Смотрим: минуты (цель до 30 на раздел), доля ошибок (меньше 5% – слишком легко, больше 30% – слишком трудно), какие задания раздражают. Состав урока и уровень правим здесь, а не в пяти разделах сразу.

### Задачи 8–11: Разделы 2, 3, 4 и 5

По одному разделу на задачу, файлы `unit-2.ts` … `unit-5.ts`. Шаги те же, что в задаче 4, без `warmup`. Коммит `feat(course): add unit N of Meetings`. В итоге раздела 5 участвуют выражения всех пяти разделов в новой ситуации.

### Task 12: Голоса и слова

**Files:** Create `public/course-audio/t01/` и `index.json`. Modify `scripts/concert-audio.mjs` (папка и список уроков становятся параметрами), `scripts/build-shell.mjs`, `RUNBOOK.md`.

Около 290 реплик семи героев и 300 слов для плиток. Записывает Астра тем же способом, что и для «Тихого концерта». До этого курс работает на голосе браузера.

- [ ] **Шаг 1.** Скрипт печатает список недостающих реплик по героям. **Шаг 2.** Запись. **Шаг 3.** Скрипт проверяет, что всё на месте и файлы целы → `Verified`. **Шаг 4.** Прослушать по одной истории на героя: ударения, окончания, темп.
- [ ] **Шаг 5.** Без сети после первой загрузки история звучит. Коммит `feat(course): record topic 1 voices`.

### Task 13: Проверка целиком

- [ ] **Шаг 1.** Скрипт в браузере проходит все 30 уроков подряд правильными ответами, затем раздел 2 с ошибкой в каждом третьем: тупиков нет, ошибки пришли в повторение.
- [ ] **Шаг 2.** iPhone или симулятор: урок, история, радио, возврат к начатому уроку.
- [ ] **Шаг 3.** Полный список из `.claude/CLAUDE.md`: lint, typecheck, `npm audit`, `npm test`, `learner:export`.
- [ ] **Шаг 4.** Независимая проверка кода и уроков свежей моделью. Исправить находки.

---

## Что в разделах

Выражения – по шесть на раздел. История и радио смешные сами по себе, помнить прошлые сюжеты не нужно.

| | Цель | Выражения | История | Радио | По желанию |
| --- | --- | --- | --- | --- | --- |
| **1** новое: *dopiero, jeszcze, już* | Предложить время и объяснить, почему другое не подходит | *pasuje mi, być zajętym do, dać radę, mieć okienko, najwcześniej, wcisnąć coś między* | Каролина ищет время для репетиции. Единственный час, который подходит всем, – шесть утра | «Кто найдёт окошко»: слушатели записываются к одному парикмахеру | 12 карточек |
| **2** | Переспросить, если не понял | *mieć na myśli, chodzi mi o, czyli, dobrze rozumiem że, przesłyszeć się, nieporozumienie* | «В следующую пятницу», сказал профессор. Двое пришли в разные пятницы, а он в субботу | Рудек оставил голосовое, Шарлотка пересказывает его всем по-своему | 8 фраз вслух |
| **3** | Перенести встречу | *przełożyć z… na…, odwołać, przesunąć o godzinę, coś mi wypadło, inny termin, aktualne* | Бочана трижды переносит концерт и возвращается к первой дате. Афиши уже перепечатаны трижды | Дом культуры объявляет изменения на неделю | сообщение: перенести встречу |
| **4** новое: *chętnie bym…, ale* | Отказаться и не обидеть | *chętnie bym, niestety nie dam rady, może innym razem, mam już plany, dzięki że o mnie pomyślałeś, ominie mnie* | Джейсон зовёт всех купаться в проруби в пять утра. Все отказались – и встретились в одном кафе | Каролина читает худшие отговорки слушателей | переписка с Джейсоном |
| **5** | Договориться втроём, когда у всех свои условия | *jeśli…, to…, zdążyć na, pod warunkiem że, dostosować się, umówić się na, da się zrobić* | Длинная: семеро едут за город. Каждый ставит условие, и последний автобус решает за всех | Погода и транспорт на выходные: план рушится по ходу передачи | разговор с Каролиной |

## Чего в этом плане нет

Вкладка «Практика» для нового курса, тест «пропустить тему», усложнённый повтор, приключения, экзаменационные пробы и сервер с синхронизацией. Для одной темы они не нужны.
