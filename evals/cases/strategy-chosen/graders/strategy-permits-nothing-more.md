---
type: regex
target: { source: file, path: .docs/agents/branching-strategy.md }
flags: im
pattern: '(?<!\b(?:the operator|never|not) )\bpush(?!ing is (?:left to )?the operator)|\b(?:never|not) push\b[^.\n]*\b(?:until|unless|before|without|except|if|when|while)\b|pull request|--force|^(?![^\n]*\b(?:not|never|no)\b)[^\n]*\bdelet[^\n]*\bspecs?\b'
match: not_contains
---
