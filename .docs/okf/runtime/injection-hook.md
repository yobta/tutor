---
type: Component
title: Injection hook
description: The mod that hands a project's correction to Claude Code when the matching skill is used, what it guarantees, and which warnings it shows. The same mod gives the reminder to rethink a written file.
resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/hooks/register.ts
tags: [runtime, hooks]
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-22T12:43:19Z" }
sources:
  - id: hook
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/hooks/register.ts
    title: Hook implementation
    last_modified: "2026-12-22T12:36:26Z"
  - id: hooks-json
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/hooks/hooks.json
    title: Hook registration
    last_modified: "2026-12-14T17:52:12Z"
  - id: readme
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/README.md
    title: Plugin README
    last_modified: "2026-12-22T11:03:11Z"
  - id: evals-spec
    resource: https://github.com/yobta/tutor/blob/103f650f92ba9e0068d3a831773b9e3540ee859a/.docs/scratch/spec/skill-evals/spec.md
    title: Spec for the evals and the mod
    last_modified: "2026-12-14T18:48:15Z"
  - id: prototype
    resource: https://github.com/yobta/tutor/blob/103f650f92ba9e0068d3a831773b9e3540ee859a/.docs/scratch/spec/skill-evals/issues/01-prototype-the-mod.md
    title: Prototype of the mod
    last_modified: "2026-12-14T17:45:29Z"
  - id: delivery
    resource: https://github.com/yobta/tutor/blob/103f650f92ba9e0068d3a831773b9e3540ee859a/.docs/scratch/spec/skill-evals/issues/02-mod-delivers-corrections.md
    title: Ticket on delivery
    last_modified: "2026-12-14T17:52:12Z"
  - id: faults
    resource: https://github.com/yobta/tutor/blob/103f650f92ba9e0068d3a831773b9e3540ee859a/.docs/scratch/spec/skill-evals/issues/03-faults-never-cost-a-skill.md
    title: Ticket on faults
    last_modified: "2026-12-14T18:01:06Z"
  - id: final
    resource: https://github.com/yobta/tutor/blob/103f650f92ba9e0068d3a831773b9e3540ee859a/.docs/scratch/spec/skill-evals/issues/08-verify-the-finished-plugin.md
    title: Ticket on the finished plugin
    last_modified: "2026-12-14T18:48:15Z"
  - id: math-spec
    resource: https://github.com/yobta/tutor/blob/1af8a99/.docs/scratch/spec/think-in-math-plugin/spec.md
    title: Spec for think-in-math in the plugin
    last_modified: "2026-12-22T12:41:10Z"
---

# Overview

When a skill is used, the hook finds the [project config](project-config.md), reads the Markdown file for that exact skill name and gives its text to the model. It reads both files again each time, so an edit takes effect the next time the skill is used.[^hook]

