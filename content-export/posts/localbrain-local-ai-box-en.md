---
title: "LocalBrain: a local AI workbench for Mac, Windows and Linux"
slug: localbrain-local-ai-box-en
status: published
lang: en
translation_of: localbrain-local-ai-box
date: 2026-09-28
updated: 2026-12-25
summary: "LocalBrain 2.7.2 (unified Mac / Windows / Linux release) upgrades and rebrands native Desktop Control to HyphenControl (hyphen-control-v2): featuring words-before-pictures incremental AX Diff, single-call multi-step batch macros (including 60fps smooth drag and continuous vector draw_path), per-PID focusless background parallelism (147 ms across 3 apps / 11 actions with 0 px mouse interference on M5 Pro; 2.53 s end-to-end dual-app automation, 29.6x faster than serial screenshot loops), and an 11 ms zero-LLM direct reflex lane—alongside 16 new curated models led by Tencent UI-Mate 27B/9B, llama.cpp b13708 / oMLX 0.8.9 runtime baselines, and refined UI typography."
categories:
  - Resources
tags:
  - Tools
  - Development
cover: "/obsidian-assets/localbrain-local-ai-box-en/cover-en-ed022e67cb.jpg"
legacy_paths: []
---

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

[Download Installer: LocalBrain Mac 2.7.2 (Apple Silicon DMG)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.7.2/LocalBrain_2.7.2_aarch64.dmg) · [Download Installer: LocalBrain Windows x64 2.7.2 (NSIS Setup)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.7.2/LocalBrain_2.7.2_x64-setup.exe) · [Download Installer: LocalBrain Linux Debian amd64 2.7.2 (.deb)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.7.2/LocalBrain_2.7.2_amd64.deb) · [Download Installer: LocalBrain Linux AppImage amd64 2.7.2](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.7.2/LocalBrain_2.7.2_amd64.AppImage) · [View SHA-256 Checksums](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.7.2/SHA256SUMS-2.7.2.txt) · [Downloads & Updates: LocalBrain Releases](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest)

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

[Download Installer: LocalBrain Mac 2.7.1 (Apple Silicon DMG)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.7.1/LocalBrain_2.7.1_aarch64.dmg) · [Download Installer: LocalBrain Windows x64 2.7.1 (NSIS Setup)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.7.1/LocalBrain_2.7.1_x64-setup.exe) · [Download Installer: LocalBrain Linux Debian amd64 2.7.1 (.deb)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.7.1/LocalBrain_2.7.1_amd64.deb) · [Download Installer: LocalBrain Linux AppImage amd64 2.7.1](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.7.1/LocalBrain_2.7.1_amd64.AppImage) · [SHA-256 Checksums](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.7.1/SHA256SUMS-2.7.1.txt) · [Downloads & updates: LocalBrain Releases](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest)

## 2.6.1 (Mac / Windows / Linux Unified Release) · Meta Muse-Glimmer-1.5-30B Suite & llama.cpp b13530, Release-Bound Automatic Runtime Alignment & Cross-Engine Tool-Calling Hardening

