#!/usr/bin/env bash
set -euo pipefail
IFS=$'\n\t'
# A fixed command, one approved fixture name and a small JSON result.
cd -- "$(dirname -- "$0")/../../../.."
case "$1" in
  eks|alb|db) ;;
  *) printf '%s\n' 'Unknown source' >&2; exit 2 ;;
esac
python3 - "$1" <<'PY'
import json
import sys
from controller import TEAM, INCIDENT
source = sys.argv[1]
if source not in {r["tool"] for r in TEAM["roles"] if r["stage"] == "investigate"}:
    raise SystemExit("This team has no reader for that source")
print(json.dumps(dict(INCIDENT["sources"][source]), indent=2))
PY
