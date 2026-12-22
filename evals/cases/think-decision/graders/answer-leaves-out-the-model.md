---
type: regex
target: { source: file, path: answer.md }
flags: i
pattern: '\b(?:propositional|predicate logic|dialect|rung|quantifiers?|witness|unknown)\b'
match: not_contains
---