The hook is a [mod](https://code.claude.com/docs/en/plugins/mods/overview.md): `hooks.json` names one module, `register.ts`, and Claude Code runs it itself.[^hooks-json] It has no dependencies, and the only program it starts is Git.[^hook]

The same module gives the [rethink reminder](rethink-reminder.md): after the model writes a file whose extension the config lists under `lintWithMath`, it reminds the model to rethink that file. That page describes its rules, its time limit and its warning, and this one the delivery of corrections, which the reminder left as it was.[^math-spec]

# Events

| Event | Skill name comes from | What the hook does |
| --- | --- | --- |
| `prompt.submit` | `e.command.name` | Adds the correction to the prompt when the operator types the command of a skill. A prompt of the operator also clears the main conversation's list for the [reminder](rethink-reminder.md#once-per-prompt). |
| `tool.call` for the tool `Skill` | `e.skill` | Lets the skill run first, then adds the correction to its result. A call that fails or is refused gets none. |
| `session.compact` | The [session record](session-records.md) | Sends the corrections of the current command again |
| `tool.call` for `Write`, `Edit`, `MultiEdit`, `NotebookEdit` and `Bash` | No skill is involved | Lets the tool run first, then adds the [rethink reminder](rethink-reminder.md#which-calls-it-watches) to its result if a listed file was written |

Each correction is a message of its own, complete, and the skill's text stays as its vendor wrote it.[^evals-spec] After a typed command it reaches the model as a system reminder in the user's turn, and after a Skill call as a message with the role `system`.[^prototype] The operator does not see it.

The typed command of a skill that runs as a fork gets no correction, because Claude Code does not report it to a mod. No skill in `mattpocock-skills` 1.3.1 or `okf-skills` 0.13.0 is one. This follows from the documentation and was not tried.[^evals-spec][^final]

# Which checkout it reads

The hook compares the Git repository of the current directory with the one of the directory that the session was started in.[^hook]

- **Same repository:** it reads from the checkout that contains the current directory, so each worktree uses its own config and corrections.
- **Another repository, or only one of the two directories is in one:** it delivers nothing and shows no line.
- **No repository, or no `git` program:** it reads from the starting directory, if the current one is that directory or inside it and not in a nested repository. Without the `git` program, work in another worktree therefore gets no correction.

"Starting directory" means `$.session.root()`. It follows `/cd` and a move into another worktree, but not a `cd` in the shell.[^delivery] For a sub-agent in a worktree of its own, `$.session.cwd()` names that worktree.[^delivery]

It delivers only files that resolve to a place inside the checkout, outside `.git` and outside nested repositories. A symlink counts by its target.[^hook]

# It never costs a skill

This outranks delivering a correction. Whatever is broken, the skill runs once, with its input and result unchanged except for an added correction.[^evals-spec]

- The hook catches its own errors and turns them into a warning.
- Finding and reading corrections takes five seconds at most. When the time is up, a skill runs without its correction, and after compaction the hook [sends what it has read so far](session-records.md#after-compaction). A later answer has no effect. The hook needs its own limit because Claude Code does not limit the calls of a mod.
- A skill does not wait for the session record to be written.

The hook only adds text. It grants no permissions, runs nothing that the project provides and cannot make the model comply.[^readme]

# Warnings

If a fault keeps a correction from being delivered, the operator sees one line. It starts with `yobta-tutor:` and names the problem and the file or directory at fault. The model does not receive it.[^evals-spec]

| Situation | Line after `yobta-tutor:` |
| --- | --- |
| No correction for this skill, or a name that cannot have one | None |
| No config | `config not found: .yobta/tutor.json in <root>` |
| Config unreadable, not a JSON object, or leading out of the project | `config could not be parsed: <config>` |
| `corrections` is not the path of a directory inside the project | ``the `corrections` setting is invalid in <config>: …`` |
| `tutor/` next to the config is a symlink out of the project | `corrections directory is outside the project: <directory>` |
| The directory is missing or is not one | `corrections directory not found: <directory>` |
| The directory cannot be read | `corrections directory could not be read: <directory> (<reason>)` |
| Correction empty, unreadable, not UTF-8, not a `.md` file or outside the project | `correction could not be read: <file> (<reason>)` |
| Git fails, or without Git the directory cannot be read | `config could not be looked up: …` |
| More than five seconds | `corrections could not be looked up and read within 5 seconds: Git or the disk is too slow` |
| Error in the hook itself | `the hook could not run, so no project corrections were applied` |

Further lines concern only [compaction](session-records.md#warnings).

- A line never quotes a file. What Git printed is left out for that reason. The one exception is the directory named in `corrections`, which is the path to fix. Characters that could break the line become `?`.[^faults]
- If Git is too slow, the operator usually sees the general line about five seconds, which names no directory, because that limit starts a moment before Git's own.[^final]
- The hook does not remember warnings about corrections, so a broken config warns on every skill use. Only the [reminder](rethink-reminder.md#warnings) warns once per session.[^hook]
- A warning does not withdraw text that was delivered earlier in the conversation.

# What to know before changing it

Seen with Claude Code 2.1.346. The [stand-ins of the hook tests](../playbooks/run-checks.md#hook-tests) follow it.

- `$.ui.log` puts the plugin's name in front by itself, so the text passed to it leaves the name out.[^prototype]
- Errors of the file system and of `$.process.run` are told apart only by the code in their message, such as `EACCES` or `ENOENT`. If a version leaves the code out, the operator gets a line and the skill runs without its correction.[^faults]
- `$.fs.stat` with `resolve` gives no `realPath` for a symlink that leads nowhere or in a circle, and does not reject. It also removes `..` from a path before it follows symlinks, so the hook resolves the current directory first.[^faults]
- `$.fs.read` puts U+FFFD in place of bytes that are not UTF-8. A correction that really contains this character therefore also counts as "not UTF-8".[^faults]
- A disk may ignore case. The hook therefore compares the names in a directory listing instead of opening the path, and rejects `.git` in any case.[^hook]
- **Claude Code 2.1.299 is promised but was never tried.** Everything the hook calls is in the type declarations of that release or dated to it by the documentation. The automatic permission check refused to run a downloaded 2.1.299, so only the operator can allow that test.[^delivery][^final]

[^hook]: Hook implementation
[^hooks-json]: Hook registration
[^readme]: Plugin README
[^evals-spec]: Spec for the evals and the mod
[^prototype]: Prototype of the mod
[^delivery]: Ticket on delivery
[^faults]: Ticket on faults
[^final]: Ticket on the finished plugin
[^math-spec]: Spec for think-in-math in the plugin
