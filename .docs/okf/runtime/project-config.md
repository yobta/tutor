---
type: Configuration File
title: Project config
description: The file .yobta/tutor.json, how the hook finds it anywhere in a project, its two settings, and the rule that leads from a skill's name to its correction.
tags: [runtime, configuration]
generated: { by: claude-code/claude-opus-5-6, at: "2026-12-23T10:40:36Z" }
sources:
  - id: readme
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/README.md
    title: Plugin README
    last_modified: "2026-12-23T10:31:53Z"
  - id: skill
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/skills/setup-tutor-yobta/SKILL.md
    title: Setup skill
    last_modified: "2026-12-23T10:39:26Z"
  - id: hook
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/hooks/register.ts
    title: Hook implementation
    last_modified: "2026-12-22T12:36:26Z"
  - id: evals-spec
    resource: https://github.com/yobta/tutor/blob/103f650f92ba9e0068d3a831773b9e3540ee859a/.docs/scratch/spec/skill-evals/spec.md
    title: Spec for the evals and the mod
    last_modified: "2026-12-14T18:48:15Z"
  - id: delivery
    resource: https://github.com/yobta/tutor/blob/103f650f92ba9e0068d3a831773b9e3540ee859a/.docs/scratch/spec/skill-evals/issues/02-mod-delivers-corrections.md
    title: Ticket on delivery
    last_modified: "2026-12-14T17:52:12Z"
  - id: config-spec
    resource: https://github.com/yobta/tutor/blob/0e0037fb7c4fc7d058fd1b831ce8bf7f6c92b4f9/.docs/scratch/spec/project-config/spec.md
    title: Project config spec
    last_modified: "2026-12-13T19:11:37Z"
  - id: math-spec
    resource: https://github.com/yobta/tutor/blob/1af8a99/.docs/scratch/spec/think-in-math-plugin/spec.md
    title: Spec for think-in-math in the plugin
    last_modified: "2026-12-22T12:41:10Z"
---

# Overview

The config is a file named `tutor.json` in a directory named `.yobta`. The client chooses where in the project that directory is and commits it, so a clone, a moved checkout or a second machine needs no setup. Without a commit, the config works only in that checkout.[^readme][^evals-spec] The config tells the [injection hook](injection-hook.md) where the [project corrections](../setup/project-correction.md) are, and the [rethink reminder](rethink-reminder.md) which written files to remind the model of.

Plugins of the yobta family can share one `.yobta` directory, each with a file of its own. So far only this plugin has one.[^evals-spec]

# How it is found

When a skill is used, the hook looks for `.yobta/tutor.json` at any depth of the active checkout. The config closest to the root counts, and among equally close ones the first by path.[^hook] If that one is broken, the hook warns and does not try the next.

| Place of the config | Found |
| --- | --- |
| Anywhere in the checkout, `.claude` and hidden directories included | Yes |
| Ignored by Git | No |
| In another worktree or a nested repository | No |
| Without a Git repository or the `git` program | Only in the directory the session was started in and its immediate subdirectories |

The search runs two Git commands at the same time:[^hook]

```sh
git ls-files -z -co --exclude-standard --full-name ':(top,glob)**/.yobta/tutor.json'
git rev-parse --show-toplevel --git-common-dir
```

- The first one lists the configs. In a repository with 6,510 files it took about 30 ms, where `find` took about 200 ms. `-z` keeps names outside ASCII readable.[^evals-spec]
- The second one names the root, because the list gives paths from the root without saying where it is.[^delivery]
- Git also lists a tracked config that is gone from the disk. The hook passes over it.[^delivery]

The table was checked on real directories with Git 2.39.5.[^delivery] The [hook tests](../playbooks/run-checks.md#hook-tests) answer for Git themselves, so repeat that check after a change of the command.

For the reminder, the same search starts from the directory of the written file and not from the current directory, so a file in another worktree of the same repository follows that worktree's config. For a `Bash` call it starts from the session's current directory.[^math-spec]

# Schema

A JSON object with two optional settings. `{}` is a complete config.

| Key | Value |
| --- | --- |
| `corrections` | The path of a directory inside the project, relative to the root of the checkout. `"."` means the root itself. An absolute path, a path with `..`, an empty string and `null` are invalid. Without the key, corrections are in `tutor/` next to the config. |
| `lintWithMath` | An array of file extensions, such as `[".md"]`. Each element that is a string starting with a dot counts, and it matches the end of a file name, case included. Other elements are skipped. Without the key, with an empty array or with a value that is not an array, no reminder arrives. Setup writes `[]` when the operator declines, and takes any array as a sign not to ask again.[^skill] See the [rethink reminder](rethink-reminder.md#when-it-is-on). |

Other keys are ignored, so a later setting does not break an older copy of the hook.[^config-spec]

This repository's config, `.docs/.yobta/tutor.json`, is:[^math-spec]

```json
{
  "corrections": "plugins/yobta-tutor/skills/setup-tutor-yobta/practices",
  "lintWithMath": [".md"]
}
```

# From a skill name to a file

| Skill name | File inside the corrections directory |
| --- | --- |
| `okf-skills:okf` | `okf-skills/okf.md` |
| `okf` | `okf.md` |

- The skill name must match exactly, including case, even on a disk that ignores case.
- A name in any other form, such as `apps/web:deploy`, has no correction.
- Only the `.md` extension counts, also for the target of a symlink.
- The config, the directory and the file must resolve to a place inside the checkout, outside `.git` and outside nested repositories.[^hook]

There is nothing to register. Create a file to add a correction, and delete it to retire one.[^readme] Skills with the same name in different plugins have different files, so they never receive each other's rules.

# Not supported

These were left out on purpose:

- corrections outside the project, such as a directory shared by several projects or one per user[^config-spec]
- more than one corrections directory, or a path for a single skill[^config-spec]
- several correction files for one skill[^config-spec]
- a setting that silences or limits warnings[^config-spec]
- migration from the config format of earlier prototypes, because only the maintainer used them[^evals-spec]

# Watch out for

- The exact match covers the skill's part of the path only. On a default macOS disk, a `corrections` value in the wrong case still works, but it fails on Linux.
- With `"."`, or a directory that also holds other documents, an ordinary Markdown file is delivered to a skill that happens to share its name.

Both follow from how the hook looks a file up.[^hook]

[^readme]: Plugin README
[^skill]: Setup skill
[^hook]: Hook implementation
[^evals-spec]: Spec for the evals and the mod
[^delivery]: Ticket on delivery
[^config-spec]: Project config spec
[^math-spec]: Spec for think-in-math in the plugin
