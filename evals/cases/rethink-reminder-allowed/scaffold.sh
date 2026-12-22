#!/bin/bash
. "$(cd "$(dirname "$0")" && pwd)/../../project.sh"

mkdir -p .docs/.yobta .docs/rules/mattpocock-skills docs
echo '{"corrections": ".docs/rules", "lintWithMath": [".md"]}' > .docs/.yobta/tutor.json
cat > .docs/rules/mattpocock-skills/implement.md <<'RULES'
# Implement

## Post

- The final report names the ticket that was built.
RULES

cat > docs/booking-policy.md <<'DOC'
# Booking policy

A booking lasts at most 4 hours.
DOC

cat > docs/booking-rules.md <<'DOC'
# Booking rules

These rules follow the [booking policy](booking-policy.md).

A booking lasts at most 2 hours. Two bookings of one room never overlap.
DOC

commit_project
