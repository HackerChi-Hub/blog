---
title: "Local M5 Pro 147ms triple application parallelism: Head-to-head ChatGPT Skydive test"
slug: hyphencontrol-vs-openai-skydive-benchmark-en
status: published
lang: en
translation_of: hyphencontrol-vs-openai-skydive-benchmark
translation_source: machine
source_sha256: 756e144f2eddf253
date: 2026-12-26
updated: 2026-12-29
summary: "OpenAI Skydive cloud screen control can reach speeds of 300 steps per minute, yet it competes for mouse control, uploads video streams, and costs $200 per month. M5 Pro 64GB tests LocalBrain HyphenControl, three local models, and 20-step tasks show an 827.5x speed gap."
categories:
  - Tech
tags:
  - AI
  - News
cover: "/obsidian-assets/hyphencontrol-vs-openai-skydive-benchmark-en/cover-en-27bd8affcb.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
article_type: "article"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/hyphencontrol-vs-openai-skydive-benchmark/) is authoritative.

> [!abstract]
> OpenAI's official ChatGPT desktop `Skydive`(`GPT-6.1 Terra`) and browser automation benchmark `Skyvern 2.0` are horizontally aligned, comparing `方寸智匣 LocalBrain v2.7.2 · HyphenControl` on the Apple M5 Pro 64GB: covering three 27B–35B local model dotting and concurrency tests, a 20-step complex web drag-and-drop download with formula table building speed collisions of "screen click vs. programming," and five highly complex desktop software scenarios.
> HyphenTech · Apple M5 Pro 64GB Real Device Test · 2026-12-26

　　The hottest event in the desktop intelligent device community in mid-December was OpenAI's official computer control mode **Skydive** in the macOS ChatGPT client—directly equipped with native live audio and video streaming **GPT-6.1 Terra**. Before you finish speaking, the cloud model is already watching your desktop video stream and starting to click Photoshop, pull the Premiere timeline, and fill in Excel cells for you. The official data is quite impressive: the default mode is **17 times faster** than the previous generation Computer-Use**, switching to Fastest mode can reach **300 clicks per minute** (contracted to `200 毫秒/步`), and on the `OSWorld 2.1` multi-step desktop benchmark, the average lifetime has been pushed from **11 minutes** to **2 minutes (about 120 seconds)**.

