# To-tickets Contract

## Pre

- The LLM reads the spec before splitting the work.
- The LLM reads the project's ticket and dependency conventions before splitting the work.
- The LLM gets every open question in the spec resolved before splitting the work.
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
- If the breakdown exposes a gap in the spec, the LLM flags the gap for resolution in the spec.

### Maintain

- The LLM holds each ticket affected by a gap until the spec resolves that gap.
- The LLM keeps in each ticket the conditions and assumptions that apply to it.
- The LLM keeps in each ticket the exceptions and quality limits that apply to it.
- The LLM keeps the exact wording and approval status of each configuration edit.
- The LLM states each shared constraint in every ticket it affects, even if checked last.

### Avoid

- Once the breakdown is delegated, the LLM never asks the operator to approve sizes or blockers.
- The LLM never makes independent tickets block one another.
- The LLM never introduces a product decision in a ticket.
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

## Done looks like

An implementer can deliver and verify a ready ticket using only the ticket and its cited sources.

## Failure signals

A concrete result meets every ticket's acceptance criteria yet violates a requirement in the spec.
