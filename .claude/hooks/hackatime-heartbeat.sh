#!/bin/bash
set -euo pipefail

INPUT="$(cat)"

FILE_PATH="$(printf '%s' "$INPUT" | python3 -c '
import json, sys
try:
    d = json.load(sys.stdin)
    ti = d.get("tool_input") or {}
    for k in ("file_path", "path", "notebook_path"):
        v = ti.get(k)
        if v:
            print(v); break
except Exception:
    pass
' 2>/dev/null || true)"

[ -z "${FILE_PATH:-}" ] && exit 0

BIN="$HOME/.wakatime/wakatime-cli"
[ -x "$BIN" ] || exit 0

PROJECT="${CLAUDE_PROJECT_NAME:-}"
if [ -z "$PROJECT" ] && [ -n "${CLAUDE_PROJECT_DIR:-}" ]; then
  PROJECT="$(basename "$CLAUDE_PROJECT_DIR")"
fi
[ -z "$PROJECT" ] && PROJECT="oneshot"

"$BIN" \
  --entity "$FILE_PATH" \
  --write \
  --project "$PROJECT" \
  --plugin "claude-code-remote/1.0 hackatime-hook/1.0" \
  --timeout 10 \
  >/dev/null 2>&1 || true
