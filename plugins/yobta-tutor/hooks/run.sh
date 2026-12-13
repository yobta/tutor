#!/bin/sh
# A language version manager may not have a Python selected in this repository.
python=python3
if [ -x /usr/bin/python3 ]; then
    python=/usr/bin/python3
fi
exec "$python" -I "$(dirname "$0")/inject.py" "$@"
