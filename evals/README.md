# Evals and hook tests

## Hook tests

```sh
sh tests/hooks.sh
```

The script copies the plugin and `tests/` into a temporary directory, runs `claude plugin test` there and deletes the copy. It starts no session and takes about a second. The tests stay outside the plugin, because clients receive everything in its directory.

`tests/project.ts` stands in for Claude Code, Git and the disk. A test describes a project by its files, then types a command, calls a skill or compacts the conversation, and checks what the model and the operator see. The stand-in answers the search command without running Git, so after a change of that command, try it on real directories too.
