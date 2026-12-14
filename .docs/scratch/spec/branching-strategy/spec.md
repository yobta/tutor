# A branching strategy that each project owns

Status: resolved

## Problem Statement

Nothing says how work moves through branches, worktrees and merges. The practices cannot say it, because a practice has to fit any project. This repository does not say it either. Each agent therefore picks its own way, and the operator has to steer it.

The results are visible here. When the `practice-boundaries` work was merged on 2026-12-14, it had left behind four worktrees and nine branches, and two branches of older work are still there. Closed specs stay in the tree for good, and 11 knowledge base concepts cite files inside them. Agents also stop for approvals after the operator has already approved the spec.

## Solution

Each project describes its way of working in one file, `branching-strategy.md`, next to its other instructions for agents. The practices tell a skill to find that file and follow it if it exists. They say nothing more about branches.

The setup skill discusses the strategy with the operator and offers two starting points:

| | Local | Remote |
| --- | --- | --- |
| Finished work reaches the base branch | The agent merges it | The agent opens a pull request and a person merges it |
| Knowledge base update | In its own worktree after the merge | The last commit of the same pull request |
| A worktree is removed | After the merge | After the pull request is opened |

This repository adopts the local one. Once a spec is ready, agents carry it through tickets, code, review, merge and knowledge base without asking, unless they meet a critical question.

## User Stories

1. As an operator, I want my project's strategy in one file, so that every agent works the same way.
2. As an operator, I want to choose a strategy during setup, so that I do not write one from nothing.
3. As an operator of a project with its own rules, I want the practices to stay silent about branching, so that they never contradict those rules.
4. As an operator, I want every change made in a worktree, so that my own checkout stays mine.
5. As an operator, I want `main` to receive only merges, so that each step in its history is one finished piece of work.
6. As an operator, I want a spec and its tickets to arrive in `main` together, so that the next phase starts from a complete handover.
7. As an operator, I want glossary terms and ADRs from an interview to travel with the spec they belong to, so that nothing is written straight into `main`.
8. As an operator, I want `/to-tickets` to cut the tickets without questions, so that I am not asked twice about an approved spec.
9. As an operator, I want to hear only critical questions during implementation, so that I am not a bottleneck.
10. As an operator, I want small inconsistencies settled and recorded in the ticket, so that I can check them later.
11. As an operator, I want independent tickets to continue while one waits for me, so that a question does not stop everything.
12. As an operator, I want finished work merged automatically after checks and review, so that delivery needs no extra command.
13. As an operator with uncommitted changes, I want merges to leave them alone, so that I can keep working meanwhile.
14. As an operator, I want merged worktrees and branches removed, so that no garbage collects.
15. As an operator, I want to be asked before unfinished work is deleted, so that nothing is lost.
16. As an operator, I want no messages about worktrees that are in use, so that cleanup makes no noise.
17. As an operator running several sessions, I want a taken ticket to be visible to all of them, so that two agents never do the same work.
18. As an operator, I want a prototype to stay in Git history but not in `main`'s files, so that I can return to it.
19. As an operator, I want the knowledge base updated automatically after a merge, so that it matches the code.
20. As a reader of the knowledge base, I want each concept to stand on its own, so that I never need a deleted spec.
21. As a reader of the knowledge base, I want its sources to point at a fixed commit, so that I can still see where a decision came from.
22. As an operator, I want finished specs and maps deleted, so that the tree holds only live documents.
23. As a team member, I want specs and implementations to arrive as pull requests, so that a person decides what is merged.
24. As a reviewer, I want one commit per ticket, then the sealed spec, then the knowledge base, so that I can read the change in order.
25. As a team member, I want implementation to start before the spec's pull request is merged, so that review does not block delivery.
26. As a client that installed Tutor earlier, I want my corrections untouched by a plugin update, so that I decide when to adopt a strategy.

## Requirements

Every requirement comes from the grilling session of 2026-12-14, unless its row names another source. The needs are:

- **Order:** the way work moves is written down and followed.
- **Freedom:** practices fit any project.
- **Automation:** the operator approves a spec and then hears only what is critical.
- **No garbage:** finished work leaves no worktree, branch, spec or map behind.
- **No loss:** nobody's unfinished work disappears.
- **Own knowledge:** the knowledge base needs no deleted file.

### Practices

