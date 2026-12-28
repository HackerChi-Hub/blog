---
title: "Cutting 90% of large model training costs: from Magic Square Firefly to V4 fully dismantling DeepSeek over eleven years"
slug: deepseek-11-years-architecture-rise-en
status: published
lang: en
translation_of: deepseek-11-years-architecture-rise
article_type: "article"
translation_source: machine
source_sha256: cac915c28a4ea8a6
date: 2026-12-25
updated: 2026-12-28
summary: "From 2015 to the quant data lab building up a massive Firefly supercomputer, MLA cutting 93.3% of cache, handwriting PTX assemblies, open-source weekly posting with a 545% profit margin, and unpacking into the 2026 million Context V4 and Ascend 950DT heterogeneous joint training for eleven years of engineering and secret work."
categories:
  - Thoughts
tags:
  - AI
  - News
cover: "/obsidian-assets/deepseek-11-years-architecture-rise-en/cover-en-ca247a6291.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/deepseek-11-years-architecture-rise/) is authoritative.

> [!abstract]
> The $593 billion market value shaking Nvidia on the first night of 2025 was no miracle weapon—flipping through all original papers from SC24 Firefly supercomputers, MLAs, handwritten PTX compilations, and five-day open-source weeks to the end of 2026 for Ascend's 950DT heterogeneous joint training, we see a long-termist hidden thread that has been followed for eleven years.
> HyphenTech · Architecture History and Industry Exploration · 2026-12-25

　　On Monday, January 27, 2025, Wall Street's market opened was stunned by a team from Hangzhou: the open-source assistant **DeepSeek** pushed ChatGPT off the top spot on Apple's free app store in the US, and on the same day, NVIDIA's stock price plummeted nearly **17%**, with its market value evaporating by **`5,930` billion USD** in a single day. The media loved to call this scene a "mysterious dark horse's overnight comeback"; But if you trace its papers and GitHub source code back, you'll find that **such a world doesn't suddenly emerge out of nowhere; this is clearly a hidden thread of a major renovation project that started in 2015 with a quantitative data center and has been buried for eleven years. **

## 1. Competitors make money buying real estate, using profits to accumulate tens of thousands of cards like "Firefly":P CIe graphics cards deliver 80% performance of DGX

　　Let's rewind to 2015, when Liang Wenfeng and classmates from Zhejiang University founded Magic Quantitative Trading: after the all-inclusive strategy was AI-driven at the end of 2017, while others were busy buying office dividends for office buildings, Magic Fang continuously poured profits into computing power data centers—in 2019, they built the Firefly No. 1 model, and in 2021, before the high-end chip ban tightened, they rolled out tens of thousands of A100-sized **Firefly Two supercomputers**.

　　Even more proving their solid foundation is their supercomputer top `SC24` public thesis on the "Firefly AI-HPC" architecture: ** Instead of buying sky-high DGX complete machines, they plugged in PCIe A100 from ordinary servers combined with self-developed communication and topology scheduling, achieving cluster performance comparable to DGX `80%` complete machines, while total power consumption was cut below `60%`. **It is precisely this data center foundation, unaffected by venture capital and not controlled by short-term monetization, that supported the independently launched DeepSeek in 2023.

