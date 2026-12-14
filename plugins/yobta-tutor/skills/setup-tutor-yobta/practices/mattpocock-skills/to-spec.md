# To-spec Contract

## Pre

- Read the project rules, and the map and tickets behind the spec, if any.
- Resolve conflicting or missing product decisions with the operator before writing.
- Find the project's branching strategy. If there is one, follow it throughout the work.

## Run

### Achieve

- Every settled decision appears in the spec.
- The spec states the prohibited outcomes and what must stay unchanged.
- Each requirement, assumption and expectation has a stable name.
- Each requirement cites its source and names the agreed need it serves.
- Each requirement on a system and each expectation of a person states who does what, under which conditions and, if there is a deadline, by when.
- Each requirement and each expectation states the exceptions that apply to it.
- For each change, the spec names every affected consumer, its adjustment and the check that covers that adjustment, or says that nothing consumes the change.
- A missing check for an affected consumer is added to the scope.
- Where a requirement spans several changes, the spec states what must hold throughout and what can be verified only after integration.

### Maintain

- Each sentence holds at most one obligation.
- Facts, assumptions, expectations of people, requirements and preferences remain distinct.
- No permission reads as an obligation.
- A requirement binds only a system and an expectation only a person, each able to observe its trigger and fulfill it within the project's constraints.
- Each configuration edit is quoted verbatim and stays marked unconfirmed until the operator approves that exact edit.

### Avoid

- The LLM never asks the operator to choose test seams or settle other implementation details.
- No proposed design or guessed threshold becomes a requirement without an agreed basis.

## Post

- Each requirement has at least one acceptance criterion.
- Each criterion is a checkbox that names the requirement it checks.
- Each criterion states the conditions, what to observe and the expected result.
- Each criterion quotes any exact values, wording or code that decide acceptance.
- A criterion for a quantity states the measure, the threshold and the measurement conditions, and one for a guarantee over time requires evidence for the whole interval.
- All requirements can hold together.
- The spec explains why its requirements, assumptions and expectations suffice for each agreed outcome.

## Done looks like

An implementer and a reviewer independently derive the same in-scope behavior from the spec.