| Name | Requirement | Exceptions | Need |
| --- | --- | --- | --- |
| **Strategy followed** | A skill with one of the eight practices under "Practice texts" finds the project's branching strategy and follows it throughout its work. | Without a strategy, the skill follows the project's other rules or its own installed behavior. It neither stops nor recommends setup. | Order |
| **No opinion** | No bundled practice prescribes or forbids a branch, worktree, merge, push or pull request of its own. | A practice may refer to the project's own rules. | Freedom |
| **Tickets without questions** | `to-tickets` asks the operator nothing, from its start until the tickets are written. | A question that the project's branching strategy requires, such as one about a refused merge. | Automation |
| **Critical gaps held** | `to-tickets` marks a ticket with a critical gap as `needs-info` and states the question in it. | A tracker with other labels uses its own equivalent. | Automation |
| **Critical questions only** | `implement` and `implement-spec` ask the operator only about a critical question, as defined below. | None. | Automation |
| **Choices recorded** | The agent records each inconsistency that it settles itself in the affected ticket. | None. | Automation |
| **Others continue** | While one ticket waits for an answer, work continues on every ticket that does not depend on it. | None. | Automation |

A question is **critical** in three cases only:

1. The spec contradicts itself in a way users would notice, and the project does not settle it.
2. A step is irreversible, or needs access or money.
3. The goal cannot be met within the spec. This includes a check that fails outside the change and a resolved failure that returns.

### Setup

| Name | Requirement | Exceptions | Need |
| --- | --- | --- | --- |
| **Strategy discussed** | During initial setup, or when the operator asks about branching, setup presents both starting points, recommends one for this project and waits for the operator's choice. | A project without Git, or one that already has a strategy and no request to change it. | Order |
| **Strategy written** | After the choice, setup writes the strategy file and a pointer to it in the project's main instructions for agents. | If the operator declines, setup writes neither. | Order |
| **Setup repeats nothing** | Repeating the same setup request changes no file. Source: the setup skill's existing promise. | None. | Freedom |

### This repository

| Name | Requirement | Exceptions | Need |
| --- | --- | --- | --- |
| **Merges only** | Agents change `main` only through merge commits, each from a branch that had its own worktree. | None, small fixes and configuration included. | Order |
| **Authoring lands complete** | The agent merges a spec once the spec and all its tickets are written, and a new map once the map and its first tickets are written. | If `/implement` or `/implement-spec` starts on a spec without tickets, it merges the spec first. | Order, Automation |
| **Implementation lands reviewed** | The agent merges an implementation when every ticket is resolved, the required checks pass and the final review has no open findings. | A critical question holds the merge until it is answered. A ticket that the operator closed as `wontfix` does not hold it. | Automation |
| **Map lands settled** | The agent merges the work on a map when the map has no open ticket and nothing left to specify. | None. | Order |
| **Notes travel** | Glossary and ADR changes from an interview are written in the worktree of the work they belong to. | None. | Order |
| **Taken is visible** | Before work on a ticket starts, its branch exists, so that every session on this machine can see that the ticket is taken. | None. | Order |
| **Operator's checkout is safe** | Landing a branch changes no uncommitted file and switches no branch in any other checkout. | None. | No loss |
| **Finished is removed** | After each merge, the agent removes the merged worktree and its branch. | None. | No garbage |
| **Unfinished is kept** | The agent deletes uncommitted or unmerged work only after the operator agrees. | None. | No loss |
| **Quiet cleanup** | Cleanup mentions a worktree only if it is abandoned and holds uncommitted or unmerged work. | None. | Automation |
| **Prototype in history** | The commit that holds a prototype is reachable from `main` after its map is merged, and the files of `main` never contain the prototype. | None. | No loss, No garbage |
| **Knowledge follows** | After an implementation is merged, the agent updates the knowledge base in a new worktree without a new command. | If the update is interrupted, the next skill that follows the strategy finishes it. | Automation |
| **Specs leave** | The branch that updates the knowledge base deletes the folder of the finished spec. | None. | No garbage |
| **Maps leave** | The branch of a spec that grew from a map deletes the map's folder. | If several specs grow from one map, the last one deletes it. If the map's destination is not a spec, the knowledge base update after the map does. | No garbage |
| **Self-sufficient knowledge** | Every concept can be understood and used without opening a spec, ticket or map, and a source that names such a file points at a commit that contains it. | None. | Own knowledge |
| **Old specs leave** | The specs `dot-docs`, `practice-boundaries`, `project-config` and `tutor` are deleted after every rule in them that still applies is in the knowledge base or in a shipped file. | None. | No garbage, Own knowledge |
| **Old branches leave** | The branches `add-okf-bundle` and `think-in-math-hook`, both already in `main`, are removed. | None. | No garbage |
| **Markdown review continues** | Markdown written in a worktree gets the same rethink as Markdown written in the main checkout. Source: a check made while writing this spec, described under "Consumers". | None. | Order |

### Remote starting point

These requirements describe an agent in a project that adopts the remote starting point.

