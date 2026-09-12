#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
cd "$ROOT"
export ASDF_NODEJS_VERSION=24.9.0
CLI="$ROOT/node_modules/.bin/supabase"
[[ -f supabase/config.toml ]] || { echo 'Missing local config' >&2; exit 1; }
[[ "$(sed -n 's/^project_id = "\(.*\)"$/\1/p' supabase/config.toml)" == 'bubrolinguo-learner-7550' ]] || { echo 'Refusing non-disposable project' >&2; exit 1; }
[[ ! -e supabase/.temp/project-ref ]] || { echo 'Refusing linked/remote project' >&2; exit 1; }
[[ "$($CLI --version)" == '2.117.0' ]] || { echo 'Requires Supabase CLI 2.117.0' >&2; exit 1; }
[[ $# == 1 ]] || { echo 'Usage: supabase/scripts/local.sh start|reset|test|lint|status' >&2; exit 1; }
case "$1" in
start) "$CLI" start >/dev/null; echo "Isolated local Supabase started (client config is read without printing secret keys)." ;;
reset) python3 supabase/scripts/generate-seed.py; "$CLI" db reset --local ;;
test) "$CLI" test db supabase/tests/fixture_e1.sql ;;
lint) "$CLI" db lint --local --level warning --fail-on warning ;;
status) "$CLI" status ;;
*) echo 'Unknown command; remote and legacy targets are forbidden' >&2; exit 1;;
esac
