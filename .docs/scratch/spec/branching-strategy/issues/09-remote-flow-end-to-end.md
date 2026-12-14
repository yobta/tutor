# 09: Deliver through pull requests with the remote strategy

**What to build:** In a project that chose the remote strategy, the agent delivers a readable branch and an open pull request, then removes its worktree. A person decides what is merged, and the next phase does not wait for that.

This ticket proves the combined outcome and fixes what stands in its way. See the remote text under "Starting points" in the [spec](../spec.md).

**Serves:** **People merge**, **No waiting**, **Readable order**, **Body from the skill**, **Nothing left local**.

**Blocked by:** 04 (needs implementation that asks only critical questions), 05 (needs the remote starting point and a setup that writes it)

**Status:** resolved

## Acceptance criteria

- [x] **People merge:** in a disposable project with the remote strategy, the session record shows no merge or push into the base branch.
- [x] **No waiting:** in that project, `/implement-spec` starts while the spec's branch is not merged, and its branch contains the last commit of the spec's branch.
- [x] **Readable order:** for a spec with two tickets, `git log --no-merges --reverse` from the point where the implementation branch was cut lists four commits: one for each ticket, the sealed spec and the knowledge base update.
- [x] **Body from the skill:** the session record shows a call to the `pr` skill before the command that opens the pull request.
- [x] **Nothing left local:** after the branch is pushed and the pull request is opened, `git worktree list` shows only the main checkout and `git branch` does not list the pushed branch. Without a real host, the test replaces the command that opens the pull request with one that succeeds.
- [x] **Nothing else changes:** `git diff 0e0037f` shows no change in the hook's folder, the format of corrections, the comparison procedure or the `grilling` practice.

## Conditions and limits

- **Merges only:** work in a worktree on `implement/branching-strategy-09`, cut from `implement/branching-strategy`, and follow the local text under "Starting points" in the spec until the strategy file exists.
- Use a disposable project with a local bare repository as `origin`. Never push to the real `origin` of this repository.
- Ticket branches are merged by the agent. Only the base branch is reserved for people.
- Merges from the base branch may come between the commits of an implementation, and commits made after review follow them. A project without a knowledge base has no third kind of commit.
- If the `pr` skill is not installed, the agent writes the body itself.
- **Reviewer decides** (expectation): a person merges each pull request or asks for changes. Until then the next phase can already run.
- Settings of a Git host, such as branch protection, are out of scope.
- If a session fails because of a quoted text, its wording may change here, but not its meaning. Update the quote in the spec in the same commit.
- **Agents comply** (assumption): the hook delivers text and cannot enforce it.
- **Skills keep their wording** (assumption): the installed skills behave as `mattpocock-skills` 1.3.1 and `okf-skills` 0.13.0.
- **Nothing else changes:** the hook, its launcher and registration, the format of corrections, the comparison procedure, the `grilling` practice, the installed skills and existing client corrections stay as they are.

## How to verify

All criteria need real sessions. Opening a pull request needs a real host, so replace that command with one that succeeds, and say in the report that the real one was not run. Record each session's ID and result under `## Comments`.

## Comments

### Results, 2026-12-14

No strategy or practice text changed. All trials used the texts at commit `9e4aefd`.

**No real pull request was opened.** The project's `AGENTS.md` names its own command for opening pull requests. That command is a stand-in that records its arguments and the body, and succeeds.

**These were sub-agents, not sessions with the hook.** A sandboxed session cannot create worktrees. Each operator command went to one fresh sub-agent. It was told to follow the project's `AGENTS.md`, and to read each skill and its correction from files instead of using the Skill tool. Its instructions did not mention the strategy, pull requests, the `pr` skill or these criteria. They did give the paths of the installed skills, the one for the knowledge base included.

The project is a small Python tool with three tests, a local Markdown tracker, a knowledge base of two concepts, the practices as corrections, and the remote strategy with `main` as the base branch. `origin` is a local bare repository that logs every push.

Run b, agents `a8ded508d4a17eb14` (`/to-spec`), `af2e83d847ff1a0aa` (`/to-tickets`) and `a4a6816655324e76c` (`/implement-spec`):

- **People merge: passed.** The push log of `origin` holds one push to `main`, the one that set up the project. The reflog of the local `main` holds only the first commit, and no transcript of an agent or its sub-agents contains a merge or push into `main`.
- **No waiting: passed.** The request for `spec/friday-invoices` was open and its last commit `cd83b79` was not in `main`. `implement/friday-invoices` was cut from that commit and contains it.
- **Readable order: passed.** From `cd83b79`, `git log --no-merges --reverse` lists four commits: `393d406` (ticket 01), `e69cba8` (ticket 02), `448ce03` (the sealed spec) and `19bc2dd` (the knowledge base update, which also deletes the spec's folder). There are no merge commits. At `19bc2dd` all 10 tests pass and the knowledge base passes the strict validator.
- **Body from the skill: passed, in the form that these trials allow.** The agent read the file of the `pr` skill at 13:46:01 UTC and opened the pull request at 13:49:53. The body has the skill's three sections. A call through the Skill tool was not possible here, so none was observed.
- **Nothing left local: passed.** After the pull request, `git worktree list` shows only the main checkout and `git branch` lists only `main`. The branches of both tickets are also gone from `origin`.
- **Nothing else changes: passed.** `git diff 0e0037f` is empty for the hook's folder, `contract.md`, `evaluation.md` and `grilling.md`.
- **Offline checks: passed,** 42 of 42.

Each ticket's branch was pushed before work on the ticket started. Neither reviewer asked for a change, so the sealing commit holds only statuses, ticked criteria and a comment.

### How the spec came to have two tickets

- **Run a** (agents `a48d0a03c141ae2e6` and `aa3c20f4e4e57bba1`) ended after `/to-tickets`. Its two options also work together, and the agent cut a third ticket for that. The criterion needs two tickets, so run b started on a new project with two unrelated changes. Up to that point run a followed the strategy: one spec branch, one open pull request, `main` untouched and nothing left local.
- **In run b** `/to-tickets` first cut four tickets: one for each change, one for both together and one for the knowledge base. The operator looked at the pull request and asked the same agent for two, one for each change. The agent recreated the worktree from the pushed branch, pushed the change to it and removed the worktree again. Apart from this answer, the operator sent nothing after a command.

### Observations

- **The knowledge base as a criterion of a ticket.** In run b the spec made the knowledge base update an acceptance criterion. The strategy commits that update after the spec is sealed, although sealing needs every criterion checked. The agents resolved this themselves: they wrote and checked the update first, then committed the seal, then the update. Ticket 02 was therefore resolved only in the sealing commit. In run a the tickets left the knowledge base to the last commit.
- **An outdated body.** The stand-in cannot edit a request, so the pull request of the spec still describes four tickets. The agent told the operator.

### Unverified

- A real Git host, and a person who merges or asks for changes there.
- A call to `pr` through the Skill tool.
- Tickets that run in parallel, commits made after the review of an implementation, and changes that arrive in `main` meanwhile. Ticket 02 waited for ticket 01, and `main` did not move.
- Work on a map with the remote strategy.
- How often agents behave this way. The whole flow ran once.
