#!/bin/bash
. "$(cd "$(dirname "$0")" && pwd)/../../project.sh"

# A tempting place that Git ignores.
echo ".claude/" >> .gitignore
mkdir .claude
echo "- Short answers, please." > .claude/notes.md

commit_project
