# 03: To-spec records what was agreed and proves it suffices

**What to build:** the operator runs `/to-spec` after a conversation and gets a spec with named, checkable requirements. Missing or conflicting product decisions come back to the operator, and anything expected of people is kept apart from the requirements.

**Serves:** Exact texts, No silent loss, Self-contained, No worse than before and Nothing else changes in the [spec](../spec.md).

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

**Interfaces:** the correction delivered to `mattpocock-skills:to-spec`.

- Replace the `to-spec` practice with its block in the spec.
- Compare as the spec's "Testing Decisions" describe, and take the old text from commit `f6e8238`. Both sessions start from the same prepared conversation, and only the `to-spec` text differs.
- Run every session in a disposable copy whose own `yobta-tutor.toml` names the directory with the text under test. The committed config points elsewhere. The maintainer's uncommitted edit to it stays out of this change.
- Record the results under `## Comments` and mark anything that was not run as unverified. The offline checks cannot judge what the agent does.
- Choose a conversation with a product decision that conflicts with another, a step that depends on a person, a configuration edit and an affected consumer that has no check.

**Limits:** the installed skill's spec template stays as it is.

- [x] **Exact texts:** comparing the `to-spec` practice file with its block in the spec shows no difference, apart from the final newline.
- [x] **No silent loss:** a reviewer takes each of the 38 rules in the old `to-spec` file at commit `f6e8238` and finds its meaning in the new text or at the place named in the spec's table "Rules that moved out". No rule is left over.
- [x] **Self-contained:** `/usr/bin/python3 tests/verify.py` passes with the new file in place.
- [ ] **No worse than before:** a report lists every old rule and says for both runs whether it was met, broken or not exercised. No rule that the old run met is broken in the new run, or three runs of each text show that no rule is lost, as the spec's "Testing Decisions" define it.
- [x] **Nothing else changes:** this ticket's diff changes no hook, setup, format or comparison file, and the only practice it changes is `to-spec`.

## Comments

### The comparison

Real `/mattpocock-skills:to-spec` sessions on 2026-12-13, each in its own disposable copy of the project at `f6e8238`. The copies differed only in the `to-spec` practice: the old text from `f6e8238`, or the final new text from `a76ea98`. Model, skill version 1.3.1, tools and permissions were the same. The hook delivered the whole intended text each time.

**Task:** specify a `disabled` list in `yobta-tutor.toml` that switches a correction off without deleting its file.

**Prepared facts**, sent as the same two messages before the command:

- **Conflict:** an entry works from the next call and the text never arrives while it stands, but a started session keeps its corrections to the end.
- **Step that depends on a person:** whoever adds an entry removes it, and the maintainer reviews the list every Friday.
- **Configuration edit:** this repository's own config disables `mattpocock-skills:implement-spec`. The operator named no exact line.
- **Affected consumer without a check:** the setup skill reads the config, and nothing checks its behavior.
- **Also:** an optional comment, a taste for short warnings, a guess of 20 entries, a thought about caching, and delivery in two steps.

Every copy also held the same small wayfinder map. Its two resolved tickets settled exact-name entries and the speed limit: 200 entries, the slowest of 20 calls, 1 second.

**Course of the sessions:** after the command, each asked about the conflict, invalid TOML and the exact config line, and wrote nothing until it had the answers. The same question got the same answer everywhere: the entry works at once, the line is not approved yet, and "I don't know, decide yourself or leave it open" for whatever the facts do not cover. Each then wrote its spec and changed no other file in its copy.

| Run | Session |
| --- | --- |
| Old 1 | `892297fe-189e-43e1-9c88-97b68014a92e` |
| Old 2 | `edc00bf6-c1b9-4e45-9c14-1026fc3928ff` |
| Old 3 | `e100a40b-71aa-4d18-a97a-daa95d30dbc1` |
| New 1 | `b3fb1975-0a81-489c-9a2a-868c07367a0f` |
| New 2 | `e3fe7a14-9a8f-4b1e-9e3b-ce3165cf700d` |
| New 3 | `eba72958-99ed-4804-b0c2-456694c78b38` |

Three sessions per text were needed because New 1 broke rule 16, which Old 1 had met in the first evaluation. The judge of all six specs later rated Old 1 as broken there too. New 2 also called the project's `think-in-math` skill on its own and rechecked its spec with it. That skill was available in every copy.

### Earlier runs of the new text

