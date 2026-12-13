# To-spec Contract

## Pre

- The LLM reads the conversation and the project rules before writing.
- If a map or tickets stand behind the spec, the LLM reads them before writing.
- If product decisions conflict, the LLM resolves them with the operator before writing.

## Run

### Achieve

- The LLM records the problem, the intended outcomes, what must stay unchanged and the exclusions.
- The LLM carries every settled decision into the spec.
- The LLM gives each requirement a stable name or reference.
- The LLM cites the source of each requirement.
- The LLM names the agreed need each requirement serves.
- The LLM writes the spec in the project's vocabulary.
- The LLM puts at most one obligation in a sentence.
- For each obligation, the LLM names the party, conditions, observable behavior and any deadline.
- The LLM words each permission so that it cannot be read as an obligation.
- The LLM states the exceptions that apply to each requirement.
- The LLM states which outcomes are prohibited.
- For each change, the LLM names every affected consumer and the adjustment it needs.
- For each affected consumer, the LLM names the check that covers its adjustment.
- If an affected consumer has no such check, the LLM adds the check to the scope.
- If nothing consumes a change, the LLM says so in the spec.

### Maintain

- The LLM keeps facts, external assumptions, requirements and preferences distinct.
- The LLM assigns each obligation to a party that can observe the conditions that trigger it.
- The LLM assigns each obligation to a party that can fulfill it within the project's constraints.
- The LLM quotes each required configuration edit verbatim.
- The LLM marks each configuration edit unconfirmed until the operator approves that exact edit.

### Avoid

- The LLM never asks the operator to choose test seams or settle other implementation details.
- The LLM never turns a proposed design into a requirement without an agreed basis.
- The LLM never turns a guessed threshold into a requirement without an agreed basis.

## Post

- Every requirement has at least one acceptance criterion.
- Each acceptance criterion is a checkbox that names the requirement it checks.
- Each acceptance criterion states the conditions, what to observe and the expected result.
- If exact values, wording or code decide acceptance, the criterion quotes them.
- Each quantitative criterion states the measure, the threshold and the measurement conditions.
- Each criterion for a guarantee over time requires evidence that covers the whole interval.
- If a requirement spans several changes, the spec states what must hold throughout.
- If a requirement spans several changes, the spec states what is verifiable only after integration.
- All requirements can hold together.
- The spec explains why its requirements and stated assumptions suffice for each agreed outcome.

## Done looks like

An implementer and a reviewer independently derive the same in-scope behavior from the spec.

## Failure signals

A concrete case meets every requirement yet reproduces the problem the spec was meant to resolve.
