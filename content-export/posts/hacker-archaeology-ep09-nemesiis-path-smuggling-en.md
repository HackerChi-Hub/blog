---
title: "Ultra-long URL stealing master keys: NemesIIS vulnerability dismantled"
slug: hacker-archaeology-ep09-nemesiis-path-smuggling-en
status: published
lang: en
translation_of: hacker-archaeology-ep09-nemesiis-path-smuggling
translation_source: machine
source_sha256: d925e42f30f22111
date: 2026-12-11
updated: 2026-12-19
summary: "No login, no phishing, a distorted URL over 259 characters broke through 3,247 IIS servers in 48 hours and stole machineKeys. Reviewing 25 years of fourth-generation path smuggling and local sandbox verification."
categories:
  - Thoughts
tags:
  - AI
  - News
cover: "/obsidian-assets/hacker-archaeology-ep09-nemesiis-path-smuggling/cover-a04b78e572.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
article_type: "article"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/hacker-archaeology-ep09-nemesiis-path-smuggling/) is authoritative.

> [!abstract]
> From the 2000 IIS dual decoding and Nginx/Tomcat semicolon misalignment, to the recently exposed CVE-2026-142748 Level 3 gear: Why was a clean backup reinstalled only after a few hours of hackers breaking in?
> HyphenTech · 2026-12-11

　　After discovering the Windows server had been affected, an organization took a clean old backup overnight to fully restore the server online, thinking it had completely eliminated the hidden danger. But within a few hours, hackers swaggered in again—because the first time they entered, the attacker didn't rush to install a mining trojan or have the server connect to the network to trigger firewall alerts. Instead, they casually slipped the master key **`machineKey`** for issuing login credentials on the entire ASP.NET server inside a normal web response package.

　　This is the high-risk nuclear bomb **NemesIIS (CVE-2026-142748, CVSS 9.8 points)** that will ignite the global security circle in December 2026. The attacker didn't need an account password or send a single phishing email, only sending a malformed URL over **259 characters** to a Microsoft IIS server with the default classic ASP.NET enabled.

