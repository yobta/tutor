---
type: Directory Layout
title: Working documents
description: Where this repository keeps the documents that it does not ship, and which defaults of installed skills those places replace.
tags: [repository, documents]
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-14T13:12:27Z" }
sources:
  - id: move-spec
    resource: https://github.com/yobta/tutor/blob/0e0037fb7c4fc7d058fd1b831ce8bf7f6c92b4f9/.docs/scratch/spec/dot-docs/spec.md
    title: Docs move spec
    last_modified: "2026-12-13T18:22:09Z"
  - id: index
    resource: https://github.com/yobta/tutor/blob/main/AGENTS.md
    title: Project instructions
    last_modified: "2026-12-13T17:32:53Z"
  - id: domain
    resource: https://github.com/yobta/tutor/blob/main/.docs/agents/domain.md
    title: Domain docs instructions
    last_modified: "2026-12-13T17:32:53Z"
  - id: tracker
    resource: https://github.com/yobta/tutor/blob/main/.docs/agents/issue-tracker.md
    title: Issue tracker instructions
    last_modified: "2026-12-13T18:22:09Z"
---

# Overview

All working documents except the glossary live in one hidden directory, `.docs`, so the repository root stays clear of them.[^move-spec] None of them is part of the [package](tutor-plugin.md).

# Places

| Path | Holds |
| --- | --- |
| `.docs/agents/` | Instructions for agents: domain documents, issue tracker and triage labels |
| `.docs/okf/` | This knowledge base |
| `.docs/scratch/` | Specs, tickets and maps[^tracker] |
| `.docs/adr/` | Design decisions. It is created with the first one.[^domain] |
| `GLOSSARY.md` in the root | The project's terms. It is created with the first one.[^domain] |

# The project's paths win

Version 1.3.1 of Matt Pocock's skills names other places by default:[^move-spec]

| Default in the skill | Skills that name it | Use instead |
| --- | --- | --- |
| `docs/adr/` | `domain-modeling`, `improve-codebase-architecture` | `.docs/adr/` |
| `.scratch/` | `to-tickets`, `ask-matt` | `.docs/scratch/` |
| `docs/` and `.scratch/`, when looking for specs | `code-review` | `.docs/scratch/` |

The paths under "Places" replace those defaults. The project instructions list them, except for `.docs/scratch/`,[^index] which the issue tracker instructions name.[^tracker] Neither file says that they win over an installed skill. Leave the installed skills unedited, and create neither `docs` nor `.scratch`.[^move-spec]

# Watch out for

- `rg` skips hidden directories, so a plain search misses these documents. Use `rg --hidden` or `git grep`.[^move-spec]
- `/setup-matt-pocock-skills` looks for `docs/agents/` and could create it again. If you rerun it, point it at `.docs/agents/`.[^move-spec]

[^move-spec]: Docs move spec
[^index]: Project instructions
[^domain]: Domain docs instructions
[^tracker]: Issue tracker instructions
