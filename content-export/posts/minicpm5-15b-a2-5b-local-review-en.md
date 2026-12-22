---
title: "10GB runs 122 tok/s, 37 seconds to complete three modules. Bug: Wall-facing MiniCPM5-15B-A2.5B real test and selection boundaries"
slug: minicpm5-15b-a2-5b-local-review-en
status: published
lang: en
translation_of: minicpm5-15b-a2-5b-local-review
translation_source: machine
source_sha256: a0727a6881af25f5
date: 2026-12-06
updated: 2026-12-19
summary: "The open-source MiniCPM5-15B-A2.5B only activated 2.5B parameter and Q4_K_M with DSpark totaling 9.98GB. In M5 Pro tests, it soared to 122.8 tok/s, and in 37 seconds, it automatically fixed 6 errors in 3 Python modules; However, when tackling Qwen4's single-file frontend questions, it experienced overthinking and repeated declaration syntax failures. This article provides all the test data, four deployment pitfalls, and clear selection and division of labor."
categories:
  - 模型评测
tags:
  - MiniCPM5
  - Local deployment
  - Apple Silicon
  - Benchmarks
  - LocalBrain
cover: "/obsidian-assets/minicpm5-15b-a2-5b-local-review/cover.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
article_type: "article"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/minicpm5-15b-a2-5b-local-review/) is authoritative.

> [!abstract]
> End-side model measurements · Apple M5 Pro 64GB (llama.cpp b12977)
> The little cannon with less than 10GB is fast and accurate in multiple rounds of local agent code editing, but a single round of long frontend output hits the wall: an article reveals the precise division of labor between it and Qwen4-35B
> HyphenTech · 2026-12-06

　　OpenBMB's latest open-source [MiniCPM5-15B-A2.5B](https://huggingface.co/openbmb/MiniCPM5-15B-A2.5B) pushes the on-device small model's paper parameters to an exaggerated level: total parameters 15 billion, inference only activates 2.5 billion per time, native growth context 524K, Apache 2.0 protocol open-sourced, and post-training specifically for multi-step agent tool calls. But after running a full round of testing on the Apple M5 Pro 64GB real device, I realized it's definitely not an all-around bucket phone—only by laying out both its home screen scenarios and weaknesses can you decide whether the 10GB hard drive space is worth it.

