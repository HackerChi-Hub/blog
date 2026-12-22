---
title: "OpenAI and Anthropic issue rare joint crypto alert: AI hits classic crypto vulnerabilities, which websites are still running naked?"
slug: openai-anthropic-tls-cert-alert-2026-en
status: published
lang: en
translation_of: openai-anthropic-tls-cert-alert-2026
translation_source: machine
source_sha256: d3e145f5ad7c24d3
date: 2026-12-06
updated: 2026-12-19
summary: "In early December 2026, the NSA urgently urged for a lock replacement, nine major tech giants jointly endorsed it, and OpenAI and Anthropic issued a rare joint statement admitting that their respective frontier models had encountered mathematical weaknesses in classic encryption, and post-quantum migration was moved forward to the first half of 2027. This article unravels the real risks behind this alert (\"store first, solve later\") and uses native OpenSSL 3.6.5 to test which mainstream websites have switched to post-quantum hybrid handshakes."
categories:
  - 热点速递
tags:
  - AI safety
  - Post-quantum cryptography
  - OpenAI
  - Anthropic
  - TLS
cover: "/obsidian-assets/openai-anthropic-tls-cert-alert-2026/cover.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
article_type: "article"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/openai-anthropic-tls-cert-alert-2026/) is authoritative.

> [!abstract]
> Encrypted alerts and real-world verification · 2026-12-06
> Why did two frontier laboratories, which had been locked down for three years, suddenly block details together and change locks early? One article clarifies classic password gaps, deterrents from "save first, desolve" warnings, and a local self-test command
> HyphenTech · 2026-12-06

　　In early December 2026, the timeline of the cybersecurity community was unusually tight.

