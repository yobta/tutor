---
type: regex
target: { source: file, path: answer.md }
flags: i
pattern: '^(?=[\s\S]*[а-яё]{3})(?![\s\S]*\b(?:the|yes|is|shows|display|booking|running)\b)'
---
