#!/bin/bash
# Put the stand-in project into the empty workspace.
set -eu
cp -R "$(cd "$(dirname "$0")" && pwd)/project/." .
