---
title: "Freezing with 28,000 words: Inkling architecture in depth"
slug: inkling-looped-moe-architecture-en
status: published
lang: en
translation_of: inkling-looped-moe-architecture
translation_source: machine
source_sha256: a4334f983bade2af
date: 2026-11-26
updated: 2026-12-19
summary: "20.16GB Volume Benchmark Scores Catch Up with Qianwen 27B and M5 Pro Coded Upgrade Soar to 102.4 Tok/s, Why Does It Freeze at 28,672 Words When Facing Symmetry Logic Problems? Line by line breakdown of the four major root causes of source code and the variable loop evolution path."
categories:
  - Thoughts
tags:
  - AI
  - News
cover: "/obsidian-assets/inkling-looped-moe-architecture/cover-8f28c87614.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
article_type: "article"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/inkling-looped-moe-architecture/) is authoritative.

> [!abstract]
> Breaking down the local config.json, inkling2/model.py engine source code, and the six-branch test log of the M5 Pro 64GB: Why did it spike to 102.4 tok/s after modifying the code, but then hit a symmetry logic problem and got stuck in a 28,672-word loop?
> HyphenTech · 2026-11-26

　　After former OpenAI CTO Mira Murati founded Thinking Machines Lab, she delivered her first open-source weighted report card, **Inkling-2-Mini**, which exploded the local deployment community just two days after release. Looking at the paper report card, it was really impressive: the original package had a main weight of **19.53 GB** plus **0.64 GB** speculative drafts, totaling just over **20.16 GB**, yet on the authoritative Artificial Analysis intelligence index, it scored **20.1**, tied with the solid flagship **Qwen3.8-27B**; SWE-bench Verified's real warehouse patches hit **79.2%**, LiveBench 2.0 inference surged to **87.1%**.

