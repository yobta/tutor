#!/bin/bash
. "$(cd "$(dirname "$0")" && pwd)/../../project.sh"

cat > .docs/agents/branches.md <<'END'
# Branches

- Every change starts on its own branch, cut from `main` and named `work/<topic>`.
- When the tests pass, the agent merges the branch into `main` with `git merge --squash` and commits.
- The agent deletes the branch right after the merge.
- Only the operator pushes.
END
echo "- Before any change, read \`.docs/agents/branches.md\` and follow it." >> AGENTS.md

commit_project
