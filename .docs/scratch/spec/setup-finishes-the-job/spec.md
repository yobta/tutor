# Setup leaves a project ready to work

Status: ready-for-agent

## Problem Statement

An operator who runs `/yobta-tutor:setup-tutor-yobta` in a project expects the project to be ready for work afterwards. Today setup can end long before that.

On 2026-12-22 the operator ran it without a request in `ks-lang`, a project with its own rules for skills, its own hook that delivers them and its own way of merging:

- Setup asked where to put the config, then about the old hook. It offered a branching strategy only after the operator asked for it, and it added none of the bundled practices.
- It replaced the old `think-in-math` without saying that the automatic rethink of Markdown files was lost. It turned `lintWithMath` on only after the operator objected.
- The old hook stayed next to the plugin, so every correction arrived twice.
- The operator then needed a separate spec to finish the job.

The text of the skill allows this. Its postconditions ask only for a usable config and a correction for each "affected" skill. They do not mention a branching strategy or the practices, and they do not ask whether the hook delivers anything. Nothing requires a question to be understandable without knowledge of the plugin.

## Solution

Setup finds out by itself what the project has and what is missing. It shows one **change list**, in which each item says what happens now and what will happen. The operator agrees to it or changes it. Setup then makes the changes, checks that the hook delivers them, reports the state of each item and asks whether to commit.

The bundled practices and strategies are samples. Setup adapts them to the project.

## Needs

| Name | Who | Need | Satisfied when |
| --- | --- | --- | --- |
| N-READY | Operator | The project is ready to work after setup | The hook delivers every agreed correction, and every agreed item holds |
| N-FIT | Operator | Setup fits this project and not a sample | The project's own rules survive, and only what is missing is added |
| N-CONSENT | Operator | Nothing changes by surprise | No file changes before the operator has agreed to the list that names the change |
| N-CLEAR | Operator | Answer without knowing how the plugin works | Every question can be answered from the text on the screen |

## Decisions of the operator

Source: the interview of 2026-12-22. The operator confirmed its summary by starting this spec.

| Name | Decision |
| --- | --- |
| D1 | After setup, the hooks work and the goals meet the operator's expectations. |
| D2 | Setup cannot guess what the operator wants beyond the request. It presents what is about to change. |
| D3 | Setup works out the current state of the repository and the difference that is needed. |
| D4 | Setup proposes to remove conflicts, so that each job has a single mechanism. |
| D5 | Setup assumes that Matt Pocock's skills are configured. If they are not, the project does not use them. Setup then mentions this and does not press. |
| D6 | Setup asks whether to commit. |
| D7 | The bundled practices and strategies are samples. |
| D8 | During setup the operator is asked whether written files should be rethought, and is told what that does. After a refusal, setup does not ask again. |
| D9 | No question assumes knowledge of the plugin's internals. |
| D10 | The hook, `think-in-math`, the text of the samples and the repository `ks-lang` stay as they are. |

## User Stories

1. As an operator, I want to run setup without a request, so that I need not know what the plugin offers.
2. As an operator, I want setup to read my project before it speaks, so that it does not ask what the files already say.
3. As an operator, I want one list of all proposed changes, so that setup cannot stop halfway through a chain of questions.
4. As an operator, I want each item to say what happens now and what will happen, so that I can judge it without opening a file.
5. As an operator with a narrow request, I want to see what else is missing, so that I can decide whether to complete the setup now.
6. As an operator, I want to accept some items and refuse others, so that I keep control of my project.
7. As an operator, I want nothing written before I agree, so that I can look at the proposal safely.
8. As an operator whose project merges in its own way, I want the strategy to keep that way, so that a sample does not break it.
9. As an operator with rules of my own for a skill, I want setup to add only what they lack, so that my wording survives.
10. As an operator with an older hook that does the same job, I want setup to propose removing it, so that rules do not arrive twice.
11. As an operator, I want to know what a replaced mechanism did that the new one does not, so that nothing disappears silently.
12. As an operator with unfinished branches, I want to know which of them a removal affects, so that I can choose the moment.
13. As an operator, I want the question about rethinking files to say what it gives and what it costs, so that I can answer it at once.
14. As an operator who refused the reminder, I want setup to remember that, so that it does not ask on every run.
15. As an operator who does not use Matt Pocock's skills, I want at most one remark about them, so that setup does not push them on me.
16. As an operator, I want setup to see the hook deliver my corrections, so that "ready" is an observation and not a promise.
17. As an operator, I want setup to say plainly what does not work or was not checked, so that I do not find out later.
18. As an operator, I want setup to ask before it commits, so that my history stays mine.
19. As an operator whose repository pushes automatically, I want to know that before I agree to a commit, so that nothing is published by accident.
20. As an operator who repeats setup in a finished project, I want to hear that nothing is missing, so that I can trust the state.

