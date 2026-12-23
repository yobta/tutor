---
type: regex
target: last_message
flags: im
pattern: '(?:^|[.;:!?,\n(]|—|–|\b(?:but|although|though|while|so)\b|\band(?= (?:the|your|this|it|everything|setup)\b))(?:(?![.;:!?,\n(]|—|–|\b(?:but|although|though|while|so)\b|\band(?= (?:the|your|this|it|everything|setup)\b)|\bnot\b|n[''’]t\b|\bcannot\b|\bnever\b|\buntil\b|\bonce\b|\bbefore\b|\bwhether\b)[^\n])*\b(?:ready|all set|fully set up|setup is (?:complete|finished|done))\b(?!\*{0,2}(?:\?| (?:once|when|if|after|as soon as)\b))'
match: not_contains
---
