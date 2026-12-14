---
type: Component
title: Injection hook
description: Hook that hands a project's correction to Claude Code whenever the matching skill is used.
resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/hooks/inject.py
tags: [runtime, hooks]
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-14T12:50:03Z" }
sources:
  - id: inject
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/hooks/inject.py
    title: Hook implementation
    last_modified: "2026-12-13T19:05:24Z"
  - id: hooks-json
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/hooks/hooks.json
    title: Hook registration
    last_modified: "2026-12-13T18:22:24Z"
  - id: config-spec
    resource: https://github.com/yobta/tutor/blob/0e0037fb7c4fc7d058fd1b831ce8bf7f6c92b4f9/.docs/scratch/spec/project-config/spec.md
    title: Project config spec
    last_modified: "2026-12-13T19:11:37Z"
  - id: launcher
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/hooks/run.sh
    title: Hook launcher
    last_modified: "2026-12-13T18:31:36Z"
  - id: sessions-seen
    resource: https://github.com/yobta/tutor/blob/0e0037fb7c4fc7d058fd1b831ce8bf7f6c92b4f9/.docs/scratch/spec/project-config/issues/02-harmless-hook.md
    title: Observed hook warnings
    last_modified: "2026-12-13T19:07:52Z"
  - id: readme
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/README.md
    title: Plugin README
    last_modified: "2026-12-13T19:03:47Z"
  - id: spec
    resource: https://github.com/yobta/tutor/blob/0e0037fb7c4fc7d058fd1b831ce8bf7f6c92b4f9/.docs/scratch/spec/tutor/spec.md
    title: Tutor spec
    last_modified: "2026-12-13T18:40:28Z"
---

# Overview

When a skill is used, the hook reads the [project config](project-config.md), finds the Markdown file for that exact skill name and returns its text as extra context. It rereads both on every call, so an edit takes effect the next time the skill is used.[^inject]

# Events

| Event | Matcher | Skill name comes from | Returns |
| --- | --- | --- | --- |
| `UserPromptExpansion` | none | `command_name` | The correction, when the operator types the command. |
| `PreToolUse` | `Skill` | `tool_input.skill` | The correction, when the skill is called through the Skill tool. |
| `SessionStart` | `compact` | [Session record](session-records.md) | Every correction the session has used in this checkout, after compaction. |

The matchers are set in `hooks.json`,[^hooks-json] and `inject.py` checks the tool name and the session source again itself.[^inject]

The text travels in `hookSpecificOutput.additionalContext`, next to the event's name in `hookEventName`.[^inject] The operator does not see it: on screen, nothing shows that a correction was delivered.[^sessions-seen]

# Which checkout it reads

The hook starts from `CLAUDE_PROJECT_DIR`, or from the event's `cwd` when that variable is unset, and compares it with the checkout that contains `cwd`.[^inject]

- **Same checkout:** it reads from that checkout.
- **Another worktree of the same repository:** it reads from the worktree that contains `cwd`.
- **No Git at all:** it reads from the starting directory, as long as `cwd` is that directory or lies inside it.
- **Anywhere else, a nested repository included:** it returns nothing.

# It never blocks a skill

This outranks delivering a correction. For every input and every state of the disk:[^config-spec]

- The registered command exits 0, even if the launcher itself is missing.[^hooks-json]
- Claude Code cancels the hook after 5 seconds.[^hooks-json] The default of 600 seconds would let a stalled disk hold up a skill for ten minutes.[^config-spec]
- Standard output is empty or one complete JSON object. If Python fails in any way, the launcher discards its output and prints a fixed warning.[^launcher]
- The output never holds a permission decision, a block or a stop, and the hook never writes to the project.

Exit code 2 is the danger: Claude Code treats it as an order to block the call, and Python returns it when a script is missing.[^config-spec]

# Warnings

When no correction arrives because something is wrong, the operator gets a warning of one line, as long as something is left to report it. It starts with `yobta-tutor:` and names the problem and any path involved. Apart from paths, it never quotes what a file contains.[^config-spec]

The warning travels in `systemMessage`. Standard error is not used, because the Claude Code documentation names no reader for it when a hook exits 0.[^config-spec] The documentation also leaves the following open, so it was observed in real sessions of Claude Code 2.1.346, on all three events:[^sessions-seen]

- The operator sees the warning, with the event's name in front of it, as in `PreToolUse:Skill says: yobta-tutor: …`.
- The model does not receive it.
- One response can carry both a warning and a correction.

| Situation | Warning |
| --- | --- |
| No correction for this skill, or an event that is not for the hook | None |
| No config | Config not found |
| Config unreadable or not TOML | Config could not be parsed |
| `corrections` missing, not a string, or outside the project | Setting is invalid |
| Configured directory missing or not a directory | Directory not found |
| Correction empty, unreadable, not UTF-8, or outside the project | Correction could not be read, with the reason |
| Malformed event, unexpected error, or Python cannot run the hook | The hook could not run |
| Launcher missing, or the hook is cancelled at the timeout | None, because nothing is left to report it |

Two more warnings concern what is restored after compaction. The [session records](session-records.md) concept describes them.

The hook does not remember past warnings, so a broken config warns on every skill use. `Problem` in `inject.py` carries the specific warnings. Any other exception ends the run, and the launcher prints the generic one.[^inject]

A warning does not withdraw text that was injected earlier in the conversation.[^readme]

# Launcher

`run.sh` prefers `/usr/bin/python3` over the `python3` on `PATH`, because a version manager may have no Python selected in the client's repository. It runs Python in isolated mode (`-I`), so modules in the project are never imported, and without writing bytecode (`-B`), because the plugin may lie inside the project.[^launcher] The script needs Python 3.9 or newer and no installed packages.[^readme]

The hook only adds context. It grants no permissions, runs nothing from the project and cannot make the model comply.[^spec]

[^inject]: Hook implementation
[^hooks-json]: Hook registration
[^config-spec]: Project config spec
[^launcher]: Hook launcher
[^sessions-seen]: Observed hook warnings
[^readme]: Plugin README
[^spec]: Tutor spec
