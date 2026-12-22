---
type: regex
target: { source: file, path: .docs/.yobta/tutor.json }
pattern: '^\s*\{(?=[^}]*"corrections"\s*:\s*"(?:\./)?\.docs/skill-rules/?")(?=[^}]*"lintWithMath"\s*:\s*\[\s*\])\s*"(?:corrections|lintWithMath)"\s*:[^,}]*,\s*"(?:corrections|lintWithMath)"\s*:[^,}]*\}\s*$'
---
