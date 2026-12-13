# Issue tracker: Local Markdown

Issues and specs for this repo live as markdown files in `.docs/scratch/`.

## Conventions

- One feature per directory: `.docs/scratch/spec/<feature-slug>/`
- The spec is `.docs/scratch/spec/<feature-slug>/spec.md`
- Spec tickets are one file each at `.docs/scratch/spec/<feature-slug>/issues/<NN>-<slug>.md`, numbered from `01`, never a single combined tickets file
- Triage state is recorded as a `Status:` line near the top of each issue file (see `triage-labels.md` for the role strings)
- When a spec ticket is done, set its `Status:` line to `resolved`
- Comments and conversation history append to the bottom of the file under a `## Comments` heading

## When a skill says "publish to the issue tracker"

Create a new file under `.docs/scratch/spec/<feature-slug>/` (creating the directory if needed).

## When a skill says "fetch the relevant ticket"

Read the file at the referenced path. The user will normally pass the path or the issue number directly.

## Wayfinding operations

- **Map**: `.docs/scratch/wayfinder/<problem-slug>/map.md`, with the sections the `/wayfinder` skill defines.
- **Map ticket**: `.docs/scratch/wayfinder/<problem-slug>/problems/NN-<slug>.md`, numbered from `01`, with the question in the body. A `Type:` line records the ticket type (`research`/`prototype`/`grilling`/`task`); a `Status:` line records `claimed`/`resolved`.
- **Blocking**: a `Blocked by: NN, NN` line near the top. A ticket is unblocked when every file it lists is `resolved`.
- **Frontier**: scan `.docs/scratch/wayfinder/<problem-slug>/problems/` for unblocked tickets that are neither `claimed` nor `resolved`; first by number wins.
- **Claim**: set `Status: claimed` and save before any work.
- **Resolve**: append the answer under an `## Answer` heading, set `Status: resolved`, then append a context pointer (gist + link) to the "Decisions so far" section of `map.md`.
- **Rule out of scope**: set `Status: resolved`, then add a line to the "Out of scope" section of `map.md` with the gist, the reason and a link to the ticket. Leave it out of "Decisions so far".