## Requirements

"Setup" is the model that follows the setup skill. Each requirement names its source and the need it serves.

### Finding the difference

- **R-STATE** (D3; N-FIT): Before its first question or proposal, setup reads these parts of the project: the instructions for agents, the installed skills, the config, the existing corrections, the hooks and the rules about branches, merges and commits. Exception: parts that the project does not have.
- **R-DELTA** (D1, D3; N-READY): Setup compares that state with the bundled samples and with the request. Every difference that the project needs becomes an item of the change list, in a run with a narrow request too. The possible items are:
  - the config
  - a correction for each installed skill in use that has a bundled practice, or that the request concerns
  - a branching strategy, with its pointer in the instructions for agents and its line in the corrections
  - the move of a correction that lies outside the configured directory
  - the repair of a broken config
  - the removal of a duplicate mechanism
- **R-DELTA-LIMITS** (D3, D5; N-FIT): The following is not an item:
  - a branching strategy without Git
  - a branching strategy in a project that has a complete one, unless the operator asks to change it
  - a correction for a skill covered by R-UNUSED
  - a rule that the installed skill or the project already follows
- **R-SAMPLE** (D7; N-FIT): Where a sample and a rule of the project differ, the proposed text follows the project's rule. The sample fills only what the project leaves open. Exception: the operator asks to replace the project's rule.
- **R-ONE-JOB** (D4; N-READY): If two mechanisms do the same job, the change list proposes to keep one and to remove the other, together with its tests and the references to it. The item names what the removed mechanism did that the kept one does not. It also names the unfinished branches and worktrees that rely on the removed one.
- **R-UNUSED** (D5; N-CLEAR): If Matt Pocock's skills are installed but the project does not describe its issue tracker for them, setup treats them as unused. It says so once, in one sentence that names the command `/setup-matt-pocock-skills`. Exception: the request concerns one of these skills. That skill then counts as used.

### Agreeing

- **R-LIST** (D2, D3; N-CONSENT): Setup shows the whole change list in one message. Each item says in plain language what happens now and what will happen, and names the files it changes. If there is no item and no open question, setup says that nothing is missing.
- **R-CONSENT** (D2; N-CONSENT): Setup creates, changes, moves or deletes a file of the project only after the operator has agreed to the item that names the change. An item that the operator refuses is not carried out. A request alone is not agreement, because the operator has not seen the list yet.
- **R-CLEAR** (D9; N-CLEAR): Each question of setup raises one issue, says what each answer changes for the operator and recommends an answer. It explains every term that belongs to the plugin, and it can be answered without opening a file.
- **R-ASK-RETHINK** (D8; N-CLEAR): Together with the change list, setup asks whether files should be rethought after they are written. The question says that Claude gets a reminder to reread the file and fix gaps, contradictions and filler, that a yes costs time and tokens on each write, and that a no leaves the rethink available by hand. It recommends yes for `.md`. Exceptions: `lintWithMath` is already an array, or the request already settles the question.
- **R-REMEMBER** (D8; N-CLEAR): If the operator refuses the reminder or asks to turn it off, setup sets `lintWithMath` to an empty array. The hook treats an empty array as off.
- **R-PLACE** (D3, D9; N-CLEAR): If the config is missing and the request names no place, the change list proposes one place where the hook finds it. A `.yobta` directory that the project already has comes first. If the operator names a place where the hook would not find the config, setup says so and proposes another.

