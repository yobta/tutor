---
type: Skill
title: Setup skill
description: The plugin's only public skill; turns a plain-language request into project corrections and creates the project config.
resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/skills/setup-tutor-yobta/SKILL.md
tags: [setup, skill]
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-14T12:50:03Z" }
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
  - id: sessions
    resource: https://github.com/yobta/tutor/blob/0e0037fb7c4fc7d058fd1b831ce8bf7f6c92b4f9/.docs/scratch/spec/project-config/issues/05-setup-creates-config.md
    title: Setup in real sessions
    last_modified: "2026-12-13T19:07:52Z"
  - id: spec
    resource: https://github.com/yobta/tutor/blob/0e0037fb7c4fc7d058fd1b831ce8bf7f6c92b4f9/.docs/scratch/spec/tutor/spec.md
    title: Tutor spec
    last_modified: "2026-12-13T18:40:28Z"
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

The directory holds corrections alone, because in a shared one an ordinary page such as `triage.md` would be delivered to a skill named `triage`.[^sessions]

Steps, limits and completion checks are defined in `SKILL.md`.[^skill] Its description has to tell an operator when to use the skill, what it changes and what to type.[^spec]

# What it leaves alone

Vendor files, unrelated rules and hand edits stay as they are, and repeating a request changes nothing.[^skill]

- **Existing hooks:** if the project already injects a correction in its own way, setup names the overlap and leaves the hook settings alone. It migrates them only on request.[^spec]
- **The repository and its settings:** setup commits and publishes nothing, grants no permissions, installs no plugins and changes no repository settings.[^spec]

# Judging the result

Text reaching a skill does not prove that the skill behaves better. The comparison procedure runs the same command in two fresh sessions, with and without the correction, and reports the effect, the side effects and the practical benefit separately.[^evaluation] A different answer alone proves no benefit, and what nobody observed stays unknown.[^spec]

The offline checks cannot judge what setup does. After changing the skill, run it in real sessions on disposable projects, compare the files before and after, and report every scenario that was not run as unverified.[^sessions]

On 2026-12-13 the skill was tried in headless sessions with Claude Code 2.1.346 and Sonnet 5.5. It behaved as described above with a missing, a usable and a broken config, and with corrections in the wrong place. Some cases have not been tried:[^sessions]

- interactive sessions and other models
- a project without Git
- a skill whose name has no plugin prefix
- the comparison of a skill with and without its correction

A headless session cannot approve a command, so setup could move a file only after `git mv` and `mv` were allowed.[^sessions]

[^readme]: Plugin README
[^skill]: Setup skill
[^evaluation]: Comparison procedure
[^sessions]: Setup in real sessions
[^spec]: Tutor spec
