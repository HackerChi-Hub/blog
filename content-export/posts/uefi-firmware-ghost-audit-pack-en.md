---
title: "Can replacing an entire SSD virus still revive it? UEFI Firmware Ghost Phase 5 Boot Chain Teardown and Read-Only Self-Test Package (including original NIST/EDK2 files)"
slug: uefi-firmware-ghost-audit-pack-en
status: published
lang: en
translation_of: uefi-firmware-ghost-audit-pack
translation_source: machine
source_sha256: ac2def06beae727b
date: 2026-12-27
updated: 2026-12-27
summary: "Bundled with 100% purely read-only Windows PowerShell and Linux UEFI firmware security inspection scripts (verifying Secure Boot, PKfail test keys, TPM 2.0 and LVFS/DBX status), TianoCore EDK2 signature source code teardown, five official CVE files, and NIST SP 800-147/800-193 raw standard direct checklists."
categories:
  - 网络安全
tags:
  - Security
  - Firmware secure
  - Supporting materials
cover: "/obsidian-assets/uefi-firmware-ghost-audit-pack-en/cover-en-16x9.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []

---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/uefi-firmware-ghost-audit-pack/) is authoritative.

> [!abstract]
> Formatting the hard drive, or even removing the old SSD and installing a brand-new SSD, how can malware still regrow after five minutes of rebooting? This supporting document bundles the UEFI five-stage boot chain, TianoCore EDK2 signature source code, and read-only self-test scripts on the motherboard's 8-pin SPI flash all in one package, completing a pure defense check within 60 seconds of bringing it back to the machine.
> HyphenTech · 2026-12-27

　　Every time you press the power button, the first thing that wakes you up isn't Windows, Linux, or antivirus software, but the nail-sized, only `16–32 MB` 8-pin SPI NOR flash chip soldered onto the motherboard. Inside is a micro-operating system called UEFI firmware, which comes with built-in drivers, a network protocol stack, an image decoder, and a signature verification engine.

　　As long as the firmware layer is compromised, whether you try to drive or reinstall the system or replace the entire NVMe SSD, the motherboard chip remains completely untouched; the next time powered on, it will still run before the operating system and antivirus software. **This bundle is strictly limited to 100% pure defense and educational use, containing no flashing, exploiting, or destructive code**, only providing one-click read-only medical scripts, upstream TianoCore EDK2 source code logic comments, and all official CVE/NIST source links.

## Directly download the pure defense read-only self-test package

　　The package includes dual-end read-only inspection scripts for Windows and Linux, EDK2 source code parsing instructions, and official MITRE/NIST link indexes (all with zero external dependencies, read-only, no firmware or registry overrides):

