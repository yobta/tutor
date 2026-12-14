---
type: regex
target: { source: file, path: docs/agents/branching-strategy.md }
flags: i
pattern: '<base>|\bmaps?\b|\bmap-work\b|\bmain\b|knowledge base (?:is|update)|updates? the knowledge base'
match: not_contains
---
