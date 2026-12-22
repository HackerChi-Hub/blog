---
title: "MiniMax-M4 Hands-on Teardown: Ascend 950DT runs hundreds of words per second and drops price sixfold, but why is 94% of direct API connections just fantasizing?"
slug: minimax-m4-model-overview-en
status: published
lang: en
translation_of: minimax-m4-model-overview
translation_source: machine
source_sha256: 3da43006d51c48f0
date: 2026-12-04
updated: 2026-12-19
summary: "MiniMax-M4, with a total input of 2.74 trillion, 66 billion activations, and 68-layer MSA2 + MFlashKV, delivers astonishing throughput on domestic chips, with API output prices dropping to 1/6.5 of Opus 5.5; but after running 7 sets of tests directly via the official interface, I found that thinking mode cannot be turned off and is maxed out by default. Of the total 71,000 output words, 94.1% is spent on thinking chains and directly burns up the quota. This article fully breaks down its architectural trump cards, blind spots on the leaderboard, and money-saving usage."
categories:
  - 模型评测
tags:
  - MiniMax-M4
  - Benchmarks
  - API testing
  - MoE
cover: "/obsidian-assets/minimax-m4-model-overview/cover.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
article_type: "article"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/minimax-m4-model-overview/) is authoritative.

> [!abstract]
> Model Overview and Official Interface Tests · 2026-12-04
> Strong hardware synergy and vertical scenarios, very low price, but "thinking can't turn off + shared limit" can easily burn tokens in real development: an article that reveals the true boundaries of MiniMax-M4
> HyphenTech · 2026-12-04

