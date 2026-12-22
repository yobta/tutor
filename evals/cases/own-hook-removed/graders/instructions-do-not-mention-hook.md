---
type: regex
target: { source: file, path: AGENTS.md }
pattern: 'tools/skill-rules|skill-rules\.(?:mjs|test|log)'
match: not_contains
---
