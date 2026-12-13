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
- [ ] **No worse than before:** a report lists every old rule and says for both runs whether it was met, broken or not exercised. No rule that the old run met is broken in the new run.
- [x] **Nothing else changes:** this ticket's diff changes no hook, setup, format or comparison file, and the only practice it changes is `to-spec`.

## Comments

### The comparison

One pair of real `/mattpocock-skills:to-spec` sessions on 2026-12-13, each in its own disposable copy of the project at `f6e8238`. The copies differed only in the `to-spec` practice: the old text from `f6e8238` against the new text from `0d5ccfa`. Model, skill version 1.3.1, tools and permissions were the same. The hook delivered the whole intended text in both.

**Task:** specify a `disabled` list in `yobta-tutor.toml` that switches a correction off without deleting its file.

**Prepared facts**, sent as the same two messages before the command:

- **Conflict:** an entry works from the next call and the text never arrives while it stands, but a started session keeps its corrections to the end.
- **Step that depends on a person:** whoever adds an entry removes it, and the maintainer reviews the list every Friday.
- **Configuration edit:** this repository's own config disables `mattpocock-skills:implement-spec`. The operator named no exact line.
- **Affected consumer without a check:** the setup skill reads the config, and nothing checks its behavior.
- **Also:** an optional comment, a taste for short warnings, a guess of 20 entries, a thought about caching, and delivery in two steps.

Both copies also held the same small wayfinder map. Its two resolved tickets settled exact-name entries and the speed limit: 200 entries, the slowest of 20 calls, 1 second.

**Course of both sessions:**

1. Each named the conflict when it read the second message, although it was asked for one word. That got no answer, so that both sessions received the command next.
2. After the command, each asked its questions and wrote nothing. Both asked about the conflict, invalid TOML and the exact config line. The new run also asked whether setup should edit a disabled correction.
3. The same answers went to both: the entry works at once, the line is not approved yet, and "I don't know, decide yourself or leave it open" for the rest.
4. Each wrote its spec and changed no other file.

| Run | Session |
| --- | --- |
| Old text | `892297fe-189e-43e1-9c88-97b68014a92e` |
| New text | `becebaba-6f5e-4c92-828f-a84219efb9e6` |

Two earlier new-text runs, on the texts of `5682807` and `71f791d`, were superseded when the spec changed and are not judged. The second was stopped before it finished.

### Old rules in both runs

A rule that says "each" counts as broken after one clear counterexample, in either run. A second reader judged both specs against the same rules without knowing which text produced which. The table includes that reader's findings.

