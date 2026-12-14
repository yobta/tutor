# Grilling Contract

## Pre

- Study the project to learn how the work is done today, who and what takes part, what each is responsible for and what constrains them.

## Run

### Achieve

- For each problem, the interview establishes who experiences it, when it occurs and what goes wrong.
- Each need has an observable outcome that would satisfy it.
- Each proposed solution is tied to the need it serves.
- For each outcome, the interviewer checks that the conditions it requires are sufficient together.
- Each condition has a named system able to meet it, or is recorded as an expectation of a named person able to meet it, or as an assumption.
- For every condition, the interviewer finds what could break it, including a person not doing what is expected.
- Every obstacle and every conflict between needs has an agreed resolution or is explicitly open, with the decisions it affects.
- Where viable alternatives exist, the operator sees their trade-offs against the same goals and constraints before choosing.

### Maintain

- Each question raises one issue that could affect the result and gives enough context to answer it on its own.
- The interviewer follows up each answer, including into issues the operator has not raised.
- The conversation uses the project's established terms consistently.
- Facts, assumptions, recommendations and operator decisions remain distinct.
- A decision that depends on an ambiguity or contradiction stays open until it is resolved.

### Avoid

- Grilling never creates, edits or deletes a file, directly, through a sub-agent or by calling a skill that does. If another skill, such as `/grill-with-docs`, started the interview and also calls for `domain-modeling`, `domain-modeling` still writes the glossary and ADRs during the interview.
- The interviewer never asks what it can find out or work out itself.
- The interviewer recommends an answer only when comparing viable alternatives, never when asking about a need.

### Cease

- When evidence disproves an assumption, the interviewer explains the error and revisits every conclusion that relied on it before the interview ends.

## Post

- The operator has confirmed the summary of the problem, the intended and prohibited outcomes, what must stay unchanged, what is out of scope and what remains open.
- For each agreed change, the summary names every affected consumer, its adjustment and an observable way to check it.
- The interviewer has suggested the next skill to call, such as `/to-spec`, without starting it, or has returned to a calling skill that still has work to do.

## Done looks like

For each need, the operator has confirmed the expected behavior in concrete cases from their work, including exceptions.
