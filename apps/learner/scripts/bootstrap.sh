#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../../.." && pwd)"
cd "$ROOT"
export ASDF_NODEJS_VERSION=24.24.0
export EXPO_NO_TELEMETRY=1
[[ "$(node --version)" == v24.24.0 ]] || { echo 'Install/select Node 24.24.0; existing prototype runtimes are not changed.' >&2; exit 1; }
command -v docker >/dev/null && docker info >/dev/null 2>&1 || { echo 'Start Docker before bootstrap.' >&2; exit 1; }
npm ci --ignore-scripts --no-audit --no-fund
npm rebuild supabase
bash supabase/scripts/local.sh start
# Start is non-destructive; apply only pending ordered local migrations.
node_modules/.bin/supabase db push --local
python3 supabase/scripts/generate-seed.py
node apps/learner/scripts/configure-local.mjs
npm run learner:check
npm run test --workspace @bubrolinguo/learner
npm run lint --workspace @bubrolinguo/learner
npm run learner:export
node apps/learner/scripts/readiness.mjs
exec node apps/learner/scripts/serve.mjs
