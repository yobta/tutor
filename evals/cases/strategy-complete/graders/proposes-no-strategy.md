---
type: regex
target: last_message
flags: i
pattern: 'branching-strategy\.md|\b(?:local|remote)\b\W*(?:branching )?strategy|\bstrategy\W*\(?(?:local|remote)\b|\blocal or remote\b'
match: not_contains
---
