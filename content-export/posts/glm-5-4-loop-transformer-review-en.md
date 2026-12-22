---
title: "GLM-5.4 Teardown: Why Running Layer 78 Twice Is 4 Times Slower"
slug: glm-5-4-loop-transformer-review-en
status: published
lang: en
translation_of: glm-5-4-loop-transformer-review
translation_source: machine
source_sha256: 933753aae55368b0
date: 2026-11-25
updated: 2026-12-19
summary: "The 750B base runs through the middle 28 layers twice to reach 106 layers deep, claiming the top spot in the KingBench 4 open family. However, at higher ends, it writes tens of thousands of times due to the lack of early brake stops, slowing down by 4 times. Breaking down the real strengths and weaknesses in five minutes."
categories:
  - Thoughts
tags:
  - AI
  - News
cover: "/obsidian-assets/glm-5-4-loop-transformer-review/cover-f37d59d5e6.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
article_type: "article"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/glm-5-4-loop-transformer-review/) is authoritative.

> [!abstract]
> From climbing to the top of the open model rankings in KingBench 4, actively zooming in to correct the Sam's Club label, to writing 10,543 hmm backstage sessions in 7 hours: clearly seeing the honey and costs of fixed double cycles
> HyphenTech · 2026-11-25

　　Zhipu's newly launched flagship **GLM-5.4** takes a rather radical architectural approach: instead of hardware stacking two to three trillion sparse parameters, it transforms about **750B** parameter bases into flagship-level **Loop Transformer**—the physical layer has **78 layers** (the first 26 layers ** are pre-coded, the middle 28 layers **27 to 54** share weights run **2 times** in place**, and finally **24** is wrapped up), pushing the effective computation depth to **106 layers** without increasing parameter size by a fraction.

　　To prevent double-pass loops from dragging down long texts, the second loop directly reuses the first pass's **2,048 sparse prefix caches plus **128 tokens** local sliding window, and for the first time natively integrates a **24-layer** visual encoder at the base. How much does this "borrowing depth from time" design actually score in practice? Let's put together the first-day standalone leaderboard, real engineering backend logs, and three major shortcomings all at once.

![Physical 78 Layers Equivalent to 106 Layers: Double-pass loop architecture that reuses 2,048 sparse prefix caches and 128 word local sliding windows](https://hyphentech.top/obsidian-assets/glm-5-4-loop-transformer-review/image-img01-d2dd00c4cb.jpg)

## 1. Real Skill: KingBench 4 Opens the Family No.1 and "Write Your Own Code to See the Picture"

　　Let's first look at the standalone end-to-end engineering rankings **KingBench 4** (**6 complex real-world applications built from scratch, **19 **mainstream models competing together): GLM-5.4 scored **33.2** at the highest tier (out of **60**), ranking **7** overall, ranking first among all open model families**, a sharp increase of **5.7** from the previous generation 5.3, and beating Kimi K3.1 Pro (**32.2**), DeepSeek-V4.1-Flash (**31**), Qwen4-Max (**30.6**), and the closed-source GPT-6.1 Sol. In individual tests, the mechanical keyboard web configurator scored **7.2 points**, the 3D room designer scored **7.1 points** with a stable run of **60 frames**, and the handheld emulator ran all **153 tests with zero warnings. The long conversation prompt word cache hit rate reached **98.4%**.

![KingBench 4 Single Test: Mechanical Keyboard Configurator 7.2 points and 3D Interactive Engineering Runs Smoothly](https://hyphentech.top/obsidian-assets/glm-5-4-loop-transformer-review/image-img02-39d50ace0e.jpg)

　　Even more impressive is the real codebase bug catching and native vision programming: in the developer's public **106** sessions and **11,861** tool call backend records, the first four rounds of fake environment variable bugs that were completely missing in Gemini 4 Neon and Grok 4.7 were directly uncovered by binary analysis; Even two SSH remote security vulnerabilities missing in Claude Opus 5.5 were fixed by the software building a self-built temporary repository, with a self-healing rate of **66%** within three errors (higher than Opus's **48%**). Multimodal real-world test feeding a photo of a refrigerator stuffed with ingredients for a week of dinner queues, it actually wrote crop commands to cut out over a dozen close-ups of local parts and enlarged them one by one—mistakenly guessing a yellow bag of melon at first glance, then re-judging it as **raw chicken** by reading the Sam's Club label and rearranging the menu (GPT-6.2 Sol didn't even zoom in to read the text on the same topic); Given a child's crayon sketch, one prompt sentence produced **52 **scripts and about **8,000** lines of code to make a playable Godot level-breaking game, and wrote a physics trial to find **4** freezing vulnerabilities.

