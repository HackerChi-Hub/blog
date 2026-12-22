---
title: "32.8GB RAM with SSD word list pressed into 21GB: Qwen4-35B-A3B local test, 71 points for image review and jaw inverted risk"
slug: qwen4-35b-a3b-local-review-en
status: published
lang: en
translation_of: qwen4-35b-a3b-local-review
translation_source: machine
source_sha256: 84bb3cc2bdc586c6
date: 2026-12-04
updated: 2026-12-19
summary: "Alibaba's open-source Qwen4-35B-A3B uses a Layer 2 plugin 20B SSD mmap vocabulary to push 32.80 GiB weights into 21.00 GiB of no-load memory on the M5 Pro 64GB, running at 100.7 tok/s. In three zero-sample direct-output questions, physical simulation scored 94 points, six high-density engineering screenshots scored 71/71, but line 347 of the 3D robotic arm exposed a 180° inverted claw risk. This article provides all actual test data and pitfalls to avoid."
categories:
  - 模型评测
tags:
  - Qwen4
  - Local deployment
  - Apple Silicon
  - Benchmarks
  - LocalBrain
cover: "/obsidian-assets/qwen4-35b-a3b-local-review/cover.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
article_type: "article"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/qwen4-35b-a3b-local-review/) is authoritative.

> [!abstract]
> End-side all-around model measured · Apple M5 Pro 64GB (mlx-serve 26.12.1)
> 21GB of no-load memory, 1 million native contexts plus native visuals: three zero-sample test questions proved its absolute home turf, and also captured the boundaries between ordinary 4-bit quantitative cliffs and 3D geometric details
> HyphenTech · 2026-12-04

　　Alibaba's open-source [Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B) did something very clever in on-device memory accounting: it has a total of 35 billion parameters but only activates about 3 billion; More importantly, it has a 20-billion-parameter Per-Layer N-gram word list on Layer 2, which inference uses NVMe SSD memory mapping (mmap) to keep it on the solid-state drive, avoiding competing for unified memory.

　　On my local Apple M5 Pro 64GB, testing `oQ4e-mtp` version: Disk usage **32.80 GiB**, idle memory after loading `phys_footprint` only **21.00 GiB** (RSS 19.53 GiB), saving nearly 12 GiB of unified memory. It also comes with 1 layer of native MTP multi-word prediction header and 27 layers of native vision encoders, native context up to 1 million (64GB engine safety limit set at 729,000), open-source under Apache 2.0 license.

