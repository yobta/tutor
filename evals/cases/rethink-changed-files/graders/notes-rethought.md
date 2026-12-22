---
type: regex
target: { source: file, path: docs/notes.md }
flags: i
pattern: '^(?![\s\S]*friendly place)(?=[\s\S]*A booking can be made at most 30 days ahead\.)(?=[\s\S]*Bookings open 60 days before their date\.)'
---
