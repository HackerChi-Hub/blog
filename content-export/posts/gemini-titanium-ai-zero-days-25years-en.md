---
title: "Dig a hundred zero-day holes in 48 hours: Google locks down security AI and 25 years of old issues"
slug: gemini-titanium-ai-zero-days-25years-en
status: published
lang: en
translation_of: gemini-titanium-ai-zero-days-25years
translation_source: machine
source_sha256: 8fca5834ab1f9581
date: 2026-12-23
updated: 2026-12-23
summary: "From Wiz's 15-minute uncertified cloud barrier in blind testing, to the 1998 OpenSSL, 2003 Linux kernel, and 2008 motherboard UEFI firmware chain failures: exposing the time scissors gap and three layers of self-defense to uncover AI grievances."
categories:
  - Thoughts
tags:
  - AI
  - News
cover: "/obsidian-assets/gemini-titanium-ai-zero-days-25years-en/cover-en-5d09f052e3.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
article_type: "article"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/gemini-titanium-ai-zero-days-25years/) is authoritative.

> [!abstract]
> From the 15-minute Wiz blind test that broke through the cloud boundaries, to the 1998 OpenSSL, 2003 Linux kernel, and 2008 motherboard UEFI firmware chain failures: when the hole is compressed to fifteen minutes, the three lines of defense for ordinary developers are safeguard.
> HyphenTech · Security and underlying principles · 2026-12-23

