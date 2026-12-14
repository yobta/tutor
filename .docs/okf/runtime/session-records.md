---
type: Data Store
title: Session records
description: The list of skills that each session keeps, how the hook uses it to send corrections again after compaction, and what does not come back.
tags: [runtime, storage, compaction]
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-14T18:55:08Z" }
sources:
  - id: hook
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/hooks/register.ts
    title: Hook implementation
    last_modified: "2026-12-14T18:48:15Z"
  - id: readme
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/README.md
    title: Plugin README
    last_modified: "2026-12-14T18:44:50Z"
  - id: evals-spec
    resource: https://github.com/yobta/tutor/blob/103f650f92ba9e0068d3a831773b9e3540ee859a/.docs/scratch/spec/skill-evals/spec.md
    title: Spec for the evals and the mod
    last_modified: "2026-12-14T18:48:15Z"
  - id: prototype
    resource: https://github.com/yobta/tutor/blob/103f650f92ba9e0068d3a831773b9e3540ee859a/.docs/scratch/spec/skill-evals/issues/01-prototype-the-mod.md
    title: Prototype of the mod
    last_modified: "2026-12-14T17:45:29Z"
  - id: compaction
    resource: https://github.com/yobta/tutor/blob/103f650f92ba9e0068d3a831773b9e3540ee859a/.docs/scratch/spec/skill-evals/issues/04-corrections-survive-compaction.md
    title: Ticket on compaction
    last_modified: "2026-12-14T18:13:07Z"
---

# Overview

Compaction can drop corrections that were delivered earlier in a conversation. The [injection hook](injection-hook.md) therefore keeps a list of skills for each session and sends their corrections again after compaction.[^hook] The list covers the last command that the operator typed and what it led to, so the rules of an earlier task do not steer the current one.[^evals-spec]

# What is on the list

| Event | Effect on the list |
| --- | --- |
| The operator types the command of a skill | Starts anew with this skill, also if it has no correction |
| The model calls a skill | Joins the list, once |
| A schedule or another plugin sends a command | Joins the list |
| A sub-agent calls a skill | None |
| A Skill call fails, or another hook stops the command | None |
| Anyone sends a command that ships with Claude Code | None, unless the project has a correction for it. Then it counts like any other command. |

"Types" covers the terminal, Remote Control, `claude -p` and the SDK. If the operator has typed no command of a skill, the list starts with the conversation.[^hook] A command typed during a running turn counts when its own turn starts.[^compaction]

Commands that ship with Claude Code are treated alike, because it does not tell its own commands, such as `/init`, from the skills it brings along, such as `/simplify`: it reports both with the source `builtin`. `/compact`, `/model`, `/cost` and `/context` are not reported to the hook at all.[^compaction]

# Schema

Claude Code keeps the list through `$.store`, in `~/.claude/plugins/store/`.[^readme]

| Part | Content |
| --- | --- |
| Key | The session ID |
| Value | The names of the skills in the order of their first use. Names without a correction are included, so one written later in the session also comes back. |

- Resuming a session keeps its list. Only the newest 1,000 sessions are kept.[^hook]
- Within a process, one change starts when the one before is done, so parallel Skill calls do not overwrite each other. Across processes, each session writes only its own entry. Four processes with 30 writes each into one store lost none.[^compaction]
- `$.state` with `lasts: 'transcript'` would fit the purpose too, but it exists only since Claude Code 2.1.333, and the plugin promises 2.1.299.[^prototype]

# After compaction

The hook looks up every listed name through the current [project config](project-config.md) and sends each correction as a message of its own, with the text that the file has at that moment.[^hook]

| Situation | Result |
| --- | --- |
| The list is empty | Nothing is sent and no warning appears, even without a config. |
| Two skills have the same text | It is sent once. |
| A correction was deleted | It is left out without a warning. |
| Some corrections cannot be read | The others are sent, and one warning names those that failed. |
| The config or the directory is wrong | Nothing is sent, with one warning. |
| The five seconds run out | What was read until then is sent, with a warning. |
| The compaction was skipped, computed ahead of time or belongs to a sub-agent | Nothing is sent. |

**Why separate messages:** according to its documentation, Claude Code [caps the text that a classic hook adds at 10,000 characters](https://code.claude.com/docs/en/hooks.md) and replaces a longer one with a path and a preview. The bundled practices for `grilling`, `to-spec`, `to-tickets` and `implement` together exceed that in one ordinary sequence of work.[^evals-spec]

**Why `$.session.append`:** of three ways that were tried, only this one meets all needs. `additionalContext` from a classic `SessionStart` hook merges all corrections into one message. Messages added to the result of `session.compact` fill the operator's screen with every correction in full, drawn like prompts they typed. An appended message stays separate and unseen, and the model is told that it comes from the plugin and not from the user.[^prototype] It can stand before the summary in the request instead of after it, which changes nothing the hook promises.

# Warnings

These lines add to the [warnings of the hook](injection-hook.md#warnings):[^hook]

- `corrections could not be read: <file> (<reason>); <file> (<reason>)`, if several files fail
- `the correction may not be restored after compaction: the list of used skills could not be stored`. The skill still got its correction.
- `the corrections could not be restored after compaction: the list of used skills could not be read`

# What does not come back

- **On Team and Enterprise plans and on machines with managed settings,** nothing returns, because Claude Code does not pass the compaction event to installed mods. No such client exists today, so the operator accepted this.[^readme][^evals-spec]
- **In a sub-agent's own conversation,** nothing returns. This is out of scope.[^evals-spec]
- **If the session ends between `/compact` and the next prompt,** the messages are lost, because until then they only wait. The list survives, so the next compaction sends them again.[^prototype]

After two `/compact` in a row without a prompt between them, the model gets each correction twice. The copies are equal and cost only tokens.[^compaction]

`/rewind` does not rewind the list, and a forked session starts with an empty one. Both follow from the store and were not tried.[^compaction]

[^hook]: Hook implementation
[^readme]: Plugin README
[^evals-spec]: Spec for the evals and the mod
[^prototype]: Prototype of the mod
[^compaction]: Ticket on compaction
