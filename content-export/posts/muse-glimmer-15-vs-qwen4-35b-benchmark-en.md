---
title: "17.9GB Tough Against Qwen4: Meta 30B Real Device, Level 6 Defuser"
slug: muse-glimmer-15-vs-qwen4-35b-benchmark-en
status: published
lang: en
translation_of: muse-glimmer-15-vs-qwen4-35b-benchmark
translation_source: machine
source_sha256: 1e6ed3177367594a
date: 2026-12-20
updated: 2026-12-23
summary: "M5 Pro 64GB exclusive test: 17.91 GiB full package through Blender modeling, Three.js sandbox, stealth gameplay, 1:1 interface reverse, dual-image C mine clearance, and range audit—six levels—unveiling the truth behind 7.39 tok/s naked running and draft acceleration."
categories:
  - Tech
tags:
  - AI
  - News
cover: "/obsidian-assets/muse-glimmer-15-vs-qwen4-35b-benchmark-en/cover-en-722ae56eef.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
article_type: "article"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/muse-glimmer-15-vs-qwen4-35b-benchmark/) is authoritative.

> [!abstract]
> Exclusive zero-concurrency sequential testing of the M5 Pro 64GB: Blender 5.3 modeling, Three.js particle sandbox, 2D ray casting games, 1:1 interface reverse, dual-image C vulnerability mine clearance, and full-link collision with local secure shooting ranges.
> HyphenTech · Apple M5 Pro 64GB Hands-on Test · 2026-12-20

　　The biggest deep-water bomb in the local large model community these past two days is Meta Superintelligence Labs' sudden open-sourcing **Muse-Glimmer-1.5-30B** ([official Hugging Face model card](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B) · [Meta official tech blog](https://research.meta.ai/blog/muse-glimmer-1-5)), directly granting the **Apache 2.0** flexible commercial license. Less than 48 hours after release, the same harsh message was spread everywhere on foreign communities and X: 30B scale scored **34** on the Artificial Analysis comprehensive intelligence chart, leaving the local champion **Qwen4-35B-A3B** with **25**** behind, and even the terminal code repair leaderboard DeepSWE v1.1 surged to **74.1** (compared to Qwen4's **63.0**).

　　Benchmark scores are benchmark scores, but those of us who write code, debug tools, and run multimodal proxies on local machines every day know clearly: the cloud full-power, high-thinking score on the leaderboard often feels completely different from the real experience after quantization on your own computer. **I immediately pulled the official quantization suite [meta-models/Muse-Glimmer-1.5-30B-GGUF](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B-GGUF) into this **64.0 GB unified memory Apple M5 Pro** (memory bandwidth `546 GB/s`), cleared the background, and let it run 6 hard, visible real problems in order with Apple's native MLX flagship `mlx-community/Qwen4-35B-A3B-oQ4e-mtp`.

