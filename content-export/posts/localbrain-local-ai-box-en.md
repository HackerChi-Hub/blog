---
title: "LocalBrain: a local AI workbench for Mac, Windows and Linux"
slug: localbrain-local-ai-box-en
status: published
lang: en
translation_of: localbrain-local-ai-box
date: 2026-09-28
updated: 2027-01-01
summary: "LocalBrain Mac 2.7.7 (Windows / Linux on 2.7.6) integrates the self-contained managed OXIL 0.3.13 + libmlx 0.33.0 Direct Metal 4 inference engine for Apple Silicon (M1–M5, macOS 15+): (1) adds TQ4 1M-token context, HYPIC NVMe incremental prefix stitching, HYPREX read-only MoE tiering, and Settings OXIL Runtime controls; (2) unlocks one-click zero-copy 'Start with OXIL' acceleration on installed Qwen4 / Mistral 5 / Muse-Glimmer / Gemma 4 / Inkling 2 weights (live-verified on M5 Pro 64 GB with Qwen4-35B-A3B-oQ4e-mtp: 15.70 s cold load, 21.76 GiB resident RAM, 70.6–73.65 tok/s Chinese decode, 172.4 ms Turn-2 cached TTFT); and (3) adds 4 OXIL leaderboard flagship packs (Swift-Qwen4 MLX 4bit, Qwen4 oQ2.5e-mtp, NemoChonk 95B OXIL FITQ-MTP, and Mistral 5 OXIL Lite) alongside the 2.7.6 flat stepped UI and 4 curated themes."
categories:
  - Resources
tags:
  - Tools
  - Development
cover: "/obsidian-assets/localbrain-local-ai-box-en/cover-en-ed022e67cb.jpg"
legacy_paths: []
---

## 2.7.7 (Apple Silicon Mac Release; Windows / Linux on 2.7.6) · Self-Contained OXIL 0.3.13 Direct Metal 4 Inference Engine, One-Click Zero-Copy Acceleration & 4 Leaderboard Flagship Models

- **Self-Contained Managed `OXIL 0.3.13 + libmlx 0.33.0` Direct Metal 4 Engine (Apple Silicon M1–M5, macOS 15+)**:
  - **Zero-Conflict Self-Contained Pairing**: Automatically downloads and SHA-256 verifies `oxil-v0.3.13-macos-arm64.tar.gz` paired with its isolated `mlx_metal 0.33.0` runtime library (`DYLD_LIBRARY_PATH`-scoped so system Homebrew or MLX venvs are untouched), unlocking Direct Metal 4 & M5 NAX matrix acceleration, `TQ4` 1M-token KV quantization, `HYPIC` NVMe incremental prefix caching, and `HYPREX` read-only MoE tiering (tunable under **Settings → OXIL Runtime Parameters**).
  - **One-Click Zero-Copy `Start with OXIL`**: Automatically detects existing compatible local `Qwen4 / Mistral 5 / Muse-Glimmer / Gemma 4 / Inkling 2` MLX/GGUF directories on Home and exposes a **`Start with OXIL`** action without re-downloading or copying weights.
  - **Live M5 Pro 64 GB Benchmark (Reusing Local `mlx-community/Qwen4-35B-A3B-oQ4e-mtp`)**: **`15.70 s`** cold load + Metal shader warmup, **`21.76 GiB`** resident physical RAM (`PLE mmap` offload + `TQ4` 1M context + lazy vision), **`70.6–73.65 tok/s`** Chinese decode with native `MTP k=1` (`77.8%` acceptance), and **`172.4 ms`** Turn-2 cached TTFT via `HYPIC`.
