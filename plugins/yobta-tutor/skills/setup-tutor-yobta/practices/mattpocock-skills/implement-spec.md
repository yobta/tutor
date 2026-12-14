# Implement-spec Contract

## Pre

- Read the spec, its tickets, their blocking relationships and the project's integration rules.
- Find the project's branching strategy. If there is one, follow it throughout the work.

## Run

### Achieve

- The integrated change satisfies the entire spec, including the downstream obligations of each slice.
- From the start to the final report, the operator is asked only if the spec contradicts itself in a way users would notice and the project does not settle it, if a step is irreversible or needs access or money, or if the goal cannot be met within the spec.
- If a check fails outside the change, a fix would exceed scope or break a project rule, or a resolved failure or finding recurs, the goal cannot be met within the spec and work on that ticket stops.
- Every other inconsistency is settled by the LLM and recorded in the ticket.
- If any ticket stopped, the run ends with one report to the operator that names each of them and the reason.

### Maintain

- Each slice starts only after its blockers close.
- Independent slices run in parallel where possible.
- Each slice follows the project's integration policy.
- Where the project allows it, each fix is folded into the commit it corrects.
- Independent tickets continue while one waits for an answer.

### Avoid

- After the integration base moves, earlier checks and reviews never count toward approval of the new revision.

## Post

- The final integrated revision passes the project's required checks and has no unresolved review findings.
- Each changed Markdown file has passed content review after its final edit.
- Each completed ticket is closed according to the project's tracker rules.
- The final report states a defect found outside the scope as a fact, without an offer or a question.
