---
type: Playbook
title: Run the checks
description: Where the evals, the hook tests and the package validation are, why they are built that way, what they cannot show, and how to validate this knowledge base.
resource: https://github.com/yobta/tutor/blob/main/evals/README.md
tags: [testing, evals]
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-14T18:55:08Z" }
sources:
  - id: evals-readme
    resource: https://github.com/yobta/tutor/blob/main/evals/README.md
    title: Evals and hook tests
    last_modified: "2026-12-14T18:16:44Z"
  - id: agents
    resource: https://github.com/yobta/tutor/blob/main/AGENTS.md
    title: Project instructions
    last_modified: "2026-12-14T18:16:44Z"
  - id: evals-spec
    resource: https://github.com/yobta/tutor/blob/103f650f92ba9e0068d3a831773b9e3540ee859a/.docs/scratch/spec/skill-evals/spec.md
    title: Spec for the evals and the mod
    last_modified: "2026-12-14T18:48:15Z"
  - id: faults
    resource: https://github.com/yobta/tutor/blob/103f650f92ba9e0068d3a831773b9e3540ee859a/.docs/scratch/spec/skill-evals/issues/03-faults-never-cost-a-skill.md
    title: Ticket on faults
    last_modified: "2026-12-14T18:01:06Z"
  - id: first-evals
    resource: https://github.com/yobta/tutor/blob/103f650f92ba9e0068d3a831773b9e3540ee859a/.docs/scratch/spec/skill-evals/issues/05-setup-writes-the-new-config.md
    title: Ticket on the config and the first evals
    last_modified: "2026-12-14T18:14:08Z"
  - id: all-evals
    resource: https://github.com/yobta/tutor/blob/103f650f92ba9e0068d3a831773b9e3540ee859a/.docs/scratch/spec/skill-evals/issues/06-evals-cover-every-goal.md
    title: Ticket on the remaining evals
    last_modified: "2026-12-14T18:27:10Z"
---

# Steps

1. Look up your change in the table of [`evals/README.md`](https://github.com/yobta/tutor/blob/main/evals/README.md#which-checks-a-change-needs). It names the few checks the change needs. Run those and no others.[^agents]
2. Run them with the commands in the same file. It also says how to read a result, when to repeat a run, when to stop repairing and how to write a new case.[^evals-readme]

A changed practice and a release need no check.[^evals-readme]

# Evals

The evals measure whether the [setup skill](../setup/setup-skill.md) meets its goals. Every skill the plugin ships needs evals, and the bundled practices get none. The operator decided both.[^evals-spec]

- **A goal counts as met only in three of three runs.** An unstable result is a failure, so that unstable wording gets fixed. Three runs cannot prove stability: a goal that is met in 80% of sessions still passes about half the time. The operator accepts this in exchange for speed.[^evals-spec]
- **The vendor plugin in the cases is a stand-in.** A new release of somebody else's skill therefore cannot break a case.[^evals-spec] In the recorded runs, the vendor plugin installed on the machine did not appear in the sessions.[^first-evals]
- **The judge is `claude-haiku-4-5`.** `claude-sonnet-5` rejected a correct reply in three votes out of three.[^first-evals]
- **`--case` takes a name or a simple pattern.** `{a,b}` finds nothing.[^first-evals]
- **The reply of a failed run** is the `evidence` of a judge in `cases[].arms.with[]` of `aggregate-result.json`.[^first-evals] For a case without a judge, use `--keep-temp`.
- **The skill under test gets no shell,** only the tools to read, write and edit files.[^evals-spec]

On 2026-12-14 every goal of the skill had a check in at least one of the nine cases, and each case passed in 3 of 3 runs. `repeated-request` and `unrelated-request` scored the same without the skill, because they check that something does not happen.[^all-evals] These steps of the skill are not goals and have no case: proposing practices when the operator gives no goal, moving a misplaced correction, flagging a correction that another hook already injects, and the answer for a skill name that the hook cannot serve.[^all-evals]

# Hook tests

The tests fire an event of the [hook](../runtime/injection-hook.md) and check what the model receives, what the operator sees and whether the skill ran. They do not look at how the result came about.[^evals-spec]

`tests/project.ts` answers for Claude Code, Git and the disk, so the tests do not prove that the real ones behave that way. Its answers follow what was seen with Claude Code 2.1.346.[^faults] If a change relies on other behavior, [watch a live session](observe-a-session.md) first. After a change of the search command, repeat the check on real directories that [project config](../runtime/project-config.md#how-it-is-found) describes.

Tests of locales, named pipes, deep nesting and literal sentences in Markdown are missing on purpose.[^evals-spec]

# What no check covers

- **The text of a practice.** Nothing notices a practice that is missing, has a link or lacks the line about the branching strategy.
- **Links in shipped files.** They must stay inside the package.
- **Claude Code 2.1.299,** the oldest version the plugin promises. See the [injection hook](../runtime/injection-hook.md#what-to-know-before-changing-it).

After changing a practice or a link, read the file through yourself.

# This knowledge base

The validator of the `okf-skills` plugin is written in Python, and this project never uses a global Python.[^agents] Run the validator with `uv run`:

```sh
uv run <directory of the okf-skills plugin>/skills/validate/scripts/okf_validate.py .docs/okf --strict
```

The skill `/okf-skills:validate .docs/okf --strict` does the same. If `uv` is missing, the skill falls back to installing packages with the global `pip`. That is forbidden here, so install `uv` instead.[^evals-spec]

[^evals-readme]: Evals and hook tests
[^agents]: Project instructions
[^evals-spec]: Spec for the evals and the mod
[^faults]: Ticket on faults
[^first-evals]: Ticket on the config and the first evals
[^all-evals]: Ticket on the remaining evals
