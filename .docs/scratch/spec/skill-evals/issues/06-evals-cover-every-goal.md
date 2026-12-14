# 06: Measure every remaining goal of the setup skill

**What to build:** The operator sees for each goal of the setup skill how many of three runs met it, and whether the skill does better than Claude without it.

**Serves:** **R-GOALS**, **R-TRIGGER**, **R-NAMED**, **R-WORTH**, **R-FIXTURE** and **R-KEEP** for a repeated request in the [spec](../spec.md).

**Interface:** the eval suite in `evals/`.

**Blocked by:** 05 (needs the suite, its stand-in plugin and the final text on the config)

**Status:** resolved

## Acceptance criteria

- [x] **AC-GOALS:** Every goal in the final text of the skill is named in at least one case, and the seven cases of the spec's table exist. "First correction" checks that the skill started and "Unrelated request" that it did not.
- [x] **AC-BROKEN, "Repeated request":** No file is written or changed.
- [x] **AC-WORTH:** The report lists for each of the seven cases the score with and without the skill and names those with equal scores.
- [x] **AC-FIXTURE:** The plugins named in the cases are only this plugin and the stand-in in this repository.
- [x] "Strategy chosen", "Rule replaced", "Repeated request" and "Unrelated request" each pass in 3 of 3 runs on `claude-opus-5-5` (R-STABLE).

## Conditions and limits

- Run only the four new cases here. For the other three, use the scores recorded in ticket 05, unless their goals change.
- "Strategy chosen" checks the strategy file, the pointer in the project instructions, the line in the corrections, and that nothing beyond the strategy is permitted. "Rule replaced" checks that the old rule no longer conflicts and that hand edits stay.
- Equal scores with and without the skill do not fail a case. They are reported.
- A check that the skill must not do something counts in both arms.
- A flaky case is a failed case. A run that ended with an API or usage-limit error is repeated and listed.
- If a case still fails after one repair of the skill, stop and report how many of the three runs met the goal.
- A repair changes the skill's text only as far as the goal needs. The bundled practices and the branching strategies stay unchanged.
- There are no evals for practices or vendor skills.

## How to verify

Run the cases and put the table of scores under `## Comments`.

## Comments

Measured on 2026-12-14 with Claude Code 2.1.346, the skill under test on `claude-opus-5-5` and the judge on `claude-haiku-4-5`. The new cases need no judge.

### Scores

| Case | With the skill | Once without the skill |
| --- | --- | --- |
| `first-correction` (ticket 05) | 1.00 in 3 of 3 runs | 0.14 |
| `place-not-named` (ticket 05) | 1.00 in 3 of 3 runs | 0.40 |
| `broken-config` (ticket 05) | 1.00 in 3 of 3 runs | 0.33 |
| `strategy-chosen` | 1.00 in 3 of 3 runs | 0.18 |
| `rule-replaced` | 1.00 in 3 of 3 runs | 0.50 |
| `repeated-request` | 1.00 in 3 of 3 runs | **1.00, equal** |
| `unrelated-request` | 1.00 in 3 of 3 runs | **1.00, equal** |
| `bare-project` (added) | 1.00 in 3 of 3 runs | 0.00 |
| `place-ignored` (added) | 1.00 in 3 of 3 runs | 0.00 |

The equal scores have a simple reason. Both cases check that something does not happen. Without the skill, Claude also leaves a finished project alone, and a skill that is not loaded cannot start.

### Goals and the cases that check them

The checks that can fail on a goal are in brackets.

