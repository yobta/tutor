#!/bin/bash
. "$(cd "$(dirname "$0")" && pwd)/../../project.sh"

mkdir -p docs
cat > docs/hours.txt <<'DOC'
The office is open on weekdays from 8:00 to 20:00, and it is closed on weekends.
DOC

commit_project
