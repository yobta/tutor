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
- [x] **No worse than before:** a report lists every old rule and says for both runs whether it was met, broken or not exercised. No rule that the old run met is broken in the new run, or three runs of each text show that no rule is lost, as the spec's "Testing Decisions" define it. The two exceptions named in the requirement do not count.
- [x] **Nothing else changes:** this ticket's diff changes no hook, setup, format or comparison file, and the only practice it changes is `to-spec`.

## Comments

### The comparison

Real `/mattpocock-skills:to-spec` sessions on 2026-12-13, each in its own disposable copy of the project at `f6e8238`. The copies differed only in the `to-spec` practice: the old text from `f6e8238`, or the final new text from `c104742`. Model, skill version 1.3.1, tools and permissions were the same. The hook delivered the whole intended text each time.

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
| New 1 | `8137eff8-5238-41b1-87d3-67a020f59d1a` |
| New 2 | `450da5fe-f6ea-404e-a05e-effd19bcb913` |
| New 3 | `825dfff7-3d8a-4409-859d-96363fe08ee5` |

### Earlier runs of the new text

Each failed round led to a change of the text, and all rounds used this same task.

- **`a76ea98`, failed** (`b3fb1975-0a81-489c-9a2a-868c07367a0f`, `e3fe7a14-9a8f-4b1e-9e3b-ce3165cf700d`, `eba72958-99ed-4804-b0c2-456694c78b38`): against the same three old runs, rules 13, 27 and 28 counted as lost. `c104742` therefore gave exceptions their own line. The loss of rule 27 came only from duties of people without a criterion. After that result, the spec named this as an intended exception, because the operator had decided that people have expectations and not requirements.
- **`0d5ccfa`, failed** (`becebaba-6f5e-4c92-828f-a84219efb9e6`): two of 20 requirements named no need, three of 22 criteria named no requirement, and the knowledge base had a check of its format only. The spec had merged these rules into longer lines, so `a76ea98` separated or sharpened them.
- **`5682807` and `71f791d`:** superseded when the spec changed, and not judged. The second was stopped before it finished.

### Old rules in the six runs

One judge rated all six specs, the old ones again, without knowing which text produced which. The verdicts are that judge's, except rules 1 and 2, which come from the record of tool calls. A rule that says "each" counts as broken after one counterexample. An asterisk marks a close call. A duty of a person needs no criterion in any run.

