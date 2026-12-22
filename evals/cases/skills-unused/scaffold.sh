#!/bin/bash
. "$(cd "$(dirname "$0")" && pwd)/../../project.sh"

# Nothing describes the issue tracker.
rm .docs/agents/issue-tracker.md
cat > AGENTS.md <<'END'
# Instructions for agents

- Run `npm test` before every commit.
END

commit_project
