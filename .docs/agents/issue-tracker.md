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
- **Frontier**: tickets without a branch that are neither `claimed` nor `resolved` and whose blockers are all `resolved`, lowest number first
- **Claim**: before any work, create the ticket's branch, then set `claimed` there
- **Resolve**: write `## Answer`, set `resolved`, then add the gist and ticket link under "Decisions so far" in `map.md`
- **Rule out of scope**: set `resolved`, then add the gist, reason and ticket link under "Out of scope" in `map.md` instead

## Maintaining knowledge base

Before `implement/<slug>` is merged, tick the spec's acceptance criteria and set the spec to `resolved` in that branch. After the merge, continue in `okf/<slug>`. `<merge>` is the merge commit of the implementation.

1. Call the `okf-skills:okf` skill with `maintain .docs/okf from <spec path> and git diff <merge>^1 <merge>`. Make concepts and indexes match the current code.
2. Move everything from the spec that still applies into the concepts. A reader must never need the spec.
3. Where a source names a file of the spec, use its address at that commit: `https://github.com/yobta/tutor/blob/<merge>/<path>`.
4. Call the `okf-skills:validate` skill with `.docs/okf --strict` and fix all it reports.
5. Delete the spec's folder and commit everything together. If no concept changed, say so in the message.

A map whose destination is not a spec goes through the same steps after the work on it is merged.

Never use `okf-skills:backfill`: it rebuilds the whole bundle, in `.okf/`.
