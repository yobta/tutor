---
type: Skill
title: Setup skill
description: The plugin's only public skill; turns a plain-language request into project corrections and creates the project config.
resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/skills/setup-tutor-yobta/SKILL.md
tags: [setup, skill]
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T19:06:55Z" }
sources:
  - id: readme
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/README.md
    title: Plugin README
    last_modified: "2026-12-13T19:03:47Z"
  - id: skill
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/skills/setup-tutor-yobta/SKILL.md
    title: Setup skill
    last_modified: "2026-12-13T19:03:47Z"
  - id: evaluation
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/skills/setup-tutor-yobta/evaluation.md
    title: Comparison procedure
    last_modified: "2026-12-13T18:11:01Z"
  - id: config-spec
    resource: https://github.com/yobta/tutor/blob/main/.docs/scratch/spec/project-config/spec.md
    title: Project config spec
    last_modified: "2026-12-13T18:09:34Z"
---

# Overview

The operator runs `/yobta-tutor:setup-tutor-yobta` and describes how a skill should behave in this project. The same command creates corrections and revises them later.[^readme]

# What it does

1. Works out which skill controls each requested behavior.
2. Settles the [project config](../runtime/project-config.md) before writing any other file, as shown below.
3. Searches the project for corrections. For one outside the configured directory, it proposes a move and waits for the answer. A file with another use stays in place, and setup proposes copying only its rules.
4. Takes the rules that fit the request from the [practice library](practice-library.md), or derives them from the request when no practice matches.
5. Writes the smallest [project correction](project-correction.md) for each affected skill at the path that follows from the skill name.

| Config | Setup |
| --- | --- |
| Missing | Picks a directory, creates the config and reports the choice. It asks first only if the project's signals conflict. |
| Usable | Keeps the file as it is. |
| Broken | Names the problem and the smallest repair, and changes nothing until the operator agrees. |

To pick a directory, setup takes the one that already holds corrections in the right layout, else `tutor` inside the place where the project keeps its instructions for agents, else `.docs/tutor`. It stays outside `.claude/`, where Claude Code guards writes and loads some files by itself.

Steps, limits and completion checks are defined in `SKILL.md`.[^skill]

# What it leaves alone

Vendor files, unrelated rules and hand edits stay as they are, and repeating a request changes nothing.[^skill]

# Judging the result

Text reaching a skill does not prove that the skill behaves better. The comparison procedure runs the same command in two fresh sessions, with and without the correction, and reports the effect, the side effects and the practical benefit separately.[^evaluation]

The offline checks cannot judge what setup does. After changing the skill, run it in real sessions on disposable projects and compare the files before and after.[^config-spec]

[^readme]: Plugin README
[^skill]: Setup skill
[^evaluation]: Comparison procedure
[^config-spec]: Project config spec
