---
title: "3.4x speed boost with zero illusions: Whisper's throne changes hands?"
slug: cohere-transcribe-2-local-review-en
status: published
lang: en
translation_of: cohere-transcribe-2-local-review
translation_source: machine
source_sha256: 4174eab5eeb9cb1c
date: 2026-12-08
updated: 2026-12-19
summary: "Cohere open-source Transcribe 2: M5 Pro tests show a 60-second Chinese dry voice of only 0.87 seconds (3.4 times faster than Whisper), pure silent zero-character illusion, and no buzzword prompts—three major Chinese shortcomings."
categories:
  - Thoughts
tags:
  - AI
  - News
cover: "/obsidian-assets/cohere-transcribe-2-local-review/cover-fd9ce0b4cf.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
article_type: "article"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/cohere-transcribe-2-local-review/) is authoritative.

> [!abstract]
> The 2.45GB MLX 8-bit version completes a one-minute Chinese dry voice in 0.87 seconds, completely curing the inherited "like-subscribe" hallucination of pure silence; But after cutting out trending word guidance, which three scenarios still can't do without Whisper?
> HyphenTech · 2026-12-08

　　On December 7, Cohere Labs open-sourced two commercial license-free speech recognition models under the Apache 2.0 protocol: flagship [Cohere Transcribe 2 (2.15 billion parameters)](https://huggingface.co/CohereLabs/cohere-transcribe-2.0) and lightweight version Nano (450 million parameters). They natively cover **14 languages** including Mandarin. On the first day of open-source, the 9-episode English version scored an average **4.97%** typo rate, topping the Hugging Face Open ASR open-source chart (14 languages FLEURS average score 2.99%, Chinese typo rate **6.84%**, surpassing Whisper Large-v3's 7.61% and Qwen3-ASR's 7.39%).

![Open ASR Open Source Voice Rankings and Dual-Alignment Head Architecture](https://hyphentech.top/obsidian-assets/cohere-transcribe-2-local-review/image-img01-22c3243760.jpg)

　　It doesn't use Whisper's old architecture, but instead uses **48-layer FastConformer encoder + 8-layer packet query attention decoder**, and also attaches two lightweight alignment heads (80ms CTC coarse alignment + 10ms boundary fine alignment) in the middle of the encoder, allowing you to transcribe and easily produce word-level timestamps.

　　On the same day, the community integrated Apple Silicon's native MLX adaptation into the `mlx-audio` main line, with the 2B 8-bit version only **2.45GB**, and the Nano 8-bit version reduced to **540MB** (with two alignment heads specifically reserved for `float32` to ensure accuracy). I pulled 5 models on the **Apple M5 Pro 64GB** and conducted a round of direct testing with 10 real recordings.

## 1. Speed outperforms 3.4 times, silence eliminates illusion, and 5dB strong noise and pressure resistance

　　First, lay out the real-world test data on the table: 60 seconds of real Chinese voice voice with dry voice, 30 seconds with zero voice pure silent background noise, and 5 dB pink noise with far-field reverb settings:

![M5 Pro tested 60 seconds of Chinese dry voice time: 0.87 seconds, surpassing Whisper by 3.4 times](https://hyphentech.top/obsidian-assets/cohere-transcribe-2-local-review/image-img02-ad5533bc89.jpg)

| Reference Model (M5 Pro 64GB) | 60s Chinese dry voice time (real-time rate) | Peak memory | 30s pure silent hallucination | 5dB Loud Noise Mixed Chinese-English Cer |
| --- | --- | --- | --- | --- |
| **Cohere Transcribe 2 (2B MLX 8-bit, 2.45GB) ** | **0.87 seconds (69.0×, 3.4x faster)** | 2,695 MiB | **0 words (0.12s pass)** | **12.96%** (only slightly increased by 1.85 points) |
| Cohere Transcribe 2 (2B BF16, 4.29GB) | 0.92 seconds (65.1×) | 4,588 MiB | **0 characters** (accuracy fully consistent with 8-bit) | **12.96%** |
| **Cohere Nano (450M MLX 8-bit, 540MB) ** | **0.41 seconds (147.5×, 7.2x faster)** | **765 MiB** | **0 words (0.04 seconds pass)** | There are many homophone errors in Chinese |
| Whisper Large-v3-Turbo (800M fp16) | 2.94 seconds (20.4×) | 2,457 MiB | Random Fabrication **23 words** "Please don't hesitate to like and subscribe..." | 14.81% (`10G` misheard as `10d`) |
| Qwen3-ASR 0.6B | 0.47 seconds (128.1×) | 1,442 MiB | Spit out "Mm." At the end of a long dry sound, the script is dropped for 20 seconds | 16.67% (`代码` misheard as `带氧`) |

![Comparison of Whisper Classic Illusion and Cohere Zero Output under 30 seconds of zero vocal background noise](https://hyphentech.top/obsidian-assets/cohere-transcribe-2-local-review/image-img03-21e304daf0.jpg)

　　Two very useful findings: First, **just close your eyes and use the 2.45GB 8-bit version on a Mac** — I checked ten recordings verbatim with a full-power 4.29GB BF16, and the typo rate was exactly the same two decimal places. The 8-bit saved **1.89GB** of memory and increased speed by 6%. Second, **the start timestamp is extremely accurate**: 19.5 seconds of real Chinese speech opens at **0.64 seconds** (English sample opens at 0.93 seconds), Whisper swallows the entire first silence into the first word and marks it as `0.00` seconds for drifting, while Cohere 2B precisely freezes at **0.64 seconds**.

![First word start sound timestamp alignment: 0.64 seconds precise locking comparison, 0.00 seconds starting float](https://hyphentech.top/obsidian-assets/cohere-transcribe-2-local-review/image-img04-0f86212163.jpg)

## 2. Three major Chinese shortcomings identified through actual testing: Why can't Whisper be deleted yet?

　　Having said all the good stuff, real-world testing also revealed three major flaws in the manufacturer's promotional page that never highlight:

　　**First, the 540MB Nano version has obvious mishaps with homophones in Chinese. **Don't be fooled by its 147.5x real-time speed; when facing Chinese, it misinterprets "speaking state" as "luxury status" and "10G hard drive" as "actual hard drive." The bilingual security script has a 2.46% typo rate, three times that of the 2B version, making it only suitable for pure English dictation or emergency 8GB ultrabooks.

　　**Second, `clean` Catchphrase removal mode aligns with 10ms precision toward English** — in English, `uh` and repeated words `go go` can be removed with one click, but feeding it a 60-second Chinese recording with two misspoken repeats, `clean` and `verbatim` output unchanged characters; You can also see by checking the source code: English follows a 10ms border header, while Chinese and Japanese actually press the token on the **80ms** CTC grid (subtitles are accurate enough, but don't treat it as a 10ms word-by-word jam).

![Whisper uses initial_prompt buzzwords to guide and overwrite new proper noun spellings](https://hyphentech.top/obsidian-assets/cohere-transcribe-2-local-review/image-img05-c417042914.jpg)

　　**Third, and also Whisper's undefeated moat: Cohere has cut down `initial_prompt` free trending word guidance! **When running through Chinese-English tech manuscripts naked, neither company recognized the newly released `Qwen4` and `Three.js`; But just by stuffing Whisper with a trending word list, the typo rate dropped immediately from **10.19% to 7.41%**, with `MiniCPM5-15B-A2.5B` and `Qwen4` spelling every letter correctly.

　　Moreover, Cohere only supports 14 languages (no Cantonese, no Russian-Thai, no voice translation, no native streaming and speaker separation), so multilingual interviews and heavily specialized noun hot term scenarios still have to be retained by Whisper.

## 3. Three initial deployment pitfalls and one-click implementation plans

　　When fiddling with your own command line, watch out for three major pitfalls: (1) PyPI's current `transformers 5.8.1` and `mlx-audio 0.6.10` are not packaged as `cohere_asr_v2`; directly setting `pip install` will definitely cause errors, requiring the latest GitHub backbone commit; (2) The old version `pip 25.0` parsing the new version will trigger a `InvalidVersion: 'stt'` dependency tag, so you must first upgrade to `pip >= 25.2`; (3) Fragmented speech shorter than **4 seconds** If automatic language detection is enabled, foreign words can be linked together. Remember to explicitly send the `language` parameter. I've already packed this environmental minesweeper, 2B/Nano dual model cards, word-level timestamps, and the `verbatim/clean` switch all into the open-source tool **LocalBrain** (the main branch has passed 534 individual tests and real machine interface verifications).

![LocalBrain native integration Cohere Transcribe 2 hands-on test](https://hyphentech.top/obsidian-assets/cohere-transcribe-2-local-review/image-img06-577a98dce7.jpg)

　　Five-dimensional overall test score **8.7 points** (Speed and volume 9.6, noise resistance zero hallucination 9.5, timestamp 9.0, bilingual Chinese 8.4, ecosystem expansion 6.8). One sentence to choose is certain: **Mac for long video subtitles, podcast and meeting far-field transcription, mainly switching directly to the 2.45GB Cohere Transcribe 2 8-bit version; when encountering minor Cantonese languages or needing to rely on the hot term list to firmly protect new model proper nouns, switch back to Whisper Large-v3-Turbo as a backup. **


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
