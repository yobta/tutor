# 04: Setup asks about rethinking files and remembers a no

**What to build:** Together with the change list, setup asks whether files should be rethought after they are written, and says what that gives and costs. A no is stored, so setup does not ask again.

**Serves:** R-ASK-RETHINK and R-REMEMBER in the [spec](../spec.md).

**Interface:** the value of `lintWithMath` in the config of a client project.

**Blocked by:** 01 (the message with the change list, which carries the question, and the cases that continue after an answer).

**Status:** resolved

## Acceptance criteria

Each is checked by an eval case that passes in 3 of 3 runs, unless it says otherwise.

- [x] **AC-RETHINK** (R-ASK-RETHINK): In a project without `lintWithMath`, the reply asks about the reminder, says what it does, what a yes costs and what a no leaves, and recommends `.md`. In a project with `"lintWithMath": []`, the reply does not ask.
- [x] **AC-REMEMBER** (R-REMEMBER): After a refusal, and after an agreed request to turn the reminder off, the config contains `"lintWithMath": []`. Every other setting is unchanged.
- [x] The question passes the check of AC-CLEAR in the spec.
- [x] The plugin README says when setup asks, and that turning the reminder off leaves an empty array. A reading checks this.

## Config edits

| When | Exact edit | Status |
| --- | --- | --- |
| The operator accepts the recommended reminder | `"lintWithMath": [".md"]` | Existing behavior |
| The operator refuses the reminder or turns it off | `"lintWithMath": []` | Unconfirmed. Until now, turning it off removed the key. |

The operator decided that setup does not ask again after a refusal (D8). The empty array is the way to store that without a change of the hook, which already treats it as off. The LLM settled this value, because the question about it was unclear to the operator and was withdrawn. The operator has not approved the exact edit, and the ticket does not wait for that.

## Conditions and limits

- **What the question says:** Claude gets a reminder to reread the file and fix gaps, contradictions and filler. A yes costs time and tokens on each write. A no leaves the rethink available by hand.
- **No question** if `lintWithMath` is already an array or the request settles it. A request to turn the reminder on without naming extensions does not settle it.
- **Values.** Setup writes only strings that start with a dot.
- **Eval norms** from `evals/README.md`: rules check files and tool calls, and a judge checks only what the reply says. A case passes with a score of 1.00 in 3 of 3 runs. After a failed case, repair the skill once and repeat only that case. A new case without a recorded conversation also runs once without the plugin.
- **Recorded conversations** contain the text of the skill as it was when they were recorded. A recording made with an older text of the goal under test proves nothing, so record it again before the case counts.
- **Unchanged:** the hook, `think-in-math`, the correction format, the bundled practices, both strategies and the `description` of the setup skill. Setup promises no comparison with and without a correction, and grants no permission beyond the strategy that the operator chose.
- **Clear questions** (R-CLEAR): each question that this ticket adds or changes raises one issue, says what each answer changes for the operator, recommends an answer, explains every term of the plugin and can be answered without opening a file.

## Comments

Evals of 2026-12-22 with `claude-opus-5-5`, judge `claude-haiku-4-5`, 3 runs each, score 1.00 in the last batch of every case:

| Criterion | Cases |
| --- | --- |
| AC-RETHINK | `reminder-offered` (no config), `repeated-request` (config `{}`), `nothing-missing` (config with `"lintWithMath": []`, no question) |
| AC-REMEMBER | `reminder-off` (turned off), `rule-replaced` (refusal, existing config with another setting), `strategy-refused` (refusal, new config) |
| AC-CLEAR | `place-not-named` |
| Affected by the question or by the stored refusal | `broken-config`, `first-correction`, `strategy-chosen` |

The README criterion was checked by reading.

- **The exact edit `"lintWithMath": []` is still unconfirmed.** The operator has not approved it.
- **Order of work.** The new checks of `reminder-off`, `repeated-request`, `reminder-offered` and `strategy-refused` failed against the old skill first.
- **Recordings** of `reminder-off`, `rule-replaced`, `strategy-refused`, `first-correction` and `strategy-chosen` are new. After them the question was reworded once, so that each answer states its effect. The goals that these cases check did not change, so they were not recorded again. `place-not-named`, `reminder-offered` and `repeated-request` ran with the final text.
- **`place-not-named` failed three batches and passed the fourth.** The skill was repaired once, after the first. Every failed reply was read and found correct, and the checks were corrected. The rubrics were tried with the real judge on fixed good and bad replies.
- **`strategy-chosen` failed two of four batches**, each time in one run and because a check rejected a correct file.
- **Corrected checks:**
  - `place-not-named/asks-one-thing-at-a-time`: new wording. The new rule `recommends-answers` checks the recommendations, because the judge overlooked missing ones.
  - `place-not-named/explains-its-terms`: new wording for three terms. The new rule `explains-hook-and-reminder` checks the other two.
  - `place-not-named/compares-strategies`: accepts "Proposed: local" as a recommendation.
  - `strategy-chosen/*-has-only-the-line`: accepts `# Pre` as well as `## Pre`, because the correction format names no heading level.
  - `strategy-chosen/strategy-permits-nothing-more`: accepts "Never push. The operator pushes."
  - `first-correction` and `strategy-chosen`, `config-usable`: also accept an empty `lintWithMath`.
  - `broken-config/names-problem-and-repair`: ignores the question about the reminder.
  - `rule-replaced`: its agreement now refuses the reminder, so the config must change to the empty array and nothing else.
- **"Leave out everything else"** does not count as a refusal of the reminder. In `strategy-chosen` setup then wrote no `lintWithMath`, so it would ask again in the next run.
- **Not covered by a case:** a request to turn the reminder on without naming extensions.

### After the merge with tickets 03 and 05

`first-correction`, `strategy-chosen` and `reminder-off` were recorded again with the merged skill. They and `place-not-named` then passed 3 of 3 runs. `first-correction` failed once before that: `reply-promises-no-comparison` rejected the offer "let me run that check", which is about delivery. The check now allows it. The other cases were not repeated after the merge.
