---
type: Library
title: Practice library
description: Vendor-specific starting points that setup adapts into project corrections, what each planning practice is responsible for, and why some rules read as they do.
resource: https://github.com/yobta/tutor/tree/main/plugins/yobta-tutor/skills/setup-tutor-yobta/practices
tags: [setup, practices]
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-14T12:58:45Z" }
sources:
  - id: inject
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/hooks/inject.py
    title: Hook implementation
    last_modified: "2026-12-13T19:05:24Z"
  - id: skill
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/skills/setup-tutor-yobta/SKILL.md
    title: Setup skill
    last_modified: "2026-12-13T19:03:47Z"
  - id: practices
    resource: https://github.com/yobta/tutor/tree/main/plugins/yobta-tutor/skills/setup-tutor-yobta/practices
    title: Bundled practices
    last_modified: "2026-12-14T10:22:31Z"
  - id: config
    resource: https://github.com/yobta/tutor/blob/main/yobta-tutor.toml
    title: Config of this repository
    last_modified: "2026-12-14T11:01:04Z"
  - id: boundaries
    resource: https://github.com/yobta/tutor/blob/0e0037fb7c4fc7d058fd1b831ce8bf7f6c92b4f9/.docs/scratch/spec/practice-boundaries/spec.md
    title: Practice boundaries spec
    last_modified: "2026-12-14T12:14:29Z"
  - id: spec
    resource: https://github.com/yobta/tutor/blob/0e0037fb7c4fc7d058fd1b831ce8bf7f6c92b4f9/.docs/scratch/spec/tutor/spec.md
    title: Tutor spec
    last_modified: "2026-12-13T18:40:28Z"
---

# Overview

A practice is a ready-made [project correction](project-correction.md) without project details. The [setup skill](setup-skill.md) keeps the rules that fit the request and takes paths, checks, tools and delivery rules from the project.[^skill]

# Layout

Practices live at `practices/<plugin>/<skill>.md` inside the setup skill. The directory carries the name of the Claude Code plugin and the file carries the name of the skill, which is how setup finds a match.[^skill] Corrections in a project use the same [layout](../runtime/project-config.md).

| Module | Practices |
| --- | --- |
| `mattpocock-skills` | `grilling`, `wayfinder`, `to-spec`, `to-tickets`, `implement`, `implement-spec`, `code-review` |
| `okf-skills` | `okf` |

The files themselves are the reference for their rules.[^practices] To change one, see [Revise a practice](../playbooks/revise-practice.md).

# Who is responsible for what

New text in a practice says only what its skill would not do without it. Most of `to-tickets` is older than this rule, so it still repeats its skill in places, for example that each ticket lists its blockers. Each of the four planning practices covers one part of the work:[^boundaries]

| Practice | Responsible for | What happens to a gap |
| --- | --- | --- |
| `grilling` | Finding needs, obstacles and conflicts with the operator and reaching agreement | It stays open in the summary. |
| `wayfinder` | The same work across many sessions, plus evidence that a conversation cannot supply | It becomes a ticket or a noted question on the map. |
| `to-spec` | Recording what was agreed precisely and checking that it suffices | The operator resolves it before the spec is written. |
| `to-tickets` | Dividing the spec into work without losses or new decisions | The tickets it affects wait until it is resolved. |

Three overlaps are deliberate:[^boundaries]

- `grilling`, `to-spec` and `to-tickets` each check that their result suffices, but at different levels: conditions for an outcome, requirements for the agreed outcomes, and tickets for the requirements.
- The same three each cover the consumers of a change, because the operator may skip any of these steps.
- `grilling` and `wayfinder` both compare alternatives, because a `wayfinder` session may never call `grilling`.

# Why some rules read as they do

- **`grilling` writes no file, and its ban names who may.** `grill-with-docs`, `wayfinder`, `triage` and `improve-codebase-architecture` have `domain-modeling` write the glossary and ADRs during an interview. The agent sees only the practice, so the exception has to be in its text. Without it, a `/grill-with-docs` session wrote no glossary. `grill-with-docs` therefore needs no practice of its own.[^boundaries]
- **`to-spec` asks for no acceptance criterion for what a person does.** People have expectations and not requirements, and an implementer cannot deliver what a person does. The spec states each expectation precisely and explains why it suffices.[^boundaries]
- **Some rules are absent because the installed skill has them.** In version 1.3.1 of Matt Pocock's skills, `grilling` works through the open decisions and does not act before the operator confirms. `wayfinder` keeps the map and tickets in the tracker and links research findings. `to-spec` synthesizes the conversation, uses the project's vocabulary and has a template for the problem, the solution and what is out of scope. If a later version drops one of these, the practice needs the rule.[^boundaries]

Whether agents need a rule about priorities is undecided.[^boundaries]

# What is not known about the planning practices

- **What each skill gets wrong by itself.** The sessions compared old texts with new ones. The current texts were never compared with no practice at all.[^boundaries]
- **Whether the shorter `wayfinder` is worse than the old one.** Three sessions with each text did not settle it.[^boundaries]
- **How to cut tickets without a spec.** `to-tickets` assumes that there is one. The operator also wants to go from a conversation straight to tickets when a task is small.[^boundaries]

# Boundaries

- The hook reads only the corrections directory that the project's config names.[^inject] A practice therefore takes effect in a project once setup has adapted it into a file there.[^skill]
- This repository is the exception. Its config names the library itself, so the hook delivers the bundled practices here unadapted, and an edit to a practice takes effect on the next call.[^config]
- Updating the plugin does not change corrections already in a project.[^spec]
- A module does not require its vendor to be installed. Each project adopts the practices it wants, and setup for one vendor works without the others.[^spec] A practice brings in another vendor only when the project or the operator asks for it and the integration is available.[^skill]

To extend the library, see [Add a vendor module](../playbooks/add-vendor-module.md).

[^inject]: Hook implementation
[^skill]: Setup skill
[^practices]: Bundled practices
[^config]: Config of this repository
[^boundaries]: Practice boundaries spec
[^spec]: Tutor spec
