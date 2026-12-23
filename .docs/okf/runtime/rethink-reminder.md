---
type: Component
title: Rethink reminder
description: The part of the mod that, in a project whose config sets lintWithMath, reminds the model to rethink each file it writes with a listed extension. Which calls it watches, how it finds files written through Bash, when it stays silent, and its time limit and warning.
resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/hooks/register.ts
tags: [runtime, hooks, rethink]
generated: { by: claude-code/claude-opus-5-6, at: "2026-12-23T10:40:36Z" }
sources:
  - id: hook
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/hooks/register.ts
    title: Hook implementation
    last_modified: "2026-12-22T12:36:26Z"
  - id: readme
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/README.md
    title: Plugin README
    last_modified: "2026-12-22T11:03:11Z"
  - id: spec
    resource: https://github.com/yobta/tutor/blob/1af8a99/.docs/scratch/spec/think-in-math-plugin/spec.md
    title: Spec for think-in-math in the plugin
    last_modified: "2026-12-22T12:41:10Z"
  - id: write-ticket
    resource: https://github.com/yobta/tutor/blob/1af8a99/.docs/scratch/spec/think-in-math-plugin/issues/01-ship-the-skill-with-the-reminder.md
    title: Ticket on the skill and the reminder after Write and Edit
    last_modified: "2026-12-22T12:41:10Z"
  - id: bash-ticket
    resource: https://github.com/yobta/tutor/blob/1af8a99/.docs/scratch/spec/think-in-math-plugin/issues/02-remind-after-bash-writes.md
    title: Ticket on the reminder after Bash
    last_modified: "2026-12-22T12:41:10Z"
  - id: final
    resource: https://github.com/yobta/tutor/blob/1af8a99/.docs/scratch/spec/think-in-math-plugin/issues/06-check-the-finished-plugin.md
    title: Ticket on the finished plugin
    last_modified: "2026-12-22T12:41:10Z"
---

# Overview

When the model writes a file whose extension the project lists under `lintWithMath`, it reads one reminder right after the tool's result: call [`yobta-tutor:think-in-math`](../thinking/think-in-math.md) with `--rethink` and that file. The operator does not see the reminder. Without the key nothing happens, so a client opts in by setting it, by hand or through [setup](../setup/setup-skill.md#the-rethink-reminder).[^spec]

The reminder lives in the same module as the delivery of corrections, the [injection hook](injection-hook.md), and needs nothing but Git. It replaced two older hooks of the skill, one in `sh` and one in Node. The Node hook came from the skill's frontmatter and worked only after the skill was called in a session, the `sh` hook skipped every path under `worktrees`, and no project could turn either off. Nothing reads their state files any more, which stay in the temporary directory until the system removes them.[^spec]

The reminder only asks. Nothing blocks the end of a turn, and the model can still ignore the reminder: the operator chose a reminder over a block. A rethink that the model or the operator calls works with or without the key.[^spec]

# When it is on

