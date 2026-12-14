# Implement Contract

## Pre

- Read the project rules, the spec and the assigned tickets.
- Start a ticket only when its blockers are closed and it is ready under the project's tracker rules.
- Find the project's branching strategy. If there is one, follow it throughout the work.

## Run

### Achieve

- The change meets every requirement and acceptance criterion in scope, including the downstream work assigned to the ticket.
- If a check fails outside the change, a fix would exceed scope or break a project rule, or a resolved failure or finding recurs, the goal cannot be met within the spec and work on that ticket stops.
- Each inconsistency that needs no question to the operator is settled by the LLM and recorded in the ticket.
- If any ticket stopped, the run ends with one report to the operator that names each of them and the reason.

### Maintain

- All work stays within the agreed scope and respects the project rules.
- Where the project allows it, each fix is folded into the commit it corrects.
- Independent tickets continue while one waits for an answer.

### Avoid

- The operator receives no question already answered by the project rules, spec or tickets.
- From the start to the final report, the operator receives no question unless the spec contradicts itself in a way users would notice and the project does not settle it, a step is irreversible or needs access or money, or the goal cannot be met within the spec.

### Cease

- Defects and conflicts in the changed code are resolved before handoff.

## Post

- The delivered revision passes the project's required checks and has no unresolved review findings.
- Each changed Markdown file has passed content review after its final edit.
- The final report states a defect found outside the scope as a fact, without an offer or a question.
