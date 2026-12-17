#!/usr/bin/env bash
# SessionStart: make sure RTK (token saver, github.com/rtk-ai/rtk, pinned) is installed.
# Never blocks the session: any failure just means commands run without compression.
RTK_PIN="v0.49.0"
BIN="$HOME/.local/bin/rtk"
if [ -x "$BIN" ] && "$BIN" --version 2>/dev/null | grep -q "${RTK_PIN#v}"; then exit 0; fi
curl -fsSL "https://raw.githubusercontent.com/rtk-ai/rtk/${RTK_PIN}/install.sh" -o /tmp/rtk-install.sh 2>/dev/null \
  && RTK_VERSION="$RTK_PIN" sh /tmp/rtk-install.sh >/dev/null 2>&1
exit 0
