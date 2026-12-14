# Branching strategy

The agent merges finished work into `main`. Only the operator pushes.

## Rules

- Make every change in a worktree on its own branch. `main` receives only merges.
- Create each branch from the one named in the table, because a tool's default may start elsewhere.
- If the branch for your work exists, continue in it. The current state of its tickets is there and not in `main`.
- A ticket's branch shows that the ticket is taken. Create it before any work on the ticket, and take over an existing one only if it is abandoned.
- Give each sub-agent that changes files its own worktree and branch, named as in the table.
- Keep worktrees in `.claude/worktrees/`, which Git ignores.
- After writing Markdown in a worktree, call `think-in-math` with `--rethink` and the files. Its reminder does not look inside worktrees.

## Branches

| Work | Branch | Cut from and merged into | Merged when |
| --- | --- | --- | --- |
| Spec and tickets | `spec/<slug>` | `main` | The spec and all its tickets are written |
| Implementation | `implement/<slug>` | `main` | Every ticket is resolved or dropped by the operator, checks pass and the final review has no open findings |
| Ticket | `implement/<slug>-<NN>` | `implement/<slug>` | The ticket is done |
| New map | `map/<slug>` | `main` | The map and its first tickets are written |
| Work on a map | `map/<slug>` | `main` | No ticket is open and nothing is left to specify |
| Map ticket | `map/<slug>-<NN>` | `map/<slug>` | The ticket is resolved |
| Knowledge base | `okf/<slug>` | `main` | The knowledge base is updated and the finished spec is deleted |
| Anything else | `chore/<slug>` | `main` | The change is checked |

## From one phase to the next

- The first glossary or ADR change of an interview opens `spec/<slug>`. The spec and its tickets continue in that branch. An interview about a new map writes in the map's branch instead, and one about a map ticket in the ticket's branch.
- Implementation of a spec whose branch is not merged yet merges that branch first.
- A spec without tickets is implemented directly in `implement/<slug>`.
- A spec that grew from a map deletes the map's folder in its own branch and cites the map by commit. If several specs grow from one map, the last one deletes it. If the map's destination is not a spec, the knowledge base update deletes it.
- When an implementation is merged, continue with the knowledge base without waiting for a command.
- A finished spec whose folder is still in `main` has an unfinished knowledge base update. Finish it before other work, unless another session is doing so.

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
