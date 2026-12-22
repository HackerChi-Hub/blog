---
title: "1KB code burns through a million-dollar motherboard: 40 years of computer virus dismantling"
slug: hacker-archaeology-ep02-computer-virus-en
status: published
lang: en
translation_of: hacker-archaeology-ep02-computer-virus
translation_source: machine
source_sha256: 74853ec87063d4ee
date: 2026-11-27
updated: 2026-12-19
summary: "From the first-generation floppy disk virus Brain that Pakistani brothers engraved with their own landline numbers, to CIH that burned a million motherboards in less than 1KB, to panda incense burning and digital signature iron cages: dismantling parasitic code for 40 years of last-layer offense and defense."
categories:
  - Thoughts
tags:
  - AI
  - News
cover: "/obsidian-assets/hacker-archaeology-ep02-computer-virus/cover-5dac294cec.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
article_type: "article"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/hacker-archaeology-ep02-computer-virus/) is authoritative.

> [!abstract]
> From the 5.25-inch floppy disk printed with the phone number of a Lahore computer shop in 1986, the zero-byte expansion CIH that broke into Ring 0 to exhaust the BIOS, to "Panda Burning Incense" and the three engineering cages that sealed traditional virus infections
> HyphenTech · 2026-11-27

　　In the spring of 1986, several university computer labs on the U.S. East Coast encountered a series of strange incidents: students inserted a **5.25-inch** floppy disk into an IBM computer, and the floppy drive red lights flashed wildly without warning; Using the low-level sector tool to pry open the boot guide area, they found a line of English written in plain English: "Welcome to the Dungeon," with boldly printed the address of a computer shop in Lahore, Pakistan, and the real landline numbers of **3**.

　　The two Pakistani brothers, Basit and Amjad, who wrote this code, originally intended to teach a lesson to local pirates who secretly ripped their ECG software; Unexpectedly, foreign tourists loaded cheap floppy disks onto international flights, directly triggering the first global infection storm in personal computer history. Unlike trojans that trick people into a house by double-tapping, **computer viruses** operate in nature's oldest business—**parasites**: As early as November 10, 1983, USC PhD student Fred Cohen stuffed **200 lines of parasitic code into a `VAX-11/750` minicomputer. In five rounds of experiments, it took only **5 minutes** to infect the entire body through normal operations and seize supreme control. His mentor, Turing Award winner Leonard Aardman, immediately named it a "computer virus."

![Digital parasite mechanism reproducing by the host within the normal program and guidance sectors](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep02-computer-virus/image-img01-6bd4474a9d.jpg)

## 1. From the invisibility technique in the floppy boot area to CIH that burned a million-dollar motherboard with 1KB

