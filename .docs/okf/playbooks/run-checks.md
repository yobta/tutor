---
type: Playbook
title: Run the offline checks
description: How to run the repository's test suite and what it covers.
resource: https://github.com/yobta/tutor/blob/main/tests/verify.py
tags: [testing]
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-14T14:21:25Z" }
sources:
  - id: evaluation
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/skills/setup-tutor-yobta/evaluation.md
    title: Comparison procedure
    last_modified: "2026-12-13T18:11:01Z"
  - id: move-spec
    resource: https://github.com/yobta/tutor/blob/0e0037fb7c4fc7d058fd1b831ce8bf7f6c92b4f9/.docs/scratch/spec/dot-docs/spec.md
    title: Docs move spec
    last_modified: "2026-12-13T18:22:09Z"
  - id: config-spec
    resource: https://github.com/yobta/tutor/blob/0e0037fb7c4fc7d058fd1b831ce8bf7f6c92b4f9/.docs/scratch/spec/project-config/spec.md
    title: Project config spec
    last_modified: "2026-12-13T19:11:37Z"
  - id: checks
    resource: https://github.com/yobta/tutor/blob/main/tests/verify.py
    title: Offline checks
    last_modified: "2026-12-14T13:11:36Z"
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
| `Package` | Expected practices exist and stand alone; each of them except `grilling` has the line about the project's branching strategy under Pre; the setup skill links to both starting points for a strategy; links in shipped files resolve and stay inside the package; both manifests validate in strict mode; the bundled parser's license is shipped; the plugin installs into a temporary profile with exactly one skill and three hook events. |
| `Hook` | Delivery on every event, every warning, restore after compaction, parallel calls, a damaged plugin or Python, locales, path safety, and separation between projects, worktrees and sessions. |

Every hook test that sends an event does so through one helper, `respond()`. The helper runs the registered command and checks that the command exits 0, prints nothing or one complete JSON object without blocking fields, and leaves the project unchanged.[^checks]

The install check uses a temporary home directory, so your own Claude Code profile is untouched.[^checks]

# Adding a test

A good test sees what Claude Code sees. It runs the registered command with an event on standard input, then checks the exit code, the output and the project's files. It does not import the hook's functions. Package tests drive the Claude Code CLI in a temporary profile.[^config-spec]

- Send the event through `respond()`, so that the new test also checks that the hook does no harm.
- Give every failure the hook can meet a test that checks both the delivered text and the warning.[^config-spec]

# What it does not cover

The checks show that the right text is delivered. Whether a skill then behaves better needs the comparison procedure.[^evaluation] How to try a practice or a whole flow is described in [Revise a practice](revise-practice.md#trying-a-text-in-sessions). They do not validate this bundle either; use `/okf-skills:validate .docs/okf --strict` for that.

[^evaluation]: Comparison procedure
[^move-spec]: Docs move spec
[^config-spec]: Project config spec
[^checks]: Offline checks
