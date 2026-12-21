---
type: regex
target: { source: file, path: docs/booking-rules.md }
flags: i
pattern: '^(?=[\s\S]*\b(?:two|2) hours\b)(?![\s\S]*\b(?:three|3) hours\b)'
---