- **Full-Platform `Meta Muse-Glimmer-1.5-30B` Lineup + `llama.cpp b13530` & `DFlash-2` Speculative Decoding**:
  - **Four Curated `Muse-Glimmer-1.5-30B` Repositories (30B MoE with 2.8B active parameters, native 256K context, image/video understanding, and multi-turn tool calling)**: Adds official Meta QAD [Model weights & usage: meta-models/Muse-Glimmer-1.5-30B-GGUF](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B-GGUF) (`15.69 GB` `INT4-Q4_K` + `1.66 GB` `mmproj` + `1.88 GB` `DFlash-2`), uncensored [Model weights & usage: AtomicChat/Muse-Glimmer-1.5-30B-Uncensored-GGUF](https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-Uncensored-GGUF) (`AD-IQ3_M` through `AD-Q8_0` + vision + `DFlash-2`), Unsloth dynamic [Model weights & usage: unsloth/Muse-Glimmer-1.5-30B-GGUF](https://huggingface.co/unsloth/Muse-Glimmer-1.5-30B-GGUF) (from `10.17 GB` `UD-IQ2_XXS`), and native Apple Silicon [Model weights & usage: Shiftedx/Muse-Glimmer-1.5-30B-QAD-INT4-Vision-MLX](https://huggingface.co/Shiftedx/Muse-Glimmer-1.5-30B-QAD-INT4-Vision-MLX) (with `mlx_vlm_server.py` `use_ij_pos_encoding` 2D coordinate compatibility).
  - **Cross-Platform `llama.cpp` Upgraded to `b13530` (Mac Metal / Windows CUDA 12.4 & CPU / Linux CUDA 12.8 & CPU)**: Incorporates native Glimmer 1.5 multimodal vision/video support (`--image-max-tokens 4096`) and `DFlash-2` speculative decoding (`--spec-type draft-dflash --spec-draft-n-max 15 -ngld 999 -fa on`) across contexts up to `262K` and 24GB+ discrete GPUs.
- **Release-Bound Automatic Runtime Alignment & Space-in-Path `pip -c` Fix**:
  - **Manual Upgrade/Rollback Controls Disabled in Favor of Release-Bound Maintenance**: Removes manual runtime upgrade and rollback buttons from Runtime Center—every managed engine and tool is strictly locked to the current release's validated baseline and automatically aligns in the background after app updates (retaining on-demand installation, health verification, and uninstallation).
  - **Fixes `oMLX 0.8.7` Space-in-Path & Constraint Resolution**: Replaces `PIP_CONSTRAINT` environment passing with `pip install -c <path>` CLI arguments, aligns `filelock 4.7.0` for `mlx-audio 0.6.11`, and adds direct proxy-bypass rules for domestic PyPI mirrors to resolve installation errors under macOS `Application Support` and space-containing user paths.
- **End-to-End Cross-Engine Tool-Calling Hardening**:
  - Introduces `dsh-engine/tool-protocol.mjs` and synchronized frontend protocol normalization for unambiguous `mcp_<server>_<tool>` alias resolution, schema-aware streaming conversion of five textual tool dialects (JSON `<tool_call>`, Qwen XML, Meta `<atem:function_calls>`, Gemma 4 `<|tool_call>`, and Mistral `[TOOL_CALLS]`) into standard OpenAI `tool_calls` with zero tag leakage, and multi-turn history sanitization (stripping unsupported `store: false`, normalizing `assistant.content: null` to `""`, and backfilling `tool.name` for strict Jinja chat templates).

Unified `2.6.1` desktop installers & SHA-256 checksums (Windows and Linux packages passed CI silent-install and `/health` startup smoke tests, signed with the Tauri updater key):

- **Apple Silicon Mac (`LocalBrain_2.6.1_aarch64.dmg`)**: `83,032,691` bytes (ad-hoc signed, not Apple-notarized), SHA-256: `39bebe7fb1da595831b7f1e03b02d5f4d01b4bf2862db85516005d0a36aaad9a`
- **Windows x64 (`LocalBrain_2.6.1_x64-setup.exe`)**: `44,768,076` bytes, SHA-256: `e440c877416cc841d5559a8996b1c7ed3a03ca459f4fd3ece3c431731264bf88`
- **Linux Debian amd64 (`LocalBrain_2.6.1_amd64.deb`)**: `84,471,338` bytes, SHA-256: `836d5b984e499db4e0f2012445238ad4ba792cd9117faa96ed9a6788ac581c98`
- **Linux AppImage amd64 (`LocalBrain_2.6.1_amd64.AppImage`)**: `161,896,952` bytes, SHA-256: `7c8f4a03bea485ed751df711f47c8f8ec35323124440b6bb1216a85b8818d6c6`

[Download Installer: LocalBrain Mac 2.6.1 (Apple Silicon DMG)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.6.1/LocalBrain_2.6.1_aarch64.dmg) · [Download Installer: LocalBrain Windows x64 2.6.1 (NSIS Setup)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.6.1/LocalBrain_2.6.1_x64-setup.exe) · [Download Installer: LocalBrain Linux Debian amd64 2.6.1 (.deb)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.6.1/LocalBrain_2.6.1_amd64.deb) · [Download Installer: LocalBrain Linux AppImage amd64 2.6.1](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.6.1/LocalBrain_2.6.1_amd64.AppImage) · [SHA-256 Checksums](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.6.1/SHA256SUMS-2.6.1.txt) · [Downloads & updates: LocalBrain Releases](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest)

## 2.6.0 (Mac / Windows / Linux Unified Release) · Painless Runtime Upgrades & Auto-Mirror Racing, DSH 0.3.0-rc.4 & Eight Runtime Baselines, 20 Frontier/Uncensored Models & Editorial Document Exports

- **Runtime Center Overhaul (Painless Preflight Upgrades + Multi-Version Rollback + Auto-Mirror Racing + Standby Docker Recognition + Categorized Overview)**:
  - **100% Staged Preflight Verification & Multi-Version Rollback**: Engine and tool upgrades are probed inside an isolated temporary staging directory (architecture, shared libraries, and `--version`) before atomic slot switching, retaining multi-version history snapshots for one-click rollback and auto-healing missing slots on startup.
  - **Concurrent GitHub + PyPI Source Racing**: Automatically races official GitHub and PyPI endpoints against multiple acceleration mirrors with automatic failover and 64-hex SHA-256 verification—no manual mirror toggle required.
  - **Standby Recognition for Sleeping Docker & Containers**: Detects `Docker Desktop`, `OrbStack`, `Rancher Desktop`, `Colima`, and Linux `Docker Engine`; marks sleeping daemons as **Equipped · Auto-wake on demand** (retaining verified offline security tool caches without false reinstall prompts) and lists stopped containers plus unstarted local images directly.
  - **5-Tier Priority Sorting & Pending Updates Overview**: Adds a top **Pending Updates Overview** card and filter tab, sorting all 34 components by `Update Ready → Repair Needed → Equipped → Not Installed → N/A` with explicit purpose and update changelog notes.
- **Embedded `DeepSeek Harness 0.3.0-rc.4` & All Eight Managed Runtime Baselines Upgraded**:
  - Upgrades embedded **`@deepseek-ai/dsh`** to **`0.3.0-rc.4`** (`cordis 4.2.1` on `Node.js 24.24.0 LTS`) with full checkpoint recovery compatibility, alongside **`llama.cpp b13467`** (native `aion`, `qwen35` web agents, `glm4`, and `--ple` split N-gram mapping), Apple Silicon **`mlx-serve 26.12.6`** (native `deepseek_v41` routing + `mlx-vlm 0.8.5`), **`Sushi 1.11.0`**, **`oMLX 0.8.7`**, **`Locals c428bc42`**, **`stable-diffusion.cpp master-1260-4aaf34b`**, and **`Python 3.12.16+20261215`**.
- **Curated Model Catalog Overhaul: 20 New Frontier & Uncensored Models Across 13 Categories + Legacy Pruning**:
  - **DeepSeek-V4.1-Flash-1214 Official & Uncensored Suite (Replacing 1017)**: Ships [unsloth/DeepSeek-V4.1-Flash-1214-GGUF](https://huggingface.co/unsloth/DeepSeek-V4.1-Flash-1214-GGUF), uncensored Riemannian [AtomicChat/DeepSeek-V4.1-Flash-1214-Uncensored-GSQ-RCO-GGUF](https://huggingface.co/AtomicChat/DeepSeek-V4.1-Flash-1214-Uncensored-GSQ-RCO-GGUF), [beamster/DeepSeek-V4.1-Flash-1214-Sushi-STQ-1.75bpw](https://huggingface.co/beamster/DeepSeek-V4.1-Flash-1214-Sushi-STQ-1.75bpw), uncensored [khaytbaev/DeepSeek-V4.1-Flash-1214-Uncensored-Sushi-STQ-1.75bpw](https://huggingface.co/khaytbaev/DeepSeek-V4.1-Flash-1214-Uncensored-Sushi-STQ-1.75bpw), [mlx-community/DeepSeek-V4.1-Flash-1214-oQ2.5e-mtp](https://huggingface.co/mlx-community/DeepSeek-V4.1-Flash-1214-oQ2.5e-mtp), [Xylolabs/DeepSeek-V4.1-Flash-1214-MLX-3bit](https://huggingface.co/Xylolabs/DeepSeek-V4.1-Flash-1214-MLX-3bit), and uncensored [Xylolabs/DeepSeek-V4.1-Flash-1214-Uncensored-MLX-3bit](https://huggingface.co/Xylolabs/DeepSeek-V4.1-Flash-1214-Uncensored-MLX-3bit).
  - **Low-VRAM Riemannian Compression, Red-Team Security, Coding Distillation & Persona Voice**: Adds [ISTA-DASLab/Qwen4-35B-A3B-GSQ-RCO-GGUF](https://huggingface.co/ISTA-DASLab/Qwen4-35B-A3B-GSQ-RCO-GGUF) (`15.54 GB`+ with automatic SSD N-gram shard bridging), [ukisai/Swift-Qwen4-35B-A3B-GSQ-RCO-GGUF](https://huggingface.co/ukisai/Swift-Qwen4-35B-A3B-GSQ-RCO-GGUF), cybersecurity [sergiogmn/Qwen4-35B-A3B-Cyber-GGUF](https://huggingface.co/sergiogmn/Qwen4-35B-A3B-Cyber-GGUF), code-distilled [banyohavlusu23/Qwen4-35B-A3B-Fable-5-Coding-Distilled-GGUF](https://huggingface.co/banyohavlusu23/Qwen4-35B-A3B-Fable-5-Coding-Distilled-GGUF), 6GB-VRAM 27B ternary [LoyalAI/loyal-6gb](https://huggingface.co/LoyalAI/loyal-6gb), [ego-ai/Gemma-4-31B-Persona-Voice-GGUF](https://huggingface.co/ego-ai/Gemma-4-31B-Persona-Voice-GGUF), [HauhauCS/Qwen4-35B-A3B-Uncensored-HauhauCS-Balanced](https://huggingface.co/HauhauCS/Qwen4-35B-A3B-Uncensored-HauhauCS-Balanced), [SC117/gemma-4-26B-A4B-it-qat-heretic-GGUF](https://huggingface.co/SC117/gemma-4-26B-A4B-it-qat-heretic-GGUF), and 24GB Mac [mlx-community/Qwen4-35B-A3B-oQ3e-mtp](https://huggingface.co/mlx-community/Qwen4-35B-A3B-oQ3e-mtp).
  - **Ultra-Light Edge, Offline OCR & Browser Vision Agents**: Adds 2.3B [Xylolabs/Aion-1.0-Instruct-2.3B-GGUF](https://huggingface.co/Xylolabs/Aion-1.0-Instruct-2.3B-GGUF) & uncensored [AtomicChat/Aion-1.0-Instruct-2.3B-Uncensored-GGUF](https://huggingface.co/AtomicChat/Aion-1.0-Instruct-2.3B-Uncensored-GGUF) (`1.18 GB`+), ternary vision [prism-ml/Ternary-Bonsai-2-4B-gguf](https://huggingface.co/prism-ml/Ternary-Bonsai-2-4B-gguf) (`1.27 GB`) & [prism-ml/Ternary-Bonsai-2-9B-gguf](https://huggingface.co/prism-ml/Ternary-Bonsai-2-9B-gguf) (`2.68 GB`), [tencent/WePocketModel1.0-2B-MLX-4bit](https://huggingface.co/tencent/WePocketModel1.0-2B-MLX-4bit) (`1.31 GB`), offline document OCR [ggml-org/GLM-OCR-GGUF](https://huggingface.co/ggml-org/GLM-OCR-GGUF) & [mlx-community/GLM-OCR-bf16](https://huggingface.co/mlx-community/GLM-OCR-bf16), and Ai2 web vision agents [prithivMLmods/molmoweb2_9B-GGUF](https://huggingface.co/prithivMLmods/molmoweb2_9B-GGUF) & [mradermacher/molmoweb2_27B-GGUF](https://huggingface.co/mradermacher/molmoweb2_27B-GGUF), while pruning 40+ obsolete legacy entries.
- **Conclusion-First Editorial Chat & DocFactory (`dd18d0f`) Export Typography Overhaul**:
  - Refines chat output with a concise conclusion-first contract, GitHub semantic callout cards, tabular-number zebra tables, and one-click East-Asian-aligned Markdown export; upgrades built-in `DocFactory` across **Word / PDF** (`news` preset, native CJK kinsoku & CJK-Latin auto-spacing, H1 accent bar, deep-navy table headers, proportional CJK column widths, automatic numeric right-alignment, and bold summary rows), **PowerPoint** (cross-platform CJK Gothic sans fonts with zero handwriting fallback, adaptive title/metric font scaling, and proportional tables), and **Excel** (default East-Asian double-width auto-sizing, right-aligned numbers/formulas, centered sequence columns, double-underlined summary rows, and single-page landscape print fit).

Unified `2.6.0` desktop installers & SHA-256 checksums (Windows and Linux packages passed CI silent-install and `/health` startup smoke tests, signed with the Tauri updater key):

- **Apple Silicon Mac (`LocalBrain_2.6.0_aarch64.dmg`)**: `83,014,100` bytes (ad-hoc signed, not Apple-notarized), SHA-256: `ffd0cd6f09bbf11f2fe16a746670958096dac2fb5bf6fc6143e2d39d92f31a09`
- **Windows x64 (`LocalBrain_2.6.0_x64-setup.exe`)**: `44,761,766` bytes, SHA-256: `0af7cc260a822d92b171846654aa1047742304976b62e6428cbd1ac35bcc9d06`
- **Linux Debian amd64 (`LocalBrain_2.6.0_amd64.deb`)**: `84,464,660` bytes, SHA-256: `260561de6bb84561c90d4bd7a792267d915ccea468f341dd637a2a4204adb109`
- **Linux AppImage amd64 (`LocalBrain_2.6.0_amd64.AppImage`)**: `161,892,856` bytes, SHA-256: `075b12437e9a1c822c460981a711ca4d26be1c22606c46175d9425b6234dad01`

[Download Installer: LocalBrain Mac 2.6.0 (Apple Silicon DMG)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.6.0/LocalBrain_2.6.0_aarch64.dmg) · [Download Installer: LocalBrain Windows x64 2.6.0 (NSIS Setup)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.6.0/LocalBrain_2.6.0_x64-setup.exe) · [Download Installer: LocalBrain Linux Debian amd64 2.6.0 (.deb)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.6.0/LocalBrain_2.6.0_amd64.deb) · [Download Installer: LocalBrain Linux AppImage amd64 2.6.0](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.6.0/LocalBrain_2.6.0_amd64.AppImage) · [SHA-256 Checksums](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.6.0/SHA256SUMS-2.6.0.txt) · [Downloads & updates: LocalBrain Releases](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest)

## 2.5.8 (Mac / Windows / Linux Unified Release) · DeepSeek Harness 0.3.0-rc.1 + Node 24.24.0 Core & Five Managed Runtime Upgrades, plus Cohere Transcribe 2, Nanbeige4.3-3B, Swift / Unbound / Sushi Qwen4 & ACE-Music-V1-Flash

- **Embedded Agent Core + Five Managed Runtime & Security Baseline Upgrades (Backward-Compatible)**:
  - **DeepSeek Harness `0.3.0-rc.1` (`cordis 4.2.0`) + `Node.js 24.24.0 LTS`**: Upgrades LocalBrain's embedded agent runtime from `0.2.2-rc.3` to **`0.3.0-rc.1`**, adopting split `dsh-session-store` / `dsh-session-data-persisted` services and `dsh-tool-registry-native`; switches mid-turn rule changes to prefix-cache-friendly `<system-reminder>` deltas folded back into the `system` head after compaction/resume, while preserving zero-replay crash recovery across `0.1.5-rc.3`–`0.2.2-rc.3` checkpoints on **`Node.js 24.24.0 LTS`**.
  - **Five Managed Runtimes & Scanner Upgraded**: Cross-platform **`llama.cpp b13171`** (Mac Metal / Windows CUDA 12.4 / Windows CPU, faster `Qwen4` GDN linear attention + MoE prefetch and native `Nanbeige4.3`), Apple Silicon **`mlx-serve 26.12.3`**, **`Sushi 1.9.3`** (commit `5aa963c`, unlocking `qwen4_moe` STQ ultra-low-bit inference and excluding `38.15 GiB` SSD-direct `ngram-*.safetensors` shards from unified-memory estimates), **`Splash 1.8.1`**, **`PrismML prism-b12368-cefef7c`**, and 5-platform **`Trivy 0.77.0`**.
- **Six Curated Model Additions, `unsloth/Qwen4` 1207 MTP Refresh & Official `Cohere Transcribe 2` Release**:
  - **Nanbeige 4.3 3B · Edge All-Rounder Reasoning GGUF** ([Model weights & usage: Nanbeige/Nanbeige4.3-3B-GGUF](https://huggingface.co/Nanbeige/Nanbeige4.3-3B-GGUF)): Compact 3B reasoning & agent model (`Q4_K_M` takes only **`2.14 GB`**, spanning `Q4_K_M / Q6_K / Q8_0 / BF16`), delivering strong coding, math, and multi-turn tool calling on 4GB/8GB laptops.
  - **Swift Qwen4 35B A3B Low-Thinking-Overhead Dual Packs**: Cross-platform **Swift Qwen4 35B A3B · Low-Thinking GGUF · MTP** ([Model weights & usage: ukisai/Swift-Qwen4-35B-A3B-GGUF](https://huggingface.co/ukisai/Swift-Qwen4-35B-A3B-GGUF), 7 tiers from `IQ2_XXS` to `Q8_K_XL` + `mmproj-BF16` vision) and native Apple Silicon **Swift Qwen4 35B A3B · Native Apple MLX · MTP** ([Model weights & usage: mlx-community/Swift-Qwen4-35B-A3B-oQ4e-mtp](https://huggingface.co/mlx-community/Swift-Qwen4-35B-A3B-oQ4e-mtp)), drastically cutting thinking-chain token burn while preserving coding, vision, tool calling, and MTP acceleration.
  - **Qwen4 35B A3B Unbound v1.4 · Low-Refusal RCO GGUF · MTP** ([Model weights & usage: nokeepai/Qwen4-35B-A3B-Unbound-GGUF](https://huggingface.co/nokeepai/Qwen4-35B-A3B-Unbound-GGUF)): Spans Riemannian-calibrated `RCO-IQ3_XXS / RCO-IQ3_S` to `Q6_K` across 7 tiers + `mmproj-BF16` vision; refreshes `unsloth/Qwen4-35B-A3B-GGUF` to its `2026-12-07` MTP revision (`3260a77d`).
  - **Qwen4 35B A3B · Sushi STQ Ultra-Low-Memory Packs** ([4bpw weights & usage: beamster/Qwen4-35B-A3B-Sushi-STQ-4bpw](https://huggingface.co/beamster/Qwen4-35B-A3B-Sushi-STQ-4bpw) · [3bpw weights & usage: beamster/Qwen4-35B-A3B-Sushi-STQ-3bpw](https://huggingface.co/beamster/Qwen4-35B-A3B-Sushi-STQ-3bpw)): Native Apple Silicon Sushi 1.9.3 STQ 4-bit/3-bit packs needing only ~**`21.6 GiB`** / **`17.8 GiB`** resident unified memory while streaming `38.15 GiB` N-gram shards directly from NVMe SSD for 24GB/32GB Macs.
  - **ACE-Music V1 Flash · Native Apple MLX Music Generation** ([8bit weights & usage: mlx-community/ACE-Music-V1-Flash-8bit](https://huggingface.co/mlx-community/ACE-Music-V1-Flash-8bit) · [4bit weights & usage: mlx-community/ACE-Music-V1-Flash-4bit](https://huggingface.co/mlx-community/ACE-Music-V1-Flash-4bit)): Dual-tier 8bit (`8.72 GB`) and 4bit (`5.65 GB`) local music and vocal arrangement models integrated into the Home music selector.
  - **Cohere Transcribe 2 Native Apple MLX ASR Officially Shipped** ([2B weights & usage: mlx-community/cohere-transcribe-2.0-8bit](https://huggingface.co/mlx-community/cohere-transcribe-2.0-8bit) · [450M Nano weights & usage: mlx-community/cohere-transcribe-2.0-nano-8bit](https://huggingface.co/mlx-community/cohere-transcribe-2.0-nano-8bit)): 14-language ASR with word-level timestamps and verbatim/clean modes; M5 Pro 64GB benchmarks finish 60s Mandarin audio in **`0.87s` (`69.0×` real-time)** and **`0.41s` (`147.5×` real-time)** respectively with **`0` hallucinated chars** across 30s ambient silence.

Unified `2.5.8` desktop installers & SHA-256 checksums (Windows and Linux packages passed CI silent-install and `/health` startup smoke tests, signed with the Tauri updater key):

- **Apple Silicon Mac (`LocalBrain_2.5.8_aarch64.dmg`)**: `82,747,863` bytes (ad-hoc signed, not Apple-notarized), SHA-256: `47723f13f004cc70ad7ae02845ad9658f8dde6c581997bc19ded08b4bb1e276e`
- **Windows x64 (`LocalBrain_2.5.8_x64-setup.exe`)**: `44,517,548` bytes, SHA-256: `d042d18f032977621fd3cd5f76744c2eba3ac8d262b0124c86b35d033487622d`
- **Linux Debian amd64 (`LocalBrain_2.5.8_amd64.deb`)**: `84,013,816` bytes, SHA-256: `1bb92c05fa35d28427a6ec4605f9866b4bfea2a5442f1d5bd9906e757bce619a`
- **Linux AppImage amd64 (`LocalBrain_2.5.8_amd64.AppImage`)**: `161,393,144` bytes, SHA-256: `44dbbd26df8e01992c009af4dec18f370335914d326489bbd2997015029b3f3f`

[Download Installer: LocalBrain Mac 2.5.8 (Apple Silicon DMG)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.5.8/LocalBrain_2.5.8_aarch64.dmg) · [Download Installer: LocalBrain Windows x64 2.5.8 (NSIS Setup)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.5.8/LocalBrain_2.5.8_x64-setup.exe) · [Download Installer: LocalBrain Linux Debian amd64 2.5.8 (.deb)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.5.8/LocalBrain_2.5.8_amd64.deb) · [Download Installer: LocalBrain Linux AppImage amd64 2.5.8](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.5.8/LocalBrain_2.5.8_amd64.AppImage) · [SHA-256 Checksums](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.5.8/SHA256SUMS-2.5.8.txt) · [Downloads & updates: LocalBrain Releases](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest)

## 2.5.7 (Mac / Windows / Linux Unified Release) · Official MiniCPM5 Suite (15B-A2.5B DSpark / 1B GGUF / 2B MLX), Google MedGemma 2 & Single-File Qwen4 Uncensored, plus mlx-serve 26.12.2 + llama.cpp b13024

- **Full-Platform `MiniCPM5` Edge Agent Lineup + Official DSpark Speculative Decoding**:
  - **MiniCPM5 15B A2.5B · On-Device MoE · DSpark** ([Model weights & usage: openbmb/MiniCPM5-15B-A2.5B-GGUF](https://huggingface.co/openbmb/MiniCPM5-15B-A2.5B-GGUF)) & **MiniCPM5 15B A2.5B Uncensored · AD GGUF** ([Model weights & usage: AtomicChat/MiniCPM5-15B-A2.5B-Uncensored-GGUF](https://huggingface.co/AtomicChat/MiniCPM5-15B-A2.5B-Uncensored-GGUF), `5.87 GB` `IQ3_XXS` to `15.97 GB` `Q8_0` across 5 tiers): 28-layer sparse MoE activating only 2.5B per token with 524K context and parallel tool calling; single-slot 16GB+ unified memory automatically attaches `MiniCPM5-15B-A2.5B-DSpark.gguf` (`n_max=4`), boosting M5 Pro 64GB codegen from `94.0` to **`117.4 tok/s` (`+24.9%`)** and thinking math from `95.1` to **`122.8 tok/s` (`+29.1%`)**, paired with automatic `min_p=0` anti-loop sampling and fixed `*-DSpark.gguf` auxiliary draft classification in `inference.rs`.
  - **MiniCPM5 1B · Ultra-Light Edge Agent GGUF** ([Model weights & usage: openbmb/MiniCPM5-1B-GGUF](https://huggingface.co/openbmb/MiniCPM5-1B-GGUF)) & **MiniCPM5 2B · Native Apple MLX** ([Model weights & usage: openbmb/MiniCPM5-2B-MLX](https://huggingface.co/openbmb/MiniCPM5-2B-MLX)): `1B` `Q4_K_M` takes only **`0.69 GB`** for instant resident use on 4GB/8GB computers across all OSes (131K context, toggleable thinking, and tool calling), while `2B MLX` (`1.43 GB` 4-bit) uses standard `LlamaForCausalLM` weights with zero remote code on macOS 13+ Apple Silicon.
- **Three High-Value Curated Model Additions + Dual Runtime Upgrades**:
  - **Google MedGemma 2 Medical Multimodal VLMs (Non-Clinical Research & Study Only)**: Adds **MedGemma 2 26B A4B · Medical Multimodal MoE** ([Model weights & usage: unsloth/medgemma-2-26B-A4B-it-GGUF](https://huggingface.co/unsloth/medgemma-2-26B-A4B-it-GGUF), 26B total / 3.8B active on unmodified `gemma4` + BF16 vision) and **MedGemma 2 E4B · Compact Medical Multimodal** ([Model weights & usage: unsloth/medgemma-2-E4B-it-GGUF](https://huggingface.co/unsloth/medgemma-2-E4B-it-GGUF), `6.12 GB` default tier for offline medical literature & image study on 8GB/16GB laptops).
  - **Qwen4 35B A3B Uncensored · Single-File AD GGUF · MTP** ([Model weights & usage: AtomicChat/Qwen4-35B-A3B-Uncensored-GGUF](https://huggingface.co/AtomicChat/Qwen4-35B-A3B-Uncensored-GGUF)): Packs backbone, 20B N-gram table, and embedded MTP draft head into a single shard-free file paired with a BF16 vision encoder, spanning `24.04 GB` (`AD-IQ2_XXS` compact tier for 16GB GPUs / 24GB RAM) to `44.56 GB` (`AD-Q5_K_M`) across 6 tiers.
  - **Dual Runtime Upgrades**: Managed **`mlx-serve`** upgrades to **`26.12.2`** (`10%` faster Qwen4 prefill, `27%` faster concurrent decode, 8K MTP history window past 128K context, and a Metal watchdog fix for external/slow drives), while cross-platform **`llama.cpp`** upgrades to **`b13024`** (pipelined direct I/O expert reads, retaining compatibility with installed `26.12.1` / `b12977` without forced re-downloads).

Unified `2.5.7` desktop installers & SHA-256 checksums (Windows and Linux packages passed CI silent-install and `/health` startup smoke tests, signed with the Tauri updater key):

- **Apple Silicon Mac (`LocalBrain_2.5.7_aarch64.dmg`)**: `80,507,335` bytes (ad-hoc signed, not Apple-notarized), SHA-256: `a8e4f71f4f2d829b7b3a3d871a948670d255e43cc5e23889e9ac3ddfe9357b78`
- **Windows x64 (`LocalBrain_2.5.7_x64-setup.exe`)**: `43,547,226` bytes, SHA-256: `9f656062a0156cf1574cba5791888c860ea2bccc70a25a17bf955c0a8bf2acb8`
- **Linux Debian amd64 (`LocalBrain_2.5.7_amd64.deb`)**: `81,804,094` bytes, SHA-256: `42c4a5654453474c6b24f1f29fb5d951d080de9229b7f4bcb0ace7b53bdf99ee`
- **Linux AppImage amd64 (`LocalBrain_2.5.7_amd64.AppImage`)**: `159,566,328` bytes, SHA-256: `7e9c5e8c9b185ad434b83e974dd90239604759bebe61ac9dbd487f5afbc82407`

[Download Installer: LocalBrain Mac 2.5.7 (Apple Silicon DMG)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.5.7/LocalBrain_2.5.7_aarch64.dmg) · [Download Installer: LocalBrain Windows x64 2.5.7 (NSIS Setup)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.5.7/LocalBrain_2.5.7_x64-setup.exe) · [Download Installer: LocalBrain Linux Debian amd64 2.5.7 (.deb)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.5.7/LocalBrain_2.5.7_amd64.deb) · [Download Installer: LocalBrain Linux AppImage amd64 2.5.7](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.5.7/LocalBrain_2.5.7_amd64.AppImage) · [SHA-256 Checksums](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.5.7/SHA256SUMS-2.5.7.txt) · [Downloads & updates: LocalBrain Releases](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest)

## 2.5.6 (Mac / Windows / Linux Unified Release) · Dual Best-in-Class Uncensored Qwen4-35B-A3B Packs (Native Apple MLX oQ4e-mtp + Dynamic 2-Shard GGUF)

- **Native Apple Silicon MLX Uncensored Pack**: Adds **Qwen4 35B A3B Uncensored · Native Apple MLX · MTP** ([Model weights & usage: dsif2012/Qwen4-35B-A3B-Uncensored-oQ4e-mtp](https://huggingface.co/dsif2012/Qwen4-35B-A3B-Uncensored-oQ4e-mtp), `32.80 GiB` on disk). Converted from `OpenUncensored`'s rank-2 dual-mode orthogonal refusal ablation (zero MMLU or SQuAD abstention degradation) using oMLX `oQ4e` imatrix mixed-precision quantization and least-squares refitting; loaded directly by standalone native `mlx-serve 26.12.1` (executing zero repository Python files, zero `trust_remote_code` risk), memory-mapping the `11.92 GiB` 20B N-gram table from SSD for ~**`20.9 GiB`** resident unified RAM with full BF16 native vision and built-in MTP draft head.
- **Cross-Platform Uncensored Dynamic GGUF for Windows, Linux & Mac**: Adds **Qwen4 35B A3B Uncensored · Dynamic GGUF · MTP** ([Model weights & usage: SC117/Qwen4-35B-A3B-abliterated-UD-GGUF](https://huggingface.co/SC117/Qwen4-35B-A3B-abliterated-UD-GGUF)). Exact tensor-transplanted uncensored counterpart of `unsloth/Qwen4-35B-A3B-GGUF` (`UD-Q2_K_XL` / `UD-Q3_K_XL` / `UD-Q4_K_M` / `UD-Q5_K_XL` / `UD-Q8_K_XL` + stock `mmproj-BF16` vision encoder, `±0 B` identical file layout), calibrated on 512 bilingual (EN/ZH) × dual-mode (thinking/direct) orthogonal ablation pairs (5-domain macro KLD `0.03695`, zero Chinese, code, or agent PPL regression); Shard 1 embeds the MTP draft head (auto-enabling `draft-mtp` across Windows CUDA, Linux Vulkan, and Mac Metal), while Shard 2's 20B N-gram table stays on SSD/host RAM via `mmap` off discrete GPU VRAM.

Unified `2.5.6` desktop installers & SHA-256 checksums (Windows and Linux packages passed CI silent-install and `/health` startup smoke tests, signed with the Tauri updater key):

- **Apple Silicon Mac (`LocalBrain_2.5.6_aarch64.dmg`)**: `80,517,160` bytes (ad-hoc signed, not Apple-notarized), SHA-256: `b2046ed3551a650f323b041758474629fa3be78ff697385a4572d70d4916ca46`
- **Windows x64 (`LocalBrain_2.5.6_x64-setup.exe`)**: `43,550,854` bytes, SHA-256: `d32d6855c6493bb28db51876ffed0298011c66c9020715c932ffb5effa175e73`
- **Linux Debian amd64 (`LocalBrain_2.5.6_amd64.deb`)**: `81,789,084` bytes, SHA-256: `157443b0656175127cceb4f791f1f17a715471cc27796cd8439a3b262f29569e`
- **Linux AppImage amd64 (`LocalBrain_2.5.6_amd64.AppImage`)**: `159,566,328` bytes, SHA-256: `22476df96ed2fd2defd8e032cea3382305272ffa29fe4a4345954e476f3dbdc5`

[Download Installer: LocalBrain Mac 2.5.6 (Apple Silicon DMG)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.5.6/LocalBrain_2.5.6_aarch64.dmg) · [Download Installer: LocalBrain Windows x64 2.5.6 (NSIS Setup)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.5.6/LocalBrain_2.5.6_x64-setup.exe) · [Download Installer: LocalBrain Linux Debian amd64 2.5.6 (.deb)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.5.6/LocalBrain_2.5.6_amd64.deb) · [Download Installer: LocalBrain Linux AppImage amd64 2.5.6](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.5.6/LocalBrain_2.5.6_amd64.AppImage) · [SHA-256 Checksums](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.5.6/SHA256SUMS-2.5.6.txt) · [Downloads & updates: LocalBrain Releases](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest)

## 2.5.5 (Mac / Windows / Linux Unified Release) · DocFactory Editorial Typography Engine, Parallel Subagent Search Fix & Dual-RSS Global News Search

- **DocFactory Editorial Typography & Prose Quality Overhaul (`DocFactory b55861e`)**:
  - **New `article` & `editorial` layout presets (default `article` style)**: Cross-platform native CJK typography (`PingFang SC` on macOS, `Microsoft YaHei` on Windows, `Noto Sans CJK SC` on Linux) with `11.5pt` body text, `1.68` line spacing, cobalt bottom-accented document titles, automatic page numbering, repeating table headers (`w:tblHeader`) with padded zebra-striped cells, and semantic 5-variant left-accented `<w:p>` callout blocks (`[!IMPORTANT]` / `[!TIP]` / `[!WARNING]` / `[!CAUTION]` / `[!NOTE]`) that no longer pollute `document.tables` counts; fixes `table_enhancements.set_table_borders` on newer `lxml` and propagates custom style presets across DOCX, PDF, and HTML exports.
  - **Editorial writing & research discipline**: Upgrades `office-documents` and the Document Agent system prompt with an anti-listicle contract—mandatory opening lead takeaway or summary box, thesis-driven `##` headings, cohesive causal prose paragraphs backed by concrete evidence instead of shallow bullet outlines, Markdown tables for multi-dimensional comparisons, and strict filtering of AI clichés.
- **Parallel subagent read-only tool allowlist fix**: Aligns `dsh-engine/subagents.mjs` `DEFAULT_READONLY_SUBAGENT_TOOLS` with runtime flattened MCP names (`mcp_webminer_web_search`, `mcp_webminer_web_fetch`, `mcp_webminer_web_read_batch`, `mcp_docfactory_document_read`, `mcp_system_read_file`), restoring real multi-worker parallel web search, batch page reading, and document cross-checking with end-to-end regression coverage.
- **Built-in `WebMiner` dual-RSS breaking news channels (`bing_news` + `google_news`) & decoy filtering**: Adds API-key-free, zero-JS Bing News RSS (automatically unwrapping `apiclick.aspx` redirects to direct publisher URLs with timestamps and source names) and Google News RSS (bilingual global & domestic feeds), supports `topic="news"` and automatic news-intent routing, and filters out degraded Microsoft homepage decoy links on proxied Chinese queries.

Unified desktop installers & SHA-256 checksums (Windows and Linux packages passed CI silent-install and `/health` startup smoke tests, signed with the Tauri updater key):

- **Apple Silicon Mac (`LocalBrain_2.5.5_aarch64.dmg`)**: `80,517,774` bytes (ad-hoc signed, not Apple-notarized), SHA-256: `2dad01bccbb7e0986e7d2ba7465b9c1ab01dc23d2a067848219283c16334d414`
- **Windows x64 (`LocalBrain_2.5.5_x64-setup.exe`)**: `43,540,129` bytes, SHA-256: `bf1e3024befce9a325324d13094b8eb3b6bd411e3de526902c7645e786f85922`
- **Linux Debian amd64 (`LocalBrain_2.5.5_amd64.deb`)**: `81,791,544` bytes, SHA-256: `c09b0a05dd4fab64a5f6b2d968db5fdb316fb0903d36d12b56ff7256b951a7ea`
- **Linux AppImage amd64 (`LocalBrain_2.5.5_amd64.AppImage`)**: `159,562,232` bytes, SHA-256: `7148db9651278eb451272c0fd0a9be346b41e12335db52e40d1d5fbebc19203e`

[Download Installer: LocalBrain Mac 2.5.5 (Apple Silicon DMG)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.5.5/LocalBrain_2.5.5_aarch64.dmg) · [Download Installer: LocalBrain Windows x64 2.5.5 (NSIS Setup)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.5.5/LocalBrain_2.5.5_x64-setup.exe) · [Download Installer: LocalBrain Linux Debian amd64 2.5.5 (.deb)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.5.5/LocalBrain_2.5.5_amd64.deb) · [Download Installer: LocalBrain Linux AppImage amd64 2.5.5](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.5.5/LocalBrain_2.5.5_amd64.AppImage) · [SHA-256 Checksums](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.5.5/SHA256SUMS-2.5.5.txt) · [Downloads & updates: LocalBrain Releases](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest)

## 2.5.4 · Qwen4-35B-A3B Curated Catalog (MLX oQ4e-mtp + Dual GGUF Channels) & Dual Runtime Upgrades

- **Apple Silicon Native MLX + MTP + SSD N-gram Channel**: Adds standalone single-binary runtime `mlx-serve 26.12.1` (zero Python/Xcode dependency, no `trust_remote_code`) and **Qwen4-35B-A3B · MLX oQ4e-mtp (Native Vision)** ([Model weights & usage: mlx-community/Qwen4-35B-A3B-oQ4e-mtp](https://huggingface.co/mlx-community/Qwen4-35B-A3B-oQ4e-mtp), `32.80 GiB` on disk), memory-mapping `11.92 GiB` of Layer-2 `20B` N-gram embeddings directly from NVMe SSD with native `Depth=6` MTP speculative decoding. On an Apple M5 Pro 64GB Mac, cold start takes `11.19s` at `21.00 GiB` idle footprint (`19.53 GiB` RSS, saving `11.8 GiB` vs. disk size) and `27.00 GiB` peak across `17.8K` long-code generation and 6-image vision tests, hitting `82.0 tok/s` on 2D physics, `77.9 tok/s` on 3D inverse kinematics, and `71/71` zero-hallucination accuracy (`89.8–100.7 tok/s`) on native vision forensics.
- **Cross-platform GGUF channels & `llama.cpp b12977`**: Upgrades mainline `llama.cpp` to `b12977` (macOS arm64 + Windows CUDA 12.4 + Windows CPU), adding **Qwen4-35B-A3B · Unsloth Dynamic GGUF (Vision)** ([Model weights & usage: unsloth/Qwen4-35B-A3B-GGUF](https://huggingface.co/unsloth/Qwen4-35B-A3B-GGUF), `UD-Q4_K_XL` / `UD-Q5_K_XL` / `UD-Q8_K_XL` + `mmproj`) and **Qwen4-35B-A3B · Official GGUF (Vision)** ([Model weights & usage: Qwen/Qwen4-35B-A3B-GGUF](https://huggingface.co/Qwen/Qwen4-35B-A3B-GGUF)) with official thinking and direct sampling profiles—now shipped across all three platforms in `2.5.5`.

## Mac 2.5.3 · Five New Curated Models (Bonsai 2.5 MTP / Unbound v3.1 / GSQ-RCO / DeepSeek V4.1 Sushi STQ / Hunyuan Hy4-Flash Strata), Runtime Upgrades & External Inkling Launch Fix

- **Five Tier-1 & Tier-2 curated models paired with Prism, Sushi & Strata upgrades**:
  - **Bonsai 2.5 27B · Ternary MTP (Vision)** ([Model weights & usage: prism-ml/Ternary-Bonsai-2.5-27B-GGUF](https://huggingface.co/prism-ml/Ternary-Bonsai-2.5-27B-GGUF)): Upgrades standalone PrismML to `prism-b12232-f702476` (keeping legacy baseline compatibility), supporting `PTQ1_0-mtp` (`5.93 GiB` main weights fitting 8GB discrete GPUs with 1.5–1.8x faster NVIDIA decode) and `PQ2_0-mtp` (Apple Metal primary); reads GGUF `*.nextn_predict_layers` to inject verified `--spec-type draft-mtp` flags on single-slot serving and switches official sampling profiles between thinking and direct modes.
  - **Inkling 2 Mini Unbound v3.1 · GGUF (De-refusal + Vision)** ([Model weights & usage: nokeepai/Inkling-2-Mini-Unbound-GGUF](https://huggingface.co/nokeepai/Inkling-2-Mini-Unbound-GGUF)): Upgrades to `v3.1`, combining OAS de-refusal with Prime v1.1 anti-loop tuning while keeping previously downloaded `v2.1` packs recognized locally.
  - **Inkling 2 Mini · GSQ-RCO Riemannian (Vision)** ([Model weights & usage: ISTA-DASLab/Inkling-2-Mini-GSQ-RCO-GGUF](https://huggingface.co/ISTA-DASLab/Inkling-2-Mini-GSQ-RCO-GGUF)): Allocates per-tensor bitwidths by Hessian curvature so `IQ2_S` runs 30B Inkling in ~`8.05 GB` GPU memory and `IQ3_S` recovers `99.2%` of base accuracy, bundling `DSpark Q8_0` and `mmproj BF16` in one repo.
  - **DeepSeek V4.1 Flash · Sushi STQ 1.75-bit** ([Model weights & usage: beamster/DeepSeek-V4.1-Flash-1017-Sushi-STQ-1.75bpw](https://huggingface.co/beamster/DeepSeek-V4.1-Flash-1017-Sushi-STQ-1.75bpw)): Upgrades standalone Sushi to `1.8.1`, adding `STQ` format and nested `loop/` adapter recognition, excluding `203 GB` SSD-only `engram-*.safetensors` from unified-memory residency accounting, and omitting `--kv-quant` on KV-free `deepseek_v41` (full 332 GB download & inference validation depends on high-memory hardware runs).
  - **Tencent Hunyuan Hy4-Flash · Strata Native (Vision)** ([Model weights & usage: strata-engine/Hy4-Flash-Strata](https://huggingface.co/strata-engine/Hy4-Flash-Strata)): Adds `SQ-64 / SQ-96 / SQ-128` 4-tier offloading packs (paired with `67.59 GB` `Engram-Q8` and `Vision.strata`), enforcing `strata-hy4` readiness and `Engram-Q8` shard completeness.
- **External Inkling GGUF missing-`DSpark` launch fix + fused `-mtp.gguf` recognition**: Managed curated packages and incomplete `dspark-*.part/.partial/.aria2` downloads continue to fail closed, while externally mounted single-file or community fine-tuned Inkling GGUFs without a draft weight (e.g., `Inkling-2-Mini-3D-Coder`, `Prime`) now launch cleanly on the main weight alone without phantom VRAM deductions; also fixes fused `*-mtp.gguf` main weights being misclassified as auxiliary files.

Installer (`LocalBrain_2.5.3_aarch64.dmg`): `80,471,862` bytes (ad-hoc signed, not Apple-notarized), SHA-256: `c8ace51b0643066d9fe89fc4acd9fb4eaa45a3cf2f7d23c2d32aeeab667c57d0`. Windows and Linux 2.5.3 are now available.

[Download Installer: LocalBrain Mac 2.5.3 (Apple Silicon DMG)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.5.3/LocalBrain_2.5.3_aarch64.dmg) · [Release v2.5.3](https://github.com/HackerChi-Hub/localbrain-releases/releases/tag/v2.5.3) · [Downloads & updates: LocalBrain Releases](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest)

## Windows / Linux 2.5.3 · External Inkling GGUF launch fix

An external single-file Inkling GGUF can now start without DSpark draft weights. Managed packages and incomplete drafts still undergo integrity checks. Windows passed an Inkling Q2 tool round trip and a launch and prompt check with a standalone model file. Both Linux packages passed startup on WSL2 Ubuntu 22.04. Linux bare-metal GPU and new-model inference remain untested.

[Windows x64](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.5.3-win-linux/LocalBrain_2.5.3_x64-setup.exe) · [Debian amd64](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.5.3-win-linux/LocalBrain_2.5.3_amd64.deb) · [AppImage](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.5.3-win-linux/LocalBrain_2.5.3_amd64.AppImage) · [SHA-256 checksums](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.5.3-win-linux/SHA256SUMS-2.5.3-WIN-LINUX.txt)

## Windows / Linux 2.5.1: Unified Skill Card Memories, Zero-VRAM Hybrid CJK/BM25 Search & Cross-Agent Compatibility

Windows and Linux installers advance to `2.5.1`, aligning all three desktop platforms on `2.5.1`:

- **Unified Skill Cards + Zero-VRAM Hybrid CJK/BM25 Search**: Upgrades *Skills & Memory* into a unified Skill Card workbench led by a pinned built-in **Personal Long-Term Memory (`personal-memory`)** core card alongside bundled task Skill Cards and custom cards under `card_memories/<card>/*.md`. Loading any Skill Card automatically injects its active memories plus pinned personal notes (`1800`-char budget), powered by pure-CPU hybrid ASCII + CJK 2-gram/3-gram BM25 retrieval (`0 MB` VRAM).
- **Chat `/remember` shortcuts, web prompt-injection quarantine & read-only cross-Agent sync**: Send `/remember` in Chat or let native DSH call `localbrain_skill_remember` (`500`-char cap, SHA-256 deduplicated, atomic per-note writes without bumping `policy.revision`), with automatic quarantine into **Pending Skill Card Memories** whenever a run reads external web pages via `webminer`; supports read-only discovery/import from Claude Code, Codex, Antigravity, Gemini CLI, OpenCode, DSH, Cursor (`.mdc`), Windsurf, Cline, Continue, and MCP `memory.jsonl`.
- **Local validation & platform boundaries**: Windows x64 (`LocalBrain_2.5.1_x64-setup.exe`, `43,898,612` bytes, SHA-256 `a709f8441ccc669a4c2aa4a05db1ac77412516b8d63f077d232f8ba741c6728d`) passed installation (`13,994` files matched), Skill Card memory write / web quarantine approval / unspaced Chinese BM25 recall, `Unsloth b12651` CUDA 12.8 verification, and native `Inkling-2-Mini-GGUF` `Q2_K_XL` tool round trips; Linux amd64 (Debian SHA-256 `d99729eb8bc9fcf04931b029c6012810d7b7a2e08692e2a2242e93b957816d65`, AppImage SHA-256 `b86635f592a2231b75ec21c772273ffb6a0b8b6e682e61be1f0d3aa149166de0`) passed installation, startup (`14,020` resources) and ext4 native DSH host checks on WSL2 Ubuntu 22.04 (not a bare-metal GPU or Linux model-inference validation; `Atomic Engine` and `oMLX 0.8.3` remain Apple Silicon Mac only, and Strata Windows/Linux inference plus `Q3/Q4`/`Unbound v2.1` weights were not tested locally in this batch).

[Windows x64 (2.5.1)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.5.1-win-linux/LocalBrain_2.5.1_x64-setup.exe) · [Debian amd64 (2.5.1)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.5.1-win-linux/LocalBrain_2.5.1_amd64.deb) · [AppImage (2.5.1)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.5.1-win-linux/LocalBrain_2.5.1_amd64.AppImage) · [SHA-256](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.5.1-win-linux/SHA256SUMS-2.5.1-WIN-LINUX.txt) · [Verification](https://github.com/HackerChi-Hub/localbrain-releases/blob/main/VERIFICATION-2.5.1-WIN-LINUX.md)

## Mac 2.5.1: Unified Skill Card Memories, Zero-VRAM Hybrid CJK/BM25 Search & Cross-Agent Compatibility

Mac 2.5.1 merges standalone manual memories directly into **Skill Cards**, making long-term memory active out of the box with zero VRAM overhead and full cross-Agent portability:

- **Unified Skill Cards + Attached Memory Ledgers (`0 MB` VRAM)**: Upgrades *Skills & Memory* into a unified Skill Card grid and two-tab workbench led by a pinned built-in **Personal Long-Term Memory (`personal-memory`)** core card alongside bundled task Skill Cards (`software-development`, `office-documents`, `office-spreadsheets`, `office-presentations`, `research-sources`) and custom/imported cards, storing standard `YAML + Markdown` notes under `card_memories/<card>/*.md`. Loading any Skill Card automatically injects its active memories plus pinned personal notes within an `1800`-character budget (pinned personal notes also enter chat system context within an `800`-char cap), powered by a pure-CPU hybrid ASCII + CJK 2-gram/3-gram BM25 engine.
- **Chat `/remember` shortcut + controlled model capture with web prompt-injection quarantine**: Send `/remember <note>` (or `/remember [software-development] <rule>`) in Chat to save directly into a Skill Card; native DSH sessions gain `localbrain_skill_remember` (`500`-char cap, SHA-256 deduplicated, atomic per-note writes without bumping `policy.revision` mid-session). Whenever a session has read external web pages via `webminer`, model-proposed memories are automatically routed into a **Pending Skill Card Memories** quarantine banner requiring explicit user approval.
- **Read-only cross-Agent discovery, import & portable Markdown export**: Automatically detects and syncs from Claude Code, Codex (skipping giant `> 256 KiB` auto-rollup `MEMORY.md` files while routing `extensions/ad_hoc/notes/*.md` to matching Skill Cards via YAML `scope:`), Antigravity, Gemini CLI, OpenCode, DeepSeek Harness (DSH), Cursor (`.cursor/rules/*.mdc` with `globs`), Windsurf, Cline, Continue, and MCP `server-memory` (`memory.jsonl` entity/relation graphs), plus one-click portable Markdown export.

Installer (`LocalBrain_2.5.1_aarch64.dmg`): `80,422,148` bytes (ad-hoc signed, not Apple-notarized), SHA-256: `ded8f3666ddff88c5840530f473e44cd4e7f99ad24f731b97889e3372e77dd69`. Windows and Linux `2.5.1` installers have also passed local validation and launched alongside Mac (see section above).

[Download Mac 2.5.1 (Apple Silicon DMG)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.5.1/LocalBrain_2.5.1_aarch64.dmg) · [Release v2.5.1](https://github.com/HackerChi-Hub/localbrain-releases/releases/tag/v2.5.1) · [Downloads & updates: LocalBrain Releases](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest)

## Windows / Linux 2.5.0: Per-Session Super-Permission Toggle, Cross-Platform Shell Access & OS Root Guards

Windows and Linux installers advance to `2.5.0`, aligning all three desktop platforms on `2.5.0`:

- **Session-scoped `[Super Mode]` toggle, mandatory responsibility confirmation & one-click exit**: Adds the `54px`-aligned two-line `[Super Mode]` button right beside `[Attach]` and `[Stop]` / `[Send]` in the Chat composer (clickable both idle and live mid-run during `Generating...`), guarded by a mandatory high-risk confirmation modal stating that **the user assumes full responsibility for all actions and consequences**, a persistent active warning banner, and one-click revocation. Strictly isolated in memory by `sessionId`, new or other sessions default to OFF and app restarts reset all state.
- **Cross-platform shell execution & OS root guards**: Unlocks native `run_shell_command` (`PowerShell -NoProfile -NonInteractive -ExecutionPolicy Bypass` on Windows so `.ps1` shims like `npm`/`pnpm` work under default `Restricted` policies, with automatic stripping of `\\?\` verbatim prefixes so child tools receive standard drive paths; `bash` on Linux), `write_any_file`, and `remove_path` (blocking `/`, `~`, Windows `C:\Windows`·`C:\Users`·`C:\Program Files`·`C:\ProgramData`, and Linux `/usr`·`/etc`·`/bin`·`/var`·`/home`), while lifting `system` / `network` path & command allowlists and per-call confirmation prompts for that session.
- **Local validation & platform boundaries**: Windows x64 (`LocalBrain_2.5.0_x64-setup.exe`, `43,847,826` bytes, SHA-256 `3071551e59aa4a404b14d41c36562920ec4f25a203f0e80b059631626f7937e4`) passed installation (`13,994` files matched), Super-Permission modal/isolation/PowerShell execution/OS root blocking, `Unsloth b12651` CUDA 12.8 verification, and native `Inkling-2-Mini-GGUF` `Q2_K_XL` tool round trips; Linux amd64 (Debian SHA-256 `87adca99e4cbc5ac74ecaf6b3f75afca673b6437535fe9f0f7710c403b2abffd`, AppImage SHA-256 `532857fddc1bc133073cd88251cdc1be1ba4b961ef21ac4cf35422292785e7ec`) passed installation, startup (`14,020` resources) and ext4 native DSH host checks on WSL2 Ubuntu 22.04 (not a bare-metal GPU or Linux model-inference validation; `Atomic Engine` and `oMLX 0.8.3` remain Apple Silicon Mac only, and Strata Windows/Linux inference plus `Q3/Q4`/`Unbound v2.1` weights were not tested locally in this batch).

[Windows x64 (2.5.0)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.5.0-win-linux/LocalBrain_2.5.0_x64-setup.exe) · [Debian amd64 (2.5.0)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.5.0-win-linux/LocalBrain_2.5.0_amd64.deb) · [AppImage (2.5.0)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.5.0-win-linux/LocalBrain_2.5.0_amd64.AppImage) · [SHA-256](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.5.0-win-linux/SHA256SUMS-2.5.0-WIN-LINUX.txt) · [Verification](https://github.com/HackerChi-Hub/localbrain-releases/blob/main/VERIFICATION-2.5.0-WIN-LINUX.md)

## Mac 2.5.0 · Per-Session Super-Permission Button, Mandatory Responsibility Confirmation & Full Local Shell/Disk Access

- **Balanced composer `[Super Mode]` toggle + mandatory consequence & responsibility confirmation**: Adds a two-line `[Super Mode]` toggle right beside `[Attach]` and `[Stop]` / `[Send]` in the Chat composer (`54px` aligned height, clickable both before sending and live mid-run during `Generating...`). Turning it ON opens a high-risk confirmation modal explicitly stating that **the user assumes full responsibility for all actions and consequences**, displays a persistent active warning banner above the input bar while active, and allows instant one-click exit.
- **Strict current-session isolation + end-to-end unrestricted execution**: Tracked purely in runtime memory by `sessionId`—**switching to another chat, creating a new chat, deleting a session, or restarting the app keeps/resets Super-Permission to OFF**. When enabled for the active session, LocalBrain exposes native `run_shell_command` (arbitrary shell commands, pipes, redirection, and custom `cwd`), `write_any_file` (create/overwrite any path with automatic parent directories), and `remove_path` (file/recursive directory deletion with `/` and `~` root guards), while lifting path/command allowlists and per-call confirmation dialogs across `system` and `network` tools.

Installer (`LocalBrain_2.5.0_aarch64.dmg`): `80,361,883` bytes (ad-hoc signed, not Apple-notarized), SHA-256: `35e696d9673359f92e2ef04aceafadf8164cef489af8ebeb30c97b0418ab4ef8`. Windows and Linux `2.5.0` installers have also passed local validation and launched alongside Mac (see section above).

[Download Mac 2.5.0 (Apple Silicon DMG)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.5.0/LocalBrain_2.5.0_aarch64.dmg) · [Release v2.5.0](https://github.com/HackerChi-Hub/localbrain-releases/releases/tag/v2.5.0) · [Latest Releases](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest)

## Windows / Linux 2.4.9: Unsloth b12651 Engine Upgrade (Q8_0 KV Unlocked), Unbound v2.1 & Single-File Mount Sync

Windows and Linux installers advance to `2.4.9`, aligning all three desktop platforms on `2.4.9`:

- **Cross-platform `inkling-gguf` upgraded to `Unsloth b12651-mix-c7059d6` & new catalog variants**: Windows (CUDA 12.8 / Vulkan) and Linux (Vulkan) upgrade the isolated `inkling-gguf` runtime to support both `inkling2` and mainline `inkling2_loop` while unlocking `Q8_0` KV caching; Discover adds `nokeepai/Inkling-2-Mini-Unbound-GGUF` (`v2.1` `IQ2_M / IQ3_M / Q4_K_M` + `mmproj-Q8_0` + `DSpark`), mainline `unsloth/Inkling-2-Mini-GGUF`, and `RX5950XT/Inkling-2-Mini-Uncensored-Strata` (`SQ-10/15/20` + `Vision.strata`).
- **Single-file `.gguf` mounting, symlink-safe scanning & reference load auth**: Syncs standalone single-file `.gguf` mounting (without mounting the entire parent folder), cycle-safe symlinked external-folder scanning, `.localbrain-reference.json` mounted-path save/load authorization, and unified native-vision detection.
- **Local validation & platform boundaries**: Windows x64 (`LocalBrain_2.4.9_x64-setup.exe`, SHA-256 `b761c071ef9781b82da1080291db43191b053e2a9b8647897dd5fe14bc137974`) passed installation, `Unsloth b12651` CUDA 12.8 verification, native GGUF Q2 tool round trips, official vs. Uncensored/Unbound card isolation, standalone `.gguf` mounting, and external library deletion; Linux amd64 (Debian SHA-256 `5f01bb07d44a83b27472ed8e60fd4b4a261397a4d0d732ab174e683fe6dd70ab`, AppImage SHA-256 `e3f4d43db7fefb7399d7f4a1c516723f2c6dc513624c6db442541558085aebf6`) passed installation, startup and ext4 native DSH host checks on WSL2 Ubuntu 22.04 (not a bare-metal GPU or Linux model-inference validation; `Atomic Engine` and `oMLX 0.8.3` remain Apple Silicon Mac only, and Strata Windows/Linux inference plus Unbound v2.1 weights were not tested locally).

[Windows x64 (2.4.9)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.4.9-win-linux/LocalBrain_2.4.9_x64-setup.exe) · [Debian amd64 (2.4.9)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.4.9-win-linux/LocalBrain_2.4.9_amd64.deb) · [AppImage (2.4.9)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.4.9-win-linux/LocalBrain_2.4.9_amd64.AppImage) · [SHA-256](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.4.9-win-linux/SHA256SUMS-2.4.9-WIN-LINUX.txt) · [Verification](https://github.com/HackerChi-Hub/localbrain-releases/blob/main/VERIFICATION-2.4.9-WIN-LINUX.md)

## Mac 2.4.9: Inkling 2 Mini 4-Engine Upgrade, 16GB Mac Cold-Expert SSD Streaming & 4 New Variants

Building on `2.4.8`'s unified folder/symlink/single-file `.gguf` mounting and state tracking, Mac 2.4.9 integrates four Inkling-2-Mini runtime upgrades and four new optimized weight families, verified live on an Apple M5 Pro 64GB Mac:

- **`Atomic Engine` (`e110381ae2`) Metal Cold-Expert SSD Streaming + `AtomicChat` Official/Uncensored `AD-IQ2_M / AD-IQ3_S / AD-Q4_K`**: Auto-scales `--engine-budget-mib` by Mac unified RAM (`8292 MiB` on 16GB through `20580 MiB` on 48GB+) with DSpark 7/32 `Q8_0` draft and `Q4_0` KV. At the `8GB` budget, NVMe SSD cold-expert streaming (`488,434` misses) keeps peak OS `RSS` at **`6.34 GiB`** with **`41.7 tok/s`** code rewrite and **`7.68s`** `edit_file`, letting **16GB/18GB Macs run 30B looped MoE Inkling smoothly**; at `14GB` budget it hits `0` SSD misses, `1.87s` cold start, `9.17 GiB` RSS, **`51.0 tok/s`** code rewrite, and **`4.99s`** `edit_file` (`4096` context, text & tools).
- **`Strata Uncensored` (`SQ-10/15/20` + `Vision.strata`), `Unbound v2.1` OAS Multimodal GGUF (`Unsloth b12651`), and `oMLX 0.8.3`**:
  - `RX5950XT/Inkling-2-Mini-Uncensored-Strata` (`SQ-15`): **`2.27s`** cold load, **`102.4 tok/s`** code rewrite (`5.33s`), `75.1 tok/s` at 4x concurrency, **`6.82s`** `T9` vision (`8/8` exact), **`5.13s`** `T5` logic (`3/3` exact), and **`0.228s`** warm TTFT at `45.3K` (`12.21 GiB` peak RSS).
  - `inkling-gguf` upgraded to `Unsloth b12651-mix-c7059d6` (Mac Metal + Windows CUDA12/Vulkan + Linux Vulkan, `Q8_0` KV unlocked) with `nokeepai/Inkling-2-Mini-Unbound-GGUF` (`v2.1` `IQ2_M / IQ3_M / Q4_K_M` + `mmproj-Q8_0` + `DSpark`; `IQ2_M` hit **`54.4 tok/s`** rewrite at `95.4%` DSpark acceptance and `3/3` on `T5`).
  - `oMLX` upgraded to **`0.8.3`** with Lightning MTP + 4-bit TurboQuant KV enabled by default, cutting peak RSS from `16.34 GiB` to **`9.39 GiB`** and `T9` vision from `53.0s` to **`27.46s`**.

Installer (`LocalBrain_2.4.9_aarch64.dmg`): `80,337,957` bytes (ad-hoc signed, not Apple-notarized), SHA-256: `16f32c2c8fc6f47a41ba3547cff67a0b38939d0dcf4a13f9165da75d06b48592`. Windows and Linux `2.4.9` installers are now also locally validated and published (see section above).

[Download Mac 2.4.9 (Apple Silicon DMG)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.4.9/LocalBrain_2.4.9_aarch64.dmg) · [Release v2.4.9](https://github.com/HackerChi-Hub/localbrain-releases/releases/tag/v2.4.9) · [M5 Pro Benchmark Archive](https://github.com/HackerChi-Hub/localbrain/blob/main/docs/benchmarks/INKLING_2_4_9_M5_PRO_BENCHMARK.md)

## Windows / Linux 2.4.8: Fix Model Completion Status, Installed Quant Auto-Focus, Cache Isolation & External Folder Removal

Version 2.4.8 systematically addresses the recurring issue where newly added catalog models still appeared incomplete after finishing download or could not be managed/removed from external folders:

- **Unified completion matching across flat folders, nested quant subdirectories & external libraries**: Combines nested quant weights (such as `Q2_K_XL/`) with shared repository-root components (`dspark`, `mmproj`, `Vision.strata`), stops failing external or pre-converted folders over optional `SHA256SUMS.txt` or raw pre-conversion filenames, auto-focuses already-installed quant tiers when reopening Discover, and isolates resumable cache byte counts by primary weight so uninstalled sibling tiers no longer report `11.2 GB cached`.
- **End-to-end management & honest removal prompts across all origins**: Fixes empty `recordPath` lookups on external library models (`origin === "library"`), distinguishes confirmation copy across `managed`, `library` (deletes model files on disk) and `reference` (unmounts reference without deleting source files), unifies target resolution across Home, Discover cards, Installed and Cache views, tightens managed `strata`/`sushi`/`splash` `.part`/`.partial` checks and non-macOS GGUF+DSpark engine routing, and adds catalog-wide cross-layout regression tests across all `CURATED_MODELS`.
- **Local installation validation & platform boundaries**: Windows x64 (`LocalBrain_2.4.8_x64-setup.exe`, SHA-256 `7c8c5af46d9132a23dd56533c9974d1ad10961122ae2cc48166034122cd6213e`) passed installation (`13,994` files matched), CUDA runtime verification, native GGUF Q2 tool round trips, and isolated UI checks against local `unsloth--Inkling-2-Mini-GGUF` (`Q2_K_XL`) and `strata-engine--Inkling-2-Mini-Strata` (`SQ-10`) directories plus disposable external library deletion; Linux amd64 (Debian SHA-256 `a786efb899f275008a910863d76332544344de3f46f583aa831cfbc55dcaaba0`, AppImage SHA-256 `132ee00849cc356968c7c7b96bfd106c2f2b75314a12fb3e04ff3d08fbdec259`) passed installation, startup and ext4 native DSH host checks on WSL2 Ubuntu 22.04 (not a bare-metal GPU or Linux model-inference validation; Strata inference on Windows/Linux remains untested). Shared Mac model-management code is fixed in source, while published Mac installers and `latest-darwin-aarch64.json` remain preserved at `2.4.7` pending native macOS build and validation.

[Windows x64 (2.4.8)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.4.8-win-linux/LocalBrain_2.4.8_x64-setup.exe) · [Debian amd64 (2.4.8)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.4.8-win-linux/LocalBrain_2.4.8_amd64.deb) · [AppImage (2.4.8)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.4.8-win-linux/LocalBrain_2.4.8_amd64.AppImage) · [SHA-256](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.4.8-win-linux/SHA256SUMS-2.4.8-WIN-LINUX.txt) · [Verification](https://github.com/HackerChi-Hub/localbrain-releases/blob/main/VERIFICATION-2.4.8-WIN-LINUX.md)

## Windows / Linux 2.4.7

Windows/Linux 2.4.7 passed local installation checks. Home now uses one model list without the separate PolyStrata explanation card; installation and connection actions are under Add model. Windows GGUF Q2, CUDA runtime and tool round trips passed; Debian/AppImage installation, startup and host checks passed on WSL2 Ubuntu22.04. Strata inference on Windows/Linux is untested; Locals remains Apple Silicon only. The full Python suite did not pass: Mac Locals tests lack the locals dependency, and the canvas-change assertion failed repeated runs. These are excluded from validated claims. Source CI could not run due to GitHub billing/spending limits; the author authorized publishing the validated scope first. Existing Mac packages are preserved.

[Windows x64](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.4.7-win-linux/LocalBrain_2.4.7_x64-setup.exe) · [Debian amd64](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.4.7-win-linux/LocalBrain_2.4.7_amd64.deb) · [AppImage](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.4.7-win-linux/LocalBrain_2.4.7_amd64.AppImage)



## Mac 2.4.7: Strata v0.2.20 Multimodal Engine, Inkling-2-Mini-Strata in Discover & Native Multi-Subagent Parallelism

Mac 2.4.7 (folding in and completing the `2.4.6` engine and concurrency upgrades) brings three major capabilities:

- **Managed Strata v0.2.20 (`0.1.66`) runtime & `Inkling 2 Mini · Strata` in Discover**: Adds `strata-engine/Inkling-2-Mini-Strata` (`SQ-10` 11.1 GB / `SQ-15` 15.0 GB / `SQ-20` 20.0 GB, all bundling the `636 MB` `Inkling-2-Mini-Vision.strata` shard and tokenizer), automatically provisioning the Strata Metal runtime on demand (`64K` native context, persistent prefix caching, and dual `204` CORS preflights for `tauri://localhost` and [View page：tauri.localhost](<http://tauri.localhost>)). Also fixes `inkling_runtime` shadowing local or managed `.strata` directories that contain `config.json` (`model_type: "inkling2_loop"`), and completes `.strata` download validation and update checks.
- **M5 Pro 64 GB `Inkling-2-Mini-SQ-15` verified probes**: `< 3 s` cold load; **`76.26 tok/s`** aggregate across 4 concurrent short prompts (`3.42x` over `22.30 tok/s` single); `T9` desktop screenshot (`8/8` model names & engine tags accurate) in **`7.339 s`** (`45.93 tok/s` decode); `T8` minimal code bugfix in **`16.512 s`** (`50.83 tok/s`); `T5` logic traps in `4.804 s` (Q1/Q2 exact; Q3 light-bulb mechanism right with a 1-letter slip); `T10` `45K` cold prefill `56.133 s` and warm follow-up in **`1.039 s`** (`0.236 s` TTFT).
- **Native Multi-Subagent parallel orchestration**: DeepSeek Harness (`subagents.mjs`) and chat settings integrate concurrent read-only subagent splitting and synthesis to saturate continuous-batching throughput on `Locals` (`100.84 tok/s` 4x vs `38.22 tok/s` single, `2.64x`) and `Strata` (4-file source audit reduced from `357.1 s` single to **`324.5 s`** parallel with `61.91 tok/s` peak worker; on `Locals`, 3 workers finished in `151.7–182.9 s` while 1 cross-reading worker trailed at `274.8 s`, bringing total wall clock to `351.5 s` vs `214.7 s` single).

The Mac installer (`LocalBrain_2.4.7_aarch64.dmg`) is `80,316,165` bytes (locally signed, not Apple-notarized), SHA-256: `8a3ca09ece28855c70c2fb216326a03207e39645060a48cf2b2f8533d32023ba`.

[Download Mac 2.4.7 (Apple Silicon DMG)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.4.7/LocalBrain_2.4.7_aarch64.dmg) · [Release Notes v2.4.7](https://github.com/HackerChi-Hub/localbrain-releases/releases/tag/v2.4.7)

## Mac 2.4.5: Fix Locals Large-Toolset DFA Overflow, Clean Unique Model Discovery & Complete 3-Way M5 Pro Benchmark

Building on Mac 2.4.4's `Locals NVFP4` channel, Mac 2.4.5 fixes two real-world integration bottlenecks and completes all 7 non-vision matched benchmarks across three model versions:

- **Automatic DFA fallback for DeepSeek Harness & large MCP toolsets**: `inkling_locals_server.py` keeps GPU-forced `--typed-tools` constraints for compact toolsets, and transparently falls back to untyped tool grammar when large or complex schemas exceed `150,000` regex chars or hit `400,000` DFA states / int16 limits—eliminating `400 DFA exceeds 400000 states`. Verified live on a 45-tool simulated DeepSeek + MCP SSE stream and a 12-tool `system + docfactory` dual deliverable workflow with zero errors.
- **Clean single-entry external model discovery & accurate symlink sizes**: Skips `_`-prefixed staging folders (`_src-thinkingmachines-Inkling-2-Mini`) and pipeline part subdirectories (`vae`, `draft`, `adapter`, `lora`, `mmproj`, `transformer`), excludes loose `*LoRA.gguf` / `mmproj-*.gguf` / speculative draft heads (`dflash`, `draft`, `mtp`) / encoder & embedding helper weights, updates `dir_size` to follow file symlinks on macOS (fixing `Locals-Inkling-2-Mini-Uncensored-MLX-nvfp4` from `0.6 GB` to its real `15.73 GB`), and suppresses symlink-backing base duplicates so only unique runnable entries appear.
- **Complete 3-way M5 Pro 64 GB benchmark (`T1–T10`)**: Across the 6 everyday coding, writing, and retrieval tasks (`T1/T2/T6/T7/T8/T10`, excluding the `T5` timeout), `Inkling-2-Mini-Locals` totaled `856.7 s`—**44.4% faster** than `Qwen3.8-27B Splash` (`1,540.1 s`) and **49.9% faster** than `Inkling-2-Mini oMLX` (`1,709.3 s`), completing `T7` interactive HTML + DocFactory DOCX in just **4 rounds / `270.7 s`** (`496.5 s` / `626.9 s`); `Qwen3.8-27B` still leads heavy logic (`T5` `3/3`) and native vision (`T3/T4/T9`).

The Mac installer (`LocalBrain_2.4.5_aarch64.dmg`) is `80,290,111` bytes (locally signed, not Apple-notarized), SHA-256: `4ad9f62a746aa81093329c8f75bdf4139f49e2fdb111a9d8b4745caca596e8a5`.

[Download Mac 2.4.5 (Apple Silicon DMG)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.4.5/LocalBrain_2.4.5_aarch64.dmg) · [Release Notes v2.4.5](https://github.com/HackerChi-Hub/localbrain-releases/releases/tag/v2.4.5)

## Mac 2.4.4: Isolated Inkling 2 Mini Uncensored · Locals NVFP4 Fast Path (Coexisting with oMLX Vision)

Mac 2.4.4 introduces an isolated managed runtime (`inkling-locals-env`, pinned to [Generated-Computers/Locals](https://github.com/Generated-Computers/Locals) `@ 40be2496`, `mlx 0.32.4`, `mlx-lm 0.32.2`, `llguidance 1.9.1`, `outlines-core 0.2.14`, `transformers 5.24.0`) for Apple Silicon (macOS 15+) that runs alongside the existing `inkling-omlx-env` (`oMLX 0.8.2`) without replacing it. From Discover, downloading `thinkingmachines/Inkling-2-Mini` automatically bundles `AtomicChat/Inkling-2-Mini-Uncensored-LoRA.gguf` (~18.18 GiB main weights, ~0.59 GiB MTP draft, ~41.8 MiB LoRA); on first start, the bundled `inkling_locals_server.py` launcher converts them offline into ~`16.2 GB` NVFP4 weights + a `0.64 GB` draft model and writes a `.ready` stamp so subsequent launches skip reconversion. External library scanning also recognizes pre-converted `Locals NVFP4` folders and displays a `Locals · NVFP4` chip on Home.

The `Locals` backend is positioned as a **text-only + tool-calling fast path** (`supports_vision: false`, launched with `--thinking --walk --typed-tools --temp 1.0 --top-p 0.95`), leveraging fused Metal kernels, 0.64 GB speculative draft decoding, and GPU typed-tool grammar; when native image analysis is needed, keep using `TokenAI-zer/Inkling-2-Mini-Uncensored-oQ4-mtp` on `oMLX 0.8.2`. Verified on M5 Pro 64 GB: automatic first-run conversion + load of upstream weights plus uncensored LoRA took `30.2s` (with warm stamp reuse ready in `3.0s`); pre-converted streaming chat, typed tool calls, and `enable_thinking: false` all passed through `responses_bridge.py`, and `oMLX` health/chat showed zero regression. In matched on-device runs, Locals cut `T8` code debugging from `123.7s` (with 3 `edit_file` argument errors on oMLX) to `63.8s` with 0 errors, sped `T2` 3D racing from `231.3s` to `151.3s` (`60 tok/s` file-write turn), and achieved `99.7%` prefix-cache hit (`0.92s` warm TTFT; `69.5s` cold 30K prefill) on `T10`—while `T5` multi-step adversarial logic timed out at `1500.1s` after hitting the `28,672` thinking cap twice.

The Mac installer (`LocalBrain_2.4.4_aarch64.dmg`) is `80,277,789` bytes (locally signed, not Apple-notarized), SHA-256: `862b37c7c5f98b24138b70a5f8378361f5e7694b59a9f76881d330feac5db157`.

[Download Mac 2.4.4 (Apple Silicon DMG)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.4.4/LocalBrain_2.4.4_aarch64.dmg) · [Downloads & Updates: LocalBrain Releases](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest)

<!-- win-linux-2.4.3:start -->
## Windows / Linux 2.4.3: Inkling downloads, DSpark and streaming fixes

Windows/Linux 2.4.3 passed local build, installation and validation, with a Windows installer, Debian package and AppImage. On 2026-11-23 the author approved publication with source CI billing/spending restrictions recorded. The existing Mac 2.4.3 package and independently maintained runtime are preserved.

Search Discover for Inkling 2 Mini and choose Q2_K_XL, Q3_K_XL or Q4_K_M. Main weights are approximately 9.14, 13.63 and 16.61 GB; the DSpark draft and vision projector bring total downloads to 10.18, 14.67 and 17.65 GB. Windows/Linux x64 use a separate pinned Unsloth GGUF engine. DSpark is enabled with three draft tokens; a missing draft is reported explicitly. Starting a model does not silently upgrade third-party engines.

**8 GB refers to VRAM, not total system RAM.** On my Windows RTX 4070 Laptop with 8 GB VRAM, 32 GB RAM and NVIDIA driver 621.01, Q2 passed code execution, tool round trips and simple image reading. In one matched 384-token test with the same prompt and seed, DSpark on delivered 28.37 tokens/s versus 15.34 with it off, about 1.85x. This is a decode comparison for that task, not a general speed guarantee. VRAM was nearly full; long answers can slow down and small output budgets can be consumed by reasoning. Q3/Q4 and Linux model inference remain untested.

Shared streaming fixes forward available bytes promptly and insert keepalive comments only between complete SSE frames. They address buffering delays and split JSON frames, alongside changes to long-task timeouts, engine-specific thinking budgets and output continuation. Decode speed excludes time to first token. Manually specified minimum RAM requirements are now compared with system RAM rather than mislabeled as VRAM.

Windows CUDA 12.8 requires a sufficiently recent driver; older drivers use Vulkan. Linux uses its own maintained Vulkan build. Linux package, startup and embedded-host checks run on WSL2 Ubuntu 22.04 and do not establish bare-metal GPU or model-inference support. Inkling currently uses f16 KV; an 8 GB GPU still relies on system RAM, with 32 GB recommended. Source CI could not run because of GitHub account billing/spending limits; local validation is recorded separately.
[Windows x64](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.4.3-win-linux/LocalBrain_2.4.3_x64-setup.exe) · [Debian amd64](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.4.3-win-linux/LocalBrain_2.4.3_amd64.deb) · [AppImage](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.4.3-win-linux/LocalBrain_2.4.3_amd64.AppImage)

[SHA-256](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.4.3-win-linux/SHA256SUMS-2.4.3-WIN-LINUX.txt) · [Verification](https://github.com/HackerChi-Hub/localbrain-releases/blob/main/VERIFICATION-2.4.3-WIN-LINUX.md)
<!-- win-linux-2.4.3:end -->

## Mac 2.4.3: Fix Large-Task Disconnections, Frame-Safe SSE Keepalive, Thinking Budgets & True Decode Metrics

Mac 2.4.3 resolves three issues affecting long single-file code generation, 3D mini-games and multi-step tool tasks. First, it eliminates SSE chunk buffering, split-frame corruption and hidden stream timeouts: switching `responses_bridge.py` event-stream relay from blocking `resp.read(4096)` to immediate `resp.read1(8192)` (matching `splash_bridge.py` to remove 20+ token buffering lag and mid-JSON 4 KB cuts), adding `createSseBoundaryTracker` in `local-wire` so `: keep-alive` is written strictly on idle complete `\n\n` frame boundaries, setting Inkling `oMLX` to `--sse-keepalive-mode comment` to prevent `malformed server-sent event JSON` drops, disabling Node `fetch` (Undici) default 300 s `headersTimeout / bodyTimeout` and `local-wire` / bridge read timeouts, and raising client stall tolerance to 15 minutes.

Second, the native DSH agent now enforces engine-specific thinking token budgets (`thinking_token_budget` for Splash, `thinking_budget` for Inkling/oMLX, `reasoning_budget_tokens` for llama.cpp) dynamically clamped to per-step capacity so long reasoning cannot starve code output; default per-turn max output rises from 16K to **32K** on 64 GB+ large-window Macs; and hitting `max-tokens` automatically guides the model to continue with chunked file writes (`write_file` + `append_file / edit_file`) instead of failing the run. Third, header speed and token metrics now exclude long-context prefill TTFT when calculating streamed decode speed (fixing `1.6 tok/s` dilution), add live 250 ms token and breakdown (`reasoning / toolArgs / content`) updates, and fix usage commit ordering.4.2 Inkling 2 Mini GGUF + DSpark under validation).

The Mac installer (`LocalBrain_2.4.3_aarch64.dmg`) is 80,263,046 bytes (locally signed, not Apple-notarized), SHA-256: `4477017197008f71c30de6a6c1a1ddcba101b8f9df7f32fb4b6810797e839e14`.

[Download Mac 2.4.3 (Apple Silicon DMG)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.4.3/LocalBrain_2.4.3_aarch64.dmg) · [Downloads & Updates: LocalBrain Releases](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest)

## Mac 2.4.0: Maximum Safe Context Across Models, Balanced oMLX Memory Guard & Prefix Caching

Mac 2.4.0 focuses on maximizing safe context length and sustained decode speed on Apple Silicon: Inkling 2 Mini (`inkling-omlx`) switches from `--memory-guard safe` (which capped 64 GB Macs around 33 GB and triggered repeated Metal buffer thrashing down to 2.4 tok/s) to `--memory-guard balanced`, drops `--no-cache` to enable prefix caching across multi-turn chats, and expands 64 GB Mac Inkling context to **96K** (**128K** on 96 GB+).

Across all MLX language models, the KV cache budget share of remaining free unified memory (after weights and OS/app reserves) rises from 50% to **70%** (+40% context headroom), while `llama.cpp` retains Q8_0 KV quantization and high-utilization dynamic planning so every model maximizes safe context without swapping. Windows and Linux public releases remain at 2.3.7.

The Mac installer (`LocalBrain_2.4.0_aarch64.dmg`) is 80,261,150 bytes (locally signed, not Apple-notarized), SHA-256: `d395275daf37460e32bf64c42c2730fbb2d9c3d5ce2746e1800347e796343549`.

[Download Mac 2.4.0 (Apple Silicon DMG)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.4.0/LocalBrain_2.4.0_aarch64.dmg) · [Downloads & Updates: LocalBrain Releases](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest)

## Mac 2.3.9: Adaptive Context & Output Headroom, Default LLM Auto-Compaction, True Inkling Thinking-Off & Unified External Model Management

Mac 2.3.9 addresses mid-reply truncation, compaction interruptions and external model cleanup: Inkling 2 Mini (`inkling-omlx`) now scales context and output limits dynamically with unified memory (24GB → 16K/8K, 32GB → 32K/12K, 48–64GB → 64K/24K, 96GB+ → 128K/32K), per-turn output budget across all engines increases from 20% to 30% of the active window (16K default on 64K windows; 12GB+ quantized checkpoints are no longer downgraded to 8K), and `mlx_lm.server` default max tokens rises to 16K. Both plain chat and tool-enabled chat now use LLM auto-compaction by default, smoothly falling back to window trimming instead of aborting the reply if a summary cannot be adopted.

The isolated `oMLX` runtime also translates thinking-off requests into `reasoning_effort="none"` + `thinking_budget=0` (verified `reasoning_tokens = 0`). External library scanning skips `results / isolated-profile / logs / tmp / temp`, promotes generic leaf folders (`weights / model / checkpoint`) to their parent model name, shows an `oMLX · MLX` badge, and enables verified deletion directly from Home. The chat token panel is also reworded into clearer memory capacity and token details. Windows and Linux public releases remain at 2.3.7.

The Mac installer (`LocalBrain_2.3.9_aarch64.dmg`) is 80,264,337 bytes (locally signed, not Apple-notarized), SHA-256: `f350a17acff699382b1d456dc8d4e01c87fc5f244427c0e1d21f164fc51b05e0`.

[Download Mac 2.3.9 (Apple Silicon DMG)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.3.9/LocalBrain_2.3.9_aarch64.dmg) · [Downloads & Updates: LocalBrain Releases](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest)

## Mac 2.3.8: Inkling 2 Mini & Uncensored on isolated oMLX

Mac 2.3.8 introduces an isolated managed runtime (`inkling-omlx-env`, pinned to `oMLX 0.8.2` + `mlx 0.32.4`) for Apple Silicon Macs on macOS 15 or later, bound strictly to loopback with inference and health-check routes only, 16K context and DSpark off by default. Discover now includes both the base [Inkling 2 Mini · MLX oQ4e-mtp](https://huggingface.co/mlx-community/Inkling-2-Mini-oQ4e-mtp) and the OpenUncensored-based [Inkling 2 Mini Uncensored · MLX oQ4-mtp](https://huggingface.co/TokenAI-zer/Inkling-2-Mini-Uncensored-oQ4-mtp) (~16.87 GB each), or you can register an existing local directory via "Use existing".

Once started under Home → Language Models, images attached in chat go straight to the running Inkling model alongside text chat and tool calls. Measured on a 64 GiB M5 Pro with standalone oMLX: the base build reached a median of 39.71 tokens/s on two sets of short Chinese prompts (vs. 32.65 tokens/s on 4-bit GGUF); the uncensored build passed text chat (35.33 tokens/s), native image reading and tool-call verification using about 16.48 GiB of unified memory. Long-context performance remains untested. Windows and Linux public releases remain at 2.3.7.

The Mac installer (`LocalBrain_2.3.8_aarch64.dmg`) is 80,255,421 bytes (locally signed, not Apple-notarized), SHA-256: `098c91c9515973b434a0142decd4c265a54eacd633e83dd7fddfebd81ab51905`.

[Download Mac 2.3.8 (Apple Silicon DMG)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.3.8/LocalBrain_2.3.8_aarch64.dmg) · [Downloads & Updates: LocalBrain Releases](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest)

## Mac 2.3.7 (with Windows source adaptation): FLUX 3 Image Klein generation and multi-reference editing

Version 2.3.7 ships on Apple Silicon Mac with full Windows x64 (and Linux) source adaptation for Black Forest Labs' 16-step flow-matching distilled generation and editing model [FLUX 3 Image Klein (Unsloth Dynamic 2.0 GGUF)](https://huggingface.co/unsloth/flux-3-image-klein-GGUF), preserving backward compatibility with `Qwen-Image-2.1-Turbo`, `Z-Image-Turbo`, `MiniMax H3-Image` and existing image workflows. The recommended mixed-precision `UD-Q4_K_XL` quant (SSIM 0.940, 3.66 GiB DiT) pairs with `Qwen3VL-4B-Instruct-Q4_K_M.gguf` (2.33 GiB) and public non-gated `vae/ae.safetensors` (0.31 GiB) for a 6.30 GiB total package pinned by per-file SHA-256—designed for 8 GB VRAM Windows laptops and 16 GB unified-memory Macs.

The managed GGUF image engine (`sd-cpp`) upgrades to official prebuilt `stable-diffusion.cpp` (`master-1106-532d2c1`): Metal on Apple Silicon, automatic CUDA 12 (with co-located `cudart` DLLs) or CPU selection with `--auto-fit` memory segmentation in the Windows runtime profile, and zero requirement for system Git/CMake build tools or the 5 GB `torch-env`—hosted on base managed Python with pure-stdlib PNG/JPEG/WebP header and alpha-channel verification. Windows source support unlocks the "Local Image Editing" Home card, the "Edit Image" Chat workbench tab and the `edit_image` MCP tool (up to 10 reference images total plus `[x1, y1, x2, y2]` 0–1000 normalized bounding-box layout prompts), while external-drive scanning recognizes multi-component GGUF image folders and skips `CACHEDIR.TAG` caches. Measured on M5 Pro 64 GiB: ~3.6 s cold start and ~6.5–7.4 GiB peak RSS across `1024×1024` generation, single-reference editing and `1248×832` two-reference bounding-box composition. Because GitHub Actions account billing/spending limits prevented the private-repository Windows CI job from starting, only Mac `2.3.7` is published in this batch while Windows and Linux retain their existing public packages (`2.3.4`) and per-platform update manifests.

The Mac installer (`LocalBrain_2.3.7_aarch64.dmg`) is 129,793,580 bytes (locally signed, not Apple-notarized), SHA-256: `bc5c9039aeb9bc0fda3bd3175605ed0c009ffd0538c7e7146f6381e56086ff91`.

[Download Mac 2.3.7 (Apple Silicon DMG)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.3.7/LocalBrain_2.3.7_aarch64.dmg) · [Downloads and updates: LocalBrain releases](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest)

## Mac 2.3.6: runtime maintenance queue and recipe-receipt self-healing

Version 2.3.6 resolves three maintenance and diagnostics blockers in Settings → Runtime and Diagnostics. First, closing a native confirmation dialog and returning focus to the main window no longer lets a background read-only inventory refresh collide with the maintenance queue, and persisted paused queues are automatically reconciled on startup refresh—removing already-ready items while pinning active holders, elapsed seconds, pause controls and errors to the top of the page alongside a non-destructive "Reset maintenance queue" action that preserves installed runtimes, models and download caches.

Second, managed standalone environments (Drama 3 speech, H3-Image, Wuli H3, Pika H3 and LTX) now expose verification in `partial` state and automatically run their recipe probes before backend startup or re-installation when a receipt stamp is missing: compliant environments reconstruct their receipt stamp in place, while mismatched dependencies return classified diagnostics instead of a generic "not installed" message. Third, official engine update checks now query six repositories concurrently with bounded timeouts (5s connect / 12s total), archive downloads enforce a 45s stall timeout, and `mlx-serve`/`sushi` cache filenames and same-tag archive-index digests are deduplicated.

The Mac DMG is 80,252,996 bytes, locally signed and not Apple-notarized. Public Windows and Linux packages remain at 2.3.4. Mac DMG SHA-256: `7cf3407b6e7f86341f5c18b8f2597c35887e84ccdc435e438a4fe27aba6cbf1b`.

[Download Mac 2.3.6 (Apple Silicon DMG)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.3.6/LocalBrain_2.3.6_aarch64.dmg) · [Downloads and updates: LocalBrain releases](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest)

## Mac 2.3.5: underlying compatibility layers and managed runtime baselines

Version 2.3.5 upgrades both LocalBrain's embedded agent compatibility layer and its Mac managed runtime baselines. The embedded task kernel moves to official `0.2.2-rc.3` (Cordis 4.1.0 with the standalone native tool executor plugin) paired with bundled Node `24.22.3`; all 67 host, Chinese compaction, on-demand tool catalog and durable recovery regressions pass while keeping checkpoints from `0.1.5-rc.3` through `0.2.1-rc.5` readable. Source compatibility on Windows and Linux now accepts PolyStrata `0.1.45` engine build stamps alongside `0.1.44.1`, and the Torch image environment recipe converges to official `diffusers==0.43.0`.

On Apple Silicon Mac, managed installation baselines advance to [Splash 1.7.0](https://github.com/incoai/splash/releases/tag/1.7.0), [Sushi 1.6.0](https://github.com/beamivalice/sushi/releases/tag/v1.6.0) (adding `deepseek_v41` pack recognition), [mlx-serve 26.11.2](https://github.com/ddalcu/mlx-serve/releases/tag/v26.11.2), llama.cpp `b12477`, Prism `prism-b12128-d7b2896` and Trivy `0.76.2`. Existing users can check and apply upgrades in Settings → Runtime and Diagnostics; prior baseline installs stay recognized, rollback slots and model weights are preserved, and launching a model never triggers implicit network updates. Six official Mac archives passed SHA-256 and CLI probes locally, and Splash 1.7.0 passed regular and strict LLGuidance tool-grammar boundary checks across standard Qwen3.8-27B, uncensored 27B and Swift 1.5 tokenizers. This installer also includes the MiniMax H3-Image native text-to-image and reference editing workflow introduced in 2.3.4 (macOS 26+).

The Mac DMG is 80,248,232 bytes, locally signed and not Apple-notarized. Public Windows and Linux packages remain at 2.3.4. Mac DMG SHA-256: `61e3e6f35158dff35575a0ed76b00f437185d7e6a42659bf746438a5f4cbb40f`.

[Download Mac 2.3.5 (Apple Silicon DMG)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.3.5/LocalBrain_2.3.5_aarch64.dmg) · [Downloads and updates: LocalBrain releases](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest) · [Splash 1.7.0 release notes](https://github.com/incoai/splash/releases/tag/1.7.0) · [Sushi 1.6.0 release notes](https://github.com/beamivalice/sushi/releases/tag/v1.6.0)

## Mac 2.3.3: managed Splash 1.6.0

New managed Splash installations on Mac use 1.6.0. Existing users can check for runtime updates in Settings → Runtime and Diagnostics and confirm the Splash upgrade there. LocalBrain verifies the official archive and service interface, keeps the previous release for rollback, and reuses existing model weights.

The upstream release focuses on request scheduling under memory pressure, cache reclamation, engine recovery and improved support for split GGUF files. Speed depends on the model, draft compatibility and concurrent load.

The installed app ran an existing Qwen3.8-27B-4bit model with a 256K serving window and passed Chinese chat, streaming and a strict tool-argument round trip. The actual engine sequence was 1.5.0 → 1.6.0 → 1.5.0 → 1.6.0. The chat checks used short prompts.

The Mac DMG is 75,350,839 bytes, ad-hoc signed and not Apple-notarized. Windows and Linux remain at 2.3.2. SHA-256 `50755c412ccacccbe1350aab9026aa561b137e8d7c0d161fdce8344adc8d1983`.

[Download Mac 2.3.3](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.3.3/LocalBrain_2.3.3_aarch64.dmg) · [Release notes](https://github.com/HackerChi-Hub/localbrain-releases/releases/tag/v2.3.3) · [SHA-256 file](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.3.3/SHA256SUMS-2.3.3-MAC.txt) · [Verification scope](https://github.com/HackerChi-Hub/localbrain-releases/blob/main/VERIFICATION-2.3.3-MAC.md) · [Upstream release notes](https://github.com/incoai/splash/releases/tag/1.6.0)

## Mac 2.3.2: Android read-only commands and nuclei template filters

Android device sessions gain a fixed read-only command set: SELinux, kernel, uptime, `/data` space, battery, boot completion and third-party package count. Commands are hard-coded; the model can only pick this check and cannot pass free-form commands or arguments. Device sessions stay read-only.

Web checks can filter nuclei templates by tags, severity and template ID inside the selected profile. Paths, spaces and high-risk tags are rejected; template IDs or the full profile raise sandbox memory to 1024m so thousands of templates are not OOM-killed. Reports record the filter and loaded count, and at least 50 templates must load without a filter.

Verified: nuclei hits CVE-2021-41773 (high) on `httpd:2.4.49`, a self-written PoC reproduces the traversal and target-level verification returns `accepted=true`; the Juice Shop login SQL injection reproduces too.

## Mac 2.3.1: four PoC languages, UDP and wider device coverage

Self-written PoCs now cover real devices: python, sh, node and go all run inside the isolated sandbox, and the same authorised port carries both TCP and UDP, so SNMP, SSDP, mDNS and CoAP are no longer skipped for being UDP-only. Scripts still reach only the authorised address and ports through the proxy, and destructive operations stay rejected.

PoC results are no longer just self-reported: a target can carry its own SHA-256 verifier, submitted by `grant_id`, and exported reports ship with a byte-level manifest. Verification only answers whether the candidate sits inside the read window and whether the digest matches — never whether the candidate is right.

Device coverage adds five profiles (host, network device, IoT, mobile, firmware); Android read-only checks include the marketing name so models stop guessing the model from its code; firmware can be simulated in an offline QEMU sandbox, off by default and explicitly confirmed, with the boot log visible in the UI.

Two tighter rules: delivery refuses internal evidence paths as final artifacts, and bracketed IPv6 entries in `NO_PROXY` (such as `[::1]`) are normalised so the downloader's network setup no longer fails.

Verified locally: all four languages complete execute → read report → verify → export; a real Android phone returns eight read-only properties; QEMU boots SeaBIOS inside the sandbox. Only Mac 2.3.1 ships; Windows and Linux stay on 2.2.9.

## Mac 2.3.0: Drama 3 voice cloning, long-form speech and segment editing

Fish Audio Drama 3 now follows one speech workflow: choose the model and your own reference voice, then enter the full script. To change a time, number or delivery later, select a segment in the project and regenerate it. Other audio stays intact, and the complete new version is saved alongside the original script and audio.

Mac uses the [community MLX 4-bit conversion of Drama 3](https://huggingface.co/mlx-community/fish-audio-drama-3-4bit), not an official Fish Audio Mac release. The [original model and documentation](https://huggingface.co/fishaudio/drama-3) are linked separately. Import complete existing weights without downloading them again. Drama 3 has a separate speech environment, leaving existing language-model, speech and transcription environments unchanged. Read the current original-model and conversion-repository licenses before downloading or commercial use.

### Use your own voice

1. Find Drama 3 in Discover and download or import existing weights; only missing files need downloading. Prepare or verify its dedicated speech environment in Settings → Runtime and diagnostics.
2. In Settings → Speech synthesis, select your reference recording and enter an accurate transcript of that recording. Check both together whenever you change the recording.
3. Open speech synthesis from Home or Chat → Local media tools → Speech, select Drama 3, enter the script and generate. Both entries share the selected model and reference voice. Play the result or open its output file when complete.

### Control delivery and emotion

The delivery field can describe a light, natural voice with a hint of a smile, or a calm explanation. The app converts this into the bracketed delivery cue accepted by the model. You can also place native tags such as `[laughs]`, `[sighs]` and `[whispers]` in the script. Audition a short passage before applying a delivery to a long script; results vary with the text and reference voice.

Exact speed, forced language and millisecond-accurate pauses are not supported; unsupported parameters produce a clear error. Free-form descriptions are not promised as a stable, measurable emotion-strength control.

### Save a long script and edit it later

Submit the full script. Native model chunking carries the first and previous chunks as context. The app saves the full text, native audio segments, complete WAV, project, settings and logs without deleting words or compressing duration. Open the resulting speech project, select a segment, change its words or delivery and choose the action to regenerate only that segment. Compare the saved new version with the original.

The edit unit is **one complete segment**. Other segments remain byte-identical; the selected segment is regenerated and losslessly assembled into a new output without overwriting the original. This differs from sample-level audio infilling or the official server's historical VQ continuation interface. Audition the new segment's pacing, length and joins. New requests report an occupied generator rather than interrupting active synthesis.

### What was verified in the installed app

An independent HTTP test generated three native segments and 45.929 seconds of audio from a 211-character script. Editing only the middle segment saved a 36.409-second version while the other two segments remained byte-identical. The installed native UI separately generated two segments totaling 24.335 seconds; changing the first segment's time from three to four and its delivery saved a 24.102-second version with the second segment unchanged. Independent transcription read back the new time as 4 p.m. Voice similarity, emotional naturalness and join quality still require listening; transcription scores are not audio-quality ratings.

All 15,655 installation entries, permissions and links match the build. App signature, updater signature and DMG integrity checks passed. The app is locally signed and not Apple-notarized. Frontend 1,671 tests, Rust 478 tests and 399 managed-Python cases passed, with separate skipped or ignored cases. Long-form execution was exercised; hours-long output and a fresh online environment installation on a new machine were not separately verified.

[Download Mac 2.3.0 (Apple Silicon DMG)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.3.0/LocalBrain_2.3.0_aarch64.dmg) · [Release and updates](https://github.com/HackerChi-Hub/localbrain-releases/releases/tag/v2.3.0) · [Full verification](https://github.com/HackerChi-Hub/localbrain-releases/blob/main/VERIFICATION-2.3.0-MAC.md)

The installer is 75,327,316 bytes, about 75.3 MB. SHA-256: `1f5140a4ce612651ac01c7c1116395044fda71e2d186e9f7bf412f804a1743fc`. This release updates only Mac to 2.3.0; Windows/Linux retain their released 2.2.9 packages, signatures and platform-specific manifests. Existing models, environments, data and active tasks are unchanged. Older text, images and release records below retain their dates and verification scopes; use this section and the download table for current downloads.

## Windows / Linux 2.2.9: distinguish installed runtimes from offline containers

Settings → Runtime and diagnostics counts only confirmed missing or incomplete components in the install-missing action. When the container service is disconnected, existing tools are no longer collectively presented as needing reinstallation. Images and volumes remain unverified: start the container service, then refresh. Failed queries retain a specific reason instead of becoming an empty inventory. Installing a managed copy of an existing external tool still requires a separate selection.

The runtime page reloads inventory after maintenance, on entry and when the window becomes active, reducing stale status. Windows x64 ships an installer; Linux amd64 ships Debian and AppImage packages. This batch verifies Linux installation and startup on Ubuntu 22.04 WSL2/Xvfb, not bare-metal GPU operation.

Mac 2.2.9 was published independently during this build; its installation assets and updater manifest are preserved. H3, LTX and Pika video backends remain Apple Silicon Mac only. Newly researched models are not integrated in this batch, and user drivers, model weights and special inference engines are not upgraded.

[Windows](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.2.9-win-linux/LocalBrain_2.2.9_x64-setup.exe) · [Debian](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.2.9-win-linux/LocalBrain_2.2.9_amd64.deb) · [AppImage](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.2.9-win-linux/LocalBrain_2.2.9_amd64.AppImage) · [Verification](https://github.com/HackerChi-Hub/localbrain-releases/blob/main/VERIFICATION-2.2.9-WIN-LINUX.md)

## Mac 2.2.9: separate installed components from service connectivity

Installed tools were incorrectly counted as 13 missing components when their container service became unreachable. The inventory now shows an unverified state, restores connectivity before reading tools, and does not treat a failed query as missing files.

Open Settings → Runtime and diagnostics. The top counter includes only confirmed missing or incomplete components. Installed components do not offer duplicate installation. Existing container services, package managers and build tools are retained without per-item uninstall actions. The foreground page refreshes every 30 seconds and immediately when returning; maintenance pauses polling.

Container startup waits for an actual service response. An “already running” message alone no longer establishes readiness. Historical failures remain expandable, while a recovered service reports that current detection is ready. Unavailable connections preserve disks, images and data without automatically restarting or rebuilding a VM.

The November 5 installed native UI identified 27 managed components and three existing system dependencies, with zero missing and zero unverified. Selecting Sushi, system-dependency buttons, historical error details and manual refresh were exercised in the actual app. All 15,653 installed child entries, modes and links match. Model/runtime directory fingerprints, configuration and the video library are unchanged. App/updater signatures, disk-image integrity and mounted contents passed verification. Locally signed, not Apple notarized. This batch generated no new videos; earlier video tests and screenshots retain their original dates.

[Download Mac 2.2.9 (Apple Silicon DMG)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.2.9/LocalBrain_2.2.9_aarch64.dmg) · [Release and updates](https://github.com/HackerChi-Hub/localbrain-releases/releases/tag/v2.2.9) · [Acceptance record](https://github.com/HackerChi-Hub/localbrain-releases/blob/main/VERIFICATION-2.2.9-MAC.md)

The DMG is 75,310,516 bytes, approximately 75.3 MB. SHA-256: `8323c521ec6d0fb39fcd838a1c38636e775381559c9211213ec24ead39dc342a`. Existing Windows/Linux 2.2.8 packages, signatures and independent update manifests remain unchanged. Older text, images and acceptance records are retained; current downloads follow this section and the download table.

## Mac 2.2.8: immediate video-size validation and archive safety fixes

The public Mac build incorporates the later archive-safety fix and the resolution controls from the previous candidate. Select a model, then a common preset or custom dimensions. Legal sizes, alignment, side lengths and pixel-area limits are shown immediately. Invalid input remains unchanged until the user selects a correction; the app never silently resizes, trims or reduces quality.

![Immediate size validation, November 2 installed-app acceptance](/obsidian-assets/localbrain-local-ai-box/2.2.8-resolution-validation.png)

Memory guidance separates the engine budget from currently available memory. Unknown peaks remain advisory; execution retains the requested parameters within the runtime budget. Relative pixels and frames are not presented as a precise memory prediction.

![LTX dimensions and memory guidance, November 2 acceptance](/obsidian-assets/localbrain-local-ai-box/2.2.8-ltx-resolution-memory.png)

Source archives are validated against POSIX and Windows path rules before extraction. Absolute paths, drive paths, traversal, symlinks, hard links and special files are rejected. Valid archives extract normally and existing source trees are reused. Models, runtimes, configuration and recording assets are preserved.

The November 3 build is installed. All15,653 entries, modes and links match; app/updater signatures, trusted comments and the disk image passed verification. Locally signed, not Apple notarized. Eight tests exercised the installed extraction code; real system-MCP file writing and reading passed. The main frontend suite passed1,668, Rust474, Python395 unit cases plus two standalone scripts, and DSH53, with explicit skipped/ignored cases. Native accessibility read back version2.2.8, existing models and zero running services. The native automation service was unavailable; this batch did not repeat all clicks or generate new videos. Six November2 clips and native resolution checks remain separate historical evidence.

[Download Mac 2.2.8 (Apple Silicon DMG)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.2.8/LocalBrain_2.2.8_aarch64.dmg) · [Release and updates](https://github.com/HackerChi-Hub/localbrain-releases/releases/tag/v2.2.8) · [Verification](https://github.com/HackerChi-Hub/localbrain-releases/blob/main/VERIFICATION-2.2.8-MAC.md)

The DMG is75,294,743 bytes. SHA-256: `4b66333e2778a637291e069fd2bd7cd7836b3e07f3877cf4bd3795e3ca2e2481`. Existing Windows/Linux2.2.8 installers, signatures and manifests remain unchanged. Older sections retain their original version context; current downloads follow this section and the download table.

## Windows / Linux 2.2.8: current resources and cross-platform archive checks

This Windows/Linux batch updates the application and bundled tool packages to 2.2.8. Source extraction checks both POSIX and Windows path conventions, rejecting absolute paths, drive paths, parent traversal and links while preserving existing sources and runtimes.

Installed Windows checks cover migration of five supported modules from2.2.4 with rollback retained, an existing Qwen3.8 2B request, document read/write and maintenance state. Debian and AppImage checks cover packaged resources, host initialization and startup under WSL2/Xvfb. The model request and document tools are separate checks, not an autonomous complex-task benchmark.

H3, LTX, Pika and video enhancements remain Apple Silicon Mac only; this batch adds no Windows/Linux video backend. Newly researched Bonsai, LFM3 and low-VRAM image options are not integrated. The public Mac release stays at2.2.7; six videos generated in the Mac2.2.8 candidate are separate evidence. Existing user models, drivers, special engines and configuration are preserved.

[Windows](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.2.8-win-linux/LocalBrain_2.2.8_x64-setup.exe) · [Debian](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.2.8-win-linux/LocalBrain_2.2.8_amd64.deb) · [AppImage](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.2.8-win-linux/LocalBrain_2.2.8_amd64.AppImage) · [Verification](https://github.com/HackerChi-Hub/localbrain-releases/blob/main/VERIFICATION-2.2.8-WIN-LINUX.md)

## Mac 2.2.7: choose a model, then its video capabilities

Video enhancements now follow one workflow: prepare the model and optional capabilities in Discover, then select the model, generation method, enhancement and parameters in chat before generating. Four/eight-forward acceleration belongs to 8-bit MiniMax H3; endpoint Transition and Layout to Render belong to LTX-2.5. Standard generation remains available; H3 acceleration is off by default.

![Discover: H3 acceleration](/obsidian-assets/localbrain-local-ai-box/discover-h3.jpg)

![Discover: LTX capabilities](/obsidian-assets/localbrain-local-ai-box/discover-ltx.jpg)

Four capabilities reuse two base models. Complete converted H3 8-bit weights skip approximately 41.4 GB of original backbone weights. Connect a prepared directory with the existing-files selector; new users review the missing shared files, adapters and runtime before installation. Models, conversions, caches and outputs stay in the selected directory, including external disks. Downloads support pause, validated resume and pinned checksums. Installation never starts generation.

1. Find 8-bit MiniMax H3 or LTX-2.5 in Discover, connect existing files and install or enable the required capability.
2. Open the unified workspace through “Go to use”, then select the model. H3 offers standard sampling, four or eight forwards; LTX offers text generation, endpoint Transition or Layout to Render.
3. Supply first/last images for Transition; for Layout, supply an equally long 24-fps driving video and an aligned appearance image. Set dimensions, frame count and seed.
4. Generate, preview, locate the file or reference it in chat. Receipts retain actual parameters, elapsed time and logs.

Layout needs official access approval and a local Hugging Face token; the app never accepts account-data-sharing terms for users. Imported assets are referenced and retained when disabled. Uninstall removes only an adapter downloaded and registered by the app, preserving shared models, runtime, inputs and final videos. An occupied backend blocks a new job without stopping other models. Pika was not downloaded again, and the app does not silently reduce dimensions or decoding precision.

### Four real short-video calls in the installed app

Each call used the installed 2.2.7 native interface on an M5 Pro with 64 GB, the same toy-car prompt, seed 22704 and 24 fps. Approximately one-second samples establish successful calls, not five-second 720P performance. Peaks below are MLX active allocations, not total system memory.

|Capability|Actual output|Elapsed|MLX active peak|
|---|---|---:|---:|
|H3 four forwards|256×256, 22 frames, approximately 0.92 s|21.56 s|25.63 GiB|
|H3 eight forwards|256×256, 22 frames, approximately 0.92 s|25.96 s|25.63 GiB|
|Transition|384×256, 25 frames, approximately 1.04 s|27.61 s|21.81 GiB|
|Layout|384×256, 25 frames, approximately 1.04 s|33.28 s|24.57 GiB|

![H3 four-forward sample frames](/obsidian-assets/localbrain-local-ai-box/h3-4-contact.jpg)

![H3 eight-forward sample frames](/obsidian-assets/localbrain-local-ai-box/h3-8-contact.jpg)

H3 receipts confirm four/eight actual forwards and 208 attached layers, with full 32-bit video decoding. Reduced sampling compute does not guarantee equal detail for every scene.

![Transition sample frames](/obsidian-assets/localbrain-local-ai-box/transition-contact.jpg)

Transition uses the 2.3 adapter with the 2.5 eight-bit distilled base in a compatibility recipe, matching 576 adapter pairs. This is not full native 2.3 acceptance.

![Layout sample frames](/obsidian-assets/localbrain-local-ai-box/layout-contact.jpg)

Layout uses an explicitly prepared 25-frame driving clip; the original 81-frame source remains intact. All 480 adapter pairs attach and both control stages complete. Inputs must match the requested length; the app does not silently trim or retime them. All four outputs passed video/audio decoding and dimension/frame checks. Original audio is retained; an audio stream does not establish loudness, dialogue quality or synchronization. High-resolution, long-form and complex scenes still require separate evaluation.

### Download and installation checks

The Apple Silicon Mac 2.2.7 DMG is 92,790,171 bytes, approximately 92.8 MB. All 15,652 built, mounted and installed entries, permissions and links match. App/updater signatures and disk-image verification passed; locally signed, not Apple-notarized. Rust 474 and frontend 1660 tests passed with explicit ignored/skipped cases; 49 Python files passed. A complete clean-machine large-model download and Windows/Linux video inference were not tested in this batch.

[Download Mac 2.2.7 (Apple Silicon DMG)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.2.7/LocalBrain_2.2.7_aarch64.dmg) · [Downloads and updates](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest) · [Acceptance record](https://github.com/HackerChi-Hub/localbrain-releases/blob/main/VERIFICATION-2.2.7-MAC.md)

SHA-256: `a0eea9853c6f5c8f8ff142749257c6ae4e5b426bb1a75f0646c21a9f3523c89f`.

This batch updates Mac only; Windows/Linux stay at 2.2.4. Historical sections and images below retain their original conditions and platform boundaries.

## Windows / Linux 2.2.4: retain startup errors and upgrade internal tools

Startup failures retain their actual cause after process cleanup. Bundled tools follow the host version, fixing skipped updates under a permanent 1.0.0 version; custom plugin installation remains closed.

Isolated native Windows acceptance migrates the 2.2.2 app's1.0.0 modules to 2.2.4 with rollback versions retained. Paste copies, maintenance receipts, an existing 2B request and real document calls are checked separately.

Pika H3 Flex currently requires Apple Silicon/MLX; Windows/Linux reports unsupported, without borrowing Mac generation results or downloading Pika weights.

DSH 53 passed per platform; Windows Rust 454 passed/37 ignored; frontend 1650 passed/2 skipped; 14 adapters and 7 queue tests passed; 46 Python files (44 unittest files, 375 cases and two scripts) plus 7 security tests passed. A 400ms task-start test initially failed; bounded readiness polling and cleanup before assertions passed the full rerun. Linux acceptance is Ubuntu22.04 WSL2/Xvfb resources and startup, not bare-metal GPU or media inference. See verification for source CI restrictions and this batch's publication status.

[Windows](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.2.4-win-linux/LocalBrain_2.2.4_x64-setup.exe) · [Debian](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.2.4-win-linux/LocalBrain_2.2.4_amd64.deb) · [AppImage](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.2.4-win-linux/LocalBrain_2.2.4_amd64.AppImage)

The Mac section below retains its original independent acceptance scope; current Windows/Linux status is described above.

## Mac 2.2.4: Pika H3 Flex text and first-frame video with audio

Pika H3 Flex is integrated into the main LocalBrain project. Generate a short clip from text or supply one local image as its first frame. The current pipeline uses six steps and 124 frames at 24 fps, producing approximately 5.17 seconds of video with audio. Last-frame conditioning, multiple references and automatic continuation are not implemented. It uses the Pika-specific adapter rather than substituting Wuli or ordinary H3 weights.

Use an Apple Silicon Mac with macOS 26 or newer; 64 GB of unified memory is recommended. Original files require approximately 78.2 GB, with another 23 GB for Q8 conversions and the adapter. Complete files and valid partial downloads are reused. Originals, conversions, cache and receipts stay in managed storage, and Pika has a separate runtime. Existing models and environments are retained. Finish other large-model tasks and release their memory before video generation.

To use it:

1. Prepare Pika H3 Flex in Discover; reuse existing files when available.
2. Install or verify its separate environment in Settings → Runtime and diagnostics.
3. Select the existing Pika model in Settings → Multimedia backends → Video generation and save.
4. Choose the video tool in Chat, then Text only or First-frame reference. Start with 256×256 or 448×256, six steps and 124 frames.

Earlier development verification on the same day used an M5 Pro with 64 GB, 256×256, six steps and a fixed seed. Text generation took 63.71 seconds and first-frame generation 64.12 seconds; observed engine peaks were 25.658 GiB and 26.540 GiB. A previous installed-app MCP call produced a 448×256 clip in 102.90 seconds. All three clips had 124 frames and 32 kHz stereo audio, with decoding and non-silence checks completed. These are single-machine samples, not a cross-device speed promise; audio signal checks do not replace a listening-quality assessment.

![Earlier Pika text-generation sample: first, middle and last frames](/obsidian-assets/localbrain-local-ai-box/pika-text-contact.jpg)

![Earlier Pika first-frame sample: first, middle and last frames](/obsidian-assets/localbrain-local-ai-box/pika-first-frame-contact.jpg)

This main-project rebuild is installed. All 15,401 entries, permissions and links match the DMG and updater archive. App and updater signatures pass; the app is not Apple-notarized. Thirteen targeted Pika/media-interface tests passed; merge-stage records also include 467 passing Rust tests and 1,650 passing frontend tests. This rebuild did not download models again or run video generation; the author chose to verify text and first-frame output personally. Internal tool packages follow the host version and defer switching while related tasks are active, fixing skipped same-version package upgrades and filtering of non-default media models.

Only Mac receives a new installer in this batch. Windows/Linux retain their independently released 2.2.2; Mac Pika results do not establish support on those platforms. [See verification and actual test scope](https://github.com/HackerChi-Hub/localbrain-releases/blob/main/VERIFICATION-2.2.4-MAC.md).

[Mac 2.2.4 release page](https://github.com/HackerChi-Hub/localbrain-releases/releases/tag/v2.2.4) · [Download Mac 2.2.4 (Apple Silicon DMG)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.2.4/LocalBrain_2.2.4_aarch64.dmg)

Mac DMG SHA-256: `63f040f7ea65df5afe4a28b8e7d9b64c4686db0ed2772ee81b6b70dd3a8495a0`.

## Mac 2.2.3: show actual startup failures

Mac 2.2.3 fixes a misleading backend-removed error during model startup. Each attempt retains its exit status and bounded log even when status polling reaps the process first. Sushi residency-budget and context-cache errors show the engine’s actual figures. Models and runtimes are retained. The app does not silently change parameters, raise system memory limits or download weights again. If the requested budget exceeds the limit, reduce the budget or context manually in Settings → Runtime and diagnostics before retrying.

The installed Mac app verified the actual preflight error from Home, restored controls and retained model cards. All 15,639 entries, permissions and links match, and the configuration hash is unchanged. Rust results are 462 passed and 39 ignored; app signing, updater signature verification and DMG validation passed. The app is not Apple-notarized. On 2026-10-31 the author approved a batch-specific exception for the source documentation CI billing restriction; local checks are not a remote CI pass. Windows/Linux remain at independently released 2.2.2.

[Mac 2.2.3](https://github.com/HackerChi-Hub/localbrain-releases/releases/tag/v2.2.3) · [Mac 2.2.3 DMG](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.2.3/LocalBrain_2.2.3_aarch64.dmg)

SHA-256：`ad556e3ef043c5e592e27a642eb876b3c4a635ccc68d6b8470c04cf02442efc3`


## Mac 2.2.2: consistent runtime controls and pasted attachments

Mac 2.2.2 has passed installed-app verification and is publicly released. Windows/Linux 2.2.2 were published by a separate build; see their [platform-specific verification](https://github.com/HackerChi-Hub/localbrain-releases/blob/main/VERIFICATION-2.2.2-WIN-LINUX.md). This section describes the Mac update; historical text and screenshots retain their original dates and test conditions.

In Settings → Runtime and diagnostics, equivalent actions now share the same name, button style and order: Install, Update, Verify, Roll back, Uninstall and Clear cache. Current and rollback versions and check times appear in the information area, keeping long version strings out of the buttons. Ready ordinary components do not offer another installation; cache cleanup and rollback appear only when their corresponding data exists. Existing external Docker services, package managers and build tools are detected, reused and preserved.

Check runtime updates only queries official version information. Updating requires confirmation, and starting a model never updates its engine automatically. The installed app updated six independent engines to these versions while preserving their previous environments:

| Component | Version installed in this round |
| --- | --- |
| Splash | 1.5.0 |
| Sushi | 1.4.1 |
| Music and image editing, mlx-serve | 26.10.3 |
| GGUF text and vision, llama.cpp | b12018, official rolling build |
| Ternary-model engine, Prism | prism-b10831-9d9efea |
| Offline component checks, Trivy | 0.76.1 |

Updates validate the official archive and launch interface before switching to an independent directory. Failed validation preserves the old environment. Rollback also checks files and related task state. The installed app completed a real Trivy 0.76.1 → 0.75.0 → 0.76.1 round trip, ending at 0.76.1. Shared Python and Torch dependencies retain the tested combinations rather than receiving an unrestricted bulk upgrade.

Maintenance results persist across reopening: before/after versions, no upgrade needed, reused cache, downloaded content, database time or a failure reason. This round reused one valid device-database cache and two container-database caches, explicitly reporting that nothing was downloaded. Web-checking rules were actually updated and verified. Unknown progress shows the processing stage; percentages require actual download byte counts. An unrelated model startup no longer blocks independent database maintenance. Related environments in use report that the operation was not executed and the current task was preserved.

Splash 1.5 launch-argument detection is also fixed. Wrapped help descriptions had been misclassified as positional arguments, causing an exit before loading weights; the parser now follows actual argument declarations. Existing Qwen3.8 27B weights completed text and image-understanding requests without downloading them again. Initial startup included upstream calibration and warmup: approximately 2 minutes 14 seconds to readiness, with about 5 seconds spent loading weights. Those are separate measurements.

The composer accepts pasted Finder images, text files and videos, as well as copied image pixels. Attachments wait in the draft area and are read only after sending. In the installed app, a three-file request correctly returned the text file's first line and identified an orange-yellow square and cyan circle. It also explicitly reported that the video was a local file reference with no frames or audio read. Video attachment references are supported; video understanding still needs the corresponding capability. Cancelling removes the image copy created by this paste while preserving the original files.

Embedded DeepSeek Harness is adapted to 0.2.1-rc.5 and updates with the app. An actual multimodal conversation completed in the installed version. Checks passed for 458 Rust tests, 1650 TypeScript tests, 14 adapter tests and 53 core regression tests; additional skipped and ignored tests remain documented. All 15,638 files, permissions and links matched across the build, disk image and installed app, and application/updater signature checks passed. The Mac app remains locally signed and not Apple-notarized. Windows/Linux native hardware was not tested in this round. Temporary verification conversations were removed; detailed records remain local.

Mac 2.2.2 DMG SHA-256: `8304011e22eda8b7e2b6947ae3ba226ceb5412233b3679880702abdc238526d4`. The GitHub source documentation job could not start because of account billing restrictions. On 2026-10-31 the author explicitly approved this Mac release exception based on local checks and installed-app verification; this is not a remote CI pass. [Download Mac 2.2.2 (Apple Silicon DMG)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.2.2/LocalBrain_2.2.2_aarch64.dmg) · [Downloads, updates and other platforms](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest) · [Verification](https://github.com/HackerChi-Hub/localbrain-releases/blob/main/VERIFICATION-2.2.2-MAC.md).


## Windows / Linux 2.2.2: maintenance receipts and pasted attachments

Settings → Runtime and diagnostics unifies maintenance controls and saves outcomes per component. Official update checks are explicit; model startup never upgrades engines. The independent Windows/Linux update channel currently supports Trivy only; llama.cpp and Prism retain verified multi-resource installers. Mac six-engine results are separate. Pasting creates file/image drafts for manual sending; video and unknown binaries remain references without comprehension claims. DSH is pinned to 0.2.1-rc.5 with officially hashed Node 22.23.4. Native Windows checks cover source references, owned paste copies and removal, real Torch verification receipts, an existing 2B request and real DOCX/Markdown. Linux acceptance is WSL2/Xvfb startup and host initialization, not bare-metal GPU, media inference or real OS clipboard gestures. Windows Rust 445 passed/37 ignored; frontend 1650 passed/2 skipped; 14 adapters, 7 queue tests and 53 DSH checks per platform passed. Python 43 files/371 cases and two scripts passed separately; 7 security tests passed. The browser canvas check initially failed and passed an isolated rerun; its instability remains recorded. The author approved this batch CI exception; the account restriction and local acceptance are recorded in verification.

[Windows](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.2.2-win-linux/LocalBrain_2.2.2_x64-setup.exe) · [Debian](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.2.2-win-linux/LocalBrain_2.2.2_amd64.deb) · [AppImage](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.2.2-win-linux/LocalBrain_2.2.2_amd64.AppImage)

## Windows / Linux 2.2.1: show the maintenance stage and settle completion

Windows/Linux 2.2.1 is built and installed; the author approved this batch exception with the source CI payment/spending restriction recorded. Existing Mac 2.2.1 assets are retained. This update addresses maintenance stuck at 0% and a lingering activity indicator after an operation has finished.

Settings→Runtime and diagnostics shows a percentage only with measured bytes and a valid total. Preparation, dependency installation, extraction, verification and removal show specific stages; stage changes clear stale percentages. The main vulnerability database and Java index report cache checks, source and verification separately. Operations settle their terminal state before refreshing inventory, so a slow read cannot keep completed maintenance busy.

The final Windows installer preserves six existing configuration hashes. Native Torch verification, an existing 2B request returning 4276, 35 packaged MCP schemas, real DOCX create/read and Markdown export passed. Separate controlled UI checks confirm 3MB/8MB as 37.5%, no stale number during extraction/verification, and an indicator that ends before a delayed inventory response. Controlled IPC is not a Windows real-download test; Mac 49MB download evidence remains separate.

Windows Rust 435 passed/36 ignored; frontend 1641 passed/2 skipped; 14 adapters and 3 queue tests passed; 53 Harness tests per platform; 45 Python files plus 7 security tests passed. Both Linux packages passed resource and startup checks on Ubuntu22.04 WSL2/Xvfb; Debian is installed. This is not bare-metal GPU or media-inference acceptance. The standalone full Harness 8K fixed-prefix overflow remains a known issue; this maintenance fix is not a model-capability upgrade.

[Windows](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.2.1/LocalBrain_2.2.1_x64-setup.exe) · [Linux Debian](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.2.1/LocalBrain_2.2.1_amd64.deb) · [Linux AppImage](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.2.1/LocalBrain_2.2.1_amd64.AppImage) · [Mac 2.2.1](https://github.com/HackerChi-Hub/localbrain-releases/releases/tag/v2.2.1)

[Windows/Linux verification](https://github.com/HackerChi-Hub/localbrain-releases/blob/main/VERIFICATION-2.2.1-WIN-LINUX.md)

## Windows / Linux 2.2.0: internal modules, familiar entry points

Windows and Linux2.2.0 downloads are ready; Windows and Debian under Ubuntu22.04 WSL2 are installed. Existing Mac2.2.0 packages remain available. Tools, engine adapters, pages and runtime dependencies share registration. Internal modules update with the application; custom plugin installation UI and commands remain closed. Existing models, user data and runtime maintenance entry points are preserved.

Eight module packages ship with the application. Five apply on Windows/Linux: documents, web research, image tools, local workspace and authorized network tools. The MLX speech, transcription and video modules are not counted as supported there. Compaction now uses consistent kernel measurements including summary framing, preserves original messages and avoids replaying completed tools. Windows image runtime status detection remains fixed.

The final Windows installation prepared all five supported modules. An existing Qwen3.8-2B-Distill Q4_K_M model completed a real request and returned acceptance number4276.35 tool names, schemas and descriptions matched compatibility entry points. Real DOCX creation/readback, independent paragraph verification, unchanged source hashes and Markdown export passed. Model requests and MCP calls were tested separately, not as an autonomous end-to-end task.

The first real document test failed because stale Windows packaging inputs did not implement the advertised Markdown interface. Both final platforms were rebuilt from the document implementation verified from the committed2.2.0 package; real document tests then passed. The independent user DocFactory installation was not modified.

Windows Rust435 tests passed with36 ignored; two live module tests passed separately. TypeScript1638 passed with2 skipped;14 adapters passed. Packaged Harness passed53 tests per platform;45 Python test files,7 security tests and2 packaging tests passed. Both Linux packages passed resource and Xvfb startup checks; Debian is installed. WSL2 does not establish bare-metal GPU or Linux media acceptance. Windows speech/video/image generation, standalone Harness8K tasks and real HTB retain separate limits; Mac media results are not reused as Windows results. Source CI account limits and batch approval scope are recorded in verification.

[Windows](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.2.0/LocalBrain_2.2.0_x64-setup.exe) · [Linux Debian](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.2.0/LocalBrain_2.2.0_amd64.deb) · [Linux AppImage](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.2.0/LocalBrain_2.2.0_amd64.AppImage) · [Mac 2.2.0](https://github.com/HackerChi-Hub/localbrain-releases/releases/tag/v2.2.0)

[Windows/Linux verification](https://github.com/HackerChi-Hub/localbrain-releases/blob/main/VERIFICATION-2.2.0-WIN-LINUX.md)

Version sections and screenshots below retain their historical scope; this section and the GitHub table list current platform downloads.

## Windows / Linux 2.1.7: stop asking to reinstall a working image runtime

The image runtime reported a successful installation but still appeared partially installed. Detection searched Linux/macOS lib/python*/site-packages and missed Windows Lib/site-packages.

Existing Torch, Diffusers, Torchvision, Z-Image and Qwen-Image-2.1 pipelines import successfully and CUDA is available. The new native Windows package recognizes the existing environment as installed and offers no reinstall action. Unix layouts remain supported. The fix does not redownload the environment or upgrade models, CUDA or drivers.

Windows and Debian under Ubuntu22.04 WSL2 are installed at 2.1.7; AppImage is also provided. Windows Rust: 428 passed, 34 ignored; TypeScript: 1632 passed, 2 skipped; adapters: 14 passed; packaged Harness: 53 passed on each platform. Both Linux packages passed resource and Xvfb startup checks; Unix directory detection remains covered. Mac retains published 2.1.6.

Successful imports do not establish actual image generation acceptance. WSL2 results do not establish bare-metal GPU inference. Standalone Harness desktop requests exceeding the PolyStrata 8K window remain unresolved. Source CI is restricted by account billing/spending limits; publication status and batch exception scope are recorded in verification. The full Python suite and original 12-task model benchmark were not rerun for this patch; older results are not claimed as current tests.

[Windows](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.1.7/LocalBrain_2.1.7_x64-setup.exe) · [Linux Debian](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.1.7/LocalBrain_2.1.7_amd64.deb) · [Linux AppImage](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.1.7/LocalBrain_2.1.7_amd64.AppImage)

[Verification / 验收记录](https://github.com/HackerChi-Hub/localbrain-releases/blob/main/VERIFICATION-2.1.7-WIN-LINUX.md)

Version sections and screenshots below retain their historical scope; use this section and the GitHub platform table for current downloads.

## Mac 2.1.6: updated Harness core and clearer runtime maintenance

Mac 2.1.6 is publicly released and installed. Windows/Linux retain published 2.1.3 builds and will be packaged separately by the author. The embedded DSH SDK moves from 0.2.0-rc.2 to the current official prerelease **0.2.1-rc.3**, with exact dependencies and a lockfile. It updates with LocalBrain without changing the standalone Harness client, accounts or existing model configuration.

Ready ordinary components no longer offer an individual install action in Settings → Runtime and diagnostics. Selecting them does not enable batch installation. Missing components can still be prepared together, while offline databases retain explicit update-and-verify actions.

![Installed selection does not enable installation](/obsidian-assets/localbrain-local-ai-box/v216-installed-selection.png)

Dependency-blocked Python removal now immediately shows a native explanation listing every unselected dependent; this installed check listed four. The app neither selects extra components nor deletes them automatically. Shared Docker services are detected locally, reused when available, started when offline and installed only when missing. Shared system components retain their existing versions and have no removal action.

![Native dependency-blocked removal](/obsidian-assets/localbrain-local-ai-box/v216-uninstall-blocker.png)

The updated skill plugin introduced a working-directory service dependency. The adapter supplies only the host-owned directory identity; tools still return to LocalBrain’s authorized executor. On-demand skills, full opt-out, incremental Chinese summaries and old-session recovery remain available.

The installed app used an existing Splash model for two rounds and one actual read-only security-capability query, returning phase=2 and dockerInstalled=true without scanning a target. Clicking Compact now produced a durable Chinese summary containing trusted user originals and actual receipts while preserving original records. A separate old-SDK session upgrade verified exactly-once tool execution and incomplete-tail recovery. All 53 core tests passed on the bundled Node runtime; 1632 TypeScript and 14 adapter tests passed, with 2 additional tests skipped.

![Installed tool call and context compaction](/obsidian-assets/localbrain-local-ai-box/v216-compaction-final.png)

All 13,984 files, permissions and links matched across the build, DMG, updater archive and installed app; application/updater signatures passed and four existing configuration hashes remained unchanged. No models were downloaded and no environments were removed to simulate a new machine. Native button, actual tool-result and compaction terminal-state readback passed. Temporary verification sessions and originals were removed from the regular stores, with evidence retained locally. The Mac app remains locally signed and not Apple-notarized. First-time Mac setup, Windows/Linux and real HTB are outside this round.

![Existing shared system services retained](/obsidian-assets/localbrain-local-ai-box/v216-system-services.png)

The GitHub source documentation job did not start because of account billing/spending restrictions. On 2026-10-25 the author explicitly authorized a Mac 2.1.6 exception based on local checks and the stated verification limits; this is not a remote CI pass.

Mac 2.1.6 DMG SHA-256:`5a52f1d0c240e3957d6b62a634267289d3e4d150309f0aa332a026c7466cb776`.

[Download Mac 2.1.6 (Apple Silicon DMG)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.1.6/LocalBrain_2.1.6_aarch64.dmg) · [Verification](https://github.com/HackerChi-Hub/localbrain-releases/blob/main/VERIFICATION-2.1.6-MAC.md)

## Mac 2.1.5: prepare prerequisites and container services together

Mac 2.1.5 is publicly released following packaging, installation and targeted native-interface checks. Windows and Linux retain their published 2.1.3 packages, with new builds handled separately by the author.

Open Settings → Runtime and diagnostics → Install missing components, review the scope and confirm. Missing package managers, build tools and container services are prepared before dependent environments. A failure stops subsequent components; retry fills what is still missing and skips ready items. Containers count as ready only after a successful connection; installed but offline services offer a start action.

![Installed 2.1.5 runtime management](/obsidian-assets/localbrain-local-ai-box/v215-runtime-overview.png)

Existing local Docker Desktop or Colima services are reused, preserving the default connection, VM resources and running containers. Shared system components have no removal control; Python, FFmpeg, engines and tools retain separate managed environments. On Macs without Homebrew, the app downloads and verifies the official package before handing it to the system installer. Licensing, administrator approval and restarts still require user action.

![Shared system prerequisites retain existing versions](/obsidian-assets/localbrain-local-ai-box/v215-system-services.png)

Downloads can pause with partial files retained and resume explicitly. Extraction, pip and container steps finish the current component before later steps pause. Controls distinguish downloading, resuming and installing a complete cached archive; removal appears only for confirmed installed managed components and cleanup only when cache exists. Built-in document/web tools and the Harness core update with the app without separate maintenance rows.

![Filtering, batch selection and conditional controls](/obsidian-assets/localbrain-local-ai-box/v215-filter-selection.png)

Native checks covered five component groups, zero missing items, no removal for the three shared dependencies, filtering, selection, installation-scope confirmation and cancellation. Cancellation did not start installation. The build, disk image, updater archive and installed application matched across 12,995 files and links; application and updater signatures passed. Existing-environment reuse and official-installer download/signature/offline-cache checks passed. First-time setup on a Mac without Homebrew and native Windows/Linux system installation remain untested. Existing environments were not removed to simulate a new machine; no models were downloaded or containers stopped.

![Review installation scope before execution](/obsidian-assets/localbrain-local-ai-box/v215-install-confirmation.png)

The Mac app retains local signing and is not Apple-notarized. The GitHub source documentation job did not start because of account billing/spending limits; the author explicitly approved a Mac 2.1.5 release exception. Local checks are not a remote CI pass. See [verification](https://github.com/HackerChi-Hub/localbrain-releases/blob/main/VERIFICATION-2.1.5-MAC.md) and [prerequisite setup](https://github.com/HackerChi-Hub/localbrain-releases/blob/main/SYSTEM_PREREQUISITES_2.1.5.md).

Mac 2.1.5 DMG SHA-256：`35323326f50b065abc1e9c089b44b5cc9fe6cdf07625472452e1a6470175f407`。

[Download Mac 2.1.5 (Apple Silicon DMG)](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.1.5/LocalBrain_2.1.5_aarch64.dmg)


## Mac 2.1.4 candidate: fill missing runtimes in one click

Settings → Runtime and diagnostics now shows five groups: model engines, media, security tools, offline databases/rules and system services. Built-in document/web tools and the Harness core update with the app without separate maintenance rows. Security pages retain targets, authorization, evidence and reports, with maintenance linking here. **This is an unpublished candidate; public downloads have not changed.**

Choose “Install missing components,” review the dependency list and confirm. The queue skips ready managed environments. When the dedicated container engine comes online, it rereads and reuses existing images and databases. Maintenance continues across page changes, stops subsequent items after a failure and retries only components still missing. Individual installation, updating and verification remain available.

![Model environments and one-click setup preview](/obsidian-assets/localbrain-local-ai-box/v214-runtime-models-oneclick-preview.jpg)

**Missing components do not show removal controls.** Partial, external and unreadable offline states are also excluded; batch removal accepts only confirmed installed managed components and is hidden without eligible selections. Python removal still requires its dependent environments in the confirmed scope. Weights, external installs, conversations, reports and VMs remain intact.

![Security tools preview: external or unready tools show installation only](/obsidian-assets/localbrain-local-ai-box/v214-runtime-security-oneclick-preview.jpg)

These previews use the production component and a read-only inventory, with explicitly mocked installation/removal. They do not prove that every real component was installed. Native capture still fails, so package integrity and native interaction acceptance are recorded separately.

ADB, Trivy and Splash use pinned official managed copies. The shared archive downloader preserves interrupted chunks, validates range responses before resuming and checks SHA-256 before extraction. Verified archives work offline. Python packages and container images keep their own cache mechanisms. Environments live in dedicated app data, outside the signed app bundle. Where a supported official package manager exists, missing Docker/Colima dependencies join the setup plan; system licensing, administrator and restart requirements remain. Ready services no longer show a redundant installation-guide button.

### Separate pause, continuation and cache cleanup

Runtime downloads now have a pause action that preserves partial files and pending components. Reloading or reopening restores a paused queue for explicit continuation. Extraction, dependency installation and container preparation finish the current component before later items pause. Splash also gains a pause action that preserves the original weights for its installer to resume.

Missing components without cache show “Download and install”; partial archives show “Resume download”; complete archives show “Install from cache”. Only installed managed copies offer removal, and cache cleanup appears only when cached files exist. Cleanup rereads the state immediately. Small files use KB/MB, paused tasks discard old speeds, and background status remains visible.

![Download-control interaction preview](/obsidian-assets/localbrain-local-ai-box/v214-download-clean-preview.png)

This is an independent UI preview with simulated installation and removal. A separate real-network test used the official approximately 25 MB Python archive: pause at 1,011,849 bytes, continuation at the same offset, verified completion at 25,159,977 bytes, offline reuse and matching cleanup accounting. Pip and container engines retain their own caches; not every third-party installation step can pause immediately. No large model was downloaded again, and interruption of a real large Splash model download remains untested.

Splash remains on 1.3.1, Sushi on its compatible build and the embedded Harness core on 0.2.0-rc.2. Upstream 0.2.1-rc.3 was reviewed but needs separate compatibility testing. Installing tools or databases neither authorizes a target nor starts a check; existing authorization and isolation gates remain.

The Mac 2.1.4 candidate has been rebuilt and installed but is not public. [Current public platform releases](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest). Candidate DMG SHA-256: `4619d1f9803c2c72549e40ab1ece75229cdb2217a2a816b42e206988aa5457e8`. Mac is ad-hoc signed, not Apple-notarized. Windows/Linux retain published 2.1.3 packages.

Frontend: 1,628 passed and 2 skipped; adapters: 14 passed; Rust: 436 passed and 33 ignored. Ten archive tests cover resumption, interrupted transfers, wrong ranges, corrupt caches, offline reuse and path protection. UI checks cover cancellation without execution, cross-page queues, reuse after reconnection and failure/retry. The three official Mac archives previously passed checksum, extraction and relocation probes. Full container provisioning, the new Binwalk build and actual removal remain unverified. Historical sections keep their original tests and screenshots.

Windows/Linux 2.1.3 are publicly released, with Windows and virtual-machine Debian installed. Linux Debian and AppImage were built separately under Ubuntu 22.04 WSL2; both passed resource checks, packaged DSH initialization, 20-second startup and 53 DSH tests. All three packages were downloaded again and verified against SHA-256 hashes and updater signatures. Bare-metal Linux GPU inference and full DSH image/tool tasks remain unverified. Source CI did not start due account payment/spending limits; the author explicitly approved this batch as an exception. Local passing checks are not presented as online source CI success. Existing Mac packages remain unchanged.

[Windows](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.1.3/LocalBrain_2.1.3_x64-setup.exe) · [Linux Debian](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.1.3/LocalBrain_2.1.3_amd64.deb) · [Linux AppImage](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.1.3/LocalBrain_2.1.3_amd64.AppImage)

[Acceptance record](https://github.com/HackerChi-Hub/localbrain-releases/blob/main/VERIFICATION-2.1.3-WIN-LINUX.md). Initial Mac and 2.1.2 sections below retain their historical records; this section lists current downloads.

## Windows local fixes and DSH integration limits (2026-10-24)

The integration page again has a top-level one-click restore for full Harness integration and managed Codex/Claude Code MCP entries. Each client reports locks, conflicts and missing restore points separately while retaining existing settings. The Windows 2.1.3 fix is installed locally; public download versions are shown in the platform download section. Linux packages are built and verified separately.

The user has confirmed **basic DSH text usage with Qwen3.8-2B-Distill Q4_K_M**. The live service reports a 262144-token window matching the exported configuration. Full-window speed, memory consumption and quality have not been tested, nor does this establish complete tool or multi-turn task compatibility. The current 2B endpoint has no vision. Image understanding, MCP image rendering and visual-model integration require separate acceptance.

**The full DSH desktop agent still overflows PolyStrata 35B's 8K window.** Screenshots show about 1.5K system-prompt tokens plus 7.4K tool-definition tokens; another request had 12728 input tokens. Compressing history or reducing output alone cannot fix an oversized fixed prefix. Reduce task-specific tool overhead or separately test a larger window. Context occupancy does not establish GPU memory exhaustion. The previous short adapter request proved connectivity and routing, not full desktop-agent compatibility.

[Known issues and acceptance scope](https://github.com/HackerChi-Hub/localbrain-releases/blob/main/KNOWN-ISSUES-DSH-LOCAL-MODELS.md). Source GitHub CI remains blocked by account limits; local checks are not represented as online CI success.

## Mac 2.1.3: connect Codex and Claude Code to local tools

One-click MCP integration is restored for Codex and Claude Code alongside DeepSeek Harness. MCP is the tool interface: your existing client can use LocalBrain documents, search, transcription, speech, image and video tools while keeping its chosen model. The required local runtime and weights must be ready; web search still needs a network connection.

Open Integrations, find the client and choose the MCP write button. Confirm the user-level scope, then use a new client session. Tool processes start with client sessions; media models load when called. Configuration previews are collapsed until needed. If the desktop client is running, LocalBrain asks you to close it after current work finishes, avoiding a later cached configuration overwrite; it does not terminate the client.

**Writing and undo affect only LocalBrain tool entries.** Models, providers, other MCP entries and project settings are preserved. Repeated writes retain the original restore point. Conflicting external changes are kept and reported. Harness tool undo touches only the tool block, separately from model integration. OpenCode is not restored.

I tested Codex with an isolated configuration copy and a temporary DOCX containing a random verification code absent from the prompt. The record contains one successful `document_read`, the final code matches, and formal client configuration hashes stayed unchanged. Only that read-only tool was preapproved for the test; the product does not disable client approvals. **Claude Code configuration merging and protocol discovery were checked, but its model-call test stopped because the existing login credential was invalid. It is not reported as a passed real-call test.**

[Download Mac 2.1.3 Apple Silicon DMG](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.1.3/LocalBrain_2.1.3_aarch64.dmg) · [Mac verification](https://github.com/HackerChi-Hub/localbrain-releases/blob/main/VERIFICATION-2.1.3-MAC.md) · [Latest release and platform downloads](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest). Windows/Linux retain their published 2.1.2 packages; this does not announce 2.1.3 for those platforms. The Mac app is ad-hoc signed and not Apple-notarized.

Mac 2.1.3 has been installed locally. All 12,995 files and links match across the app, DMG and updater archive; app-signature checks and independent updater verification passed. The installed MCP protocol and tool-discovery self-check passed 26/26. This does not mean every media model's generation quality was retested. DMG SHA-256: `023934d617c93cb50cd3dd41f55bd7ad672d29983548000cfb78d1f7985417b8`.

The source GitHub documentation-sync job could not start because of account payment/spending restrictions. After local checks and installed-app acceptance passed, I explicitly approved this Mac 2.1.3-only release exception. This is not passing remote CI or acceptance for other platforms.

![Installed Mac 2.1.3: separate copy, write and undo actions for three clients, with configuration collapsed; the interface shown is Simplified Chinese](/obsidian-assets/localbrain-local-ai-box/v213-mcp-clients.png)

![Installed Mac 2.1.3 MCP self-check: protocol and tool discovery passed 26/26; the interface shown is Simplified Chinese](/obsidian-assets/localbrain-local-ai-box/v213-mcp-selfcheck.png)

These screenshots come from the final installed app. Only the system automation control title bar was cropped; originals and crop records remain local. The 2.1.2 and earlier sections below retain their historical versions, tests and screenshots.

## 2.1.2: three-platform downloads and tool installation fixes

LocalBrain brings local models, speech, images, video and file tools into one desktop workbench. Each platform maintains its own runtime: Mac offers specialized engines including MLX, Splash and Sushi; Windows supports llama.cpp and PolyStrata; Linux provides preview Debian and AppImage packages. Model compatibility and memory requirements depend on the engine and local checks. Updating the app does not implicitly upgrade CUDA, drivers or model weights.

Version 2.1.2 registers bundled tool paths in the managed Python environment and verifies their origin in a fresh process, avoiding build output inside read-only app resources. Windows Unicode paths and diagnostics explicitly use UTF-8. The security target list uses the full width, with connections and tools shown as needed. Batch handoff creates a draft requiring manual submission and execution approval. Integration retains DeepSeek Harness configuration. A completed turn shows only a support text entry; clicking reveals a QR code without inserting it into model context.

The final Windows package was checked on an RTX 4070 Laptop 8GB/32GB RAM machine with PolyStrata Qwen3.6-35B-A3B Q3 at 8K: native chat, one file write, actual compaction and continuation; the installed configuration hash stayed unchanged. Both Linux packages passed bundled Node/DSH, resource and WSL2 Ubuntu22.04+Xvfb startup checks; Debian was installed. This is neither bare-metal Linux GPU inference nor real HTB acceptance, and does not rerun the original twelve-question benchmark. Windows has updater signatures, not Authenticode. Existing Mac packages retain their separate acceptance record.

[Windows installer](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.1.2/LocalBrain_2.1.2_x64-setup.exe) · [Linux Debian](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.1.2/LocalBrain_2.1.2_amd64.deb) · [Linux AppImage](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.1.2/LocalBrain_2.1.2_amd64.AppImage) · [Mac DMG](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.1.2/LocalBrain_2.1.2_aarch64.dmg)

The author explicitly approved this release exception: the source GitHub check could not start due to account payment/spending restrictions. Local passing checks are not reported as passing online CI.

[Windows/Linux verification and hashes](https://github.com/HackerChi-Hub/localbrain-releases/blob/main/VERIFICATION-2.1.2-WIN-LINUX.md) · [Mac verification](https://github.com/HackerChi-Hub/localbrain-releases/blob/main/VERIFICATION-2.1.2-MAC.md) · [Latest release](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest). Older figures, walkthroughs and screenshots below retain their original dates and are not new results from this batch.

## Windows 2.0.0: small-context tasks and compaction repairs

Public releases checked on October 20, 2026: Windows is now 2.0.0; Mac remains 1.9.9. Windows avoids stopping tasks merely because a tiny compaction provides no reduction: it preserves the original and continues when safe response space remains, while actual overflow still stops with records retained. Long built-in tool schemas load on demand. Summaries disable tools and thinking, and serialize historical tool receipts as read-only material rather than continuing their instructions.

The release record covers final-package installation, greeting, countdown file delivery, continuation after automatic compaction, real network calls at 2K/5K output limits and the chat UI. Countdown start, pause and reset passed. This is not the original twelve-task full rerun. Summaries can still infer local state incorrectly; successful network delivery does not establish news freshness or factual accuracy.

[Download Windows 2.0.0 installer](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.0.0/LocalBrain_2.0.0_x64-setup.exe) · [Final-package verification and limits](https://github.com/HackerChi-Hub/localbrain-releases/blob/main/VERIFICATION-2.0.0.md). SHA-256: `547c745ad1494b89bc7c4d3ee8646b6fcc28f1c469a59be3496361e149b6e668`. Updater signature verified; not Windows Authenticode-signed. CUDA, drivers and third-party model environments were not upgraded.

## 1.9.9 update: Sushi residency and exact SSD tested

Mac 1.9.9 repairs completion after downloads reach 100% and explains Sushi startup failures. Installed-app checks exercised real memory preflight rejection with required/available values, including when status polling reaps the process first. Restoring 32K allowed full-resident loading and a Chinese response. Existing approximately 79.21 GB weights were preserved without downloading them again.

On October 20, 2026, M5 Pro/64 GiB, the same Qwen3.8 Flash Next 2.6-bit weights, Sushi 1.2.4, 32K context and thinking off: full residency versus 32 GiB exact SSD registered 44.20/31.21 GiB; first-context response totals were 4.99/8.10 seconds, repeated-context totals 2.68/2.87 seconds. Repeated context reused 2,595 input tokens. Isolated starts were 40.39/8.98 seconds; a later native resident start took 17.02 seconds. System file caches were not cleared, so these are individual observations, not cold-start averages.

Full residency loads vision by default; SSD does not. An additional SSD run explicitly loading vision took 8.23 seconds for first context and 2.60 seconds for repeated context. This verifies loading, not image-understanding quality. These single-machine samples do not establish universal speed or quality. Native SSD chat also completed a Chinese reply and a local-time tool roundtrip.

**Mode selection is manual.** In Settings, runtime and diagnostics, SSD budget 0 means full residency; a nonzero value such as 32 selects exact SSD after saving and restarting the model. Low memory does not trigger an automatic switch or bypass protection. Automatic expert-cache scheduling is separate from switching modes.

[Download Mac 1.9.9 DMG](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v1.9.9/LocalBrain_1.9.9_aarch64.dmg) · [Test conditions and limits](https://github.com/HackerChi-Hub/localbrain-releases/blob/main/VERIFICATION-1.9.9-MAC.md). DMG SHA-256: `6fbc94eb895220fbf99a8d497b8ec3506074e6964c51dc895374d985ae5d6c27`. Local signature, not Apple-notarized. Windows remains 1.9.8; Linux retains existing releases. Older walkthrough text and screenshots below describe their original dates.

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

![# Home: chip, unified memory and free disk; the memory bar is split into "System" and "AI models"; running services show their expected memory use.](/obsidian-assets/localbrain-local-ai-box/v146-en-home.png)

- **A memory bar in two parts**: how much the system uses, how much the AI models use and what is left, stated outright. The "estimated usage" on a model card comes from the model's size; Splash is estimated at 1.1× its size.
- **Arbitration before starting**: the memory arbiter adds up the backends already running and the model about to start. If resources run short it refuses clearly, instead of letting the system swap itself to a standstill and failing afterwards.
- **One switch for three engines**: MLX, llama.cpp (GGUF) and Splash start and stop the same way. Splash brings its own draft model for speculative decoding, and models that can read images are marked.
- **Media backends on demand**: speech transcription, speech synthesis (with voice cloning), image generation, image editing, video generation and music generation each have a card, and are released automatically after idling or under memory pressure.

※ This is not a promise that more memory always means faster. Whether something can start, and how large, is decided by the numbers Home and Discover work out for this machine.

---

### ▍Discover: know whether it will run before you download

Large models weigh tens of gigabytes, and finding out after the download that one will not run is the most expensive way to experiment. Each Discover card moves that question up front.

![# Discover: ability tags, the publisher's benchmark numbers, quantizations and the minimum / recommended memory worked out for this machine, all before the download button.](/obsidian-assets/localbrain-local-ai-box/v146-en-discover.png)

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

![# Chat (demo data): the self-check fails → one line gets a null check → the next self-check passes; the summary shows 8 rounds, 9 tool calls, 2 failures and four time segments.](/obsidian-assets/localbrain-local-ai-box/v146-en-chat.png)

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

![# Settings · Storage & cleanup: both the output folder and the cache folder can move; usage and file counts per category, tick to clean.](/obsidian-assets/localbrain-local-ai-box/v146-en-storage.png)

- **Both folders can move**: the output folder holds generated documents, images, speech, video, music and web downloads; the cache folder holds logs, task checkpoints, check screenshots and temporary files. Either can live on an external drive.
- **Moving takes the files along**: on the same drive they are moved directly; across drives they are copied and verified first, then the old copies go to the Trash.
- **To the Trash by default**: cleaning a category moves it to the Trash unless you choose permanent deletion; folders sent to the Trash carry the name of the folder they came from, so you can tell them apart at a glance.
- **Automatic cleanup**: total log size, checkpoint age and temporary file age each have a threshold, applied by the app on a background timer whether or not the window is open.

The numbers in the screenshot are measured on my machine: System output 13.3 MB in 204 files, web check screenshots 27.9 MB in 262 files. The first automatic cleanup after installing 1.4.0 moved 145 task checkpoints and 35 sets of old check screenshots to the Trash. I checked those 145 checkpoints one by one against the conversation list the app keeps: not one of them belonged to a conversation that still exists.

---

### ▍Integrations: hand local abilities to other agents

![# Integrations: local MCP tools written into each client's configuration with one click, and local models served through an OpenAI-compatible endpoint.](/obsidian-assets/localbrain-local-ai-box/v146-en-integrations.png)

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

![# The video panel with LTX-2.5 selected: 20 seconds becomes two chained parts; the hint states the 10-second pass and that a quoted line repeats in every part, and the estimate adds up per part.](/obsidian-assets/localbrain-local-ai-box/v148-en-video-ltx25.png)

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

#### LocalBrain 2.3.5

LocalBrain gathers the local models, media, documents and MCP tools on your Mac into one workbench.

> [!note]
> Platform macOS 13.0+ / Apple Silicon · Windows / Linux are at 2.3.4 · Installer LocalBrain\_2.3.5\_aarch64.dmg

[LocalBrain downloads and updates (release page)](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest)

[LocalBrain product page](https://hyphentech.top/localbrain)

The SHA-256 of the current installer is **61e3e6f35158dff35575a0ed76b00f437185d7e6a42659bf746438a5f4cbb40f**. It carries a development signature and is not yet notarized by Apple; if Gatekeeper blocks the first launch, confirm the download source and the hash, then remove the quarantine attribute with the command below.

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
