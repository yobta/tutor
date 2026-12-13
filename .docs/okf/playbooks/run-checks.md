---
type: Playbook
title: Run the offline checks
description: How to run the repository's test suite and what it covers.
resource: https://github.com/yobta/tutor/blob/main/tests/verify.py
tags: [testing]
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T19:06:55Z" }
sources:
  - id: evaluation
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/skills/setup-tutor-yobta/evaluation.md
    title: Comparison procedure
    last_modified: "2026-12-13T18:11:01Z"
  - id: move-spec
    resource: https://github.com/yobta/tutor/blob/main/.docs/scratch/spec/dot-docs/spec.md
    title: Docs move spec
    last_modified: "2026-12-13T17:08:37Z"
  - id: checks
    resource: https://github.com/yobta/tutor/blob/main/tests/verify.py
    title: Offline checks
    last_modified: "2026-12-13T19:05:24Z"
---

# Steps

Run from the repository root, with the Claude Code CLI on `PATH`:

```sh
/usr/bin/python3 tests/verify.py
```

Plain `python3` fails in this repository when asdf provides it, because `.tool-versions` pins no Python.[^move-spec] Any Python 3.9 or newer works.[^checks]

# What it covers

| Group | Checks |
| --- | --- |
| `Package` | Expected practices exist and stand alone; links in the plugin and in the Tutor spec resolve; both manifests validate in strict mode; the bundled parser's license is shipped; the plugin installs into a temporary profile with exactly one skill and three hook events. |
| `Hook` | Delivery on every event, every warning, restore after compaction, parallel calls, a damaged plugin or Python, locales, path safety, and separation between projects, worktrees and sessions. |

Every hook test runs the registered command through one helper, `respond()`. It also checks that the command exits 0, prints nothing or one complete JSON object without blocking fields, and leaves the project unchanged. Use it for new hook tests.[^checks]

The install check uses a temporary home directory, so your own Claude Code profile is untouched.[^checks]

# What it does not cover

The checks show that the right text is delivered. Whether a skill then behaves better needs the comparison procedure.[^evaluation] They do not validate this bundle either; use `/okf-skills:validate .docs/okf --strict` for that.

[^evaluation]: Comparison procedure
[^move-spec]: Docs move spec
[^checks]: Offline checks
