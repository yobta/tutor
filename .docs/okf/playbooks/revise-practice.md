---
type: Playbook
title: Revise a practice
description: Steps for changing a bundled practice without losing a rule, and what a comparison of two texts can and cannot show.
tags: [practices, contributing, testing]
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-14T12:50:03Z" }
sources:
  - id: boundaries
    resource: https://github.com/yobta/tutor/blob/0e0037fb7c4fc7d058fd1b831ce8bf7f6c92b4f9/.docs/scratch/spec/practice-boundaries/spec.md
    title: Practice boundaries spec
    last_modified: "2026-12-14T12:14:29Z"
  - id: wayfinder-runs
    resource: https://github.com/yobta/tutor/blob/0e0037fb7c4fc7d058fd1b831ce8bf7f6c92b4f9/.docs/scratch/spec/practice-boundaries/issues/02-wayfinder.md
    title: Wayfinder sessions
    last_modified: "2026-12-14T12:14:29Z"
  - id: evaluation
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/skills/setup-tutor-yobta/evaluation.md
    title: Comparison procedure
    last_modified: "2026-12-13T18:11:01Z"
  - id: config
    resource: https://github.com/yobta/tutor/blob/main/yobta-tutor.toml
    title: Config of this repository
    last_modified: "2026-12-14T11:01:04Z"
---

# Steps

1. Start from a failure somebody observed or from a decision of the operator. The first rules came from a book and grew to 113 in four practices, many of which repeated the installed skill or each other.[^boundaries]
2. Read the installed skill and the [responsibilities of the practices](../setup/practice-library.md#who-is-responsible-for-what). Add a rule only if the skill does not already follow it and it belongs to this practice.
3. Write in the [project correction](../setup/project-correction.md) format and give each rule its own line. Sessions followed merged lines only in part, and several had to be split again.[^boundaries]
4. Account for every rule you remove. Its meaning must be in the new text or in the installed skill, or the operator has agreed to drop it. Have somebody who did not write the new text check this rule by rule.[^boundaries]
5. [Run the offline checks](run-checks.md). They show only that the text is delivered.
6. Try the new text in real sessions, as described below.

In this repository an edit takes effect on the next call, because its config names the library itself.[^config]

# Trying a text in sessions

Follow the comparison procedure: the same command in fresh sessions on isolated copies, with everything fixed except the text under test.[^evaluation] These points come from the sessions that compared four old and new texts:[^boundaries]

- Give each disposable copy its own config that names the directory with the text under test.
- Choose a task that exercises the changed rules. For an interview, prepare the facts first and answer every session from them. Include two needs that conflict, a condition that depends on a person and a fact that the project already states.
- Compare with a session that has no practice at all. Comparing only an old text with a new one never shows what the skill gets wrong by itself.
- If you compare two texts, do not read much into a few runs, because two sessions with the same text also differ. Suppose a rule counts as lost when at least two of three new runs break it and at most one of three old runs does. If both texts in fact break the rule in 40% of sessions, this test still calls it lost in 23% of comparisons.
- Report every run, and name what no session exercised.

# What is known about the current texts

The operator adopted the shorter texts of `grilling`, `to-spec` and `wayfinder` on 2026-12-14 and kept the earlier text of `to-tickets`.[^boundaries] For `wayfinder` it is not shown that nothing got worse: in two of three sessions with the new text and in one of three with the old, the agent used a number that it had not checked against records.[^wayfinder-runs] This is weak evidence, because it rests on the same three runs of each text.

`to-tickets` assumes that a spec exists. The operator also wants to go from a conversation straight to tickets when a task is small, but the text that covered this route was part of the one not adopted.[^boundaries]

[^boundaries]: Practice boundaries spec
[^wayfinder-runs]: Wayfinder sessions
[^evaluation]: Comparison procedure
[^config]: Config of this repository