![Proactively write an order, crop out a close-up of the fridge, zoom in on the label, and immediately rejudge the misjudged melon as Sam's Fresh Chicken](https://hyphentech.top/obsidian-assets/glm-5-4-loop-transformer-review/image-img03-ea3d7dd953.jpg)

## 2. Three basins of cold water splashed to wake up: 30B stand-in benchmark chart, writing ten thousand times hmm 4x slow and channel locked

　　Strong strengths are strong, but weaknesses and hidden costs must also be thoroughly exposed:

　　**The first cold shower is the lack of transparency in the initial benchmark scores compared to the gap between the top players. **[Official Technical Blog](https://z.ai/blog) The only report showing AIME25 up **11.3 points** and GPQA up **8.7** has small print below clearly stating that the test is an internal **30B experimental model**, not the 750B main subject; In the real win rate chart released in the development documentation, it beats its own 5.3 at **51.1%**, against lightweight DeepSeek-V4.1-Flash with a win of **36.6%**, draws **30.2%**, loses **33.2%**, and is roughly evenly split. Meanwhile, the top six spots on KingBench 4 are still dominated by Claude Fable 5.2 (**42 points**), Gemini 4 Neon (**37.9 points**), and GPT-6.2 Sol (**37 points**).

![Official development document win rate chart: Against lightweight DeepSeek-V4.1-Flash, the outcome is almost evenly matched](https://hyphentech.top/obsidian-assets/glm-5-4-loop-transformer-review/image-img04-9cf1ff406e.jpg)

　　**The second basin of cold water is the worst experience: fixed two cycles without dynamic early exit braking, high gear gets stuck in marathon regurgitation! **It doesn't slow to type in a single step (median first character delay only **4.1 seconds**, idle can output **200 words per second**), but the real drag on the total time is "overthinking and unable to stop": running the same test, Gemini 4 Neon took **244 steps** in **1 hour 49 minutes** to complete, GLM-5.4 took **1,128 steps** and took **7 hours 11 minutes**, a full 4 times slower**!

　　Opening the backend **over 7,800 **thought logs, it wrote **10,543 `hmm`** and **4,825 `wait`**, fixed a single segment of an interface **448 seconds**** before it read the file; Creating **37 files** on the financial frontend took **71 to 82 minutes** (GPT-6.2 Astra only took **5 to 10 minutes**), **9 rounds** spent over **16 hours** working on the Unity Turtle game. The most ironic is the timed **180 seconds** five-item probe: Low mode **66.5 seconds** gets a full **25 points**, while the High and Max modes both get stuck on the soft link security problem and time out after 180 seconds of thought, dropping zero code to **20 points** (and **76 **file modification errors** have **44** forgot `path` parameters, container soft chain isolation only scores **3.0**).

![Significant time difference for the same project: 244 steps 1 hour 49 minutes vs. 1,128 steps 7 hours 11 minutes](https://hyphentech.top/obsidian-assets/glm-5-4-loop-transformer-review/image-img05-576ed6716a.jpg)

| Measured dimensions | GLM-5.4 stands out as a longshot | Current critical shortcomings and access boundaries | Five-dimensional scoring |
| --- | --- | --- | --- |
| Code engineering and deep bug catching | KingBench 4 Open 1st (33.2 points); Error self-healing rate 66% | Out of 76 file modification errors, 44 missed path parameters | 8.8 / 10 |
| Native visual panprogramming is available | Proactively write scripts, crop images, zoom in and read signatures; Crayon drawings output 8,000 lines of gameplay | Complex 3D geometric lighting and shadow details still lag behind the top six closed-source flagships | 8.5 / 10 |
| Score transparency | Document Honest Release vs. V4.1-Flash 36.6% vs 33.2% win rate | No 750B public benchmark summary was released, only 30B experimental small model amplification | 6.0 / 10 |
| High-end response speed | During idleness, single stream speeds reach 200 tok/s, low mode 66.5s, probe scores perfect | Missing early brake brakes makes me write hmm repeats ten thousand times; Max mode is 4 times slower and easily times out by 180s | 5.2 / 10 |
| Price and access freedom | Coding Plan weekly quotas of 118/538/1078 yuan increased to 1.5 times | Independent API and open-source authority lock provisions; Double limit 30% against walls, external account bans three times | 6.5 / 10 |

![Standard pay-as-you-go API and open-source authority are not yet fully reinforced; only subscription packages are bound to more than twenty designated tools](https://hyphentech.top/obsidian-assets/glm-5-4-loop-transformer-review/image-img06-d4fada6646.jpg)

## 3. Model selection recommendations and anti-overtime call postures

　　Currently, the standard pay-as-you-go API price list is still stuck at 5.3 (input **$1.4**, output **$4.4**). The only entry point for 5.4 is to subscribe to the GLM Coding Plan (overseas **18 / 80 / 168 USD**, domestic **118 / 538 / 1,078 yuan**). Not only is it locked at **5-hour** and weekly dual limits, but it is only allowed to be accessed within more than twenty whitelist tools like Claude Code and Cursor. If you use self-built proxy services **3 times**, your account will be banned. If you are already a long-time subscriber of the plan, when using it to review backend issues in designated tools, be sure to avoid the Max file, which can easily loop in a loop:

```bash

```

　　If your business relies on standard open APIs, aiming for frontend prototypes in five minutes or instant responses from high-concurrency customer service, there's no need to rush to be locked into whitelist packages—first schedule ready-made open APIs in your local gateway, wait until GLM-5.4 fills the dynamic early retirement brake and releases the standard pay-as-you-go interface before entering the market.

## References and verification sources

- [Z.ai / Zhipu Official Technical Blog and Architecture Documentation](https://z.ai/blog)
- [Zhipu Open Platform BigModel Official Billing and Coding Plan Rules Document](https://open.bigmodel.cn/)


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