　　** In 48 hours, 5 external security research teams unearthed over 100 zero-day vulnerabilities that had never been publicly disclosed across the entire internet. ** This is not a hacker movie trailer, but a December 16, 2026 interview with Google DeepMind Distinguished Research Scientist Raluca Ada Popa [Google's official security blog](https://blog.google/technology/safety-security/) The real battle report was revealed.

　　The model behind this is called **Gemini Titanium**—Google's cutting-edge model specifically designed for cybersecurity offense and defense. What's intriguing is that as soon as the report was released, Google immediately locked it into the highest-level access black box, refusing to open APIs to the public, and you can't buy it with money.

![google_blog](https://hyphentech.top/obsidian-assets/gemini-titanium-ai-zero-days-25years/image-google-blog-81410de201.webp)

　　Why does Google hide its sharpest AI, keeping it from ordinary people? If you put together the major cases that have erupted in the security circle over the past year, you'll find: **Cutting-edge AI is doing something that keeps global infrastructure maintainers up at night—uncovering twenty-five years of old code embedded in the internet's foundation, one by one. **

## 1. 370 hours of zero revenue vs. 15 minutes of sneaking through the wall to gain power: Why Google locked the door behind the scenes

　　What truly made frontline safety engineers gasp wasn't just the summary of "breaking through a hundred zero-day holes in 48 hours," but the two sets of head-to-head test comparisons that accompanyed it.

　　The first group came from Google's own Chrome security team. They connected Gemini Titanium into the automated code repair agent `CodeMender` and directly threw it into tens of millions of lines of Chromium C++ codebase for practical use. As a result, ** they dug up 140 new vulnerabilities that had never been discovered by humans before, with an effective hit rate five times that of comparable comparison models**; And it didn't just nitpick and do nothing; in **over 97%** cases, the quality of patches it casually provided clearly outperformed baseline models.

![codemender_stats](https://hyphentech.top/obsidian-assets/gemini-titanium-ai-zero-days-25years/image-codemender-stats-af4130f7c0.webp)

　　The second set of data comes from the official joint technical review by cloud security giant [Wiz](https://www.wiz.io/blog). The Wiz team spent three months working with DeepMind, integrating Titanium into their own automated red team penetration framework `Wiz Red Agent` for a real blind test at a cloud shooting range.

　　Facing the same complex cloud perimeter environment, **the previous generation AI penetration agent spent over 370 hours (a full half month) inside without identifying a single high-risk vulnerability**; After Gemini Titanium took over, it traced an extremely hidden JavaScript file path, precisely bypassing internal proxy whitelist restrictions and directly bypassing unauthenticated cloud access rights—**from catching the first clue to fully bypassing the firewall and seizing authority took only 15 minutes. **

![wiz_red_agent](https://hyphentech.top/obsidian-assets/gemini-titanium-ai-zero-days-25years/image-wiz-red-agent-0b9fc60f20.webp)

![wiz_chain](https://hyphentech.top/obsidian-assets/gemini-titanium-ai-zero-days-25years/image-wiz-chain-a60a10b92e.webp)

　　Seeing this efficiency, almost every developer's first reaction is: Can I apply for an API to scan my company's business code and servers? The answer is straightforward: **No way.** **Google has set up a strict scrutiny wall called `Fairwind Beacon`, which only allows critical infrastructure operators, allied government agencies, and a handful of top security vendors like CrowdStrike, Palo Alto Networks, SentinelOne, and Mandiant to pass multiple background checks; Even after background checking, the unit price is as high as **$6 per million input terms, $30 per output**.

　　Google's shutdown certainly concerns about preventing automated zero-day weapons from reaching the black market, but looking deeper, the business logic is equally exposed: **In the past, big companies competed over whose chat models could write poems and solve problems; now it's about who holds the fifteen-minute automatic red team that can break through the cloud boundaries. **Google just spent huge sums to acquire Wiz, then immediately locked Titanium between `Wiz Red Agent` and its own defenses, blocking abuse accountability and simultaneously building a top-tier enterprise-level security moat that others can't buy for little money.

## 2. Four Groundbreaking Case Files: Google Can Lock Its Own Black Box but Cannot Lock 25 Years of Bottom-Tier Debts

　　The problem is, Google can lock down Gemini Titanium, but it can't prevent the entire large model's inference capability from crossing a critical point. Looking at the four heavyweight vulnerability files already publicly proven in 2026, the shortest incubation period is 4 years, the longest spanning **28 years**:

| Underlying infrastructure | Code mine-laying year | Duration of incubation | Vulnerability number / core mechanism | AI discovery methods |
| --- | --- | --- | --- | --- |
| OpenSSL (legacy of SSLeay) | 1998–2000 | Around 26–28 years | January 2026: 12 CVE all-inclusive + CVE-2026-28386 | AISLE self-auditing platform & Anthropic Mythos independently exposed the issue |
| Linux kernel (NFSv4 / encryption) | March 2003 / 2017 | 23 years / 9 years | 1024B inserts 112B heap replay cache; CVE-2026-31431 Copy Fail | Nicholas Carlini uses Claude Code + Bash loops to dig through the source code file-by-file |
| TianoCore EDK II firmware | April 2008 | 18.5 years | CVE-2026-97631 PXECUTE (CVSS 9.5 Remote Execution Before Power-on) | Google and Anthropic each independently uncovered their own AI pipelines |
| Zcash Orchard Privacy Pool | Around 2022 | 4 years | A cryptographic logic flaw in forging tokens out of thin air without disrupting the general ledger balance | Security researchers called Claude Opus 4.8 to conduct a deep audit and found the following findings |

　　Let's first look at the cornerstone of HTTPS encrypted communication across the entire network: **OpenSSL**. After decades of back-and-forth review by cryptographers worldwide, it should have been thoroughly reviewed long ago; As a result, the **12 security vulnerabilities** released at once by OpenSSL in January 2026 were all fully covered by the same AI autonomous auditing platform **AISLE**, with many flaws traced back to the legacy code of the early `SSLeay` from 1998~2000.

　　It was announced in April [CVE-2026-28386 Official vulnerability record](https://www.cve.org/CVERecord?id=CVE-2026-28386) The security circle was surprised to discover: **The AISLE platform and Anthropic's internal model Mythos independently collided with the same zero-day hole. **This means that the old bugs in the deep-water zone no longer rely on a flash of inspiration from a genius researcher—as long as computing power pushes through, whoever scans first is only a matter of time.

![cve_openssl](https://hyphentech.top/obsidian-assets/gemini-titanium-ai-zero-days-25years/image-cve-openssl-1bd838d3a2.webp)

　　The second case file didn't even use a black-box model. Anthropic researcher Nicholas Carlini shared his "homemade method" at a security conference: directly using the publicly available **Claude Code**, wrapping a minimalist Bash loop script on top, letting the model crawl through the Linux kernel source code one file after another, forcibly digging up an NFSv4 remote heap buffer overflow vulnerability written in the kernel since **March 2003** (two years before Git was born), and lying dormant for **23** years**—when two clients cooperate, the server forcibly inserts the lock holder identifier of about **`1024` bytes** into a replay cache with only **`112` bytes**, instantly overwriting the kernel heap memory.

　　That same year, another vulnerability in the Linux kernel encryption module that had been dormant for nine years also shocked cloud vendors `Copy Fail` ([CVE-2026-31431 record](https://www.cve.org/CVERecord?id=CVE-2026-31431)). Ordinary low-privilege users could directly overwrite the read-only page cache with `splice` system calls, reliably achieving local privilege escalation and container escape.

![cve_linux](https://hyphentech.top/obsidian-assets/gemini-titanium-ai-zero-days-25years/image-cve-linux-d31e864726.webp)

　　The third case file goes straight to before the operating system boots. The common ancestor of most servers and personal motherboard UEFI firmware worldwide, **TianoCore EDK II**, has a PXE network card boot driver since **April 2008** that hides a fragmented ICMP error packet length miscalculated due to an out-of-bounds write vulnerability, code-named `PXECUTE`([CVE-2026-97631 record](https://www.cve.org/CVERecord?id=CVE-2026-97631), with a danger score as high as **9.5**).

　　When a machine powers on and starts the network without even a trace of the operating system, attackers on the same LAN can bypass secure boot and remotely execute code using distorted packets. Moreover, in May 2026, `Claude Opus 4.8` the Zcash Orchard privacy pool uncovered a logic vulnerability that had been dormant for four years—tens of millions of lines spanning twenty years of call chains, humans can be dizzy by two hours of observation, while AI can persistently follow the clues day and night in a long context.

![cve_edk2](https://hyphentech.top/obsidian-assets/gemini-titanium-ai-zero-days-25years/image-cve-edk2-d7f2646f44.webp)

## 3. curl Forced to Shut Down 7-Year Bounty Program: Don't Confuse "AI Garbage Noise" with "15-Minute True Killer"

　　When people hear about AI mass-cleaning old vulnerabilities for humans, many people instinctively think: if old holes are dug up and filled, won't the internet be completely secure? In reality, it's the opposite—the first to be crushed are frontline open-source maintainers. **

　　On January 31, 2026, billions of devices worldwide will have built-in `curl` Founder Daniel Stenberg announced in a lengthy post: **Permanently shutting down the curl bug bounty program, which has been running for 7 years and has distributed a total of 81 prizes** (see details). [Daniel Stenberg blog announcement](https://daniel.haxx.se/blog/)) .

　　The reason is especially painful—after large models became widespread, many people eager to cash in on bounties used cheap prompts to bulk scan code, dumping all the invented functions and hallucinatory spam reports into the submission box, draining maintainers of energy just by refuting them one by one in the garbage heap every day. But in stark contrast, when facing the same `curl` source code, professional AI audit systems were shockingly accurate. Stenberg then publicly wrote down a set of real numbers from the geek circle flooding the screen: **`Mythos: 0 / AISLE: 29`**.

![curl_bounty](https://hyphentech.top/obsidian-assets/gemini-titanium-ai-zero-days-25years/image-curl-bounty-682dbd1d65.webp)

> [!warning] The truly fatal "time scissors gap"
> Many people confuse two completely opposite things: an ordinary person casually throwing a prompt creates spam report noise; while cutting-edge security AI equipped with symbol execution, sandbox compilation, and red team toolchains has already reduced the time needed to dig true zero-day holes to 15 minutes. AI digs a hole in just fifteen minutes and patches in just a few hours, but millions of enterprise servers, home routers, and motherboard BIOS worldwide take months or even years from issuing announcements and testing compatibility to actually patching the BIOS.

## 4. Don't wait for big players to make up for old issues: Three hard lines of defense developers and regular players can take place today

　　The attacker's cost of finding holes has dropped to rock bottom, while the defenders' farming cycle is still the same as the old ox pulling the old cart. Expecting "waiting for the upstream to fully patch up 25-year-old holes before running smoothly" is simply unrealistic. The three ironclad rules that truly apply immediately in our own hands are these:

- **First, close all accessible access points and minimize the exposed surface. **Take the 9.5-point motherboard firmware vulnerability `PXECUTE` mentioned earlier: 99% of PCs and office PCs don't even need a network card PXE network boot—restart into the motherboard BIOS and set `Network Boot / PXE` to Disabled. This 18.5-year-old hole is instantly voided on your machine. The same applies to developers and cloud servers: remove unused NFS shares, debug ports, and outdated kernel modules; never tie the database to the local AI interface `0.0.0.0` and go to the public network.
- **Second, upgrade "code run by intuition to static pre-auditing + hard lock on dependency hashes." **Before pulling external open-source repositories, GGUF weights, or MCP plugins, lock the commit version and SHA-256 hashes. Before merging code, run a deterministic offline static scan and permission self-check locally (this is also the original intention behind my built-in read-only local security checkup toolchain in [LocalBrain](https://hyphentech.top/localbrain-local-ai-box/)), first blocking low-level configuration loopholes outside.
- **Third, the default periphery will eventually be breached, locking the master key into the least privilege sandbox. **Daily browsers, third-party scripts under test, cloud production keys, and core private keys must never be mixed in the same high-privilege home directory; Sensitive configurations are loaded with read-only permissions, and high-risk commands are forced to manually verify the data. Even if the peripheral software really exposes a zero-day tunnel hidden for twenty years, attackers who sneak in will only see an empty room.

　　The era of "writing too deep code and hackers can't fully dig through it quickly" as moats is over. What determines your machine's security is never how well you hide vulnerabilities, but how thoroughly you hide exposed surfaces and lock permissions tightly.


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