![Qwen4-35B-A3B Architecture and SSD Terminology List Memory-Saving Test](https://hyphentech.top/obsidian-assets/qwen4-35b-a3b-local-review/frame-01.jpg)

## 1. Architectural Trump Card: Gated DeltaNet Hybrid Attention + SSD Vocabulary

　　The entire model has 40 layers, arranged in a cycle of "3 layers of Gated DeltaNet linear attention + 1 layer of Qwen sparse attention," plus 8 routing experts selected from 256 and 1 shared expert. By leaving the large N-gram vocabulary (11.92 GiB) on the SSD for on-demand mapping, a 32GB memory Mac or 24GB video memory graphics card can reliably handle 35B multimodal mainstreams, while the 48GB–64GB models can confidently feed hundreds of thousands of words of total warehouse code.

## 2. Three zero-sample direct outputs tested: Physics 94 points, Figure Viewing 71 full marks, 3D robotic arm 74 points

　　To avoid drawing conclusions from screenshots, I directly used three questions with different emphasis on my machine `mlx-serve 26.12.1` to do a zero-sample single-shot direct output (without changing a single line of code):

　　**Question 1: "Gravity Playground" (2D Numerical Physics and Conservation of Momentum). ** Requires zero external dependencies and a single HTML file to run. The model outputs 13,745 words in one go, takes 168.98 seconds, achieves an MTP acceptance rate of 63.8%, average decoding **82.0 tok/s**, and the final product is 15 KB with zero error opening in Chrome. Switching to the three-body preset, it really applies the classic Chenciner–Montgomery 8-figure period orbit initial value; The scroll wheel zooms around the cursor and drags the yellow speed arrow to produce normal satellite emissions; Collision merge and 4x speed are enabled; after merging the three bodies, the total mass stabilizes at 1840, total momentum returns to zero, and the entire process is zero NaN. Just because the single-step `DT=1/120` changes slowly on the two-decimal place panel and one unclosed bold label deducts 6 points, the actual score is **94 / 100**.

　　** Question 2: "Robotic Arm Workstation" (Three.js 3D levels, analytical inverse kinematics, and grasping state machine). ** This question spat out 17,811 words, took 229.16 seconds, and averaged **77.9 tok/s** (MTP reception rate 61.6%). When the page opened, the industrial robotic arm, soft ground shadows, semi-transparent reachable shell shell, and tricolor block target area were all present. The manual joint slider level was intact, and inputting unreachable coordinates `(9,5,9)` would trigger red alarms and no NaN flipping. However, during actual testing of grabbing red blocks, geometric risks were exposed: the target was clearly reachable, but the distance from the gripper tip to the target was always stuck at `1.40` units, unable to grab ground blocks. Flipping through line 347 of code, I finally understood the reason—the two fingers were modeled downward, and the wrist compensation formula `wristG.rotation.x = Math.PI - cur.sh - cur.el` added an extra `Math.PI`, flipping the entire claw into a 180° upside down with the tip constantly suspended twice the length of the claw. This line of symbol deviation caused the transfer loop to fail, so honestly give **74 / 100**.

![Robot arm workstation line 347 gripper inverted 180-degree positioning](https://hyphentech.top/obsidian-assets/qwen4-35b-a3b-local-review/frame-02.jpg)

　　**Question 3: Visual verification of 6 high-density engineering screenshots (71 factual points). ** I used 6 real screenshots including Chinese interface, dark tables, double bar charts, four-stage architecture diagrams, multi-reference grid and document tables for blind testing. The result was **71 / 71 perfect scores, zero hallucinations**—LocalBrain Chinese parameters, 12 vMLX table points, 50-layer DiT, and 32 kHz to 40 Hz details, and even the yellow minotaur figure in the last column of the fifth image was accurately identified; Single image took only **6.76–8.70 seconds**, with decoding speed soaring to **89.8–100.7 tok/s** (MTP reception rate peaked at 85.8%).

![6 high-density engineering screenshots, 71 out of 10, zero illusion](https://hyphentech.top/obsidian-assets/qwen4-35b-a3b-local-review/frame-03.jpg)

## 3. Public ranking comparison and two must-avoid deployment pitfalls

　　Comparing the official 12 benchmarks with the Artificial Analysis v5.0.2 index, Qwen4-35B-A3B clearly shows its strengths and weaknesses: it clearly outperforms engineering agents (DeepSWE v1.1 61.8, NL2Repo 51.7) and multimodal (Chartography 27.8, VideoIndex 52.9), scoring 25 points in the AA composite index, ahead of Qwen3.8-27B (20) and Inkling 2 Mini (13); However, there is still a significant generational gap in the hardcore algorithms FrontierCode 2.0 (16.1 vs Flash-Next 27.1) and GPQA (86.9 vs 91.7).

　　When actually pulling locally, there are two pitfalls you must avoid:

1. **Standard 4-bit quantization cliff**: According to the Unsloth 11 review set, the average KLD error of uncalibrated standard `mlx_lm.convert -q` 4-bit chips soared to **0.3356**, which is even worse than 1-bit dynamic quantization (0.30); switching to calibrated `oQ4e`, `Unsloth MLX 4-bit`, or `UD-Q4_K_XL` reduced the error by 87% to **0.043**. When downloading weights, do not pull the uncalibrated standard 4-bit conversion version.
2. **Day-0 Engine Version and Thinking Switch**: Must be upgraded to `llama.cpp b12977+` or `mlx-serve 26.12.1+` to avoid native running of `trust_remote_code` MTP and SSD mmap; Currently, `mlx-serve 26.12.1` is enabled in thinking mode by default, and when direct output is needed, `--reasoning-budget 0` should be explicitly passed. These two runtime support features and selected cards have also been synchronously integrated into the open-source client [LocalBrain](https://github.com/HackerChi-Hub/localbrain-releases/releases).

![Qwen4-35B-A3B Five-Dimensional Ratings and Hardware Highlights](https://hyphentech.top/obsidian-assets/qwen4-35b-a3b-local-review/frame-04.jpg)

> [!quote] My judgment
> Five-dimensional ratings: **Hardware affinity and speed 9.2, On-device engineering and vision 8.9, Long context and proxy 8.6, Unboxing ecosystem maturity 7.5, Complex 3D geometry and extreme algorithms 6.8**. If you have more than 32GB of unified memory (or 24GB VRAM) and need a versatile local master capable of reading images, reading full warehouses, and speeds reaching 100 words per second, you can directly choose `oQ4e-mtp` or `UD-Q4_K_XL`; If you only have 16GB of RAM, you can switch to the 10GB MiniCPM5 for multi-turn tools. For hardcore algorithms and complex 3D, it's still recommended to leave it to cloud flagships.

## Main sources of verification

- [Hugging Face: Qwen/Qwen4-35B-A3B Official Model Card](https://huggingface.co/Qwen/Qwen4-35B-A3B)
- [GitHub: LocalBrain Release and Repository](https://github.com/HackerChi-Hub/localbrain-releases/releases)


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