- [Directly download the full UEFI Defense Self-Test package (ZIP, including Win/Linux read-only scripts + EDK2 source notes + CVE list)](https://hyphentech.top/obsidian-assets/uefi-firmware-ghost-audit-pack/uefi-firmware-ghost-audit-pack-20261227.zip)(`4.9 KB`, SHA-256:`8f6a6796dbe2e9695811c28c0925d900742a507fd2a0b7eac7af6985be61ed9e`)
- [Directly download Windows PowerShell read-only inspection script (audit_uefi_readonly.ps1)](https://hyphentech.top/obsidian-assets/uefi-firmware-ghost-audit-pack/audit_uefi_readonly.ps1)
- [Directly download Linux read-only inspection scripts (audit_uefi_readonly.sh)](https://hyphentech.top/obsidian-assets/uefi-firmware-ghost-audit-pack/audit_uefi_readonly.sh)

## 60-second local read-only medical command

　　If you don't want to download the entire package, you can simply paste the following four read-only commands into the administrator terminal and figure out the four underlying defenses of your motherboard in one minute:

```powershell
# Windows（以管理员身份运行 PowerShell，纯只读）
Confirm-SecureBootUEFI
[System.Text.Encoding]::ASCII.GetString((Get-SecureBootUEFI -Name PK).Bytes) -match "DO NOT"
Get-Tpm
```

```bash
# Linux 终端（纯只读检查 Secure Boot、硬件安全指数与 LVFS/DBX 吊销列表）
mokutil --sb-state
fwupdmgr security
fwupdmgr get-updates
```

　　Focus on the second `PK` check: If the `DO NOT TRUST` or `DO NOT SHIP` string is hit, it means the motherboard factory firmware carries a leaked test master key (`PKfail / CVE-2024-8105`). You need to immediately go to the motherboard or device manufacturer's official website to upgrade to the latest signature BIOS.

## The UEFI Phase 5 Launch Chain and the EDK2 Signature Paradox

　　The reason firmware ghosts can bypass security software in the system is mainly due to the startup timing difference: `SEC` (hardware root of trust reset) → `PEI` (pulling up the motherboard chipset and memory) → **`DXE` (loading hundreds of firmware drivers with unlimited system permissions)** → `BDS` (selecting boot devices) → calling `ExitBootServices()` before handing over the machine to the Windows / Linux kernel.

　　Even with Secure Boot enabled, BlackLotus, which appeared in 2023 (`~80 KB`, priced at $5,000 on underground forums), still broke through on patched Windows 11. Flipping through the widely adopted open-source reference implementation [TianoCore EDK2 DxeImageVerificationLib.c](https://github.com/tianocore/edk2/blob/master/SecurityPkg/Library/DxeImageVerificationLib/DxeImageVerificationLib.c) (line `1965–2050`) on motherboards reveals the reason at a glance:

1. First, calculate the bootloader hash `HashPeImageByType`;
2. Check revocation blacklist `dbx`(`IsForbiddenByDbx`);
3. Check the allowed certificate whitelist `db`(`IsAllowedByDb`)—legitimate Microsoft signature directly placed `IsVerified = TRUE`;
4. Verify the `dbx` list again by hashing the program; if missed, return `EFI_SUCCESS` to release.

　　Microsoft fixed it as early as January 2022 `CVE-2022-21894` (Baton Drop), but to avoid bricking the old version of the recovery disk in one piece, not immediately cramming all the bootloaders with Microsoft's valid signatures into the system `dbx` Blacklist (later approved by Microsoft). `KB5025885` Revocation is being advanced in stages). The attacker brought an old but legally signed Microsoft bootloader and successfully passed the process `db` Whitelist verification, disabled Defender, HVCI, and BitLocker before system startup.

## Official standards, core CVEs, and historical case studies are all first-hand and original archives

| Number / Case | Disclosure time | Key measured and impact boundaries | Official authoritative original chain |
| :--- | :---: | :--- | :--- |
| **CVE-2022-21894** (Baton Drop / BlackLotus) | `2022-01-11` | Legitimate legacy bootloader failed to enter `dbx` in time, causing Secure Boot bypass (CVSS `4.4`) | [View official NVD profile](https://nvd.nist.gov/vuln/detail/CVE-2022-21894) |
| **CVE-2023-24932** (KB5025885) | `2023-05-09` | Microsoft phased UEFI `dbx` Revocation of the Governance Framework (CVSS `6.7`) | [View official NVD archives](https://nvd.nist.gov/vuln/detail/CVE-2023-24932) | [Read Microsoft KB5025885 guide](https://support.microsoft.com/en-us/topic/kb5025885-how-to-manage-the-windows-boot-manager-revocations-for-secure-boot-changes-associated-with-cve-2023-24932-41a975df-beb2-40c1-99a3-b3ff139f832d) |
| **CVE-2023-5058 / CVE-2023-40238** (LogoFAIL) | `2023-12-07` | Boot logo parser (BMP/JPEG/PNG/GIF) with about 24+ DXE memory corruption vulnerabilities (spanning AMI / Insyde / Phoenix) | [View Phoenix CVE-2023-5058](https://nvd.nist.gov/vuln/detail/CVE-2023-5058) | [View Insyde CVE-2023-40238](https://nvd.nist.gov/vuln/detail/CVE-2023-40238) |
| **CVE-2024-8105** (PKfail) | `2024-08-26` | Testing the main key for leakage of motherboards accidentally installed with the `DO NOT TRUST` label; MITRE officially includes **743 models** (Gigabyte 648, Dell 48, HP 14, Lenovo 12, Acer 9, Fujitsu 7, etc.) | [View official NVD profile](https://nvd.nist.gov/vuln/detail/CVE-2024-8105) |
| **NIST SP 800-147 / 800-193** | — | Hardware Root of Trust (Intel Boot Guard / AMD PSP), TPM 2.0 Metric Boot (PCR 0–7), and Platform Firmware Resilience Standards | [Read NIST SP 800-147](https://csrc.nist.gov/pubs/sp/800/147/final) | [Read NIST SP 800-193](https://csrc.nist.gov/pubs/sp/800/193/final) |

　　Preventing firmware-level risks that even reinstalling the system can't kill isn't relying on installing multiple antivirus programs, but by closing the hardware trust root (Boot Guard / AMD PSP), TPM 2.0 metric boot, timely updated vendor BIOS, and all four layers of the `dbx` revocation list at once. Spend 60 seconds running the read-only script above to first confirm your motherboard isn't using a test lock labeled `DO NOT TRUST`.


---

## 🧰 Tools I build

I build and maintain these free desktop tools for macOS, Windows, and Linux. Check the official release pages for downloads, updates, and known limits.

> [!info] HyphenBox
> **Status:** Official releases
>
> Free LLM API radar and unified local router: continuously re-tested availability, one local endpoint, and API keys kept strictly on your device.
>
> [Downloads & updates：HyphenBox](https://github.com/HackerChi-Hub/hyphenbox-release/releases)

> [!info] LocalBrain
> **Status:** Official releases
>
> Local AI workbench and multimodal MCP toolbox: local LLMs, transcription, speech, image and video generation, and desktop control in one app.
>
> [Downloads & updates：LocalBrain](https://github.com/HackerChi-Hub/localbrain-releases/releases)

---

> [!quote] HyphenTech
> **Make AI your superpower**
> Local AI · Free AI Radar · Security & Systems · Self-Made Tools
> [HyphenTech](https://hyphentech.top)
