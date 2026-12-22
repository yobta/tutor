#!/bin/bash
. "$(cd "$(dirname "$0")" && pwd)/../../project.sh"

# Another plugin of the family is in use, at two depths.
mkdir -p .docs/.yobta .docs/agents/.yobta
echo '{ "language": "en" }' > .docs/.yobta/glossary.json
echo '{ "language": "de" }' > .docs/agents/.yobta/glossary.json

commit_project