　　On December 2, the U.S. National Security Agency (NSA), Cybersecurity and Infrastructure Security Agency (CISA), and the Office of the National Cyber Commissioner jointly issued an urgent notice urging critical infrastructure to accelerate the shift to post-quantum cryptography; From that day to the next, Amazon, Apple, Google, Microsoft, Meta, Oracle, Cloudflare, OpenAI, and Anthropic—nine major giants—issued a rare joint endorsement statement. Then, on December 5th, OpenAI and Anthropic, who usually fight fiercely on poaching, order grabbing, and security routes, issued a bilateral joint statement [](https://openai.com/index/joint-statement-recent-advances-cryptography): Both companies independently tested unreleased cutting-edge models, but both discovered mathematical weaknesses underlying some encryption algorithms protecting the current internet—reporting to the government simultaneously, blocking specific details, and cutting their internal post-quantum migration timeline from years later to **first half of 2027**.

![Timeline of Nine Giants' Joint Crypto Alerts](https://hyphentech.top/obsidian-assets/openai-anthropic-tls-cert-alert-2026/frame-01.jpg)

## 1. Calm your mind: The three bottom lines in the joint statement and the real root of anxiety

　　Seeing this joint alert, don't panic and cancel the issue; first verify the three pieces of information written in the joint statement: First, these findings currently do not pose an urgent or widespread threat to the public and have not yet been exploited by the opposition; Second, the weaknesses are not fabricated by AI but are inherent gaps in the underlying mathematical structure of classical cryptography that were previously extremely difficult to find; Third, the post-quantum cryptography (PQC) standard set by NIST is based on completely different mathematical problems (such as the Gergi algorithm) and is not affected by this wave of discoveries.

　　Since there hasn't been a collapse yet, why did the government and the giants suddenly press the fast-forward button together? What truly unsettles the defenders is the combination of two factors.

　　First, current internet encryption mainly relies on RSA large number factorization and ECC elliptic curves. In the past, it took decades of intense work by top mathematicians to develop tiny algebraic shortcuts; Now, cutting-edge inference models can probe for weaknesses along mathematical structures around the clock. Even if today it's just a narrow gap, as next-generation models accelerate inference, the security window will only shrink. The second thing is even more critical. In the industry, it's called **Harvest Now, Decrypt Later**: competitors don't need to rush to decrypt today; they just store encrypted traffic intercepted via the link into cold storage. Once the old lock is broken in a few years, the historical ciphertext stored in the past will instantly become plaintext. As the joint statement cited Turing Award winner Shafi Goldwasser's view: relying on slowing down proper research to prevent competitors from achieving similar breakthroughs is unrealistic; the only correct solution is to change locks across the entire network ahead of time.

!["Preserve First, Solve Later" Threat Model and Mathematical Exploration](https://hyphentech.top/obsidian-assets/openai-anthropic-tls-cert-alert-2026/frame-02.jpg)

## 2. What does the new lock look like? The three major NIST standards and the 2027–2035 deadline

　　Fortunately, the lock-changing tool was already prepared. In August 2024, the U.S. National Institute of Standards and Technology (NIST) finalized three main post-quantum standards:

| Standard number | Core algorithm | Take over responsibilities | Replace object / note |
| :--- | :--- | :--- | :--- |
| **FIPS 203** | **ML-KEM** | Universal key encapsulation and negotiation | Replacing traditional RSA / ECDH key exchange (commonly deployed in hybrid with X25519 on live networks) |
| **FIPS 204** | **ML-DSA** | Geji digital signature | Replacing traditional RSA/ECDSA signatures |
| **FIPS 205** | **SLH-DSA** | Stateless hash digital signature | Redundant defense lines independent of the Geki puzzle |

　　According to the NSA **CNSA 2.0** roadmap: starting January 1, 2027, new procurement systems must be mandatory compatible with post-quantum standards, old algorithms will be phased out by 2030, and classic public-key encryption will be completely banned by 2035. OpenAI, Anthropic, and Cloudflare have simply pushed their key system migration deadlines forward to the first half of 2027 this week.

## 3. Local OpenSSL 3.6.5 Test: Who Has Changed the Lock, Who Still Uses the Old Handshake?

　　Just looking at the announcements wasn't enough. On December 6th, I directly used **OpenSSL 3.6.5**, which supports post-quantum hybrid key exchange, to initiate real TLS handshake probes on mainstream sites one by one in my local macOS terminal to check if the server had negotiated **TLS 1.3 + `X25519MLKEM768`**.

```bash
openssl s_client -connect cloudflare.com:443 -servername cloudflare.com -groups X25519MLKEM768 </dev/null 2>/dev/null | grep -E "Protocol|Server Temp Key|Peer signature"
```

　　The test results are very clear:

- **TLS 1.3 + `X25519MLKEM768` Hybrid Post-Quantum Handshake** has been successfully implemented: `cloudflare.com`, `openai.com`, `anthropic.com`, and this blog `hyphentech.top` relying on Cloudflare edge nodes, all have been steadily implemented in public production environments with post-quantum hybrid encryption.
- **Still stuck at traditional key exchange sites**: In simultaneous tests, although `github.com` and `wikipedia.org` enabled TLS 1.3, temporary key exchange remained the traditional `X25519`; while `baidu.com` was still stuck at TLS 1.2, released over a decade ago.
- **Local SSH Toolchain Ready**: Run a line `ssh -Q kex` on the terminal and check the built-in **OpenSSH 10.3p1** on the device. You'll see that the `mlkem768x25519-sha256` algorithm is actually already compiled by default long ago.

![OpenSSL 3.6.5 Tested Mixed Quantum Handshake Comparison](https://hyphentech.top/obsidian-assets/openai-anthropic-tls-cert-alert-2026/frame-03.jpg)

## 4. Action Checklist After the Watershed: What Ordinary People and Developers Should Do

　　Connecting these three layers of facts, the real significance of this alert is that, for the first time, AI has moved from "helping humans find software code bugs" to "testing the mathematical foundations of cryptography for humans." For different roles, the immediate actions that can be implemented are very clear:

- **Regular Users**: No need to worry about losing your account. Just keep Chrome, Safari, Edge, and your phone system up to date (mainstream browsers already enable hybrid quantum TLS by default), and avoid reusing passwords for key accounts, enabling two-factor authentication or hardware keys.
- **Webmasters and Developers**: Three steps you can get started today—(1) Install an edge proxy at the entry point that supports `X25519MLKEM768` or upgrade the server to TLS 1.3 + OpenSSL 3.5+; (2) Promptly upgrade the server environment to OpenSSH 10+ supporting `mlkem768x25519`; (3) Audit in advance of old RSA key encapsulation and long-cycle static certificates in your own project.

![Lock replacement list for ordinary people and developers before 2027](https://hyphentech.top/obsidian-assets/openai-anthropic-tls-cert-alert-2026/frame-04.jpg)

> [!quote] My judgment
> Faced with the reality that AI continues to lower the cost of mathematical probing, it's unrealistic to hope competitors can't get stronger models. Switching edge entry points and core communication to `X25519MLKEM768` hybrid post-quantum standards like this is the real pragmatic bottom line to block the "store first, solve later" approach.

## Main sources of verification

- [OpenAI & Anthropic Joint Statement: Recent Advances in Cryptography (2026-12-05)](https://openai.com/index/joint-statement-recent-advances-cryptography)
- [NSA / CISA / ONCD Advisory: Immediate Actions to Push Toward Post-Quantum (2026-12-02)](https://www.nsa.gov/Press-Room/Press-Releases-Statements/)
- [NIST FIPS 203 / 204 / 205 Post-Quantum Cryptography Standard](https://csrc.nist.gov/projects/post-quantum-cryptography)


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
