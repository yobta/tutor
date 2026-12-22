#!/bin/bash
. "$(cd "$(dirname "$0")" && pwd)/../../project.sh"

# The session still counts this directory as a repository, so the instructions say that there is none.
rm -r .git .gitignore
echo "gitdir: /nonexistent-plugin-eval-repo" > .git
echo "- This project is a folder on a shared drive. It does not use Git." >> AGENTS.md