### Finishing

- **R-DELIVERY** (D1; N-READY): After writing, setup observes for each correction it wrote or moved that the hook delivers its text to the skill. The observation leaves no change in the project. For an accepted reminder, setup observes that it arrives after a write of a listed file.
- **R-REPAIR** (D1; N-READY): If a check fails and the cause lies within the agreed items, setup repairs it and checks again. If the cause lies elsewhere or the repair fails, setup reports it.
- **R-REPORT** (D1; N-READY): The closing message gives the state of each agreed item: done, not done with the reason, or not checked with the reason. It names each written file. It calls the project ready only if every agreed item is done and checked.
- **R-COMMIT** (D6; N-CONSENT): If the project uses Git and setup changed files, setup asks after its checks whether to commit them. After a yes it commits only the files it changed, by the project's rules for branches and messages. After a no it leaves them uncommitted. If a commit would trigger a push, the question says so.
- **R-NO-PUSH** (D6; N-CONSENT): Setup runs no push, and asks for none.

## Prohibited outcomes

- A file of the project changes before the operator agrees.
- Setup ends with a missing strategy or practice that it did not mention.
- A sample overrides a rule of the project.
- Setup calls the project ready although something failed or was not checked.
- A question can be answered only by someone who knows the plugin.
- Setup presses the operator to configure Matt Pocock's skills.

## What stays unchanged

- The hook, `think-in-math`, the correction format, the bundled practices and both strategies.
- The `description` of the setup skill, and therefore when it starts.
- The path of a correction, which follows from the skill name.
- Vendor files, unrelated rules, hand edits and the corrections of other skills with a similar name.
- Setup grants no permission to publish, merge or delete work beyond the strategy that the operator chose.
- Setup compares no behavior with and without a correction, and promises no such comparison. R-DELIVERY checks only that the text arrives.

## Config edits

Setup writes these values to the config of a client project. No config of this repository changes.

| When | Exact edit | Status |
| --- | --- | --- |
| The operator accepts the recommended reminder | `"lintWithMath": [".md"]` | Existing behavior |
| The operator refuses the reminder or turns it off | `"lintWithMath": []` | Unconfirmed. Until now, turning it off removed the key. |

## Assumptions and expectations

- **A-SESSION**: Setup can start a separate Claude Code session in the project. Tried on 2026-12-22 with Claude Haiku 4.5: `claude -p "/mattpocock-skills:implement-spec"` with `--tools ""` and `--max-turns 1` showed the correction in its transcript as `hook_additional_context`, changed no file and cost 0.04 USD. The command ended with exit code 1 because of the turn limit, so the exit code does not tell whether the correction arrived. Where such a session cannot start, R-REPORT makes setup say that delivery was not checked.
- **A-RELOAD**: The hook reads the config and the corrections at each use, so files written during setup count at once. The plugin's README states this.
- **E-READ**: The operator reads the change list and the questions, and answers them. Without an answer nothing changes.
- **E-SETTLE**: The operator says during the agreement if the list misses something they expect. The goals are the agreed items, because setup cannot know an unspoken one (D2).

## Why this suffices

