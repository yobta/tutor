---
type: Playbook
title: Revise a practice
description: Steps for changing a bundled practice without losing a rule, and what earlier trials taught, in case the operator asks for one.
tags: [practices, contributing]
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-14T18:55:08Z" }
sources:
  - id: boundaries
    resource: https://github.com/yobta/tutor/blob/0e0037fb7c4fc7d058fd1b831ce8bf7f6c92b4f9/.docs/scratch/spec/practice-boundaries/spec.md
    title: Practice boundaries spec
    last_modified: "2026-12-14T12:14:29Z"
  - id: evals-spec
    resource: https://github.com/yobta/tutor/blob/103f650f92ba9e0068d3a831773b9e3540ee859a/.docs/scratch/spec/skill-evals/spec.md
    title: Spec for the evals and the mod
    last_modified: "2026-12-14T18:48:15Z"
  - id: config
    resource: https://github.com/yobta/tutor/blob/main/.docs/.yobta/tutor.json
    title: Config of this repository
    last_modified: "2026-12-14T17:52:12Z"
  - id: ticket-sessions
    resource: https://github.com/yobta/tutor/blob/c0158017716f3f99f070cf7e5f8929270c8aa407/.docs/scratch/spec/branching-strategy/issues/03-to-tickets-asks-nothing.md
    title: Sessions with the to-tickets practice
    last_modified: "2026-12-14T13:21:23Z"
  - id: implement-sessions
    resource: https://github.com/yobta/tutor/blob/c0158017716f3f99f070cf7e5f8929270c8aa407/.docs/scratch/spec/branching-strategy/issues/04-implement-asks-only-critical.md
    title: Sessions with the implement-spec practice
    last_modified: "2026-12-14T13:21:23Z"
  - id: flow
    resource: https://github.com/yobta/tutor/blob/c0158017716f3f99f070cf7e5f8929270c8aa407/.docs/scratch/spec/branching-strategy/issues/07-spec-flow-end-to-end.md
    title: Trial of the local strategy with a spec
    last_modified: "2026-12-14T13:59:21Z"
  - id: remote-flow
    resource: https://github.com/yobta/tutor/blob/c0158017716f3f99f070cf7e5f8929270c8aa407/.docs/scratch/spec/branching-strategy/issues/09-remote-flow-end-to-end.md
    title: Trial of the remote strategy
    last_modified: "2026-12-14T13:51:49Z"
---

# Steps

1. Start from a failure somebody observed or from a decision of the operator. The first rules came from a book and grew to 113 in four practices, many of which repeated the installed skill or each other.[^boundaries]
2. Read the installed skill and the [responsibilities of the practices](../setup/practice-library.md#who-is-responsible-for-what). Add a rule only if the skill does not already follow it and it belongs to this practice.
3. Write in the [project correction](../setup/project-correction.md) format and give each rule its own line. Sessions followed merged lines only in part, and several had to be split again.[^boundaries]
4. Account for every rule you remove. Its meaning must be in the new text or in the installed skill, or the operator has agreed to drop it. Have somebody who did not write the new text check this rule by rule.[^boundaries]

That is all. A changed practice needs no eval, no test and no session, because checks must not slow down delivery.[^evals-spec] Say nothing in a practice about the [checks of this repository](run-checks.md): clients receive the practices and not the checks.[^evals-spec]

In this repository an edit takes effect on the next call in the same checkout, because its config names the library itself.[^config] An edit in a worktree reaches sessions in other checkouts only after the merge.

# If the operator asks for a trial

Run the same command in fresh sessions on isolated copies of the same revision, and change nothing but the text of the practice. Earlier trials showed:[^boundaries]

- Give each disposable copy its own config that names the directory with the text under test.
- Choose a task that exercises the changed rules. For an interview, prepare the facts first and answer every session from them. Include two needs that conflict, a condition that depends on a person and a fact that the project already states.
- Compare with a session that has no practice at all. Comparing only an old text with a new one never shows what the skill gets wrong by itself.
- Do not read much into a few runs, because two sessions with the same text also differ. Suppose a rule counts as lost when at least two of three new runs break it and at most one of three old runs does. If both texts in fact break the rule in 40% of sessions, this test still calls it lost in 23% of comparisons.
- Include the skills that call the skill of the practice. `/grill-with-docs` and `/wayfinder` both start an interview with `grilling`, and only a `/grill-with-docs` session showed that the file ban in `grilling` stopped the glossary from being written.
- Remove from the copy every spec and ticket that states the decision under test. Two sessions read such a ticket before they wrote anything, so they could not show what the practice does alone.[^ticket-sessions]
- The sandbox in which such sessions ran refuses `git worktree add`. If the copy has a branching strategy or the skill creates worktrees, say in its `AGENTS.md` that all work happens on branches in one checkout. Otherwise the refusal can lead to a question that has nothing to do with the text.[^implement-sessions]
- Report every run, and name what no session exercised.

A flow from a spec to the merged result needs worktrees, which that sandbox refuses. Such a flow was tried with sub-agents on disposable copies instead:[^flow]

- Start a fresh sub-agent for each command of the operator. An agent cannot call commands such as `/to-spec`, so name the files of the skill and of its practice for it to read. Such a trial shows nothing about delivery by the hook.
- Tell it to follow the project's `AGENTS.md`, and do not mention branches, merges or what you will check.
- Judge by what Git shows afterwards: the history of the base branch, the worktrees, the branches and the status of the main checkout.
- Opening a pull request needs a real host. Give the project a stand-in command that records its arguments and succeeds, and say so in the report.[^remote-flow]

[^boundaries]: Practice boundaries spec
[^evals-spec]: Spec for the evals and the mod
[^config]: Config of this repository
[^ticket-sessions]: Sessions with the to-tickets practice
[^implement-sessions]: Sessions with the implement-spec practice
[^flow]: Trial of the local strategy with a spec
[^remote-flow]: Trial of the remote strategy
