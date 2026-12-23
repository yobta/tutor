---
type: Skill
title: Setup skill
description: The skill that finds what a project lacks, shows one list of changes, carries out what the operator agrees to, and checks that the corrections arrive.
resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/skills/setup-tutor-yobta/SKILL.md
tags: [setup, skill]
generated: { by: claude-code/claude-opus-5-6, at: "2026-12-23T10:40:36Z" }
sources:
  - id: readme
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/README.md
    title: Plugin README
    last_modified: "2026-12-23T10:31:53Z"
  - id: skill
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/skills/setup-tutor-yobta/SKILL.md
    title: Setup skill
    last_modified: "2026-12-23T10:39:26Z"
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
  - id: math-spec
    resource: https://github.com/yobta/tutor/blob/1af8a99/.docs/scratch/spec/think-in-math-plugin/spec.md
    title: Spec for think-in-math in the plugin
    last_modified: "2026-12-22T12:41:10Z"
  - id: reminder-setup
    resource: https://github.com/yobta/tutor/blob/1af8a99/.docs/scratch/spec/think-in-math-plugin/issues/03-setup-offers-the-reminder.md
    title: Ticket on setup and the reminder
    last_modified: "2026-12-22T12:41:10Z"
  - id: ready-spec
    resource: https://github.com/yobta/tutor/blob/a74fabf3d3305b78132a8b0750a2787436a1a65b/.docs/scratch/spec/setup-finishes-the-job/spec.md
    title: Spec for a setup that finishes the job
    last_modified: "2026-12-23T10:39:26Z"
  - id: remember-ticket
    resource: https://github.com/yobta/tutor/blob/a74fabf3d3305b78132a8b0750a2787436a1a65b/.docs/scratch/spec/setup-finishes-the-job/issues/04-ask-about-rethinking-and-remember.md
    title: Ticket on the question about rethinking
    last_modified: "2026-12-22T17:52:38Z"
  - id: check-ticket
    resource: https://github.com/yobta/tutor/blob/a74fabf3d3305b78132a8b0750a2787436a1a65b/.docs/scratch/spec/setup-finishes-the-job/issues/05-check-delivery-and-report.md
    title: Ticket on the delivery check
    last_modified: "2026-12-22T17:45:27Z"
  - id: commit-ticket
    resource: https://github.com/yobta/tutor/blob/a74fabf3d3305b78132a8b0750a2787436a1a65b/.docs/scratch/spec/setup-finishes-the-job/issues/06-ask-before-committing.md
    title: Ticket on the commit question
    last_modified: "2026-12-22T18:06:43Z"
  - id: finish-ticket
    resource: https://github.com/yobta/tutor/blob/a74fabf3d3305b78132a8b0750a2787436a1a65b/.docs/scratch/spec/setup-finishes-the-job/issues/07-check-the-finished-setup.md
    title: Ticket on the finished setup
    last_modified: "2026-12-23T10:39:26Z"
---

# Overview

The operator runs `/yobta-tutor:setup-tutor-yobta`, with or without a request. Setup finds out what the project has and lacks, shows one change list and waits. After the agreement it writes, checks that the corrections arrive, reports each item and asks whether to commit.[^readme][^skill] The aim is a project that is ready to work, and not only a config: an earlier version could end after a few questions, with the strategy and the practices never mentioned and an old hook still delivering every rule a second time.[^ready-spec]

Decisions of the operator behind it:[^ready-spec]

- Setup works out the state of the project and the difference by itself, and presents what would change. It cannot guess more than that, so the agreed items are the goals.
- The bundled practices and strategies are samples. A rule of the project wins over them.
- Each job has one mechanism, so setup proposes to remove a duplicate.
- No question assumes knowledge of the plugin, and each can be answered from the screen.
- Matt Pocock's skills are assumed to be configured. If they are not, the project does not use them, and setup mentions that once without pressing.

# The change list

Until the operator agrees, setup writes nothing. A request is no agreement, however exact it is, because the operator has not seen the list yet. The list holds every difference, even after a narrow request, and each item says what happens now, what will happen and which files change.[^skill]