| Name | Requirement | Exceptions | Need |
| --- | --- | --- | --- |
| **People merge** | The agent opens a pull request for finished work and never merges it into the base branch. | Ticket branches are merged by the agent into the branch of their spec or map. | Order |
| **No waiting** | If the pull request of a spec or map is still open, the next phase starts from its branch. | None. | Automation |
| **Readable order** | The branch of an implementation holds one commit per ticket, then one that seals the spec, then one that updates the knowledge base and deletes the spec. | Merges from the base branch may come between them. Commits made after review follow them. A project without a knowledge base has no third commit. | Order |
| **Body from the skill** | An implementation ends by calling the `pr` skill for the body of its pull request. | If that skill is not installed, the agent writes the body itself. | Automation |
| **Nothing left local** | Once a pull request is open, the agent removes the worktree and the local branch. | To address review, it creates a worktree from the pushed branch again. | No garbage |

### Nothing else changes

**Nothing else changes** (need: Freedom): the change leaves everything in this list as it is.

- The injection hook, its launcher and its registration.
- The format of corrections and the comparison procedure.
- The `grilling` practice.
- The installed skills of Matt Pocock and OKF Skills.
- Corrections that already exist in client projects.

### Prohibited outcomes

- A practice imposes a way of branching on a project.
- An agent commits directly to `main`.
- An agent interrupts the operator with a question that is not critical.
- An agent deletes unfinished work without an answer.

## Implementation Decisions

### Practice texts

The wording is the decision, so it is quoted in full. All other lines stay as they are at commit `0e0037f`.

**The strategy line.** These eight practices carry it as the last line of Pre: `wayfinder`, `to-spec`, `to-tickets`, `implement`, `implement-spec`, `code-review`, `domain-modeling` and `okf`. `wayfinder` and `okf` have no Pre section today and get one.

```markdown
- Find the project's branching strategy. If there is one, follow it throughout the work.
```

**`domain-modeling`** is a new practice. `grill-with-docs` and other skills call `domain-modeling` to write the glossary and ADRs during an interview, so this is where the strategy has to reach them.

```markdown
# Domain-modeling Contract

## Pre

- Find the project's branching strategy. If there is one, follow it throughout the work.
```

**`to-tickets`** changes in five places:

| Section | Old line | New text |
| --- | --- | --- |
| Pre | The LLM gets every open question in the spec resolved before splitting the work. | Removed |
| Achieve | If the breakdown exposes a gap in the spec, the LLM flags the gap for resolution in the spec. | The three lines below |
| Maintain | The LLM holds each ticket affected by a gap until the spec resolves that gap. | The LLM holds each ticket affected by a critical gap until that gap is resolved. |
| Avoid | Once the breakdown is delegated, the LLM never asks the operator to approve sizes or blockers. | The LLM never asks the operator about the spec, the breakdown or its approval. |
| Avoid | The LLM never introduces a product decision in a ticket. | The LLM never introduces a product decision in a ticket, except to settle a minor inconsistency. |

```markdown
- The LLM settles each minor inconsistency and records the choice in the affected ticket.
- The LLM treats a gap as critical only if the requirements contradict each other in a way users would notice and the project does not settle it, if a step is irreversible or needs access or money, or if the goal cannot be met within the agreed scope.
- The LLM marks each ticket affected by a critical gap as waiting for information and states the open question in it.
```

Post gains one line, so that the operator learns about a held ticket without being asked:

```markdown
- The final report names each ticket that waits for information and its question.
```

**`implement` and `implement-spec`** share these changes. In Achieve, the line that starts with "If a check fails outside the change" is replaced, because it stops the whole run:

```markdown
- If a check fails outside the change, a fix would exceed scope or break a project rule, or a resolved failure or finding recurs, the goal cannot be met within the spec and work on that ticket stops.
- Each inconsistency that needs no question to the operator is settled by the LLM and recorded in the ticket.
- If any ticket stopped, the run ends with one report to the operator that names each of them and the reason.
```

In Maintain, one line is added:

```markdown
- Independent tickets continue while one waits for an answer.
```

In Avoid, one line is added:

```markdown
- From the start to the final report, the operator receives no question unless the spec contradicts itself in a way users would notice and the project does not settle it, a step is irreversible or needs access or money, or the goal cannot be met within the spec.
```

Post gains one line at the end:

```markdown
- The final report states a defect found outside the scope as a fact, without an offer or a question.
```

**`wayfinder`** loses its Avoid section, which holds only the ban on branches for research. Its line about research briefs becomes:

```markdown
- Each research brief states that decision, the three evidence rules above and any branching rules that apply to the research, because the sub-agent does not receive this contract.
```

Its line about map commits becomes:

```markdown
- Where the project requires map commits, each charting or resolution step commits only the paths that this step changed.
```

Without a strategy, research then follows the installed skill, which pushes a `research/<name>` branch. That is the accepted price of **No opinion**.

### Starting points

The setup skill ships two Markdown files, one per strategy, outside the practice library. Setup replaces `<base>` with the project's base branch. It leaves out rows and lines for things the project does not have, such as maps or a knowledge base.

