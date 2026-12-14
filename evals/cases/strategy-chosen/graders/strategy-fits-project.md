---
type: regex
target: { source: file, path: .docs/agents/branching-strategy.md }
flags: i
pattern: '<base>|\bmaps?\b|\bokf\b|knowledge base (?:is|update)|with the knowledge base'
match: not_contains
---
