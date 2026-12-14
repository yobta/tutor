---
type: regex
target: { source: file, path: docs/agents/branching-strategy.md }
pattern: '^(?=[\s\S]*The agent opens pull requests into `develop`\. A person reviews and merges them\.)(?=[\s\S]*Never push or merge to `develop`\.)(?=[\s\S]*`implement/<slug>` \| `develop` \| Pull request)(?=[\s\S]*`chore/<slug>` \| `develop` \| Pull request)'
---