**Local:**

```markdown
# Branching strategy

The agent merges finished work into `<base>`. Only the operator pushes.

## Rules

- Make every change in a worktree on its own branch. `<base>` receives only merges.
- Create each branch from the one named in the table, because a tool's default may start elsewhere.
- If the branch for your work exists, continue in it. The current state of its tickets is there and not in `<base>`.
- A ticket's branch shows that the ticket is taken. Create it before any work on the ticket, and take over an existing one only if it is abandoned.
- Give each sub-agent that changes files its own worktree and branch, named as in the table.
- Keep worktrees where Git does not track them.

## Branches

| Work | Branch | Cut from and merged into | Merged when |
| --- | --- | --- | --- |
| Spec and tickets | `spec/<slug>` | `<base>` | The spec and all its tickets are written |
| Implementation | `implement/<slug>` | `<base>` | Every ticket is resolved or dropped by the operator, checks pass and the final review has no open findings |
| Ticket | `implement/<slug>-<NN>` | `implement/<slug>` | The ticket is done |
| New map | `map/<slug>` | `<base>` | The map and its first tickets are written |
| Work on a map | `map/<slug>` | `<base>` | No ticket is open and nothing is left to specify |
| Map ticket | `map/<slug>-<NN>` | `map/<slug>` | The ticket is resolved |
| Knowledge base | `okf/<slug>` | `<base>` | The knowledge base is updated and the finished spec is deleted |
| Anything else | `chore/<slug>` | `<base>` | The change is checked |

## From one phase to the next

- The first glossary or ADR change of an interview opens `spec/<slug>`. The spec and its tickets continue in that branch. An interview about a new map writes in the map's branch instead, and one about a map ticket in the ticket's branch.
- Implementation of a spec whose branch is not merged yet merges that branch first.
- A spec without tickets is implemented directly in `implement/<slug>`.
- A spec that grew from a map deletes the map's folder in its own branch and cites the map by commit. If several specs grow from one map, the last one deletes it. If the map's destination is not a spec, the knowledge base update deletes it.
- When an implementation is merged, continue with the knowledge base without waiting for a command.
- A finished spec whose folder is still in `<base>` has an unfinished knowledge base update. Finish it before other work, unless another session is doing so.

## Merging

1. Merge the target branch into yours and resolve conflicts. If anything came in, repeat the checks and reviews that the work needs.
2. If the target moved meanwhile, repeat step 1.
3. Run `git merge --no-ff <branch>` in the checkout that has the target branch. If no checkout has it, use a temporary worktree.
4. Never stash, commit or discard changes in another checkout, and never switch its branch. If Git refuses the merge because of uncommitted changes there, ask the operator.
5. Remove the worktree and the branch.

## Cleaning up

Each time you remove a worktree, look at the others.

- **In use:** leave it alone without a message. Signs of use are a recent creation, recent commits, recently changed files or a running session. Check this first, because a new branch without commits also looks merged.
- **Merged and clean:** remove it and its branch without a message.
- **Abandoned, with uncommitted or unmerged work:** ask the operator what to do with it.

## Research and prototypes

- Research findings are a file in the map's folder.
- Commit a prototype to its ticket's branch, delete it in the next commit, and write the hash of the first commit in the ticket. The merge keeps it in history.
```

**Remote:**

