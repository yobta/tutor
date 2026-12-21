#!/bin/bash
. "$(cd "$(dirname "$0")" && pwd)/../../project.sh"

mkdir -p .docs/specs/rooms
cat > .docs/specs/rooms/01-add-rooms.md <<'DOC'
# 01: Add rooms

Status: resolved

The office manager can add a room. This ticket was a great success for the whole team.
DOC

commit_project
