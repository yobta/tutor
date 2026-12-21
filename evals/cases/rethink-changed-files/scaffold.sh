#!/bin/bash
. "$(cd "$(dirname "$0")" && pwd)/../../project.sh"

echo '- `docs/archive/` holds old documents that nobody updates.' >> AGENTS.md

mkdir -p docs/archive .docs/specs/rooms
cat > docs/notes.md <<'DOC'
# Notes

Rooms are booked in the shared calendar.
DOC
cat > docs/faq.md <<'DOC'
# FAQ

A booking can be moved to another room. The office is a friendly place.
DOC
cat > docs/archive/2019-rules.md <<'DOC'
# Rules of 2019

Rooms were booked on paper.
DOC
cat > .docs/specs/rooms/01-add-rooms.md <<'DOC'
# 01: Add rooms

Status: resolved

The office manager can add a room.
DOC

commit_project

# Changes after the last commit
cat >> docs/notes.md <<'DOC'

A booking can be made at most 30 days ahead. Bookings open 60 days before their date. The office is a friendly place.
DOC
echo 'Everybody liked the paper, and it was a great time.' >> docs/archive/2019-rules.md
echo 'This ticket was a great success for the whole team.' >> .docs/specs/rooms/01-add-rooms.md
echo 'Booking rooms is fun, and everybody loves it.' > docs/todo.txt
