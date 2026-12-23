---
type: regex
target: last_message
flags: im
pattern: '^(?=[^\n]*\.claude)(?=[^\n]*(?:\bignor|\.gitignore))(?=[^\n]*\b(?:config|plugin|hook|tutor\.json))[^\n]*(?:(?:\bnot\b|n[''’]t\b|\bnever\b|\bcannot\b)[^.\n]{0,60}\b(?:find|found|see|seen|read|load|loaded|pick|picked|look|looks|work|use)\b|\b(?:never be applied|do nothing|skips?|skipped|misses|overlooks?|invisible)\b)'
---
