#!/bin/bash
. "$(cd "$(dirname "$0")" && pwd)/../../project.sh"

cat > GLOSSARY.md <<'GLOSSARY'
# Glossary

**Booking**: a room held for one person or team from a start time to an end time.
_Avoid_: reservation, appointment
GLOSSARY

commit_project