　　On December 8, Microsoft released a patch, and on December 9, a large-scale sweep of the public network occurred and was targeted by the United States [CISA is listed on the Known Field Utilization List](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) ; By the evening of December 10, the security team Huntress had observed **3,247 **affected servers** within its visible range, involving about **2,945** organizations (Note: this is the team's observation record at the time, with the first being the number of machines, the second being the number of institutions). A full 25 years have passed, so why can a string of characters in the URL bar still strip away the default defenses of big companies?

![A long, malformed URL without login breaks through the default defense line of the parser temperature difference](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep09-nemesiis-path-smuggling/image-img01-e3adf19053.jpg)

## 1. The front door security guard and the backyard vault each hold a dictionary: Decoding the history of failures in the first two generations

　　When many people hear about "URL crossing boundaries," their first reaction is that programmers forgot to block `../` path traversal. It's really not that simple—forgetting to install security gates is called basic negligence. In the past 25 years, almost all cases that have truly penetrated industrial-grade servers have been half a step behind the parsers in understanding the same string of characters, known in the security circle as the parser differential.

　　Turning the clock back to October 2000, Microsoft IIS 4.0 and 5.0 had security checkers standing at the entrance specifically to kill `../`. The hacker didn't write slashes directly in the website but instead wrote a non-standard, extremely long Unicode code `%c0%af`: The security guard at the entrance saw no dots, no slashes, no backslashes, and the green light allowed passage; After handing the characters to the backyard file loader, the loader slowly performed a Unicode decoding process, `%c0%af` reverted to a true slash on the spot, and the system drive started using `cmd.exe` from the root directory of the website.

![CVE-2001-0333 Dual Decoding Vulnerability: Front Door Releases Once Released, Backyard Hand Fails to Unlock a Second Attempt](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep09-nemesiis-path-smuggling/image-img02-e28b49fb83.jpg)

　　Microsoft quickly moved the decoding to before security, but less than half a year later, in May 2001, the famous **[CVE-2001-0333](https://nvd.nist.gov/vuln/detail/CVE-2001-0333) double decoding vulnerability was exposed: the code was decoded once before security, but the underlying filename was solved a second time during the processor handover! The hacker wrote the backslash code twice as `%255c`; the first decoding became `%5c` to get by, and the second backyard decoding snapped back to `\`, and the door still opened wide.

　　In the microservices era where reverse proxies became widespread, gatekeepers became two, and dialect conflicts became even more deadly. At the 2018 Black Hat Conference in the US, security researcher Orange Tsai demonstrated the most common enterprise combination of **Nginx + Tomcat**: when a request is written `/api/..;/admin` At that time, the front door Nginx did not recognize the semicolon, so it was taken `..;` It should be made public `api` A regular subfolder with a strange name in the directory is allowed to be allowed directly; Backyard Tomcat strictly follows Java Servlet specifications. The first step is to delete the semicolon path parameter—once the semicolon is removed, the two points are pasted on the spot `../` , stepping into a management backend that is not open to the public.

　　Even on a single server, the [Apache HTTP Server security bulletin](https://httpd.apache.org/security/vulnerabilities_24.html) still contains a chain reaction from October 2021: when rewriting `server/util.c` `server/util.c` lines 561 to 596** `ap_normalize_path`, line **572** only recognized the dot but missed hexadecimal `%2e`; The overnight patch 2.4.50 only blocked the previous decoder function and missed the latter. White Hat applied double encoding and was breached again the next day, forcing the official reissue of 2.4.51 three days later.

![Nginx and Tomcat Trigger Backdoor for Overstepping Authority by Clashing with Two Legal Industrial Standards](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep09-nemesiis-path-smuggling/image-img03-3ac56120ea.jpg)

## 2. Dismantling NemesIIS Stage 3 Precision Gear: Length Downgrade + Antique Brackets + Compiler Escape

　　With the question of "what was checked earlier, who else is modifying it afterwards?" Looking again at the recently exposed **CVE-2026-142748**, the attack chain restored by Unit 42 and Field Effect resembles three tightly interlocked gears:

　　**First-level gear, using the 259-character limit to force security checks to downgrade. **Windows is burdened with the historical **259-character** path limit burden. Attackers deliberately stuff URLs with multi-dot segments with more than three dots, pushing the path past 259 characters and forcing ASP.NET path checks into outdated downgrade branches; However, the `HTTP.sys` kernel driver, IIS, and ASP.NET misunderstand the three-dot mark, so the request jumps directly out of the website directory and finds the built-in `.aspx` file included in the system's `WinSxS` directory.

　　**The second-level gear, using the misalignment of cookie-free session brackets from 20 years ago to swallow proprietary content. **In earlier years, to support old mobile browsers that did not support cookies, ASP.NET allowed session tokens to be written as `/(X(...))/` and inserted in the middle of the path, overwritten by the dynamic library `aspnet_filter`. Attackers combined cookie-free parentheses with `..?` to trigger pointer misalignment: the front door IIS thought the question mark was just a normal query parameter, but when the backdoor split, the pointer slid over the head, swallowing the entire load after the question mark into the file path.

![NemesIIS Level 3 Gear: Ultra-long path degradation, cookie-free pointer slippage, and dynamic compiler instruction evasion](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep09-nemesiis-path-smuggling/image-img04-29c4c03628.jpg)

　　**Third-level gear, split with Unicode line breaks `#ExternalSource` for real-time compile execution. **Classic ASP.NET generates VB.NET source code and debugging in the background when page requests are received. `vbc` Compiles in real time, and writes the file path into `#ExternalSource` positioning instructions, but unfortunately omits special character filtering!

　　The Unicode double quotes and **`U+2028` line separators smuggled in through the pointer cracks instantly broke into two lines of the original path in quotes, and the latter half of the string escaped into top-level VB.NET code and started running directly in IIS's `w3wp` worker. Acronis' **48-hour** forensic report also caught a shocking detail: a domain controller server with public network exposure managed to squeeze in **3 dials** of unknown hackers within **5 hours**, all aiming for silent extraction `machineKey`.

![Offline attack 48 hours forensic: no external connections, no trading, silently smuggling and stealing machine keys](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep09-nemesiis-path-smuggling/image-img05-439a1998fd.jpg)

## 3. Offline sandbox verification and three-step self-check for the M5 Pro to save your device

　　To intuitively verify the temperature difference between "front-door release URL and backdoor compiled code," I wrote two fully offline, zero-attack Python simulation sandboxes on my M5 Pro. Constructed a **276-character** harmless test path (including three-dot segments, cookie-free parentheses, and `..?`): Simulated front door security only looked at the short path before the question mark and treated the three-dot as a regular directory name, taking **0.01 milliseconds** to determine release; After handing it over to the backdoor parser simulating 259-character downgrade and session stripping, the question mark boundary disappeared immediately, and the trailing parameters with `U+2028` line separators were perfectly splintered into the target path, directly splitting the `#ExternalSource` comment line into two independent syntax nodes.

![M5 Pro Offline Sandbox: 276-character simulation path for split temperature difference between front and rear doors](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep09-nemesiis-path-smuggling/image-img06-f22d053765.jpg)

| Era and bug codes | Front door parser viewpoint | Rear door actuator view | Ultimately, the consequences of overstepping authority |
| --- | --- | --- | --- |
| 2000–2001 · IIS %c0%af / CVE-2001-0333 | No plaintext found: /, after single decoding, it still remains %5c | The loader performs very long Unicode or a second decoding restore slash | Exit the root directory to execute system cmd |
| 2018 · Nginx + Tomcat semicolon misaligned | /api/..; /admin is considered a normal subpath for the public directory | Strip according to Servlet specification; Parameters merged into : /admin | Bypassing the gateway to enter the internal network management backend |
| 2021 · Apache 2.4.49/50 (util.c) | Line 572 only blocks the plaintext dot, omitting hexadecimal %2e | Downstream secondary decoding and restoration: / Stepping out of directory | Read host files and perform CGI remotely |
| 2026-12 · NemesIIS (CVE-2026-142748) | After the question mark, use the regular parameter; after the dot mark, use the regular table of contents | >259 character downgrade + cookie-free slip + U+2028 line break | vbc compiles RCE in real time and steals machineKey |

　　As long as you or your company has a Windows server in your hands—even if you don't have an official external website, as long as you can access the Exchange mailbox portal, SharePoint, or remote desktop portal on the public network, immediately complete these three steps in order (just install updates or restore backups, and the old key can still open the door):

```powershell

```

　　Installing updates solves vulnerabilities, restoring backups fixes system states, and only rotating leaked credentials can completely nullify the old key a hacker stole from. The only iron rule left by 25 years of path smuggling for all architects is this: the most dangerous moment in a building is never when the security door isn't thick enough, but when the front door security, central control corridor, and backyard vault each flip through a mismatched dictionary.

## References and verification sources

- [CISA Known Exploited Vulnerabilities (KEV) Official Directory](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [Apache HTTP Server 2.4 Official Historical Security Vulnerability Patch Record](https://httpd.apache.org/security/vulnerabilities_24.html)
- [NVD — CVE-2001-0333 Microsoft IIS Dual Decoding Vulnerability File](https://nvd.nist.gov/vuln/detail/CVE-2001-0333)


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
