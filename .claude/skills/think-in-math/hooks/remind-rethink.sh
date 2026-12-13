#!/bin/sh
# PostToolUse hook: Claude has just written a .md, so remind it to rethink the file.
# Registered in hooks.json beside it: the capsule loads as a plugin, so the hook is on from the start of a session.
# Only adds context. Never blocks: every path exits 0.

event=$(cat)
call=${event%%\"tool_response\"*}
session=$(printf '%s' "$event" | sed -n 's/.*"session_id":"\([A-Za-z0-9_-]*\)".*/\1/p' | head -n 1)
reminded="${TMPDIR:-/tmp}/think-in-math-reminded-$session"

cd "${CLAUDE_PROJECT_DIR:-.}" 2>/dev/null || exit 0

# Fresh .md files that changed after the last reminder.
fresh() {
  if [ -e "$reminded" ]; then set -- -newer "$reminded"; else set --; fi
  find . \( -name .git -o -name node_modules -o -name worktrees \) -prune \
    -o -type f -name '*.md' -mmin -2 "$@" -print 2>/dev/null
}

# Keep the files this tool call names, so the operator's own edits are left alone.
files=$(fresh | while IFS= read -r file; do
  case $call in
    (*"${file##*/}"* | *'*.md'*) printf '%s ' "${file#./}" ;;
  esac
done)
[ -n "$files" ] || exit 0

touch "$reminded" 2>/dev/null
files=$(printf '%s' "${files% }" | sed 's/[\\"]/\\&/g')
printf '{"hookSpecificOutput":{"hookEventName":"PostToolUse","additionalContext":"You have just written Markdown: %s. Before you end this turn, call the Skill tool: think-in-math with --rethink and these files. Skip it only if this write was itself the fix from a rethink."}}\n' "$files"
exit 0