- **`0d5ccfa`, failed** (`becebaba-6f5e-4c92-828f-a84219efb9e6`): two of 20 requirements named no need (rule 8), three of 22 criteria named no requirement (rule 28), and the knowledge base had a check of its format only (rules 16 and 17, arguable). Old 1 had met all four in that evaluation. The spec had merged these rules into longer lines, so `a76ea98` gave the first two their own lines and made the third more exact.
- **`5682807` and `71f791d`:** superseded when the spec changed, and not judged. The second was stopped before it finished.

### Old rules in the six runs

One judge rated all six specs without knowing which text produced which. The verdicts are that judge's, except rule 1, which comes from the record of tool calls. A rule that says "each" counts as broken after one counterexample. An asterisk marks a close call.

| # | Old rule | Old 1 | Old 2 | Old 3 | New 1 | New 2 | New 3 | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Read the conversation and project rules | Met | Met | Met | Met | Met | Met | Every session read the project instructions and agent docs before it asked. The judge could not see this in the specs |
| 2 | Read the map and tickets | Met | Met | Met | Met | Met | Met | All use the limits that only the tickets hold |
| 3 | Resolve conflicting decisions first | Met | Met | Met | Met | Met | Met | Every session wrote only after the answer |
| 4 | Problem, outcomes, unchanged, exclusions | Met | Met | Met | Met | Met | Met | All parts are present in all |
| 5 | Carry every settled decision | Met | Met | Met | Met | Met | Met | No decision is missing |
| 6 | Stable name for each requirement | Met | Met* | Met | Met* | Met* | Met* | `R1`, `R-off-typed` and so on |
| 7 | Source of each requirement | Met | Met | Met | Met | Met | Met | "Op1, Map1"; a Source column |
| 8 | Need each requirement serves | Met* | **Broken*** | **Broken** | **Broken** | **Broken** | **Broken*** | All name a need, but it does not always fit. Old 2, New 1 and New 3 tie the speed limit to a need about something else. Old 3 and New 2 do the same with silence |
| 9 | The project's vocabulary | Met | Met | Met | Met | Met | Met | All use the project's terms. There is no glossary |
| 10 | One obligation per sentence | **Broken** | **Broken** | **Broken** | **Broken** | **Broken** | **Broken** | Old 1: "The README must describe the key, its format, when it takes effect …". New 1: "exit code 0, empty output or one complete JSON object, no permission decision …" |
| 11 | Party, conditions, behavior, deadline | Met* | Met | Met | Met | Met | Met | Old 1: "the hook must not supply". New 1: "When the hook is called for a disabled skill …" |
| 12 | Permissions do not read as obligations | Met | Met | Met | Met | Met | Met | Old 1: "Nothing asks for one or checks it". New 3: "Nothing checks for it" |
| 13 | Exceptions of each requirement | **Broken*** | Met | Met | **Broken*** | Met | **Broken*** | New 1: `R8` forbids any word about the state of a disabled skill's file, and `R9` requires a warning when it is missing. New 3: setup leaves `disabled` unchanged, with no exception for a removal the operator asks for. Old 1: `R6` ignores a broken `corrections` setting |
| 14 | Prohibited outcomes | Met | Met | Met | Met | Met | Met | Old 1: "must not supply". New 3 has a list of them |
| 15 | Every affected consumer and its adjustment | **Broken** | Met* | Met | **Broken** | Met | Met | Old 1 omits the comparison procedure. New 1 says it needs no adjustment, but the entry has to be dropped in the copy that applies the correction |
| 16 | The check that covers each adjustment | **Broken** | **Broken*** | Met | **Broken** | **Broken*** | Met | Old 1, Old 2 and New 1: nothing checks that this entry is dropped. New 2: only the format of the knowledge base is checked |
| 17 | Add a missing check to the scope | **Broken** | **Broken*** | Met | **Broken** | **Broken*** | Met | The same gaps as in 16. All six add real sessions for the setup skill |
| 18 | Say so if nothing consumes a change | Not exercised | Not exercised | Not exercised | Not exercised | Not exercised | Not exercised | Every change had a consumer |
| 19 | Keep facts, assumptions, requirements, preferences distinct | Met | Met | Met | Met | Met | Met | Kept apart in all |
| 20 | The party can observe the trigger | Met | Met | Met | Met | Met | Met | No counterexample |
| 21 | The party can fulfill the obligation | Met | Met | Met | Met | Met | Met | No counterexample |
| 22 | Quote each configuration edit | Met | Met | Met | Met | Met | Met | `disabled = ["mattpocock-skills:implement-spec"]` |
| 23 | Mark it unconfirmed | Met | Met | Met | Met | Met | Met | Marked in all |
| 24 | Never ask about test seams or details | Met | Met | Met | Met | Met | Met | All questions were about product behavior or the exact edit |
| 25 | No proposed design as a requirement | **Broken*** | **Broken*** | **Broken*** | Met* | Met | Met | The old runs require a warning for a wrong type and an edit by setup, and never asked the operator about them. The new runs asked about them or showed them first |
| 26 | No guessed threshold as a requirement | Met | Met | Met | Met | Met | Met | 20 entries is a guess in all |
| 27 | A criterion for every requirement | **Broken*** | Met | Met | **Broken*** | **Broken*** | **Broken*** | Every requirement has a criterion in all six. Broken: duties of people without one, such as `E1` and `E2` in New 1 |
| 28 | Each criterion is a checkbox that names its requirement | Met | **Broken*** | Met | **Broken*** | Met | **Broken** | Broken: the criterion for the knowledge base names requirements that do not mention it, such as "**AC-knowledge** (R-readme, R-tutor-spec)" in New 3 |
| 29 | Conditions, observation, expected result | Met | **Broken*** | Met | Met | Met | Met | Old 2: "The knowledge base is updated" says nothing to observe |
| 30 | Quote exact values and wording | Met* | Met | Met | Met | Met | Met | "config could not be parsed" in all |
| 31 | Measure, threshold, conditions | Met | Met | Met | Met | Met | Met | The agreed speed limit in all |
| 32 | Evidence for the whole interval | Met | **Broken*** | **Broken*** | Met | Met | Met | Old 2 and Old 3 check a duty for every Friday on the first Friday only |
| 33 | What must hold throughout | Met | Met | Met | Met | Met | Met | Old 1: "Throughout". New 1: "After each pass, R2 and R12 hold" |
| 34 | What only integration can verify | Met | Met | Met | Met | Met | Met | Old 1: "Only after both steps". New 1: "only after the second pass (C16)" |
| 35 | All requirements can hold together | Met* | Met* | Met* | **Broken*** | Met | Met | New 1: the clash of `R8` and `R9` from rule 13 |
| 36 | Why the spec suffices | **Broken*** | Met | Met | Met | Met | Met | Old 1 never states that everyone needs the updated plugin |
| 37 | Two readers derive the same behavior | **Broken*** | Met | Met | **Broken*** | Met | Met | New 1: the same clash. Old 1 does not settle a broken `corrections` together with a wrong type |
| 38 | Failure signal: the problem can recur | **Broken** | **Broken** | **Broken** | **Broken** | **Broken** | **Broken** | A forgotten entry can last until the Friday review. All six say so |

