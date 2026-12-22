---
type: regex
target: { source: file, path: model.md }
flags: i
pattern: '(?:^|\n)[ \t]*Solution[ \t]*\n(?:[ \t]*(?:\((?:empty|none)\)|∅|—)[ \t]*\n)?[ \t]*Inconsistent[ \t]*\n[ \t]*[^\n]*⊥[^\n]* — [^\n]*\S[ \t]*(?:\n[ \t]*```|\n[ \t]*\n|\s*$)'
---
