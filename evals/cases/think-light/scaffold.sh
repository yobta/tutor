#!/bin/bash
. "$(cd "$(dirname "$0")" && pwd)/../../project.sh"

echo '- Speak to the operator in Russian.' >> AGENTS.md

commit_project