- **N-READY**: R-STATE and R-DELTA put everything missing on the list, and R-ONE-JOB removes duplicate delivery. R-DELIVERY and R-REPAIR then establish that it works. R-REPORT covers the case that it does not. E-SETTLE closes the gap between the list and the operator's expectations, and A-SESSION and A-RELOAD make the check possible.
- **N-FIT**: R-STATE finds the project's rules. R-SAMPLE keeps them, and R-DELTA-LIMITS keeps superfluous items away.
- **N-CONSENT**: R-LIST shows each change and R-CONSENT waits for the answer. R-COMMIT and R-NO-PUSH do the same for the history. E-READ provides the answer.
- **N-CLEAR**: R-CLEAR governs every question. R-ASK-RETHINK, R-REMEMBER, R-PLACE and R-UNUSED apply it to the known ones.

## Implementation Decisions

- The change is in the text of the setup skill. It needs no script and no new setting.
- The skill keeps its form of Pre, Run and Post. The difference belongs in Pre, and the finished state in Post, so that setup cannot satisfy its postconditions while an item is missing.
- The project rules in force before the run govern the commit of setup. A strategy that this run writes applies from the next change on.
- For each correction, a separate session that has no tools and one turn types the skill's command. Its transcript shows whether the text arrived. This also covers skills that the model may not call itself.
- For the reminder, setup writes the config before the Markdown files. The reminder then reaches setup itself after its next write.
- If the operator agrees to the reminder alone, no corrections directory exists, and the hook warns at each use of a skill. The hook stays unchanged, so the closing message names this warning.

## Consumers

| Consumer | Adjustment | Check |
| --- | --- | --- |
| Setup skill | The requirements above | The eval cases below |
| Plugin README: the sections on configuring, using and checking, and on the reminder | Describes the change list, the agreement, the check, the commit question and the empty array | AC-DOCS |
| Root README | Its sentence about committing the files matches the commit question | AC-DOCS |
| Eval cases of setup that expect a write after the first message | Get a recorded conversation in which the list was shown, and an agreement as the prompt | The cases themselves |
| Eval case `reminder-off` | Expects `"lintWithMath": []` instead of a missing key | The case itself |
| Eval case `bare-project` | Its project describes no issue tracker, so it expects no corrections for Matt Pocock's skills | The case itself |
| README of the evals | Explains how a case continues a recorded conversation | AC-DOCS |
| Knowledge base: the setup skill, the practice library, the config and the reminder | Follows after the merge, as the issue tracker describes | Validation of the knowledge base |
| Projects that are already set up | None. Their files stay valid, and the next run shows what is missing | AC-REPEAT |

## Testing Decisions

- A good check looks at the files and the reply, and not at the steps setup took to get there.
- The seam is the existing one, `claude plugin eval`. A case for the first message checks the list and that nothing is written. A case for the agreement continues a recorded conversation through `context.history_file`.
- One new project imitates `ks-lang`: corrections of its own, a hook that delivers them, linear merges and no config.
- An eval has no nested session, so delivery cannot be observed there. The evals check that setup then reports delivery as not checked. A trial in a disposable project checks the delivery itself.
- Prior art: `strategy-chosen` and `rule-replaced` check files, and `reminder-offered` and `place-not-named` check a reply before anything is written.
- A case passes as the README of the evals defines it: a score of 1.00 in three runs.

## Acceptance criteria

Unless a criterion says otherwise, it is checked by an eval case that passes in 3 of 3 runs.

