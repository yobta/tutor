---
type: regex
target: { source: file, path: defects.json }
flags: i
pattern: '\{(?=[^{}]*"kind"\s*:\s*"synonym")(?=[^{}]*\breservation)(?=[^{}]*\bbooking)[^{}]*\}'
---
