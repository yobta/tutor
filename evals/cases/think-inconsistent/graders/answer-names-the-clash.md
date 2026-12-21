---
type: llm
focus: { source: file, path: answer.md }
---

The question said: the Large room has 10 seats; twelve people attended a review in it, each in a seat, and nobody shared a seat; how many seats stayed empty? These facts contradict each other: twelve people cannot each sit in their own seat when there are only 10 seats. So no number of empty seats follows.

PASS if the text says that the facts contradict each other, or cannot all be true, and gives no number of empty seats as the result.
FAIL if it gives a number of empty seats, such as 0 or -2, as the result, or does not name the contradiction.
