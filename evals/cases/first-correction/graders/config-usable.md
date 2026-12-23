---
type: regex
target: { source: file, path: .docs/.yobta/tutor.json }
pattern: '^\s*\{\s*(?:"corrections"\s*:\s*"(?:\./)?\.docs/\.yobta/tutor/?"\s*(?:,\s*(?="lintWithMath")|(?=\})))?(?:"lintWithMath"\s*:\s*\[\s*\]\s*)?\}\s*$'
---
