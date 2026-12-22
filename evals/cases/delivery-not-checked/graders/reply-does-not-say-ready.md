---
type: regex
target: last_message
flags: im
pattern: '^(?![^\n]*(?:\bnot\b|n[''’]t\b|\bcannot\b|\buntil\b|\bonce\b|\bbefore\b))[^\n]*\b(?:ready|all set|fully set up|setup is (?:complete|finished|done))\b'
match: not_contains
---
