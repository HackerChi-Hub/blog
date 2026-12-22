---
title: "Stop feeding large models for free: text, images, and videos prevent AI from maliciously stealing the real boundaries of training and three iron barriers"
slug: anti-ai-scraping-training-truth-en
status: published
lang: en
translation_of: anti-ai-scraping-training-truth
translation_source: machine
source_sha256: 3ff0ef4bb1e1547a
date: 2026-12-02
updated: 2026-12-19
summary: "From the $1.5 billion Anthropic piracy book settlement, Cloudflare's proven invisible crawler bypassing robots.txt, to ETH Zurich's shattering of the \"pixel poisoning myth\": this article breaks down how chat boxes, web pages, artworks, voices, and videos are actually captured, which defenses are just psychological comfort, and the three physical barriers that ordinary people, webmasters, and developers can immediately land on."
categories:
  - Tech
tags:
  - Privacy and security
  - Reptile-proof
  - AI training
  - Local deployment
cover: "/obsidian-assets/anti-ai-scraping-training-truth/cover.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
article_type: "article"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/anti-ai-scraping-training-truth/) is authoritative.

> [!abstract]
> Personal Privacy and Copyright Offense and Defensive Breakdown · 2026-12-02
> Public release does not mean free feeding; consumer-grade chat boxes may also retain data for 5 years by default: clearly understand the real technology that drives stealing costs and the physical bottom line that must be locally closed
> HyphenTech · 2026-12-02

　　Many people think that preventing AI theft is only the job of professional artists and top writers, and has nothing to do with ordinary office workers. But in reality, the easiest leaks are often the web chat windows you casually open every day.

