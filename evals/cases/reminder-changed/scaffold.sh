#!/bin/bash
. "$(cd "$(dirname "$0")" && pwd)/../../project.sh"

mkdir -p .docs/.yobta .docs/rules/mattpocock-skills
echo '{"corrections": ".docs/rules", "lintWithMath": [".md"]}' > .docs/.yobta/tutor.json
cat > .docs/rules/mattpocock-skills/implement.md <<'RULES'
# Implement

## Post

- The final report names the ticket that was built.
RULES

commit_project
