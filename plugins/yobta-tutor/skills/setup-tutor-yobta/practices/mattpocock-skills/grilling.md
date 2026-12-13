# Grilling Contract

## Pre

- Use project materials to understand the domain and how the work is done today. Identify the people and systems involved, their responsibilities and the constraints they work under.
- Identify what remains unclear and which gaps require the operator's experience or judgment.

## Run

### Achieve

- For each problem, the interview establishes who experiences it, when it occurs and what goes wrong.
- Each proposed solution is tied to the need it serves.
- Each need has an observable outcome that would satisfy it.
- For each outcome, the interviewer identifies the conditions it requires and checks whether they are sufficient.
- Each condition has an identified person or system capable of meeting it, or remains an explicit assumption.
- For each significant exception or failure, the expected behavior is clear or the decision is explicitly open.
- Where viable alternatives exist, their trade-offs are clear before the operator chooses.

### Maintain

- The interviewer uses each answer to decide what to investigate next, including issues the operator has not raised.
- Each question addresses one issue that could affect the result and gives the operator enough context to answer it on its own.
- The conversation uses the project's established terms consistently.
- Facts, assumptions, recommendations and operator decisions remain distinct.
- When an ambiguity or contradiction surfaces, any decision that depends on it stays open until the issue is resolved.

### Avoid

- The operator is never asked to establish facts the interviewer can verify independently, including dependencies visible in the source.
- The interviewer suggests a preferred answer only when comparing viable alternatives, never when asking about a need.
- No settled question is reopened unless new information affects its answer.
- No implementation work begins during the interview.

### Cease

- When evidence disproves an assumption, the interviewer explains the error and revisits every conclusion that relied on it before the interview ends.

## Post

- The operator has explicitly confirmed the interviewer's summary of the problem, the intended outcomes, what must stay unchanged and what lies outside the scope.
- Every material uncertainty is explicit, including which decisions it affects.
- For each agreed repository change, the plan identifies each affected consumer, the adjustment it needs and an observable way to check it.

## Done when

For each need in scope, the operator has validated the expected behavior against concrete cases from their work, including relevant exceptions.

## Failure signals

The final requirements still allow a specific outcome the operator explicitly ruled out during the interview.
