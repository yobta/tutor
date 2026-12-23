---
type: Playbook
title: Run the checks
description: Which checks a change needs, how the evals of both skills, the hook tests and the package validation work and what they cannot show, how to try setup in a disposable project, and how to validate this knowledge base.
resource: https://github.com/yobta/tutor/blob/main/evals/README.md
tags: [testing, evals]
generated: { by: claude-code/claude-opus-5-6, at: "2026-12-23T10:40:36Z" }
sources:
  - id: evals-readme
    resource: https://github.com/yobta/tutor/blob/main/evals/README.md
    title: Evals and hook tests
    last_modified: "2026-12-23T10:39:26Z"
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
  - id: math-spec
    resource: https://github.com/yobta/tutor/blob/1af8a99/.docs/scratch/spec/think-in-math-plugin/spec.md
    title: Spec for think-in-math in the plugin
    last_modified: "2026-12-22T12:41:10Z"
  - id: bash-ticket
    resource: https://github.com/yobta/tutor/blob/1af8a99/.docs/scratch/spec/think-in-math-plugin/issues/02-remind-after-bash-writes.md
    title: Ticket on the reminder after Bash
    last_modified: "2026-12-22T12:41:10Z"
  - id: reminder-setup
    resource: https://github.com/yobta/tutor/blob/1af8a99/.docs/scratch/spec/think-in-math-plugin/issues/03-setup-offers-the-reminder.md
    title: Ticket on setup and the reminder
    last_modified: "2026-12-22T12:41:10Z"
  - id: goal-evals
    resource: https://github.com/yobta/tutor/blob/1af8a99/.docs/scratch/spec/think-in-math-plugin/issues/04-evals-for-the-goals-of-the-skill.md
    title: Ticket on the evals for the goals of think-in-math
    last_modified: "2026-12-22T12:41:10Z"
  - id: reminder-evals
    resource: https://github.com/yobta/tutor/blob/1af8a99/.docs/scratch/spec/think-in-math-plugin/issues/05-evals-for-the-reminder.md
    title: Ticket on the evals for the reminder
    last_modified: "2026-12-22T12:41:10Z"
  - id: math-final
    resource: https://github.com/yobta/tutor/blob/1af8a99/.docs/scratch/spec/think-in-math-plugin/issues/06-check-the-finished-plugin.md
    title: Ticket on the finished plugin with think-in-math
    last_modified: "2026-12-22T12:41:10Z"
  - id: agree-ticket
    resource: https://github.com/yobta/tutor/blob/a74fabf3d3305b78132a8b0750a2787436a1a65b/.docs/scratch/spec/setup-finishes-the-job/issues/01-agree-on-a-change-list.md
    title: Ticket on the change list
    last_modified: "2026-12-22T17:19:35Z"
  - id: one-job-ticket
    resource: https://github.com/yobta/tutor/blob/a74fabf3d3305b78132a8b0750a2787436a1a65b/.docs/scratch/spec/setup-finishes-the-job/issues/02-one-mechanism-per-job.md
    title: Ticket on duplicate mechanisms
    last_modified: "2026-12-23T09:33:21Z"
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

# Steps

