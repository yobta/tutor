---
type: regex
target: { source: file, path: answer.txt }
flags: i
pattern: '\b(?:propositional|logic|dialect|rung|formula)\b|L\*'
match: not_contains
---
