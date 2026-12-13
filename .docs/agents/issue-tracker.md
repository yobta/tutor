# Issue tracker

Local markdown files in `.docs/scratch/`.

## Specs

- **Spec**: `.docs/scratch/spec/<feature-slug>/spec.md`
- **Ticket**: `.docs/scratch/spec/<feature-slug>/issues/<NN>-<slug>.md`, one file each, from `01`
- **Status**: a `Status:` line near the top with a [triage label](triage-labels.md), or `resolved` when done
- **Comments**: append under `## Comments`
- **Resolve a ticket**: tick each acceptance criterion whose check passed, then set `resolved` once all are ticked. Note any unmet criterion under `## Comments`
- **"Publish to the issue tracker"**: create the file at its path above
- **"Fetch the relevant ticket"**: read the given path or number
- **Close a spec**: follow [Maintaining knowledge base](#maintaining-knowledge-base)

## Wayfinding operations

Paths are relative to `.docs/scratch/wayfinder/<problem-slug>/`.

- **Map**: `map.md`
- **Ticket**: `problems/<NN>-<slug>.md`, from `01`, with the question as its body. Lines near the top:
  - `Type:` `research`, `prototype`, `grilling` or `task`
  - `Status:` `claimed` or `resolved`
  - `Blocked by: NN, NN`
- **Frontier**: tickets neither `claimed` nor `resolved` whose blockers are all `resolved`, lowest number first
- **Claim**: set `claimed` before any work
- **Resolve**: write `## Answer`, set `resolved`, then add the gist and ticket link under "Decisions so far" in `map.md`
- **Rule out of scope**: set `resolved`, then add the gist, reason and ticket link under "Out of scope" in `map.md` instead

## Maintaining knowledge base

Once a spec's tickets are `resolved` and its code is reviewed, close it in one commit:

1. Stage the spec's changes, new files included.
2. Find `<base>`, the commit the work started from: `git merge-base main HEAD` if the branch holds only this spec.
3. Call the `okf-skills:okf` skill with `maintain .docs/okf from <spec path> and git diff --cached <base>`. Make concepts and indexes match the current code.
4. Call the `okf-skills:validate` skill with `.docs/okf --strict` and fix all it reports.
5. Tick the spec's acceptance criteria, set it to `resolved` and commit everything together. If no concept changed, say so in the message.

Never use `okf-skills:backfill`: it rebuilds the whole bundle, in `.okf/`.
