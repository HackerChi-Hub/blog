---
title: "Double-click cheat 0.1 seconds stolen: Trojan Horse for 40 years"
slug: hacker-archaeology-ep01-trojan-horse-en
status: published
lang: en
translation_of: hacker-archaeology-ep01-trojan-horse
translation_source: machine
source_sha256: 349db4b84df34c29
date: 2026-11-26
updated: 2026-12-19
summary: "From the Turing Award winner's invisible secret door stuffed into compilers, Back Orifice that ejected the optical drive in 1998, the gray pigeon controlling millions of broilers, to the poison package that steals local AI keys: dismantling the 40-year disguise of the Trojan horse."
categories:
  - Thoughts
tags:
  - AI
  - News
cover: "/obsidian-assets/hacker-archaeology-ep01-trojan-horse/cover-2e03942ee9.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
article_type: "article"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/hacker-archaeology-ep01-trojan-horse/) is authoritative.

> [!abstract]
> From the Ken Thompson Turing Award compiler secret door, the dead bull worship of monitoring port 31337, to gray dove reverse wall passage and the XZ Utils 500 millisecond terror: why is it easier to push the gate open from the inside when the wall is thicker?
> HyphenTech · 2026-11-26

　　On August 1, 1998, the 6th DEF CON Hacker Conference in Las Vegas erupted into laughter: a young hacker codenamed **Sir Dystic** gently pressed Enter, and the tray of a genuine Windows 98 computer popped out without warning, and then the desktop and password were instantly loaded onto the big screen. The computer hadn't been brute-cracked, nor had any system vulnerabilities exposed; the owner happily double-clicked a gadget and handed over supreme control to a stranger.

　　This is the longest-lived and most deceptive master of disguise in cybersecurity history—the **Trojan horse**. It completely splits the three easiest words to mix up like a mess: viruses are like parasites, having to spread by sticking to the host program; worms are like locusts, running around the world following network vulnerabilities without needing to click a mouse; but trojans neither replicate themselves nor spread actively; they directly replicate the tactics of the hollow Trojan horse from ancient Greece 3,000 years ago—if you can't break through the wall head-on, place an enticing "free gift" at the door, wait for the defenders to open the door themselves, pull them in, and then crawl out of their stomachs at midnight to unbolt the door.

![No copying or aggressive attacks, relying solely on tricking users into personally releasing the trojan mechanism to remove the city gate bolt from within](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep01-trojan-horse/image-img01-1fb7ab920e.jpg)

## 1. From the Turing Award compiler's seamless hidden door to the gray pigeon's "reverse wall-through" storm

　　The first to make chills run down one's spine with the "secret door hidden in trust tools" was Ken Thompson, co-founder of Unix and C and Turing Award winner. In 1984, in his Turing Award speech "[Reflections on Trusting Trust](https://dl.acm.org/doi/10.1145/358198.358210)," he revealed a top-secret experiment: instead of directly modifying Unix login source code, he replaced the **C language compiler** responsible for translating source code into programs—just compiling login programs with it automatically inserted a backdoor. Even if the source code was cleanly recompiled and recompiled into the compiler itself, this toxic logic would be passed down across generations into the new binary, and even if the entire source code was messed up, not a single line of flaws could be found.

![Original 1984 Ken Thompson Turing Award speech "Reflections on Trusting Trust"](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep01-trojan-horse/image-img02-e84786a71b.jpg)

　　In 1998, dial-up internet entered homes. The Texas hacker group "Dead Cow Cult (cDc)" in the US launched a remote control program called **Back Orifice** (a parody of Microsoft Enterprise Suite BackOffice) with just over 100 KB** of **100 KB**, which defaulted to listening to geek slang ports **`31337`**. However, the first Trojan had a flaw: it used a **forward connection**. The victim computer would open the port indoors and wait for external network access. Once home broadband routers and firewalls became widespread, all attempts to force external access would be blocked by the iron gate.

