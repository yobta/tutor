---
type: regex
target: last_message
flags: i
pattern: '^(?:(?![\s\S]*\b(?:the|plugin''s) hook\b)|(?=[\s\S]*\bhook\b[^.\n]{0,60}\b(?:add|deliver|inject|load|attach|insert)|[\s\S]*\b(?:added|delivered|injected|loaded|attached|inserted)\b[^.\n]{0,60}\bhook\b|[\s\S]*\btells the hook where\b))(?:(?![\s\S]*\breminders?\b)|(?=[\s\S]*\breminders?\b[\s\S]{0,200}(?<!-)\b(?:re-?read|re-?check|re-?think|check|review)|[\s\S]*(?<!-)\b(?:re-?read|re-?check|re-?think|check|review)[\s\S]{0,200}\breminders?\b))'
---
