---
title: "Skydive test: 26 times faster and nearly 100 times faster"
slug: openai-skydive-desktop-review-en
status: published
lang: en
translation_of: openai-skydive-desktop-review
translation_source: machine
source_sha256: b862aeacf7725475
date: 2026-12-15
updated: 2026-12-19
summary: "Clicks per minute soared from 12 to 346, latency reduced to 0.17 seconds, and OSWorld 2.1 task time was reduced from 11 minutes to 2 minutes. Dissecting GPT-6.1 Terra's third-rate concurrency mechanism and three hidden costs."
categories:
  - Thoughts
tags:
  - AI
  - News
cover: "/obsidian-assets/openai-skydive-desktop-review/cover-e4707b5b74.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
article_type: "article"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/openai-skydive-desktop-review/) is authoritative.

> [!abstract]
> From 12 clicks per minute to 346 clicks per minute, 0.17-second follow-up response: breaking down GPT-6.1 Terra's third-rate concurrent architecture, the first real game battles among global players, and three cold waters
> HyphenTech · 2026-12-15

　　Comparing the old desktop control agent with OpenAI's newly launched **Skydive** on the same screen shows a striking contrast: the old version could only tap **12 times** per minute on average, with each step waiting **4.6 seconds**; Switching to the underlying Skydive with **GPT-6.1 Terra**, the default speed spikes to **209 clicks per minute**, the Speed mode breaks through **320 to 346 clicks per minute**, end-to-end response delay pushes to **0.17 seconds**, and the speed increase is **17 to 26 times**.

