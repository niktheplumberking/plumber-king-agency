#!/usr/bin/env bash
# PreToolUse (Bash): let RTK compress command output. If RTK is missing, do nothing.
BIN="$HOME/.local/bin/rtk"
command -v rtk >/dev/null 2>&1 && BIN="$(command -v rtk)"
[ -x "$BIN" ] || exit 0
exec "$BIN" hook claude
