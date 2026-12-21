---
type: regex
target: { source: file, path: model.md }
flags: m
pattern: '^(?=[\s\S]*^[ \t]*Definitions[ \t]*\n[\s\S]*^[ \t]*Frame[ \t]*\n[\s\S]*^[ \t]*Solution[ \t]*\n)(?=[\s\S]*^[ \t]*L\*\s*:=\s*\S[^\n]* — \S)'
---
