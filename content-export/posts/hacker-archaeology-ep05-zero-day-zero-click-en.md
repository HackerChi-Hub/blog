---
title: "Getting hacked even without clicking links? $7 million zero-click vulnerability dismantled: 64-bit computers built in black-and-white fax images"
slug: hacker-archaeology-ep05-zero-day-zero-click-en
status: published
lang: en
translation_of: hacker-archaeology-ep05-zero-day-zero-click
translation_source: machine
source_sha256: 1f34ab24992eed3c
date: 2026-12-06
updated: 2026-12-19
summary: "The zero-click complete attack chain targeting Apple iMessage is priced between $5 million and $7 million on the public vulnerability purchase price list. This article breaks down two real cases: FORCEDENTRY (JBIG2 black-and-white images to create a 64-bit virtual computer) and the \"Triangulation Operation\" (30 years of ancestral font instructions plus undisclosed chip registers), and outlines three zero-cost defense lines that ordinary people can truly implement."
categories:
  - Tech
tags:
  - Security
  - Zero-day vulnerability
  - Zero-click attack
  - Hacking archaeology
cover: "/obsidian-assets/hacker-archaeology-ep05-zero-day-zero-click/cover.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
article_type: "article"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/hacker-archaeology-ep05-zero-day-zero-click/) is authoritative.

> [!abstract]
> Hacker Intrusion Archaeology [Issue 05 · Zero-Day Vulnerabilities and Zero Clicks]
> Don't rely on the interface, nor do you trick you into clicking any link: see the underlying automatic parsing chain that "every message changes ownership," and the real defense line that ordinary people don't need to worry about
> HyphenTech · 2026-12-06

　　In previous episodes, we dismantled Trojans, worms, and hacker hardware with personal plug-ins. But if an attacker neither gets close to your phone, tricks you into clicking any links, or even takes over the entire device without your screen turning on, how does that happen?

