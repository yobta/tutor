---
type: Library
title: Practice library
description: Vendor-specific starting points that setup adapts into project corrections, what each planning practice is responsible for, and why some rules read as they do.
resource: https://github.com/yobta/tutor/tree/main/plugins/yobta-tutor/skills/setup-tutor-yobta/practices
tags: [setup, practices]
generated: { by: claude-code/claude-opus-5-6, at: "2026-12-23T10:40:36Z" }
sources:
  - id: hook
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/hooks/register.ts
    title: Hook implementation
    last_modified: "2026-12-14T18:48:15Z"
  - id: skill
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/skills/setup-tutor-yobta/SKILL.md
    title: Setup skill
    last_modified: "2026-12-23T10:39:26Z"
  - id: practices
    resource: https://github.com/yobta/tutor/tree/main/plugins/yobta-tutor/skills/setup-tutor-yobta/practices
    title: Bundled practices
    last_modified: "2026-12-14T13:12:27Z"
  - id: config
    resource: https://github.com/yobta/tutor/blob/main/.docs/.yobta/tutor.json
    title: Config of this repository
    last_modified: "2026-12-14T17:52:12Z"
  - id: boundaries
    resource: https://github.com/yobta/tutor/blob/0e0037fb7c4fc7d058fd1b831ce8bf7f6c92b4f9/.docs/scratch/spec/practice-boundaries/spec.md
    title: Practice boundaries spec
    last_modified: "2026-12-14T12:14:29Z"
  - id: evals-spec
    resource: https://github.com/yobta/tutor/blob/103f650f92ba9e0068d3a831773b9e3540ee859a/.docs/scratch/spec/skill-evals/spec.md
    title: Spec for the evals and the mod
    last_modified: "2026-12-14T18:48:15Z"
  - id: spec
    resource: https://github.com/yobta/tutor/blob/0e0037fb7c4fc7d058fd1b831ce8bf7f6c92b4f9/.docs/scratch/spec/tutor/spec.md
    title: Tutor spec
    last_modified: "2026-12-13T18:40:28Z"
  - id: branching
    resource: https://github.com/yobta/tutor/blob/c0158017716f3f99f070cf7e5f8929270c8aa407/.docs/scratch/spec/branching-strategy/spec.md
    title: Branching strategy spec
    last_modified: "2026-12-14T14:06:57Z"
  - id: ticket-sessions
    resource: https://github.com/yobta/tutor/blob/c0158017716f3f99f070cf7e5f8929270c8aa407/.docs/scratch/spec/branching-strategy/issues/03-to-tickets-asks-nothing.md
    title: Sessions with the to-tickets practice
    last_modified: "2026-12-14T13:21:23Z"
  - id: implement-sessions
    resource: https://github.com/yobta/tutor/blob/c0158017716f3f99f070cf7e5f8929270c8aa407/.docs/scratch/spec/branching-strategy/issues/04-implement-asks-only-critical.md
    title: Sessions with the implement-spec practice
    last_modified: "2026-12-14T13:21:23Z"
  - id: readme
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/README.md
    title: Plugin README
    last_modified: "2026-12-23T10:31:53Z"
---

# Overview

