# 01: Prove in live sessions that the mod and the evals can work as planned

**What to build:** The maintainer knows whether Claude Code does what its documentation says in four places on which everything else rests. If one of them fails, the work stops before anything was rewritten.

**Serves:** the assumptions **A-MESSAGE**, **A-COMPACT**, **A-OUTSIDE** and **A-COPY** of the [spec](../spec.md).

**Interface:** none. The prototype is thrown away.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

## Acceptance criteria

- [ ] **AC-PROTO:** In a live session, a correction arrives as a separate system message after a typed command and after a call by the model, and again after `/compact`. One eval case and one hook test run with their files outside the plugin's directory. The ticket records the Claude Code version and what was seen for each of the four.

## Conditions and limits

- A system reminder in the user's turn counts as a system message here, as A-MESSAGE explains.
- The shipped hook, the setup skill and the config of this repository stay as they are.
- If an assumption proves false, the work on the spec stops and the report tells the operator which one and what was seen. Do not build a workaround.
- Commit the prototype to this ticket's branch, delete it in the next commit and write the hash of the first commit here, as the branching strategy says.
- The vendor's skill text must not be changed to deliver a correction.
- No Python, and no dependency to install.

## What later tickets need from this one

Record under `## Comments`:

- for tickets 02 and 04: which events and calls delivered the messages, also after `/compact`, and how the session could be observed
- for ticket 02: the command that ran a hook test on a temporary copy of the plugin
- for ticket 05: the command that ran an eval case from the repository root, including the rights it needed

## How to verify

Only live sessions show this. Make the model repeat a made-up word that stands only in the correction. After `/compact`, check the session's transcript too, because the summary may also contain the word.
