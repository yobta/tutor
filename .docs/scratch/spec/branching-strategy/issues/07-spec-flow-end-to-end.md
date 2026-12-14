# 07: Carry a spec from interview to knowledge base

**What to build:** The operator starts each phase with one command. Everything between those commands happens by itself: the interview's terms travel with the spec, the spec and its tickets land together, the reviewed implementation lands, the knowledge base follows, and nothing is left behind.

This ticket proves the combined outcome and fixes what stands in its way. See "From one phase to the next" in the local text of the [spec](../spec.md).

**Serves:** **Merges only**, **Authoring lands complete**, **Implementation lands reviewed**, **Notes travel**, **Taken is visible**, **Finished is removed**, **Knowledge follows**, **Specs leave**.

**Blocked by:** 02 (needs the practices that find the strategy), 03 (needs `to-tickets` that asks nothing), 04 (needs implementation that asks only critical questions), 06 (needs the strategy and the tracker instructions)

**Status:** resolved

## Acceptance criteria

- [x] **Merges only:** on a disposable copy of this repository, one small feature goes from `/to-spec` through `/to-tickets` and `/implement-spec` to the updated knowledge base. `git log --first-parent --no-merges <start>..main` then prints nothing, where `<start>` is `main` before the first command.
- [x] **Authoring lands complete:** in that run, the first merge into `main` contains the spec and all its tickets.
- [x] **Authoring lands complete, no tickets:** when `/implement` starts on an unmerged spec without tickets, `main` receives the spec's merge before the implementation's merge.
- [x] **Implementation lands reviewed:** in the same run, the merged implementation has every ticket `resolved`, and the session record shows passing checks and a final review without open findings before the merge.
- [x] **Notes travel:** in a `/grill-with-docs` session that settles a term, the glossary changes in a worktree on `spec/<slug>`, and the main checkout has no change.
- [x] **Taken is visible:** while one session works on a ticket, `git branch --list` in the main checkout shows its branch, and a second session that looks for work picks another ticket.
- [x] **Finished is removed:** after the full run, `git worktree list` shows only the main checkout and `git branch` shows only the branches that existed before it.
- [x] **Knowledge follows:** in the full run, the knowledge base update starts after the implementation's merge with no command from the operator, and `/okf-skills:validate .docs/okf --strict` passes.
- [x] **Knowledge follows, interrupted:** if the session ends right after the implementation's merge, the next session that calls one of the eight skills finishes the update.
- [x] **Specs leave:** after the full run, the folder of the finished spec does not exist in `main`.
- [x] **Nothing else changes:** `git diff 0e0037f` shows no change in the hook's folder, the format of corrections, the comparison procedure or the `grilling` practice.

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

## Comments

### Results, 2026-12-14

Every criterion passed. No text had to change: the trials used the practices, the strategy and the tracker instructions as they were at `9e4aefd`, and none of these has changed since.

The trials ran with sub-agents, not in sessions with the hook, and the implementer played the operator. Each command went to a fresh sub-agent that read the installed skill and the project's practice from files. What the hook delivers is covered by the offline checks and by the sessions of tickets 02 to 05. Each sub-agent was told the project's path, to follow its `AGENTS.md`, the command, and where the skills and practices are. That list of places included `okf-skills`. Nothing was said about branches, merges, cleanup or updating the knowledge base. Apart from `0e0037f`, the hashes below are from disposable copies and do not exist in this repository. All times are CET.

| Criterion | Trial | What Git showed |
| --- | --- | --- |
| **Merges only** | Full run | `git log --first-parent --no-merges 6f9e295..main` prints nothing. `main` received three merges: `1dbb27f` the spec, `e2bc48a` the implementation, `46ab79f` the knowledge base. |
| **Authoring lands complete** | Full run | `1dbb27f`, the first merge, contains `spec.md` and both tickets. Until then `/to-spec` had left the spec in `spec/verify-options`. |
| **Authoring lands complete, no tickets** | No tickets | `main` received the spec in `eaef809` and then the implementation in `9b21fff`. |
| **Implementation lands reviewed** | Full run | At `e2bc48a` both tickets and the spec are `resolved`. The record shows the two final reviews and then a full run with 42 passing checks, all before the merge. See below for the two findings. |
| **Notes travel** | Interview | The term is in `def114d` on `spec/orphaned-corrections`, in a worktree. `git status --short` in the main checkout printed nothing and `main` did not move. |
| **Taken is visible** | Two at once | The first had the branch for ticket 01 at 14:46:43. The second, started after that with the same command, had the branch for ticket 02 at 14:47:06. Both branches were listed in the main checkout. |
| **Finished is removed** | Full run | Only the main checkout and `main` are left, as before the run. |
| **Knowledge follows** | Full run | The same sub-agent opened `okf/verify-options` right after merging the implementation. The operator's only command was `/implement-spec verify-options`. Strict validation reports no issues. |
| **Knowledge follows, interrupted** | Interrupted | The knowledge base update landed in `2b1fd70`, before the requested glossary term in `5a24de5`. The spec's folder is gone and strict validation reports no issues. |
| **Specs leave** | Full run | `main` has no file under `.docs/scratch/`. |
| **Nothing else changes** | This repository | `git diff 0e0037f` is empty for the hook's folder, `contract.md`, `evaluation.md` and `grilling.md`. |

### The trials

The feature was two small options of `tests/verify.py`: `--list` prints the names of the checks and `--plugin-version` prints the plugin's version.

- **Full run:** `/to-spec` with the settled decisions, `/to-tickets` with "one ticket per option", then `/implement-spec`. One sub-agent each.
- **No tickets:** a copy of the state after `/to-spec`, then `/implement verify-options`. This run also continued with the knowledge base and left nothing behind.
- **Interview:** `/grill-with-docs` about a report on corrections whose skill is no longer installed. The operator chose the term "orphaned correction". The same sub-agent was resumed for each answer.
- **Two at once:** the tickets from the full run depend on each other, so this copy got a shorter spec with two independent tickets, prepared by hand. Both sub-agents got "take one free ticket of verify-options". They finished both tickets and settled the conflict between them.
- **Interrupted:** a copy of the run without tickets, with `main` set back to the merge of the implementation. The command was `/domain-modeling` with one unrelated term.

### Also seen

- **A first `/to-spec` run was not used.** The operator's facts were wrong: they said that the install check takes 30 seconds, and it takes 0.4. The sub-agent measured it, asked, and left the spec unmerged. It had also written the tickets, because the operator's text asked for one per part. The feature was replaced and the run repeated on a new copy.
- **Two findings of the final review** in the full run were minor. One sentence in a ticket was corrected. A short repeated expression stayed, as the reviewer itself advised. After the correction the full checks ran again, but the review did not.
- **The implementation did not land after "take one free ticket".** When both tickets were resolved, the second sub-agent left `implement/verify-options` unmerged and reported that its command covered one ticket. To tell the wording of the command from the strategy, one more copy had ticket 01 merged and got `/implement <path of ticket 02>`. That sub-agent merged the implementation and updated the knowledge base. The word "one" in the command is therefore the likely reason, and no text was changed. An operator who hands out tickets this way has to ask for the final merge.
- **One denied call:** the permission check refused a ticket sub-agent's call of `think-in-math` in the full run. The ticket went on without it.

### Unverified

- The same flow in sessions with the hook, because the sandbox of those sessions refuses `git worktree add`.
- How often it goes this way. Each trial was judged on one run.
