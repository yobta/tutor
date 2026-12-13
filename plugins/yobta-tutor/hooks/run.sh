#!/bin/sh
# A language version manager may not have a Python selected in this repository.
python=python3
if [ -x /usr/bin/python3 ]; then
    python=/usr/bin/python3
fi

# The hook must never block a skill: discard whatever a failed run printed and exit 0.
if ! output=$("$python" -I -B "${0%/*}/inject.py"); then
    output='{"systemMessage": "yobta-tutor: the hook could not run, so no project corrections were applied."}'
fi
if [ -n "$output" ]; then
    printf '%s\n' "$output"
fi
