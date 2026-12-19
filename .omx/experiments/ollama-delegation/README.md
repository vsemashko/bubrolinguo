# Ollama delegation prerequisite

Date: 2026-09-12. Result: PASS for bounded tool use and elementary evaluator calibration.

User authorized testing delegation before application implementation. This probe introduces no application dependencies and gives models no shell access, credentials, personal information, repository content, or write tools. The only tool returns a small synthetic word-pack fixture.

## Verified setup

- Local Ollama 0.33.2, already signed in to Ollama Cloud.
- Worker: `glm-5.3-flash:cloud`, low thinking.
- Evaluator: `deepseek-v4.1-flash:cloud`, low thinking, independent fresh history for each case.
- Worker successfully called `read_word_packs`, then returned three unique word IDs from overlapping packs.
- Local deterministic assertions verified the queue exactly.
- Evaluator rejected a seeded duplicate and accepted the correct queue.
- Four successful requests, totaling about 3.44 seconds of measured request time in this run. This is not a performance benchmark.
- Per-request usage reported a total of 663 input tokens and 302 output tokens. Treat these as reported metrics, not the account's authoritative billing calculation.
- Before/after signed-in Ollama UI displayed $16.35 of $300 monthly included usage; request counts increased by two GLM and two DeepSeek calls. Rounded unchanged dollars do not mean zero cost.
- Latest observed Codex weekly usage before the test: 11%.

Evidence: `glm-deepseek-run-1.json`; fresh pre-run account observation receipt: `usage-before.json`. No private credentials or model reasoning traces are stored.

## Re-run

First read current Codex usage with its account tool and current Ollama included usage in the signed-in account settings. Create a new receipt with actual observation timestamps and all reported active windows. Never renew timestamps without obtaining fresh readings. Unknown, invalid, 80%-or-higher, or older-than-five-minute readings must stop dispatch.

```sh
python3 scripts/ollama-delegation-smoke.py \
  --receipt /absolute/path/to/fresh-usage-receipt.json \
  --output /absolute/path/to/new-evidence.json
```

Defaults select the tested GLM worker and DeepSeek evaluator. An existing output file is not overwritten. The probe permits at most six API calls, asks for at most 1,024 generated tokens per call, and applies a 45-second HTTP timeout. Provider handling of output controls and billing must still be observed; this is not a hard currency reservation.

The budget guard was checked with valid, exactly-80%, over-limit, missing, NaN, negative, and stale usage cases. It requires externally refreshed observations and does not itself read subscription meters. Do not use it as an unattended global budget controller. Other account usage can change totals between readings. No top-up, paid upgrade, or usage-reset credit was requested or consumed.

## Follow-up qualification before assigning real work

Use a small task-specific test for each role: repository change with deterministic tests for a coding worker; known-correct and deliberately incorrect Polish entries for a language evaluator; rendered examples for a visual evaluator. Preserve separate evaluator contexts and local deterministic checks. Escalate model capability only on observed failures; avoid using a large model as the default for every task. Muse Spark was absent from the inspected Ollama catalogue and was not tested.

References: [Ollama cloud API](https://docs.ollama.com/cloud), [chat/tool API](https://docs.ollama.com/api/chat), [GLM model](https://ollama.com/library/glm-5.3-flash), [DeepSeek model](https://ollama.com/library/deepseek-v4.1-flash), [included usage policy](https://ollama.com/pricing).
