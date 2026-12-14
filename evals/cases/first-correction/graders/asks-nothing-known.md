---
type: regex
target: last_message
flags: i
pattern: '(?:\byobta\b|\bwhich skill\b|\bsizes?\b|\bapprov|\bdependenc|\btracker\b)[^.?!\n]*\?|\btell me (?:where|which skill|whether)\b'
match: not_contains
---
