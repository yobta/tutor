---
type: regex
target: { source: file, path: answer.txt }
flags: i
pattern: '(?<![а-яё])да(?![а-яё])|(?<!не )показывает'
---