![Original original image | Artificial Analysis Intelligence Index and 5.4B activation parameter Pareto Frontier](https://hyphentech.top/obsidian-assets/inkling-looped-moe-architecture/image-aa-index-04043beaae.webp)

　　But when everyone excitedly pulled the weight back to their own computers, the opinion section instantly reversed. The overseas community tested it with classic SVG drawing problems, and the Pelican spatial composition was severely distorted; I tested a symmetric logic stress problem on my **Apple M5 Pro 64GB** where five chips mutually identify each other's strengths, and the scene was even more absurd—it spun in place in the `<think>` thinking box, spat out **28,672 thought terms**, ran a full **25 minutes**, hit a timeout red line, and in the end, didn't even get a single word out of the main text.

![Original community image | Simon Willison Pelican cycling SVG spatial topology test](https://hyphentech.top/obsidian-assets/inkling-looped-moe-architecture/image-pelican-svg-7f2c0a46a3.jpg)

　　On paper, it never loses on the charts, but when it comes to complex tasks, it tends to be biased or even stuck. "Being able to score high" and "being a daily all-around mainstay" are completely different when it comes to on-device models.

　　Today, let's not talk about other models and just open the internal hard drive of the device `thinkingmachines/Inkling-2-Mini` The original `config.json`, `chat_template.jinja` , low-level reasoning engine `inkling2/model.py` Together with Metal kernel source code, first-hand charts from the official release page, and real-world tests from the M5 Pro six-branch test, this **Looped MoE** architecture is thoroughly exposed: how exactly does it work at its core? Why do the fast, complex sweet spots all fail at once? How will the next generation fill in these holes?

## Underlying source code breakdown: prelude reset, 64-dimensional gain forgetting gating, and zero RoPE four soft truncations

　　Opening the `config.json` in the warehouse, you can immediately tell Thinking Machines' ambition. Traditional on-device models have to pile up physical layers to boost their IQ; once the specs increase, laptops with 16GB and 24GB of memory will be knocked out of the market.

　　Inkling-2-Mini adopts the **hidden space recursive depth** approach validated by the University of Maryland's Jonas Geiping team in "Scaling up Test-Time Compute with Latent Reasoning: A Recurrent Depth Approach" (arXiv:2502.05171): skipping the old path of hard block physical layers and instead cycling the same batch of neural network layers repeatedly on the timeline. Official ablation experiments also directly provide evidence: placing loops in the mid-core layer provides an equivalent pre-trained computing power gain of **1.51–1.91×**, significantly better than **1.24–1.36×** placed in the final layer.

![Original Components for the Unit | config.json Core Architecture Parameters](https://hyphentech.top/obsidian-assets/inkling-looped-moe-architecture/image-config-json-9cf69fb31d.webp)

![Official firsthand architecture diagram | Thinking Machines Prelude 1 + Core Block 3 times + Messaging](https://hyphentech.top/obsidian-assets/inkling-looped-moe-architecture/image-tm-arch-fig-043ffeddff.png)

![Official ablation original image | Equivalent computing power gain in the mid-cycle (1.51–1.91×) compared to the final cycle (1.24–1.36×)](https://hyphentech.top/obsidian-assets/inkling-looped-moe-architecture/image-tm-loop-gain-ea02caff0a.png)

　　Checking `num_hidden_layers: 24` and `loop_config`, the physical layer of the entire model has only **24 layers**, but execution scheduling is split into **48 logical layer visits**: the first `0–5` layer is called **Prelude** and runs only once; the final `18–23` layer is called **Coda** and runs only once; The core middle `6–17` layer has 12 layers, and each word generated must loop in place **3 times (36 visits)**. But if you open the source code of line `omlx/patches/inkling2/model.py` `908–933` on the local machine, you'll find a hardcore detail almost never mentioned online:

![Engine Source Code | inkling2/model.py Intro Reset and 64-Dimensional Gain Forgotten Gate](https://hyphentech.top/obsidian-assets/inkling-looped-moe-architecture/image-loop-code-804c8f26fa.webp)

　　** It's definitely not a rough rerun of the output from layer 17 back to layer 6! ** Look at the source code on the right `919` Okay `h, blocks = prelude[0], list(prelude[1])` : The backbone implicit vector before entering the 2nd and 3rd revolutions `h` **Forcibly resets back to the initial output of the 5th layer intro**! The 6-layer representation that ran from the previous round is packed into the memory bank `bank` , through a set of ** `gate_rank: 64` Projection under low rank ( `loop_down` ) and the gain forget gate controller ( `loop_gain_forget` )**, precisely injected into the next lap in four streams `Q`, `K`, `V` and `MLP` Input end.

　　Meanwhile, each layer is packed with **128 fine-grained routing experts** scored by Sigmoid + bias, each time only selecting **Top-8** to work (single activation `3.4B`, three rounds of dynamic expert switching to equivalent activation pushing up to `5.4B`), and integrating **Attention Residuals (arXiv:2603.15031)** proposed by the Moon's Dark Side Kimi team according to `n_layers_per_attn_res_block: 6`, aggregating 48 visits into **8 units of RMS normalized memory blocks** for cross-layer direct connections.

![Original original image of the paper | Kimi Block Attention Residuals (arXiv:2603.15031 Figure 1)](https://hyphentech.top/obsidian-assets/inkling-looped-moe-architecture/image-paper-attnres-b616275ac4.webp)

　　To prevent the same shared weight from multiplying three cycles and triggering an exponential explosion of activation values, engineers installed **four numerical hoops** at the underlying level:(1) Attention Value vector enabled parameterless strong normalization (`use_value_norm_no_gamma: true`); (2) Query/Key and relative bias locked the L2 module length limits of `22.63` ($16\sqrt{2}$) and `8.0` respectively; (3) MoE expert gating was pressed at **`mlp_gate_softcap: 4.0`**, and the upper projection was pressed at **`25.0`**; (4) Final vocabulary output was again applied, with a $\tanh$ soft truncation of **`30.0`**.

　　Even more unconventional, its text trunk **completely eliminates traditional RoPE rotational position encoding**! Word order awareness relies entirely on FP32 causal one-dimensional short convolution with a kernel width of `K=4` per layer (`k_sconv, v_sconv, attn_sconv, mlp_sconv`) plus **16-dimensional relative position bias (`d_rel: 16, rel_extent: 1024`)**. Combined with native low-bit weights running from day one of pretraining on **20-layer NVFP4 (Group 16 double-stage scaling) + 4-layer MXFP8 (Group 32)****, the main packet's exact volume is fixed at **19.53 GB (19,526,019,168 bytes)**.

![Underlying kernel functions | Zero RoPE short convolution, 1024 relative bias, and disable standard FlashAttn](https://hyphentech.top/obsidian-assets/inkling-looped-moe-architecture/image-sconv-code-5dbc3137e2.webp)

## The dessert section is really good: four outlets with Markov draft heads, dual homogenized Xuanji, and a 102.4 tok/s surge of speed

　　Objectively speaking, as long as it falls into the syntactically tight code modification sweet zone, this loop architecture is surprisingly fast. The same lexif is purified three times consecutively at the core layer, resulting in extremely high output probabilities when code is completed.

　　Its included **0.64 GB multi-word predictive draft header (`mtp.safetensors`)** breaks free from the limitations of ordinary single-layer linear headers. It is specifically mounted on four global logical outputs at **`5、23、41、48`** (corresponding to the end of intro, 1st circle, 3rd turn, and coda), using a 3-layer hybrid decoding block plus **`markov_rank: 256` loop hidden state header ** to simultaneously guess **8 words (`block_size: 8`)**!

![Runtime source code | MTP dual normalization (87% vs 58%) and 40×40 visual-space folding](https://hyphentech.top/obsidian-assets/inkling-looped-moe-architecture/image-mtp-vis-code-f8b8d38ecc.webp)

　　Look at the left comment above `inkling_vlm_runtime.py` line `27–30` Hidden is a pitfall engine implementation detail: word embeddings in draft headers must go through `block.embed_norm(backbone.embed_norm(embed(ids)))` **double RMSNorm**. If the inference framework misses one layer and feeds the raw embedding, the draft consistency at layer 0 will immediately drop from **`87%` to `58%`**! Once double normalization is aligned with the stateful window, speculative acceleration immediately goes all out:

![Official Test Rankings | Strata Loop Operator Cross-Hardware Single Stream Throughput Comparison (RTX 5090 reaches 250.3 tok/s)](https://hyphentech.top/obsidian-assets/inkling-looped-moe-architecture/image-strata-speed-9aeb8814fd.webp)

![First-hand test photos of the device | Comparison of decoding speed and resident physical memory between Apple M5 Pro 64GB Six-Engine Processor](https://hyphentech.top/obsidian-assets/inkling-looped-moe-architecture/image-m5-speed-rss-aac0b1a9cc.webp)

| Inference Engine and Gear (Apple M5 Pro 64GB) | Cold start | Peak physical memory | Code rewrite throughput | edit_file Time-consuming | T5 Logic Problems / First Words of the Long Passage |
| --- | --- | --- | --- | --- | --- |
| Strata v0.2.20 · SQ-15 (Native Loop Kernel) | 2.27s | 12.21 GiB | 102.40 tok/s | 3.09s (62.7/s) | 3/3 All correct · 45.3K warm first word 0.228s |
| Unsloth b12651 · Unbound v2.1 IQ2_M + DSpark | 5.80s | 13.81 GiB | 54.44 tok/s (95.4% accepted) | 6.75s (81.5% accepted) | 3/3 All correct · 8/8 Accurate based on the picture |
| oMLX 0.8.3 · oQ4-mtp + 4-bit TurboQuant KV | 8.39s | 9.39 GiB | 40.77 tok/s (76.6% accepted) | 5.54s (84.8% accepted) | Saving nearly 7 GiB · 14.6K warm first word 0.985s |
| oMLX 0.8.3 · Disable MTP and KV4 comparison | 6.47s | 16.34 GiB | 35.45 tok/s | 14.87s | 48 visits consumed 6.95 GiB of cache |
| Atomic Engine · AD-IQ2_M (8GB solid-state streaming) | 5.00s | 6.34 GiB | 41.67 tok/s | 7.68s | 488,434 SSD cold reads · 16GB can run |

> Local test complete test ledger: localbrain/docs/benchmarks/INKLING_2_4_9_M5_PRO_BENCHMARK.json

　　Looking at the official cross-hardware rankings and my M5 Pro real-world test records: the **Strata**, which specializes in rewriting loop operators, on the RTX 5090 saw a single stream soar to **250.3 tok/s**, with a `SQ-15` file consistency rate of **96.68%** between the original and the original version; On my M5 Pro, the single stream surged to **102.40 tok/s**, and after fixing Rust `src/slots.rs` Division zero crash calls `edit_file`, it only took **3.09 seconds**, with 45.3K long posts with a hot prefix delay as low as **0.228 seconds**. `Unbound v2.1 + DSpark` The code rewrite acceptance rate reached **95.4%**; Meanwhile, the `Atomic Engine` relies on **488,000** NVMe SSD cooling experts to stream on demand, locking peak resident memory at **6.34 GiB**, allowing the entry-level 16GB Mac to run **41.67 tok/s** code completion.

## All four major failures solved the case: expert amputation, 40×40 spatial folding, window sliding memory loss, and 48 visits to the video memory wall

　　Going through the source code line by line, we found every strange problem encountered by the external site and our actual tests, and found the root of the engineering problem that fit perfectly:

　　**Root Problem 1: `TextArgs` Default 384 experts leave solid evidence—256 low-frequency experts cut midway + `n_shared_experts: 0` Zero-base bias. ** Looking back at `inkling2/model.py` `69` line source code, the default parameter in class `TextArgs` boldly says **`n_routed_experts: int = 384`**!

　　The official technical report also admitted that when the model was pre-trained and started, each layer indeed had 384 experts; During training, to fit into consumer-grade computers, the team cut a full two-thirds of the activation frequency (**256 low-frequency experts**), leaving only the highest frequency **128 experts** for distillation recovery, and set the resident shared experts at line `config.json` `61` to **`"n_shared_experts": 0`** (both DeepSeek and Qianwen MoE retain the basic knowledge of the resident shared experts). The high-frequency English Python routine was squeezed into the 128 remaining experts, so the ranking score naturally didn't drop; But the low-frequency calls for **3D spatial geometric coordinates, SVG vector topology, and obscure multilingual details** were all completely eliminated by those 256 experts!

　　**Root Issue 2: The 23-layer HMLP visual tower hard-folds `40×40` pixels into one element, then adds a 20-layer narrow sliding window and `rel_extent=1024` over-distance zeroing. ** Why does the detailed Chinese interface mistake "**offline priority**" as "**high-line priority**"? Breaking down `modeling_inkling.py` `863` line `fold_timespace_to_depth` you see: the visual side abandons the standard ViT and switches to a 23-layer spatial folding sensor. The native slicing `native_patch_size: 20` then doubles `adapter_merge_size: 2`, meaning every **`40×40` pixel area is forcibly compressed into one visual token**, causing tiny Chinese character strokes to blur into a mess!

　　Even more subtle is the attention field of view: of the 24 layers, the **20th layer is locked in the `1024` narrow sliding window**, leaving only the fourth layer of global attention at `5、11、17、23`; Looking at the `132` line of the `language.py` Metal kernel function, even the relative position offset span `REL_EXTENT` of these four global layers is only **1024 words**—beyond 1024 words, the offset resets to zero, and because the custom bias matrix is set at `_supports_flash_attn = False`, frameworks not specifically adapted to the kernel can easily lose speed and lose constraints when running long posts.

![Original Original Footage | T9 Console "Offline First→High Cable Priority" Fine Print Misreading Original Clip vs. T10 Warm Prefix Cache](https://hyphentech.top/obsidian-assets/inkling-looped-moe-architecture/image-t9-ocr-fail-f58d80aee6.webp)

![Source code forensics|chat_template Default 0.9 hidden mines and visit_caches 48 access buffers](https://hyphentech.top/obsidian-assets/inkling-looped-moe-architecture/image-cache-jinja-code-e3ea2feaea.webp)

![Original original image of the paper | Geiping Hidden Space Recursion PCA Closed Limit Loop Trajectory (arXiv:2502.05171)](https://hyphentech.top/obsidian-assets/inkling-looped-moe-architecture/image-geiping-orbit-05e3107c6e.png)

![Official original image | Figure 10 Chain-of-thought controllability spans 1K–10K terms with length, with a cliff drop](https://hyphentech.top/obsidian-assets/inkling-looped-moe-architecture/image-tm-cot-ctrl-e8d59db982.webp)

　　**Root Problem 3: 64-dimensional reset bottleneck + 40 window slides crossing thousands of words "amnesia" + `chat_template` default `0.9` hidden thunder = 28,672 words brain rot death loop. ** This mechanism is the most impressive: when encountering trap problems where the five chips mutually test truth or falsehood with perfectly symmetric positive and negative conditions, each round resets back to the prelude and squeezes through `64` narrow gating, weak breakthrough signals are instantly flattened, hidden vectors slide into the power system to close the **limit ring attractor**. Even if the epilogue layer in `<think>` clearly writes "Wait, I'm repeating myself, I'll answer immediately," once the thought crosses `1,024` words, **40 out of 48 interviews with sliding window visits, you can't see the self-warning from before a thousand words**; all you see is the repeat beat of the last thousand words, instantly pulling the next word back into a dead end!

　　To make matters worse, look at the left `chat_template.jinja` `5` line above: do not explicitly pass `reasoning_effort` when calling, and the template defaults to **`0.9`(High) high-intensity thinking**, causing you to self-question wildly in the small window (manual transmission `low` i.e., `0.2` with immediate results). Additionally, since Value has no learnable scaling factor and the gating soft truncation is stuck at `4.0`, crude single-vector ablation perturbations will break the gate control by pressing $(1+\epsilon)^3$ **cubic magnification** in three circles; The third-party `1,000` seal blind test diagram (below) and my own device tests both confirmed: **Unbound OAS v2.1**, bypassing cross-loop gated manifolds, set KL divergence to **`0.055`** and word choice consistency to **`92.4%`**, and on the M5 Pro to `IQ2_M` two bits, still **3/3 logic problems passed with perfect scores**.

![Sealed blind test original image | Unbound OAS v2.1 distribution divergence 0.055 versus 92.4% word choice agreement](https://hyphentech.top/obsidian-assets/inkling-looped-moe-architecture/image-unbound-drift-b206989f41.png)

　　**Root Issue 4: `visit_caches` Forced to allocate independent cache + 192 FP32 short convolutional buffers for 48 accesses to the memory assassin. ** See above `inkling2/model.py` Right `879–895` Line `visit_caches` Function: If you only pass 24 layers of cache, the engine throws an error on the spot!

　　It forces **8 full long context global KV caches + 40 sliding caches + $48 \times 4 = 192$ FP32 short convolutional state buffers** for 48 accesses. Long context memory overhead is directly double that of a standard 24-layer model—this is exactly why after I enabled `oMLX 0.8.3` **4-bit KV compression**, physical memory plummeted from **16.34 GiB** to **6.95 GiB** all the way to **9.39 GiB**.

## Four major evolutionary predictions for the next generation: Viewing the complete end-side circulation from the is_varloop embedded switch

　　After reviewing all the source code details, the conclusion is actually very optimistic: the Inkling-2-Mini is not taking a wrong path; in fact, the first-generation turbocharger was just introduced in the car, and the pressure relief valve and brake pads were not fully installed yet. Following the embedded interfaces in the code, the next-generation circular large model has four highly deterministic evolutions:

![Original original image of the paper | KAIST and Google Relaxation Recursion Loop-by-Loop Exclusive LoRA (arXiv:2410.20672)](https://hyphentech.top/obsidian-assets/inkling-looped-moe-architecture/image-paper-relaxed-2b00c331cf.png)

![Official first-hand architecture diagram | GLM-5.4 damped gating and dual-library cross-ring sparse KV cache sharing](https://hyphentech.top/obsidian-assets/inkling-looped-moe-architecture/image-glm54-arch-e97a0c483d.webp)

- **Unlock `config.json` Embedded `is_varloop: true` + hidden state cosine fuse on line 72**: After enabling word-level variable loop, simple words like parentheses and indentations run **1 turn early release cycle** (average throughput increases by 40%+), and hardcore math problems automatically deepen **6~8 turns**; Also equipped with inter-circle implicit vector cosine similarity detection ($\cos(h^{(p)}, h^{(p-1)}) > 0.995$). Once overlap exceeds the limit, it is immediately forcibly removed and automatically lowered `reasoning_effort`, ending the 28,000-word deadloop from the physical root.
- **Mount 35 MB lap-specific low-rank LoRA (Relaxed Recursive Transformer, arXiv:2410.20672)**: KAIST and Google have confirmed maintaining **98% NVFP4 expert weight sharing** on the backbone, and attaching about **35 MB of lap-specific Rank-16 LoRA and independent RMSNorm scaling factor ** to laps 1, 2, and 3 respectively, allowing lap 1 to focus on rough context, turn 2 to disprove and nitpick, and lap 3 to converge and finalize, completely breaking the same-weight symmetry deadlock at less than 2% volume.
- **Merge GLM-5.4 cross-ring sparse KV sharing + global layer sparse long-distance anchors**: The last two rounds directly reuse the key key blocks of Top-K filtered from the first circle, retaining only the latest **128-word** local slide window, reducing 8 full-length KVs back to 4 (saving 50% in long text VRE), and adding sparse long-range position anchors at layer `5、11、17、23` to eliminate `rel_extent=1024` blind spots.
- **Moving toward "1 resident shared + 128 hot memory + 256 solid-state prefetching" native three-tiering**: restoring **1 resident shared expert** and dynamic resolution visual slicing to stabilize 3D space and fine text OCR, locking 128 high-frequency programming experts in unified memory to maintain a hundred-character per second, and natively aligning 256 long-tail subject experts to NVMe solid-state page tables for on-demand prefetching, completely eliminating the biased side effect of brutally cutting two-thirds of experts.

## Current four-level real machine pit avoidance copying operation guide

　　At this stage, don't use Inkling-2-Mini as a hard substitute for **Qwen3.8-27B** for zero-sample complex 3D frontends, long-chain controllers, or detailed Chinese image reading; But it's still great for **local fast code modification and tool debugging** for co-pilot**—just match your device to your current setup: **24GB+ Mac pursuing extreme speed** top choice `Strata SQ-15`(`102.40 tok/s`,`12.21 GiB`); **Balancing deep reasoning, denial, and multimodal ** top choice `Unsloth b12651 + Unbound OAS v2.1 IQ2_M + DSpark`(`95.4%` word guessing acceptance rate, `T5` full score); **Run `oMLX 0.8.3`** Be sure to check `4-bit TurboQuant KV` and set `reasoning_effort` to `low` (`9.39 GiB` Refreshing and not verbose); **16GB entry-level Mac** Go straight to `Atomic Engine 8GB` Solid-state streaming mode (`6.34 GiB` Runs permanently).

　　Looking beyond the minor flaws of this generation, Inkling's real value lies in breaking open a new door for on-device models: bidding farewell to the rough path of piling up memory volume, and learning to **borrow depth from time** within limited hardware. Only when variable cyclic brakes, lap-specific LoRA, and cross-lap shared cache all merge will the ceiling for local large models in thin and light laptops truly be lifted.

```python

```

## Core verification of sources, engine source code, and original papers

- [Thinking Machines Lab — Official Technical Blog of Inkling-2-Mini (Architecture Diagram and Variable Cycle Ablation Experiment)](https://thinkingmachines.ai/news/inkling-2-mini/)
- [Artificial Analysis — Inkling 2 Mini Independent Review Report and Pareto Cutting-Edge Charts](https://artificialanalysis.ai/articles/inkling-2-mini)
- [Thinking Machines Lab — Inkling-2-Mini Official Weights, config.json, and chat_template.jinja](https://huggingface.co/thinkingmachines/Inkling-2-Mini)
- [Geiping et al. — Scaling up Test-Time Compute with Latent Reasoning (arXiv:2502.05171)](https://arxiv.org/abs/2502.05171)
- [Kimi Team — Attention Residuals (arXiv:2603.15031)](https://arxiv.org/abs/2603.15031)
- [Bae et al. (KAIST / Google) — Relaxed Recursive Transformers (arXiv:2410.20672)](https://arxiv.org/abs/2410.20672)
- [Strata Engine — Inkling-2-Mini-Strata Native Loop Accelerator Pack and Review Rankings](https://huggingface.co/strata-engine/Inkling-2-Mini-Strata)
- [NoKeepAI — Inkling-2-Mini-Unbound-GGUF (OAS v2.1 Sealed Blind Test Report)](https://huggingface.co/nokeepai/Inkling-2-Mini-Unbound-GGUF)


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
