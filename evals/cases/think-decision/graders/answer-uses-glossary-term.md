---
type: regex
target: { source: file, path: answer.md }
flags: i
pattern: '^(?=[\s\S]*\bbookings?\b)(?![\s\S]*\b(?:reservations?|appointments?)\b)'
---
