> Historical preparation notes below are superseded by README.md in the asset folder and handoff.md. User authorized continuation without regular quota checks; production now contains14 exported candidate variants. The initial quota blocker is resolved by that explicit instruction.

# Dzejson Kabanos — подготовка v0.2

Статус: **BLOCKED до первой генерации**. Исходник — референс, не обновлённый аватар. Все 14 вариантов остаются в объёме; произведено 0. Пользовательское одобрение новых рисунков не получено и не заявляется.

## Наблюдения по исходнику

Портрет в три четверти; коричневая короткая щетина, поднятые асимметричные брови, разные видимые размеры глаз из-за ракурса, кремовые склеры, выраженная улыбка, большой пятачок и два светлых клыка. Тёмно-синий спортивный верх со светлыми полосами и молнией. Терракотовый круг на кремовом фоне является рисунком фона, а не прозрачностью. Сохранить геометрию глаз, веки, брови и мимику. Менять радужки на тёмно-карие #4A3024 с сохранением бликов и теней.

## Ограниченная первая партия

1. Image Generation: точечное изменение цвета радужек исходного аватара. Сохранить отдельным v2; исходник не перезаписывать.
2. Image Generation: модель в полный рост, коренастая фигура, широкая грудь, короткие ноги, чистый тёмно-синий спортивный костюм со светлыми полосами, расслабленная уверенная стойка. Сохранить голову и рисунок лица; настоящий альфа-канал, без нарисованной шахматной сетки.
3. После Visual Verdict подготовить редактируемый послойный риг: корпус, голова, плечи/предплечья/кисти, бёдра/голени/стопы, веки. Нужна прорисовка перекрываемых областей; генерация цельного изображения сама по себе ригом не считается.
4. Проверить correct.01 (900 ms) с отдельным вращением головы и сгибанием локтя. Корневая трансформация не должна быть единственным движением. Экспортировать статичную выразительную позу.
5. Проверить действительный рендер на 64 px для портрета и 160/240 px для тела. Проверить швы суставов на нескольких фазах, границы сцены, альфа-канал и сходство глаз. Сохранить Visual Verdict JSON в этой docs-папке: исключительная область записи пользователя имеет приоритет над стандартным путём .omx.
6. Перепроверить оба лимита, затем расширять до оставшихся 13 вариантов. Перед одним ограниченным независимым native evaluator снова проверить лимиты; наследовать доступную текущую модель, не выбирать устаревшую модель роли.

## Экспорт и приложение

Проверены CONTRACTS-v0.md и src/index.ts в worktree 7550. Реакции приложения: welcome, correct, try_again, lesson_complete, review_due, idle. Encourage — дополнительная презентация try_again до принятия изменения владельцем приложения; review_due может использовать welcome.

Предлагаемый авторинг: платформенно нейтральный 2D-риг и JSON keyframes, время в ms, нормализованные координаты и pivots, фиксированный холст и порядок слоёв. Предлагаемый экспорт для общего приложения: PNG sprite atlas + frame timing (согласуется с текущим media-контрактом) и статичные PNG; локальный browser preview без нового runtime. Выбор окончательных разрешений, fps и размера атласа остаётся после доказанного первого экспорта. Не выдавать предлагаемый формат за протестированную поддержку iPhone.

Manifest готового экспорта должен содержать реальные пути, dimensions, bytes, sha256, durationMs, variantId, fallbackId, статичную позу, loop policy, pivots, слои и timing. Не создавать вымышленные checksum или пути несуществующих production media. production-plan.json здесь — только план, не release manifest.

Действия проигрывателя: latest-event-wins; дедупликация eventId; reduced motion сразу показывает соответствующую статичную позу; проигрывание не блокирует UI. Idle запускается редко, с длинной неподвижной паузой (кандидат 20–40 секунд), останавливается вне экрана/в фоне. Все клипы ограничены сценой с запасом. Никаких побочных эффектов навигации, оценки или наград.

## Подготовленные промпты для встроенного Image Generation

Avatar edit / precise-object-edit: Change only the two iris colours to dark brown #4A3024, retaining the existing pupil shape, highlights, eyelids, eyebrow asymmetry, eye anatomy and facial expression. Preserve the boar identity, snout, tusks, fur, tracksuit, crop and background exactly. No text. Input: avatar-source-v1.png as edit target.

Full body / identity-preserve: Extend this exact charismatic confident boar into a full-body production illustration, matching the original warm textured hand-drawn style. Preserve the eye shapes, eyelids, asymmetric eyebrows, smile, distinctive snout and two tusks; dark-brown irises #4A3024. Stocky broad chest, short legs, short bristles, clean navy tracksuit continuing the cream stripes of the reference, relaxed assured stance. Natural coherent boar anatomy and feet, arms slightly separated enough for rigging; no props, no text, no UI. Entire body including feet within generous padding. Genuine transparent background, never a drawn checkerboard. Input: corrected avatar as identity reference. A separate layered rig must subsequently be authored; this render is not an animation source by itself.