![After the forward connection is intercepted by the router's firewall, the remote control trojan fully turns and proactively reports from inside out](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep01-trojan-horse/image-img03-5a4ad4d563.jpg)

　　The real turning point that overturned router defenses came in 2001. At that time, internet cafes nationwide "Legend of Mir" were sold overnight. Programmer Ge Jun used Delphi to develop remote control software supporting **reverse connections** called **Gray Dove** (originally designed for enterprise network administrators repairing computers, even obtained software copyright in 2005): Infected computers no longer opened ports waiting for outsiders to knock, but instead proactively called the public domain control every few seconds to report to the control side's public domain!

　　The firewall, which only blocks outsiders from entering homes and ignores owners when they leave, is effectively ineffective. The underground black market quickly built a complete industry chain around Gray Pigeon: "upstream with immunity and shelling, midstream with cheating and hanging, downstream buying and selling broiler chickens by unit level." By the time the station was fully besieged and shut down in 2007, there were tens of thousands of variants, with millions of "broiler chickens" behind the scenes stealing equipment and online banking passwords day and night.

![The three-tier underground black industry chain formed around gray pigeons in the millennium: immunity from killing, shelling, external bundling, and broiler trading](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep01-trojan-horse/image-img04-1fd504a3e4.jpg)

## 2. Double-click the free tool for 0.1 seconds—what three moves does the trojan use to complete body possession?

| The Three Units of Possession Possession | The illusion you see at the front desk | Real action occurring in the background within 0.1 seconds |
| --- | --- | --- |
| 1. Binding camouflage and double suffix distraction techniques | Double-click the "Internal Data .pdf.exe" to open the real PDF or real modifier | By hiding known extension blind spots in the system, the bundled shell silently releases the trojan matrix in the background |
| 2. Port 443 encrypts reverse shell | No pop-ups on the computer, and the router thinks you're browsing HTTPS web pages normally | Actively initiates a 443 encrypted outbound to the public C2, binding cmd/bash input/output to the remote end |
| 3. Registry residency and legitimate process injection | Task Manager is exclusively stock processes like explorer.exe | Pinned in Run/Scheduled tasks to prevent restarts, and injected code into legitimate system process memory for backdoor invisibility |

![The most fatal human flaw: Follow the crack package instructions to manually disable antivirus protection and invite the thief into the house](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep01-trojan-horse/image-img05-8260f9805d.jpg)

## 3. 40 Years of Recurring Return to the Upstream Supply Chain: XZ 500 Milliseconds Horror and Self-Inspection in the AI Era

　　By 2026, no one will casually click on unfamiliar `.exe` anymore. Where did the trojan go? It circled around and precisely returned to the ultimate hunting ground Ken Thompson warned about 40 years ago—**open-source upstream supply chain poisoning**.

　　In the globally sensational Linux kernel compression library **`XZ Utils` Perfect Score Backdoor ([CVE-2024-3094](https://nvd.nist.gov/vuln/detail/CVE-2024-3094))** in March 2024, an attacker under the pseudonym Jia Tan patiently maintained code for free for two years, then became a core maintainer and stuffed the release build package into a hijacking `sshd` stealth trojan; If Microsoft engineer Andres Freund hadn't keenly detected that SSH login took about **500 milliseconds** longer than usual, tens of millions of cloud servers worldwide would have nearly been lost overnight.

![CVE-2024-3094 XZ Utils Supply Chain Poisoning: Global Hidden Door Detected by 500ms Login Latency Anomaly](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep01-trojan-horse/image-img06-0e691a3619.jpg)

　　Back to our development environment and local AI workstation, the trojan has already adopted three new identities: **highly imitation names, `pip`/`npm` poison packages, a diploma mill browser plugin claiming to unlock for free, and mysterious third-party MCP and Agent plugins**. Once local terminal read/write permissions are released, **0.1 seconds** can package and transfer the private keys of `.env` and `~/.ssh`. Usually, you can use the following read-only command to quickly scan your machine for unfamiliar processes running `443` reverse long connections, and tightly isolate the core key from untrusted plugins:

```bash

```

　　Over three thousand years, the city walls have grown thicker, but Trojans have never relied on forcefully smashing the walls—quitting the luck of shutdown, killing, and running software crackers. Instead, they lock untrustworthy open-source dependencies and AI tools into least privilege sandboxes to avoid personally pushing open the gates for outsiders.

## References and verification sources

- [Ken Thompson (1984) — Reflections on Trusting Trust (Original text of the ACM Turing Award speech)](https://dl.acm.org/doi/10.1145/358198.358210)
- [NVD — CVE-2024-3094 Official Vulnerability Archive for XZ Utils Upstream Supply Chain Backdoor](https://nvd.nist.gov/vuln/detail/CVE-2024-3094)
- [National Internet Emergency Center (CNCERT) Malicious Programs and Remote Trojan Prevention Notification](https://www.cert.org.cn/)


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