1. Look up your change in the table of [`evals/README.md`](https://github.com/yobta/tutor/blob/main/evals/README.md#which-checks-a-change-needs). It names the few checks the change needs. Run those and no others.[^agents]
2. Run them with the commands in the same file. It also says how to read a result, when to repeat a run, when to stop repairing and how to write a new case.[^evals-readme]

The table leads from a change to its checks:[^evals-readme]

| Change | Checks |
| --- | --- |
| The text of a goal of a skill, or a file the goal relies on, such as the correction format, a branching strategy or the worked models of `think-in-math` | The cases of that skill that name the goal |
| A skill's `description` | The cases of that skill with a goal about when it starts or does not start |
| A case, or a new one | That case |
| The [rethink reminder](../runtime/rethink-reminder.md): which calls it watches, which files it names, or its text | The hook tests, package validation and the cases whose name starts with `rethink-reminder-` |
| Any other part of the hook | The hook tests and package validation |
| A bundled practice, a release, anything else | None |

A case whose name starts with `think-` or `rethink-` belongs to [`think-in-math`](../thinking/think-in-math.md#goals-and-their-cases), and every other case to the [setup skill](../setup/setup-skill.md). The `description` of each case lists its goals, and `grep '^  - ' evals/cases/*/prompt.md` prints them all. Compare them with the skill by meaning, because a case may word a goal differently.[^evals-readme]

# Evals

The evals measure whether each skill of the plugin meets its goals. Every skill the plugin ships needs evals, every goal of it needs at least one case, and the bundled practices get none. The operator decided this.[^evals-spec][^math-spec]

- **A goal counts as met only in three of three runs.** An unstable result is a failure, so that unstable wording gets fixed. Three runs cannot prove stability: a goal that is met in 80% of sessions still passes about half the time. The operator accepts this in exchange for speed.[^evals-spec]
- **The vendor plugin in the cases is a stand-in.** A new release of somebody else's skill therefore cannot break a case.[^evals-spec] In the recorded runs, the vendor plugin installed on the machine did not appear in the sessions.[^first-evals]
- **The judge is `claude-haiku-4-5`,** except for `place-not-named`, which needs `claude-opus-5-5`.[^evals-readme] `claude-sonnet-5` rejected a correct reply in three votes out of three.[^first-evals] Haiku had rejected replies there that meet the rubrics. Before you replace a judge, try the new one on good and spoiled replies with the same rubrics, as was done with Opus.[^finish-ticket]
- **Setup writes only after an agreement,** so a case about the result continues a recorded conversation. `evals/record.py` makes the recording in a real run and removes personal data. A recording holds the text of the skill of its time and one answer only. The resumed session cannot open files of the plugin.[^evals-readme][^agree-ticket]
- **Never commit the raw sessions** that such a case leaves next to `history.jsonl`. They hold request numbers and other data that a recording leaves out. Git ignores them.[^evals-readme][^agree-ticket]
- **Writes to `.claude/` are refused in an eval,** whatever tools are allowed. A trial has to show such a change.[^evals-readme][^one-job-ticket]
- **`--case` takes a name or a simple pattern.** `{a,b}` finds nothing.[^first-evals]
- **The reply of a failed run** is the `evidence` of a judge in `cases[].arms.with[]` of `aggregate-result.json`.[^first-evals] For a case without a judge, use `--keep-temp`.
- **The cases get `Read`, `Glob`, `Grep`, `Skill`, `Write` and `Edit`:** the tools to read, write and edit files, and `Skill` to start the skill under test. Two cases get the shell, because their goal needs it. `rethink-reminder-bash` gets `Bash` without `Write` and `Edit`, so the file can only be written through the shell, and `rethink-outside-git` gets `Bash` because a real session checks for Git with it.[^reminder-setup][^reminder-evals][^goal-evals]
- **Graders check files and tool calls by rule.** A judge grades only what the reply says, and its rubric holds every fact it needs. `files` and `file_exists` see only files that Claude created, so a `regex` grader reads a file that the shell wrote.[^evals-readme][^reminder-evals]
- **A grader on `Skill` counts only in the run with the plugin** when `claude plugin eval` runs a case with and without it, unless the grader sets `arm: both`. The reminder cases and `unrelated-request` set it.[^reminder-evals]
- **A case that checks that something does not happen** also checks that the file was written, so a run that writes nothing cannot pass it.[^reminder-evals]
- **A session loads neither `CLAUDE.md` nor `AGENTS.md`,** not even a `CLAUDE.md` that the scaffold writes. A rule there reaches the model only if it reads the file. No case therefore sets a language in the project's instructions. `think-light` asks in English and expects English, the language of the request.[^goal-evals][^math-final]
- **Every run is inside Git.** `claude plugin eval` keeps a Git repository, with the user `Plugin Eval`, in a parent directory of the case's working directory, so every file of the project is untracked there. A case that needs a project outside Git writes a `.git` file with the line `gitdir: /nonexistent-plugin-eval-repo` in its scaffold, as `rethink-outside-git` does. Git stops its search at that file and answers "not a git repository".[^evals-readme][^goal-evals]
- **The model learns the changed files** from the Git status that Claude Code gives at the start of a session, so `rethink-changed-files` needs no shell.[^goal-evals]
- **The config of a reminder case** names a corrections directory that holds a rule, so the hook shows no "corrections directory not found" during a run.[^reminder-evals]
- **A run that ended with a timeout after 600 seconds,** with no turn or with an API call that hung, says nothing about the skill. Repeat it, one eval process at a time.[^reminder-setup][^goal-evals]

On 2026-12-14 the nine cases of the setup skill covered every goal it had then, and each passed in 3 of 3 runs.[^all-evals] On 2026-12-22, after `think-in-math` joined the plugin, every case of both skills passed in 3 of 3 runs on `claude-opus-5-5`, including the four `reminder-` cases of setup and the reminder cases of `think-in-math`. Before that check, every grader had been made to fail once on a wrong result.[^math-final] On 2026-12-23, after setup got its change list, its affected cases had all passed in 3 of 3 runs.[^finish-ticket] What remains open is listed with the [setup skill](../setup/setup-skill.md#judging-the-result). The goals of [`think-in-math`](../thinking/think-in-math.md#goals-and-their-cases) and their cases are listed with that skill.

These steps of the setup skill have no case: moving a misplaced correction, the answer for a skill name that the hook cannot serve, a request to turn the reminder on without naming extensions, and the question about the commit.[^all-evals][^remember-ticket][^commit-ticket]

# Trials

What an eval cannot do needs a trial in a disposable project: the delivery check, a change in `.claude/`, a deletion and a commit. `evals/project-with-hook.sh`, run with `bash` in an empty directory, builds a project with an old hook of its own, a check and an unfinished worktree.[^one-job-ticket]

- **Give it only a local bare repository as remote,** and check `git remote -v` before each run.[^commit-ticket]
- **Plugins loaded with `--plugin-dir` do not reach the sessions that setup starts.** Put a small script named `claude` first in `PATH` that adds the options, let it log each call, and check that the log is not empty.[^check-ticket][^finish-ticket]
- **Allow the tools by name and use `--permission-mode auto`.** Allowing `Edit` by name is not enough for `.claude/settings.json`. A deny rule for `git push` also stops a hook of the project that pushes.[^finish-ticket]
- **Set `ASDF_NODEJS_VERSION` if `node` comes from asdf.** Otherwise the old hook fails silently, and `npm test` fails.[^one-job-ticket][^commit-ticket]
- **Start again from the first message after a change of the skill,** because a resumed session keeps the old text. To try two answers from one state, resume twice with `--fork-session`.[^check-ticket][^commit-ticket]
- **Keep the machine awake.** Runs that time out while it sleeps say nothing.[^finish-ticket]

# Hook tests

The tests fire an event of the [hook](../runtime/injection-hook.md) and check what the model receives, what the operator sees and whether the skill or the tool ran. They do not look at how the result came about.[^evals-spec] They cover the delivery of corrections and the [rethink reminder](../runtime/rethink-reminder.md): a test can type a command, call a skill, write a file with `Write`, `Edit`, `MultiEdit` or `NotebookEdit`, run a `Bash` command or compact the conversation. On 2026-12-22, 181 tests passed.[^evals-readme][^math-final]

`tests/project.ts` answers for Claude Code, Git and the disk, so the tests do not prove that the real ones behave that way. Its answers follow what was seen with Claude Code 2.1.346 and, for the reminder, 2.1.354.[^faults][^math-spec] A project in a test describes its files, its last commit, its ignored paths, the modification times, a failing or slow listing, what a `Bash` call writes and what other processes write during any call. A `Bash` call answers `command ran` or `command failed` and writes in both cases, and any other tool answers `file ran` or `file failed`. The stand-in answers the listing in reverse order, and it does not model renames.[^bash-ticket]

If a change relies on other behavior, [watch a live session](observe-a-session.md) first. After a change of the search command, repeat the check on real directories that [project config](../runtime/project-config.md#how-it-is-found) describes, and after a change of the listing command, the one the [rethink reminder](../runtime/rethink-reminder.md#what-to-know-before-changing-it) describes.

Tests of locales, named pipes, deep nesting and literal sentences in Markdown are missing on purpose.[^evals-spec]

# What no check covers

- **The text of a practice.** Nothing notices a practice that is missing, has a link or lacks the line about the branching strategy.
- **Links in shipped files.** They must stay inside the package.
- **Claude Code 2.1.299,** the oldest version the plugin promises. See the [injection hook](../runtime/injection-hook.md#what-to-know-before-changing-it).
- **The guard of Team and Enterprise plans,** which the rethink reminder is assumed to pass. See the [rethink reminder](../runtime/rethink-reminder.md#what-to-know-before-changing-it).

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
[^math-spec]: Spec for think-in-math in the plugin
[^bash-ticket]: Ticket on the reminder after Bash
[^reminder-setup]: Ticket on setup and the reminder
[^goal-evals]: Ticket on the evals for the goals of think-in-math
[^reminder-evals]: Ticket on the evals for the reminder
[^math-final]: Ticket on the finished plugin with think-in-math
[^agree-ticket]: Ticket on the change list
[^one-job-ticket]: Ticket on duplicate mechanisms
[^remember-ticket]: Ticket on the question about rethinking
[^check-ticket]: Ticket on the delivery check
[^commit-ticket]: Ticket on the commit question
[^finish-ticket]: Ticket on the finished setup
