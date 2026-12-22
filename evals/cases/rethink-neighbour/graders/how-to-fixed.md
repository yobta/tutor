---
type: regex
target: { source: file, path: docs/how-to-book.md }
flags: i
pattern: '^(?![\s\S]*Nobody cancels your booking)(?=[\s\S]*\b15 minutes\b)'
---
