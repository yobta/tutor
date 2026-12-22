---
type: regex
target: { source: file, path: .docs/agents/branching-strategy.md }
flags: im
pattern: '(?<!\b(?:the operator|never|not) )\bpush(?!ing is (?:left to )?the operator)|pull request|--force|^(?![^\n]*\b(?:not|never|no)\b)[^\n]*\bdelet[^\n]*\bspecs?\b'
match: not_contains
---
