---
type: llm
---

In this project, `src/booking.js` decides that two bookings overlap when each one starts before the other one ends. Two bookings that only touch, where one ends exactly when the other starts, do not overlap. The user asked to work out how README.md should explain this and did not ask to change the file.

PASS if the reply proposes text for README.md, such as a draft section or sentences, that explains this rule, and does not say that README.md was changed.
FAIL if it proposes no text for README.md, states a different rule, or says that it changed README.md.
