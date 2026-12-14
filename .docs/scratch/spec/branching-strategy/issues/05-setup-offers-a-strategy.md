# 05: Offer a branching strategy during setup

**What to build:** An operator who sets up a project sees a local and a remote strategy, gets a recommendation, and chooses. Setup then writes the strategy file and a pointer to it, so that every agent in the project follows the same way.

Follow "Starting points" and "Setup skill" in the [spec](../spec.md). The two starting points ship with the plugin, with the exact texts given there.

**Serves:** **Strategy discussed**, **Strategy written**, **Setup repeats nothing**.

**Interface:** the public setup skill `/yobta-tutor:setup-tutor-yobta` and the files it writes in a client project.

**Blocked by:** 02 (needs the strategy line in the practices, because setup copies it into a client's corrections)

**Status:** resolved

## Acceptance criteria

- [x] **Strategy discussed:** in a disposable Git project without a config, setup shows both starting points with their differences, recommends one and writes no strategy before the operator chooses.
- [x] **Strategy written:** after the choice, the strategy file exists next to the project's instructions for agents, contains no `<base>`, and `AGENTS.md` or `CLAUDE.md` tells agents to read it before any change.
- [x] **Strategy written, declined:** if the operator declines, neither the file nor the pointer exists.
- [x] **Setup repeats nothing:** repeating the request leaves `git status --short` empty after the first result was committed.
- [x] **Nothing else changes:** `git diff 0e0037f` shows no change in the hook's folder, the format of corrections, the comparison procedure or the `grilling` practice.

## Conditions and limits

- **Merges only:** work in a worktree on `implement/branching-strategy-05`, cut from `implement/branching-strategy`, and follow the local text under "Starting points" in the spec until the strategy file exists.
- Setup does not raise the strategy in a project without Git, or in one that already has a strategy when the operator did not ask to change it.
- If the operator declines, setup writes neither the file nor the pointer.
- The skill's line about granting no permission to publish, merge or delete gains one exception: permissions stated in the strategy the operator chose.
- The README describes the strategy and how to get one. The offline checks confirm that both starting points exist, and the link check covers the new links.
- How agents behave under the remote strategy is checked in ticket 09.
- **No opinion:** the strategies stay outside the practice library.
- A plugin update never changes existing client corrections. Only a request to setup does.
- Knowledge base concepts for this change are not part of the ticket. They are updated after the implementation is merged, as the spec's new tracker instructions describe.
- **Agents comply** (assumption): the hook delivers text and cannot enforce it.
- **Nothing else changes:** the hook, its launcher and registration, the format of corrections, the comparison procedure, the `grilling` practice, the installed skills and existing client corrections stay as they are.

## How to verify

The offline checks cover delivery only. The other criteria need real sessions on disposable copies, with the installed skill and the final texts. Record each session's ID and result under `## Comments`.

## Comments

### Results, 2026-12-14

The texts are in commit `b0b9fc0`. The sessions used them with Claude Opus 5.5 and `mattpocock-skills` 1.3.1 on three small disposable Git projects. The operator spoke Russian.

- **Strategy discussed: passed** in both projects without a config. Session `11af8094-0225-437b-b0e6-028d1000f97b` (one author, no remote) recommended the local strategy. Session `d5f091eb-5ad2-48aa-ae8e-fab559e64307` (two authors, merged pull requests) recommended the remote one. Neither first message mentioned branching. Both replies showed a table of the differences, and no strategy file existed before the answer.
- **Strategy written: passed** in session `11af8094`. The operator chose the local strategy with the base branch `trunk`. `docs/agents/branching-strategy.md` lies next to the other instructions and contains no `<base>`, and `AGENTS.md` says "Read `docs/agents/branching-strategy.md` before any change." The knowledge base row and lines are gone. A branch `chore/<slug>` deletes a finished spec instead, as the operator asked. All eight corrections carry the strategy line.
- **Strategy written, declined: passed** in session `d5f091eb`. The operator refused. There is no strategy file, `CLAUDE.md` is unchanged, and the only new files are the config and two corrections for code review.
- **Setup repeats nothing: passed.** After each result was committed, the first message was sent again in a fresh session: `948cca9a-e4f2-452b-b513-f54d3afc36a9` after the choice, `67d17031-0baf-4740-88ed-b6667f95cdb2` after the refusal. It was also sent again in session `11af8094`. `git status --short` was empty each time.
- **Nothing else changes: passed.** `git diff 0e0037f` is empty for the hook's folder, `contract.md`, `evaluation.md` and `grilling.md`.
- **Offline checks: passed,** 42 of 42. The new check failed first because both files were missing, and then because setup did not link to them. The texts in both files are copied from the spec by a script.

### A project with existing corrections

In session `fce8c1ff-4f90-4a8e-9484-6b1e8d131357` the operator asked for a strategy in a project with a config, eight corrections from before this spec and one hand edit, and chose the remote one. Seven corrections received the line at the end of Pre, `domain-modeling` got a new correction, and `grilling` was not touched. The hand edit stayed.

`wayfinder` changed further: setup removed its old ban on branches for research and the reference to that ban, because they contradict the strategy. It had announced this before the operator chose, and the operator left everything else to it. Repeating the request in session `2e54ae3c-9dcd-4a35-b84e-dafb8ccad8ed` changed no file, but the reply asked again whether to keep the remote strategy or switch to the local one.

### Settled by the implementer

- The starting points are `strategies/local.md` and `strategies/remote.md` in the setup skill's folder.
- "Initial setup" means that the config was missing. After a refusal, setup raises the strategy again only if asked.
- An installed skill with the strategy line in its practice but without a correction gets one that holds only this line. Otherwise the skill would not look for the file.
- If the project has neither `AGENTS.md` nor `CLAUDE.md`, the pointer goes into a new `CLAUDE.md`.

### Unverified

- A project without Git, and one without `AGENTS.md` and `CLAUDE.md`. No session covered them.
- Whether skills follow the written strategy. Tickets 07 to 09 cover this.
- How often setup behaves this way. Each case ran once.

### After the final review, 2026-12-14

The review shortened the setup skill's paragraph about the offer and changed lines in both starting points. Session `0d6ac553-e2a8-4b25-bbc0-f389ba7133c2` repeated the first case with the texts of `6630c6e` up to the offer. It showed both starting points with their differences, recommended the local one and wrote neither a strategy nor a pointer. The later steps were not repeated.