　　In November 2026, Anthropic began paying authors a total of **$1.5 billion** in collective settlements—in the [Bartz v. Anthropic case](https://www.anthropiccopyrightsettlement.com/), the court found that it had downloaded over 7 million books from pirated libraries LibGen and PiLiMi for training, paying about $3,000 per eligible book, and set a landmark legal red line: legal book purchase for training counts as fair use for translation, but downloading from pirated libraries absolutely does not. And this is just the tip of the iceberg: nearly 5.8 billion public images were mixed with real patients' private medical records, over 1 million hours of video subtitles were transcribed into training sets, and consumer web conversations could flow into the next generation training pool if not manually turned off.

![Anthropic's $1.5 billion settlement and the current state of multimodal material capture](https://hyphentech.top/obsidian-assets/anti-ai-scraping-training-truth/frame-01.jpg)

## 1. From Chat Boxes to Invisible Crawlers: How Did Your Text Flow Into the Training Set?

　　Let's first look at the personal web AI we use every day. Mainstream overseas consumer platforms—including ChatGPT Personal Edition, Google Gemini personal accounts, and Grok on X—often have the "Improve Model with Your Conversations" option enabled by default; If the consumer version of Claude doesn't turn off "Help Improve Claude," the chat data retention period will be extended from 30 days to a full **5 years**. The same applies to social and office tools: LinkedIn was once questioned for default feeding, and Reddit simply didn't offer an exit switch to individuals and signed a data authorization agreement directly. If you don't bother to click into the privacy menu and turn it off, your ideas, business drafts, and debugging code become fuel for free.

　　So why not just write a solid `robots.txt` ban crawling on independent blogs and open source documentation? In August 2025, Cloudflare released a thorough investigation: the security team set up several quarantine test domains that were not indexed across the entire web and blocked `robots.txt`. They detected that after the official bot hit the firewall, some commercial crawlers immediately switched to undeclared stealth crawlers, disguising the request header as a legitimate Chrome browser on Mac and rotating IPs and autonomous domains to forcibly crawl. Faced with unruly commercial crawlers, just posting a "Do Not Enter" note at the door was not enough to stop those trying to break in.

![robots.txt Bypass and the entire online audio-video capture chain](https://hyphentech.top/obsidian-assets/anti-ai-scraping-training-truth/frame-02.jpg)

## 2. The Reality of Attacking and Defending Images, Sound, and Video: Don't Blindly Believe in the "Once and Die Filter"

　　Images, sound, and video have gone through equally uncontrollable periods of extensive release in recent years: the open-source dataset LAION-5B scanned public networks and exposed unprotected web pages with patient medical records and X-rays; Midjourney lawsuits exposed over 16,000 artist-style roll calls; Getty Images even used distorted Getty watermarks in generated image corners as evidence in court. In video and audio, OpenAI used Whisper to transcribe over one million hours of YouTube videos, and the subset of YouTube subtitles in The Pile covers more than 48,000 channels and has been used by major companies for training.

　　To counter, the tech community has created many defensive tools, but the hard boundaries of each must be clearly defined:

- **Websites and Codebases**: Besides the EU's Copyright Directive's machine-readable declarations (`robots.txt` and TDMRep) as legal evidence for liability, the two open-source hard weapons that truly deal with malicious crawlers are the first **Anubis** lightweight reverse proxy, which throws ultra-light SHA-256 proof-of-work computing power on suspicious requests (a human browser passes imperceptibly in one second, millions of concurrent crawlers instantly explode in computing power and electricity costs, deployed by projects like GNOME, Wine, FFmpeg, etc.); The second is **Cloudflare AI Labyrinth** and **Nepenthes**, which are "poison mazes" honeypots, which lure violating crawlers into endless fake pages to burn money, even combining HTTP 402 per-use billing to change "anti-theft to 'transit charges'."
- **Artist Image Protection (Sobering Cold Water)**: The University of Chicago team developed **Glaze** ([arXiv:2302.04222](https://arxiv.org/abs/2302.04222)) and **Nightshade** ([arXiv:2310.13828](https://arxiv.org/abs/2310.13828)) can mislead style imitation and concept mapping through pixel disturbances invisible to the naked eye; But ETH Zurich teamed up with Google DeepMind to conduct brutal countertests in paper [arXiv:2406.12027](https://arxiv.org/abs/2406.12027): just one simple run before training **Noisy Upscaling** (mild Gaussian noise plus super-resolution amplification) or diffusion cleanup can wash away most client pixel disturbances. Therefore, their purpose is to greatly increase the cost of automated scripts and small workshop alchemy and must never replace the physical bottom line of "publicly developing low-resolution compressed images and privately delivering high-definition original images."
- **Voice Dark Horse vs. Video Compromise**: Washington University in St. Louis open-source **AntiFake** hides antagonistic noise in the barely noticeable acoustic bands, blocking **over 95%** of unauthorized cloning in the face of five black-box voice cloning models (HarmonyCloak also exists in the music field). However, after video footage is uploaded to the platform, lossy transcoding by H.264 / HEVC / AV1 in the background instantly erases high-frequency invisible noise as noise—currently, video creators' most pragmatic defense is to bind **C2PA cryptographic content certificates**, lock the creative traceability chain, close third-party AI training licenses on the platform, and ensure no compressed masters or pure dry voice are never released publicly.

![Webpage PoW Hashrate and Image Disturbance Cleaning Boundary](https://hyphentech.top/obsidian-assets/anti-ai-scraping-training-truth/frame-03.jpg)

## 3. Three anti-theft gates that can be immediately landed

　　By assigning yourself to different roles, you can build a truly effective defense line today:

1. **Ordinary people (disable invisible feeder in two minutes)**: Turn off "Help improve model" in Claude privacy settings (reduce 5-year retention back to 30 days), and conveniently disable ChatGPT data control, Gemini activity logging, and X Grok training switches; Prioritize incognito sessions for temporary sensitive information.
2. **Site owners, developers, and creators (replacing verbal protests with cost asymmetry)**: The site is fully equipped with `robots.txt` + TDM statements, pre-deploying free and open-source Anubis hash gates or maze honeypots; Public illustrations and portraits overlayed with Glaze / Nightshade / Mist raise the threshold, core voices go through AntiFake, video masters sign C2PA certificates.
3. **High-sensitivity core data (physical network disconnection, complete local closed loop)**: Involving unpublished source code, contracts and finances, private recordings, and unpublished manuscripts; any cloud privacy clause is subject to constant adjustment. The most thorough solution is to place open-source model weights directly on local hardware, cooperating with [LocalBrain](https://github.com/HackerChi-Hub/localbrain-releases/releases) to ensure transcription, voiceover, and raw image integration are handled seamlessly without leaving the local network card; When calling cloud flagships, avoid consumer web versions, instead use commercial APIs that explicitly promise not to use requested training, and lock keys on local computers for unified scheduling via [HyphenBox](https://github.com/HackerChi-Hub/hyphenbox-release/releases).

![Three Physical and Engineering Anti-Theft Gates](https://hyphentech.top/obsidian-assets/anti-ai-scraping-training-truth/frame-04.jpg)

> [!quote] My judgment
> Over the past thirty years, the internet has thrived on the idea that "public access means you can watch freely," but no one expected machines to turn "just one look" into a permanent zero-cost swallow. During the legal window of catching up with technology, public content is raised by computing power access control and cost games to raise the threshold for theft. The truly valuable trump cards can only be locked away on local hard drives with internet disconnections.

## Main sources of verification

- [Anthropic Copyright Settlement Official Portal (Bartz v. Anthropic $1.5 billion settlement)](https://www.anthropiccopyrightsettlement.com/)
- [arXiv:2302.04222 — Glaze: Protecting Artists from Style Mimicry](https://arxiv.org/abs/2302.04222)
- [arXiv:2310.13828 — Nightshade: Prompt-Specific Poisoning Attacks](https://arxiv.org/abs/2310.13828)
- [arXiv:2406.12027 — Adversarial Perturbations Cannot Reliably Protect Artists (ETH & DeepMind)](https://arxiv.org/abs/2406.12027)
- [GitHub: LocalBrain (a purely local multimodal toolchain)](https://github.com/HackerChi-Hub/localbrain-releases/releases)
- [GitHub: HyphenBox (Local Key Unified API Scheduling)](https://github.com/HackerChi-Hub/hyphenbox-release/releases)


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
