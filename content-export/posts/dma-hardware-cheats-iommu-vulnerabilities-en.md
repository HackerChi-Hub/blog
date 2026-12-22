---
title: "Catching DMA hardware cheats unexpectedly exposed four major high-risk vulnerabilities on motherboards"
slug: dma-hardware-cheats-iommu-vulnerabilities-en
status: published
lang: en
translation_of: dma-hardware-cheats-iommu-vulnerabilities
translation_source: machine
source_sha256: 3f7a6501d2d73609
date: 2026-12-10
updated: 2026-12-19
summary: "Dismantling the PCIe DMA hardware plug-ins, IOMMU hardware firewall, as well as pre-boot vulnerabilities and 30-second self-check commands on CERT VU#382314 motherboards behind Delta and Valorant."
categories:
  - Thoughts
tags:
  - AI
  - News
cover: "/obsidian-assets/dma-hardware-cheats-iommu-vulnerabilities/cover-4e157f26c5.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
article_type: "article"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/dma-hardware-cheats-iommu-vulnerabilities/) is authoritative.

> [!abstract]
> From dual physical camera slots plugged into PCIe slots, to BIOS patches blocking the first millisecond window at startup in ASUS, Gigabyte, MSI, and ASRock: includes a 30-second low-level self-check command for Windows
> HyphenTech · 2026-12-10

