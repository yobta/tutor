# 07: Tell implementers to run only the checks their change needs

**What to build:** An implementer who changes the skill or the hook finds in the project instructions which few checks the change needs, runs those and no others, and stops after one failed repair.

**Serves:** **R-CHANGED**, **R-REPAIR** and **R-NOLEAK** in the [spec](../spec.md).

**Interface:** `AGENTS.md` and `evals/README.md`.

**Blocked by:** 02 (needs the command for the hook tests), 05 (needs the command for one eval case and the way cases name their goals)

**Status:** resolved

## Acceptance criteria

- [x] **AC-RULES:** `AGENTS.md` leads to the table of R-CHANGED and to the rule of one repair. `git diff` against `a097241` shows no change in the bundled practices.

## Conditions and limits

- `evals/README.md` contains the table of R-CHANGED with its meaning unchanged, including the rows that say "No eval", and the commands for the checks it names.
- It also says that a goal counts as met only in three of three runs, that a run with an API or usage-limit error is repeated, and that a new case is run once without the skill too.
- The rule of one repair: after a failed case, repair the skill once and repeat only that case. If it fails again, stop and report how many of the three runs met the goal.
- These rules stay in this repository's own files. The bundled practices say nothing about them, because clients receive those.
- No check runs at release time.

## Config edit

The operator has approved this exact text (D15).

Added to `AGENTS.md` under "Changes":

```markdown
- After changing a skill in `plugins/yobta-tutor/skills` or the hook, run only the checks that `evals/README.md` names for that change.
```

## How to verify

Give a fresh sub-agent the repository and three made-up changes: the skill's description, the hook and a bundled practice. Without running anything, it names the checks for each. The answers match the table. Record them under `## Comments`.

## Comments

Checked on 2026-12-14 with Claude Code 2.1.346. `git diff a097241` shows no change in the bundled practices, and a search of them finds no mention of evals.

### Verification with a fresh sub-agent

It got the path of this ticket's worktree and the three changes, without the expected answers. It read files and ran no check. It went from `AGENTS.md` to `evals/README.md`, and its answers match the table:

| Made-up change | Checks it named |
| --- | --- |
| The skill's `description` is reworded | The case `first-correction`, found with the command that lists the goals |
| A warning in `hooks/register.ts` is changed | `sh tests/hooks.sh` and both `claude plugin validate --strict` commands |
| A rule is added to the practice for `grilling` | None |

It also named the rule of one repair for the failed case, and the repetition after an API or usage-limit error.

The commands it named for the hook were run separately: 102 hook tests pass, and both manifests pass validation.

### Settled here

- `evals/README.md` finds the cases for a goal with a `grep` over the goals in every `prompt.md`. A new case appears there by itself if its goals are list items in `description`, indented by two spaces as in the existing cases.
- The README already had the rules on three runs, API errors and a new case, so they were not repeated.

### For the knowledge base update

`.docs/okf/playbooks/run-checks.md` and `revise-practice.md` still ask for the deleted Python tests and for trial sessions. The sub-agent noticed the conflict and followed `evals/README.md`. AC-KB covers both files.