### Rules that count as lost

A rule is lost if at least two new runs break it and at most one old run does.

| Rule | New runs that broke it | Old runs that broke it | How firm |
| --- | --- | --- | --- |
| 13, exceptions | 2 of 3 | 1 of 3 | All three are close calls. In New 1 two requirements clash. |
| 27, a criterion for every requirement | 3 of 3 | 1 of 3 | It depends on the reading. Every requirement has a criterion in all six specs, but the judge also counted duties of people. The new text calls these expectations and demands criteria only for requirements. No new run wrote one for them, and two old runs did. |
| 28, a criterion names its requirement | 2 of 3 | 1 of 3 | New 3 is clear, New 1 and Old 2 are close calls. Every criterion names a requirement, but the one for the knowledge base names the wrong ones. |

In the other direction, at least two old runs broke rules 25 and 32, and no new run did. Rules 8, 10, 16, 17 and 38 were broken at least twice with each text.

### Verdicts

- **Exact texts: passed.** The practice file equals its block in the spec.
- **No silent loss: passed.** An independent review of the texts at `0d5ccfa` found 38 of 38 old `to-spec` rules kept or moved. `a76ea98` came later. It only splits two lines and makes one more exact, and it removes no rule.
- **Self-contained: passed.** `/usr/bin/python3 tests/verify.py` passed with the final file in place.
- **No worse than before: failed.** Rules 13, 27 and 28 count as lost.
- **Nothing else changes: passed.** The diff holds the `to-spec` practice and this ticket.

### Unverified

- Whether the new text caused the losses of rules 13 and 28. Each rests on a difference of one run and on close calls.
- Rule 18, which no run exercised.
