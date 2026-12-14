# The project that every case starts from. Sourced by the scaffold script of a case.
set -eu

mkdir -p .docs/agents src

cat > README.md <<'END'
# Room booking

Books meeting rooms for a small office.
END

cat > AGENTS.md <<'END'
# Instructions for agents

- The issue tracker is described in `.docs/agents/issue-tracker.md`.
- Run `npm test` before every commit.
END

cat > .docs/agents/issue-tracker.md <<'END'
# Issue tracker

- A spec is `.docs/specs/<name>/spec.md`.
- A ticket is `.docs/specs/<name>/<NN>-<title>.md` and lists the tickets that block it.
END

cat > src/booking.js <<'END'
export function overlaps(a, b) {
  return a.from < b.to && b.from < a.to
}
END

cat > .gitignore <<'END'
node_modules/
END

git init -q --template= -b main

commit_project() {
  git add -A
  git -c user.name=Eval -c user.email=eval@example.com commit -q -m "Start the project"
}
