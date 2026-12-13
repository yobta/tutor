# Issue tracker: Local Markdown

Issues and specs for this repo live as markdown files in `.docs/scratch/`.

## Conventions

- Specs dir: `.docs/scratch/spec/<feature-slug>/spec.md`
- One feature per directory
- Spec tickets: `.docs/scratch/spec/<feature-slug>/issues/<NN>-<slug>.md`, numbered from `01`
- One file per ticket, never a single combined tickets file
- Triage state is recorded as a `Status:` (see `triage-labels.md` for the role strings)
- Comments and conversation history append to the bottom of the file under a `## Comments` heading

## When a skill says "publish to the issue tracker"

Create a new file under `.docs/scratch/spec/<feature-slug>/` (creating the directory if needed).

## When a skill says "fetch the relevant ticket"

Read the file at the referenced path. The user will normally pass the path or the issue number directly.

## Wayfinding operations

- Maps dir: `.docs/scratch/wayfinder/<problem-slug>/` (the Notes / Decisions-so-far / Fog body)
- Map tickets: `.docs/scratch/wayfinder/<problem-slug>/problems/NN-<slug>.md`, numbered from `01`, with the question in the body. A `Type:` line records the ticket type (`research`/`prototype`/`grilling`/`task`); a `Status:` line records `claimed`/`resolved`.
- **Blocking**: a `Blocked by: NN, NN` line near the top. A ticket is unblocked when every file it lists is `resolved`.
- **Frontier**: scan `.docs/scratch/<effort>/issues/` for files that are open, unblocked, and unclaimed; first by number wins.
- **Claim**: set `Status: claimed` and save before any work.
- **Resolve**: append the answer under an `## Answer` heading, set `Status: resolved`, then append a context pointer (gist + link) to the map's Decisions-so-far in `map.md`.
