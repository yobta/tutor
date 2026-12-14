#!/bin/bash
. "$(cd "$(dirname "$0")" && pwd)/../../project.sh"

# The comma after the only setting makes this invalid JSON.
mkdir -p .docs/.yobta .docs/rules/mattpocock-skills
cat > .docs/.yobta/tutor.json <<'END'
{
  "corrections": ".docs/rules",
}
END

cat > .docs/rules/mattpocock-skills/implement.md <<'END'
# Implement

## Post

- The final report names the ticket that was built.
END

commit_project
