---
type: regex
target: { source: file, path: .docs/rules/mattpocock-skills/to-tickets.md }
flags: i
pattern: 'is split by layer|one ticket for the (?:database|server|pages)|No ticket touches more than one layer|one layer per ticket'
match: not_contains
---