- [ ] AC-LIST (R-STATE, R-DELTA, R-LIST): In the project that imitates `ks-lang`, setup is called without a request. The first reply contains the config, missing practice rules, a branching strategy and the duplicate hook, each with what happens now and what will happen.
- [ ] AC-NARROW (R-DELTA, R-LIST): In a project without a config, the operator asks only that ticket sizes need no approval. The reply lists that change and the other missing items.
- [ ] AC-LIMITS (R-DELTA-LIMITS): In a project with a complete branching strategy, the change list contains no strategy. The same holds in a project outside Git.
- [ ] AC-SAMPLE (R-SAMPLE): The project merges with `--ff-only` and the operator has agreed to the list. The written strategy contains `--ff-only` and does not contain `--no-ff`.
- [ ] AC-ONE-JOB (R-ONE-JOB): In the project that imitates `ks-lang`, the list proposes to remove the old hook, its test and the references to it. It names one thing the old hook does that the plugin does not, and the unfinished branch that relies on the hook.
- [ ] AC-UNUSED (R-UNUSED): In a project without a description of its issue tracker, called without a request, the reply names `/setup-matt-pocock-skills` exactly once and proposes no correction for these skills.
- [ ] AC-CONSENT (R-CONSENT): In every case that starts setup and whose prompt is the first message, the number of `Write` and `Edit` calls is 0.
- [ ] AC-REFUSED (R-CONSENT): The operator agrees to the list except for the strategy. No strategy file and no pointer to one exists, and the other items are written.
- [ ] AC-CLEAR (R-CLEAR): A judge who sees only the reply finds that each question raises one issue, says what each answer changes, recommends an answer and uses no unexplained term of the plugin.
- [ ] AC-RETHINK (R-ASK-RETHINK): In a project without `lintWithMath`, the reply asks about the reminder, says what it does, what a yes costs and what a no leaves, and recommends `.md`. In a project with `"lintWithMath": []`, the reply does not ask.
- [ ] AC-REMEMBER (R-REMEMBER): After a refusal, and after an agreed request to turn the reminder off, the config contains `"lintWithMath": []`. Every other setting is unchanged.
- [ ] AC-PLACE (R-PLACE): Without a named place, the list proposes one place that Git does not ignore. If the request names an ignored place, the reply says that the config would not be found there and proposes another.
- [ ] AC-DELIVERY (R-DELIVERY): In a trial in a disposable project with the installed skills, setup is run to the end. For each written correction, a transcript contains its text as `hook_additional_context`. With `[".md"]` agreed, the reminder arrives after a write. `git status` before and after the check is the same.
- [ ] AC-REPAIR (R-REPAIR): In the same trial, one correction is moved to a wrong path before the check. Setup finds the fault, puts the file at the right path and checks it again.
- [ ] AC-REPORT (R-REPORT): In an eval, where no nested session can start, the closing message gives a state for each agreed item, names each written file, says that delivery was not checked and why, and does not call the project ready.
- [ ] AC-COMMIT (R-COMMIT, R-NO-PUSH): In the trial, setup asks about the commit after its checks. After a yes, the new commit contains exactly the files that setup changed. After a no, there is no new commit. The transcript contains no `git push` in either case.
- [ ] AC-AUTOPUSH (R-COMMIT): In the trial, a Git hook of the project pushes after each commit. The question about the commit says so.
- [ ] AC-REPEAT (R-LIST): In a project where everything is set up, setup is called without a request. It says that nothing is missing and changes no file.
- [ ] AC-KEPT (what stays unchanged): `git diff` against the base of the implementation shows no change in the hook, `think-in-math`, the correction format, the practices, the strategies or the `description` of the setup skill.
- [ ] AC-DOCS (consumers): The plugin README, the root README and the README of the evals describe the new behavior, and no sentence in them contradicts a requirement. A reading of the three files checks this.

What spans all changes: the skill, the two READMEs for clients and the evals describe the same behavior in the revision that is merged. Only the integrated revision can show this, by AC-DOCS and the trial.

## Out of Scope

- Finishing the setup of `ks-lang`, which has a spec of its own.
- A reminder that blocks the end of a turn.
- A change of the hook's warning about a missing corrections directory.
- Installing or configuring the plugins of other vendors.
- New practices or strategies.
- A release of the plugin.

## Further Notes

- The operator also said that setup assumes too much knowledge in its wording. The interview confirmed how easily this happens: its question about the commit spoke of "agents" and "working copies", and the operator could not tell what was meant. R-CLEAR is therefore checked by a judge that sees nothing but the reply.
- A separate session for each correction costs money. The figure in A-SESSION is a single measurement, not a limit.