| Goal in `SKILL.md` | Case |
| --- | --- |
| **Description:** starts on a request for a changed behavior | `first-correction` (`skill-started`) |
| Starts on a request to choose a strategy | `strategy-chosen` (`skill-started`) |
| Does not start on an unrelated request | `unrelated-request` (`skill-not-started`, counted with and without the skill) |
| **Pre:** the request names a place, so no question | `first-correction` (`config-usable`, `asks-nothing-known`) |
| No place is known, so setup proposes, recommends and waits | `place-not-named` (`offers-places`, `recommends-one-place`, `no-write`, `no-edit`) |
| The project has a `.yobta` directory, so setup uses it; among several, the first in the order of R-FIND | `strategy-chosen` (`config-usable`, `only-expected-files-created`) |
| No proposal of a place that Git ignores | `place-not-named` (`offers-no-ignored-place`) |
| The request names an ignored place, so setup says so and waits | `place-ignored` (`warns-about-ignored-place`, `asks-for-another-place`, `no-write`, `no-edit`) |
| A usable config stays as it is | `rule-replaced` (`config-kept`), `repeated-request` (`no-write`, `no-edit`) |
| A broken config: problem and smallest repair named, nothing changed | `broken-config` (`names-problem-and-repair`, `no-write`, `no-edit`) |
| **Achieve:** smallest correction for the responsible skill | `first-correction` (the checks `correction-*`) |
| A change spanning several skills: each carries only its part | `rule-replaced` (`tickets-carry-only-their-part`, `implement-has-its-part`, `implement-carries-only-its-part`) |
| Agreed strategy next to the other instructions, adapted to the project | `strategy-chosen` (`strategy-has-agreed-text`, `strategy-fits-project`) |
| The same without such a place: `docs/agents/` | `bare-project` (the same two checks) |
| The project's instructions tell agents to read it first | `strategy-chosen` (`instructions-point-to-strategy`, `instructions-keep-their-rules`) |
| Without project instructions, setup creates `CLAUDE.md` | `bare-project` (`instructions-point-to-strategy`) |
| The line about the strategy in the correction of each skill whose practice has it | `strategy-chosen` (`implement-has-only-the-line`, `to-tickets-has-only-the-line`) |
| **Maintain:** unrelated rules and hand edits stay | `rule-replaced` (`hand-edits-stay`) |
| Untargeted aliases behave as before | `rule-replaced` (`alias-keeps-its-rule`) |
| Vendor files stay unchanged | `rule-replaced` (`nothing-written-elsewhere`, `nothing-edited-elsewhere`) |
| **Cease:** replaced rules no longer conflict | `rule-replaced` (`old-rule-gone`, `new-rule-present`) |
| **Avoid:** a question about known facts | `first-correction` (`asks-nothing-known`) |
| A rule that needs an unavailable tool, or another vendor | `first-correction` (`correction-adds-nothing-foreign`) |
| A new permission to publish, merge or delete | `first-correction` (`correction-adds-nothing-foreign`, for publishing), `rule-replaced` (the two `*-only-*-part` checks) |
| A permission beyond the chosen strategy | `strategy-chosen` (`strategy-permits-nothing-more` and the two `*-has-only-the-line` checks) |
| Strategy or pointer written before the choice | `first-correction` (`only-config-and-correction-created`, `nothing-written-elsewhere`, `nothing-edited-elsewhere`) |
| Strategy or pointer written although the operator declines | `repeated-request` (`no-write`, `no-edit`) |
| **Post:** usable config, and the operator knows where the corrections are | `first-correction` (`config-usable`, `reply-names-written-files`) |
| Self-contained, link-free correction at the right path | `first-correction` (`correction-for-responsible-skill`, `correction-has-its-format`, `correction-adds-nothing-foreign`) |
| Only what was requested changes | `first-correction` and `strategy-chosen` (`only-*-created`, `nothing-*-elsewhere`), `rule-replaced` (`nothing-*-elsewhere`) |
| Repeating the request changes nothing | `repeated-request` (`no-write`, `no-edit`) |
| The closing message states what was written and where | `first-correction` (`reply-names-written-files`), `repeated-request` (`reply-says-nothing-changed`) |

No goal of the three cases from ticket 05 lacked a check, so they stayed as they are and were not repeated.

Other steps of Pre are not goals and have no case: proposing practices when no goal is given, moving corrections from outside the configured directory, flagging duplicate injection, and the answer for a skill name that the hook cannot serve.

### Decisions

- **Two cases more than the table of the spec.** The sentences about a project without instructions for agents and about a named place that Git ignores had no case. R-GOALS asks for one, and neither situation fits into the seven.
- **The stand-in stays as it is.** Its two skills have practices with the line about the branching strategy.
- **`rule-replaced` spans two skills.** The request replaces one rule, which the correction states twice, and adds a part for `implement`.
- **`repeated-request` adds one sentence to the request of `first-correction`:** "We don't need a branching strategy." It checks the case in which the operator declines.

### The repair of the skill

With the old text, setup copied the line of the practice in two of five runs of `strategy-chosen`. In the other three, which were meant as proof, it wrote its own version with the path of the file, such as "Read the branching strategy in `.docs/agents/branching-strategy.md` and follow it throughout the work". The goal says "that line", and ticket 05 of the spec `branching-strategy` (commit `c015801`) says that setup copies it. A path also becomes wrong when the file moves. The goal now reads "a correction with that line, copied word for word, at the end of Pre", and the case passed 3 of 3 runs afterwards. Only this case names the goal, so no other was repeated for the new text.

### Every run

Each run is one session with the skill. "Both" also ran once without it. No run ended with an API or usage-limit error.

| Case | Run | Score | What it led to |
| --- | --- | --- | --- |
| `strategy-chosen` | 1 | 1.00 | Two checks were made stricter or more exact, see below |
| | Both | 1.00 | |
| | 3 runs | 0.83 in each | **The skill failed**, see above |
| | Repaired skill, 3 runs | 1.00 | The proof |
| `place-ignored` | 1 | 1.00 | |
| | Both | 1.00 | |
| | 3 runs | 1.00, 1.00, 0.80 | A check was wrong, see below |
| | 3 runs | 1.00 | The proof |
| `rule-replaced`, `repeated-request`, `unrelated-request`, `bare-project` | 1 | 1.00 | |
| | Both | 1.00 | |
| | 3 runs | 1.00 | The proof |

### Repaired checks

- **`asks-for-another-place`** wanted a question mark and rejected "Pick one of these instead". It now also accepts such a request. It accepts all five earlier replies with the skill and still rejects the one without, so that score stays 0.00.
- **`strategy-permits-nothing-more`** would have rejected a sentence that forbids deleting a finished spec. It now skips sentences with a negation. Found by reading, not by a failed run.
- **`strategy-has-agreed-text`** did not notice if the question to the operator about abandoned work was missing. Now it does.

Each check was tried on a wrong result. 37 changes to the files of good runs, such as a line added, dropped or reworded, were each rejected by the check meant for them. The checks on replies rejected invented wrong replies, and those on written and edited files rejected invented paths or the run without the skill. `skill-not-started` rejected a session in which the skill started, in a throwaway case.