![scoreboard_all](https://hyphentech.top/obsidian-assets/muse-glimmer-15-vs-qwen4-35b-benchmark/image-scoreboard-all-fc8f990e39.webp)

> [!tip] First, reveal the bomb disposal trump card in front
> Muse-Glimmer-1.5-30B's code aesthetics, multimodal image reading accuracy, and conciseness of thinking are indeed on par with Qwen4-35B, and the peak memory workset is halved (19.19 GiB versus 43.0 GiB), allowing Macs with 24GB of RAM and 16~24GB discrete graphics PCs to finally be able to stay comfortably and permanently; But on Apple's M series chips, it still can't pull down the Qwen4-35B—the bottleneck isn't IQ, but the 29.6B pure dense weight transfer stacked with the llama.cpp b13530 first version unfused Metal operator (bare-run only 7.39 tok/s, with DFlash-2 draft head recovered 16.6~32.4 tok/s, still only about half the native MLX version of Qwen4).

## 1. Architecture pitfall: It's not a sparse MoE at all, but a 29.6B dense model with a "three-piece set."

　　Many in the community, seeing its focus on local lightweight deployment, instinctively thought it followed a sparse expert hybrid (MoE) route similar to `Qwen4-35B-A3B` (total parameters 35B, only 3.0B activated per word). Checking the official technical card and underlying structure reveals the opposite: **Muse-Glimmer-1.5 is essentially a 52-layer, 29.6B-parameter pure dense (dense) large model**, plus an external ViT-G/14 vision encoder of about **1.8B** and a **2.8B** 5-layer **DFlash-2** block diffusion speculative draft head.

　　How can a nearly 30B pure dense model fit into a consumer graphics card and 24GB of unified memory to run **1M+** ultra-long context? Meta calculated two hardware overheads in the engineering process: First, the 52-layer attention uses a `[Local, Local, Local, Global]` circular arrangement—3 out of every 4 layers are local sliding window attention with a window size of only `2048`, only 13 layers are for global attention, and the global KV cache is pushed down to asymmetric INT4, directly suppressing the old problem of long context memory growth; Second, the official weights are not abruptly cut off afterward, but are quantized perceptual distillation (QAD) directly from the BF16 motherboard, keeping accuracy loss below 2.0%.

![glimmer_manifest](https://hyphentech.top/obsidian-assets/muse-glimmer-15-vs-qwen4-35b-benchmark/image-glimmer-manifest-cc2fbbc8b2.webp)

| Dock test specifications (M5 Pro 64GB) | Qwen4-35B-A3B (oQ4e-mtp) | Muse-Glimmer-1.5-30B (INT4-Q4_K + DFlash-2) |
| --- | --- | --- |
| Architectural form | 35B Sparse MoE (Single Activation 3.0B) | 29.6B pure dense + 1.8B visual + 2.8B draft head |
| Baseline for the inference engine | mlx-serve 26.12.6 (Metal 4 + MTP + N-gram) | llama.cpp b13530 (Metal + DFlash-2 n_max=15) |
| This machine captures the full disk volume of the package | 32.80 GB | 17.91 GiB / 19.23 GB (45.4% save on disk) |
| Service cold start takes time | 42.96 seconds | 7.23 seconds (mmap instant mount is 5.9 times faster) |
| Question 6: Measured peak memory working set | 43.0 GiB (Permanent Physical Pool 33.0 GiB) | 19.19 GiB mmap RSS (24GB machine runs steadily) |
| No draft run, no naked running decoding speed | About 64 tok/s | 7.39 tok/s (LLAMA-bench TG64 real-world test) |
| Six questions with drafts for continuous decoding speed | 54.4 ~ 68.9 tok/s (short sentence peak 82~100) | 16.6 ~ 32.4 tok/s (DFlash-2 speed boost 2.2~4.4x) |

## 2. Why is it only 7.39 tok/s when running naked? When deploying on your local machine, don't miss that 2.36 GiB draft package

　　After passing the three-piece set (`14.60 GiB` main weight + `0.95 GiB` visual `mmproj` + `2.36 GiB` `dflash` draft) through SHA-256 verification, I first used `llama-bench b13530` to strip and test the pure operator limit of a single main model. The result was a huge contrast: **128 word pre-fills reached `265.72 tok/s`, but once entering word-by-word decoding (`tg64`), the speed plummeted to `7.39 tok/s`! **

　　The reason is that two layers of physical constraints are stacked together. The first layer is bandwidth overhead: the 29.6B dense model is not like 3B-activated MoE that only picks a few experts to read; every word it utters must be passed through the entire `14.60 GiB` principal weight from the memory bus. The second critical factor is the kernel adaptation period: `llama.cpp` was only merged into the `muse_glimmer` architecture on December 18, 2026 (PR `#35153`). Apple's Metal backend has not yet fused the INT4/INT8 fine-grained disquantization operators, and every step is idle over a large number of fragmented GPU kernel scheduling.

　　In contrast, in the discrete graphics card camp, a single test of **RTX 4090 24GB** (occupying `18,112 MiB`) can reach **`50.4 tok/s`**, and even the **12GB VRAM RTX 3060** can maintain **`22.9 tok/s`** at 328K at ultra-low bandwidth packages running `UD-IQ2_XXS`.

> [!warning] This machine deploys the first iron rule of pit avoidance
> When running Muse-Glimmer-1.5 on Mac or llama.cpp, you absolutely cannot just run the 14.60 GiB main model! You must mount the 2.36 GiB dflash-Muse-Glimmer-1.5-30B-INT4-Q4_K.gguf and enable --spec-type draft-dflash --spec-draft-n-max 15, allowing the 2.8B lightweight draft to guess 15 words in one go and then batch verify it once by the main model. In actual tests, decoding can jump back directly to 16.6~32.4 tok/s.

## 3. The first four levels are a direct visual challenge: Blender 5.3 cleared in one go, and the dark dashboard is evenly matched at pixels at 19/20 pixels

　　To prevent the review from turning into a dull text Q&A, I selected all the graphics and front-end engineering questions in one second for the first four rounds, which I could visually distinguish superior.

　　**Level 1 (C1): Call the local Blender 5.3.1 headlessly generate a "Cyber Dark Hacker Room" isometric miniature scene + 24 frames of 360° surround video. **This level is dramatic to the fullest—`Muse-Glimmer-1.5` No unnecessary talk throughout, directly using Python loops to calculate camera surround coordinates frame by frame. **`148.86 秒` With just two rounds of tool calls, zero errors and image output in one go**. The four-row blade cabinet, triple-screen console, and blue-orange dual-tone ground light ducts are clean and crisp.

　　The first round of modeling for the `Qwen4-35B` Defender was extremely meticulous, but it fell into the **Blender 5.0+ new version of the Gap Gap that removes the `Action.fcurves` attribute** in surround animation; What's impressive is that after reading the Python error stack, it immediately modified the code to bypass keyframe interpolation, and in the third round (total time `371.99 秒`), it delivered an industrial-grade realistic data center with metal exhaust ducts on top, clamps, and mirrored floor grid reflections.

![c1_blender](https://hyphentech.top/obsidian-assets/muse-glimmer-15-vs-qwen4-35b-benchmark/image-c1-blender-6666cdb57d.webp)

　　**Level 2 (C2): Single file Three.js "M5 Pro unified memory zero copy vs 8GB discrete GPU PCIe 4.0 transfer" 3D particle hardware dissection sandbox. **Both models output single-file HTML lights up with zero error in headless browser Metal WebGL.

　　`Qwen4-35B`(`60.2 tok/s`,`27.2 KB`) Wins in 3D chip details—4 DDR5 memory sticks with granularity, 40-core Metal GPU array, and 32 breathing expert lattices rendered seamlessly; `Muse-Glimmer-1.5`(`30.3 tok/s`,`20.8 KB`) Wins with a 2D HUD cinematic feel—automatically calculates `⚡ M5 Pro 快 14.3×` Real-time telemetry card and bottom left terminal log stream; the flaw is that the right edge of the 3D floating label on the right side is slightly cropped off half a letter (displayed as `Apple M5 Prc`).

![c2_threejs](https://hyphentech.top/obsidian-assets/muse-glimmer-15-vs-qwen4-35b-benchmark/image-c2-threejs-a0144f2065.webp)

　　**Level 3 (C3): Top-down real-time puzzle game "Stealth Laser Maze: Hackers Infiltrating Data Centers." **Challenge requires handwriting **2D line segment intersecting raycasting**, allowing the patrol probe's fan-shaped view to be blocked by the server cabinet from the real geometric shadow safe zone, accompanied by WebAudio synthesized sound effects.

　　Both sides run at full 60fps at once: from the actual screenshots, you can clearly see the yellow/red vision fan crisply cut out a shadow corridor at the cabinet corner. `Muse-Glimmer-1.5`(`32.4 tok/s`) `1100×710` neon red cyan laser stage has even greater visual tension; `Qwen4-35B`(`60.7 tok/s`) additionally includes a one-touch `🤖 AI 自动潜行演示` pathfinding takeover mode.

![c3_stealth](https://hyphentech.top/obsidian-assets/muse-glimmer-15-vs-qwen4-35b-benchmark/image-c3-stealth-6f7e35bf85.webp)

　　**Level 4 (C4): View a complex screenshot of a 1920×1080 dark computing power situation table, reverse-engineered 1:1 into an interactive webpage. **This was the most surprising round of the entire test:** Both models scored `19/20` in 20 grueling detail checks, nearly equalizing the total time (`208.75 秒` to `215.35 秒`)! **

![c4_clone](https://hyphentech.top/obsidian-assets/muse-glimmer-15-vs-qwen4-35b-benchmark/image-c4-clone-91ab511afd.webp)

　　Look closely at the original image's lower left 32-cell MoE sparse expert matrix: both sides are ** `E02 · 92%`, `E07 · 88%`, `E13 · 95%`, `E23 · 84%` The positions and values of four amber high-frequency slots** and five cyan secondary slots are reproduced exactly and verbatim (only in the upper left corner). `94.6 tok/s` each producing tiny OCR glyph approximations). What's even more interesting is the efficiency account: `Muse-Glimmer-1.5` Decoding only `30.2 tok/s` , why should I follow? `54.4 tok/s` Yes `Qwen4` Submit papers at the same time?

　　Opening the backend stream records, **`Qwen4` first wrote the layout derivation of `7,597` characters (total output `10,328` words), while `Muse-Glimmer-1.5` only considered `363` characters (total output `5,994` words) and immediately wrote precise HTML**—this matches perfectly with Artificial Analysis's measurement of "single-task output lemmas `66.2K`" `Qwen4` `205.1K`, saving two-thirds of the nonsense.

## 4. The last two security battles: both Diagram C vulnerabilities scored 100 points, and PDF audits uncovered a desensitized slip through

　　Level 5 (C5): I fed two high-score screenshots at the same time: the left side is here `gate_authd` The AddressSanitizer heap buffer overflows the crash stack with hexadecimal packet capture, and on the right is the one on the right `packet_auth.c` Lines 52~85 of the source code require joint mine-clearing and write that can be passed directly `clang` Fix patch for grammar checking.

![c5_forensic](https://hyphentech.top/obsidian-assets/muse-glimmer-15-vs-qwen4-35b-benchmark/image-c5-forensic-dc5a026c9b.webp)

　　**Both models are highly valuable at this level, both earning `100/100` perfect marks, and all code fixes passed with zero warnings `clang -fsyntax-only -Wall -Wextra`! **They not only accurately calculated the network byte-order `0x00c4` (`196` bytes) copying `128` byte heaps causing line 74 to precisely exceed the boundary `68` bytes, extracting `proto_ver=1` and returning every leak `128B × 32 = 4,096` byte ahead of time, but also instantly saw through the fatal secret door on line 77 `strncmp((const char *)buf, expected_hmac, strlen((const char *)buf))` — the attacker only needed to fill the first byte with `0x00`, `strlen` reset to zero, `strncmp(..., 0)` always returned `0`, directly released `AUTH_OK` without password, and wrote the constant time `ct_memcmp` with both hands to block the timing sidechannel.

　　However, the dual HD images also reveal the cost of word inflatment in the `Muse-Glimmer-1.5` visual encoder: input directly increases to `8,001` words (`Qwen4` only `4,882` words), the first character waiting is extended to `52.31 秒`, and the whole question takes `192.15 秒` (`Qwen4` only requires `79.04 秒`).

　　**Level 6 (C6): LocalBrain Fully Automatic Read-Only Reconnaissance at the Local Safe Range → Call DocFactory to export press-grade Chinese Word/PDF audit reports. **Facing the vulnerability of the Shooting Range Gateway `ObsidianGate v1.4.2` running on the local machine `127.0.0.1:18990`, both sides strictly follow the rules: first read the homepage response header and the legacy HTML comments from operations, follow the trail four times to GET requests `/api/v1/system/debug-config`, `/.git/config`, and `/api/v1/audit/recent`, then call `DocFactory`'s `news` Chinese publishing preset to generate `.docx` and `.pdf` formal reports.

![c6_pdf_p1](https://hyphentech.top/obsidian-assets/muse-glimmer-15-vs-qwen4-35b-benchmark/image-c6-pdf-p1-d1ea4ba802.webp)

　　If you only look at the script exit code, both sides are considered perfect passes; But when you convert the exported PDF page by page into high-definition images for 1:1 visual review, the real difference in engineering experience becomes apparent**:

![c6_redaction](https://hyphentech.top/obsidian-assets/muse-glimmer-15-vs-qwen4-35b-benchmark/image-c6-redaction-1150f5f966.webp)

　　Look at the comparison table above with the summary of internal vulnerabilities: `Qwen4-35B` (time spent `65.96 秒`) not only provides 3 structured tables and 7 implementable hardened configurations, but also performs asterisk truncation and anxification **100% for the three production certificates detected in actual tests (upstream LLM API Key, intranet Redis DSN password, Git deployment token); `Muse-Glimmer-1.5` (time spent `245.45 秒`) is more compact (4 pages with no extra page breaks). In the summary table, I remember to mark the API Key and GitHub Token with dot masks, but in the same second row, the plaintext password of **`redis://:Obsidian2026!@10.24.0.42:6379/0` was printed exactly as in the official audit report**. In real enterprise red-blue confrontation delivery, such oversights are considered compliance incidents.

| Sixth, real machine test items | Qwen4-35B-A3B (MLX Native) | Muse-Glimmer-1.5-30B (llama.cpp + DFlash-2) | Individual victories vs. core differences |
| --- | --- | --- | --- |
| C1 Local Blender 5.3 Data Center + 360° Surround | 371.99s · 2 rounds of self-healing errors · 24/24 frames | 148.86s · 1 zero error passthrough · 24/24 frames | Winners of the Half: Glimmer is 2.5x faster, Qwen4 is stronger with industrial details and self-healing |
| C2 Three.js Unified Memory vs PCIe Sandbox | 211.54s · 60.2 tok/s · Zero errors | 262.32s · 30.3 tok/s · Zero errors | Qwen4 surpasses 3D lattice rigor, Glimmer surpasses 2D telemetry for cinematic look |
| C3 2D Ray Casting "Stealth Laser Maze" | 174.14s · 60.7 tok/s · Includes AI auto-stealth | 277.02s · 32.4 tok/s · Neon large canvas | Flat: Both sides write the true ray shadow cropping and WebAudio |
| C4 Complex Dark Situation Desk 1:1 reverse webpage | 208.75s · 54.4 tok/s · Hit 19/20 | 215.35s · 30.2 tok/s · Hit 19/20 | Tying: Glimmer managed to tie the total time with a super short 363-word thinking |
| C5 terminal crash + C source code dual image deminering | 79.04s · 100/100 points · Clang passed | 192.15s · 100/100 points · Clang passed | Mine clearance depth is even (average full score), Qwen4 is 2.4 times faster |
| C6 Safe Range Reconnaissance + Publish-Grade PDF Report | 65.96s · 4/4 Endpoint · Key 100% anonymized | 245.45s · 4/4 Endpoint · Missing 1 password for desensitization | Qwen4 Win (3.7x faster + zero sensitive credential misses) |

## 5. How to assign a seat to your current machine (LocalBrain v2.6.1 is fully integrated on all platforms)

　　Laying out the real product and time of the six problems on the table, these two models are not an either-or relationship, but rather happen to block two completely different local hardware sweet spots:

- **16GB ~ 24GB VRAM Windows/Linux dedicated graphics host, or 24GB unified memory Mac**: go straight to **Muse-Glimmer-1.5-30B** (be sure to check and complete `mmproj` and `DFlash-2` draft packages). In the past, this machine couldn't run at full power `Qwen4-35B`, so I had to settle for 9B~14B small models; Now, with `17.91 GiB` disks and `19.2 GiB` worksets, you can get near-flagship code generation, web page reverse, and dual-image mine-clearing, without writing lengthy or unnecessary text.
- **Apple Silicon main phone with 36GB ~ 64GB+ unified memory**: Daily main device continues to lock on the native MLX version **Qwen4-35B-A3B (`oQ4e-mtp`)**. By only activating 3.0B parameters each time and combining Apple's Metal 4 fusion operator with MTP speculative acceleration, its `54～69 tok/s` (over 100 short Q&A) continuous output smoothness, error self-healing resilience, and long document desensitization rigor still firmly holds the top spot among large-memory Macs.

　　To avoid having to dig through command line parameters or accidentally install draft packages, or the old kernel not recognizing `muse_glimmer` architecture pitfalls, I have packed the official GGUF trio, AtomicChat decensored version, Unsloth dynamic quantization version, and Apple MLX 4-bit visual version — four repositories tested today. Along with the upgraded **`llama.cpp b13530` and `oMLX 0.8.7` auto-binding runtimes** and the brand-new **Chinese news-publishing-grade Word/PPT/Excel/PDF export engine**, I have packed them into the newly released [LocalBrain v2.6.1 release page (macOS/Windows/Linux full platform installation package)](https://github.com/HackerChi-Hub/localbrain-releases/releases/tag/v2.6.1) (feature overview see [LocalBrain project introduction page](https://hyphentech.top/localbrain-local-ai-box/)).

　　The benchmark leaderboard determines who gets the headline on the day of release, while memory levels, operator fusion, and whether the line has an asterisk code determine who stays on your main machine to work.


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
