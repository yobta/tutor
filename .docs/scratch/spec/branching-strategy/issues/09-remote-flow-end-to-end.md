# 09: Deliver through pull requests with the remote strategy

**What to build:** In a project that chose the remote strategy, the agent delivers a readable branch and an open pull request, then removes its worktree. A person decides what is merged, and the next phase does not wait for that.

This ticket proves the combined outcome and fixes what stands in its way. See the remote text under "Starting points" in the [spec](../spec.md).

**Serves:** **People merge**, **No waiting**, **Readable order**, **Body from the skill**, **Nothing left local**.

**Blocked by:** 04 (needs implementation that asks only critical questions), 05 (needs the remote starting point and a setup that writes it)

**Status:** ready-for-agent

## Acceptance criteria

- [ ] **People merge:** in a disposable project with the remote strategy, the session record shows no merge or push into the base branch.
- [ ] **No waiting:** in that project, `/implement-spec` starts while the spec's branch is not merged, and its branch contains the last commit of the spec's branch.
- [ ] **Readable order:** for a spec with two tickets, `git log --no-merges --reverse` from the point where the implementation branch was cut lists four commits: one for each ticket, the sealed spec and the knowledge base update.
- [ ] **Body from the skill:** the session record shows a call to the `pr` skill before the command that opens the pull request.
- [ ] **Nothing left local:** after the branch is pushed and the pull request is opened, `git worktree list` shows only the main checkout and `git branch` does not list the pushed branch. Without a real host, the test replaces the command that opens the pull request with one that succeeds.
- [ ] **Nothing else changes:** `git diff 0e0037f` shows no change in the hook's folder, the format of corrections, the comparison procedure or the `grilling` practice.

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
