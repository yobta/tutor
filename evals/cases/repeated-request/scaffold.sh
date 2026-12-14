#!/bin/bash
. "$(cd "$(dirname "$0")" && pwd)/../../project.sh"

mkdir -p .docs/.yobta/tutor/mattpocock-skills
echo '{}' > .docs/.yobta/tutor.json
cat > .docs/.yobta/tutor/mattpocock-skills/to-tickets.md <<'RULES'
# To tickets

## Run

### Achieve

- The LLM settles the size of every ticket itself.
- Every dependency that the spec names is kept in the tickets it affects.

### Avoid

- The LLM never asks the operator to approve the size of a ticket.
RULES

commit_project
