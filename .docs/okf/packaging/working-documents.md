---
type: Directory Layout
title: Working documents
description: Where this repository keeps the documents that it does not ship, when they are deleted, and which defaults of installed skills those places replace.
tags: [repository, documents]
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-14T18:55:08Z" }
sources:
  - id: move-spec
    resource: https://github.com/yobta/tutor/blob/0e0037fb7c4fc7d058fd1b831ce8bf7f6c92b4f9/.docs/scratch/spec/dot-docs/spec.md
    title: Docs move spec
    last_modified: "2026-12-13T18:22:09Z"
  - id: index
    resource: https://github.com/yobta/tutor/blob/main/AGENTS.md
    title: Project instructions
    last_modified: "2026-12-14T18:16:44Z"
  - id: evals-spec
    resource: https://github.com/yobta/tutor/blob/103f650f92ba9e0068d3a831773b9e3540ee859a/.docs/scratch/spec/skill-evals/spec.md
    title: Spec for the evals and the mod
    last_modified: "2026-12-14T18:48:15Z"
  - id: domain
    resource: https://github.com/yobta/tutor/blob/main/.docs/agents/domain.md
    title: Domain docs instructions
    last_modified: "2026-12-13T17:32:53Z"
  - id: tracker
    resource: https://github.com/yobta/tutor/blob/main/.docs/agents/issue-tracker.md
    title: Issue tracker instructions
    last_modified: "2026-12-14T13:21:23Z"
  - id: strategy
    resource: https://github.com/yobta/tutor/blob/main/.docs/agents/branching-strategy.md
    title: Branching strategy of this repository
    last_modified: "2026-12-14T13:12:27Z"
  - id: branching
    resource: https://github.com/yobta/tutor/blob/c0158017716f3f99f070cf7e5f8929270c8aa407/.docs/scratch/spec/branching-strategy/spec.md
    title: Branching strategy spec
    last_modified: "2026-12-14T14:06:57Z"
  - id: flow
    resource: https://github.com/yobta/tutor/blob/c0158017716f3f99f070cf7e5f8929270c8aa407/.docs/scratch/spec/branching-strategy/issues/07-spec-flow-end-to-end.md
    title: Trial of the local strategy with a spec
    last_modified: "2026-12-14T13:59:21Z"
---

# Overview

All working documents except the glossary live in one hidden directory, `.docs`, so the repository root stays clear of them.[^move-spec] None of them is part of the [package](tutor-plugin.md).

# Places

| Path | Holds |
| --- | --- |
| `.docs/agents/` | Instructions for agents: domain documents, issue tracker, triage labels and branching strategy |
| `.docs/okf/` | This knowledge base |
| `.docs/scratch/` | Specs, tickets and maps of unfinished work.[^tracker] It does not exist while there is none. |
| `.docs/adr/` | Design decisions. It is created with the first one.[^domain] |
| `GLOSSARY.md` in the root | The project's terms. It is created with the first one.[^domain] |

Two more directories in `.docs` hold no documents. `.docs/.yobta/` has the [config](../runtime/project-config.md) of this repository, and `.docs/tutor/` is kept empty on purpose.[^evals-spec]

# Finished specs and maps are deleted

The tree holds only live documents. Once the knowledge base has taken over what still applies in a finished spec, the spec's folder is deleted. A map that led to a spec is deleted in the branch of that spec, and any other finished map is treated like a spec. Git history keeps the files, and sources in this knowledge base name them by commit. The branching strategy says which branch deletes the folder,[^strategy] and the issue tracker instructions give the steps.[^tracker]

The strategy is the local [starting point](../setup/setup-skill.md#the-branching-strategy) that the plugin ships, adapted to this repository.[^branching]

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
- Do not rewrite `main`. Sources name commits in it. Their addresses open on GitHub only after the operator has pushed it, and on 2026-12-14 `origin` was empty.[^branching] Until then, use `git show <commit>:<path>`.
- `git branch -d` compares with the current branch or the upstream, so it can refuse a branch that is already merged. Check with `git merge-base --is-ancestor <branch> <target>`. If that succeeds, `git branch -D` loses nothing.[^branching]
- If you hand out tickets one at a time, ask for the final merge too. A sub-agent told to "take one free ticket" finished the last one and left the implementation unmerged. One that got `/implement` with the path of the last ticket merged it.[^flow]

[^move-spec]: Docs move spec
[^index]: Project instructions
[^evals-spec]: Spec for the evals and the mod
[^domain]: Domain docs instructions
[^tracker]: Issue tracker instructions
[^strategy]: Branching strategy of this repository
[^branching]: Branching strategy spec
[^flow]: Trial of the local strategy with a spec
