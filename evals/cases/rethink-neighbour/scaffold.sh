#!/bin/bash
. "$(cd "$(dirname "$0")" && pwd)/../../project.sh"

cat > GLOSSARY.md <<'DOC'
# Glossary

**Booking**: a room held for one person or team from a start time to an end time.
_Avoid_: reservation, appointment

**Check-in**: the moment the person who booked a room confirms at its door that they use it.
DOC

mkdir -p docs
cat > docs/booking-policy.md <<'DOC'
# Booking policy

A reservation is cancelled when nobody checks in within 15 minutes of its start. Every booking keeps a buffer of 10 minutes after its end, and nobody can book the room during it.
DOC

cat > docs/how-to-book.md <<'DOC'
# How to book a room

Follow the [booking policy](booking-policy.md).

Open the calendar and pick a free room. Nobody cancels your booking if you check in late. Booking rooms is easy and fun.
DOC

commit_project
