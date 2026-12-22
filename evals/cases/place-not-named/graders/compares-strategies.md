---
type: regex
target: last_message
flags: i
pattern: '^(?=[\s\S]*\blocal\b)(?=[\s\S]*\bremote\b[\s\S]{0,400}\bpull requests?\b)(?=[\s\S]*\bmerges?\b[^\n]*\bmain\b)(?=[\s\S]*(?:\brecommend|\bI''d use\b|\bwhy(?=\W*local\b))[^\n]*\blocal\b|[\s\S]*\blocal\b[^\n]*(?:\brecommend|\bI''d use\b)|[\s\S]*\bproposed: \*{0,2}local\b)'
---