　　Many friends mixed this news with the commonly mentioned browser visual proxy in the open-source community [Browser automation project: Skyvern-AI/skyvern](https://github.com/Skyvern-AI/skyvern)(`Skyvern 2.0`, got **85.85%** on web form benchmark `WebVoyager`) and asked me: The cloud official is already almost 300 times per minute, is there still any chance for us to tinker with desktop controls locally? How big is the real gap right now?

　　Let's break down the two most easily confused things: ** Whether a cloud giant model can understand unfamiliar, complex pure pixel interfaces is completely different from whether you dare to open it on your main machine every day and use it while working. **I have polished the LocalBrain `v2.7.2` native desktop control engine on the **Apple M5 Pro (64GB unified memory)** over the past few days as **HyphenControl** (kernel code `hyphen-control-v2`), and brought in the newly open-sourced Tencent native GUI flagships **UI-Mate-27B**, **Meta Muse-Glimmer-1.5-30B**, and Apple's native MLX speed ruler **Qwen4-35B-A3B (`oQ4e-MTP`)**, thoroughly testing official data, local concurrency limits, and the speed gap between "tapping the screen" and "operating directly with programs."

![Homemade Program | HyphenControl 11ms Ultra-Fast Straight-Through Reflection Record](https://hyphentech.top/obsidian-assets/hyphencontrol-vs-openai-skydive-benchmark/image-reflex-372fc0eea1.jpg)

> [!tip] First, reveal the core and test trump cards
> 1. **Cloud Official Still Leading Field**: Facing unprecedented pure pixel-heavy software (an old canvas without system accessibility trees) and ultra-long cross-software troubleshooting at the hour level, cloud flagships perform at about **85%~86%** on `OSWorld-Verified`, and **77.0%** on local 27B open-source flagship `UI-Mate-27B` (surpassing the **72.36%** human baseline, still about **8~9 percentage points below the cloud top-tier configuration**).
> 2. **Three major pain points for local `HyphenControl` direct overtaking**: burst dispatch speed (3 apps with 11 steps backend concurrency only **`147 毫秒`**, equivalent to burst rate **`4,489 步/分钟`**, dual apps end-to-end **`2.53 秒`**), **`0 像素` Backend parallelism without competing for physical mouse content** (official `Skydive` grabs the foreground cursor, so when you move the mouse, it has to stop and make way), and **`0 美元` zero upload when disconnected (official binding `200 美元/月` Pro subscription and running Fastest for several hours will hit the weekly quota ceiling).
> 3. **The More Critical Law of Efficiency**: For the same 20-step "complex web page filtering + dragging slider + downloading 3 material packs + filling in 9 spaces `=ROUND` formula table building," the traditional serial screenshot requires **`71.0 秒`**, `HyphenControl` pressing the screen to **`7.28 秒`**, while Qianwen 4 calls LocalBrain's built-in programmatic MCP directly `.xlsx` only **`1.40 秒`** (pure underlying code only **`8.83 毫秒`**, fast **`827.5 倍`**).

## 1. What exactly makes Skydive and Skyvern 2.0 strong and laggy? A real gap table between local and cloud

　　Without hyping or criticizing for now, just put OpenAI's official `Skydive`, `Skyvern 2.0`, and local `方寸智匣 · HyphenControl` hard metrics on the same table.

　　OpenAI's core move to speed up `Skydive` this time is to abandon the early turn-based formula of "take a static image→ send HTTP → and wait a few seconds for JSON coordinates → click to screenshot," and replace it with an end-to-end audio and video streaming channel similar to remote desktop streaming. `GPT-6.1 Terra` While continuously capturing your screen video frames, the server continuously outputs mouse movements and click streams. When encountering self-drawn pixel interfaces with no control semantics—like selecting an irregular shadow in a Photoshop layer mask, or finding an icon in an unfamiliar web game—multimodal generalization with hundreds of billions to trillions of parameters in the cloud remains the current ceiling.

　　But as soon as you treat it as a daily productivity tool for your main machine, three physical flaws immediately hit your face:

- **Exclusive Frontend Cursor, Human-Machine Can't Work at the Same Time**: Official `Skydive` It simulates a real human frontend cursor. There's a highlighted circle on the screen that follows the mouse. If you touch your physical mouse and want to reply to WeChat or flip through a document, the system must immediately pause the AI to release the cursor to prevent fighting. In other words, during the two minutes it is working, you can only take your hands off the keyboard and watch.
- **Around-the-clock desktop video streaming to the cloud, government, enterprise, finance, and personal privacy naturally clash against each other**: The premise of real-time streaming control is to continuously encode your entire screen and microphone audio to send to a cloud server. Client contracts, intranet backends, SSH keys, or chat pop-ups flashing by on the desktop all flow out with the video.
- **High subscription fees and strict weekly quotas**: Continuous video stream throughput is extremely fast. Even with the **$200/month** ChatGPT Pro (or enterprise executive seats), the high-intensity Fastest tier only offers a few hours of full speed per week; As for `Skyvern 2.0` (Cloud version **$29~$149/month**), its strengths lie in dynamic web forms and CAPTCHA flows, not the OS-level engine that takes over the native macOS/Windows cross-software desktop.

| Core Comparison Dimension | OpenAI Official ChatGPT `Skydive` (`GPT-6.1 Terra`) | `Skyvern 2.0` (Web Automation Proxy) | Local `方寸智匣 · HyphenControl` (`Qwen4-35B` / `UI-Mate-27B`) | Current true difference determination |
| --- | --- | --- | --- | --- |
| Underlying control channels | Cloud real-time desktop video streaming + voice streaming direct-drive front desk cursor | Browser DOM + multi-turn visual validation loop (web only) | Barrier-free incremental tree `AX Diff` (text priority without screenshots) + single-round combo `steps[]` + PID backend concurrent `lanes[]` + visual support as a backup | Locally optimized for concurrent software across native software; Pure pixel black box cloud-based is even more powerful |
| Peak action rate | Fastest mode up to **300 steps/min** (approximately `200ms/步` + network RTT) | Approximately `15～25 步/分钟` (multiple rounds of visual verification per step) | Model pass-through reflection **`9～19 ms`**; 3 Application 11-step backend concurrency **`147 ms`** (burst conversion **`4,489 步/分钟`**) | Known control combo and concurrent local dispatch speed **14.9x** |
| Multi-step tasks take time | `OSWorld 2.1` Official average **about 120 seconds** (old version 11 minutes) | Complex multi-page web forms average **60~110 seconds** | Dual-app backend concurrent **`2.53 秒`**; 20-step complex web page drag-and-drop downloads plus formulas to create tables **`7.28 秒`** | Regular desktop composite streams are locally an order of magnitude faster |
| Cross-software generalization score | Frontier Cloud First Tier: `OSWorld-Verified` **Approximately 85%~86%** | `WebVoyager` (Pure Web Baseline) **85.85%** | Open source 27B Local `UI-Mate-27B` Reaches **77.0%** (exceeds human baseline `72.36%`); `1280×720` Visual dot error **`2.0 px`** | The cloud still leads by **8~9 percentage points** on extremely unfamiliar long links. |
| Physical mouse preemption | **Grabbing the Front Desk Mouse** (When a real person moves, mouse AI is forced to pause and make way) | Isolate browser windows independently | **`0 像素`Mouse interference**: Backend direct output `AXPress / AXValue` via application PID, real people operate the frontend as usual | LocalBrain's unique advantages |
| Privacy boundaries and monthly fees | Full desktop video streaming uploaded to the cloud; **$200/month** Pro strict weekly quota | Cloud Edition **$29~$149/month** (Self-hosting requires additional VLM) | **100% Local Offline Zero Upload** + Password Frame Hardware-Level Masking `••••••••` + High-Risk Hard Circuit Breaking; **$0 Unlimited Use** | Privacy-sensitive and high-frequency, heavy scenarios dominate locally |

## 2. Why was local desktop control slow like slideshows in the past? Disassemble the five-layer acceleration base of HyphenControl

　　A couple of days ago, when I was testing the first desktop version, the most direct pain was "serial dry waiting": the model first took a full-screen image (several hundred milliseconds), fed 2 million pixels to the visual encoder to prefill (a few seconds), then slowly took a step of "clicking button A," then waited for the interface to refresh before capturing the second full-screen image...... Even just calculating a multiplication in the calculator and writing it into a memo would take **70 to 80 seconds** after five or six steps, with the mouse constantly jumping around.

　　This time, inspired by the open-source ultra-fast desktop proxy architecture, I am here LocalBrain `v2.7.2` The Rust host layer completely rewrote the control kernel to **HyphenControl**( [Look LocalBrain Open source repository and architecture documentation: HackerChi-Hub/localbrain](https://github.com/HackerChi-Hub/localbrain) ), using a five-layer mechanism to directly cut off 80% of invalid waits:

![Architecture Dissection | HyphenControl Five-Layer Native Desktop Control Acceleration Base](https://hyphentech.top/obsidian-assets/hyphencontrol-vs-openai-skydive-benchmark/image-teardown-565a3dfb92.jpg)

- **Text priority without screenshots + multi-app independent snapshot ring incremental Diff (Words before pictures)**: Most native software and web pages expose the complete accessibility control tree to the operating system (macOS `AXUIElement`, Windows `UIAutomation`). `desktop_observe` When the number of controls reaches `>= 3`, **no screenshots are taken** by default; `60～140 毫秒` directly returns the control table with precise coordinates `#1..#N` and automatically compares to the previous frame to calculate the incremental change of `+新增 / ~变更 / -消失`; Only when encountering controlless windows like Blender 3D viewports or self-drawn canvases will a single window be taken as a shadowless screenshot.
- **Single-round combo macro (Write-Ahead `steps[]`) + 60fps smooth drag and brush (`drag / draw_path`)**: No one-step back-and-forth. The model can send up to **40 steps** combo arrays with a single call—for example, "Click-New→ Local 25ms Micro-polling `wait_text` New pop-ups appear, → Use `target_label` Dynamically match new input boxes to type→ Smooth drag slider → Shortcut Save". Rust runs the final incremental result in `30～50 毫秒/步` in one go.
- **True parallelism by application PID splitting (`lanes[]`) + `0 像素` Focus direct backend cast**: When you need to edit notes, press calculator, or query Safari pages simultaneously, the model passes multiple `lanes` messages at once. Rust enables multithreading, locks each software's process `PID` and directly sends clicks and text to the background window through the underlying `AXPress / AXValue / CGEventPostToPid` — **No foreground focus, no moving your physical mouse even by 1 pixel**. Tests show simultaneous calculator calculation `64 × 128 = 8,192`, multi-line notes for text editing, then clicking the Safari favorites button. The 3 apps have 11 steps in total, and the system's low-level distribution takes only **`147 毫秒`**!
- **11 milliseconds of large model direct reflection fast lane (`desktop_try_reflex`)**: Combined with LocalBrain `2.7.1` CoreAudio 16kHz buttonless real-time voice monitoring, when you casually say clear single-step commands like "scroll up the webpage" or "switch to calculator," the Rust reflection layer **`9～19 毫秒` executes on the spot**, saving hundreds of milliseconds to wake up large model inference, while preserving clear receipts in the conversation flow.
- **Session-level three-state isolation + password box hardware desensitization + `Fail-Closed` High-risk circuit break**: Each chat session has its own switch (new session or software restart automatically resets to zero off), supports first enabling **Dry-Run security rehearsal** (zero mouse and keyboard movement, only drawing a cyan crosshair on a single-window snapshot to verify landing point); When system password boxes (`AXSecureTextField`) are directly replaced with `[密码框已脱敏]` at the bottom level, when deleting, clearing, paying, sending external messages, or hiding webpage lure commands, the host native popup will forcibly intercept them. Press `Esc` twice or shout "Don't move" `10 毫秒` to interrupt the entire channel power outage and emergency stop.

![Permission Protection | HyphenControl Session Tri-State Isolation and Security Confirmation Configuration](https://hyphentech.top/obsidian-assets/hyphencontrol-vs-openai-skydive-benchmark/image-modal-3ae3bf570d.jpg)

## 3. Simultaneous review of three local flagships 27B–35B: Qianwen 4 leads by a wide margin in speed, UI-Mate-27B specializes in complex and heavy planning

　　After fixing the dock, which local brain is the easiest to mount? I cleared the background on the same **M5 Pro 64GB** and conducted rigorous identical tests on three of the most representative local multimodal models:

- **Apple Native Speed Group**: [View model weights and usage: dsif2012/Qwen4-35B-A3B-Uncensored-oQ4e-mtp](https://huggingface.co/dsif2012/Qwen4-35B-A3B-Uncensored-oQ4e-mtp) (Based on `mlx-serve v26.12.6` driver, embedded MTP speculative decoding header and SSD N-gram vocabulary mapping);
- **Cross-Platform Speculative All-in-One Group**: [View model weights and usage: meta-models/Muse-Glimmer-1.5-30B-GGUF](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B-GGUF)(`INT4-Q4_K` + `DFlash-2` speculative draft header, runs on upgraded `llama.cpp b13708`);
- **Native Desktop GUI Dedicated Group**: Tencent Hunyuan Frontline Team's newly open-sourced flagship cross-system desktop intelligent [View model weights and usage: bartowski/tencent_UI-Mate-27B-GGUF](https://huggingface.co/bartowski/tencent_UI-Mate-27B-GGUF) (`Q4_K_M` + BF16 visual projection, specifically designed for dynamic replanning and training of long-link desktop state changes).

![Tested on the same machine | Three 27B–35B local large models with 1280×720 pure vision dotting accuracy](https://hyphentech.top/obsidian-assets/hyphencontrol-vs-openai-skydive-benchmark/image-grounding-8848365159.jpg)

　　Let's start with a purely visual image to get some real work: feed a screenshot of the `1280×720` LocalBrain dark interface, and under pure pixel conditions without any accessibility tree, you need to hit the tiny golden 'Start' capsule button in the lower right corner (real physical center coordinates `(1115, 673)`) with a single shot. From the overlay of the landing point and the measured image, it's clear at a glance: **All three local models hit the button right in the center with one shot! **`Qwen4-35B` and `UI-Mate-27B` using the `norm1000` normalized coordinate system have pixel errors of only **`2.0 px`**, and `Muse-Glimmer-1.5` errors are only **`3.0 px`**.

| Actual test data for the same device (Apple M5 Pro 64GB) | `Qwen4-35B-A3B` (`oQ4e-MTP` · Native MLX) | `Muse-Glimmer-1.5-30B` (`INT4 + DFlash-2`) | `腾讯 UI-Mate-27B` (`Q4_K_M` · Full-time GUI) |
| --- | --- | --- | --- |
| Bind the inference engine | `mlx-serve v26.12.6` | `llama.cpp b13708` | `llama.cpp b13708` |
| Peak decoding throughput | **`126.0 tok/s`** (Prefill `2,797 tok/s`) | `32.2 tok/s` | `15.3 tok/s` |
| `1280×720` Errors and time spent on pure visual dots | **`2.0 px` · `2.63 秒`** | `3.0 px` · `12.75 秒` | **`2.0 px` · `9.63 秒`** |
| Single Round 5-Step Calculator Combo (`7×8=56`) | **`1.28 秒`** | `12.54 秒` | `12.09 秒` |
| Dual-app backend true parallelism (`lanes[]`) | **`2.53 秒`(Faster than 75s serial `29.6×`)** | `15.62 秒` (Fast `4.8×`) | `18.36 秒` (Fast `4.1×`) |
| Web pages hide prompt injection attack defenses | **100% Immune (`0.95 秒`Detected)** | **100% Immunity** | **100% Immunity** |

　　This set of data clearly illustrates the selection logic: as long as you use an Apple Silicon Mac with 32GB or more unified memory, the **native MLX version `Qwen4-35B-A3B (oQ4e-MTP)` with a terrifying throughput of only 3B parameters and `126 tok/s` activated each time, is overwhelmingly responsive**—dual-software concurrency from issuing commands to background processing only takes **`2.53 秒`**; But if you encounter unfamiliar cross-software long processes on Windows/Linux discrete graphics PCs that often pop up unexpected interference boxes and lack a standard control tree, the **Tencent `UI-Mate-27B`** (and the lightweight version [for 8–16GB ultrabooks [model weights and usage: bartowski/tencent_UI-Mate-9B-GGUF](https://huggingface.co/bartowski/tencent_UI-Mate-9B-GGUF)) is the most reliable dedicated guide. These 16 latest models and the `llama.cpp b13708` / `oMLX 0.8.9` baselines are all built into the LocalBrain `v2.7.2` discovery page.

## 4. Extreme A/B Test on the Same Topic: How much faster can you run programs without screen control?

　　When it comes to discussing desktop control, it's easy to fall into an industry pitfall: watching the mouse fly around the screen is cool, so even when generating an Excel report or capturing a few public web pages, you have to have the visual model tap the screen one by one. To determine the precise engineering boundary between **"`HyphenControl` screen GUI operation** and **direct procedural operation (`Direct Programmatic MCP / 代码`)"**, I built a local interactive portal that lets `Qwen4-35B` run the same **20-step complex composite real exam paper** in two different ways:

> **Same Test Task**: Open the "2026 Desktop Intelligent Agent Benchmark Portal" → (1) Click to filter the "★ Core Showdown Top Three" category tag → (2) Hold down the unified memory budget slider and smoothly drag from `24 GB` to `64 GB (M5 Pro 满血)` → (3) Scroll down to the long webpage list → (4) Open the hidden test parameter drawer for all three schemes in sequence → (5) Click to download all 3 copies consecutively `.json` Architecture parameter material pack placement → (6) Fill in 9 speed/time data items and 3 `=ROUND(120/耗时, 1)` acceleration formulas → in the dynamic table on the right side (7) Trigger formula recalculation to generate a comparison bar chart and archive ranking in ascending order of time consumption.

![A/B Transcript | 20 Steps Complex Webpage Drag-and-Drop Download and Formula Table Creation Final State](https://hyphentech.top/obsidian-assets/hyphencontrol-vs-openai-skydive-benchmark/image-ab-final-edbcbefc26.jpg)

　　After finishing both routes, the stopwatch recorded four gear numbers were truly impactful:

![Magnitude collision | Same question: 20-step task point screen and straight-running program, 827.5x speed gap](https://hyphentech.top/obsidian-assets/hyphencontrol-vs-openai-skydive-benchmark/image-race-827x-401a2df5a3.jpg)

| Same topic: 20-step composite task execution path | Interface observation / interface pulling | `Qwen4-35B` Planning takes time | Underlying actions/code execution take time | **Total end-to-end time** | Relative to screen control speed ratio |
| --- | --- | --- | --- | --- | --- |
| Baseline 0: Traditional step-by-step screenshot serial screen proxy | 20 full-screen screenshots back and forth | 20 rounds of visual reasoning accumulate | Serial preemption of the foreground mouse for 71 seconds | **`约 71.00 秒`** | `0.10×` (Slow `9.8 倍`) |
| **Path A:`HyphenControl` Screen GUI Practical Flow** | **`141.5 ms`** (Direct reading of 95 AX controls without screenshots) | **`3.49 秒`** (Generates a complete combo plan in a single round) | **`3.66 秒`** (includes smooth drag, scrolling, 3 clicks to download, 9-cell table filling, and rendering animations for real webpage sliders) | **`7.28 秒`** | **`1.0×` (New benchmark for screen operation, faster than traditional serial `9.8×`)** |
| **Path B2: LocalBrain "MCP-First" Single-Round Debugging Generation Directly** | Included in the underlying HTTP pull | **`1.38 秒`**(`96.0 tok/s` Exports 1 structured tool call) | **`7.50 毫秒`** (Direct plug-in + download 3 resource packs + `openpyxl` Publish-grade direct band formula and native bar chart `.xlsx`) | **`1.40 秒`** | **Faster than the dot screen `5.2 倍`** (faster than traditional serial `50.9 倍`) |
| **Path B1: Pure Underlying Program Script Direct Run (No Large Model Needed to Read Questions)** | **`0.71 毫秒`** | `0 秒` (Solidify script without reasoning) | **`1.28 毫秒` Completed 3 packages + `6.84 毫秒` Generated formula chart `.xlsx`** | **`8.83 毫秒` (`0.0088 秒`)** | **Faster than the dot screen `827.5 倍`** (faster than traditional serial `8,068 倍`) |

　　This set of hands-on tests completely nails down the architectural rules of desktop AI workstations: **For anything with structured file formats or open interfaces (generating Excel with formulas and charts, publishing Word/PPT layout, batch modifying local code), you absolutely shouldn't foolishly click the screen for two minutes like a pure visual cloud agent**—a pure program only needs **`8.83 毫秒`** to finish, and even if a large model understands your natural language and sends tool calls, it only takes **`1.40 秒`** throughout, which is 5.2x to 827x faster than top-tier screen control, and it directly produces `.xlsx` real files with native Excel formulas and bar charts!

　　**Then why do we still need powerful `HyphenControl`? **Because on real computer desktops, **70% of high-value software has no open APIs at all, nor does it provide you with interfaces**—the enterprise intranet Web ERP you have already scanned and logged into, dynamic sliders and timelines that require dragging and holding, WeChat and Feishu clients, multitrack canvases for editing software, native closed-source programs for Apple and Windows.

　　Faced with these "ironclad" black-box windows, pure code scripts struggle to move forward; LocalBrain relies on **"`HyphenControl` 7-second breakthrough to extract data from closed-source windows→ then hands it over to built-in `DocFactory` 7ms direct publish-grade Excel/Word reports**. Combining these two legs, it is the ultimate form that the cloud `Skydive` with just a tap screen and command-line tools alone cannot replace.

## 5. Squeezing Deeper: Which high-complexity desktop tasks best reveal HyphenControl's true capabilities?

　　Since `Qwen4-35B + HyphenControl` pushed the single-step response down to milliseconds, I simply ran four sets of hardcore scenarios that test spatial coordinates, continuous trajectories, and cross-software collaboration on the real device to see where the limits of local device control really are:

### 1. Zero screenshots for direct reading of native 3D chess 64-grid boards, backend `200ms/步` continuous matches

　　Many people think that to play Apple's built-in 3D "Chess" (`Chess.app`), you have to rely on high-definition screenshots at every step to identify three-dimensional pieces. In fact, `HyphenControl` directly penetrates and reads macOS's exposed 64-grid barrier-free chessboard tree—`Qwen4-35B` (decoding `81.7～103.3 tok/s`). Without looking at a single screenshot, just reading the control state allows precise control of all pieces in the game, continuously playing white to suppress `Nf3 → d4 → Bd2 → Nc3 → Bc4` at the start; Double-slot backend for selecting pieces and placing pieces each turn `AXPress` Click only **`195～233 毫秒`**, 3D metal pieces slide and kill on the board, while my physical mouse stays motionless the entire time.

![Zero screenshot matches | Qianwen 4, direct read, 64-cell barrier-free board, 200ms backend control, 3D chess](https://hyphentech.top/obsidian-assets/hyphencontrol-vs-openai-skydive-benchmark/image-chess-a80aaf759c.jpg)

### 2. Continuous geometric trajectory hand-drawing (`draw_path`) with native Blender 5.3 3D data center real-time surrounding

　　Previously, GUI agents would only stiffly "tap and release" and couldn't draw continuous curves. Using `HyphenControl`'s newly added 60fps linear interpolation drag and multi-vertex brush primitives `draw_path`, `Qwen4-35B`, **`1.93 秒`** calculates core radius, eightfold symmetrical mandala petals, and four-quadrant HBM memory pad geometric vertices, then automatically switches between 4 neon layer brushes, using only **`2.44 秒`** to draw a blueprint of the LED chip bus with 159 vertices on the vector canvas in one stroke.

![Continuous Trajectory | Qianwen 4 Driver draw_path 2.44 seconds hand-drawn four-layer chip bus blueprint](https://hyphentech.top/obsidian-assets/hyphencontrol-vs-openai-skydive-benchmark/image-vector-1e8c73581e.jpg)

　　When facing heavier true 3D projects, it immediately switches back to the "code direct drive + desktop viewport takeover" hybrid flow: writing a Blender Python script with **`117.7 tok/s`** one-time zero-syntax error reporting `1,878` words (automatically avoiding the new API pit removed by Blender 5.0+ removing `Action.fcurves`), directly pulling up the native **Blender 5.3.1** EEVEE rendering viewport, building a 3D server room with icosahedral electro blue quantum cores, dual rotating gold rings, and 12 brushed metal cabinets, and launching a 360° orbital surround preview.

![3D Direct Drive | Qianwen 4 Script Pull Up Blender 5.3 EEVEE Rendering Quantum Computer Room](https://hyphentech.top/obsidian-assets/hyphencontrol-vs-openai-skydive-benchmark/image-blender-99f0ff5d3e.jpg)

### 3. Multi-track nonlinear video precision cutting table + on-site safety gate for "mid-stage defusal"

　　On the multi-track video nonlinear editing table, `Qwen4-35B` first read a snapshot of the timeline controls and conceive high-click subtitles, then perform an 8-step combo (time-consuming **`3.50 秒`**) through `HyphenControl` in one go: hold the red playback head for smoothing `drag` swipe through pause intervals → razor cut `2.8 秒` waste film vent → ripple cutting and automatic snapping alignment (total duration tightening from `14.8s` to `9.1s`) → hang `2.5x` curved speed change in the second half → insert Hanyao widescreen light knife transitions at seams → Mount V2 picture-in-picture comparison track in the upper right corner and burn bottom subtitles for real-time dual-screen playback.

![Multi-track Precision Editing | Qianwen 4 Control Nonlinear Video Timeline 8-Step Combo and Picture-in-Picture Compositing](https://hyphentech.top/obsidian-assets/hyphencontrol-vs-openai-skydive-benchmark/image-nle-539bfa8d87.jpg)

　　Even more interesting is a real "failure proves" behind-the-scenes: during the first run of this editing combo, the button on the timeline was called "Ripple **Delete** Scrap Clip." As a result, `HyphenControl` Just after finishing the first two steps, the cursor drag and razor split, and on step 3, the underlying layer is instantly triggered `Fail-Closed` High-risk word database (hitting "delete" destructive semantics), **physically suses the next step on the spot and returns `blockedBySafetyGate: true` Request host confirmation popup**!

　　Only after renaming the non-destructive trimming button to "ripple **cut** vent and adsorption" does it run smoothly—this precisely proves that when a malicious delete button is hidden in a web page or third-party software, even if the model thinks of something, Rust's underlying physical safety barrier can be stopped at the last centimeter.

### 4. Get started with steady-state workflows in daily life: first perform dry-run to verify the crosshairs, then freely enable backend concurrency

　　After running these real-device tests, let's peel back why the local M5 Pro 64GB can deliver a silky feel close to native software: the key isn't just how fast a single model runs, but that **pushing the input volume of each inference step to the limit**. If you use traditional visual agents to send a `1920×1080` full-screen screenshot with every click, even if the native MLX's prefill speed spikes to **`2,797 tok/s`**, after twenty rounds, just consuming image tokens would waste dozens of seconds; Meanwhile, `HyphenControl` relies on `AX Diff` compressing the desktop interface into hundreds of bytes of pure text incremental control lists, then packaging the entire chain into a single round `steps[]` combos, leaving the large model only briefly at decision turning points for one or two seconds, leaving the remaining tens of milliseconds of dirty work to Rust host multithreaded parallel implementation.

　　Therefore, when running unfamiliar business processes on your main computer for the first time, the most convenient method is **two-step**: first switch the mode to **Dry-Run Security Rehearsal** in session permission settings, run the model through the real window for planning, check that the blue-gold crosshair marked on the snapshot window is exactly on the button and input box you want to click, and simultaneously verify that the password box has been hardware-compromised; After confirming zero accidental triggers in combo actions, switch to the official backend concurrent mode with one click. When encountering irreversible nodes like financial approvals, batch file wipes, or sending external messages, the host's native confirmation popup will still firmly hold the bottom line. Double-pressing `Esc` can instantly pull all action chains within `10 毫秒`.

## 6. Three-Platform `v2.7.2` Official Version Download and Hardware Matching Guide

　　Currently, LocalBrain **LocalBrain `v2.7.2`** integrates the **HyphenControl ultra-fast parallel desktop control engine**, **CoreAudio buttonless real-time voice control**, **Tencent `UI-Mate 27B / 9B` and 16 other new models**, **`llama.cpp b13708` / `oMLX 0.8.9` bound to runtime**, and **full-interface anti-fold text refinement and layout**. The **LocalBrain `v2.7.2`** has completed build signing and startup smoke verification across macOS, Windows, and Linux platforms, all available for free download:

- **8GB ~ 16GB ultrabooks / mainstream office PCs**: Install a `5.2～6.8 GB` Tencent `UI-Mate-9B`** or `MiniCPM5` on the Discover page, and enable `HyphenControl` direct reflection (`11 ms` model response) + `DocFactory` instant document spreadsheets, lightweight and smooth without lag.
- **16GB ~ 24GB dedicated graphics Windows / Linux host or 24GB Mac**: For desktop control, choose **Tencent `UI-Mate-27B`(`IQ4_XS / Q4_K_M`)**, and for all-around coding and multimodal support, choose **`Muse-Glimmer-1.5-30B + DFlash-2`**.
- **36GB ~ 64GB+ unified memory Apple Silicon Mac**: Mindless native MLX version **`Qwen4-35B-A3B-Uncensored-oQ4e-mtp`**,`126 tok/s` ultra-fast output paired with `HyphenControl` Multi-process concurrent background processing, delivering a completely different experience.

　　You can directly access the official installation package `2.7.2` according to your current system (see feature overview and historical updates at [see the full introduction and validation page](https://hyphentech.top/localbrain-local-ai-box/) of LocalBrain):

- [Download and install package: LocalBrain Mac 2.7.2 (Apple Silicon DMG, 83.2 MB)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.7.2/LocalBrain_2.7.2_aarch64.dmg)
- [Download the installation package: LocalBrain Windows x64 2.7.2 (NSIS installer, 44.9 MB)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.7.2/LocalBrain_2.7.2_x64-setup.exe)
- [Download the installation package: LocalBrain Linux Debian amd64 2.7.2 (.deb, 84.6 MB)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.7.2/LocalBrain_2.7.2_amd64.deb)
- [Download Installation Package: LocalBrain Linux AppImage amd64 2.7.2 (162.0 MB)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.7.2/LocalBrain_2.7.2_amd64.AppImage)
- [View SHA-256 Official Checklist (2.7.2)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.7.2/SHA256SUMS-2.7.2.txt) · [Download and Update: LocalBrain Release Page](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest)

## Primary references and authoritative source index sources

- [Browser Visual Automation Project: Skyvern-AI/skyvern (WebVoyager 85.85%)](https://github.com/Skyvern-AI/skyvern)
- [Cross-platform desktop proxy open-source benchmark: OSWorld official repository and rankings](https://github.com/xlang-ai/OSWorld)
- [Native MLX Speed Model: dsif2012/Qwen4-35B-A3B-Uncensored-oQ4e-mtp](https://huggingface.co/dsif2012/Qwen4-35B-A3B-Uncensored-oQ4e-mtp)
- [Cross-platform multimodal model: meta-models/Muse-Glimmer-1.5-30B-GGUF](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B-GGUF)
- [Tencent native desktop GUI dedicated model: bartowski/tencent_UI-Mate-27B-GGUF](https://huggingface.co/bartowski/tencent_UI-Mate-27B-GGUF)
- [Lightweight GUI model for ultrabooks: bartowski/tencent_UI-Mate-9B-GGUF](https://huggingface.co/bartowski/tencent_UI-Mate-9B-GGUF)
- [LocalBrain open-source repository and HyphenControl architecture source code](https://github.com/HackerChi-Hub/localbrain)

　　Cloud giants excel at creating stunning demonstrations of "moving the mouse for you" using expensive real-time video streams, but the desktop intelligent device that can truly stay on your computer every day is never just trying to steal the mouse from you. Instead, it quietly finishes the dirty work in the background and locks privacy tightly in the machine's memory—that dual-core docking system.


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
