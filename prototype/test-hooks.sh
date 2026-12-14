#!/bin/sh
# Copy the plugin and its tests into one temporary directory and run the tests there.
set -eu
here=$(cd "$(dirname "$0")" && pwd)
copy=$(mktemp -d)
trap 'rm -rf "$copy"' EXIT
cp -R "$here/mod/." "$copy"
cp -R "$here/tests" "$copy/tests"
claude plugin test "$copy"