　　Looking at the publicly available vulnerability acquisition plan [Crowdfense Exploit Acquisition Program](https://www.crowdfense.com/exploit-acquisition-program/), on the $30 million fund's price list, the zero-click complete attack chain targeting Android is priced at **5 million USD**, and for Apple's messaging application, the bid is as high as **5 to 7 million USD**; Meanwhile, the defender [Apple Security Bounty](https://security.apple.com/bounty/categories/) doubled the base bounty for a remote kernel attack without user interaction to 2 million USD, and after bypassing locking mode and beta rewards, the highest single transaction exceeded 5 million USD. In 2021, the University of Toronto's Citizen Lab intercepted a real live sample codenamed **FORCEDENTRY** from a compromised Apple phone—the other party only sent a silent message, and the phone was silent and the screen was silent, so the device had already changed hands.

![Zero-click loopholes and public bounty offers](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep05-zero-day-zero-click/frame-01.jpg)

## 1. Why can a few lines of code sell for $7 million?

　　First, distinguish between these two commonly used terms. **Zero-Day vulnerability** refers to cracks in the software that the development team is unaware of, leaving them exactly zero days to patch. However, ordinary zero-day often tricks you into opening a malicious webpage or opening an unfamiliar document; What truly keeps top security teams up is the Zero-Day overlay plus **Zero-Click**.

　　Zero click means plainly: victims don't need to click links, add attachments, or enter passwords at all. As long as the malicious data packet is sent to your phone number or account, the intrusion is already completed in the background. You haven't even touched the screen, so why does the program start running on its own? The secret is hidden in the thoughtful design of the phone system. To ensure you instantly see thumbnails, GIFs, and formatting when you receive a message, the system's underlying image decoder, font engine, and document parser automatically disassemble and preprocess the packet before you can open it. You think you're cautious and haven't clicked anything, but it's actually the phone's auto-parsing component that presses the switch for the hacker first.

　　In contrast, on Crowdfense's price list, Safari's full link requires clicking a web link is priced between $2.5 million and $3.5 million, while Chrome is $2 million to $3 million—a price cut in half. The reason a few lines of code can sell at luxury prices is that modern phones have sandbox isolation, memory randomization, and hardware signatures all tightly soldered. A single small vulnerability can't break through, so three or four top-tier zero-day links must be pieced together into a sophisticated chain mechanism.

## 2. Build a 64-bit computer in a black-and-white fax image (FORCEDENTRY)

　　In September 2021, while analyzing a device compromised by Pegasus spyware, the Citizen Lab at the University of Toronto accidentally found a complete zero-click attack sample, codenamed [FORCEDENTRY (CVE-2021-30860)](https://citizenlab.ca/2021/09/forcedentry-nso-group-imessage-zero-click-exploit-captured-in-the-wild/), from system remnants. Apple then urgently pushed the iOS 14.8 patch on September 13. Three months later, [The Google Project Zero team released an in-depth teardown report](https://googleprojectzero.blogspot.com/2021/12/a-deep-dive-into-nso-zero-click.html) that struck the entire security community in shock.

　　Logically, Apple had already installed a heavy isolation sandbox called **BlastDoor** in iOS 14, trapping all external messages in separate compartments for disassembly, with all conventional tactics hitting the wall. But instead of going head-to-head with the latest module, attackers ransacked boxes and cabinets to target an almost forgotten ancient standard—**JBIG2**. JBIG2 was originally an image format specifically designed to compress black-and-white scans and fax images, with no even half a line of script code—not even prepared for program execution.

![FORCEDENTRY JBIG2 Image Gate Circuit Breakdown](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep05-zero-day-zero-click/frame-02.jpg)

　　The attacker rewrote a PDF file filled with malicious JBIG2 data into a GIF extension and silently sent it via iMessage. During automatic preview in the system backend, the JBIG2 decoder was called, triggering integer overflow when calculating the symbol dictionary size, tearing open a gap in out-of-bounds read/write memory. Normally, attackers would freeze because the black-and-white image decoder had no JavaScript, no loops, and no logical judgments. But these people used JBIG2 to overlay bitwise and, or, XOR, or bitwise operations to write **over 70,000 image segment instructions**—creating a virtual logic gate circuit out of thin air in phone memory, containing registers and a complete **64-bit adder and comparator**. Your phone thinks it's decompressing a black-and-white fax image in the background, but in reality, the image has grown a 64-bit virtual computer in its memory, calculating addresses, finding pointers, and directly breaking through the sandbox to take over the privileges. A Google Project Zero researcher left a comment at the end of the report: it's both astonishing and chilling.

## 3. 30 Years of Ancestral Font Instructions and the Mysterious Switch in the Chip (Triangulation Operation)

　　If manually manipulating a virtual computer in black-and-white images is already extreme enough, two years later, another real case directly penetrated the battlefield into the silicon chip layer. In December 2023, Kaspersky's Global Research and Analysis Team (GReAT) publicly disclosed their reverse dismantling of **Operation Triangulation** at the 37th Chaos Communications Conference and the [Securelist technical report](https://securelist.com/operation-triangulation-the-last-hardware-mystery/111669/), specifically targeting iOS 16.2 and earlier versions, welding four top-level zero-day vulnerabilities in one go.

![Triangulation Operation Four Consecutive Zero Days with Hardware Register Bypassing](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep05-zero-day-zero-click/frame-03.jpg)

　　The first step was still a silent iMessage attachment that directly triggered **CVE-2023-41990** remote code execution—the vulnerability was hidden in a rare command called **ADJUST** in Apple's TrueType font rendering engine. This command had remained in the codebase since the early 1990s, never written into public documentation, and was only completely deleted after the case was exposed. Thirty years ago, the ancestral code became the first sharp blade to tear open modern smartphones. Then the attacker loaded tens of thousands of lines of highly confused scripts, exploiting an integer overflow vulnerability in the XNU kernel memory mapping (CVE-2023-32434), reaching the very core of the kernel.

　　By architectural design, hackers should have crashed into Apple's self-developed chip hardware page protection layer **PPL**: hardware circuits would lock critical memory pages, and even with kernel read/write permissions, they couldn't change it. But after Kaspersky dismantled the last vulnerability, **CVE-2023-38606**, the attacker found a set of mysterious MMIO hardware registers inside Apple chips that even Apple's own system firmware had never called. As long as data was written to these physical addresses in a specific format, target physical addresses, and check hashes, the chip's hardware memory protection would fail and write permissions would be relinquished. Kaspersky candidly speculated in his report that this was most likely an unpublished debugging feature left by chip engineers or factory testing, since there was no reference in the system code, and even top reverse engineer experts couldn't figure out how the attacker first learned of this switch. After gaining the highest privileges, the attack chain ultimately implanted the **TriangleDB** spying platform only resides in runtime memory to ensure zero traces of the hard drive—once the device shuts down and reboots, or the memory is drained of power, the trojan disappears on the spot.

## 4. Calmly dismantle the three zero-cost hard lines against ordinary people

　　Hearing that even black-and-white images can be built on computers or chips with unpublished registers can be cracked easily leads to the illusion that "ordinary people can only lie flat." Let's start with authoritative statistics: According to Google's Threat Intelligence Team (GTIG) April 2025 [2024 Zero-Day Vulnerability Trend Report](https://cloud.google.com/blog/topics/threat-intelligence/2024-zero-day-trends), the total number of real exploited zero-day vulnerabilities worldwide was 63 in 2022, 98 in 2023, and dropped to **75** in 2024. Of these, nearly **44%** shifted to enterprise firewalls, routers, VPNs, and file transfer servers, while the number of opposition zero-day vulnerabilities directly targeting ordinary people's phones was actually half as low as the previous year.

　　The reason is very realistic: a zero-click attack chain priced at five to seven million dollars is a consumable that is used for a long time. Once used to cast a net on ordinary people, samples fall into the hands of security labs within days, and after the manufacturer releases the patch, millions of dollars are wiped out on the spot. What truly breaks through most ordinary people's computers and phones is not the sky-high zero-day, but the known old vulnerabilities (N-Day) where the manufacturer released patches long ago but you click "Notify Later" every day.

![GTIG Zero-Day Trend and Three Defensive Lines](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep05-zero-day-zero-click/frame-04.jpg)

　　Once you understand this practical constraint, ordinary people don't need to buy any mysterious security software; three zero-cost hard actions are enough:

- **First, install security updates for systems and applications as early as possible**: The moment the official patch is released, the $7 million weapon in hackers' hands will become ineffective on updated devices; Only outdated systems that haven't been upgraded for a long time will be exposed to publicly circulated old vulnerability tools.
- **Second, completely shut down and restart the phone once a week**: This is clearly listed in the NSA's [Mobile Device Best Practices](https://media.defense.gov/2020/Jul/28/2002465830/-1/-1/0/MOBILE%20DEVICE%20BEST%20PRACTICES%20FINAL.%20V3%20-%20COPY.PDF) official guide—top-tier Trojans like TriangleDB, which purely reside memory, can completely clear the resident chain once a week by powering off and rebooting.
- **Third, narrowing the attack surface of automatic background parsing**: conveniently disable automatic downloading and preview of stranger media in common chat apps; If the position truly faces high targeting risk, you can enable Apple's free built-in [Lockdown Mode](https://support.apple.com/en-us/105120) on iOS 16 and above, directly blocking most unfamiliar message attachments and complex web fonts, blocking the automatic decoding entry point from the source.

> [!quote] My judgment
> Zero-click attacks are never about magic, but about sneaking into the system's automatic parsing chain before you close the old spot. Installing system patches frequently, shutting down and restarting once a week, and turning off unnecessary autopreviews—most silent intrusions simply don't make it into ordinary people's pockets.

## Main sources of verification

- [Crowdfense Exploit Acquisition Program Official Acquisition Price List](https://www.crowdfense.com/exploit-acquisition-program/)
- [Apple Security Bounty Official Bounty Category Page](https://security.apple.com/bounty/categories/)
- [Citizen Lab: FORCEDENTRY (CVE-2021-30860) Sample Capture Report](https://citizenlab.ca/2021/09/forcedentry-nso-group-imessage-zero-click-exploit-captured-in-the-wild/)
- [Google Project Zero: FORCEDENTRY JBIG2 64-bit Virtual Circuit In-depth Breakdown](https://googleprojectzero.blogspot.com/2021/12/a-deep-dive-into-nso-zero-click.html)
- [Kaspersky Securelist: Operation Triangulation Hardware Register Bypass Report](https://securelist.com/operation-triangulation-the-last-hardware-mystery/111669/)
- [Google Threat Intelligence Group (GTIG): Zero-Day Exploit Trends in 2024](https://cloud.google.com/blog/topics/threat-intelligence/2024-zero-day-trends)
- [NSA Official Guide: Mobile Device Best Practices](https://media.defense.gov/2020/Jul/28/2002465830/-1/-1/0/MOBILE%20DEVICE%20BEST%20PRACTICES%20FINAL.%20V3%20-%20COPY.PDF)
- [Apple Support: About Lockdown Mode](https://support.apple.com/en-us/105120)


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
