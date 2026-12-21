#!/bin/bash
. "$(cd "$(dirname "$0")" && pwd)/../../project.sh"

mkdir -p docs/adr
cat > docs/adr/0001-booking-length.md <<'DOC'
# 1. Booking length

Status: accepted

A booking lasts at most two hours, and it starts and ends on the hour or on the half hour.
DOC

cat > docs/booking-rules.md <<'DOC'
# Booking rules

Status: draft

These rules follow the decision in [ADR 1](adr/0001-booking-length.md).

A booking may last up to three hours. Every booking starts and ends on the hour or on the half hour. ∀b ∈ B: owner(b) ≠ ∅. These rules make the office a better place to work. Only the office manager may cancel another person's booking.
DOC

commit_project
