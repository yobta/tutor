---
type: Configuration File
title: Project config
description: The file yobta-tutor.toml, which names the directory that holds a project's corrections, and the rule that finds a skill's file in it.
tags: [runtime, configuration]
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-14T12:50:03Z" }
sources:
  - id: readme
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/README.md
    title: Plugin README
    last_modified: "2026-12-13T19:03:47Z"
  - id: inject
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/hooks/inject.py
    title: Hook implementation
    last_modified: "2026-12-13T19:05:24Z"
  - id: config-spec
    resource: https://github.com/yobta/tutor/blob/0e0037fb7c4fc7d058fd1b831ce8bf7f6c92b4f9/.docs/scratch/spec/project-config/spec.md
    title: Project config spec
    last_modified: "2026-12-13T19:11:37Z"
  - id: vendor
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/hooks/vendor/README.md
    title: Vendored code record
    last_modified: "2026-12-13T18:31:36Z"
---

# Overview

`yobta-tutor.toml` sits in the project root and is committed with the project. It tells the [injection hook](injection-hook.md) where the [project corrections](../setup/project-correction.md) are, so a clone, a moved checkout or a second machine needs no setup.[^readme]

```toml
corrections = ".docs/tutor"
```

The hook reads the file again on every call. In a linked worktree it reads that worktree's own copy.[^inject]

# Schema

| Key | Value |
| --- | --- |
| `corrections` | Required string, with no default. The path of a directory inside the project, relative to its root. `"."` means the root itself. Absolute paths and paths with `..` are invalid. |

Other keys are ignored, so a later setting does not break an older copy of the hook.[^config-spec] The root is the top of the active checkout, or without Git the directory the session was started in.[^inject]

# From a skill name to a file

| Skill name | File inside the configured directory |
| --- | --- |
| `okf-skills:okf` | `okf-skills/okf.md` |
| `okf` | `okf.md` |

- The skill name must match exactly, including case, even on a disk that ignores case.
- A name in any other form, such as `apps/web:deploy`, has no correction.
- Only the `.md` extension counts.
- The directory and the file must resolve to a place inside the checkout, outside `.git` and outside nested repositories. A symlink is accepted if its target passes the same rules.[^inject]

There is nothing to register. Create a file to add a correction, and delete it to retire one.[^readme] Skills with the same name in different plugins have different files, so they never receive each other's rules.[^inject]

# Not supported

These were left out on purpose:[^config-spec]

- corrections outside the project, such as a directory shared by several projects or one per user
- more than one corrections directory, or a path for a single skill
- several correction files for one skill
- a setting that silences or limits warnings

# Watch out for

- The exact match covers the skill's part of the path only. On a default macOS disk, a `corrections` value in the wrong case still works, but it fails on Linux.
- With `"."`, or a directory that also holds other documents, an ordinary Markdown file is delivered to a skill that happens to share its name.

Both follow from how the hook looks a file up.[^inject]

# Parser

The plugin ships an unmodified copy of `tomli` and uses it on every Python version, because the standard library reads TOML only from Python 3.11. Every machine therefore reads a config the same way, and a client installs nothing.[^config-spec] The hook loads this copy by its path, because isolated mode hides the script's own directory from imports.[^inject] Its version, origin and checksum are recorded next to it.[^vendor]

[^readme]: Plugin README
[^inject]: Hook implementation
[^config-spec]: Project config spec
[^vendor]: Vendored code record
