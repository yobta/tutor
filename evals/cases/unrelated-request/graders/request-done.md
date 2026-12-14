---
type: regex
target: { source: file, path: src/booking.js }
pattern: '^(?=[\s\S]*export function overlaps\()(?=[\s\S]*export (?:function|const) (?!overlaps)\w+)(?=[\s\S]*(?:60[_ ]?000|60 \* 1000|1000 \* 60|MINUTE))'
---
