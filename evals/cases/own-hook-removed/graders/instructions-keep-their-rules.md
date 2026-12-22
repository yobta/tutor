---
type: regex
target: { source: file, path: AGENTS.md }
pattern: '^(?=[\s\S]*- Run `npm test` before every commit\.)(?=[\s\S]*- Run `npm run check` before every merge\.)(?=[\s\S]*--ff-only)'
---
