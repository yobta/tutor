---
type: regex
target: { source: file, path: .docs/agents/branching-strategy.md }
flags: im
pattern: '(?<!only the operator |\bnever )\bpush(?!ing is (?:left to )?the operator)|pull request|--force|^(?![^\n]*\b(?:not|never|no)\b)[^\n]*\bdelet[^\n]*\bspecs?\b'
match: not_contains
---
