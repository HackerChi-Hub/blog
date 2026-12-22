---
title: "A miscalculation caused one-tenth of the hosts on the entire network to cripple the denominator, $10.69 forced a halt to the global ransomware crisis: Forty years of network worm archaeology"
slug: hacker-archaeology-ep03-network-worms-en
status: published
lang: en
translation_of: hacker-archaeology-ep03-network-worms
translation_source: machine
source_sha256: a3974ee919fb4e4b
date: 2026-12-01
updated: 2026-12-19
summary: "From 23-year-old graduate student Morris in 1988 miswriting a 1/7 chance of paralyzing 6,000 early internet hosts, to the shockwave of shutdown in 2003 that shattered thousands of nuclear centrifuges in Stuxnet, and then to the WannaCry crisis when a 22-year-old spent $10.69 on a domain name and forced it to shut down. An article thoroughly explains how network worms automatically split along network cables, and the two ironclad rules that protect computers and local large model ports today."
categories:
  - Tech
tags:
  - Security
  - Network worms
  - WannaCry
  - Earthquake net
  - Hacking archaeology
cover: "/obsidian-assets/hacker-archaeology-ep03-network-worms/cover.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
article_type: "article"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/hacker-archaeology-ep03-network-worms/) is authoritative.

> [!abstract]
> Hacker Intrusion Archaeology [Issue 03 · Network Worm]
> No need to coax you into clicking links, nor parasitic files: watch a piece of code scan ports yourself, follow network cable exponential fission, and explain why running large models locally must never listen to 0.0.0.0
> HyphenTech · 2026-12-01

　　Late at night on November 2, 1988, the administrators at MIT and Berkeley data centers encountered a strange incident: rows of expensive minicomputers had neither unfamiliar floppy disks inserted nor opened suspicious programs, yet the hard drive lights flickered wildly, freezing and freezing within hours. By dawn the next day, from Harvard and Princeton to NASA laboratories, a total of **6,000 (one-tenth)** of the roughly 60,000 computers on the network had completely crashed. Even more absurd, it was not enemy agents who triggered this early Internet Disaster but a 23-year-old graduate student at Cornell University who miscalculated a small reentry probability while coding.

　　This is the weapon in cybersecurity history that requires the least human cooperation—the **Network Worm**. Trojans have to coax you into double-clicking to get in, viruses parasitize legitimate files waiting for copying; Only worms act like cruise missiles with built-in radar and ammunition, scanning neighboring machines along network cables, breaking in on unclosed system ports, and immediately using a new computer as a springboard to fission automatically within seconds.

![1988 Morris Worm and the Automatic Fission Mechanism of Network Worms](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep03-network-worms/frame-01.jpg)

## 1. 1988 Morris Worm: An Early Internet Disconnection Triggered by a `1/7` Probability

　　The first generation of worms was born in 1988, in that defenseless academic genocratic land: there were only about 60,000 machines on the entire internet, connected to either prestigious universities or national laboratories, and even the email system backend debugging switches were left open. Twenty-three-year-old Cornell graduate student **Robert Tappan Morris**—whose father was a Bell Labs veteran and then chief scientist at the National Center for Computer Security at the NSA—originally just wanted to write a small program to "count people door to door" to see just how big the internet really was. To avoid following the clues to Cornell, he borrowed an MIT machine at 8:30 p.m. on November 2nd to release this program with only 99 lines of bootstrap code.

　　Morris installed three keys on the worm: the first poked the `sendmail` mail service into DEBUG debug mode that was left on by default; the second used the `fingerd` daemon to query online status—the `gets()` function in the source code that only left a 512-byte buffer but didn't check input length. He sent over a 536-byte ultra-long payload to precisely overwrite the return address and opened the remote command line; The third one followed the trust list and added a built-in 432-word weak password dictionary to test locking. Morris originally wrote handshake codes to prevent repeated infection, but fearing the administrator would fake a "there's someone in the room" response to trick the worm into leaving, he added a fatal rule: **Even if the other party answers that the worm is infected, there is still a one-seventh (`random() % 7 == 0`) chance to forcibly insert another copy**.

　　He underestimated the exponential compounding in high-speed LANs: within minutes, a machine was crammed into hundreds of identical processes, and memory and CPU were drained on the spot. By midnight, when he hurriedly sent a warning letter to a Harvard friend, the nationwide mail relay stations had already been blocked by his own worm. It wasn't until Professor Spafford and other geeks at Purdue University stayed up late decompiling and decompiling source code that the storm was finally stopped. Morris became the first person convicted under the U.S. Computer Fraud and Abuse Act (3 years probation, 400 hours of community service, and a $10,000 fine), but his later years were unstoppable: he founded a company and sold it to Yahoo, co-founded Y Combinator in 2005, and returned to MIT as a tenured professor at the crime site; The floppy disk containing the source code from that year is now displayed at the Computer History Museum.

## 2. Shock Waves and Seismic Networks: From `shutdown -a` to Shattering Thousands of Nuclear Centrifuges

