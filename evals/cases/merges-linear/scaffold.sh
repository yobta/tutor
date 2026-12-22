#!/bin/bash
. "$(cd "$(dirname "$0")" && pwd)/../../project.sh"

echo "- The history is linear. Rebase, then merge with \`git merge --ff-only\`." >> AGENTS.md

commit_project