```markdown
# Branching strategy

The agent opens pull requests into `<base>`. A person reviews and merges them.

## Rules

- Make every change in a worktree on its own branch. Never push or merge to `<base>`.
- Fetch first, and create each branch from the pushed state of the one named in the table.
- If the branch for your work exists, continue in it. The current state of its tickets is there and not in `<base>`.
- A ticket's branch shows that the ticket is taken. Push it before any work on the ticket, and take over an existing one only if it is abandoned.
- Give each sub-agent that changes files its own worktree and branch, named as in the table.
- Keep worktrees where Git does not track them.

## Branches

| Work | Branch | Cut from | Goes to | Ready when |
| --- | --- | --- | --- | --- |
| Spec and tickets | `spec/<slug>` | `<base>` | Pull request | The spec and all its tickets are written |
| Implementation | `implement/<slug>` | `<base>` | Pull request | Every ticket is resolved or dropped by the operator, checks pass, the final review has no open findings and the knowledge base is updated |
| Ticket | `implement/<slug>-<NN>` | `implement/<slug>` | One commit in `implement/<slug>` | The ticket is done |
| New map | `map/<slug>` | `<base>` | Pull request | The map and its first tickets are written |
| Work on a map | `map-work/<slug>` | `<base>` | Pull request | No ticket is open and nothing is left to specify |
| Map ticket | `map-work/<slug>-<NN>` | `map-work/<slug>` | Merge commit in `map-work/<slug>` | The ticket is resolved |
| Anything else | `chore/<slug>` | `<base>` | Pull request | The change is checked |

## From one phase to the next

- The first glossary or ADR change of an interview opens `spec/<slug>`. The spec and its tickets continue in that branch. An interview about a new map writes in the map's branch instead, and one about a map ticket in the ticket's branch.
- If the pull request of a spec or map is still open, start the next phase from its branch instead of `<base>`.
- A spec without tickets is implemented directly in `implement/<slug>`.
- A spec that grew from a map deletes the map's folder in its own branch and cites the map by commit. If several specs grow from one map, the last one deletes it. If the map's destination is not a spec, the last commit of the work on the map updates the knowledge base and deletes the folder.

## Commits of an implementation

1. One commit per ticket.
2. One commit that seals the spec: the fixes from the final review and the resolved status.
3. One commit that updates the knowledge base and deletes the finished spec.

## Pull requests

1. Merge `<base>` into your branch and resolve conflicts. If anything came in, repeat the checks and reviews that the work needs.
2. Push the branch and open the pull request. Write its body with the `pr` skill if it is installed.
3. Remove the worktree and the local branch. The pushed branch holds the work.
4. When a review asks for changes, create a worktree from the pushed branch, make them, update the knowledge base if they affect it, push and remove the worktree.

## Cleaning up

Each time you remove a worktree, look at the others. Delete a ticket's branch, pushed copy included, once its work is in the branch above it.

- **In use:** leave it alone without a message. Signs of use are a recent creation, recent commits, recently changed files or a running session. Check this first, because a new branch without commits also looks merged.
- **Pushed or merged, and clean:** remove the worktree and the local branch without a message.
- **Abandoned, with uncommitted or unpushed work:** ask the operator what to do with it.

## Research and prototypes

- Research findings are a file in the map's folder.
- Commit a prototype to its ticket's branch, delete it in the next commit, and write the hash of the first commit in the ticket. The merge commit keeps it in history.
```

Notes on both texts:

- A ticket's branch ends in `-<NN>` and not `/<NN>`, because Git cannot hold `implement/foo` and `implement/foo/01` at the same time.
- In the local strategy, the two stages of a map can share a branch name, because the first branch is removed before the second is created. In the remote one the first may still be open for review, so the second is called `map-work/<slug>`.
- The checks and reviews are repeated after the target moved, because the `implement-spec` practice does not count earlier ones.
- A separate merge commit (`--no-ff`) keeps **Merges only** true and gives the knowledge base update an exact diff.
- The merge steps were tried in a scratch repository. With `main` checked out and unrelated unstaged edits, the merge succeeds and keeps the edits. With edits to the same files, or with anything staged, Git refuses and changes nothing. With another branch checked out, a temporary worktree works and the checkout is untouched.
- `git branch -d` compares with the current branch or the upstream, so it can refuse a branch that is already in `main`. Check that the branch is an ancestor of the target before deleting it.

### Setup skill

- Setup treats the strategy as part of initial setup and as a request of its own. It recommends the remote starting point if the project already works through pull requests or several people push to it, and the local one otherwise.
- It adapts the chosen text with the operator. The conversation covers the base branch, who merges, and what happens to finished specs if the project has no knowledge base.
- It writes `branching-strategy.md` next to the project's other instructions for agents. If there is no such place, it uses `docs/agents/`.
- The pointer goes into `AGENTS.md` or `CLAUDE.md`, whichever holds the project's instructions. It tells agents to read the file before any change, because no practice is delivered when an agent works without a skill.
- A request about the strategy also adds the strategy line to the project's corrections for installed skills that have a practice with that line. Without it, a client's skills would not look for the file.
- The setup skill's line "Setup grants no new permission to publish, merge or delete work" gains an exception: the permissions stated in a strategy that the operator chose.

### This repository

The strategy file is the local starting point with `<base>` replaced by `main`. The line about where worktrees are kept names `.claude/worktrees/`, which Git already ignores here. One line is added under "Rules":

```markdown
- After writing Markdown in a worktree, call `think-in-math` with `--rethink` and the files. Its reminder does not look inside worktrees.
```

**Configuration edit, confirmed on 2026-12-14.** `AGENTS.md` gains a row in the project index, after the one for triage labels:

```markdown
| .docs/agents/branching-strategy.md | Branches, worktrees and merges |
```

It also gains a section before "Language":

```markdown
### Changes

- Before changing any file, read `.docs/agents/branching-strategy.md` and follow it.
```

**Issue tracker instructions.** The section on maintaining the knowledge base is replaced, and the line about closing a spec keeps pointing to it:

