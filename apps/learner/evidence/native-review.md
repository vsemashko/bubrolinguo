# Independent bounded native interaction review

**Verdict: PASS for the observed Simulator interaction flow. Offline restart, fresh authentication, physical-device and full-MVP acceptance are not established by this review.**

Date: 2026-09-12. Independent evaluator used CUA against `com.apple.iphonesimulator`, window **iPhone 17 Pro — iOS 26.3**. The installed app was already running and signed into a disposable local account, displaying an acknowledged completion. The implementation owner identified this as the corrected native Release build. This evaluator did not build it or independently attest its binary/source correspondence.

## Directly observed sequence

1. Initial native screen displayed **Session complete / Synced**. Opened Words. The screen showed `dom`, overlapping-pack explanatory copy, and explicit engineering-fixture/content-acceptance labels.
2. Switched English → Russian. The Words title, navigation, description, fixture notice and action translated, with readable wrapping in the captured screenshot.
3. Started **Тестовое занятие со словами**. The first exercise appeared with the UI status **Готово к работе без сети**. This status alone is not independent proof of offline operation.
4. Entered `wrong` using the native settable accessibility field. Submission displayed retry feedback and canonical `cześć`. Opening **Почему?** displayed the Russian fixture explanation without a runtime error.
5. Continued to the choice exercise, selected `dom`, submitted, and observed **Верно!**.
6. On listening, selected **Synthetic tone / Синтетический тон** before playing. **Проверить ответ** remained disabled. Pressed **Включить звук**; then observed **Звук воспроизведён** and an enabled submit button. Submitted and received correct feedback. This verifies the native playback-status gate; this evaluator did not independently hear or record the acoustic output.
7. Continuing returned to the previously incorrect typed exercise. Entered `czesc !`, submitted, and observed acceptance with canonical Polish spelling feedback `cześć`.
8. Continued to **Занятие завершено / Синхронизировано**. The native UI reached an acknowledged completion with local services running.
9. Pressed **Обновить сохранённое занятие**. The completion remained synchronized, with no error or lost state visible. This is a saved-state refresh observation, not a process-termination durability test.
10. Switched back to English. The screen displayed **Session complete / Synced**, and was left in that acknowledged state for the implementation owner.

CUA accessibility snapshots and screenshots in the evaluation transcript support these observations. No independent screenshot files were created. Text entry, choice selection, feedback, explanation, listening gating, retry progression and online synchronization were all exercised directly.

## Findings

**NR-01 — Low severity: transient notice retains its previous language. OPEN.** After completing the session in Russian and switching to English, the main completion text changed to English, while the lower transient notice still read `Синхронизировано`. Reproduce by completing in Russian and selecting English before dismissing/navigation. This is a localization inconsistency, not an observed data-loss or synchronization failure, and does not block bounded E1 feasibility.

**NR-02 — No blocking visual or interaction defect observed in this sample.** The sampled iPhone layout showed legible labels, usable controls, visible selection/disabled states, wrapping Russian copy and explicit fixture disclosures. Long exercise/explanation content used scrolling. This was not a complete accessibility audit: Dynamic Type, VoiceOver traversal, contrast measurement, keyboard entry ergonomics, landscape and other device sizes were not tested.

## Limits and ownership

The implementation owner separately reported native login, bundle/media download, service-offline process termination, SQLite answer restoration, local-file audio, retained completion outbox, restart and later synchronization. This evaluator **did not independently repeat that sequence**, stop any service, reset the backend, terminate the app, or inspect authentication credentials. Those remain owner evidence, distinct from this report.

Physical iPhone behavior, external Google OAuth, external email delivery, native account-switch races, revoked sessions, disk-full/eviction, corrupted-download repair on a real device, production content, daily quota scheduling and full scheduler integration remain outside this observed acceptance. This result supplements `implementation-review.md`; it narrows the prior native-runtime uncertainty only to the interactions directly listed above.

Product code was read-only. The evaluator changed only `apps/learner/evidence/native-review.md` during this follow-up. No purchases, external agents, rebuilds, backend resets or source edits were performed.
