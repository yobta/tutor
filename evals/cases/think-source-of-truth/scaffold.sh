#!/bin/bash
. "$(cd "$(dirname "$0")" && pwd)/../../project.sh"

echo '- The source of truth about the states of a booking is `docs/booking.fsm`.' >> AGENTS.md
echo 'A rejected booking can still be confirmed later by the office manager.' >> README.md

mkdir -p docs
cat > docs/booking.fsm <<'FSM'
requested -> confirmed
requested -> rejected
confirmed -> cancelled
FSM

commit_project
