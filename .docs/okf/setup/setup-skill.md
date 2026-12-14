---
type: Skill
title: Setup skill
description: The plugin's only public skill; turns a plain-language request into project corrections, creates the project config and offers a branching strategy.
resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/skills/setup-tutor-yobta/SKILL.md
tags: [setup, skill]
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-14T18:55:08Z" }
sources:
  - id: readme
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/README.md
    title: Plugin README
    last_modified: "2026-12-14T18:44:50Z"
  - id: skill
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/skills/setup-tutor-yobta/SKILL.md
    title: Setup skill
    last_modified: "2026-12-14T18:27:10Z"
  - id: evals-spec
    resource: https://github.com/yobta/tutor/blob/103f650f92ba9e0068d3a831773b9e3540ee859a/.docs/scratch/spec/skill-evals/spec.md
    title: Spec for the evals and the mod
    last_modified: "2026-12-14T18:48:15Z"
  - id: first-evals
    resource: https://github.com/yobta/tutor/blob/103f650f92ba9e0068d3a831773b9e3540ee859a/.docs/scratch/spec/skill-evals/issues/05-setup-writes-the-new-config.md
    title: Ticket on the config and the first evals
    last_modified: "2026-12-14T18:14:08Z"
  - id: all-evals
    resource: https://github.com/yobta/tutor/blob/103f650f92ba9e0068d3a831773b9e3540ee859a/.docs/scratch/spec/skill-evals/issues/06-evals-cover-every-goal.md
    title: Ticket on the remaining evals
    last_modified: "2026-12-14T18:27:10Z"
  - id: sessions
    resource: https://github.com/yobta/tutor/blob/0e0037fb7c4fc7d058fd1b831ce8bf7f6c92b4f9/.docs/scratch/spec/project-config/issues/05-setup-creates-config.md
    title: Setup in real sessions
    last_modified: "2026-12-13T19:07:52Z"
  - id: spec
    resource: https://github.com/yobta/tutor/blob/0e0037fb7c4fc7d058fd1b831ce8bf7f6c92b4f9/.docs/scratch/spec/tutor/spec.md
    title: Tutor spec
    last_modified: "2026-12-13T18:40:28Z"
  - id: strategies
    resource: https://github.com/yobta/tutor/tree/main/plugins/yobta-tutor/skills/setup-tutor-yobta/strategies
    title: Starting points for a branching strategy
    last_modified: "2026-12-14T13:12:27Z"
  - id: branching
    resource: https://github.com/yobta/tutor/blob/c0158017716f3f99f070cf7e5f8929270c8aa407/.docs/scratch/spec/branching-strategy/spec.md
    title: Branching strategy spec
    last_modified: "2026-12-14T14:06:57Z"
  - id: strategy-sessions
    resource: https://github.com/yobta/tutor/blob/c0158017716f3f99f070cf7e5f8929270c8aa407/.docs/scratch/spec/branching-strategy/issues/05-setup-offers-a-strategy.md
    title: Setup sessions with a strategy
    last_modified: "2026-12-14T14:12:10Z"
  - id: spec-flow
    resource: https://github.com/yobta/tutor/blob/c0158017716f3f99f070cf7e5f8929270c8aa407/.docs/scratch/spec/branching-strategy/issues/07-spec-flow-end-to-end.md
    title: Trial of the local strategy with a spec
    last_modified: "2026-12-14T13:59:21Z"
  - id: map-flow
    resource: https://github.com/yobta/tutor/blob/c0158017716f3f99f070cf7e5f8929270c8aa407/.docs/scratch/spec/branching-strategy/issues/08-map-flow-end-to-end.md
    title: Trial of the local strategy with a map
    last_modified: "2026-12-14T14:05:48Z"
  - id: remote-flow
    resource: https://github.com/yobta/tutor/blob/c0158017716f3f99f070cf7e5f8929270c8aa407/.docs/scratch/spec/branching-strategy/issues/09-remote-flow-end-to-end.md
    title: Trial of the remote strategy
    last_modified: "2026-12-14T13:51:49Z"
---

# Overview

The operator runs `/yobta-tutor:setup-tutor-yobta` and describes how a skill should behave in this project. The same command creates corrections and revises them later.[^readme]

# What it does

