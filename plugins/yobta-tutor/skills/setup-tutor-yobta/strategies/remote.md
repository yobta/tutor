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
