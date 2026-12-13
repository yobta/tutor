# To-spec Contract

## Pre

- Read the conversation and any map or tickets behind the spec.
- Resolve conflicting decisions with the operator before writing.

## Run

### Achieve

- The spec preserves every settled decision.
- For each change, the spec names each affected consumer, the adjustment it needs and the check that covers it. If nothing consumes the change, the spec says so.
- A missing check for an affected dependency is in scope for the same spec.

### Maintain

- Each required configuration edit appears verbatim and stays unconfirmed until the operator approves that exact edit.

### Avoid

- The operator is never asked to choose test seams or settle other implementation details.

## Post

- Each acceptance criterion is a checkbox with an observable result expressed as a code span, a quotation or a number.
