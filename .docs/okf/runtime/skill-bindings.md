---
type: Data Store
title: Skill bindings
description: Per-project mapping from an exact skill name to the Markdown file that corrects it, kept in Claude's plugin data.
tags: [runtime, storage]
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T17:20:47Z" }
sources:
  - id: inject
    resource: https://github.com/yobta/tutor/blob/main/plugins/tutor/hooks/inject.py
    title: Hook implementation
    last_modified: "2026-12-13T16:40:32Z"
  - id: readme
    resource: https://github.com/yobta/tutor/blob/main/plugins/tutor/README.md
    title: Tutor README
    last_modified: "2026-12-13T16:40:32Z"
  - id: skill
    resource: https://github.com/yobta/tutor/blob/main/plugins/tutor/skills/tutor-setup/SKILL.md
    title: Setup skill
    last_modified: "2026-12-13T16:40:32Z"
  - id: spec
    resource: https://github.com/yobta/tutor/blob/main/.docs/scratch/spec/tutor/spec.md
    title: Tutor spec
    last_modified: "2026-12-13T17:08:37Z"
---

# Overview

A binding tells the [injection hook](injection-hook.md) which project file belongs to which skill. The hook never searches for candidates, so a correction file without a binding has no effect.[^spec]

# Schema

Each binding is one file under the plugin data directory:[^inject]

```
bindings/<project key>/<skill name>.json
```

| Part | Value |
| --- | --- |
| Project key | SHA-256 of the path of the Git directory that all worktrees share, or of the project directory when there is no Git. |
| Skill name | `skill` or `plugin:skill`, exactly as Claude Code reports it. |
| Content | A JSON string with the file's path relative to the project root. |

Three consequences follow from the key and the name:

- Linked worktrees share one mapping, and each reads its own copy of the file.
- Moving the checkout or cloning it elsewhere changes the key. Run [setup](../setup/tutor-setup-skill.md) again to bind the existing files.[^readme]
- A binding for `okf-skills:okf` does not apply to `okf`.

# Accepted paths

Both binding and reading require a Markdown file (`.md` or `.markdown`) inside the project. Absolute paths, `..`, anything under `.git` and files in a nested repository are rejected. A symlink is accepted only if its target passes the same rules. Binding also rejects an empty file.[^inject]

# Commands

The launcher doubles as the command line for bindings. [Setup](../setup/tutor-setup-skill.md) runs it with the two variables filled in by Claude Code:[^skill]

```sh
sh "${CLAUDE_PLUGIN_ROOT}/hooks/run.sh" "${CLAUDE_PLUGIN_DATA}" "${CLAUDE_PROJECT_DIR}" list
sh "${CLAUDE_PLUGIN_ROOT}/hooks/run.sh" "${CLAUDE_PLUGIN_DATA}" "${CLAUDE_PROJECT_DIR}" bind '<skill-name>' '<project-relative-file>'
```

There is no command to unbind. To retire a correction, delete its project file and start a fresh session.[^readme]

[^inject]: Hook implementation
[^readme]: Tutor README
[^skill]: Setup skill
[^spec]: Tutor spec