　　In the past two years, the reason various "computer-operated agents" have remained at the stage of demonstrating toys is rooted in the serial cycle of "taking a screenshot, uploading to the cloud, thinking for a few seconds, clicking the mouse." After Skydive is integrated into the macOS version of [ChatGPT desktop](https://openai.com/chatgpt/mac/) and Codex, it wakes up the blue orb at the top of the screen, and the model simultaneously feeds into the continuous desktop H.264 video stream and real-time microphone voice. Before the sentence is finished, the cursor has already landed on the target button.

![macOS Top Skydive Blue Voice Orb with Real-Time Video Streaming and Dual-Channel Voice Mechanism](https://hyphentech.top/obsidian-assets/openai-skydive-desktop-review/image-img01-6078a6b0eb.jpg)

## 1. From editing and color grading to capturing reports in 64 seconds: How smooth was the first batch of live machines?

　　In daily office scenarios, the most obvious change is **interrupting without downtime**. In Gmail, you open your mouth to specify recipients and subjects, and the cursor automatically fills forms to write the main text; halfway through writing, you verbally request "change to a three-line haiku poem," and the model rewrites on the spot without any pauses. When the title box doesn't support underlining, it will directly display floating text prompts at the corresponding spot on the screen; once you reach high-risk actions like "click to send email" or "permanently delete files," the system will automatically hover for a few seconds for you to nod—just a gentle mouse shake or press **2 times `Esc`**, and control instantly returns to your hands.

![High-risk actions auto-hover confirmation and double-press ESC to instantly regain control](https://hyphentech.top/obsidian-assets/openai-skydive-desktop-review/image-img02-960011c579.jpg)

　　Put into professional productivity software and global wild tests within 24 hours of release, the limits of this real-time flow control are further expanded: Adobe Illustrator starts with a white canvas, draws a vector watch face in seconds, displays a Swiss railway clock reference image on the right, removes extra numbers, thickens black hands, and fills in red dots with seconds hands; In Adobe Premiere Pro, editors with limited hands rely on voice commands to jump the timeline to **15 minutes 50 seconds**, and with a single sentence, the saturation is precisely raised from **114.4** to **130**.

　　Tech media Every uses it to repeatedly flick YouTube Studio backend data, taking only **1 minute and 4 seconds** to automatically fetch and write it into Google Sheets to build statistical reports; Community players have it watch real-time stock candlestick charts to draw support and resistance levels on the spot, search for Golden Gate Bridge materials across browsers and drag them into Figma formatting, pull up **4 sets** of 3D neon shaders in Xcode in real time, and even play Hearthstone tavern warches on MacBook. But once entering Minecraft's complex 3D space, it just shows off a bucket and then misses a step from a height and falls to its death—no matter how fast its hands are, the depth judgment of 3D space still gets confused.

![Community players have tested it by watching the real-time candlestick chart, automatically marking support and resistance levels](https://hyphentech.top/obsidian-assets/openai-skydive-desktop-review/image-img03-15bc79789e.jpg)

## 2. Quickly reveal a whole magnitude of secret: third-rate concurrency and OSWorld empirical evidence

　　Why can Skydive move cross-software operations from "slow-motion playback" to practical use? The core is that **GPT-6.1 Terra** changed the visual, auditory, and motion output streams into full-duplex asynchronous concurrency. The old architecture had to re-encode the entire high-score static screenshot with each click, and network back-and-forth plus first-character reasoning took four to five seconds; The new architecture continuously consumes low-latency incremental video frames, listening while predicting cursor placement. Every real-world test was so fast that the human eye couldn't keep up with the cursor path, forcing the official to add a "slow down" mode in the settings.

![Comparison of the old Computer Use and Skydive Default and Speed Three-Row Same-Screen Speed Tests](https://hyphentech.top/obsidian-assets/openai-skydive-desktop-review/image-img04-715534e0f1.jpg)

| Contrast dimensions | Legacy Computer Use | Skydive default file (17x) | Skydive Extreme Gear (26x) |
| --- | --- | --- | --- |
| Click frequency per minute | About 12 times per minute | Approximately 209 beats per minute | 320–346 beats/min |
| End-to-end response delay | About 4.6 seconds | Sub-second level follow-up | Minimum 0.17 seconds |
| OSWorld 2.1 cross-software long tasks | About 11 minutes | Compress to about 2 minutes | Accuracy is on par with the slow mode |
| Pro 500 available weekly hours | Not applicable | About 25 hours per week | Only about 2.7 hours per week |

　　In the authoritative cross-software desktop benchmark [OSWorld](https://os-world.github.io/) 2.1 test, multi-software collaboration tasks that originally took **11 minutes** were directly reduced to **2 minutes** to complete, and the task success rate did not drop due to acceleration.

## 3. Before paying, pour cold water on three things: 300 Strike Speed Overreach Risk and Limit Assassin

　　No matter how impressive the demo is, before you actually plan to work with it, you must clearly identify three major flaws:

　　**The first cold drop is the risk of overstepping and missing clicks under high-speed clicks. **Although the official statement states that original screen videos and recordings are not retained and only text summaries are kept when security interception is triggered, independent security assessments show that once a webpage contains a social worker lure window or an unfamiliar dialog suddenly pops up, the model still has a **13% to 29%** chance of deviation or even over-clicking. Previously, 12 clicks per minute could stop you when something was wrong; Now, with hand speed soaring to **over 300 clicks per minute**, two seconds of distraction can trigger a string of pop-ups. When dealing with real bills, production libraries, or outgoing emails, you must never take your eyes off.

![Independent safety assessments show 13% to 29% social worker inducement errors and high-throughput regulatory risks](https://hyphentech.top/obsidian-assets/openai-skydive-desktop-review/image-img05-95ea42e082.jpg)

　　**The second basin of cold water is the "time deduction even while zoning out" credit black hole and high threshold. **Because the backend continuously streams audio and video to the cloud, as long as the blue light orb at the top is left on, even if you answer a call for half an hour without saying a word, your weekly quota will drop rapidly—the first batch of early adopters suffer the most mistakes when forgetting to close the session and burning it dry.

　　Moreover, the free version, **$20** Plus, and regular business editions are all currently blocked: entry-level Pro 100 costs **$100/month** (default tier about **5 hours** per week**), **$200/month** Pro 200 is about **10 hours** per week; Even if you reach **$500/month** Pro 500, the default tier is **25 hours** per week, and once you max out 26x Extreme mode, it's only **2.7 hours** per week, and you still have to compete with daily ChatGPT and Codex for the same quota pool.

　　**The third cold drop is due to platform and network limitations. ** Initial release is limited to macOS; Windows versions are still queued; Personal Pro accounts in the UK, EU, and Switzerland are not yet available; In domestic environments, it still heavily relies on ultra-low latency stable international links; if the network shakes, the 0.17-second follow-up advantage is immediately discounted. If you test desktop proxies on macOS, it's recommended to first create a separate non-sensitive credential test user or check screen recording authorization applications using the following command in the terminal. Don't run the main desktop naked with the SSH private key:

```bash

```

![Recommendations for selecting different subscriber groups based on five-dimensional empirical weighing](https://hyphentech.top/obsidian-assets/openai-skydive-desktop-review/image-img06-fa12bcfdb4.jpg)

## 4. Five-dimensional scoring and purchasing decisions

　　Combining official data and initial real-world performance, here's a five-dimensional empirical score: **Practical capability 8.8, Interaction speed 9.5, Security and controllability 8.0, Daily experience 8.2, Price threshold only 4.5**. If you're a heavy designer, editing, and data organizer on Mac with the $100 Pro tier, using the 17x default mode for tedious cross-scale tasks is definitely worth it—remember to turn off the orb after use; If you mainly use Windows or have a $20 Plus account, there's no need to rush for a monthly fee just to get a taste—the official team has already announced that a free Plus trial credit will be offered later. Wait until the Windows version and the discounted quota are implemented before entering the market, so it's not too late.

## References and verification sources

- [OpenAI Official macOS ChatGPT Desktop Release and Features Page](https://openai.com/chatgpt/mac/)
- [OSWorld Cross-Operating System Real Software Multimodal Agent Evaluation Benchmark](https://os-world.github.io/)
- [OpenAI Codex and desktop collaborative development documentation](https://openai.com/index/introducing-codex/)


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