![MiniCPM5-15B-A2.5B Architecture and Paper Advantages](https://hyphentech.top/obsidian-assets/minicpm5-15b-a2-5b-local-review/frame-01.jpg)

## 1. Foundation and Post-Training: Why can activating 2.5B help you climb the leaderboard above your level?

　　Structurally, the MiniCPM5-15B-A2.5B is a sparse MoE model designed specifically for on-device agents: 28 layers, layer 0 is dense, and the last 27 layers all use a 160-to-16 plus 1-share expert routing structure (GQA 32Q/2KV), with a plain text base and no native visual encoder. For on-device memory optimization, the official data is: combined with LES advanced expert scheduling and prefare routing training, the iPhone 18 Pro Max can run 52 tok/s regardless of memory, and even with 3GB of memory, it maintains 30 tok/s.

　　Its ability to leap above the standard lies in its post-training formula: the official system uses UltraData hierarchical data management (totaling 20 trillion pre-training and annealing + 600B deep thinking SFT), then uses **JustRL-II** long-view reinforcement learning to train 22 expert teachers, and then integrates multi-teacher online strategy distillation (MOPD) into a single model, raising the agent's average score by 7.85 points above the SFT baseline. Among the official 36 benchmarks, 22 achieved first place in MoE (SWE-Bench Verified 68.4, Terminal-Bench v2.1 50.2, CMO 2026 Official Gold 123/126); However, the official team honestly pointed out two shortcomings—the instructions follow IFBench (64.3) and the long-text LongBench v2 (51.1) are weaker than Qwen3.5/3.6 35B.

## 2. Real device size and speed scanning: Never copy the official `n_max=7`

　　I tested the official Q4_K_M version on the M5 Pro 64GB with `llama.cpp b12977`: main weight **9.116 GB**, plus **0.862 GB** DSpark speculative draft model, and the total size is only **9.978 GB**—less than one-third of the same Qwen4-35B-A3B (32.80 GiB); Peak memory is 9.48 GiB when running naked, and with DSpark attached, it's only 10.52 GiB. Even a 16GB laptop can run smoothly without lag.

　　But when I tested the DSpark speculative step (`n_max`), I immediately identified the first big pit:

| Run Configuration (Q4_K_M) | Write speed | Thinking math speed | Reception rate / compared to naked running |
| :--- | :--- | :--- | :--- |
| Running naked without drafts | 94.0 tok/s | 95.1 tok/s | Benchmark (short answer 101.6 tok/s) |
| DSpark `n_max=2` | 95.3 tok/s | 94.9 tok/s | Almost standing still |
| **DSpark `n_max=4` (Dessert)** | **117.4 tok/s** | **122.8 tok/s** | Reception rate approximately 61%, speed increase **+24.9% ~ +29.1%** |
| DSpark `n_max=7` (Official README default) | — | **79.3 tok/s** | Acceptance rate plummeted to 28.2%, while **declined by -16.6%** |

　　Copying the official example of `n_max=7` in Q4 thinking mode severely slows down, but on Apple Silicon, `n_max=4` is the real dessert.

![DSpark speculative decoding parameters scan frequency test](https://hyphentech.top/obsidian-assets/minicpm5-15b-a2-5b-local-review/frame-02.jpg)

## 3. Home Field Testing vs. Cross-Industry Comparison: God-level Multi-Turn Agent vs. Single-File Frontend Failure

　　After figuring out the speed dessert, I divided the tasks into three groups and conducted a hands-on comparison:

　　** First item (main design field): Multiple rounds of local code agent bug fixing. ** I set up a small repository containing 3 Python modules (deliberately embedded in Decimal ledger atomic rollback, minimum heap lexicographical order topology sorting and ring checking, RFC-4180 quotation CSV parsing with 6 unit test errors), mounted four real tools `list_files` / `read_file` / `write_file` / `run_tests` — four real tools. The results showed MiniCPM5 was extremely stable: in Round 1, it listed directories in 0.42 seconds; in Round 2, it read 4 files in parallel in a single 0.94 seconds; in Round 3, it rewrote 3 source files in parallel in 27 seconds at **111.8 tok/s**; in Round 4, it ran unit tests on its own, and 9 test cases reported errors at 6 points and passed with a full green pass—the whole process took **37.34 seconds, 5 rounds were finished**, with zero tool format leaks.

　　** Second item (math competition problem): bounded rigor, open-ended questions limited by budget. ** Facing bounded number theory competition problems (1 ≤ n ≤ 2026 and `floor(sqrt(n))` divisor `n`), under thinking mode + DSpark `n_max=4`, it only took **28.57 seconds and 109.68 tok/s** to give a piecewise proof and accurately hit the answer `133`; When switching to more complex open indeterminate equations, although the model could independently derive the key identity `(ab-1)(ak-1)=a^3+3a+1`, it exhausted the word within the 16K limit and did not have time to finish it.

　　**Item 3 (same question head-on Qwen4-35B): Zero-sample single-file frontend stress test failed. ** I copied two single-file frontend questions from Qwen4-35B two days ago without changing a single line of code: the first question, "Gravity Playground," burned 10,000 to 24,370 words in thinking mode, took seven minutes to spend all on the thought chain, with 0 bytes in the main text; After forcibly cutting the thinking budget to 3072, it reopened the `<thinking>` tag in the main text; Simply switching to the direct mode with closed thinking (`enable_thinking=false`), the model actually wrote the thought chain into the JS `//` double slash comment, pulling itself over a dozen lines, writing 50.3 KB, typing 16K, or truncating unclosed. Problem 2: In 3D "Robotic Arm Workstation," the thinking mode leaked pre-trained desensitization residues directly in Three.js's CDN link (replacing version number `@` with `<邮箱>`); In direct exit mode, although it completes a full 32.9 KB in 98.11 seconds (97.8 tok/s), the browser opens a white screen on the spot—lines 630 and 688 of the function repeatedly declare `cosElbow`, triggering a `SyntaxError` crash. On the same machine, the 32.8GB Qwen4-35B scored 94 points for zero error screen opening and 74 points for full 3D rendering on these two original problems.

![Multi-round Agent fixes bugs in 37 seconds vs. frontend direct output comparison](https://hyphentech.top/obsidian-assets/minicpm5-15b-a2-5b-local-review/frame-03.jpg)

## 4. Four must-see deployment pits: adapting to LocalBrain

　　If you plan to pull and deploy yourself, the following four pitfalls you must avoid in advance:

1. **GGUF not embedded `min_p=0`**:`llama.cpp` default `min_p=0.05` It's easy to force this small model into a repeat loop, so you must explicitly pass `min_p=0` at startup.
2. **LCO Quant Edition Binding Modified Branch**: `Q3_gud-LCO` / `Q4_K_M-LCO` Cannot run directly upstream `llama.cpp`; must use custom branch `llama.cpp-omni`.
3. **Official MLX version not yet in stable release**: The official 9.22 GB MLX weight dependency `mlx-vlm` main branch PR `#2866`, regular PyPI `0.8.2` and `mlx-lm 0.32.2` currently encounter errors when loading directly.
4. **Engine Version and DSpark Automation**: Regarding the above parameters and branch constraints, I have first modified the source code branch of the open-source desktop version [LocalBrain](https://github.com/HackerChi-Hub/localbrain-releases/releases) (auto-locking `b12847+` runtime, unified memory auto-mounting DSpark `n_max=4`, default `min_p=0` dual-mode sampling).

![MiniCPM5 Five-Dimensional Scoring and Selection Matrix](https://hyphentech.top/obsidian-assets/minicpm5-15b-a2-5b-local-review/frame-04.jpg)

> [!quote] My judgment
> Comprehensive five-dimensional test results: **Speed and Size 9.5, Local Code Agent 9.0, Bounded Mathematical Inference 8.8, Single File Long Frontend Direct Output 5.5, Instruction Compliance and Multimodal 6.0 (Overall 8.2)**. For a 16GB memory laptop that wants to connect terminals offline for multi-round code repair and tool automation, the MiniCPM5-15B-A2.5B is the sharpest little power source in the 10GB model; If you have over 32GB of memory and need to read images locally and access a complete interactive webpage in one go, choosing the Qwen4-35B-A3B is more worry-free.

## Main sources of verification

- [Hugging Face: openbmb/MiniCPM5-15B-A2.5B Official Warehouse and Benchmark Table](https://huggingface.co/openbmb/MiniCPM5-15B-A2.5B)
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