The config that counts is the one the [existing search](project-config.md#how-it-is-found) finds from the directory of the written file, so each worktree follows its own config. A file in a checkout of an unrelated repository gets no reminder, even if the session's own config sets the key. Without Git, the rule for a project without Git applies.[^spec][^hook]

| `lintWithMath` | Effect |
| --- | --- |
| An array | Each element that is a string starting with a dot is an extension. It matches the end of a file name, case included. Other elements are skipped silently. |
| `[]` | The key is set, but no file matches. [Setup](../setup/setup-skill.md#the-rethink-reminder) writes this value when the operator declines the reminder or turns it off. |
| Missing, or not an array | No reminder |

`[".md", 1, "mdx", ".mdx"]` therefore reminds of `a.md` and `b.mdx`, and not of `c.MD` or `d.txt`.[^spec][^bash-ticket]

In each of these cases the model gets nothing and the operator sees no line: no config, a broken config, no key, a value that is not an array, and a fault such as a failing Git that keeps the hook from reading the config.[^spec]

# Which calls it watches

The hook looks at every finished call of these tools, in the main conversation and in sub-agents:[^spec]

| Tool | Written file |
| --- | --- |
| `Write`, `Edit`, `MultiEdit` | The file in `file_path` |
| `NotebookEdit` | The file in `notebook_path` |
| `Bash` | Each listed file the command changed, as [found below](#files-written-through-bash) |

- A denied call gets nothing.
- A call of the first four tools that ended with an error gets nothing, and neither does one whose path is not absolute.[^write-ticket]
- A `Bash` call counts whether or not it ended with an error, because a command that exits with 1 may have written its file.[^spec]

The matcher for the four tools is a pattern built from one table of the tools and their path arguments, which the hook tests import too. Claude Code 2.1.354 has no `MultiEdit`, so a plain list of names failed `claude plugin validate --strict` with a type error. The validator shows the pattern as `tool=?`.[^write-ticket]

The hook filters nothing else. It names a generated page, a resolved spec or an ignored file that `Write` wrote, and the History rule of the skill decides to skip it.[^spec]

# Files written through Bash

`Bash` names no file, so the hook asks Git before and after the command, in the root of the active checkout:[^hook]

```sh
git status --porcelain -z --untracked-files=all
```

It also reads the modification time of each listed file. A file counts as written if it is new in the list after the call, or if its state or its modification time changed during the call.[^spec] The files of one reminder are sorted by path.[^bash-ticket]

- **Cost only with the key.** The hook asks Git only when the config of the session's current directory lists at least one extension, so projects without the key pay nothing. It reads that config once, in the look before the command, and a change of the key during the call counts from the next call.[^bash-ticket]
- **A deleted file** is not named, because it was not written.[^bash-ticket]
- **A rename** makes Git name the new path and, in the next entry, the old one. The hook skips the old one.[^bash-ticket]
- **A file that cannot be read** counts by its Git status alone. If it can be read on one side of the call and not on the other, only its status is compared, so a call that only changes whether it can be read brings no reminder. The other files still count. Because a write that leaves the status of such a file unchanged is not seen, any such file gives the operator the session's [one line](#warnings).[^bash-ticket]
- **Symlinks.** Git answers with real paths. A file inside the session's directory is named from there, whether its path starts with the directory's own spelling or with its real path. On macOS, `/tmp` and `/var` are such symlinks.[^bash-ticket]

What the hook cannot see:[^spec][^readme]

- files that Git ignores;
- files outside the active checkout;
- any file, without Git;
- the write of a background command after its call returned. It is seen only if it lands during a later `Bash` call, and that call's reminder names it.

A file that another process writes during the call is named as well.

`$.vcs.status` was rejected. It names an untracked directory as one entry, such as `notes/`, so it misses an append to a file inside it, and it took 41–76 ms per call where the Git command took 10–32 ms.[^spec]

# The reminder

For a call with counted files, the model reads this text after the tool's result, with the files separated by spaces:[^spec]

```
You have just written <files>. Before you end this turn, call the Skill tool: yobta-tutor:think-in-math with --rethink and these files. Skip it only if this write was itself the fix from a rethink. The hook started this rethink: write only the files the command of this turn lets you write, and give the proposed text for the rest.
```

- A file inside the session's current directory is named by its path from there, any other by its absolute path.[^spec]
- One call brings at most one reminder, which names all its counted files.[^spec]
- `RETHINK.md` recognises a rethink that the hook started by the last sentence, which therefore has to stay word for word.[^write-ticket] Such a rethink [may write](../thinking/think-in-math.md#rethink) only what the command of the turn allows.

# Once per prompt

Each agent is reminded of a file at most once between two prompts of the operator, so the fix from a rethink starts no second rethink.[^spec]

- Each agent keeps a list of the real paths it was reminded of. A `Write` through a symlink and a `Bash` write of the same file therefore bring one reminder.[^bash-ticket]
- The lists are kept in the mod's memory, one per agent, and never on disk.[^spec]
- Only a prompt of the operator clears the main conversation's list: one typed, sent over Remote Control or sent through the SDK, which are the origins `composer`, `bridge` and `sdk`. A task notification, which raises `prompt.submit` with the origin `task-notification`, and a plugin's prompt clear nothing.[^write-ticket]
- A sub-agent keeps its own list, by its `agentId`, until Claude Code unloads the mod, which is at least as long as the sub-agent runs. A file that the main conversation was reminded of gets its own reminder in a sub-agent.[^write-ticket]
- A file whose look ran out of time is not counted as reminded, so its next write brings the reminder.[^write-ticket]

The price is that a later rewrite of the same file in the same prompt gets no reminder. That was accepted to prevent a loop.[^spec]

# It never costs a call

The hook runs the tool first and adds the reminder to its result. It never prevents, changes or repeats a call, and the result reaches the model unchanged, with at most the reminder added.[^spec]

Finding the files and the config of one call stops after five seconds, and that call then gets no reminder. For `Bash`, the look before the command and the look after it share these five seconds, and the command's own run time does not count. If the look before the command runs out of time, the command runs without it.[^bash-ticket]

# Warnings

Once the hook has read the key, a fault that keeps a reminder from being given shows the operator one line for the whole session. A fault is a failing Git or disk, the time limit or an error inside the hook. Before the key is read, the same faults stay silent, as described [above](#when-it-is-on).[^spec]

| Fault | Line after `yobta-tutor:` |
| --- | --- |
| Git fails while it lists the changes | `no reminder to rethink a written file: git failed with exit code <code> in <root>` |
| Git cannot be run while it lists the changes | `no reminder to rethink a written file: git could not be run or took longer than 5 seconds in <root>` |
| A listed file cannot be read | `no reminder to rethink a written file: a changed file could not be read in <root> (<reason>)` |
| More than five seconds | `no reminder to rethink a written file: Git or the disk did not answer within 5 seconds` |
| Error in the hook itself | `no reminder to rethink a written file: the hook could not run` |

- A line names the checkout's root and never a file. The model does not receive it.[^bash-ticket]
- The hook remembers in its memory which sessions got the line. The warnings about corrections, by contrast, repeat on every use of a skill.[^hook]
- A fault in the look before a `Bash` call is kept until the call returns. A denied call gets nothing, not even the line, and a later call that runs can still show it.[^bash-ticket]
- The lines go through the same cleaning as those about corrections: each control, format, line separator and paragraph separator character becomes `?`.[^bash-ticket]

# Out of scope

- blocking the end of a turn until a rethink is done;
- `Bash` writes outside the active checkout, without Git, or of a background command after it returned;
- Codex and every harness other than Claude Code;
- Windows.[^spec]

# What to know before changing it

Seen with Claude Code 2.1.354 in `claude -p` sessions with a throwaway mod, in a throwaway repository and in a worktree of this one. The [stand-ins of the hook tests](../playbooks/run-checks.md#hook-tests) follow it.[^spec]

- A `context` added to the result of `tool.call` reaches the model after `Write`, `Edit` and `Bash`.
- Inside a sub-agent the same holds, and `agentId` is set. In the main conversation it is absent. In a sub-agent with a worktree of its own, `$.session.cwd()` names that worktree, and `$.session.root()` still names the session's directory.
- The Git command above names each untracked file, also inside untracked directories, and leaves out ignored files.
- The modification time from `$.fs.stat` changes when `sed -i` writes again to a file that was already changed.
- A `Bash` call that exits with 1 has `isError` set, and the file it wrote is in Git's list.
- A background `Bash` call returns before its write.
- `prompt.submit` fires for the operator's prompt, with the origin `sdk` in `claude -p`, and for a task notification, with the origin `task-notification`.
- A matcher that names `MultiEdit` loads and works, though 2.1.354 has no such tool.

The Git command was also run on real directories with Git 2.39.5 on macOS. It named a file in a new untracked directory, an append to that file changed its modification time while its entry stayed the same, and the same held for a second `sed -i` on a changed tracked file. Ignored files were absent, and from a subdirectory the paths were still relative to the root.[^bash-ticket] After a change of the command, repeat that check.

A live `claude -p` session in this repository with `--plugin-dir plugins/yobta-tutor` wrote a Markdown file and quoted the reminder word for word.[^final]

**Assumed and untried:** the built-in guard on Team and Enterprise plans and with managed settings leaves `tool.call` running, so the reminder works on every plan. The [administration page](https://code.claude.com/docs/en/plugins/mods/admin.md) does not list it among the hooks it switches off, and nobody can try it on this machine.[^spec]

[^hook]: Hook implementation
[^readme]: Plugin README
[^spec]: Spec for think-in-math in the plugin
[^write-ticket]: Ticket on the skill and the reminder after Write and Edit
[^bash-ticket]: Ticket on the reminder after Bash
[^final]: Ticket on the finished plugin
