# 08: Carry a map from charting to its spec

**What to build:** A new map lands in `main` with its first tickets. Its decisions then collect in one branch and land when nothing is left to settle. A prototype stays in Git history without entering the files of `main`, and the spec that grows from the map deletes the map's folder.

This ticket proves the combined outcome and fixes what stands in its way. See the rows and rules about maps and prototypes in the local text of the [spec](../spec.md).

**Serves:** **Map lands settled**, **Prototype in history**, **Maps leave**.

**Blocked by:** 02 (needs the `wayfinder`, `domain-modeling` and `to-spec` practices that find the strategy), 06 (needs the strategy and the tracker instructions)

**Status:** ready-for-agent

## Acceptance criteria

- [ ] **Map lands settled:** on a disposable copy, a map with two tickets is charted and worked through. `main` receives one merge with the new map and one after the last ticket is resolved, and none between them.
- [ ] **Prototype in history:** after a map with a prototype ticket is merged, `git merge-base --is-ancestor <hash from the ticket> main` succeeds, and `git ls-tree -r main` lists no file of the prototype.
- [ ] **Maps leave:** after the branch of a spec that grew from a map is merged, the map's folder does not exist in `main`.
- [ ] **Nothing else changes:** `git diff 0e0037f` shows no change in the hook's folder, the format of corrections, the comparison procedure or the `grilling` practice.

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
