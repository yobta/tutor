---
type: Document Format
title: Project correction
description: Self-contained Markdown file, owned by the client project, that changes how one installed skill behaves there.
resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/skills/setup-tutor-yobta/contract.md
tags: [setup, format]
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T19:06:55Z" }
sources:
  - id: contract
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/skills/setup-tutor-yobta/contract.md
    title: Project correction format
    last_modified: "2026-12-13T18:11:01Z"
  - id: spec
    resource: https://github.com/yobta/tutor/blob/main/.docs/scratch/spec/tutor/spec.md
    title: Tutor spec
    last_modified: "2026-12-13T18:40:28Z"
  - id: checks
    resource: https://github.com/yobta/tutor/blob/main/tests/verify.py
    title: Offline checks
    last_modified: "2026-12-13T19:05:24Z"
---

# Overview

A correction holds only the change the operator needs for a skill. It lives in the client's repository, in the directory named by the [project config](../runtime/project-config.md), at a path that follows from the skill name.[^spec] The source files also call it a contract.

# Schema

| Section | Holds |
| --- | --- |
| Pre | What must be done before starting. |
| Run | Goals during the call, grouped under Achieve, Maintain, Cease and Avoid. |
| Post | What can be checked when the call returns. |
| Done looks like | Optional. One predicate that settles an ambiguous result. |
| Failure signals | Optional. One sign of failure that can occur even when every postcondition holds. |

Each rule appears once, and empty sections are left out. `contract.md` defines the four goal types and when the optional sections are justified.[^contract]

# Why it must stand alone

The [injection hook](../runtime/injection-hook.md) delivers this one file and nothing it refers to. A correction therefore has no frontmatter, links, URLs or companion files.[^contract] The offline checks enforce this for the bundled practices;[^checks] no automated check covers a client's own corrections.

[^contract]: Project correction format
[^spec]: Tutor spec
[^checks]: Offline checks
