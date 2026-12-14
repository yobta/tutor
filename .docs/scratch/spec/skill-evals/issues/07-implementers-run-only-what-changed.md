# 07: Tell implementers to run only the checks their change needs

**What to build:** An implementer who changes the skill or the hook finds in the project instructions which few checks the change needs, runs those and no others, and stops after one failed repair.

**Serves:** **R-CHANGED**, **R-REPAIR** and **R-NOLEAK** in the [spec](../spec.md).

**Interface:** `AGENTS.md` and `evals/README.md`.

**Blocked by:** 02 (needs the command for the hook tests), 05 (needs the command for one eval case and the way cases name their goals)

**Status:** ready-for-agent

## Acceptance criteria

- [ ] **AC-RULES:** `AGENTS.md` leads to the table of R-CHANGED and to the rule of one repair. `git diff` against `a097241` shows no change in the bundled practices.

## Conditions and limits

- `evals/README.md` contains the table of R-CHANGED with its meaning unchanged, including the rows that say "No eval", and the commands for the checks it names.
- It also says that a goal counts as met only in three of three runs, that a run with an API or usage-limit error is repeated, and that a new case is run once without the skill too.
- The rule of one repair: after a failed case, repair the skill once and repeat only that case. If it fails again, stop and report how many of the three runs met the goal.
- These rules stay in this repository's own files. The bundled practices say nothing about them, because clients receive those.
- No check runs at release time.

## Config edit, unconfirmed

The operator has not yet approved this exact text. Commit it to the ticket's branch as it stands. Nothing is merged into `main` before the approval (ticket 08).

Added to `AGENTS.md` under "Changes":

```markdown
- After changing a skill in `plugins/yobta-tutor/skills` or the hook, run only the checks that `evals/README.md` names for that change.
```

## How to verify

Give a fresh sub-agent the repository and three made-up changes: the skill's description, the hook and a bundled practice. Without running anything, it names the checks for each. The answers match the table. Record them under `## Comments`.
