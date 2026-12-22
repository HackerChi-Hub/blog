---
title: "6GB to 512GB: 28 local AI device price listings"
slug: local-llm-28-devices-buying-guide-en
status: published
lang: en
translation_of: local-llm-28-devices-buying-guide
translation_source: machine
source_sha256: 32adc7f356890d86
date: 2026-11-24
updated: 2026-12-19
summary: "DDR5 and the explosive rise in server memory have completely rewritten the cost-effectiveness ratio for year-end builds! Four target models were examined for 28 new and old flagship models, with the lowest prices on the detail pages: from 1400 yuan entry-level cards, 7200 yuan M1 Max 64GB, to 10 billion MoE options."
categories:
  - Thoughts
tags:
  - AI
  - News
cover: "/obsidian-assets/local-llm-28-devices-buying-guide/cover-89398eb1d2.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
article_type: "article"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/local-llm-28-devices-buying-guide/) is authoritative.

> [!abstract]
> After the surge in memory chip prices, we rearranged cost-effectiveness: comparing 28 new and old consoles and actual prices on graphics card detail pages according to the four models you want to run, identifying 3 product page text traps and this year's top bargain hunters
> HyphenTech · 2026-11-24

　　When choosing a local machine running large models, the easiest pitfall is to immediately ask, "Which graphics card is the hottest?" The correct order is exactly the opposite: **First, decide which weighted files you want to run daily, how long the context window to keep, then go from zero to flagship full device screening according to budget. **Especially by the end of 2026, two curves will sharply twist simultaneously: on the software side, `FLUX 3 Klein` Pushing offline raw images and thousand-point coordinate boxes into **6.8 GB**, `Inkling 2 Mini` switching to `Locals NVFP4` and `Strata` new engines, then running four times on my M5 Pro 64GB to **100.84 tok/s**; On the hardware side, GDDR7, DDR5, and server DDR4 RECC memory surged across the board, wiping out half of the buildup guides copied months ago.

　　Before you pay, here's three strict rules to avoid pitfalls: **First, discrete video memory and motherboard memory must never be added directly**—sellers hype "8GB dedicated graphics + 32GB memory" as "40GB large VRAM host," or confuse the options with "64GB + 128GB (actually 128GB hard drive)," which is pure wordplay; And don't pay for the closed small NPU costing dozens of TOPS in ultrabooks; the open-source inference stack really consumes hundreds of GB of memory bandwidth per second. **Second, leave enough context KV cache margin**, for example, `Qwen3.8-27B` sovereign weight is about **16.5 GB**, and opening a 128K window requires an extra **8 GiB** of 16-bit cache (`Q8_0` quantization cache also accounts for **4.25 GiB**).

　　**Third, switching to a dedicated engine is like getting half a GPU for free** (same M5 Pro 64GB running Inkling, normal `oMLX` single channel **35.8 tok/s**, code change time **123.7 seconds**, switch `Locals NVFP4` zero error after recoding **63.8 seconds**, four simultaneous shots up to **100.84 tok/s**, `Strata SQ-15` fine text screenshots only **7.34 seconds**, 45K warm first text **0.24 seconds**). Below is the latest reference market after clicking on the product details page and selecting the actual sub-specs (hardware prices may fluctuate at any time, for reference only), dividing into four groups to give the conclusion.

