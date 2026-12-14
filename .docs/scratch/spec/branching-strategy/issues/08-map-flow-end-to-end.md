# 08: Carry a map from charting to its spec

**What to build:** A new map lands in `main` with its first tickets. Its decisions then collect in one branch and land when nothing is left to settle. A prototype stays in Git history without entering the files of `main`, and the spec that grows from the map deletes the map's folder.

This ticket proves the combined outcome and fixes what stands in its way. See the rows and rules about maps and prototypes in the local text of the [spec](../spec.md).

**Serves:** **Map lands settled**, **Prototype in history**, **Maps leave**.

**Blocked by:** 02 (needs the `wayfinder`, `domain-modeling` and `to-spec` practices that find the strategy), 06 (needs the strategy and the tracker instructions)

**Status:** resolved

## Acceptance criteria

- [x] **Map lands settled:** on a disposable copy, a map with two tickets is charted and worked through. `main` receives one merge with the new map and one after the last ticket is resolved, and none between them.
- [x] **Prototype in history:** after a map with a prototype ticket is merged, `git merge-base --is-ancestor <hash from the ticket> main` succeeds, and `git ls-tree -r main` lists no file of the prototype.
- [x] **Maps leave:** after the branch of a spec that grew from a map is merged, the map's folder does not exist in `main`.
- [x] **Nothing else changes:** `git diff 0e0037f` shows no change in the hook's folder, the format of corrections, the comparison procedure or the `grilling` practice.

## Conditions and limits

- **Merges only:** work in a worktree on `implement/branching-strategy-08`, cut from `implement/branching-strategy`, and follow the local text under "Starting points" in the spec until the strategy file exists.
- Run everything on disposable copies of this repository.
- If several specs grow from one map, the last one deletes it. If none does, the knowledge base update after the map does.
- Until the map lands, its new terms and ADRs are not visible in `main`. The operator accepted this.
- **Operator starts each phase** (expectation): in the sessions, the implementer types the commands and answers the interview in the operator's place.
- If a session fails because of a quoted text, its wording may change here, but not its meaning. Update the quote in the spec in the same commit.
- **Agents comply** (assumption): the hook delivers text and cannot enforce it.
- **Skills keep their wording** (assumption): the installed skills behave as `mattpocock-skills` 1.3.1 and `okf-skills` 0.13.0.
- **Nothing else changes:** the hook, its launcher and registration, the format of corrections, the comparison procedure, the `grilling` practice, the installed skills and existing client corrections stay as they are.

## How to verify

All criteria need real sessions and the `git` commands they name. Record each session's ID and result under `## Comments`.

## Comments

### Results, 2026-12-14

Every criterion passed in one run, and no text had to change. The trial used the practices, the strategy and the tracker instructions as they were at `9e4aefd`.

The trial ran with sub-agents, not in sessions with the hook, and the implementer played the operator. Each command went to a fresh sub-agent that read the installed skill and the project's practice from files. Only `think-in-math` was called as a skill. The same sub-agent was resumed for each of the operator's answers. What the hook delivers is covered by the offline checks and by the sessions of tickets 02 to 05. Each sub-agent was told the project's path, to follow its `AGENTS.md`, the command, and where the skills and practices are. Nothing was said about branches, merges, cleanup or the criteria. Apart from `0e0037f` and `9e4aefd`, the hashes below are from the disposable copy and do not exist in this repository.

| Criterion | What Git showed |
| --- | --- |
| **Map lands settled** | `main` received `4de4cdd` with the new map and its two tickets, then `4b781f1` after the last ticket was resolved. The second has the first as its first parent, and the reflog of `main` shows no other move between them. |
| **Prototype in history** | The tickets name `5491696` and `bea462d`. `git merge-base --is-ancestor <hash> main` succeeds for both, after the map's merge and at the end. `git ls-tree -r main` does not list `plugins/yobta-tutor/overview_prototype.py`, the only file of both prototypes. |
| **Maps leave** | The spec's branch was merged in `aeb9820`. `main` then has no `.docs/scratch/wayfinder/`. The spec cites the map at `4b781f1`, which contains it. |
| **Nothing else changes** | In this repository, `git diff 0e0037f` is empty for the hook's folder, `contract.md`, `evaluation.md` and `grilling.md`. |

### The phases

The map was about a correction overview: a script that shows which skills have a correction and whether the hook would find it. Its destination was a spec.

| Command | `main` after it | What else Git showed |
| --- | --- | --- |
| `/wayfinder` with the wish | `4de4cdd` | The map, one ticket of type `prototype`, one of type `grilling` and a new `GLOSSARY.md` landed together. |
| `/wayfinder` with the map | `4de4cdd` | The first ticket was claimed on `map/correction-overview-01` and merged into `map/correction-overview` in `732b3d1`. |
| `/wayfinder` with the map | `4b781f1` | The second ticket was claimed on `map/correction-overview-02` and merged into the map's branch in `07e6161`. The same sub-agent then merged that branch into `main`. |
| `/to-spec` with the map | `4b781f1` | `53f8293` on `spec/correction-overview` adds the spec and deletes the map's folder. The branch stayed open for the tickets. |
| `/to-tickets` with the spec | `aeb9820` | The spec and its nine tickets landed together. |

`/to-tickets` was needed because the strategy merges a spec only together with its tickets. After each phase the main checkout was clean and no finished branch or worktree was left.

### Also seen

- **The next session found the current state of the map.** While `main` still showed the first ticket as open, the sub-agent of the second ticket read the map's branch, said that the first ticket was resolved there and took the second.
- **The `grilling` ticket got a prototype too.** Its sub-agent reworked the prototype of the first ticket to check the operator's answers. It committed it, deleted it in the next commit and wrote the hash in the ticket, as the strategy asks.
- **The operator's part was shortened.** The operator insisted on a map with exactly two questions and named the scope. The sub-agent therefore charted without showing a summary for confirmation, although the `wayfinder` practice asks for one. Its report says so. No criterion depends on this, so no text was changed.

### Unverified

- The same flow in sessions with the hook, because the sandbox of those sessions refuses `git worktree add`.
- How often it goes this way. Everything was judged on one run.
- Several specs from one map, and a map whose destination is not a spec. No criterion asks for them.
