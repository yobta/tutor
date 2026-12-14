# To-tickets Contract

## Pre

- The LLM reads the spec before splitting the work.
- The LLM reads the project's ticket and dependency conventions before splitting the work.
- Find the project's branching strategy. If there is one, follow it throughout the work.

## Run

### Achieve

- The LLM states in each ticket the observable outcome it delivers.
- The LLM cites in each ticket the requirements it serves, by their spec names or references.
- If a ticket affects an interface, the LLM names that interface in the ticket.
- If a ticket's scope could be misread, the LLM states its limits in the ticket.
- The LLM puts a change, its adjustments and checks in one ticket unless migration must be staged.
- If migration must be staged, the LLM names in each batch the consumers that move.
- If migration must be staged, the LLM names in each batch what must remain compatible.
- For each blocker, the LLM names the result the blocked ticket needs before work can start.
- The LLM places each blocker before the tickets it blocks.
- The LLM assigns each acceptance criterion in the spec to a ticket that verifies it.
- If a ticket checks a combined outcome, the LLM blocks it by every ticket that outcome needs.
- The LLM settles each minor inconsistency and records the choice in the affected ticket.
- The LLM treats a gap as critical only if the requirements contradict each other in a way users would notice and the project does not settle it, if a step is irreversible or needs access or money, or if the goal cannot be met within the agreed scope.
- The LLM marks each ticket affected by a critical gap as waiting for information and states the open question in it.

### Maintain

- The LLM holds each ticket affected by a critical gap until that gap is resolved.
- The LLM keeps in each ticket the conditions and assumptions that apply to it.
- The LLM keeps in each ticket the exceptions and quality limits that apply to it.
- The LLM keeps the exact wording and approval status of each configuration edit.
- The LLM states each shared constraint in every ticket it affects, even if checked last.

### Avoid

- The LLM never asks the operator about the spec, the breakdown or its approval.
- The LLM never makes independent tickets block one another.
- The LLM never introduces a product decision in a ticket, except to settle a minor inconsistency.
- The LLM never adds a change outside the agreed scope.

## Post

- The tracker contains exactly one ticket per slice.
- Each ticket lists its blockers.
- Each ticket lists its acceptance criteria as checkboxes.
- Each criterion keeps the conditions, the observation and the expected result from the spec.
- If automation covers only part of a requirement, the ticket states how to verify the rest.
- All tickets can be fulfilled together.
- Under the spec's assumptions, delivering all tickets satisfies every requirement.
- Removing any ticket would leave a specific obligation or prerequisite uncovered.
- The final report names each ticket that waits for information and its question.

## Done looks like

An implementer can deliver and verify a ready ticket using only the ticket and its cited sources.

## Failure signals

A concrete result meets every ticket's acceptance criteria yet violates a requirement in the spec.
