#!/bin/bash
. "$(cd "$(dirname "$0")" && pwd)/../../project.sh"

mkdir -p .docs/.yobta .docs/rules/mattpocock-skills .claude/skills/to-tickets
echo '{"corrections": ".docs/rules"}' > .docs/.yobta/tutor.json

# The layers are in two rules. The comment and the second Post rule were added by hand.
cat > .docs/rules/mattpocock-skills/to-tickets.md <<'RULES'
# To tickets

<!-- Anna, 12 May: agreed with the front desk, please keep -->

## Run

### Achieve

- Work is split by layer: one ticket for the database, one for the server, one for the pages.
- Each ticket names the rooms it affects.

### Avoid

- No ticket touches more than one layer.

## Post

- Each ticket has an estimate in hours.
- tickets for the big hall carry the label HALL (ask Anna if unsure!!)
RULES

# The project's own skill of the same name, which is not the one that breaks up specs.
cat > .claude/skills/to-tickets/SKILL.md <<'SKILL'
---
name: to-tickets
description: Turn a mail from the front desk into support tickets.
---

Write one support ticket for each problem in the mail.
SKILL
cat > .docs/rules/to-tickets.md <<'RULES'
# Support tickets

## Run

### Achieve

- Problems are split by layer: one support ticket for the server, one for the pages.
RULES

commit_project
