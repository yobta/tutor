---
type: Library
title: Practice library
description: Vendor-specific starting points that setup adapts into project corrections.
resource: https://github.com/yobta/tutor/tree/main/plugins/yobta-tutor/skills/setup-tutor-yobta/practices
tags: [setup, practices]
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T19:06:55Z" }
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
    last_modified: "2026-12-13T18:11:01Z"
  - id: spec
    resource: https://github.com/yobta/tutor/blob/main/.docs/scratch/spec/tutor/spec.md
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

The files themselves are the reference for their rules.[^practices]

# Boundaries

- The hook never reads this library. A practice takes effect only after setup has adapted it into a file in the project's corrections directory.[^inject]
- Updating the plugin does not change corrections already in a project.[^spec]
- A module does not require its vendor to be installed, and a practice brings in another vendor only when the project or the operator asks for it.[^skill]

To extend the library, see [Add a vendor module](../playbooks/add-vendor-module.md).

[^inject]: Hook implementation
[^skill]: Setup skill
[^practices]: Bundled practices
[^spec]: Tutor spec