1. Works out which skill controls each requested behavior.
2. Settles the [project config](../runtime/project-config.md) before writing any other file, as shown below.
3. Searches the project for corrections. For one outside the corrections directory, it proposes a move and waits for the answer. A file with another use stays in place, and setup proposes copying only its rules.
4. Takes the rules that fit the request from the [practice library](practice-library.md), or derives them from the request when no practice matches.
5. Offers a [branching strategy](#the-branching-strategy) if the config was missing or the operator asks about branching.
6. Writes the smallest [project correction](project-correction.md) for each affected skill at the path that follows from the skill name.

| Config | Setup |
| --- | --- |
| Missing | Creates `{}` at the place the request names, else in a `.yobta` directory that the project already has, even if only another plugin uses it. If there is neither, it proposes places, recommends one and writes nothing until the operator has chosen. |
| Usable | Keeps the file as it is. |
| Broken | Names the problem and the smallest repair, and changes nothing until the operator agrees. |

The operator chooses the place, because it has to fit the layout of the project.[^evals-spec] Three things limit the choice:

- **Git must not ignore it,** because the hook would not find the config there. Setup reads the ignore rules before it proposes places, and if the operator names an ignored one, it says so and waits. The skill tells it to do so because setup once offered an ignored `.claude` without opening `.gitignore`.[^first-evals]
- **`.claude` is allowed, but Claude Code protects it.** It may ask the operator before setup writes there, and a session that nobody can answer [refuses the write](../playbooks/observe-a-session.md#watch-out-for).[^first-evals]
- **The corrections get a directory of their own,** `tutor/` next to the config. In a shared one, an ordinary page such as `triage.md` would be delivered to a skill named `triage`.[^sessions]

Setup ends by naming what it wrote and where. It runs no comparison in the client's project and promises none.[^evals-spec]

Steps, limits and completion checks are defined in `SKILL.md`.[^skill] Its description has to tell an operator when to use the skill, what it changes and what to type.[^spec]

# The branching strategy

A branching strategy is one file, `branching-strategy.md`, that tells every agent in a project how work moves through branches, worktrees and merges. Two starting points ship with the skill. In the local one the agent merges finished work, and in the remote one it opens a pull request that a person merges.[^strategies] Setup recommends one, adapts it with the operator and writes nothing about branching before the operator chooses. It skips the offer without Git, or if the project has a strategy and the operator did not ask to change it.[^skill]

| Written after the choice | Why it is needed |
| --- | --- |
| The strategy, next to the project's other instructions for agents | The project owns its way of working, so the [practices](practice-library.md#why-some-rules-read-as-they-do) can stay neutral. |
| A pointer in `AGENTS.md` or `CLAUDE.md` | An agent that works without a skill receives no practice. |
| The line that sends a skill to the strategy, in the correction of each installed skill whose practice has it. A missing correction is created. | Without the line, the skill would not look for the file. Setup copies it word for word, because a wording of its own tended to name the path of the file, which becomes wrong when the file moves.[^all-evals] |

The starting points leave some reasons out:[^branching]

- **A ticket's branch ends in `-<NN>` and not `/<NN>`.** Git cannot hold `implement/foo` and `implement/foo/01` at the same time.
- **Only the remote strategy has `map-work/<slug>`.** There the branch of the new map may still be under review when work on the map starts. In the local one that branch is already removed, so its name is free.
- **The local strategy merges with `--no-ff`.** The base branch then receives only merges, and the knowledge base update gets an exact diff.
- **Checks are repeated when the target has moved.** The `implement-spec` practice does not count earlier ones.
- **The local strategy merges into a checkout with uncommitted edits and asks only if Git refuses.** Git refuses if anything is staged there or if the edits are in the same files, and then it changes nothing. Other edits survive the merge.

A strategy has limits:[^branching]

- Nothing enforces it. The operator chose text over hooks that block changes. Continuous integration and branch protection stay with the project.
- The operator still starts each phase, because `/wayfinder`, `/to-spec`, `/to-tickets`, `/implement` and `/implement-spec` cannot be called by an agent.

# What it leaves alone

Vendor files, unrelated rules and hand edits stay as they are, and repeating a request changes nothing.[^skill]

- **Existing hooks:** if the project already injects a correction in its own way, setup names the overlap and leaves the hook settings alone. It migrates them only on request.[^spec]
- **The repository and its settings:** setup commits and publishes nothing, installs no plugins and changes no repository settings.[^spec] It grants no permissions, except those in a strategy that the operator chose. Such a strategy states what agents may merge, push and delete without asking.[^skill][^readme]

# Judging the result

[Evals](../playbooks/run-checks.md#evals) measure how reliably setup meets the goals in `SKILL.md`. They run on Opus 5.5 in headless sessions.

What the evals leave open was tried at most in single sessions:

- **Moving a misplaced correction** worked on 2026-12-13 with Sonnet 5.5. A headless session cannot approve a command, so setup could move a file only after `git mv` and `mv` were allowed.[^sessions]
- **A `.yobta` directory of another plugin in `.claude`** was used without a question, and its other file stayed as it was.[^first-evals]
- **A repeated request in a project with a strategy** changed no file, but setup asked again whether to keep the strategy.[^strategy-sessions]

Some cases have not been tried:

- interactive sessions
- a project without Git
- the repair of a broken `tutor.json` after the operator agrees
- a skill whose name has no plugin prefix

Sub-agents followed each strategy from a spec to the updated knowledge base, and the local one also from a map to its spec. They read the skills and practices from files, and each flow was judged on one run. These cases have not been tried:[^spec-flow][^map-flow][^remote-flow]

- the same flows with practices delivered by the hook
- several specs from one map, and a map whose destination is not a spec
- with the remote strategy: a real Git host, work on a map, tickets in parallel, changes after a review and a base branch that moves meanwhile

[^readme]: Plugin README
[^skill]: Setup skill
[^evals-spec]: Spec for the evals and the mod
[^first-evals]: Ticket on the config and the first evals
[^all-evals]: Ticket on the remaining evals
[^sessions]: Setup in real sessions
[^spec]: Tutor spec
[^strategies]: Starting points for a branching strategy
[^branching]: Branching strategy spec
[^strategy-sessions]: Setup sessions with a strategy
[^spec-flow]: Trial of the local strategy with a spec
[^map-flow]: Trial of the local strategy with a map
[^remote-flow]: Trial of the remote strategy
