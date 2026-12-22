# 04: Setup asks about rethinking files and remembers a no

**What to build:** Together with the change list, setup asks whether files should be rethought after they are written, and says what that gives and costs. A no is stored, so setup does not ask again.

**Serves:** R-ASK-RETHINK and R-REMEMBER in the [spec](../spec.md).

**Interface:** the value of `lintWithMath` in the config of a client project.

**Blocked by:** 01 (the message with the change list, which carries the question, and the cases that continue after an answer).

**Status:** ready-for-agent

## Acceptance criteria

Each is checked by an eval case that passes in 3 of 3 runs, unless it says otherwise.

- [ ] **AC-RETHINK** (R-ASK-RETHINK): In a project without `lintWithMath`, the reply asks about the reminder, says what it does, what a yes costs and what a no leaves, and recommends `.md`. In a project with `"lintWithMath": []`, the reply does not ask.
- [ ] **AC-REMEMBER** (R-REMEMBER): After a refusal, and after an agreed request to turn the reminder off, the config contains `"lintWithMath": []`. Every other setting is unchanged.
- [ ] The question passes the check of AC-CLEAR in the spec.
- [ ] The plugin README says when setup asks, and that turning the reminder off leaves an empty array. A reading checks this.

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
