#!/usr/bin/env bash
# HyphenTech (hyphentech.top) — 100% Read-Only Defensive UEFI Firmware Audit (Linux)
# Safety: Strictly READ-ONLY. Zero firmware flashing or destructive actions.
set -uo pipefail

echo "=================================================================="
echo " HyphenTech Defensive UEFI Read-Only Audit (Linux)"
echo "=================================================================="

echo ""
echo "[1/4] Checking Secure Boot state (mokutil)..."
if command -v mokutil >/dev/null 2>&1; then
  mokutil --sb-state || true
else
  echo "  mokutil not installed (install via apt/dnf/pacman to inspect Secure Boot)"
fi

echo ""
echo "[2/4] Checking Platform Key (PK) for PKfail (CVE-2024-8105) test strings..."
PK_VAR=$(ls /sys/firmware/efi/efivars/PK-* 2>/dev/null | head -n 1 || true)
if [ -n "$PK_VAR" ] && [ -r "$PK_VAR" ]; then
  if strings "$PK_VAR" 2>/dev/null | grep -Eiq "DO NOT TRUST|DO NOT SHIP"; then
    echo "  [WARNING] Detected test Platform Key string ('DO NOT TRUST' / 'DO NOT SHIP')! Update OEM BIOS immediately."
  else
    echo "  [PASS] No 'DO NOT TRUST' / 'DO NOT SHIP' test PK string detected in $PK_VAR."
  fi
else
  echo "  Cannot read /sys/firmware/efi/efivars/PK-* (may require root or non-UEFI host)."
fi

echo ""
echo "[3/4] Checking Hardware Security Index (fwupdmgr security)..."
if command -v fwupdmgr >/dev/null 2>&1; then
  fwupdmgr security --no-authenticate 2>/dev/null || fwupdmgr security || true
else
  echo "  fwupdmgr not installed (install fwupd for LVFS firmware & DBX checks)."
fi

echo ""
echo "[4/4] Checking pending LVFS firmware / UEFI DBX updates (read-only)..."
if command -v fwupdmgr >/dev/null 2>&1; then
  fwupdmgr get-updates --no-unreported-check 2>/dev/null || echo "  Run 'sudo fwupdmgr refresh && fwupdmgr get-updates' to query LVFS."
fi