A practice is a ready-made [project correction](project-correction.md) without project details. It is a sample: where it differs from a rule of the project, the project wins. The [setup skill](setup-skill.md#the-change-list) proposes every rule of it that the project lacks, with or without a request, and takes paths, checks, tools and delivery rules from the project.[^skill]

# Layout

Practices live at `practices/<plugin>/<skill>.md` inside the setup skill. The directory carries the name of the Claude Code plugin and the file carries the name of the skill, which is how setup finds a match.[^skill] Corrections in a project use the same [layout](../runtime/project-config.md).

| Module | Practices |
| --- | --- |
| `mattpocock-skills` | `grilling`, `wayfinder`, `to-spec`, `to-tickets`, `implement`, `implement-spec`, `code-review`, `domain-modeling` |
| `okf-skills` | `okf` |

The files themselves are the reference for their rules.[^practices] To change one, see [Revise a practice](../playbooks/revise-practice.md).

# Who is responsible for what

New text in a practice says only what its skill would not do without it. Most of `to-tickets` is older than this rule, so it still repeats its skill in places, for example that each ticket lists its blockers. Each of the four planning practices covers one part of the work:[^boundaries]

| Practice | Responsible for | What happens to a gap |
| --- | --- | --- |
| `grilling` | Finding needs, obstacles and conflicts with the operator and reaching agreement | It stays open in the summary. |
| `wayfinder` | The same work across many sessions, plus evidence that a conversation cannot supply | It becomes a ticket or a noted question on the map. |
| `to-spec` | Recording what was agreed precisely and checking that it suffices | The operator resolves it before the spec is written. |
| `to-tickets` | Dividing the spec into work without losses or new decisions | It settles a minor one and records the choice in the ticket. A [critical](#what-counts-as-critical) one holds the tickets it affects, and each of them states the question. |

Three overlaps are deliberate:[^boundaries]

- `grilling`, `to-spec` and `to-tickets` each check that their result suffices, but at different levels: conditions for an outcome, requirements for the agreed outcomes, and tickets for the requirements.
- The same three each cover the consumers of a change, because the operator may skip any of these steps.
- `grilling` and `wayfinder` both compare alternatives, because a `wayfinder` session may never call `grilling`.

# What counts as critical

After the spec is approved, the operator hears only critical questions, and the agent settles and records every other inconsistency. A question is critical in three cases:[^branching]

1. The spec contradicts itself in a way users would notice, and the project does not settle it.
2. A step is irreversible or needs access or money.
3. The goal cannot be met within the spec. This includes a check that fails outside the change, a fix that would exceed the scope or break a project rule, and a resolved failure that returns.

`implement` and `implement-spec` ask such a question. `to-tickets` only writes it into the ticket and its final report, and it skips the step in which the installed skill asks for approval of the breakdown. It may still ask a question that the project's branching strategy requires, such as one about a refused merge.[^branching]

All three practices contain the definition, because each is delivered alone. A change to it belongs in all of them.[^practices]

# Why some rules read as they do

- **The practices say nothing about how to branch.** A practice has to fit any project, so a rule of its own about branches, worktrees, merges or pull requests could contradict the project's. Every practice except `grilling` has one neutral line instead, which sends the skill to the project's [branching strategy](setup-skill.md#the-branching-strategy). Without a strategy, the skill follows the project's other rules or its installed behavior. Research for `wayfinder` then pushes a `research/<name>` branch, and that was accepted.[^branching]
- **`domain-modeling` consists of that line.** During an interview this skill writes the glossary and ADRs, so the strategy has to reach the agent there.[^branching]
- **The final report of an implementation states older defects as facts.** One session finished its work and then offered to create a ticket for them, which is a question that is not critical.[^implement-sessions]
- **`grilling` writes no file, and its ban names who may.** `grill-with-docs`, `wayfinder`, `triage` and `improve-codebase-architecture` have `domain-modeling` write the glossary and ADRs during an interview. The agent sees only the practice, so the exception has to be in its text. Without it, a `/grill-with-docs` session wrote no glossary. `grill-with-docs` therefore needs no practice of its own.[^boundaries]
- **`to-spec` asks for no acceptance criterion for what a person does.** People have expectations and not requirements, and an implementer cannot deliver what a person does. The spec states each expectation precisely and explains why it suffices.[^boundaries]
- **Some rules are absent because the installed skill has them.** In version 1.3.1 of Matt Pocock's skills, `grilling` works through the open decisions and does not act before the operator confirms. `wayfinder` keeps the map and tickets in the tracker and links research findings. `to-spec` synthesizes the conversation, uses the project's vocabulary and has a template for the problem, the solution and what is out of scope. If a later version drops one of these, the practice needs the rule.[^boundaries]

Whether agents need a rule about priorities is undecided.[^boundaries]

# What is not known

- **What each skill gets wrong by itself.** The sessions on the four planning practices compared old texts with new ones. The current texts were never compared with no practice at all.[^boundaries]
- **Whether the shorter `wayfinder` is worse than the old one.** Three sessions with each text did not settle it.[^boundaries]
- **How to cut tickets without a spec.** `to-tickets` assumes that there is one. The operator also wants to go from a conversation straight to tickets when a task is small.[^boundaries]
- **How agents handle two of the three critical cases.** Sessions met only a spec that contradicts itself.[^ticket-sessions][^implement-sessions]
- **Whether a refused merge leads to a question during implementation.** A strategy may require that question, but `implement` and `implement-spec` allow only critical ones and name no exception. No session met this case.[^practices]

# Boundaries

- The hook reads only the corrections directory of the project.[^hook] A practice therefore takes effect in a project once setup has adapted it into a file there.[^skill]
- This repository is the exception. Its config, `.docs/.yobta/tutor.json`, names the library itself, so the hook delivers the bundled practices here unadapted, and an edit to a practice takes effect on the next call in the same checkout.[^config] An edit in a worktree reaches sessions in other checkouts only after the merge.
- The practices have no evals, and they say nothing about the [checks of this repository](../playbooks/run-checks.md), because clients receive them.[^evals-spec]
- Updating the plugin does not change corrections already in a project.[^spec] Running setup again shows which rules the project lacks.[^readme]
- A module does not require its vendor to be installed. Each project adopts the practices it wants, and setup for one vendor works without the others.[^spec] A practice brings in another vendor only when the project or the operator asks for it and the integration is available.[^skill]

To extend the library, see [Add a vendor module](../playbooks/add-vendor-module.md).

[^hook]: Hook implementation
[^skill]: Setup skill
[^practices]: Bundled practices
[^config]: Config of this repository
[^boundaries]: Practice boundaries spec
[^evals-spec]: Spec for the evals and the mod
[^spec]: Tutor spec
[^branching]: Branching strategy spec
[^ticket-sessions]: Sessions with the to-tickets practice
[^implement-sessions]: Sessions with the implement-spec practice
[^readme]: Plugin README