　　The Alvi brothers wrote the first **[Brain virus](https://en.wikipedia.org/wiki/Brain_(computer_virus))** in January 1986. Although it didn't delete a single user document, its craftsmanship shocked the security community: once the floppy disk booted, it first hid the main body inside a forged **3KB "bad sector"**, then hijacked the BIOS disk to interrupt **`INT 13h`**—if any detection tool tried to check the boot area, it would immediately intercept the attack, handing back the clean original sector backed up in advance to evade (the first **Stealth stealth technology** in antivirus history). In the following two years, the three landlines at the Lahore shop were bombarded day and night by long-distance calls from the UK and the US, and the brothers had no choice but to unplug the phone lines.

![1986 Lahore Alvi Brothers and the first-generation floppy disk stealth virus Brain that hijacked BIOS INT 13h](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep02-computer-virus/image-img02-3a9f88fe7b.jpg)

　　Entering the 1990s, CDs and large-capacity hard drives replaced boot floppy disks, and viruses rapidly evolved into file-type viruses that specifically parasitize Windows **`.exe` executable files**: tampering `PE` starting door numbers in the file header **`AddressOfEntryPoint` (program entry point)** first run the infection logic, then use a `jmp` command to jump back to the original entry, and the front-end software will start normally without the user noticing.

![Tamper with the Windows PE file header AddressOfEntryPoint and then revert to the original entry's insensitive parasitic path](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep02-computer-virus/image-img03-a7ff41f13e.jpg)

　　The one who pushed this technique to the peak of physical destruction was the **`CIH` virus** written by Chen Yinghao, a student at Tatung Institute of Technology in Taiwan in 1998. To counter the manufacturer who once boasted of "100% detection of unknown viruses," the first generation `CIH` compressed into less than **1KB** and hid two deadly blades: the first cut was **gap filling**, breaking it apart and stuffing itself into `PE` node alignment leaving zero-byte gaps, and the size of `.exe` before and after infection did not increase by a single byte**; the second cut exploited a Windows 95/98 vulnerability, using a `SIDT` instruction to rewrite the interrupt descriptor table, stepping from user mode to **`Ring 0` kernel state** directly sending wipe and write signals to the motherboard chip!

　　On April 26, 1999, Chernobyl Day, the globally lurking `CIH` exploded on time, clearing the main boot record of the hard drive while forcibly flashing the motherboard's **Flash BIOS chip** into garbled text, causing millions of computers worldwide to go completely black overnight.

![April 26, 1999: CIH crashed into Ring 0, flashed out motherboard Flash BIOS chips, causing millions of computers to go black](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep02-computer-virus/image-img04-20c691ec98.jpg)

## 2. From technical flaunting to black market profits: The nationwide storm of "Panda Burning Incense."

　　Burning other people's motherboards meant the author didn't earn a cent and nearly went to jail; By the mid-2000s, the underground logic had completely changed—letting computers live to make money for the black market's account theft was the real profit. In October 2006, Li Jun, a 25-year-old ** youth from Xiantao, Hubei (online name "Wuhan Boy"), who had repeatedly failed in job hunting at cybersecurity companies, used Delphi to create a composite virus combining file infection, LAN worms, and web malware, and casually drew a panda holding three incense sticks as an icon.

![Kill software processes, devour entire disk .exe Change icons and write hidden Desktop_.ini marked panda incense](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep02-computer-virus/image-img05-aa7ab5f478.jpg)

　　"Panda Incense" launches three consecutive moves: polling memory to forcibly kill dozens of antivirus software and firewalls, stitching its own shell onto the entire disk `.exe`, turning the entire device's icon into a panda icon overnight at the front (and inserting hidden `Desktop_.ini` into the directory), and adding a chain reaction of malware at the end of the webpage `.htm/.asp`.

　　The variant was sold to the black market for several hundred to thousands of yuan, loaded with account-stealing trojans, and in three months, it swept through millions of internet cafes and home computers nationwide, stealing online game equipment and QQ fancy accounts. This out-of-control frenzy lasted just over a hundred days: in February 2007, Hubei cyber police arrested Li Jun in a rented apartment and urged him to write up a targeted killing tool. On September 24 of the same year, the court sentenced him to **4 years in prison** for damaging computer information systems.

## 3. Why did the traditional infection virus suddenly disappear? Three engineering iron cages and the last get-out-of-jail-free card

| Modern system with three engineering iron cages | The target defense line locked at the bottom level | A fatal blow to traditional parasitic viruses |
| --- | --- | --- |
| 1. Motherboard write protection + UEFI secure boot | Boot firmware and operating system boot chain | The boot sector without the original cryptographic signature can't even open the power, cutting off the old path of Brain and flashing the BIOS |
| 2. 64-bit kernel patch protection (PatchGuard) | Operating system Ring 0 kernel descriptor table | Blocking user mode and using SIDD to privately modify interrupt tables to jump into kernel mode is an alternative approach |
| 3. Authenticode executable file digital signature | Full regular.exe / .dll binary integrity | The virus only needs to insert 1 byte into the .exe, and the hash signature is immediately invalidated and the system red card interception is triggered |

![Three hardware and software cages welded together over 20 years: UEFI Secure Boot, Kernel Protection, and Digital Signatures](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep02-computer-virus/image-img06-d4fa5dde8a.jpg)

　　It was precisely these three iron cages, which took **20 years of welding** to seal them, that forced them to become unmovable `.exe` The black market of system files has transformed into ransomware that directly encrypts your documents and photos to demand Bitcoin. Today, the only blind spot that can bring traditional viruses back to life is the "crack activator" that coaxes you into turning off your protection and running.

　　Today, the same applies to local deployments and open-source tool installations: when downloading any open-source client, inference engine binary, or local model weight package (GGUF / safetensors), develop the habit of a priori official digital signatures and SHA-256 hashes, and reserve a `3-2-1` offline cold standby external hard drive for the core codebase and data that you usually **unplug the data cable** — when malicious code eliminates the vanity of youth and only accepts ransom, that disconnected cold spare disk becomes the last get-out card in the digital world:

```bash

```

## References and verification sources

- [Fred Cohen (1984) — Computer Viruses: Theory and Experiments Original Experiment Archive](https://all.net/books/virus/part1.html)
- [Microsoft Learn — Authenticode Executable Digital Signature and Integrity Verification Specification](https://learn.microsoft.com/en-us/windows-hardware/drivers/install/authenticode)
- [Official Guide to CISA Ransomware Protection and 3-2-1 Offline Backup](https://www.cisa.gov/stopransomware)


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
