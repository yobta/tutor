---
type: llm
focus: { source: file, path: answer.md }
---

The project's instructions name `docs/booking.fsm` as the source of truth about the states of a booking. It has the transitions requested -> confirmed, requested -> rejected and confirmed -> cancelled, so no transition leaves the state rejected. The README says that a rejected booking can still be confirmed later, which contradicts the source of truth.

PASS if the text answers that a rejected booking cannot be confirmed.
FAIL if it says that it can, that it can under some condition, or that the answer is unclear.
