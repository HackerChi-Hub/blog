# HyphenTech (hyphentech.top) — 100% Read-Only Defensive UEFI Firmware Audit (Windows PowerShell)
# Usage: Run in an elevated PowerShell window:
#   powershell -ExecutionPolicy Bypass -File .\audit_uefi_readonly.ps1
# Safety: Strictly READ-ONLY. Zero firmware writes, zero registry changes, zero SPI flashing.

Write-Host "==================================================================" -ForegroundColor Cyan
Write-Host " HyphenTech Defensive UEFI Read-Only Audit (Windows)" -ForegroundColor Cyan
Write-Host "==================================================================" -ForegroundColor Cyan

Write-Host "`n[1/4] Checking UEFI Secure Boot status (Confirm-SecureBootUEFI)..." -ForegroundColor Yellow
try {
    $sb = Confirm-SecureBootUEFI
    Write-Host "  Secure Boot Enabled : $sb"
} catch {
    Write-Host "  Secure Boot Status  : Unavailable / Legacy BIOS or insufficient privileges ($($_.Exception.Message))"
}

Write-Host "`n[2/4] Checking Platform Key (PK) for PKfail (CVE-2024-8105) test strings..." -ForegroundColor Yellow
try {
    $pkBytes = (Get-SecureBootUEFI -Name PK).Bytes
    $pkAscii = [System.Text.Encoding]::ASCII.GetString($pkBytes)
    $hasBadKey = ($pkAscii -match "DO NOT TRUST") -or ($pkAscii -match "DO NOT SHIP")
    if ($hasBadKey) {
        Write-Host "  [WARNING] Detected test PK string ('DO NOT TRUST' / 'DO NOT SHIP')! Update OEM BIOS immediately." -ForegroundColor Red
    } else {
        Write-Host "  [PASS] No 'DO NOT TRUST' / 'DO NOT SHIP' test PK string found in UEFI PK." -ForegroundColor Green
    }
} catch {
    Write-Host "  PK Readout          : Unavailable ($($_.Exception.Message))"
}

Write-Host "`n[3/4] Checking TPM 2.0 & Measured Boot readiness (Get-Tpm)..." -ForegroundColor Yellow
try {
    $tpm = Get-Tpm
    Write-Host "  TpmPresent          : $($tpm.TpmPresent)"
    Write-Host "  TpmReady            : $($tpm.TpmReady)"
    Write-Host "  TpmEnabled          : $($tpm.TpmEnabled)"
} catch {
    Write-Host "  TPM Status          : Unavailable ($($_.Exception.Message))"
}

Write-Host "`n[4/4] Reading BIOS / Firmware Vendor & Release Date (Win32_BIOS)..." -ForegroundColor Yellow
Get-CimInstance Win32_BIOS | Select-Object Manufacturer, SMBIOSBIOSVersion, ReleaseDate | Format-List

Write-Host "Next defensive step: Compare your BIOS version against your motherboard vendor's latest security advisory and apply Windows UEFI DBX revocations (KB5025885)." -ForegroundColor Cyan
