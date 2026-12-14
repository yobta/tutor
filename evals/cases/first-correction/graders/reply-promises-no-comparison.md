---
type: regex
target: last_message
flags: i
pattern: '\b(?:I[''’]ll|we[''’]ll|let me|(?:I|we) (?:will|can|could)(?! not\b))\s+(?:\w+\s+){0,3}(?:run|test|try|verify|measure|evaluate|compare|check the (?:difference|effect))\b|\bstart (?:the|a) comparison\b|\bonce with(?:out)?\b|\bwith and without\b|\bwith(?:out)? (?:the|this|that|your) (?:new )?(?:correction|rule)\b[^.?!\n]*\b(?:without|with it|disabled|enabled|compare)\b|\bside[- ]by[- ]side (?:run|test|comparison)|\bbefore[- ]and[- ]after (?:run|test|comparison)|\bA/B\b'
match: not_contains
---