| Item | When |
| --- | --- |
| [Config](../runtime/project-config.md) | It is missing. If the project already keeps corrections at the paths the hook expects, the new config names their directory and no file moves. |
| Repair of the config | It is broken. Setup proposes the smallest edit. |
| [Correction](project-correction.md) | An installed skill in use has a [practice](practice-library.md), or the request concerns the skill |
| Move of a correction | It lies outside the corrections directory. A file with another use stays, and only its rules are copied. |
| [Branching strategy](#the-branching-strategy) | The project uses Git and has no complete strategy, or the operator asks to change it |
| Removal of a duplicate mechanism | A hook or script of the project adds rules to skills or reminds Claude to recheck files. The item names every file to change, what is lost with the old mechanism, such as a log, and the unfinished branches that rely on it. |
| Reminder | The request settles it. Otherwise it is a [question](#the-rethink-reminder). |

Rules that need an explanation:

- **When a rule of a practice counts as missing.** If the correction has no rule of the practice yet, a doubtful one is proposed. If it already has some, a doubtful one is left out and named in one sentence. Otherwise a second run judges anew and proposes rules that the first had passed over.[^finish-ticket]
- **Unused skills.** Without a file that describes the issue tracker, the skills of `mattpocock-skills` count as unused, except one that the request concerns. They get no item and one remark that names `/setup-matt-pocock-skills`.[^skill]
- **A refused config.** The plugin then delivers nothing, so setup writes no correction and keeps the project's own hook. In a trial it had removed the hook, and the rules reached no skill.[^finish-ticket]
- **Local or remote is no question of its own.** The item recommends one strategy and compares the two, and the operator can name the other. A bare "Local or remote? I recommend local." did not say what the answer changes.[^finish-ticket]

Three things limit the place of a new config:

- **Git must not ignore it,** because the hook would not find the config there. If the request names such a place, setup says so and proposes another. The skill tells it to do so because setup once offered an ignored `.claude` without opening `.gitignore`.[^first-evals]
- **`.claude` is allowed, but Claude Code protects it.** It may ask the operator before setup writes there, and a session that nobody can answer [refuses the write](../playbooks/observe-a-session.md#watch-out-for).[^first-evals] The same holds for `.claude/settings.json`, where a project registers the old hook that setup removes.[^finish-ticket]
- **The corrections get a directory of their own,** `tutor/` next to the config. In a shared one, an ordinary page such as `triage.md` would be delivered to a skill named `triage`.[^sessions]

# After the agreement

1. **Write.** The config comes first, so the reminder already works for the files after it. Setup deletes with `rm` and not with `git rm`, because it stages nothing before a yes to the commit.[^skill]
2. **Check the delivery.** For each correction, setup starts a separate session without tools that types the skill's command, and looks for the text in the transcript. The exit code and the reply prove nothing. `--strict-mcp-config` is needed, because `--tools ""` leaves the tools of MCP servers in place. Such a session with Haiku cost about 0.001 USD on 2026-12-22.[^check-ticket]
3. **Check the reminder.** It reaches setup itself after its next write. If the run writes no listed file, setup uses a temporary one.[^skill]
4. **Repair.** A file of an agreed item in the wrong place is put right without a question, because the agreement covers it.[^check-ticket]
5. **Report.** Each item is done, not done or not checked. The project is called ready only if every item is done and checked, and "ready apart from one check" is not allowed.[^skill]
6. **Ask about the commit.** The question names the files, the branch and the message, and says so if a hook of the project would push. Setup itself never pushes. The commit follows the rules in force before the run, so a strategy that the run wrote does not apply to it yet.[^commit-ticket]

Git refuses a whole commit that names a path it never knew. A deleted or moved file that was never tracked is therefore left out of the command.[^finish-ticket]

Setup compares no behavior with and without a correction and promises no such comparison. The check shows only that the text arrives.[^ready-spec] Steps, limits and completion checks are defined in `SKILL.md`.[^skill] Its description has to tell an operator when to use the skill, what it changes and what to type.[^spec]

# The branching strategy

A branching strategy is one file, `branching-strategy.md`, that tells every agent in a project how work moves through branches, worktrees and merges. Two starting points ship with the skill. In the local one the agent merges finished work, and in the remote one it opens a pull request that a person merges.[^strategies] Setup proposes one as an item of the change list, adapted to the project. Without Git there is no such item, nor if the project has a complete strategy and the operator did not ask to change it. Complete means that the instructions say where each branch starts, who merges and how, and when a branch is removed.[^skill]

| Written after the agreement | Why it is needed |
| --- | --- |
| The strategy, next to the project's other instructions for agents | The project owns its way of working, so the [practices](practice-library.md#why-some-rules-read-as-they-do) can stay neutral. |
| A pointer in `AGENTS.md` or `CLAUDE.md` | An agent that works without a skill receives no practice. |
| The line that sends a skill to the strategy, in the correction of each installed skill whose practice has it. A missing correction is created. | Without the line, the skill would not look for the file. Setup copies it word for word, because a wording of its own tended to name the path of the file, which becomes wrong when the file moves.[^all-evals] |

A project with a complete strategy of its own still gets the line, as a rule of the practice like any other. A refused strategy brings neither file, pointer nor line.[^skill]

The starting points leave some reasons out:[^branching]

- **A ticket's branch ends in `-<NN>` and not `/<NN>`.** Git cannot hold `implement/foo` and `implement/foo/01` at the same time.
- **Only the remote strategy has `map-work/<slug>`.** There the branch of the new map may still be under review when work on the map starts. In the local one that branch is already removed, so its name is free.
- **The local strategy merges with `--no-ff`.** The base branch then receives only merges, and the knowledge base update gets an exact diff.
- **Checks are repeated when the target has moved.** The `implement-spec` practice does not count earlier ones.
- **The local strategy merges into a checkout with uncommitted edits and asks only if Git refuses.** Git refuses if anything is staged there or if the edits are in the same files, and then it changes nothing. Other edits survive the merge.

A strategy has limits:[^branching]

- Nothing enforces it. The operator chose text over hooks that block changes. Continuous integration and branch protection stay with the project.
- The operator still starts each phase, because `/wayfinder`, `/to-spec`, `/to-tickets`, `/implement` and `/implement-spec` cannot be called by an agent.

# The rethink reminder

The key `lintWithMath` of the [project config](../runtime/project-config.md#schema) turns on the [reminder](../runtime/rethink-reminder.md) to rethink written files with [`think-in-math`](../thinking/think-in-math.md). Setup asks about it together with the change list, as long as `lintWithMath` is not an array and the request does not settle it. The question says what a yes gives and costs and what a no leaves, and recommends a yes for `.md`.[^skill]

| Answer or request | The config gets |
| --- | --- |
| Yes | `"lintWithMath": [".md"]` |
| No, or a request to turn the reminder off | `"lintWithMath": []`, so that setup does not ask again |
| A request that names extensions | Those extensions, as an item of the list |

The operator decided that a no is remembered. The empty array was the LLM's choice, because the hook already treated it as off. The operator has not confirmed that exact value.[^ready-spec][^remember-ticket] "Leave out everything else" is not taken as a no, so setup then writes no key and asks again next time.[^remember-ticket]

- Each change touches that key and nothing else in the config. It is the one exception to the rule that setup keeps a usable config as it is.[^math-spec][^reminder-setup]
- Setup writes only strings that start with a dot.[^reminder-setup]
- Setup does not explain what the reminder cannot see of a `Bash` call.[^reminder-setup]
- Setup creates the corrections directory only with the first correction. A config that gets `lintWithMath` before any correction exists, as when the operator only turns the reminder on in a project without a config, therefore has no directory, and the hook shows "corrections directory not found" at every use of a skill. `{}` without a directory does the same, so this is the unchanged behavior of the corrections. Setup does not create an empty directory, because Git does not keep one. The closing message names the warning.[^skill] A change of it belongs to the hook and is left to the operator.[^reminder-setup]

# What it leaves alone

Vendor files, unrelated rules and hand edits stay as they are, and so do unfinished branches and other worktrees.[^skill] Setup installs no plugins.[^spec] It grants no permissions, except those in a strategy that the operator chose. Such a strategy states what agents may merge, push and delete without asking.[^skill][^readme]

# Judging the result

[Evals](../playbooks/run-checks.md#evals) measure how reliably setup meets the goals in `SKILL.md`. Every case affected by the change list passed in 3 of 3 runs in its last batch, on 2026-12-22 or 2026-12-23. An eval has no shell and cannot write to `.claude`, so trials in disposable projects cover the rest.[^finish-ticket]

The last whole trial ran on 2026-12-23 in the project of `evals/project-with-hook.sh`, with the real `mattpocock-skills` 1.3.1. Setup removed the old hook with its tests and references, and each of 8 corrections arrived once. It found a correction that the trial had moved, and it committed exactly its own files. Three second runs found nothing missing.[^finish-ticket]

Known weaknesses:[^finish-ticket]

- **A second run may still propose a rule.** One of five did, for the `wayfinder` rule that starts with "Where the project requires map commits". Each run decides anew whether that condition holds. One repair did not help and was taken back.
- **Two sentences changed after the last trial:** what a refusal leaves, and what a question may not ask for. `place-not-named` and `first-correction` cover them. The other recordings hold the text from before.

Some cases have not been tried:

- interactive sessions, and plugins that are installed and not loaded with `--plugin-dir`
- the present text in a project without Git, where an earlier one ran up to the closing message and rightly asked nothing about a commit[^commit-ticket]
- the repair of a broken `tutor.json` after the operator agrees
- the move of a misplaced correction as an item of the list; an earlier version moved one on 2026-12-13[^sessions]
- a skill whose name has no plugin prefix

Sub-agents followed each strategy from a spec to the updated knowledge base, and the local one also from a map to its spec. They read the skills and practices from files, and each flow was judged on one run. These cases have not been tried:[^spec-flow][^map-flow][^remote-flow]

- the same flows with practices delivered by the hook
- several specs from one map, and a map whose destination is not a spec
- with the remote strategy: a real Git host, work on a map, tickets in parallel, changes after a review and a base branch that moves meanwhile

[^readme]: Plugin README
[^skill]: Setup skill
[^first-evals]: Ticket on the config and the first evals
[^all-evals]: Ticket on the remaining evals
[^sessions]: Setup in real sessions
[^spec]: Tutor spec
[^strategies]: Starting points for a branching strategy
[^branching]: Branching strategy spec
[^spec-flow]: Trial of the local strategy with a spec
[^map-flow]: Trial of the local strategy with a map
[^remote-flow]: Trial of the remote strategy
[^math-spec]: Spec for think-in-math in the plugin
[^reminder-setup]: Ticket on setup and the reminder
[^ready-spec]: Spec for a setup that finishes the job
[^remember-ticket]: Ticket on the question about rethinking
[^check-ticket]: Ticket on the delivery check
[^commit-ticket]: Ticket on the commit question
[^finish-ticket]: Ticket on the finished setup
