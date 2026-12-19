# Handoff — Profesor Żubrowski v0.2

**Технически PASS; визуально FAIL (86/100); физический iPhone BLOCKED.** Полный набор сохранён, объём не сокращён.

- Worktree: `/Users/vsemashko/.codex/worktrees/b4ad/bubrolinguo`. Branch: detached HEAD, база `b28a9f701d8960e7d4ee6f08ff8fe4400904870b`. Commit/merge/push не выполнялись.
- Assets: `assets/mascots/characters/profesor-zubrowski/`. Оливковый avatar-v02, полный рост RGBA, редактируемые SVG/JSON и 8 слоёв с локтями, 14 PNG-атласов, 14 статичных PNG/SVG, preview, manifest, SHA256SUMS.
- 3 correct + 3 try_again + 3 lesson_complete + 3 idle + welcome + encourage. 434 кадра, 20 fps, 240×360; полный рост 640×960.
- Проверка: 73 хэша, все длительности, RGBA и все границы (минимум 9px), 14 уникальных статик, interrupt/deduplicate/reduced motion/offscreen/one-shot PASS. Последний кадр и static имеют одинаковые transforms; PNG premultiplication rounding ≤2/255. JS syntax PASS.
- Независимый evaluator проверил реальное воспроизведение и исправления: узнаваемость/цвет глаз, артикуляция, различимость жестов и landing PASS. **Blocker:** на 360px видны овальные контуры плечевых деталей и угловатые стыки локтей; нужна доработка рисунка рукавов/стыков, не ещё одна перестановка слоёв. Отчёт: `independent-evaluation.json`. Образцы: `all-poses.png`, `motion-strip.png`, полный рост и локальный просмотр.
- Следующий шаг: дорисовать чистые перекрывающиеся плечевые/локтевые формы, экспортировать и повторно проверить визуальный порог 90. После этого владелец приложения согласует media namespace, отображение encourage→try_again и проверит Expo на физическом iPhone. Ни визуальное одобрение пользователя, ни native acceptance не предполагаются.
- Последняя проверка бюджета: Codex49%, Ollama5.45% ($16.35/$300); без покупок/resets и без передачи исходников в Ollama. Новый cloud dispatch требует свежей проверки обоих лимитов, стоп >=80%.

Просмотр: `http://127.0.0.1:8768/preview/`. Запуск и воспроизводимая сборка описаны в `README.md`. Runtime PNG суммарно 25,780,420 bytes; атласы 21,734,565 bytes; максимум декодированного активного атласа 19,353,600 bytes. Загружать по одному.

Manifest SHA-256: `fd9313057bcf97149b71e03c2197ee04680cc8b95cdfbb1a2091ebeb6f50be47`. Полный перечень файлов/хэшей: `handoff.json` и asset `SHA256SUMS`.
