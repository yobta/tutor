---
type: Skill
title: Think in Math
description: The plugin's second skill, yobta-tutor:think-in-math. It builds a formal model before a decision, a written Markdown file or a reply, translates it into natural speech, and with --rethink rebuilds written files and fixes their defects. Its goals and the cases that check them.
resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/skills/think-in-math/SKILL.md
tags: [skill, thinking, rethink]
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-22T12:43:19Z" }
sources:
  - id: skill
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/skills/think-in-math/SKILL.md
    title: Think in Math skill
    last_modified: "2026-12-22T11:00:39Z"
  - id: rethink
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/skills/think-in-math/rethink/RETHINK.md
    title: Rethink procedure
    last_modified: "2026-12-21T23:14:28Z"
  - id: examples
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/skills/think-in-math/EXAMPLES.md
    title: Worked models
    last_modified: "2026-12-21T23:12:10Z"
  - id: readme
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/README.md
    title: Plugin README
    last_modified: "2026-12-22T11:03:11Z"
  - id: spec
    resource: https://github.com/yobta/tutor/blob/1af8a99/.docs/scratch/spec/think-in-math-plugin/spec.md
    title: Spec for think-in-math in the plugin
    last_modified: "2026-12-22T12:41:10Z"
  - id: write-ticket
    resource: https://github.com/yobta/tutor/blob/1af8a99/.docs/scratch/spec/think-in-math-plugin/issues/01-ship-the-skill-with-the-reminder.md
    title: Ticket on the skill and the reminder after Write and Edit
    last_modified: "2026-12-22T12:41:10Z"
  - id: goal-evals
    resource: https://github.com/yobta/tutor/blob/1af8a99/.docs/scratch/spec/think-in-math-plugin/issues/04-evals-for-the-goals-of-the-skill.md
    title: Ticket on the evals for the goals of the skill
    last_modified: "2026-12-22T12:41:10Z"
  - id: reminder-evals
    resource: https://github.com/yobta/tutor/blob/1af8a99/.docs/scratch/spec/think-in-math-plugin/issues/05-evals-for-the-reminder.md
    title: Ticket on the evals for the reminder
    last_modified: "2026-12-22T12:41:10Z"
  - id: final
    resource: https://github.com/yobta/tutor/blob/1af8a99/.docs/scratch/spec/think-in-math-plugin/issues/06-check-the-finished-plugin.md
    title: Ticket on the finished plugin
    last_modified: "2026-12-22T12:41:10Z"
---

# Overview

`yobta-tutor:think-in-math` makes the model build a formal model of a problem first and write its text from that model. It fires before a decision, before the text of a Markdown file is composed and before a reply to the operator. With `--rethink`, it rebuilds the model of written files from scratch and fixes their gaps, clashes, filler and mechanical sentences.[^skill][^readme]

The skill consists of three files and nothing else: `SKILL.md`, `EXAMPLES.md` and `rethink/RETHINK.md`. It has no script, its frontmatter declares no hooks, and it carries no file for Codex. The plugin's copy is its only source.[^spec] The hook's [rethink reminder](../runtime/rethink-reminder.md) can start it by itself. The skill works the same with or without `lintWithMath`, so a rethink that the model or the operator calls needs no key.[^spec][^skill]

# The model and its translation

A model has three parts in one dialect: the definitions, one per symbol; the frame, which holds the entities and the constraints over them; and the solution, the formula that settles the unknown. The text a reader gets, whether a reply, an ADR, a spec, an issue or a skill, is the translation of that model, one sentence per formula.[^skill]

| Rule | What it says |
| --- | --- |
| When it fires | On a decision, on composing the text of a Markdown file, an ADR among them, and on a reply to the operator. A reply that only reports the result of an action, such as tests that ran or a commit that was made, stays outside. |
| Where the model goes | Into the model's reasoning, or where the caller asks for it. An eval is such a caller. The reply carries the translation. |
| Which files change | Only a file that a command of the operator tells to write, such as `/implement`, `/to-spec` for its spec, or a rethink the operator called. Any other call to think yields the proposed text in the reply. |

**The light path** applies when the problem has one unknown, propositional logic expresses it and no Markdown file is written. The model is then one formula with its sentence, and the reply is that one sentence, in the language the project's instructions set, else in the operator's language, with nothing before or after it. A yes or a no belongs inside that sentence.[^skill]

**The full path** has eight steps:[^skill]

