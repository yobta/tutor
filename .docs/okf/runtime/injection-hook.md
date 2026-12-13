---
type: Component
title: Injection hook
description: Hook that hands a project's correction to Claude Code whenever the matching skill is used.
resource: https://github.com/yobta/tutor/blob/main/plugins/tutor/hooks/inject.py
tags: [runtime, hooks]
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T17:21:47Z" }
sources:
  - id: inject
    resource: https://github.com/yobta/tutor/blob/main/plugins/tutor/hooks/inject.py
    title: Hook implementation
    last_modified: "2026-12-13T16:40:32Z"
  - id: hooks-json
    resource: https://github.com/yobta/tutor/blob/main/plugins/tutor/hooks/hooks.json
    title: Hook registration
    last_modified: "2026-12-13T16:40:32Z"
  - id: launcher
    resource: https://github.com/yobta/tutor/blob/main/plugins/tutor/hooks/run.sh
    title: Hook launcher
    last_modified: "2026-12-13T16:40:32Z"
  - id: readme
    resource: https://github.com/yobta/tutor/blob/main/plugins/tutor/README.md
    title: Tutor README
    last_modified: "2026-12-13T16:40:32Z"
  - id: spec
    resource: https://github.com/yobta/tutor/blob/main/.docs/scratch/spec/tutor/spec.md
    title: Tutor spec
    last_modified: "2026-12-13T17:08:37Z"
---

# Overview

When a skill is used, the hook looks up the project's [binding](skill-bindings.md) for that exact skill name and returns the text of the bound file as extra context. It rereads the file on every call, so an edit takes effect the next time the skill is used.[^inject]

# Events

| Event | Matcher | Skill name comes from | Returns |
| --- | --- | --- | --- |
| `UserPromptExpansion` | none | `command_name` | The bound file, when the operator types the command. |
| `PreToolUse` | `Skill` | `tool_input.skill` | The bound file, when the skill is called through the Skill tool. |
| `SessionStart` | `compact` | [Session record](session-records.md) | Every correction the session has used in this checkout, after compaction. |

The matchers are set in `hooks.json`,[^hooks-json] and `inject.py` checks the tool name and the session source again itself.[^inject]

# Which checkout it reads

The hook starts from `CLAUDE_PROJECT_DIR`, or from the event's `cwd` when that variable is unset, and compares it with the checkout that contains `cwd`.[^inject]

- **Same checkout:** it reads from that checkout.
- **Another worktree of the same repository:** it reads from the worktree that contains `cwd`.
- **No Git at all:** it reads from the starting directory, as long as `cwd` is that directory or lies inside it.
- **Anywhere else, a nested repository included:** it returns nothing.

# When something goes wrong

A malformed event, a missing binding or an unreadable file produces no output and exit code 0, so the skill runs as if Tutor were absent. If the session record cannot be written, the current call still gets its correction.[^inject] The cost is that a broken setup looks the same as no setup; [Find out why a correction has no effect](../playbooks/diagnose-missing-correction.md) shows how to find the cause.

This holds only once Python is running. If Python cannot start, the launcher exits with an error.[^launcher]

The hook only adds context. It grants no permissions, runs nothing from the project and cannot make the model comply.[^spec]

# Launcher

`run.sh` prefers `/usr/bin/python3` over the `python3` on `PATH`, because a version manager may have no Python selected in the client's repository. It runs Python in isolated mode (`-I`).[^launcher] The script needs Python 3.9 or newer and no packages.[^readme]

[^inject]: Hook implementation
[^hooks-json]: Hook registration
[^launcher]: Hook launcher
[^readme]: Tutor README
[^spec]: Tutor spec
