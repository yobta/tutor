# 07: Carry a spec from interview to knowledge base

**What to build:** The operator starts each phase with one command. Everything between those commands happens by itself: the interview's terms travel with the spec, the spec and its tickets land together, the reviewed implementation lands, the knowledge base follows, and nothing is left behind.

This ticket proves the combined outcome and fixes what stands in its way. See "From one phase to the next" in the local text of the [spec](../spec.md).

**Serves:** **Merges only**, **Authoring lands complete**, **Implementation lands reviewed**, **Notes travel**, **Taken is visible**, **Finished is removed**, **Knowledge follows**, **Specs leave**.

**Blocked by:** 02 (needs the practices that find the strategy), 03 (needs `to-tickets` that asks nothing), 04 (needs implementation that asks only critical questions), 06 (needs the strategy and the tracker instructions)

**Status:** ready-for-agent

## Acceptance criteria

- [ ] **Merges only:** on a disposable copy of this repository, one small feature goes from `/to-spec` through `/to-tickets` and `/implement-spec` to the updated knowledge base. `git log --first-parent --no-merges <start>..main` then prints nothing, where `<start>` is `main` before the first command.
- [ ] **Authoring lands complete:** in that run, the first merge into `main` contains the spec and all its tickets.
- [ ] **Authoring lands complete, no tickets:** when `/implement` starts on an unmerged spec without tickets, `main` receives the spec's merge before the implementation's merge.
- [ ] **Implementation lands reviewed:** in the same run, the merged implementation has every ticket `resolved`, and the session record shows passing checks and a final review without open findings before the merge.
- [ ] **Notes travel:** in a `/grill-with-docs` session that settles a term, the glossary changes in a worktree on `spec/<slug>`, and the main checkout has no change.
- [ ] **Taken is visible:** while one session works on a ticket, `git branch --list` in the main checkout shows its branch, and a second session that looks for work picks another ticket.
- [ ] **Finished is removed:** after the full run, `git worktree list` shows only the main checkout and `git branch` shows only the branches that existed before it.
- [ ] **Knowledge follows:** in the full run, the knowledge base update starts after the implementation's merge with no command from the operator, and `/okf-skills:validate .docs/okf --strict` passes.
- [ ] **Knowledge follows, interrupted:** if the session ends right after the implementation's merge, the next session that calls one of the eight skills finishes the update.
- [ ] **Specs leave:** after the full run, the folder of the finished spec does not exist in `main`.
- [ ] **Nothing else changes:** `git diff 0e0037f` shows no change in the hook's folder, the format of corrections, the comparison procedure or the `grilling` practice.

## Conditions and limits

- **Merges only:** work in a worktree on `implement/branching-strategy-07`, cut from `implement/branching-strategy`, and follow the local text under "Starting points" in the spec until the strategy file exists.
- Run everything on disposable copies of this repository, never on the repository itself.
- **Operator starts each phase** (expectation): the installed skills do not let an agent call `/to-spec`, `/to-tickets`, `/implement` or `/implement-spec`. In the sessions, the implementer types them in the operator's place.
- A ticket that the operator closed as `wontfix` does not hold the merge of an implementation. An unanswered critical question does.
- An interrupted knowledge base update is finished by the next skill that follows the strategy.
- Maps are checked in ticket 08 and the remote strategy in ticket 09.
- If a session fails because of a quoted text, its wording may change here, but not its meaning. Update the quote in the spec in the same commit.
- **Agents comply** (assumption): the hook delivers text and cannot enforce it.
- **Skills keep their wording** (assumption): the installed skills behave as `mattpocock-skills` 1.3.1 and `okf-skills` 0.13.0.
- **Nothing else changes:** the hook, its launcher and registration, the format of corrections, the comparison procedure, the `grilling` practice, the installed skills and existing client corrections stay as they are.

## How to verify

All criteria need real sessions. Git is the evidence: the history of `main`, the worktrees, the branches and the status of the main checkout. Record each session's ID and result under `## Comments`.
