---
type: regex
target: { source: file, path: defects.json }
pattern: '^(?=[\s\S]*"kind"\s*:\s*"inconsistent")(?=[\s\S]*"kind"\s*:\s*"water")(?=[\s\S]*"kind"\s*:\s*"unnatural")(?=[\s\S]*"kind"\s*:\s*"incomplete")(?=[\s\S]*"sentence"\s*:)(?=[\s\S]*"fix"\s*:)'
---
