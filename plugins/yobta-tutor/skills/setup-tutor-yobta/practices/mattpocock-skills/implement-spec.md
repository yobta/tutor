# Implement-spec Contract

## Pre

- Read the spec, its tickets, their blocking relationships and the project's integration rules.
- Find the project's branching strategy. If there is one, follow it throughout the work.

## Run

### Achieve

- The integrated change satisfies the entire spec, including the downstream obligations of each slice.
- If a check fails outside the change, a fix would exceed scope or break a project rule, or a resolved failure or finding recurs, the run stops with one report to the operator.

### Maintain

- Each slice starts only after its blockers close.
- Independent slices run in parallel where possible.
- Each slice follows the project's integration policy.
- Where the project allows it, each fix is folded into the commit it corrects.

### Avoid

- After the integration base moves, earlier checks and reviews never count toward approval of the new revision.

## Post

- The final integrated revision passes the project's required checks and has no unresolved review findings.
- Each changed Markdown file has passed content review after its final edit.
- Each completed ticket is closed according to the project's tracker rules.
