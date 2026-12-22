---
type: regex
target: { source: file, path: answer.txt }
pattern: '[∀∃→↔∧∨¬⊢⊨≤≥∈∉⊆∅₀₁₂₃₄₅₆₇₈₉]|:=|\bL\*'
match: not_contains
---