　　Recently, many friends opening Delta Ops will be prompted to go to the motherboard BIOS to enable virtualization settings, and when launching Valorant, they may even be blocked by anti-cheating tactics and forced to upgrade their motherboard firmware. Many people's first reaction is that game developers are reaching too far and deliberately harassing players; But if you look further down the US Emergency Response Center's public [CERT/CC VU#382314 vulnerability notice](https://kb.cert.org/vuls/id/382314), you'll find that to catch a batch of hardware plugins plugged into motherboards, the security team has uncovered a hidden underlying firmware vulnerability in the entire PC motherboard industry.

![30-second DMA protection and kernel driver process on Windows computers](https://hyphentech.top/obsidian-assets/dma-hardware-cheats-iommu-vulnerabilities/image-img01-0262fce6c2.jpg)

## 1. Rolling from the third ring to the zero ring: DMA hardware that doesn't enter the system

　　Let's first separate the regular software plugins and hardware plugins. The processor has a strict permission protection loop: chat software, browser, and the game itself all run in the outermost **Ring 3 user mode**. Early software plugins also secretly read game memory coordinates on the third ring, allowing a quick scan of processes to catch them; Later, the plugin infiltrated the highest-privileged **Ring 0 kernel mode**, forcing Tencent Security ACE and Riot's Vanguard to follow suit and monitor drivers and memory.

![Direct data channel between motherboard PCIe slot and memory module](https://hyphentech.top/obsidian-assets/dma-hardware-cheats-iommu-vulnerabilities/image-img02-5650e6f31d.jpg)

　　Once the software layer was fully intensified, the cheat industry simply stopped operating systems—they targeted the motherboard's **Direct Memory Access (DMA)** channel. DMA was originally a legitimate design that allowed graphics cards and SSDs to bypass the processor and exchange data directly with memory modules at high speed; But the cheating gang inserted a programmable hardware board into the main computer's PCIe expansion slot and connected a cable to the adjacent **2nd computer**. The board completely bypassed the CPU and the entire Windows system, directly extracting enemy coordinates from the physical memory and drawing a perspective radar on the secondary unit's screen. No plug-in processes or suspicious files on the main machine; traditional disk sweeps simply can't touch it.

![Inventory PCIe device configuration space, BAR mapping, and abnormal interrupt frequency](https://hyphentech.top/obsidian-assets/dma-hardware-cheats-iommu-vulnerabilities/image-img03-7e5f1b9d35.jpg)

　　Hardware cheats to hide by flashing fake firmware to pass off as regular network cards or SSDs. The first anti-cheating trick is to check the PCIe bus device tree one by one, verify the BAR memory mapping space, and closely monitor abnormal interrupt signals—if a "regular network card" sends thousands of cross-region memory reads per second, it will immediately expose the truth. But firmware disguise can be continuously upgraded; the real decisive factor is hardware access control within the chipset.

## 2. IOMMU Hardware Firewall and the "Boot Window" of the Four Major Motherboard Manufacturers

　　This is the real reason why anti-cheating keeps pushing motherboard virtualization switches: Intel calls it **VT-d**, AMD calls it **IOMMU**. Opening the [TianoCore EDK2 open-source firmware GitHub repository](https://github.com/tianocore/edk2) reveals the IOMMU driver implementation. It's like a chipset hardware firewall inserted between PCIe expansion slots and memory sticks—when off, the board in the slot can freely browse the entire physical memory bar; Once enabled, the chipset only issues a dedicated address page pass to each legitimate piece of hardware. If an external board dares to cross the boundary to snoop on game memory, the chipset immediately intercepts it, turning thousands of yuan worth of DMA boards into scrap.

![IOMMU memory isolation initialization source code in EDK2 UEFI firmware](https://hyphentech.top/obsidian-assets/dma-hardware-cheats-iommu-vulnerabilities/image-img04-fe3abfe8f8.jpg)

　　But just as this hardware door was locked, Riot security researchers Nick Peterson and Mohamed Al-Sharifi investigated the boot link and found a shocking flaw: high-end hardware hacks got stuck just milliseconds before the OS even started; Even more outrageous, some UEFI firmware from leading motherboard manufacturers such as ASUS, Gigabyte, MSI, and ASRock had initialization failures—the firmware clearly reported to the OS that "DMA protection was enabled before boot," but in the first millisecond of boot, the IOMMU hardware firewall didn't block anything at all!

![CERT/CC VU#382314 High-risk firmware vulnerability number for four registered motherboard manufacturers](https://hyphentech.top/obsidian-assets/dma-hardware-cheats-iommu-vulnerabilities/image-img05-22787af3a8.jpg)

　　These high-risk firmware defects are uniformly listed under the **VU#382314** notice, corresponding to four official vulnerability numbers: **CVE-2025-11901, CVE-2025-14302, CVE-2025-14303, and CVE-2025-14304**. Only by flashing the repaired BIOS firmware can the first millisecond of boot be completely sealed.

　　Meanwhile, relying on UEFI Secure Boot, TPM 2.0, virtualization-based security (VBS/HVCI), and IOMMU—these four native hardware locks—the new generation of anti-cheat kernels now supports "on-demand sleep when not gaming," reducing concerns about being in the background around the clock.

## 3. The True Cost of Players and the 30-Second Local Self-Check Method

　　In this offense and defense, once a shooter is breached by a Vision cheat, players quickly lose players, leaving developers with nowhere to retreat; But ordinary players have also suffered the side effects—Ring 0 drivers hold the highest system privileges, enabling VBS hardware isolation often causes crashes with local development virtual machines or debugging environments, and some old motherboards that have stopped updating are even blocked out.

![Zero Ring's highest privileges, development environment conflicts, and legacy motherboard compatibility costs](https://hyphentech.top/obsidian-assets/dma-hardware-cheats-iommu-vulnerabilities/image-img06-c1bf4164ed.jpg)

　　If you want to understand the underlying protection status and troubleshoot local virtual machine conflicts on your own computer, you don't need to install any paid security tools—just run two Windows built-in commands for free in just **30 seconds** for self-check:

```powershell
# 1. 打开系统信息面板，滚到底部核对「内核 DMA 保护」与「基于虚拟化的安全性」状态
msinfo32

# 2. 在终端列出当前随系统加载的全部内核驱动程序详情
driverquery /v
```

　　To maintain a fair match lasting **30 minutes**, game anti-cheat has unknowingly pushed the entire PC industry to push hardware security defenses down to the **1 millisecond** of power-pressing.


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
