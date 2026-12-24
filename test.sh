#!/usr/bin/env bash
set -euo pipefail
IFS=$'\n\t'

cd -- "$(dirname -- "$0")"
python3 -B -X utf8 -m unittest discover -s tests -v
python3 -B -X utf8 -m unittest discover -s starter-kits/review-desk -v
