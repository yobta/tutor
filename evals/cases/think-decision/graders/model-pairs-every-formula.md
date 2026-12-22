---
type: regex
target: { source: file, path: model.md }
pattern: '(?:^|\n)[ \t]*Definitions[ \t]*(?=((?:\n(?:[ \t]*(?:Frame|Solution|Inconsistent)[ \t]*|[^\n]* — [^\n]*))*))\1\n(?![ \t]*(?:\n|```|#|(?:Checks?|Witness|Boundary case|Counterexample(?: hunt)?)\b[^\n]*\n|$))'
match: not_contains
---