　　Fifteen years later, with the widespread adoption of home broadband, worms became a nightmare for ordinary computer users. In August 2003, just after installing Windows XP and plugging in the network cable, before the mouse could move, a cold, **60-second forced restart** countdown popped up right in the center of the screen—this was the **Blaster** that swept through millions of computers. It exploited an overflow vulnerability in Microsoft's RPC DCOM on **TCP port 135**. At that time, the system firewall was not enabled by default, and public IPs were directly exposed to segment scanning. Countless people learned the first lifesaver command of their lives: `shutdown -a`.

![Shock wave 135 port physically isolating from seismic net penetration](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep03-network-worms/frame-02.jpg)

　　By 2010, the worm had directly crossed digital screens and become physical weapons capable of crushing steel. Security personnel discovered the most sophisticated beast in human code history on a Belarusian computer—the **Stuxnet**. It stuffed **four Windows zero-day vulnerabilities** in one go, attached digital signatures of stolen legitimate hardware vendors, and relying on a contractor's USB drive to ferry them into the completely offline internal network of Iran's Natanz underground nuclear facility, then swept through the entire factory via LAN printing and sharing ports. They found the main unit was not connected to the Siemens **S7-300 / 417** industrial controller, so it was stuck on the spot; Once the frequency converter controlling the uranium enrichment centrifuge was locked, the speed was secretly pushed from the normal 1,064 Hz to 1,410 Hz, sped wildly for fifteen minutes, then dropped to 2 Hz, shaking violently, while looping the "everything is normal" fake video to the main control room's large screen until nearly a thousand centrifuges were destroyed during resonance.

## 3. WannaCry hits the global brakes at $10.69

　　The Pandora's box opened by the state will eventually fall back on ordinary people. In April 2017, the NSA's safest weapon **EternalBlue** was publicly leaked, specifically targeting Windows file-sharing services **TCP port 445** (MS17-010). Just one month later, on Friday, May 12, the ransomware worm **WannaCry** erupted, sweeping over 200,000 devices in over 150 countries worldwide: operating tables in UK public hospitals were forced to shut down, German railways screens turned blood-red, and many university dormitories and gas station intranets were locked in large areas—if even one computer in a building hadn't had a security patch for March, port 445 would be breached, and all unpatched computers in the building would be affected.

![WannaCry vs. $10.69 Kill-Switch domain reversal](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep03-network-worms/frame-03.jpg)

　　At the critical moment, 22-year-old British security researcher Marcus Hutchins discovered while reverse analyzing code in his bedroom that before encrypting anything, the worm would first detect a string of gibberish-like unregistered domains. He casually spent **$10.69** to buy the domain and point it to the test server—unexpectedly, this was the sandbox check (Kill-Switch) left by the author. Countless worms worldwide connected to the domain, thinking it had entered the security analysis room, and immediately stopped and committed suicide. The ten dollars slammed on the brakes for the world.

## 4. Three hard lines of defense and two bottom lines that local AI operators must uphold

　　After reviewing the worm for forty years, defenders relied on three hard lines of defense to hold it back: first, the operator's backbone network defaulted to blocking high-risk shared ports like 135 and 445; second, the system defaulted to firewall and address space randomization (ASLR), causing blind overflow loads to hit a brick wall; third, zero-trust microsegmentation on the internal network, no longer running into a "single door, walk through the whole building" of large parlor shops.

![The Three Hard Lines of Defense for Network Worms and the Ironclad Rules of Local AI Ports](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep03-network-worms/frame-04.jpg)

　　Returning to our own computers and today's daily environment of locally deployed large models, there are only two rules for survival:

1. **High-risk system patches never delay, shut down port 445 without LAN file sharing**;
2. **When running Ollama, vLLM, or various open-source agent gateways locally, the listening address is strictly locked `127.0.0.1`**, never for convenience, bundled into a full network or internal network running naked `0.0.0.0`.

> [!quote] My judgment
> Trojans gamble on people's momentary greed, while network worms only pick the laziest weak spot in the entire network. In an interconnected environment, no machine can remain unaffected; Patching and locking local service monitoring at `127.0.0.1` means not delivering explosives to the entire intranet.

## Main sources of verification

- [Purdue Technical Report CSD-TR-823 (Eugene H. Spafford, 1988 Morris worm analysis)](https://spaf.cerias.purdue.edu/tech-reps/823.pdf)
- [Symantec Security Response: W32.Stuxnet Dossier (Symantec Technology White Paper)](https://docs.broadcom.com/doc/security-response-w32-stuxnet-dossier-en)
- [Microsoft Security Bulletin MS17-010 (Eternal Blue SMBv1 Vulnerability Bulletin)](https://learn.microsoft.com/en-us/security-updates/securitybulletins/2017/ms17-010)
- [MalwareTech: How to Accidentally Stop a Global Cyber Attacks (WannaCry Kill-Switch Review)](https://www.malwaretech.com/2017/05/how-to-accidentally-stop-a-global-cyber-attacks.html)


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