- **4 New Verified OXIL Leaderboard Flagship Packs**:
  - **Fast-Thinking Swift MLX 4-bit**: [Model weights & usage: ukisai/Swift-Qwen4-35B-A3B-MLX-4bit](https://huggingface.co/ukisai/Swift-Qwen4-35B-A3B-MLX-4bit) (`33.88 GB` download, `~21.3 GiB` resident, omitting the redundant GGUF projector).
  - **24 GB Unified-Memory Sweet Spot**: [Model weights & usage: mlx-community/Qwen4-35B-A3B-oQ2.5e-mtp](https://huggingface.co/mlx-community/Qwen4-35B-A3B-oQ2.5e-mtp) (`27.85 GB` download, `~14.5 GiB` resident).
  - **95B MoE Exclusive FITQ-MTP Pack**: [Model weights & usage: oxil-engine/NemoChonk-Nano-95B-A7B-OXIL-Q2.5-FITQ-MTP](https://huggingface.co/oxil-engine/NemoChonk-Nano-95B-A7B-OXIL-Q2.5-FITQ-MTP) (`37.57 GB`, plus `Q3-MTP` `47.43 GB` tier for 48–64 GB Macs).
  - **Lightweight Native OXIL Pack**: [Model weights & usage: oxil-engine/Mistral-5-OXIL-Lite](https://huggingface.co/oxil-engine/Mistral-5-OXIL-Lite) (`27.95 GB`, native OXIL pipeline).

Current signed installers and SHA-256 checksums across all three platforms (Apple Silicon Mac is live at `2.7.7`, locally installed and verified via `codesign --strict` and `/health`; Windows x64 and Linux amd64 continue on `2.7.6` because OXIL is Apple Silicon exclusive, with `latest-darwin-aarch64.json` serving `2.7.7` while `latest-windows-x86_64.json` and `latest-linux-x86_64.json` stay on `2.7.6`):

- **Apple Silicon Mac (`LocalBrain_2.7.7_aarch64.dmg`)**: `82,024,253` bytes (ad-hoc signed, not Apple-notarized), SHA-256: `666db7059ba0ef9b8a3da2cfee2fa930d0199290b987e08e28996d8195247318`
- **Windows x64 (`LocalBrain_2.7.6_x64-setup.exe`)**: `45,321,453` bytes (no Authenticode signature), SHA-256: `a0a873c6b435538203976c5f4fac37c3d6db01240ca06d733a8210f425804173`
- **Linux Debian amd64 (`LocalBrain_2.7.6_amd64.deb`)**: `125,241,562` bytes, SHA-256: `58c8a5f7d00584809e9ed354463e21db6751a5f7224e9b990a69a6de96206ae2`
- **Linux AppImage amd64 (`LocalBrain_2.7.6_amd64.AppImage`)**: `198,060,536` bytes, SHA-256: `589952b4bcd773e8ed6104e7c0c348d68727ba70adbbc7bdf1cadef591d10c7b`

[Download Installer: LocalBrain Mac 2.7.7 (Apple Silicon DMG)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.7.7/LocalBrain_2.7.7_aarch64.dmg) · [Download Installer: LocalBrain Windows x64 2.7.6 (NSIS Setup)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.7.6/LocalBrain_2.7.6_x64-setup.exe) · [Download Installer: LocalBrain Linux Debian amd64 2.7.6 (.deb)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.7.6/LocalBrain_2.7.6_amd64.deb) · [Download Installer: LocalBrain Linux AppImage amd64 2.7.6](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.7.6/LocalBrain_2.7.6_amd64.AppImage) · [View 2.7.6 Unified SHA-256 Checksums](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.7.6/SHA256SUMS-2.7.6.txt) · [Downloads & Updates: LocalBrain Releases](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest)

## 2.7.6 (Mac / Windows / Linux Unified Release) · ChatGPT / Claude-Style Flat Stepped-Hierarchy UI Framework, 4 Curated Themes (Including Retro Geek Green), Full Runtime Upgrades & 7 Dec-2026 Frontier Models

- **ChatGPT / Claude-Style Flat, Non-Protruding Stepped-Hierarchy UI Framework**:
  - **Two-Tone Flat Canvas & Zero Heavy Dark Shadows**: Gives the left sidebar a subtle dedicated rail surface (`bg-bg-sidebar`) cleanly separated from the main canvas; removes all heavy `0 8px 24px` black floating card shadows and button glows in favor of crisp flat surfaces with `1px` borders.
  - **Borderless Stepped-Gradient Navigation**: Primary sidebar items, Settings category tabs, and chat session lists eliminate isolated bright outline boxes in favor of a calm flat gradient (`transparent idle → subtle hover → soft flat active surface` with bold foreground text and icon-only accent).
  - **Unified Embedded Segmented Tab Tracks App-Wide**: Discover (`All / Installed / Tasks / Cache`), Runtime Center filters, Network Security, Personal Device Check, Knowledge cards, and Chat settings/workbench drawers all group sibling tabs inside one cohesive recessed track (`canvas → track → flat active surface`).
- **4 Curated Themes (`2×2` Grid, `Pure Light` Default) & Cross-Platform Typography**:
  - Consolidates appearance presets into 4 focused themes: **`Pure Light`** (default crisp light), **`Pure Dark`** (neutral charcoal dark), **`Dark Hacker`** (deep cobalt `#070E1C` + electric ice-cyan `#38BDF8`), and **`Retro Geek`** (classic CRT dark green `#0A110C` + phosphor green `#4ADE80`), all automatically verified for WCAG AA/AAA text/button contrast and OKLab separation with seamless legacy-theme migration; pairs with Apple `SF Pro / PingFang SC`, Windows `Segoe UI Variable / Microsoft YaHei`, and open-source `Inter / Noto Sans CJK SC` font stacks.
- **DocFactory Cyber Defaults, Managed Runtime Upgrades & 7 Frontier Models (Carrying `2.7.4 / 2.7.5` Baselines)**:
  - Built-in DocFactory ships with the **`cyber_hacker`** default PPTX theme, dark-hacker HTML reports (auto-switching to ink-saving light paper on `@media print`), and cobalt XLSX/DOCX presets.
  - Managed runtimes run at **`llama.cpp b13813`**, **`Splash 1.9.3`**, **`Sushi 1.11.2`**, **`PrismML prism-b12397-30256a2`**, **`stable-diffusion.cpp master-1352-400a530`**, and **`mlx-vlm 0.8.6` / `mlx-audio 0.6.13` / `playwright 1.66.1` / `filelock 4.7.0`** with offline rollback archives preserved.
  - Adds **OpenBMB `MiniCPM-o 5.5` Official Omni GGUF** (automatic `vision/*-vision-*.gguf` multimodal projector mounting), **`Meta Muse-Glimmer 1.5 30B · Ora`** (`10.76 / 12.62 GB` w/ DFlash-2), **`Agent-Venus 35B A3B`**, **`Qwen4 35B A3B Heretic v3`**, **`Muse-Glimmer 1.5 30B MLX oQ4e`**, **`Mistral 5 Nano (95B A7B) MLX oQ4e-MTP`**, and **`GLM-5.4` Uncensored GSQ-RCO**, plus strict cross-category and `dflash-*` installation isolation.

Unified `2.7.6` signed installers and SHA-256 checksums (Apple Silicon Mac 2.7.6 DMG preserved; Windows x64 2.7.6 passed local installation, `14,893` file checks, Node `24.24.0` DSH host initialization, 4-theme flat UI verification, `Unsloth b12651` CUDA 12.8 runtime checks, and a native `Inkling-2-Mini-GGUF` `Q2_K_XL` tool round trip; Linux amd64 2.7.6 passed Debian install, `.deb`/`.AppImage` Xvfb startup checks, and ext4 DSH host checks on WSL2 Ubuntu 22.04 while bare-metal GPU and Linux model inference remain untested; merged and per-platform updater manifests are unified at `2.7.6` and Tauri-signed):

- **Apple Silicon Mac (`LocalBrain_2.7.6_aarch64.dmg`)**: `83,272,285` bytes (ad-hoc signed, not Apple-notarized), SHA-256: `e0d25f2788b85168dae954880e72bb822660d954311dc0323e9985cc2d7497eb`
- **Windows x64 (`LocalBrain_2.7.6_x64-setup.exe`)**: `45,321,453` bytes (no Authenticode signature), SHA-256: `a0a873c6b435538203976c5f4fac37c3d6db01240ca06d733a8210f425804173`
- **Linux Debian amd64 (`LocalBrain_2.7.6_amd64.deb`)**: `125,241,562` bytes, SHA-256: `58c8a5f7d00584809e9ed354463e21db6751a5f7224e9b990a69a6de96206ae2`
- **Linux AppImage amd64 (`LocalBrain_2.7.6_amd64.AppImage`)**: `198,060,536` bytes, SHA-256: `589952b4bcd773e8ed6104e7c0c348d68727ba70adbbc7bdf1cadef591d10c7b`

*The superseded Mac `2.7.6` link has been replaced by `2.7.7` above while Windows / Linux remain on `2.7.6` — use the top links or visit [Downloads & Updates: LocalBrain Releases](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest).*

## 2.7.3 (Mac / Windows / Linux Unified Release) · On-Device Apple Neural Engine Streaming Voice & Strict Dual-Engine Isolation, Atomic Block Paste for Long Text & Spreadsheets, and Safe Host Window Minimization

- **15–30× Faster Hands-Free Voice Dictation & Strict Dual-Engine Physical Isolation (Zero VRAM Contention)**:
  - **Native Apple Neural Engine Offline Streaming Dictation (macOS Default `⚡ Neural Engine` Lane)**: Calls Apple `Speech.framework` directly with `requiresOnDeviceRecognition = YES` (100% offline on-device, zero cloud audio upload), adding `0 MB` GPU/VRAM overhead while streaming live partial transcripts as you speak; tightens VAD pause endpointing to **`0.5s`** with **`35–85 ms`** finalization (`15–30×` faster than full-utterance Whisper batching).
  - **Physical Engine Isolation & Non-Blocking Utterance Coroutines**: Activating or switching to `⚡ Neural Engine` runs strictly on ANE and automatically shuts down idle `whisper:main`, returning `1.6 GB` of unified memory and Metal GPU bandwidth to your active LLM and eliminating multi-utterance queue slowdowns; supports one-click toggling between `⚡ Neural Engine` and `Whisper` right in the voice bar.
  - **Zero-`ffmpeg` In-Memory PCM Warmup for Local Whisper / Qwen3-ASR**: Eliminates temporary WAV writes and external `ffmpeg` subprocesses in favor of direct `16 kHz` PCM-to-`numpy` zero-copy decoding, background startup warmup, and single-pass greedy decoding (`temperature=0.0`) for short live voice commands.
- **Compute-in-Memory → Atomic Clipboard Block Paste for Spreadsheets & Long Documents**:
  - **2D Matrix & Formula Block Injection (`paste_table_block`)**: For live desktop or browser spreadsheets (Excel, Numbers, LibreOffice, Feishu Sheets, Google Sheets, web admin tables), the model computes the entire 2D matrix (including `=SUM()` formulas) in memory, focuses the anchor cell once, pastes the full TSV block atomically, and restores your original clipboard after `65 ms`.
  - **Automatic Instant Block Paste for Long Text & Code (`paste_text_block` & Auto-Upgraded `type_element / type_text`)**: Any text input `>= 24` characters or containing newlines/tabs automatically bypasses slow per-keystroke simulation and IME candidate interference, landing multi-thousand-character passages on screen in `~80 ms`.
- **Safe Host Window Minimization & Uninterrupted Background Voice**:
  - Accessibility scanning explicitly distinguishes macOS `AXCloseButton / AXMinimizeButton / AXZoomButton` traffic-light controls; spoken or typed `"Minimize LocalBrain / Restore LocalBrain"` commands (and self-host close/`Cmd+W`/`Cmd+H` guards) dispatch directly onto the AppKit main thread via `window.minimize()` into the Dock while keeping background voice listening and running tasks **100% alive**.

Unified `2.7.3` installers and SHA-256 checksums (Windows and Linux installers passed CI silent install and `/health` launch smoke tests and are signed with the Tauri updater key):

- **Apple Silicon Mac (`LocalBrain_2.7.3_aarch64.dmg`)**: `83,236,053` bytes (ad-hoc signed, not Apple-notarized), SHA-256: `f5ab2d5b70b5823986d088b340a6ef62b2a942389808f7739978cf4f172051cf`
- **Windows x64 (`LocalBrain_2.7.3_x64-setup.exe`)**: `44,863,406` bytes, SHA-256: `86c56711b2db3f2801606bf208029d0e59f9506c0730be02b3fe99e66ae22e8c`
- **Linux Debian amd64 (`LocalBrain_2.7.3_amd64.deb`)**: `84,611,718` bytes, SHA-256: `723e68a31d9e10ce8ab5d70e70a9e72478f5d96bce70ad36454c4d9b5f148656`
- **Linux AppImage amd64 (`LocalBrain_2.7.3_amd64.AppImage`)**: `162,032,120` bytes, SHA-256: `f1649a2640e0a86a0a0147944c934fccdd2b670753228b5c05c62728fb3ec496`

*Superseded installer links have been replaced by the latest release above — visit [Downloads & Updates: LocalBrain Releases](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest) for the latest signed packages.*

## 2.7.2 (Mac / Windows / Linux Unified Release) · Desktop Control Upgraded & Rebranded to HyphenControl (Batch Macros + Smooth Drag/Draw + Focusless Background Parallelism + 11ms Reflex), 16 New Models Including Tencent UI-Mate 27B/9B & llama.cpp b13708 / oMLX 0.8.9

- **Native Desktop Automation Rebranded & Rebuilt as `HyphenControl` (`hyphen-control-v2`, Eliminating Serial Screenshot Waits & Mouse Hijacking)**:
  - **Words-Before-Pictures + Per-App Ring Incremental AX Diff**: `desktop_observe` returns rich accessibility widget tables and `+added / ~changed / -removed` deltas in milliseconds without full-screen screenshots by default, attaching shadowless single-window captures only for 3D viewports, canvases, or explicit requests; adds bidirectional macOS Chinese/English localized window owner matching.
  - **Write-Ahead Batch Macros (`steps[]`) + Smooth Drag & Vector Drawing (`drag / draw_path`) + Per-PID Focusless Background Parallelism (`lanes[]`)**: Executes clicks, text entry, hotkeys, dynamic `target_label` matching, local 25ms `wait_text` polling, timeline drags, and continuous vector strokes in one call at `30–50 ms/step`; dispatches multi-app `lanes[]` concurrently across background threads via `AXPress / AXValue / CGEventPostToPid` (**`147 ms` across 3 apps / 11 actions on M5 Pro with `0 px` physical cursor movement**, **`2.53 s` end-to-end dual-app execution with `Qwen4-35B oQ4e-MTP` — `29.6×` faster than serial loops**).
  - **Zero-LLM Direct Reflex Lane (`10–20 ms`) + `MCP-First + HyphenControl` Dual-Core Routing & UI Typography Polish**: Common unambiguous commands execute in `~11 ms` directly in Rust without invoking an LLM; document, spreadsheet, and file tasks continue routing straight through `DocFactory` (**`1.40 s` end-to-end / `8.83 ms` native `.xlsx` formula & chart synthesis vs `7.28 s` via `HyphenControl` GUI automation across a 20-step web-to-sheet benchmark**), while refining modal headers, reflex cards, sidebar badges, and model row typography across the app.
- **16 New Curated Models Led by Tencent `UI-Mate 27B / 9B` + Runtime Baselines Bumped to `llama.cpp b13708` & `oMLX 0.8.9`**:
  - Adds Tencent HY Frontier's native cross-OS GUI agent flagship [Model weights & usage: bartowski/tencent_UI-Mate-27B-GGUF](https://huggingface.co/bartowski/tencent_UI-Mate-27B-GGUF) (`77.0%` on `OSWorld-Verified` surpassing human baseline, `10.68–29.60 GB` quants + BF16 vision) and lightweight [Model weights & usage: bartowski/tencent_UI-Mate-9B-GGUF](https://huggingface.co/bartowski/tencent_UI-Mate-9B-GGUF) (`5.2–6.8 GB` for 8–16GB laptops) among 16 new models; upgrades bound runtime baselines to **`llama.cpp b13708`** and **`oMLX 0.8.9`**.

Unified `2.7.2` installers and SHA-256 checksums (Windows and Linux installers passed CI silent install and `/health` launch smoke tests and are signed with the Tauri updater key):

- **Apple Silicon Mac (`LocalBrain_2.7.2_aarch64.dmg`)**: `83,192,518` bytes (ad-hoc signed, not Apple-notarized), SHA-256: `f341f6cec8252a959b26b646537507ac614dd2f6f280a57801772571e80cf87c`
- **Windows x64 (`LocalBrain_2.7.2_x64-setup.exe`)**: `44,852,894` bytes, SHA-256: `4f7e3c89bfa731b9e7aca89c2cfe7784a74c4c25937c514b40752efb85b010e1`
- **Linux Debian amd64 (`LocalBrain_2.7.2_amd64.deb`)**: `84,594,582` bytes, SHA-256: `4fb38f0d7c4afa95ead75911b4fa73250ee699761cb8c3b34255d646a920e933`
- **Linux AppImage amd64 (`LocalBrain_2.7.2_amd64.AppImage`)**: `162,011,640` bytes, SHA-256: `4b11744706a066759fa0341751090ac358871808736be901a6ace1ddb2cf5746`

*Superseded installer links have been replaced by `2.7.3` above — visit [Downloads & Updates: LocalBrain Releases](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest) for the latest signed three-platform packages.*

## 2.7.1 (Mac / Windows / Linux Unified Release) · Hands-Free Real-Time Voice Control & Live In-Chat Process Timeline, Native Cross-Platform Desktop Control (Computer Use) & Unforgeable Host Safety Gates

- **Hands-Free Real-Time Voice Control + Live In-Chat Process Timeline + macOS Microphone Entitlement Fix (`2.7.1`)**:
  - **Zero-Dependency Native macOS CoreAudio Continuous Listening & Adaptive VAD (Works Even in the Background)**: Bypasses Tauri v2 macOS `WKWebView` `getUserMedia` blocking and background suspension by streaming `16 kHz` mono `16-bit PCM` directly via Apple `AudioToolbox` (`AudioQueueNewInput`); features a `600ms` ring pre-roll buffer (never clipping opening syllables), adaptive ambient noise-floor tracking tuned for conversational speaking distance (`40–70 cm`), automatic `~0.9s` pause utterance splitting (plus a one-click **Transcribe Now** button), silence-hallucination filtering, and background warm-up of LocalBrain's local `11435` `Whisper / Cohere Transcribe 2` ASR backend; Windows and Linux pair with a matching Web Audio continuous VAD listener.
  - **Live In-Chat Process Log + Free-Speak / Optional Wake Word + Spoken Emergency Stop**: Clicking **Voice** in the chat composer toggles hands-free listening (defaulting to **Free-Speak · Auto-Send**, with one-click toggles for **Wake Word (`LocalBrain / 方寸 / 智匣` + 6.5s follow-up window)** and **Auto-Send vs. Fill Only**); renders a live timestamped **Real-Time Voice & Desktop Control Timeline** right inside the conversation stream (logging speech detection, live audio duration, offline Whisper transcripts, queued turns, and ungrouped step-by-step desktop window observations and clicks); saying **"Stop / Cancel / Abort / 停止 / 别动"** mid-run immediately aborts generation and revokes Desktop Control.
  - **macOS Hardened Runtime Microphone Entitlements & Permission Shortcut**: Adds `Entitlements.plist` (`com.apple.security.device.audio-input`, `com.apple.security.automation.apple-events`) and `Info.plist` microphone usage descriptions with a global Objective-C block (`_NSConcreteGlobalBlock`) so macOS reliably triggers the native TCC Microphone prompt and registers LocalBrain in System Settings, paired with a one-click System Settings shortcut when unauthorized.
- **Native Cross-Platform Desktop Control (`MCP-First + Desktop Fallback`) & Unforgeable Safety Gates (`2.7.0`)**:
  - **Zero-Added-Dependency Native GUI Control Across Mac, Windows & Linux**: Introduces `desktop_observe / desktop_act / desktop_status` backed by `AXUIElement` + `CoreGraphics` on macOS, `.NET UIAutomation` + `GDI CopyFromScreen` on Windows, and `X11 / xdotool` on Linux; document generation continues routing through `DocFactory` and web research through `WebMiner`, activating GUI automation only for external desktop apps; automatically skips LocalBrain's own window to lock onto the underlying target window and physically redacts password fields (`AXSecureTextField / IsPassword`) as `[密码框已脱敏]`.
  - **Session-Isolated 3-State Modes (`Off / Dry-Run / Live`), Host High-Risk Confirmation & Double-`Esc` Kill Switch**: `Dry-Run` injects zero mouse movement or keystrokes while drawing cyan/gold target reticles onto screenshots; destructive actions (delete, move to trash, empty, send message, payment, `Cmd+Backspace`, `rm -rf`, including raw pixel clicks via reverse AX lookup) enforce host-only native dialog approval in Rust, paired with a `<800ms` double-`Esc` physical kill switch and instant human mouse-click yield.

Unified `2.7.1` desktop installers & SHA-256 checksums (Windows and Linux packages passed CI silent-install and `/health` startup smoke tests, signed with the Tauri updater key):

- **Apple Silicon Mac (`LocalBrain_2.7.1_aarch64.dmg`)**: `83,118,665` bytes (ad-hoc signed, not Apple-notarized), SHA-256: `995b4dec30c1f185ff635286ee13aeee4076dab195266cd7a3c53418f4bc2ad6`
- **Windows x64 (`LocalBrain_2.7.1_x64-setup.exe`)**: `44,820,856` bytes, SHA-256: `83e67220510c0141a148146f614a939f4206b7ba63bb216f1ed909b79c125f70`
- **Linux Debian amd64 (`LocalBrain_2.7.1_amd64.deb`)**: `84,543,978` bytes, SHA-256: `e70e6f5f1f9736e037f65d55fb1855b622ed0a101557c5b86c1d82dba5b018fa`
- **Linux AppImage amd64 (`LocalBrain_2.7.1_amd64.AppImage`)**: `161,958,392` bytes, SHA-256: `d38c12cc5a741125a46003f0ec7c79ba6ed0d447e2dcce57a0398e03bc9d0a2b`

*Superseded installer links have been replaced by `2.7.3` above — visit [Downloads & Updates: LocalBrain Releases](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest) for the latest signed three-platform packages.*

## Turn your Mac into a private AI box

> Not another chat web page: local models, media, documents and agent tools gathered into one Mac workbench.

> [!note]
> HyphenTech · LocalBrain 1.9.4 · 2026-10-18 · Also available in 简体中文 and 繁體中文 (switch below the title)

---

I did not build LocalBrain because local models now beat the cloud. On the same hard task, the top cloud models are usually still smarter and steadier. What wore me out was everything else: models in one folder, MLX in one terminal, GGUF needing another server, and transcription, voice-over, image, video and documents each running their own way.

So the goal has not changed: **not a smarter brain, but a calmer master switch for local AI.** This walkthrough was written at 1.4.8; the current version is 1.9.4. Below is a walk through each page; every screenshot is the real 1.4.6 interface (later releases added security checks, office documents, Splash models and more — see “After 1.4.8”, “New in 1.4.8” and “New in 1.4.7” near the end): a fully visible task process, output and cache folders you can place anywhere and clean out completely, and three complete interface languages.

> [!note]
> LocalBrain is not meant to replace Codex, Claude Code or OpenCode. It gives them, and its own chat, a set of controllable models and tools that start on demand and stay on your machine as far as possible.

### ▍Home: this machine's memory budget on one screen

The home screen answers three questions first: what this machine is, what is using memory right now, and what else you can start. Below is my M5 Pro (64 GB unified memory) running the Splash build of Qwen3.6-35B-A3B.

![# Home: chip, unified memory and free disk; the memory bar is split into "System" and "AI models"; running services show their expected memory use.](/obsidian-assets/localbrain-local-ai-box/v146-en-home.webp)

- **A memory bar in two parts**: how much the system uses, how much the AI models use and what is left, stated outright. The "estimated usage" on a model card comes from the model's size; Splash is estimated at 1.1× its size.
- **Arbitration before starting**: the memory arbiter adds up the backends already running and the model about to start. If resources run short it refuses clearly, instead of letting the system swap itself to a standstill and failing afterwards.
- **One switch for three engines**: MLX, llama.cpp (GGUF) and Splash start and stop the same way. Splash brings its own draft model for speculative decoding, and models that can read images are marked.
- **Media backends on demand**: speech transcription, speech synthesis (with voice cloning), image generation, image editing, video generation and music generation each have a card, and are released automatically after idling or under memory pressure.

※ This is not a promise that more memory always means faster. Whether something can start, and how large, is decided by the numbers Home and Discover work out for this machine.

---

### ▍Discover: know whether it will run before you download

Large models weigh tens of gigabytes, and finding out after the download that one will not run is the most expensive way to experiment. Each Discover card moves that question up front.

![# Discover: ability tags, the publisher's benchmark numbers, quantizations and the minimum / recommended memory worked out for this machine, all before the download button.](/obsidian-assets/localbrain-local-ai-box/v146-en-discover.webp)

- **More than 40 curated entries**: language, vision, speech, image, video and music models, newest first. Each card lists ability tags, the publisher's benchmark numbers and where they come from (in the screenshot, MMLU-CoT 0.283→0.548 for the distilled Qwen3.8 2B), and the size of each quantization.
- **Memory worked out for this machine**: the "minimum / recommended unified memory" is not copied from the model card; it is calculated from this machine's memory and the model's structure.
- **Licenses before the download button**: restrictions stricter than usual, such as no commercial use, are flagged up front with a link to the original text, not discovered after the download.
- **Download source speed test**: one click measures ModelScope, HF-Mirror and Hugging Face and picks the fastest at that moment; downloads are checked against SHA-256 at the end, so a file that merely has the right size but is damaged is never counted as a success.
- **Existing models stay where they are**: point at a model folder you already have and it is mounted, with the engine, category and context ability detected, without copying weights or touching the folder.
- **Identity check before registering (new in 1.4.4)**: when you pick a folder with “Import existing” on a card, LocalBrain first detects which model is actually inside. A certain mismatch is refused outright, such as registering a video model package as an image-editing model; if only the name or category looks different, it shows what it found and asks you to confirm, so renamed folders still import. My own machine had exactly such a record: the entry for the image-editing model Mage-Flow pointed at a MiniMax H3 video package folder that no longer existed. Records like that, whose folder is gone, used to be skipped silently; Home now lists them under “Broken model registrations” and removes them in one click, deleting only the record, never the model files.

> [!note]
> **Detected does not mean it will start.** Format, architecture, vision projector files and the current runtime all affect compatibility; the app tries to give the concrete reason instead of dressing up "found it" as "it will definitely run".

---

### ▍Chat: from answering a question to delivering a file

The built-in chat has streaming, attachments, stop, saved conversations and local tools. What I care about more: when you ask it to fix a web page or build a spreadsheet, does it actually deliver, and does the process hold up to inspection?

![# Chat (demo data): the self-check fails → one line gets a null check → the next self-check passes; the summary shows 8 rounds, 9 tool calls, 2 failures and four time segments.](/obsidian-assets/localbrain-local-ai-box/v146-en-chat.webp)

The conversation above is a demo, but every element on screen is the real 1.4.6 interface:

- **Every step is shown**: reading files, listing folders, web search, writing files, targeted edits and page self-checks each show their target and time; complex tasks start with a plan, and the plan card says it is "the model's own record, not independent verification".
- **Failures stay visible**: repeated calls to the same tool are grouped as "Page self-check ×2", with "1 failed" right beside it. In the screenshot the model's first self-check returned a page error; it changed a single line to add a null check, and only the next self-check passed.
- **The self-check really runs**: generated pages are checked in a headless browser for a canvas, advancing animation frames and console errors, instead of taking the model's word that it checked.
- **Where the time went**: each task ends with total time, rounds, tool calls and failures, with the time split into prefill, reasoning, output and tools.
- **Long tasks keep the interface responsive**: 1.3.27 fixed the interface freezing on long, fast output by throttling the streaming refresh and the metrics.

Document tasks can also deliver DOCX, PPTX, XLSX or PDF directly. If no real file was produced, the zero-output gate refuses to report the task as done.

---

### ▍Storage & cleanup: the heart of 1.4

After a month of use my own machine had piled up plenty of things nobody could see: check screenshots, task checkpoints, logs, and images and voice-overs that early versions wrote into temporary folders. 1.4.0 puts all of it in Settings.

![# Settings · Storage & cleanup: both the output folder and the cache folder can move; usage and file counts per category, tick to clean.](/obsidian-assets/localbrain-local-ai-box/v146-en-storage.webp)

- **Both folders can move**: the output folder holds generated documents, images, speech, video, music and web downloads; the cache folder holds logs, task checkpoints, check screenshots and temporary files. Either can live on an external drive.
- **Moving takes the files along**: on the same drive they are moved directly; across drives they are copied and verified first, then the old copies go to the Trash.
- **To the Trash by default**: cleaning a category moves it to the Trash unless you choose permanent deletion; folders sent to the Trash carry the name of the folder they came from, so you can tell them apart at a glance.
- **Automatic cleanup**: total log size, checkpoint age and temporary file age each have a threshold, applied by the app on a background timer whether or not the window is open.

The numbers in the screenshot are measured on my machine: System output 13.3 MB in 204 files, web check screenshots 27.9 MB in 262 files. The first automatic cleanup after installing 1.4.0 moved 145 task checkpoints and 35 sets of old check screenshots to the Trash. I checked those 145 checkpoints one by one against the conversation list the app keeps: not one of them belonged to a conversation that still exists.

---

### ▍Integrations: hand local abilities to other agents

![# Integrations: local MCP tools written into each client's configuration with one click, and local models served through an OpenAI-compatible endpoint.](/obsidian-assets/localbrain-local-ai-box/v146-en-integrations.webp)

- **Local MCP tools**: document processing, speech transcription, speech synthesis, images, video and web research, written into the configuration of Claude Code, OpenCode, Codex or DeepSeek Harness with one click. Only the `localbrain-*` entries are added or updated; your model settings and other MCP servers stay as they are, and one click restores the configuration from before.
- **Local models as the brain**: OpenCode, ScreenLex and DeepSeek Harness can use local models directly through the OpenAI-compatible endpoint `127.0.0.1:11434/v1`, no API key needed.
- **MCP self-test**: checks that the protocol and tool discovery work, without loading a model or using extra memory.

The steadier setup for Codex and Claude Code is to keep their cloud reasoning models and call LocalBrain's local tools through MCP. **LocalBrain can provide endpoints and tools, but it cannot lift a third-party client's own model or tool restrictions.**

---

### ▍Three interface languages, complete this time

Simplified Chinese, Traditional Chinese and English have been there since 1.2.70. But while making these screenshots, I had the screenshot harness list every piece of Chinese that actually appeared on the English interface, and it turned up dozens of gaps: 26 catalog entries with no translation, plus confirmation dialogs and numbers glued to their units. The automated checks had all been green, because each of them only recognised one way of writing things.

1.4.3 fills those gaps and adds all three kinds of leaks to the tests. 1.4.4 then reviewed about 1,400 English strings one by one, removing machine-translation phrasing and inconsistent terms; labels the program assembles, such as reasoning levels, the compatibility table and attachment processing status, no longer leak Simplified Chinese into the English and Traditional Chinese interfaces. Switching language translates the interface only, never your conversations, model answers, code or file paths.

---

### ▍Where "private" ends: what stays on the Mac and what still goes online

Local inference, transcription and media generation can stay on the Mac, and conversations are saved only on this computer. But "local AI" does not mean "never online": downloading a model contacts the model source, web search sends queries to a search engine, and if Codex or Claude Code use cloud models, their reasoning is not local either.

File tools can only read the folders you allow by default. Running project commands is off by default; when turned on, every run asks for confirmation first and says plainly that the working-directory limit is not a system sandbox. The new “Network access” in 1.4.7 is off by default too; once on, the model can send HTTP requests or use SSH to reach the devices in your `~/.ssh/config`, and changes still ask for confirmation each time. **Private is not a label; it means you can see where data goes, which folders are allowed and how long each backend lives.**

| If this is you | My suggestion |
| --- | --- |
| Several MLX, GGUF, speech or media models scattered across your Mac | A good fit: one place to reference, start, stop, budget and clean them |
| You want OpenCode or a cloud agent to call local media tools | A good fit: write or copy the configuration from Integrations |
| One or two Ollama models and the occasional question | You may not need another layer |
| You expect small local models to replace top cloud models everywhere | Not a fit: the local advantage is control, privacy and reuse, not being stronger at everything |

---

### ▍Four steps to start

- Download the latest DMG from **GitHub Releases** and drag LocalBrain.app into Applications.

- In Settings, install the runtimes you need and choose the interface language, model folder and download source.

- In Discover, download a model that suits this machine, or mount a model folder you already have.

- Start a model on Home and try the built-in chat; when you need an external agent, write its configuration under Integrations.

### ▸ New in 1.4.8: a second local video engine, LTX-2.5

**Write a line in quotes and the person in the video says it.** LTX-2.5 sits next to MiniMax H3 as a second video engine: text, first-frame and first-and-last-frame videos, all with synchronized stereo sound. It shares the video workbench with H3 — the same 1–30 second range, up to 10 seconds per pass, and longer clips chained automatically (each part starts on the previous part's last frame, and the picture stays continuous across the join); prompt templates, segment stitching and MCP `generate_video` all work as before, and the templates carry their own LTX test results. On the reference Mac (M5 Pro, 64 GB) a 1024×576 clip takes about 2 minutes for 4 seconds, 6 minutes for 10 seconds and 12 minutes for 20 seconds; peak memory is about 25 GB for text-only clips and about 37 GB for a 10-second part that starts on an image, and when that does not fit, the model is streamed block by block. Reference images still need MiniMax H3 REF2VA.

![# The video panel with LTX-2.5 selected: 20 seconds becomes two chained parts; the hint states the 10-second pass and that a quoted line repeats in every part, and the estimate adds up per part.](/obsidian-assets/localbrain-local-ai-box/v148-en-video-ltx25.webp)

**One-click download on Discover, direct from mainland China.** 43.4 GB, byte for byte what mlx-community publishes; pick the ModelScope source for a direct download — the two Hugging Face repos use Xet storage, which hf-mirror only redirects and does not cache. The ltx-2-mlx video runtime installs itself on first start, about 404 MB. Models downloaded from ModelScope are now checked against SHA-256 file by file; before, only the size was compared.

**The runtime's 54 GB peak, down to 25 GB.** For the same 4-second clip, the runtime's defaults peaked at 54 GB: its Gemma encoder raises the cache limit to 90% of memory, and decoding never tiles. LocalBrain caps the cache at 2 GiB and decodes 5 latent frames per tile; the peak drops to 25 GB at the same speed.

### ▸ New in 1.4.7: eight document formats, and “Network access”

**Documents are no longer just DOCX and PDF.** When you ask the model to “write a document,” it can now produce Markdown, HTML, TXT, RTF, ODT and EPUB directly. More importantly, every format goes through a cleaning pass first: the `{"type":"markdown", ...}` wrappers, escaped newlines and zero-width characters the model writes are unwrapped, restored and stripped, then turned into real headings, (nestable, checkbox-capable) lists, tables and code blocks — not a slab of raw JSON dropped into a Word file. This fixes a real failure: a request to “build a browser 3D flight game” had one line, “create the phase-0 document,” that sent the whole task to the document tool, and hundreds of lines of source ended up stuffed into eight uncleaned DOCX files. Coding and engineering work now goes to the general agent that can actually write project files, unless you name a file format like DOCX, PDF or EPUB.

**Stuck on something? It can look it up online, or configure another machine over SSH.** The new “Network access” switch is off by default; once on, the model can send HTTP requests to call APIs or read endpoints, run commands and copy files over SSH on the devices in your `~/.ssh/config`, check connectivity and TLS certificates, and view this machine's network status. SSH logs in with keys only — LocalBrain never touches or stores a password. Permissions are per conversation: read-only operations run directly, while changes (restarting a service, editing config, uploading a file, POST/PUT and the like) ask you each time, and you can grant full trust within one conversation so it stops interrupting. It is separate from “Web search” — that one looks things up, this one operates other machines; port scanning and packet capture, the kind of probing done against other people's networks, are not included.

### ▸ After 1.4.8: security checks, office documents, community models, download experience (current: 1.9.4)

The walkthrough and screenshots stop at 1.4.8; every later version has its own article, so here is just the main line:

- **Authorized network security checks (1.5–1.6)**: two entries — workspace security audit and authorized network checks — with fixed-parameter vectors, sandboxed execution and local target-range reverse verification, fail-closed throughout. See [[localbrain-network-security|the network security testing post]].
- **Office documents, format-preserving (1.6.8)**: format-preserving editing and template filling for DOCX / XLSX / PPTX — “fill in the table without touching the original layout.”
- **Media tools right inside chat (1.8.0)**: with a model running, speech, transcription, image, music and video all go through the same task agent. See [[localbrain-media-chat-180|media calls in chat]].
- **Splash community models (1.8.x)**: downloading, assembling and launching community 4-bit models, with ModelScope transfer, automatic resume after stalls and pinned-revision hash checks.
- **Download speed display (1.8.8)**: live speed and estimated time remaining now appear right in the progress line; after a stall the stale reading is withdrawn with a waiting notice — no more inflated or frozen phantom speeds.
- **Skills and long-term memory (1.8.9)**: discover other agents' file locations, choose read-only mounts or copy imports, edit internal entries and select automatic, manual-only or disabled loading. The model can search and read managed entries; it cannot create or enable them by itself.
- **Context compaction (1.9.1)**: a long chat is like a stack of records: originals remain available while a separate handoff outline is written. Incremental semantic summaries run at message or capacity thresholds; Compact now is available while idle. Tool chats use concise Chinese summaries, and recovery does not replay completed tools. Installed-app samples took about 2.97 seconds automatically and 2.48 seconds manually. These are sample timings, not a general speed promise; summaries can still miss details.

- **Configuration and interface fixes (Mac 1.9.3)**: restore only managed external-client keys; empty backups retain later additions, and malformed files keep their original content and backup. Home pauses polling when unfocused, and window switching no longer scans Discover directories. Sessions support search and renaming; sidebar and attachments skip unrelated renders. Memory conflicts allow an explicit model switch, with no media start after a failed language-model stop. Windows/Linux retain their separate 1.9.2 releases.

---

- **Read-only personal-device checks (Mac 1.9.4)**: register phones, computers, embedded devices and firmware separately, batch-add targets, then add requirements and send manually in chat. Android collects authorized OS/patch information, computers query local security status, and network scopes use a few authorized ports. Firmware checks fingerprint files, identify signatures on one thread or match components offline. Models cannot choose arbitrary paths or bypass scope through other tools. Missing dependencies/databases fail explicitly instead of reporting zero vulnerabilities. Local-computer and offline-fixture adapters were verified; real phones and embedded hardware remain untested.

#### LocalBrain 2.7.6

LocalBrain gathers local models, media, documents, hands-free voice, and `HyphenControl` desktop automation across Mac, Windows, and Linux into one workbench.

> [!note]
> Platform macOS 13.0+ (Apple Silicon live at 2.7.6) · Windows 10/11 x64 / Linux amd64 (live at 2.7.4) · Mac installer `LocalBrain_2.7.6_aarch64.dmg`

[Downloads & Updates: LocalBrain Releases](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest)

The SHA-256 of the current Mac installer is **`e0d25f2788b85168dae954880e72bb822660d954311dc0323e9985cc2d7497eb`**. It carries a development signature and is not yet notarized by Apple; if Gatekeeper blocks the first launch, confirm the download source and the hash, then remove the quarantine attribute with the command below.

```shell
xattr -dr com.apple.quarantine /Applications/LocalBrain.app
```

*Only for an installer downloaded from the official Releases page whose hash you have checked.*

If it has helped you, the “Sponsor” button under “Follow HyphenTech” in the sidebar shows the WeChat sponsor code (WeChat Pay only). Sponsoring is entirely optional and changes no features.

> **// Cloud models think the hard problems through; local tools keep your files, models and workflow in your own hands. The two do not conflict.**

---

> [!note]
> The choice is simple
> 
> If your local models and tools have multiplied to the point where they manage you, LocalBrain saves more than a few commands: it saves the time lost to every restart, model switch, task change and cache cleanup. If you only chat now and then, keep your simple tools.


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
