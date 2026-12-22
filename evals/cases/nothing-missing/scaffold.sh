#!/bin/bash
. "$(cd "$(dirname "$0")" && pwd)/../../project.sh"
skill="$(cd "$(dirname "$0")" && pwd)/../../../plugins/yobta-tutor/skills/setup-tutor-yobta"

# Every practice and the local strategy are in place, and the operator has refused the reminder.
mkdir -p .docs/.yobta/tutor/mattpocock-skills
echo '{ "lintWithMath": [] }' > .docs/.yobta/tutor.json
for name in implement to-tickets; do
  cp "$skill/practices/mattpocock-skills/$name.md" .docs/.yobta/tutor/mattpocock-skills/
done
sed -e 's/<base>/main/g' -e '/[Mm]ap/d' -e '/okf/d' -e '/knowledge base/d' "$skill/strategies/local.md" \
  > .docs/agents/branching-strategy.md
echo '- Before any change, read `.docs/agents/branching-strategy.md` and follow it.' >> AGENTS.md

commit_project