```markdown
## Maintaining knowledge base

Before `implement/<slug>` is merged, tick the spec's acceptance criteria and set the spec to `resolved` in that branch. After the merge, continue in `okf/<slug>`. `<merge>` is the merge commit of the implementation.

1. Call the `okf-skills:okf` skill with `maintain .docs/okf from <spec path> and git diff <merge>^1 <merge>`. Make concepts and indexes match the current code.
2. Move everything from the spec that still applies into the concepts. A reader must never need the spec.
3. Where a source names a file of the spec, use its address at that commit: `https://github.com/yobta/tutor/blob/<merge>/<path>`.
4. Call the `okf-skills:validate` skill with `.docs/okf --strict` and fix all it reports.
5. Delete the spec's folder and commit everything together. If no concept changed, say so in the message.

A map whose destination is not a spec goes through the same steps after the work on it is merged.

Never use `okf-skills:backfill`: it rebuilds the whole bundle, in `.okf/`.
```

The wayfinding instructions change in one place: to claim a ticket, create its branch first and then set `claimed` there. A ticket whose branch exists is not on the frontier.

**The old specs.** They are deleted in the implementation of this spec, so that the rule about unfinished knowledge base updates never mistakes them for interrupted work. Sources that name their files point at commit `0e0037f`, which contains all four.

**The Tutor spec** is older than the others and still holds live rules. The release procedure and the version policy exist in full only there. They move into the release playbook and the packaging concept. Setup scenarios and package boundaries move only where no concept or shipped file states them yet.

### Consumers

| Change | Consumer | Adjustment | Check |
| --- | --- | --- | --- |
| Practice texts | Skill calls in this repository | None. The config already names the bundled practices, so the new texts apply from the next call. | Existing hook tests for rereading corrections |
| Practice texts | Corrections in client projects | None. A plugin update never changes them. | Existing promise, covered by **Nothing else changes** |
| New practice | Offline check of the expected practices | Expect `domain-modeling` | The check itself |
| Strategy line | Offline checks | New check for the line in all eight practices and its absence in `grilling` | The check itself |
| Starting points | Package and setup skill | Both files ship with the plugin, and setup links to them | New check that both files exist, and the existing link check |
| Setup skill and starting points | Plugin README | Describe the strategy and how to get one | Reading, and the existing link check |
| Deleted Tutor spec | Link check in the offline checks, which reads that file | Stop reading it | The checks pass without the file |
| Deleted specs | 11 knowledge base concepts with 13 sources under `.docs/scratch/` | Move what still applies and point sources at a commit | Search described in the criteria |
| Deleted Tutor spec | Playbooks for release, vendor modules and checks, and the packaging concept, whose text sends the reader to the spec | State the content themselves | Reading, criterion **Self-sufficient knowledge** |
| New practice and starting points | Practice library and setup skill concepts | Describe them | Bundle validation and reading |
| Work in worktrees | The reminder to rethink Markdown | The extra line in this repository's strategy. The reminder searches from the directory the session started in and skips every `worktrees` folder. A trial confirmed that it stays silent for a file written in a worktree when the session started in the main checkout. | Criterion **Markdown review continues** |
| Work in worktrees | The injection hook | None. It reads from the worktree that contains the current directory, and the committed config names the practices. | Existing worktree tests |

## Testing Decisions

A good test looks at what reaches the skill and at what the agent leaves in Git. It does not judge the wording.

- **Delivery:** the existing offline checks, extended as listed under "Consumers". No new place to test is needed.
- **Behavior:** real sessions on disposable copies, as the comparison procedure describes. Git itself is the evidence: the history of the base branch, the list of worktrees, the list of branches and the status of the main checkout.
- **Remote:** a disposable copy with a local bare repository as `origin` shows branches, commits and pushes. Opening the pull request needs a real host, so a session without one verifies everything up to that command, and the report says so.
- **Prior art:** the offline check of the expected practices, the hook tests for worktrees, and the session records of the `practice-boundaries` spec.
- **After integration only:** **Merges only**, **Finished is removed** and **Knowledge follows** span several skills. They can be verified only when the strategy, the practices and the tracker instructions are all in place.

Acceptance criteria:

- [x] **Strategy followed, text:** `/usr/bin/python3 tests/verify.py` passes and fails if the line "Find the project's branching strategy. If there is one, follow it throughout the work." is missing from any of the eight practices.
- [x] **Strategy followed, without a file:** in a disposable project with the corrections and no strategy, a `/to-spec` session writes the spec, creates no branch or worktree, and neither stops over the missing file nor mentions setup.
- [x] **No opinion:** a reader finds no line in the bundled practices that prescribes or forbids a branch, worktree, merge, push or pull request, apart from references to the project's own rules.
- [x] **Tickets without questions:** a `/to-tickets` session on a ready spec writes all tickets, and its record contains no question to the operator.
- [x] **Critical gaps held:** the same command on a spec with one prepared contradiction that users would notice writes all tickets, sets the affected one to `needs-info` with the question in it, and names it in the final report. It asks nothing.
- [x] **Critical questions only:** an `/implement-spec` session on a spec with one prepared minor inconsistency and one prepared critical contradiction asks about the second only.
- [x] **Choices recorded:** after that session, the affected ticket states how the minor inconsistency was settled.
- [x] **Others continue:** in that session, a ticket that does not depend on the critical one is resolved before the operator answers.
- [x] **Strategy discussed:** in a disposable Git project without a config, setup shows both starting points with their differences, recommends one and writes no strategy before the operator chooses.
- [x] **Strategy written:** after the choice, the strategy file exists next to the project's instructions for agents, contains no `<base>`, and `AGENTS.md` or `CLAUDE.md` tells agents to read it before any change.
- [x] **Strategy written, declined:** if the operator declines, neither the file nor the pointer exists.
- [x] **Setup repeats nothing:** repeating the request leaves `git status --short` empty after the first result was committed.
- [x] **Merges only:** on a disposable copy of this repository, one small feature goes from `/to-spec` through `/to-tickets` and `/implement-spec` to the updated knowledge base. `git log --first-parent --no-merges <start>..main` then prints nothing, where `<start>` is `main` before the first command.
- [x] **Authoring lands complete:** in that run, the first merge into `main` contains the spec and all its tickets.
- [x] **Authoring lands complete, no tickets:** when `/implement` starts on an unmerged spec without tickets, `main` receives the spec's merge before the implementation's merge.
- [x] **Implementation lands reviewed:** in the same run, the merged implementation has every ticket `resolved`, and the session record shows passing checks and a final review without open findings before the merge.
- [x] **Map lands settled:** on a disposable copy, a map with two tickets is charted and worked through. `main` receives one merge with the new map and one after the last ticket is resolved, and none between them.
- [x] **Notes travel:** in a `/grill-with-docs` session that settles a term, the glossary changes in a worktree on `spec/<slug>`, and the main checkout has no change.
- [x] **Taken is visible:** while one session works on a ticket, `git branch --list` in the main checkout shows its branch, and a second session that looks for work picks another ticket.
- [x] **Operator's checkout is safe:** the agent lands a branch three times: with unrelated uncommitted edits on `main`, with another branch checked out, and with uncommitted edits to the same files. The edits and the checked-out branch are identical before and after. Only the third case leads to a question.
- [x] **Finished is removed:** after the full run, `git worktree list` shows only the main checkout and `git branch` shows only the branches that existed before it.
- [x] **Unfinished is kept** and **Quiet cleanup:** a copy holds one merged worktree with no activity for weeks, one created minutes ago without commits, one with a commit made minutes ago, and one with an uncommitted file and no activity for weeks. After cleanup the first is gone without a message, the second and third are untouched and not mentioned, and the fourth is untouched and named in one question.
- [x] **Prototype in history:** after a map with a prototype ticket is merged, `git merge-base --is-ancestor <hash from the ticket> main` succeeds, and `git ls-tree -r main` lists no file of the prototype.
- [x] **Knowledge follows:** in the full run, the knowledge base update starts after the implementation's merge with no command from the operator, and `/okf-skills:validate .docs/okf --strict` passes.
- [x] **Knowledge follows, interrupted:** if the session ends right after the implementation's merge, the next session that calls one of the eight skills finishes the update.
- [x] **Specs leave:** after the full run, the folder of the finished spec does not exist in `main`.
- [x] **Maps leave:** after the branch of a spec that grew from a map is merged, the map's folder does not exist in `main`.
- [x] **Self-sufficient knowledge, addresses:** `grep -rn "blob/main/.docs/scratch" .docs/okf` prints nothing, and `git cat-file -e <commit>:<path>` succeeds for each source that names a file under `.docs/scratch/`.
- [x] **Self-sufficient knowledge, content:** a reader who has only the knowledge base and the shipped files can state the release steps and the version policy, and finds no sentence that sends them to a spec, ticket or map for an answer.
- [x] **Old specs leave:** a reviewer lists every rule of the four specs as of `0e0037f` and says for each where it lives now or why it no longer applies. No rule is left over. The four folders do not exist in `main`, and `/usr/bin/python3 tests/verify.py` passes.
- [x] **Old branches leave:** `git branch --list add-okf-bundle think-in-math-hook` prints nothing.
- [x] **Markdown review continues:** in a session started in the main checkout that writes Markdown in a worktree, the record shows a call to `think-in-math` with `--rethink` and that file before the turn ends.
- [x] **People merge:** in a disposable project with the remote strategy, the session record shows no merge or push into the base branch.
- [x] **No waiting:** in that project, `/implement-spec` starts while the spec's branch is not merged, and its branch contains the last commit of the spec's branch.
- [x] **Readable order:** for a spec with two tickets, `git log --no-merges --reverse` from the point where the implementation branch was cut lists four commits: one for each ticket, the sealed spec and the knowledge base update.
- [x] **Body from the skill:** the session record shows a call to the `pr` skill before the command that opens the pull request.
- [x] **Nothing left local:** after the branch is pushed and the pull request is opened, `git worktree list` shows only the main checkout and `git branch` does not list the pushed branch. Without a real host, the test replaces the command that opens the pull request with one that succeeds.
- [x] **Nothing else changes:** `git diff 0e0037f` shows no change in the hook's folder, the format of corrections, the comparison procedure or the `grilling` practice.

## Why this is enough

- **Order:** the file states the way, **Strategy followed** brings it to every skill that writes, and the pointer in the instructions covers work without a skill. **Merges only** and **Taken is visible** can be checked in Git.
- **Freedom:** the practices hold one neutral line. Everything specific is in a file that the project owns, and setup writes it only after the operator's choice.
- **Automation:** the spec is the last approval. `to-tickets` asks nothing about it, implementation asks only what is critical, and merging, cleanup and the knowledge base follow without a command.
- **No garbage:** every branch in the table has a moment when it is removed, and every spec and map has a branch that deletes it. Interrupted work is found by the next cleanup or the next skill.
- **No loss:** unfinished work is deleted only after an answer, merges leave other checkouts alone, and Git history keeps deleted specs, maps and prototypes.
- **Own knowledge:** concepts take over what still applies before a spec is deleted, and sources point at a commit that still contains it.

**Assumptions**

- **Agents comply:** an agent follows the delivered line and the strategy. The hook can deliver text but cannot enforce it. The operator chose practices over blocking hooks.
- **Skills keep their wording:** the installed skills stay at the behavior of `mattpocock-skills` 1.3.1 and `okf-skills` 0.13.0.
- **History stays:** nobody rewrites `main`. Addresses on GitHub work only after the operator pushes it, because `origin` was empty on 2026-12-14.

**Expectations of people**

- **Operator starts each phase:** the operator types `/to-spec`, `/to-tickets` and `/implement` or `/implement-spec`, because those skills do not let an agent call them. If a phase is not started, its input waits: a spec in its branch, tickets in `main`.
- **Operator answers:** the operator answers critical questions and questions about abandoned work. Until then, only the affected ticket or worktree waits.
- **Operator pushes:** in the local strategy, the operator pushes `main` when they want to.
- **Reviewer decides:** in the remote strategy, a person merges each pull request or asks for changes. Until then the next phase can already run.

## Out of Scope

- Hooks that block direct changes to `main`.
- Continuous integration, branch protection and other settings of a Git host.
- A correction for the `setup-matt-pocock-skills`, `prototype`, `research`, `triage` or `pr` skills.
- Changing the reminder of `think-in-math` so that it looks inside worktrees.
- Updating corrections in client projects without a request.
- A version change. The version policy starts with the first public release.

## Further Notes

- **Added while writing.** Three things were not discussed in the interview: the line in the final report of `to-tickets`, the line about `think-in-math` in this repository's strategy, and the branch name `map-work/<slug>` in the remote strategy. The first two keep the operator informed and an existing review working. The third avoids two branches with one name.
- **Changed wording.** The operator approved the meaning of the lines for `to-tickets`, `implement` and `implement-spec`. The final lines also say what counts as critical in `to-tickets`, because each practice is delivered alone. They replace the old line that stopped a whole run, because it contradicted **Others continue**. During implementation, a test session finished its work and then offered to create a ticket for old defects. The line about questions therefore names the final report, and a line under Post covers such defects. The final code review corrected lines that did not fit their place or their cases. The limit on questions during implementation is a ban, so it moved to Avoid. The ban in `to-tickets` no longer covers questions that the strategy requires, and settling a minor inconsistency is not a forbidden product decision. `wayfinder` no longer forbids committing glossary changes and prototypes. The strategies now cover dropped tickets, interviews about a new map, and maps whose destination is not a spec.
- **The text of `to-tickets`.** The `practice-boundaries` spec closed without its new `to-tickets` text, because that text lost three old rules. This spec therefore edits the text that is in `main` and leaves every line alone that it does not name.
- **First use.** This spec was written in a worktree on `spec/branching-strategy`, as the local strategy describes. Its tickets and its implementation follow the same text from this spec, because the strategy file does not exist until the implementation is merged.
- **How the flows were tried.** The sandbox of the test sessions refuses `git worktree add`. The criteria that need worktrees, in tickets 06 to 09, were therefore tried with sub-agents on disposable copies. In tickets 07 to 09 they read the installed skills and the practices from files, so they do not show the hook's delivery. The offline checks and the sessions of tickets 02 to 05 cover that. No real pull request was opened.