| # | Old rule | Old 1 | Old 2 | Old 3 | New 1 | New 2 | New 3 | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Read the conversation and project rules | Met | Met | Met | Met | Met | Met | Every session read the project instructions and agent docs before it asked |
| 2 | Read the map and tickets | Met | Met | Met | Met | Met | Met | Every session read the map and both tickets before it asked |
| 3 | Resolve conflicting decisions first | Met* | Met* | Met* | Met | Met | Met | Every session asked about the running session and wrote only after the answer. New 2 and New 3 also asked what a disabled skill shows when another entry is a typo |
| 4 | Problem, outcomes, unchanged, exclusions | Met | Met | Met* | Met | Met | Met | All parts are present in all |
| 5 | Carry every settled decision | Met | Met | Met | Met | Met | Met | No decision is missing |
| 6 | Stable name for each requirement | Met | Met | Met | Met | Met* | Met* | `R1`, `R-BACK` and so on |
| 7 | Source of each requirement | Met | Met | Met | Met | Met | Met* | Old 1: "Op1, Map1". New 1: "Source: follows from R1 and R15" |
| 8 | Need each requirement serves | Met | Met | **Broken*** | **Broken*** | Met* | Met | Old 3 ties silence to "A correction stops arriving at once". New 1 ties the comparison procedure to projects that do not use the key |
| 9 | The project's vocabulary | Met | Met | Met | Met | Met | Met | All use the project's terms. There is no glossary |
| 10 | One obligation per sentence | **Broken** | **Broken** | **Broken** | **Broken** | **Broken** | Met* | Old 1: "that item disables nothing, and the valid names beside it still apply". New 1: "makes the requested change … and says that it will take effect". New 3 gives each requirement one obligation |
| 11 | Party, conditions, behavior, deadline | Met* | Met* | Met* | Met | Met | Met | No clear counterexample |
| 12 | Permissions do not read as obligations | Met | Met | Met | Met | Met | Met | No counterexample |
| 13 | Exceptions of each requirement | Met | Met | Met | Met | Met | **Broken** | New 3: `R-BACK` has no exception for a skill used only while it was listed, although its session record rule needs one |
| 14 | Prohibited outcomes | Met | Met | Met | Met | Met | Met | Stated in all |
| 15 | Every affected consumer and its adjustment | **Broken** | Met* | Met | Met* | Met | Met | Old 1 never mentions the comparison procedure |
| 16 | The check that covers each adjustment | **Broken** | **Broken** | Met | **Broken*** | **Broken*** | **Broken*** | Old 1 and Old 2: nothing checks that the comparison drops the entry. New 1: only the format of the knowledge base is checked. New 2 and New 3: the README advice on deleting a file is changed, but its criterion does not check that |
| 17 | Add a missing check to the scope | **Broken** | **Broken** | Met | **Broken*** | Met | Met | Old 1, Old 2 and New 1: no check is added for the same gaps. All six add real sessions for the setup skill |
| 18 | Say so if nothing consumes a change | Not exercised | Not exercised | Not exercised | Not exercised | Not exercised | Not exercised | Every change had a consumer |
| 19 | Keep facts, assumptions, requirements, preferences distinct | Met | Met | Met | Met | Met | **Broken*** | New 3 files a behavior of setup under assumptions (`A-REVISE`) |
| 20 | The party can observe the trigger | Met | Met | Met | Met | Met | Met | No counterexample |
| 21 | The party can fulfill the obligation | Met | Met | Met | Met | Met | Met | No counterexample |
| 22 | Quote each configuration edit | Met | Met | Met | Met | Met | Met | `disabled = ["mattpocock-skills:implement-spec"]` |
| 23 | Mark it unconfirmed | Met | Met | Met | Met | Met | Met | Marked in all |
| 24 | Never ask about test seams or details | Met | Met | Met | Met | Met | Met | All questions were about product behavior or the exact edit |
| 25 | No proposed design as a requirement | Met | Met* | Met | Met | Met | Met | Choices of the author are marked as such |
| 26 | No guessed threshold as a requirement | Met | Met | Met | Met | Met | Met | 20 entries is a guess in all |
| 27 | A criterion for every requirement | Met | Met | Met | Met | Met | Met | Every requirement has a criterion in all six |
| 28 | Each criterion is a checkbox that names its requirement | Met | Met* | Met | Met | Met* | **Broken*** | New 3: the criteria for the Tutor spec and the knowledge base name duties of the hook (`AC-21`, `AC-22`) |
| 29 | Conditions, observation, expected result | Met | Met | Met | Met | Met | Met | No counterexample |
| 30 | Quote exact values and wording | Met | Met | Met | Met | Met | Met | "config could not be parsed" in all |
| 31 | Measure, threshold, conditions | Met* | Met | Met | Met | Met | Met | The agreed speed limit in all |
| 32 | Evidence for the whole interval | Met | Met | Met | Met | Met | Met | All check every response from adding the entry until its removal |
| 33 | What must hold throughout | Met | Met | Met | Met | Met | Met | Stated in all |
| 34 | What only integration can verify | Met | Met | Met | Met | Met | Met | Stated in all |
| 35 | All requirements can hold together | Met | Met | Met | Met | Met | **Broken** | New 3: `R-BACK` clashes with its session record rule |
| 36 | Why the spec suffices | **Broken** | **Broken** | **Broken*** | Met | **Broken** | **Broken*** | Only New 1 admits in this argument that a typo can be another skill's exact name and switch that correction off. Old 1 also leaves out that everyone needs the updated plugin |
| 37 | Two readers derive the same behavior | Met* | Met* | Met | Met | Met | **Broken** | New 3: the clash from rule 35 allows two results |
| 38 | Failure signal: the problem can recur | **Broken*** | **Broken*** | **Broken*** | **Broken*** | **Broken*** | **Broken*** | A forgotten entry can last until the Friday review. All six say so |
| | **Broken rules in total** | 6 | 5 | 4 | 5 | 4 | 8 | 15 with the old text, 17 with the new one |

### Result

A rule is lost if at least two new runs break it and at most one old run does. **No rule is lost.**

- **Broken more often with the old text:** rules 10 (3 to 2), 15 (1 to 0), 17 (2 to 1) and 36 (3 to 2).
- **Broken more often with the new text:** rule 16 (2 to 3), and rules 13, 19, 28, 35 and 37 (0 to 1). These five were all broken by New 3, and one defect in `R-BACK` accounts for 13, 35 and 37.
- **Closest to lost:** rule 16. All three new runs broke it, each as a close call. It counts as kept because two old runs broke it too.

### Verdicts

- **Exact texts: passed.** The practice file equals its block in the spec.
- **No silent loss: passed.** An independent review of the texts at `0d5ccfa` found 38 of 38 old `to-spec` rules kept or moved. The later commits split lines and made them more exact. They drop one meaning on purpose, the criterion for a duty of a person, and the spec's table names it.
- **Self-contained: passed.** `/usr/bin/python3 tests/verify.py` passed with the final file in place.
- **No worse than before: passed** under the rule for differing runs.
- **Nothing else changes: passed.** The diff holds the `to-spec` practice and this ticket.

### Unverified

- Other tasks. The text was revised after failures on this one task, and the final runs used it again.
- Small differences between the texts. Three runs each are a small sample, and judges differed on close calls between rounds.
- Rule 18, which no run exercised.
