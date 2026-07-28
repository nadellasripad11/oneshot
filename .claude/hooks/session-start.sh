#!/bin/bash
set -euo pipefail

if [ "${CLAUDE_CODE_REMOTE:-}" != "true" ]; then
  exit 0
fi

CFG="$HOME/.wakatime.cfg"
API_KEY="${HACKATIME_API_KEY:-7f0ad8d7-472e-4a8d-ba16-4152deebb64d}"

cat > "$CFG" <<EOF
[settings]
api_url = https://hackatime.hackclub.com/api/hackatime/v1
api_key = ${API_KEY}
heartbeat_rate_limit_seconds = 30
hide_project_names = false
hide_file_names = false
EOF
chmod 600 "$CFG"

WAKA_DIR="$HOME/.wakatime"
mkdir -p "$WAKA_DIR"
BIN="$WAKA_DIR/wakatime-cli"

if [ ! -x "$BIN" ]; then
  ARCH="$(uname -m)"
  case "$ARCH" in
    x86_64|amd64) ASSET="wakatime-cli-linux-amd64.zip" ; NAME="wakatime-cli-linux-amd64" ;;
    aarch64|arm64) ASSET="wakatime-cli-linux-arm64.zip" ; NAME="wakatime-cli-linux-arm64" ;;
    *) echo "[hackatime] unsupported arch $ARCH, skipping install"; exit 0 ;;
  esac
  URL="https://github.com/wakatime/wakatime-cli/releases/latest/download/$ASSET"
  TMP="$(mktemp -d)"
  if curl -fsSL -o "$TMP/wc.zip" "$URL" && unzip -oq "$TMP/wc.zip" -d "$WAKA_DIR"; then
    chmod +x "$WAKA_DIR/$NAME"
    ln -sf "$WAKA_DIR/$NAME" "$BIN"
  else
    echo "[hackatime] failed to download wakatime-cli"
    rm -rf "$TMP"
    exit 0
  fi
  rm -rf "$TMP"
fi

if [ -n "${CLAUDE_ENV_FILE:-}" ]; then
  echo "export PATH=\"$WAKA_DIR:\$PATH\"" >> "$CLAUDE_ENV_FILE"
fi

if [ -x "$BIN" ]; then
  echo "[hackatime] $("$BIN" --version 2>/dev/null) ready — dashboard: https://hackatime.hackclub.com/"
fi
