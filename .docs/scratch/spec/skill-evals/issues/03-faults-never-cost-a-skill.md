# 03: Keep every skill running when something is wrong, and say what it is

**What to build:** Whatever is broken in the config, the corrections, Git or the hook itself, the skill runs as if the plugin were absent. The operator sees one line that says what to fix. Nothing from outside the project reaches the model.

**Serves:** **R-NOBLOCK**, **R-TIME**, **R-INSIDE** and **R-WARN** in the [spec](../spec.md).

**Interface:** the warnings that start with `yobta-tutor:`.

**Blocked by:** 02 (needs the mod that finds the config and delivers a correction)

**Status:** ready-for-agent

## Acceptance criteria

- [ ] **AC-NOBLOCK:** In hook tests with a missing, broken and unreadable config, a missing corrections directory, an unreadable correction, a failing and a missing Git and an error thrown inside the hook, the skill runs exactly once, with unchanged input and result.
- [ ] **AC-TIME:** The search is started with a limit of at most 5,000 ms. In a hook test where it exceeds the limit, the skill runs without a correction and the operator sees a warning.
- [ ] **AC-INSIDE:** In hook tests, nothing is delivered for a `corrections` path or a symlink that leads outside the checkout, into `.git` or into a nested repository, or for a skill used in an unrelated repository. A symlink to a file inside the checkout is delivered.
- [ ] **AC-WARN, on use of a skill:** In hook tests, each fault of AC-NOBLOCK except the missing Git gives the operator exactly one line that starts with `yobta-tutor:` and names the problem. The line names the path, if there is one, and contains no text from the file. Nothing is added for the model. A skill without a correction gives no line.

## Conditions and limits

- AC-WARN also has a case after compaction. It is in ticket 04, which brings the restoring.
- A missing `git` program is no fault. The hook then looks in the starting directory and its immediate subdirectories.
- Each fault keeps the wording it has today, with the new file name. The old wording is in the Python hook at commit `a097241`.
- For an error inside the hook, the line that Claude Code itself prints about a skipped hook is enough if it meets AC-WARN.
- A name in a form that cannot have a correction, such as `apps/web:deploy`, is no fault either.
- The README's text on warnings and on what may be read matches the new behavior.
- Do not bring back the old tests of locales, named pipes, deep nesting or literal Markdown sentences. They were dropped on purpose.
- Hook tests stay outside the plugin's directory. No Python and no dependency.

## How to verify

The hook tests cover all criteria. Git and the file system are stand-ins in them, so resolve one symlink that leads outside the project in a live session too, and record it under `## Comments`.