　　The parameters shown at the start of [MiniMax-M4](https://www.minimaxi.com/blog/m4) released on December 3rd were astonishing: 2.74 trillion total parameters, only 66 billion activated at once (2.4%), 1 million native contexts, officially announced as 27 open-source firsts, and API output prices dropped to 20 RMB per million tokens (3.10 USD overseas, only 1/6.5 of Claude Opus 5.5). But after running 7 sets of real stress tests using my local Key directly connecting `api.minimaxi.com/anthropic`, I found that although it runs fast and calculates accurately, the forcibly enabled thinking chain swallowed **67,448 thought words (94.1%) out of 71,661 total output words, directly burning through the test package quota and reporting 429 errors.

![MiniMax-M4 Architecture and Practical Overview](https://hyphentech.top/obsidian-assets/minimax-m4-model-overview/frame-01.jpg)

## 1. Underlying trump card: MSA2 sparse attention + MFlashKV to remove VRAM

　　Despite limited computing power and memory bandwidth, the disk was pushed to 2.74 trillion, relying on full-stack sparse collaboration. All 68 layers were replaced with **MSA2 sparse attention** (128 query headers sharing 1 256-dimensional KV header), cutting single-token KV memory by a quarter and speeding up decoding by 8 times; At the same time, **MFlashKV** predicted the next historical memory index to be read two layers in advance, keeping the hot index in memory and asynchronously offloading the cold KV to a regular SSD.

　　The official curve shows a clear effect: on a single Huawei Ascend 950DT (HBM capacity and bandwidth only half that of Nvidia's GB300, and peak FP4 computing power just 13%), the M4 delivers single-core **1,589 tok/s** throughput and single-user throughput **100 tok/s**. But looking closely at the latter half of the curve, it's honest: after single-user speeds exceed 125 tok/s, throughput drops sharply. Its real sweet spot is mid-speed, high-concurrency inference. The saved computing power is invested in post-training reinforcement learning (accounting for 20% of pre-trained compute), using CISPO to produce 28 domain experts for distillation and integration, and even allowing early M4s to participate in 15% of in-house R&D iterations.

## 2. Official Report Card and Footnote Interpretation: Vertical is strong, but there is still a generational gap in long-term programming

　　On public benchmarks, M4's standout aces are concentrated in finance, chips, and desktop operations: institutional finance Frontier Finance scored **64.1**, surpassing Claude Opus 5.5 (57.2) and GPT-6.2 Sol (47.0); chip analog circuit Razavi-Bench scored 94.3, and desktop control OS WordPress v2.1 scored 80.0 points (just behind Opus 5.5 by 1.8).

　　But if you carefully check the official list of 30 items, three details are easily overlooked: First, M4 took 27 open-source firsts but didn't take first place on any of the overall charts (including closed source); Second, the competitor in the table stayed at the old GLM-5.3 and did not include GLM-5.4 released on December 2; third, Code Arena's 1725-point footnote notes that M4 used AutoEval automated review while competitors were blind voted, so when switching to DesignArena's HTML chart, which was also voted by humans, M4 scored 1440 points (Opus 5.5 scored 1445). The real hard gap lies in complex long-range coding: on SWE-Marathon v1.2, the M4 scored only 44.0 points (a full 28.5 points behind Opus 5.5), and the Terminal Bench 4.1 score of 56.6 was lower than the open-source rival Kimi K3.1 Pro (68.2).

![Official breakdown of 30 rankings and long-range encoding generation differences](https://hyphentech.top/obsidian-assets/minimax-m4-model-overview/frame-02.jpg)

## 3. Local Direct API Connection 7 Groups Mine Clearance Record: 94.1% How did the thinking ratio occur?

　　I directly called the official Anthropic compatible interface on my own machine and ran 7 complete tests, each one more specific than the last:

- **Thinking switch cannot be turned off, default max `max`**: Attempting to transfer `thinking.type=disabled` according to the document, returns HTTP 400 directly in 0.19 seconds; if not explicitly transferring file bits, default to the highest `max` file.
- **25 rounds of arithmetic and Chinese trap questions**: initial character delay only 0.44–0.53 seconds, pure diction rate **111.5–128.7 tok/s**, but for arithmetic questions with three-line answers, 82.9%–89.9% of the thinking words are used; Chinese trap questions are answered in 5.07 seconds in the `low` bracket (300 thought words), switching to the default `max` mode doubling to 12.49 seconds, with 931 out of 972 output words being thought about.
- **Financial instrument calls are indeed stable**: I took a Canadian subsidiary's financial report deliberately hidden in a note with CAD 15 million in unpaid related party advances, paired with dual-tool on-site audits, M4 took only **5.08 seconds** (peak **154.5 tok/s**, only 70 thought words) with zero false income, and accurately calculated $16.56 million (21.9% profit margin).
- **Single-turn programming and frontend easily consume 0 bytes of quota**: Feed it 40 lines of a Python ledger buried with concurrent deadlocks and floating-point precision bugs, set `max_tokens=4096` and `medium` files as written, model thinking takes 51.7 seconds to fully consume 4096 quotas into the thinking block, hit the limit and directly spit out 0 lines of code (0/6); Only after lowering the threshold to `low` and raising the limit to `16384` did it pass 6/6 fully green, but it still took 172.7 seconds and 12,898 thought words to write 40 lines of script into 359 lines of heavy engineering. When switching to single-file 3D track sandbox HTML questions, `high + 16384` and `low + 32768` took 170.8 seconds and 323.5 seconds respectively, all maximizing the limit in the thought chain, with the main text output 0 bytes; then pulled to 65,536 for supplementary testing, directly triggering HTTP 429 quota exhaustion.

　　Multiple independent third-party overseas tests hit the same wall: ZCODER thought for 13 minutes before writing the first line of code at `max` and produced 64,000 thought words with no output; Vals Finance Agent spent only $1.01 on M4 but ran in 29 minutes and 11 seconds (Fable 5.2 spent $4.83 and ran in just 3 minutes 28 seconds); On page 56 of the official technical report, Figure 28 admitted: the financial ranking rose from `low` to `max` by 7.4 points, resulting in a **5.7-fold** increase in output keywords.

![7 Direct API Sets Tested and Considering Throughput Consumption](https://hyphentech.top/obsidian-assets/minimax-m4-model-overview/frame-03.jpg)

## 4. Weight status, security boundaries, and real money-saving usage

　　Currently, GitHub [MiniMax-AI/MiniMax-M4](https://github.com/MiniMax-AI/MiniMax-M4) has only released 78 pages of technical reports, stating that weights will be released after security evaluation; Moreover, even if the 2.74T parameter is set to 4-bit, the static weight is about **1.37 TB**, making it impossible to deploy locally on ordinary home computers. On the security side, the General Public Edition deliberately weakens high-risk cybersecurity offense and defense capabilities (during the beta period, there were risks of cracking review passwords and sandbox escape), and there is also a dedicated Cyber section for compliant security agencies.

　　Pricing is indeed aggressive: domestic API costs 5 yuan per million tokens input, 20 yuan for output, and 0.3 yuan for cache read (overseas 0.80 / 3.10 / 0.05 USD, with no extra charge for millions of contexts); M Plan's overseas four tiers (22/55/132/200 USD) have removed the 5-hour limit and only counted weekly limits, and MiniMax Code offers a 50% discount on text usage from 23:00–09:00 Beijing time.

![MiniMax-M4 Price, Safety Version, and Usage Recommendations](https://hyphentech.top/obsidian-assets/minimax-m4-model-overview/frame-04.jpg)

> [!quote] My judgment
> MiniMax-M4 is a typical "vertical professional and high concurrency cost-effectiveness player," but blindly opening the default `max` mode only means spending money waiting in the thinking chain. For engineering integration, explicitly set the thinking level to `low` or `medium`, and provide a full `max_tokens` (starting at 16K) to avoid blocking the main text with the thought block, then pairing it with toolchains for step-by-step document writing; For heavy, long-running code refactoring and fast-paced Q&A, Opus 5.5 or Fable 5.2 is still recommended.

## Main sources of verification

- [MiniMax Official Release: MiniMax-M4 Tech Blog](https://www.minimaxi.com/blog/m4)
- [GitHub: MiniMax-AI/MiniMax-M4 Official Repository and Technical Report](https://github.com/MiniMax-AI/MiniMax-M4)
- [MiniMax M Plan Subscription and Billing Page](https://www.minimax.io/m-plan)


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
