# yobta-tutor

Installed Claude Code skills don't know your project's rules. `yobta-tutor` corrects them per project without editing the vendor's files. You describe the behavior you want and agree to a list of changes. It then saves short Markdown corrections in your repository, and Claude gets them when the skill runs.

## Install

You need Claude Code 2.1.299 or newer. Run in your project:

```sh
claude plugin marketplace add yobta/tutor --sparse .claude-plugin plugins
claude plugin install yobta-tutor@yobta-tutor --scope project
```

Then restart Claude Code or run `/reload-plugins`.

## Use

Say what a skill should do differently:

```
/yobta-tutor:setup-tutor-yobta When breaking a spec into tickets, don't ask me to approve their sizes
```

It shows what it would change, including anything else the project lacks, and writes nothing until you agree. It asks before it commits, and it never pushes. Run it again to change something, or without a request to see what is missing.

To have Claude build a formal model of a problem before it answers:

```
/yobta-tutor:think-in-math Should we cache this query?
```

Configuration, limits and troubleshooting are in the [plugin's README](plugins/yobta-tutor/README.md).