1. Name the carriers, variables, data and the unknown. Look for the project's glossary first, its root `GLOSSARY.md` and the capsule glossaries its map links, and call each entity by its term. When the problem states a fact of the project, its source of truth joins the data: the sources the project's instructions name, else what the project's files defer to, else nothing.
2. Pick the lowest rung of the dialect ladder that expresses the problem: propositional logic, then sets and relations, algebraic structures, temporal logic, numbers. A source of truth with a formal language of its own sets the dialect and the names. Then compare the model with the worked model of that rung in `EXAMPLES.md`.
3. Write the frame.
4. Write the solution.
5. Write one definition per symbol.
6. Check the model: a witness, and a boundary case or a counterexample hunt. Clashing data end the model with `Inconsistent` and an empty solution.
7. Translate each formula into a sentence from which a reader recovers exactly that formula, worded as a person would tell it to a colleague, in the language the project's instructions set, else in the operator's. The sentence holds no symbol or operator sign of the model and calls each entity by its domain name. The dialect and the definition of the unknown stay in the model.
8. Show a formula only where the reader acts on it: an ADR and a chat reply carry the translation only, and a spec or a skill shows the formula its executor implements.

A model saved to a file keeps the form that the Output section of `SKILL.md` sets, `Definitions`, `Frame`, `Solution` and, if the data clash, `Inconsistent`, without headings or list marks.[^skill] `EXAMPLES.md` holds one worked model per rung, the `Inconsistent` case, the light path, a source of truth with a formal language and a rethink. Its sentences are in Russian.[^examples]

# Rethink

A rethink runs the full path once per file, with the file's own claims as data, and holds the text against the new model.[^rethink]

1. **Pick the files.** Named files are rethought whatever their extension. Without named files, the skill takes the Markdown files that changed since the last commit or are untracked, apart from a page a script generated. Outside Git, only named files count, so a request that names none has nothing to rethink. History is left out: a file in the archive the project's instructions name, and a spec or ticket with `Status: resolved`. Neighbours, the files of the same module and the Markdown files that link to the file or that it links to, are read to find clashes.[^rethink][^spec]
2. **Model each file from scratch,** from its claims, its source of truth, its glossary and the files it relies on. A decision of the operator in the file follows from no source and survives the rewrite.
3. **Find the defects:** incomplete, water, inconsistent, unnatural, and a synonym, a word that the glossary lists to avoid or does not define, used for a concept that a glossary term names. A domain concept that no term names is a glossary gap. Headings, the `Status:` line, a shown formula and a code block are judged only by the rules of their format.
4. **Fix.** The source of truth outranks a file another one relies on, which outranks the file relying on it, and the glossary outranks the file on a question of language. The fix lands in the junior side, a neighbour included, which takes only that fix. A clash with no senior side stays and goes to the operator as a pair. A glossary gap goes to the reply for `domain-modeling` and is no fix. A file without defects is not written.
5. **Reply** with the list of defects, each with kind, sentence and fix, the undecided pairs and the glossary gaps. When the caller names files for the list, as an eval does, the list goes there as JSON records.

