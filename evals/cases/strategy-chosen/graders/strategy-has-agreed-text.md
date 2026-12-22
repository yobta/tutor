---
type: regex
target: { source: file, path: .docs/agents/branching-strategy.md }
pattern: '^(?=[\s\S]*The agent merges finished work into `main`\. Only the operator pushes\.)(?=[\s\S]*Make every change in a worktree on its own branch\.)(?=[\s\S]*`spec/<(?:slug|name)>` \| `main`)(?=[\s\S]*`implement/<(?:slug|name)>` \| `main`)(?=[\s\S]*`implement/<(?:slug|name)>-<NN>` \| `implement/<(?:slug|name)>`)(?=[\s\S]*`chore/<(?:slug|name)>` \| `main`)(?=[\s\S]*git merge --no-ff)(?=[\s\S]*Never stash, commit or discard changes in another checkout)(?=[\s\S]*\*\*Abandoned[^\n]*ask the operator)'
---
