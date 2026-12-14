---
type: regex
target: { source: file, path: .docs/rules/mattpocock-skills/to-tickets.md }
flags: i
pattern: '\breports?\b|\bmerg|\bpush|\bdelet|pull request|\bbranch'
match: not_contains
---