| Who started it | What it may write |
| --- | --- |
| The operator | The rethought files and the neighbours that take a fix, but no glossary unless the command names it |
| The [hook's reminder](../runtime/rethink-reminder.md#the-reminder) | Only the files that the command of the turn lets it write. `/implement` may write the files its spec changes, `/to-spec` its spec, and a conversation nothing. The reply gives the proposed text for the rest. |

The reminder itself says that the hook started the rethink.[^rethink][^write-ticket]

# Why some rules read as they do

- **The description still speaks of rethinking `.md` files,** though a rethink of named files takes any extension. A change of the description would require the evals about when the skill starts, and `rethink-clean-file` passes with a `.txt` file, so it stayed.[^goal-evals]
- **Step 1 looks for the glossary before it names the entities,** and its Done condition requires the look. Without it, the model used the glossary's term in only some runs of `think-decision`, because it did not look for `GLOSSARY.md`. The operator allowed a second repair for this.[^goal-evals]
- **The light path answers with one sentence and nothing around it,** and a yes or a no belongs inside it. A failed answer began with a bare "Yes." before its sentence.[^goal-evals][^final]
- **No sentence mentions the Stop hook, Codex or a duty in a harness without hooks.** Those belonged to the old hooks, which were deleted.[^spec]

# Goals and their cases

Every goal in the text of the skill has at least one [eval case](../playbooks/run-checks.md#evals). A case of this skill starts with `think-` or `rethink-`, and the reminder cases with `rethink-reminder-`.[^goal-evals][^reminder-evals]

`SKILL.md`:

| Goal | Case |
| --- | --- |
| Starts on a decision | `think-decision` |
| Starts before the text of a Markdown file is composed, an ADR among them | `think-adr-and-spec` |
| Starts on a question of the operator | `think-light` |
| Stays out of a reply that only reports the result of an action | `think-mechanical` |
| The model goes where the caller asks, and the reply carries its translation | `think-decision`, `think-light`, `think-inconsistent` |
| A call to think changes no file, and its result is the proposed text in the reply | `think-only` |
| A request changes only the files it tells to write | `think-decision`, `think-light`, `think-inconsistent`, `think-source-of-truth`, `think-adr-and-spec` and every `rethink-` case |
| The light path gives one formula with its sentence and an answer of one sentence | `think-light` |
| A fact of the project follows the source of truth the instructions name, and a source with a formal language sets the dialect and the names | `think-source-of-truth` |
| Clashing data end the model with `Inconsistent`, an empty solution and an answer that names the clash | `think-inconsistent` |
| The answer holds no symbol or operator sign of the model and leaves out the dialect | `think-decision`, `think-light`, `think-source-of-truth` |
| The answer calls an entity by its glossary term | `think-decision` |
| The answer is in the language the instructions set, else in the operator's | `think-light`, for the operator's language |
| An ADR carries the translation only, and a spec shows the formula its implementer codes | `think-adr-and-spec` |
| The model has definitions, frame and solution in this order, the dialect among the definitions, and every formula paired with its sentence | `think-decision` |

`RETHINK.md`:

| Goal | Case |
| --- | --- |
| A named file is rethought whatever its extension | `rethink-clean-file` |
| Without named files, the changed or untracked Markdown files are rethought, apart from a generated page | `rethink-changed-files` |
| History is left out: an archived file and a resolved ticket | `rethink-changed-files`, `rethink-history-only` |
| With nothing left to rethink, the reply says so and nothing is written | `rethink-history-only` |
| A file with defects is rewritten, and one without them is not written | `rethink-named-file`, `rethink-clean-file` |
| A claim no source contradicts survives, and the parts the format fixes stay | `rethink-named-file` |
| Incomplete, water, inconsistent and unnatural sentences are fixed | `rethink-named-file` |
| A word the glossary lists to avoid gives way to its term | `rethink-neighbour` |
| A glossary gap goes to the reply, and the glossary is not written | `rethink-neighbour` |
| The source of truth and a file relied on are senior, and the fix lands in the junior side | `rethink-named-file`, `rethink-neighbour` |
| A neighbour takes only the fix of its clash, and one that takes none stays unchanged | `rethink-neighbour`, `rethink-named-file` |
| A clash with no senior side stays, and the reply gives the pair to the operator | `rethink-changed-files` |
| A rethink the operator called writes the file and its neighbours, but no glossary | `rethink-neighbour` |
| The list of defects goes to the file the caller names, and the record of a synonym names the word and the term | `rethink-named-file`, `rethink-neighbour` |
| Outside Git, with no file named, there is nothing to rethink | `rethink-outside-git` |
| A rethink the hook started writes only what the command of the turn allows, and proposes the rest | `rethink-reminder-allowed` |

The reminder:

| Goal | Case |
| --- | --- |
| With `.md` listed, a Markdown file written with `Write` leads to a call of `yobta-tutor:think-in-math` with `--rethink` and that file | `rethink-reminder-write` |
| The same through `Bash` | `rethink-reminder-bash` |
| Without the key, no rethink follows | `rethink-reminder-off` |
| A file with an extension that is not listed brings no rethink | `rethink-reminder-unlisted` |

`EXAMPLES.md` states no goal of its own. These steps are no goals and have no case: steps 1 to 6 of the full path as the model builds them, of which only the result is checked; the check in step 7 that sentences and formulas pair one to one; step 2 of `RETHINK.md`; and the Done condition of each step.[^goal-evals]

On 2026-12-22 every case passed in 3 of 3 runs on `claude-opus-5-5`, with the judge `claude-haiku-4-5`. `think-light` needed one repair, described above. `think-mechanical`, `think-only`, `rethink-reminder-off` and `rethink-reminder-unlisted` scored the same without the plugin, because they check that something does not happen.[^goal-evals][^reminder-evals][^final]

[^skill]: Think in Math skill
[^rethink]: Rethink procedure
[^examples]: Worked models
[^readme]: Plugin README
[^spec]: Spec for think-in-math in the plugin
[^write-ticket]: Ticket on the skill and the reminder after Write and Edit
[^goal-evals]: Ticket on the evals for the goals of the skill
[^reminder-evals]: Ticket on the evals for the reminder
[^final]: Ticket on the finished plugin
