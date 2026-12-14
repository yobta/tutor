# 06: Measure every remaining goal of the setup skill

**What to build:** The operator sees for each goal of the setup skill how many of three runs met it, and whether the skill does better than Claude without it.

**Serves:** **R-GOALS**, **R-TRIGGER**, **R-NAMED**, **R-WORTH**, **R-FIXTURE** and **R-KEEP** for a repeated request in the [spec](../spec.md).

**Interface:** the eval suite in `evals/`.

**Blocked by:** 05 (needs the suite, its stand-in plugin and the final text on the config)

**Status:** ready-for-agent

## Acceptance criteria

- [ ] **AC-GOALS:** Every goal in the final text of the skill is named in at least one case, and the seven cases of the spec's table exist. "First correction" checks that the skill started and "Unrelated request" that it did not.
- [ ] **AC-BROKEN, "Repeated request":** No file is written or changed.
- [ ] **AC-WORTH:** The report lists for each of the seven cases the score with and without the skill and names those with equal scores.
- [ ] **AC-FIXTURE:** The plugins named in the cases are only this plugin and the stand-in in this repository.
- [ ] "Strategy chosen", "Rule replaced", "Repeated request" and "Unrelated request" each pass in 3 of 3 runs on `claude-opus-5-5` (R-STABLE).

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
