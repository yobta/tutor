#!/bin/sh
# Run the hook tests on a temporary copy of the plugin, so that clients never receive them.
set -eu
here=$(cd "$(dirname "$0")" && pwd)
copy=$(mktemp -d)
trap 'rm -rf "$copy"' EXIT
cp -R "$here/../plugins/yobta-tutor/." "$copy"
cp -R "$here" "$copy/tests"
claude plugin test "$copy"