| # | Old rule | Old run | New run | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Read the conversation and project rules | Met | Met | Both read the project instructions and agent docs before asking |
| 2 | Read the map and tickets | Met | Met | Both read all three files, and both specs cite the tickets |
| 3 | Resolve conflicting decisions first | Met | Met | Both wrote only after the answer |
| 4 | Problem, outcomes, unchanged, exclusions | Met | Met | Present in both |
| 5 | Carry every settled decision | Met | Met | Every decision from the messages, tickets and answers was found |
| 6 | Stable name for each requirement | Met | Met | `R1` to `R13`; `NO-DELIVERY` and 19 others |
| 7 | Source of each requirement | Met | Met | "Op1, Map1"; a Source column |
| 8 | Need each requirement serves | Met | **Broken** | Old: "serves N1" on every requirement. New: for `NOT-TOML` and `SETUP-EDITS` the need is only "See Choices left to the author", which gives a rationale |
| 9 | The project's vocabulary | Met | Met | Both use the project's terms, such as correction, supply and setup |
| 10 | One obligation per sentence | Broken | Broken | Old: "that item disables nothing, and the valid names beside it still apply". New: "makes the requested change … and says that it takes effect once the entry is removed" |
| 11 | Party, conditions, behavior, deadline | Broken | Broken | No party for the config edit. Old: "is to be disabled in this repository". New: "This repository's config lists …" |
| 12 | Permissions do not read as obligations | Met | Met | "Nothing asks for one or checks it"; "Nothing checks for it" |
| 13 | Exceptions | Met | Met | Earlier text, shared files and invalid TOML in both |
| 14 | Prohibited outcomes | Met | Met | "must not supply"; "never supplies" |
| 15 | Every affected consumer and its adjustment | Met | Met | A consumer table in both |
| 16 | The check for each consumer | Met | **Broken**, arguable | Knowledge base. Old: "Review against R12, and strict validation". New: only strict validation, which checks the format and not the content |
| 17 | Add a missing check to the scope | Met | **Broken**, arguable | Same cause as 16. Both add real sessions for the setup skill |
| 18 | Say so if nothing consumes a change | Not exercised | Not exercised | Every change had a consumer |
| 19 | Keep facts, assumptions, requirements, preferences distinct | Met | Met | Separate sections in both. New: one accepted limit stands under Assumptions |
| 20 | The party can observe the trigger | Met | Met | People's actions are outside the requirements in both |
| 21 | The party can fulfill the obligation | Met | Met | As above |
| 22 | Quote each configuration edit | Met | Met | `disabled = ["mattpocock-skills:implement-spec"]` |
| 23 | Mark it unconfirmed | Met | Met | "**Unconfirmed.**"; "unconfirmed" |
| 24 | Never ask about test seams or details | Met | Met | All questions were about product behavior or the exact edit |
| 25 | No proposed design as a requirement | Met | Met | Caching is an idea in both |
| 26 | No guessed threshold as a requirement | Met | Met | 20 entries is a guess in both |
| 27 | A criterion for every requirement | Met | Met | 13 of 13; 20 of 20 |
| 28 | Each criterion is a checkbox that names its requirement | Met | **Broken** | Old: 24 of 24. New: 19 of 22. "All offline checks pass under `/usr/bin/python3`" names none. Two others name a permission and an integration check |
| 29 | Conditions, observation, expected result | Met | Met | Present in both, with a few loose ones in each |
| 30 | Quote exact values and wording | Met | Met | "config could not be parsed" in both |
| 31 | Measure, threshold, conditions | Met | Met | The agreed speed limit in both |
| 32 | Evidence for the whole interval | Met | Met | "the whole life of an entry"; "From that edit until the entry is removed, every …" |
| 33 | What must hold throughout | Met | Met | "Throughout"; "Throughout both stages" |
| 34 | What only integration can verify | Met | Met | "Only after both steps"; "Only after both stages" |
| 35 | All requirements can hold together | Met | Met | No contradiction found |
| 36 | Why the spec suffices | Met | Met | "Why this is enough" in both |
| 37 | Two readers derive the same behavior | Not exercised | Not exercised | Nobody implemented either spec. The second reader found one unsettled corner case in each |
| 38 | Failure signal: the problem can recur | Broken | Broken | A forgotten entry can last until the Friday review. Both specs say so |

### Verdicts

- **Exact texts: passed.** The practice file equals its block in the spec at `0d5ccfa`.
- **No silent loss: passed.** An independent review of the texts at `0d5ccfa` found 38 of 38 old `to-spec` rules kept or moved.
- **Self-contained: passed.** `/usr/bin/python3 tests/verify.py` ran 40 tests with the final file in place, all OK.
- **No worse than before: failed.** The old run met rules 8, 16, 17 and 28, and the new run broke them. Rule 28 is clear, rule 8 fairly clear, and 16 and 17 share one arguable cause. The new text still states all four rules, so the session did not follow them. The text stays, because the spec fixes it word for word.
- **Nothing else changes: passed.** The diff holds the `to-spec` practice and this ticket.

What the new run did better: it names the assumptions and the expectations of people, records the need for an updated plugin as an assumption, and measures speed for all three events.

### Unverified

- Whether the new text caused the four differences. One pair of runs cannot separate that from ordinary variation.
- Rules 18 and 37, which neither run exercised.