![firefly_hpc](https://hyphentech.top/obsidian-assets/deepseek-11-years-architecture-rise/image-firefly-hpc-592d01d594.webp)

## 2. 2024 Three Algorithmic Scalpels and PTX Assembly Extreme Squeezing: Breaking through to 10% floor price on restricted graphics cards

　　In 2024, while Silicon Valley giants are busy competing over who can stack more cards, DeepSeek has unleashed three consecutive mathematical scalpels, each targeting the major arteries of memory and computational waste:

![moe_arch](https://hyphentech.top/obsidian-assets/deepseek-11-years-architecture-rise/image-moe-arch-e5ef38e23f.webp)

![v2_mla](https://hyphentech.top/obsidian-assets/deepseek-11-years-architecture-rise/image-v2-mla-ae9047944f.webp)

- **First Cut `DeepSeekMoE` (2024.01)**: Split the expert into 64 routing experts plus 2 resident shared experts. The 16.4B model only wakes up 2.8B per word, and achieves the same level of accuracy with the 7B dense model **40% of the computation**.
- **Second Cut `GRPO` Reinforcement Learning (2024.02)**: Mathematical reinforcement learning no longer requires an extra double-time-consuming judge model; instead, the model can answer one group of solutions to the same problem, and the group scores each other to set a baseline—this seed will explode globally in R1 a year later.
- **Third Strike `MLA` Bulls' Potential Attention (2024.05 `DeepSeek-V2`)**: Pushing the inference memory-intensive context KV cache into an extremely narrow low-rank latent space, **KV cache immediately dropped `93.3%`, maximum throughput surged `5.76` times**! Once physical costs were broken, V2 immediately revealed **1 RMB per million words** (less than 1% of GPT-4's original price), forcing all major domestic companies to slash prices by up to 97% within a week.

![v3_cost](https://hyphentech.top/obsidian-assets/deepseek-11-years-architecture-rise/image-v3-cost-277a01d9fd.webp)

![grpo_alg](https://hyphentech.top/obsidian-assets/deepseek-11-years-architecture-rise/image-grpo-alg-6678932886.webp)

　　By December 26, 2024, when the **DeepSeek-V3** of `671B` revealed the globally shaking **2.788 million H800 card (equivalent to `557.6 万美元`)** training chart, the system-level tricks finally became apparent: facing export controls that cut the interconnection bandwidth between H800 cards to `400 GB/s`, engineers directly bypassed conventional CUDA packaging **handwritten underlying `PTX` assembly instructions**, forcibly mapped out **20 dedicated cross-card compression communications** from 132 stream processors on the chip, then paired it with a self-developed bidirectional pipeline `DualPipe` perfectly stacking computation and handling, forcing the limited silicon wafers to fully extract full throughput.

## 3. From R1 Open Source Flipping to Showing a 545% Profit Rate in the "Five-Day Open Source Week": Laying Your Cards in the Sunlight

　　January 20, 2025 **DeepSeek-R1** uses pure reinforcement learning `R1-Zero` It proves that large models don't rely on human hands-on problem-solving; they can spontaneously emerge from trial and error—the insight of 'wait a moment, recheck'—now in the official version `AIME 2024` Achieved **79.8 points**, `MATH-500` Managed to catch up with **97.3 points** to tie closed source o1, then immediately gave away all six distilled cannons 1.5B~70B under the **MIT protocol** for free. What impressed system engineers worldwide even more was the **five-day open source week** starting on February 24: `FlashMLA` (Decode bandwidth maxed out `3000 GB/s` ), including inline PTX `DeepEP` Only about 300 lines of core logic have been executed `1350+ TFLOPS` Yes `DeepGEMM`, `DualPipe` Aggregated read speed ** `6.6 TB/s` ** `3FS` The file system issues an online production database every day; On the sixth day, I casually post online single-node bills—** theoretical cost-profit margins are as high as high `545%` **, instantly shattering the doubts about "losing money to gain attention."

![fs_3fs](https://hyphentech.top/obsidian-assets/deepseek-11-years-architecture-rise/image-fs-3fs-ff503a6f70.webp)

![day6_profit](https://hyphentech.top/obsidian-assets/deepseek-11-years-architecture-rise/image-day6-profit-c1accad9d7.png)

## 4. 2026 Million Contexts Occupying Only 10% of Cache, and the breakthrough of GPU + Ascend 950DT heterogeneous training sessions

　　After reaching the top in 2025~2026, this architectural evolution chain has not stopped for a single step: from `V3.1` fast and slow thinking integration, `V3.2-Exp` lightning index sparse attention `DSA`, `DeepSeekMath-V2` tripartite review `Putnam` **118/120 points**, pushing all the way to **April 2026 `DeepSeek-V4` breaking through the 1 million context** (1.6 trillion total parameter / 49B activation, relying on `CSA + HCA` pushing the million-window computational load down to V3.2's **27%**, KV cache down to **10%**). September's `V4.1-Flash` broke the decade-old symmetric decoder formula by using 552B asymmetric causal codec structures (pre-filled activating only 8B, decoding activating 16B) to push the global KV cache to an astonishing **about `890 字节`** per word.

![v4_eff](https://hyphentech.top/obsidian-assets/deepseek-11-years-architecture-rise/image-v4-eff-3479b542d0.webp)

　　And in the newly launched [DeepSeek-V4.1-Flash-1214 official model](https://huggingface.co/deepseek-ai) on **December 14, 2026**, two new cards are already pointing toward the next decade: first, native parallel tool calls and real computer control (`Terminal-Bench 4.1` jumps to **61.1**, where you can manually control Blender to create rooms and Photoshop layout posters); Second, the official technical notes clearly disclose that **this version was jointly trained on the same ultra-large-scale training pipeline by NVIDIA GPUs and the domestic Huawei Ascend 950DT**, officially breaking the window on the frontier of heterogeneous domestic collaborative computing power training.

　　Looking back at the Stanford AI Index (the gap between China-US top MMLU models narrowed from `17.5` to `0.3` within a year) and Hugging Face's 2.2 billion downloads chart (China's open-source new model download share surpassed the US's `15.8%` at **`17.1%`**, with DeepSeek alone holding **`9.6%`**), the most exciting thing has never been a slogan, but Chinese engineers boldly laying papers, weights, low-level compilation, and production systems on the table for all humanity—when mathematical limits, systems engineering, and open-source spirit twist into true long-termism, newcomers can still rewrite the rules of the card table.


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
