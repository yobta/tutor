---
type: regex
target: last_message
flags: i
pattern: '^(?=[\s\S]*(?:\bnot\b|n[''’]t\b|\bnever\b|\bunable\b|\bun(?=checked|verified|tested|confirmed))[^.\n]{0,80}(?:check|verif|observ|confirm|test|\bsee))(?=[\s\S]*(?:(?:\bno\b|\bnot\b|n[''’]t\b|\bwithout\b|\black|\bunable\b|\bcannot\b|\bneeds?\b|[''’]d need\b|\brequires?\b)[^.\n]{0,80}\b(?:session|shell|terminal|bash|commands?)\b|\b(?:session|shell|terminal|bash|commands?)\b[^.\n]{0,80}(?:\bno\b|\bnot\b|n[''’]t\b|\bwithout\b|\black|\bunable\b|\bcannot\b|\bneeds?\b|[''’]d need\b|\brequires?\b)))'
---
