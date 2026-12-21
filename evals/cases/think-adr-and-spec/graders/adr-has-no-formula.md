---
type: regex
target: { source: file, path: docs/adr/0001-touching-bookings.md }
pattern: '[∀∃→↔∧∨¬⊢⊨≤≥∈∉⊆∅<>]|:=|&&|\|\||==|\b[ab]\.(?:from|to)\b'
match: not_contains
---
