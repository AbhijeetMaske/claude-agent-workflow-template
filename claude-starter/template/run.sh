#!/usr/bin/env bash
# Thin wrapper so the runner works from bash, Git Bash, WSL, macOS and Linux.
#   ./run.sh route "<request>" | plan "<request>" | build .claude/runs/<plan>.md
exec node "$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/run.js" "$@"