![Beware of the trap of mixing numbers like "memory + hard drive" or "dedicated graphics + main storage" on product pages: capacity can fit, bandwidth runs fast, both are indispensable](https://hyphentech.top/obsidian-assets/local-llm-28-devices-buying-guide/image-img01-55395acb85.jpg)

## 1. Entry-level (6–16GB) vs. Dessert Tier (17–24GB): Who is the IQ tax, and who is the real gatekeeper?

　　**First set of goals (running 2.7–5.7GB Qwen3.5 4B/9B and 6.8GB offline raw image FLUX 3 Klein)**: Just get zero yuan on your old computer or 16GB phone, don't buy an N100 small PC or Raspberry Pi 5 with channel bandwidth only **17 to 38.4 GB/s** just for chatting, and completely pull out old Pascal architecture without Tensor Cores, native BF16, no display port, and manual upgrade to a powerful fan, using a second-hand **Tesla P40 24GB** (400 to 1,000 yuan).

　　The truly worthwhile entry-level desktop gatekeepers are Xianyu **1,400 to 1,700 RMB** used **RTX 3060 12GB** (native CUDA runs steadily FLUX 3 Klein), or **1,500 RMB** used **Arc A770 16GB** and brand new **Arc B580 12GB** just over 2,000 RMB (bandwidth **456 to 560 GB/s**; For all-in-one laptop external graphics cards, be sure to choose a 500-yuan **64 Gbps** Oculink direct dock to avoid **40 Gbps** Thunderbolt 4 loss).

　　If you want to buy a laptop for mobile use, this year the brand-new RTX 5060 8GB gaming laptop has risen to **11,000 to 14,500 yuan** (buying a 32GB DDR5 laptop kit alone goes up to **2,600 to 4,400 yuan**). On the other hand, Xianyu's second-hand **RTX 3080 Laptop 16GB flagship gaming laptop** priced **5,500 to 7,000 yuan** has become the top bargain hunter for large VRAM on mobile devices (note: the desktop version 3080 only has 10G/12GB, while the full-power laptop comes standard with 16GB, verified by GPU-Z upon arrival; Readers who already own RTX 4070 8GB+32GB laptops can open the three-word label `DSpark` Speculative drafts can jump from **15.34** to **28.37 tok/s**, a 1.85x speed increase. For desktop absolute silence, the nearly new **Mac mini M4 16GB** priced over 3,000 yuan (personally tested offline running **14 rounds** FLUX 3 Klein single shot takes about **108 seconds**) and the new **Mac mini M6** starting at **6,999 yuan** on the official website (bandwidth up to **170 GB/s**) is the most worry-free.

![Brand new Arc B580 12GB just over 2,000 RMB and used 3060 12GB in the thousand-yuan range Solid Offline Entry-Level for Raw Images](https://hyphentech.top/obsidian-assets/local-llm-28-devices-buying-guide/image-img02-2e7dd129df.jpg)

　　**Second group of goals (fully install 15–20GB multimodal Inkling 2 Mini and Qwen 3.8-27B)**: This year, 64GB DDR5 desktop kits have surpassed 5,000 yuan, so when buying a dedicated bare card, prioritize plugging into your old desktop (if you install a new card from scratch, you can save an extra 6,000 to 8,000 yuan for the power supply and motherboard memory). The 1,000-yuan geek god card is the Xianyu **850 to 1,200 yuan** disassembled card **AMD Instinct MI50 32GB** (**1,024 GB/s** HBM2 ultra-high bandwidth, cost-performance far better than the 2,500 to 3,500 old V100, but requires a GPU to brighten, turbofan modification, and Linux ROCm setup); **2,500 to 3,800 yuan** Heavily modified **2080 Ti 22GB / 3080 20GB** carry the risk of replanting chips and cold soldering, and the 2080 Ti lacks native BF16, so beginners should be cautious; The brand-new **RTX 5060 Ti 16GB** 16GB sub-spec has risen to **5,600 to 6,200 yuan** (ASUS official store even lists **7,898 yuan**, and the list of **5,398 yuan** is just the 8G traffic version), so being stuck at 16GB is extremely awkward.

　　For official large VRAM ranges from 5,000 to 7,500 yuan, directly look at the used **RX 7900 XT 20GB** (**4,800–5,600 RMB**, **800 GB/s**), **RX 7900 XTX 24GB** (**6,200–7,200 RMB**, **960 GB/s**, running 27B three-bit package short prompt **76 tok/s**), and the zero-ecosystem short-term second-hand graduation card **RTX 3090 24GB** (bare card **5,300–7,500 RMB**, **936 GB/s**, new 64G DDR5 whole machine about **13,000–17,000 RMB**).

![Avoiding low-cost repair manual fees and replanting of fake soldering Hidden pitfalls: The boundary between modified expansion cards and legitimate large memory cards](https://hyphentech.top/obsidian-assets/local-llm-28-devices-buying-guide/image-img03-1e68bbd57e.jpg)

## 2. The golden range of large memory (64GB–512GB) :D DR5/RECC skyrocketed, and these two second-hand Mac Studios became legendary

　　Once you want to run **Qwen3.8-27B** in a long window of 128K–256K as I usually do, or run four sub-agents simultaneously and review code, the 24GB single card immediately runs low. Factoring in the year-end storage price increase, the two second-hand Apple workstations have become bargain hunters in dimensionality reduction strikes:

![64GB unified memory under 10,000 yuan, bargain pick for legendary models: 7,200–9,200 yuan, used Mac Studio M1 Max 64GB](https://hyphentech.top/obsidian-assets/local-llm-28-devices-buying-guide/image-img04-aff7a209eb.jpg)

| Gear tiers and representative legendary phones (click to select actual price reference) | Available video memory / unified memory | Memory bandwidth | Actual test performance and key pitfalls to avoid in the core |
| --- | --- | --- | --- |
| Used Mac Studio M1 Max 64GB (7,200–9,200 NTD) | 64 GB unified memory | 400 GB/s | Saves several thousand more than this year's newly installed 3090+64G DDR5 whole system; Focus on 64G—don't misjudge the 32G traffic pricing for it |
| Brand new Mac mini M5 Pro 64GB (official website 20,499 yuan) | 64 GB unified memory | 307 GB/s | Qwen 3.8-27B 30K decoding 76.32 tok/s; Note: 14-inch MBP M5 Pro caps at 48G, choosing 64G forces a 41,499 yuan M5 Max |
| Used Mac Studio M1 Ultra 128GB (13,500–16,800 RMB) | 128 GB unified memory | 800 GB/s | The top blockbuster at the 10-billion-yuan level by year-end! Priced the same as the domestic 395 mini PC but offering 800 GB/s dual-core bandwidth, smoothly settling through dense 70B |
| Lingke GTR9 Pro / Jimoke EVO-X2 128GB (12,000–16,000 RMB) | Maximum GPU is 96 GB | 256 GB/s | Ryzen AI Max+ 395 runs native Win/Linux with tens of billions of sparse MoE and is extremely effective; Dense 70B at about 10 tok/s |
| Dual EPYC 7532 + 512G RECC + 3090 (28,000–40,000 RMB) | 24G VRAM + 512G 8 channels | 936 + 205 GB/s | Single 32GB RECC rose to 1,000–1,500 yuan (optical memory accounts for 16,000–24,000 yuan); KTransformer running 671B Q4 at about 10–15 tok/s, with extremely high wind noise |
| Brand new Mac Studio M5 Max 128GB (official price: 41,749 yuan) | 128 GB unified memory | 614 GB/s | Focus on the 40-core full-power version (bandwidth is 39,999–49,999 yuan, more than double that of the N1X Spark box); Dual Thunderbolt 5 RDMA latency <50 microseconds |

![13,500 to 16,800 RMB second-hand Mac Studio M1 Ultra 128GB with 800 GB/s bandwidth](https://hyphentech.top/obsidian-assets/local-llm-28-devices-buying-guide/image-img05-5be4d5318c.jpg)

　　Friends using a **64GB Mac**, be sure to keep these two zero-cost speed rules I tested on my real machine**: First, macOS defaults to the GPU's workset guardrail at about **51.8 GB**. If long contexts cross the line, the output speed drops sharply to **72%**. Before running the ultra-long window, using a single command to increase `iogpu.wired_limit_mb` has an immediate effect; Second, when running four sub-agents concurrently, you must strictly enclose the single file's read-only boundary. In actual tests, if one sub-agent crosses directories randomly, the team's total time will actually slow down by **63.7%**!

```bash

```

![New Thunderbolt 5 Mac Dual Devices Native RDMA Latency Below 50 Microseconds vs. Standard Ethernet Fragmented Latency Comparison](https://hyphentech.top/obsidian-assets/local-llm-28-devices-buying-guide/image-img06-db761e774f.jpg)

## 3. Comparison of Real Electricity Costs for 40 Hours and Cloud Costs: Who Should Buy Big Machines?

　　Finally, here's a set of real-world running data to help you instantly calm down: I ran my M5 Pro continuously for **40 hours**, fed **9.11 million input terms**, and the local electricity bill cap was **less than 0.13 RMB**; But if you run the exact same open-source Qwen tasks on a cloud interface with cache, the total cost is only **1.67 to 3.83 USD** (switching to the top-end closed-source Claude Opus 5.5 costs **12.45 to 43.61 USD**).

　　So the conclusion is very clear: **Spending 10,000 to 20,000 yuan on local equipment is never about saving a few cents on electricity bills, but about keeping code and private data from the local machine, usable without internet, and completely saying goodbye to the cloud and secretly deceiving you. **For budgets between 2,000 and 7,000, choose second-hand devices `3060 12G / 新 B580 / 二手 3080 16G 游戏本 / 准新 Mac mini M4`; For main desserts between 5,000 and 10,000, just sit on a second-hand M1 Max 64GB priced between 7,200 and 9,200 yuan** to save on expensive DDR5 memory in one step; For models priced above 13,000 yuan to invest in 10 billion yuan, the first choice is **800 GB/s second-hand M1 Ultra 128GB** or **395 128GB small desktop**.

　　When you exceed your budget and don't have any hardware requirements for secrecy or network disconnection, running dessert models locally and encountering hundreds of bits of massive inference with zero markup and cloud interface is the smartest and safest combo at the end of 2026.

## References and verification sources

- [Apple Mac Studio and Mac mini Official Technical Specifications and Memory Bandwidth Parameters](https://www.apple.com.cn/mac-studio/specs/)
- [Tsinghua KTransformer Open Source CPU+GPU Heterogeneous Sparse MoE Expert Uninstall Engine](https://github.com/kvcache-ai/ktransformers)
- [llama.cpp Official multi-backend (Metal / CUDA / Vulkan / ROCm) inference engine](https://github.com/ggml-org/llama.cpp)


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
