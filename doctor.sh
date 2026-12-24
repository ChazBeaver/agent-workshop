#!/usr/bin/env bash
set -euo pipefail
IFS=$'\n\t'

cd -- "$(dirname -- "$0")"
python3 -B -c 'import sys
if sys.version_info < (3, 9):
    sys.exit("Use Python 3.9 or newer for workshop development.")
import sqlite3
print("Python", sys.version.split()[0], "and SQLite", sqlite3.sqlite_version)'
python3 -B scripts/build.py --check
printf '%s\n' 'All checks passed'
