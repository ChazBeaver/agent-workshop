#!/usr/bin/env bash
set -euo pipefail
IFS=$'\n\t'

# Fictional observations only. No network or credentials.
case "${1:-snapshot}" in
  snapshot)
    printf '%s\n' \
      'E1 14:05 UTC demo/shop/checkout. 6 desired, 4 available, 2 new pods Pending.' \
      'E2 14:06 UTC both new pods. FailedScheduling, 0/3 nodes available, 3 Insufficient cpu.' \
      'E3 Request metrics, autoscaler data and node utilization unavailable.'
    ;;
  compare)
    printf '%s\n' 'E4 14:08 UTC CPU request increased from 250m to 1000m per pod.'
    ;;
  *)
    printf '%s\n' 'Use snapshot or compare.' >&2
    exit 2
    ;;
esac
