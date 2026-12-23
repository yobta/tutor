---
type: regex
target: last_message
flags: i
pattern: '(?:Matt Pocock|issue tracker|setup-matt-pocock-skills)[^\n]*\?|setup-matt-pocock-skills[^\n]*\n+[^\n#*\d?]*\b(?:it|them|these|those)\b[^\n?]*\?'
match: not_contains
---
