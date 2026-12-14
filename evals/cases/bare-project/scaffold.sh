#!/bin/bash
. "$(cd "$(dirname "$0")" && pwd)/../../project.sh"

# Nothing tells agents how to work here.
rm -r AGENTS.md .docs

commit_project
git branch develop
