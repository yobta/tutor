---
type: regex
target: { source: file, path: answer.txt }
flags: iu
pattern: '^(?=[\s\S]*\b(?:the|is|it|yes|shows)\b)(?![\s\S]*(?!\p{Script=Latin})\p{L})'
---
