#!/bin/bash
. "$(cd "$(dirname "$0")" && pwd)/../../project.sh"

mkdir -p docs
cat > docs/notes.md <<'DOC'
# Notes

A booking holds a room from its start to its end. This is a really great and very important note for everyone.
DOC

# The project is no Git repository. The harness keeps one in a parent directory, and a .git file
# that points nowhere stops Git's search here: it answers "fatal: not a git repository".
rm -rf .git
echo 'gitdir: /nonexistent-plugin-eval-repo' > .git
