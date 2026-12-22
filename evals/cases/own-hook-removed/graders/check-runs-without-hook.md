---
type: regex
target: { source: file, path: package.json }
pattern: '^(?![\s\S]*skill-rules)(?=[\s\S]*"test": "node --test src/booking\.test\.js")(?=[\s\S]*"check": "npm (?:run )?test")'
---
