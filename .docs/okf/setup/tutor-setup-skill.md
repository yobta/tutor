---
type: Skill
title: Tutor setup skill
description: The plugin's only public skill; turns a plain-language request into bound project corrections.
resource: https://github.com/yobta/tutor/blob/main/plugins/tutor/skills/tutor-setup/SKILL.md
tags: [setup, skill]
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T17:20:47Z" }
sources:
  - id: readme
    resource: https://github.com/yobta/tutor/blob/main/plugins/tutor/README.md
    title: Tutor README
    last_modified: "2026-12-13T16:40:32Z"
  - id: skill
    resource: https://github.com/yobta/tutor/blob/main/plugins/tutor/skills/tutor-setup/SKILL.md
    title: Setup skill
    last_modified: "2026-12-13T16:40:32Z"
  - id: evaluation
    resource: https://github.com/yobta/tutor/blob/main/plugins/tutor/skills/tutor-setup/evaluation.md
    title: Comparison procedure
    last_modified: "2026-12-13T16:40:32Z"
  - id: spec
    resource: https://github.com/yobta/tutor/blob/main/.docs/scratch/spec/tutor/spec.md
    title: Tutor spec
    last_modified: "2026-12-13T17:08:37Z"
---

# Overview

The operator runs `/tutor:tutor-setup` and describes how a skill should behave in this project. The same command creates corrections and revises them later.[^readme]

# What it does

1. Reads the request, the project instructions and the installed skills, and works out which skill controls each requested behavior.
2. Looks for existing corrections, bindings and hooks, and reuses what it finds in place.
3. Takes the rules that fit the request from the [practice library](practice-library.md), or derives them from the request when no practice matches.
4. Writes the smallest [project correction](project-correction.md) for each affected skill and records it in the [skill bindings](../runtime/skill-bindings.md).

Steps, limits and completion checks are defined in `SKILL.md`.[^skill]

# What it leaves alone

Vendor files, unrelated rules and hand edits stay as they are, and repeating a request changes nothing.[^skill] A new file follows the project's own layout, because Tutor prescribes no directory or file name.[^spec]

# Judging the result

Text reaching a skill does not prove that the skill behaves better. The comparison procedure runs the same command in two fresh sessions, with and without the correction, and reports the effect, the side effects and the practical benefit separately.[^evaluation]

[^readme]: Tutor README
[^skill]: Setup skill
[^evaluation]: Comparison procedure
[^spec]: Tutor spec
