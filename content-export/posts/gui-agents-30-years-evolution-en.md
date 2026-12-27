---
title: "346 clicks in 1 minute: 30 years of evolution from button wizard to AI screen control"
slug: gui-agents-30-years-evolution-en
status: published
lang: en
translation_of: gui-agents-30-years-evolution
translation_source: machine
source_sha256: 3c3dea7c9fd43d07
date: 2026-12-23
updated: 2026-12-23
summary: "From the 2001 Internet Cafe Button Wizard, the 1997 Blind Screen Reader interface that sparked a billion-dollar RPA, to MIT Sikuli and the 0.17-second video stream KV Cache neural reflex arc: breaking down thirty years of AI screen control and the ultimate MCP division of labor."
categories:
  - Thoughts
tags:
  - AI
  - News
cover: "/obsidian-assets/gui-agents-30-years-evolution-en/cover-en-b88d26555c.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
article_type: "article"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/gui-agents-30-years-evolution/) is authoritative.

> [!abstract]
> Why was AlphaGo able to beat the Go Sage ten years ago, while letting the computer click its own buttons tortured engineers for thirty years? Breaking down the "pixel semantic evaporation" deadlock, the fifth-generation low-level wall-breaking route, and the MCP endgame division of labor.
> HyphenTech · Underlying Principles and Desktop Agents · 2026-12-23

　　Twenty-five years ago, you pressed `F10` in a smoke-filled internet cafe, and the mouse in the button wizard was like a clockwork mining and drinking red medicine for you all night; Today, a new generation desktop visual agent takes over the computer, **one minute can click `346` crazily, single-step delay presses `0.17` seconds** — so fast the naked eye can't keep up with the cursor. Stretch these thirty years onto the same screen, and first consider an extremely counterintuitive question: **The buttons, input boxes, and health bars on the screen were originally created by the computer itself using `0` and `1`, so why was AlphaGo able to beat the human chess master ten years ago, letting the computer press a few buttons across software to fill out a chart, yet tortured the world's smartest system engineers for a full thirty years? **

　　The root of the problem lies in the underlying deadlock planted the day the graphical user interface (GUI) was born, known in the industry as **"semantic evaporation"**. When programmers write code, buttons clearly have clear names, coordinates, and callback functions; but once the operating system hands them over to the graphics card to rasterize and write them into framebuffer memory, all structural labels instantly evaporate completely, leaving only a "pixel wall" made up of millions of red, green, and blue (RGB) pixels. To climb over this wall, humanity has changed the technical route for five generations.

## 1. The first generation "blindfolded coordinates": From the F10 button wizard in an internet cafe to the instant you move the window and drink all the red medicine

　　In 2001, the Fujian Brothers working group launched the first version of **Key Wizard**, coinciding with the golden era of "Legend of Mir" and "Stone Age" that ignited China's top CRT internet cafes. Spending all night grinding monsters and practicing pets, their fingers couldn't handle it, so everyone recorded keyboard and mouse trajectories on the gray-white retro panel, pressed `F10` heard a "beep," and ran off. When they lost control, they frantically snapped `F12` and stopped abruptly.

![anjian_ui](https://hyphentech.top/obsidian-assets/gui-agents-30-years-evolution/image-anjian-ui-5cb28edfef.png)

　　The original button wizard and the 2003 [AutoHotkey open-source scripting engine](https://www.autohotkey.com/) were blind people blindfolded from the start, only recognizing the screen's dead coordinates.

　　Soon, the brother workgroup stuffed the entire generation of Enlightenment cheats and automation players' "grab" color pickers and `FindColor` commands: ** Have the script fixate on the few pixels on the red blood cell in the lower left corner of "Legend of Mir" — as soon as the color fades from bright red to gray-black, it immediately simulates the keyboard to capture `F1` and drink strong sunwater. **But this old trick is fragile — switching monitor resolutions, accidentally dragging the window 5 pixels to the right, or adding a layer of anti-aliasing font in game updates, the script instantly goes crazy and drinks all the medicine in the backpack into an empty space. It never understands the screen, only memorizing a coordinate chart that can be disabled at any time.

![mir2_hp](https://hyphentech.top/obsidian-assets/gui-agents-30-years-evolution/image-mir2-hp-c8a1580a94.webp)

## 2. The second generation of "blind screen reading backdoors": In 1997, the accessibility tree unexpectedly gave rise to a $35 billion RPA empire

　　Since hard pixels are too fragile, can we bypass the graphics card rendering and directly extract the semantics of controls that haven't evaporated yet? Here lies a fascinating story in software history that few people mention: **Today's enterprise office automation (RPA) industry, worth tens of billions of dollars, is not technically founded by commercial automation companies, but by Microsoft's 1997 screen reader interface `MSAA` for visually impaired users (upgraded to `UI Automation` in 2008). **

![ms_inspect](https://hyphentech.top/obsidian-assets/gui-agents-30-years-evolution/image-ms-inspect-996209d661.webp)

　　Microsoft's original intention was very pure: visually impaired users couldn't see pixels, so the system required all standard desktop windows to maintain a hidden **accessibility control tree** in the background, clearly recording "where the save button is, what the input box is called, and whether it can be clicked" into tree nodes for screen readers to read aloud (the browser camp also introduced [Selenium](https://www.selenium.dev/) in 2004 to directly capture web DOM trees). In 2005, Daniel Dines, a programmer who left Microsoft and returned to Romania, gathered 10 people to build a low-level control crawling tool `DeskOver`. After ten years of hard work, it was renamed **UiPath** in 2015 to enter enterprise financial report automation. When the NYSE struck the clock in 2021, its market value once surpassed **$35 billion**, and leading domestic tools like Shadow Blade emerged.

　　But "hacking through accessibility backdoors" ultimately has a prerequisite: the target software must obediently hand over the control tree to the system. **Once encountering full-screen DirectX games, Citrix remote virtual desktops commonly used by banks and government enterprises, web Canvas canvases, or custom-painted skin-modified clients, opening Microsoft's official `Inspect` tools reveals a blank space**; Moreover, upstream software only needs to release a version and change the button ID, and RPA robots built by companies that cost millions will collectively strike the next morning.

## 3. From MIT "Screenshot Writing" to Multimodal Spatial Myopia: The First Four Generations Stuck in a 4.6-Second Screenshot Deadlock

　　The backdoor couldn't be reached, so researchers had to look up and tough the pixel wall again. In 2009, MIT CSAIL Lab published the legendary project **Sikuli** (meaning "God's Eye"), doing something extremely geeky: **without writing coordinates or checking control IDs, just stuffing a small screenshot of the "OK" button into the `click()` parentheses in Python code**, and running it relied on OpenCV pixel template matching plus Tesseract OCR to fill the screen with image searches. This "mechanical compound eye" finally managed to work remotely, but switching to dark mode or setting the system zoom to `125%` blinded the template on the spot.

![sikuli_ide](https://hyphentech.top/obsidian-assets/gui-agents-30-years-evolution/image-sikuli-ide-827320e953.webp)

　　It wasn't until the 2023 launch of multimodal visual large models (VLMs) that the fourth-generation approach truly made machines understand that "whether it's round or square, bright or dark, the cross in the upper right corner is closed." But the first generation of large models suffered from severe **spatial myopia**—fully understood, and when it directly reported mouse `(x, y)` pixel coordinates, it would easily deviate by 30 to 40 pixels in the blank space.

　　Microsoft Research had to hand over two crutches in a row: in November 2023, **Set-of-Mark** first used a detector to label elements on a white background with black numbered plates, forcing the model to answer multiple-choice questions by "dotting box 12"; In August 2024, the [OmniParser open-source visual parser](https://github.com/microsoft/OmniParser) specifically split pure pixel screenshots into structured icon semantic maps.

![som_paper](https://hyphentech.top/obsidian-assets/gui-agents-30-years-evolution/image-som-paper-044835ec6c.webp)

　　Looking at the authoritative benchmark [OSWorld and rankings jointly published by HKU and Carnegie Mellon University, the benchmark](https://os-world.github.io/) (running 369 cross-software tasks on real Ubuntu, Windows, and macOS), the data records an astonishing climb over these three years: **The proficient human baseline is `72.36%`; at the beginning of 2024, the strongest model was only a dismal `12.24%`; By early 2025, Operator climbed to `38%`, and by early 2026, the new generation architecture has caught up to `65% ～ 75%`. **But when you first use Computer Use, it still feels like slow-motion slideshows, with the root cause stuck in the "screenshot loop"**: take a full-screen large image → upload to the cloud→ re-encode visually→ think about coordinates → tap once, wait for refresh before screenshot, step by step **`4.3 ～ 4.6` seconds**, you can only click eleven or twelve times per minute.

![osworld_arch](https://hyphentech.top/obsidian-assets/gui-agents-30-years-evolution/image-osworld-arch-0dd6f18d53.webp)

## 4. Fifth Generation 0.17-Second Neural Reflex Arc: Continuous H.264 video stream + 90% static desktop KV Cache multiplexing

　　The reason **Skydive**, launched on ChatGPT desktop in mid-December 2026, instantly swept through the geek community is that it directly reduced the single-step delay from just over 4 seconds to **`0.17` seconds**—default mode is **211 hits per minute**, Speed mode jumps to **`327 ～ 346` hit**, speed increases by **17 to 26 times**, and complex task time drops from 11 minutes to 2 minutes, forcing the official team to create a special "slow mode" to help humans see exactly where it clicked.

![skydive_speed](https://hyphentech.top/obsidian-assets/gui-agents-30-years-evolution/image-skydive-speed-c2ca7e23ee.webp)

　　How does it help bridge the more than twenty-fold gap? Breaking down the client-side packet capture and system call stack essentially means using a four-layer full-link reconstruction to turn "photo analysis questions" into a "real-time neural reflex arc":

| Architecture level | Fourth-generation traditional visual control screen (4.6s/step) | Fifth-generation real-time streaming screen (0.17s/step) | Key points for project acceleration |
| --- | --- | --- | --- |
| Image capture end | Scheduled full-screen static PNG/JPEG screenshots | Straight hook system synthesizer ScreenCaptureKit H.264 incremental stream | Zero duplication overhead for full-screen re-encoding |
| Network transmission end | HTTP request/response round-trip polling | Embedded LiveKit WebRTC uses UDP direct connection /realtime/sd | Audio-visual flow and millisecond-level bidirectional convection between keyboard and mouse commands |
| Multimodal inference end | Speech-to-text → Piecing diagrams → Thinking long and expose coordinates | 1.05 million context-native interlaced audio tokens and video frame tokens | Before he finished speaking, the cursor listened and predicted the next move |
| Memory computing power password | Each step, recalculate the attention of the entire desktop background | Lock 90%+ across frames for static desktop pixels for aggressive KV Cache reuse | Combined with $0.05/M cache, only incremental calculation of cursor and popup area |

　　This caching mechanism also exposes many users' complaints about the "billing pitfalls": why do people pour a glass of water without touching their computers, yet the weekly 60-minute free quota or API cache fees keep running away? Because the underlying WebRTC video streaming and the desktop KV Cache in video storage keep the heartbeat beating for a single second.

　　Meanwhile, within four days, the GitHub community quickly released free cross-platform open-source alternatives such as `Freefall`, `Opensky`, and `divemakeup` written in 30MB Go language; But comparing the following open-source architecture diagram reveals the gap—** community solutions currently mostly have a hybrid shell of "second-generation accessibility tree annotation + fourth-generation high-frequency screenshots," while what's truly scarce are the base weights trained by native video action flow and the cross-frame pixel KV Cache at the inference engine level. **

![freefall_arch](https://hyphentech.top/obsidian-assets/gui-agents-30-years-evolution/image-freefall-arch-2c96f49991.webp)

## 5. The risk of power struggle after speeding over 300 hits, and the endgame division of labor between "pixel control screen vs. local MCP."

　　After breaking 300 hits per minute, a safety crack even more terrifying than slow was laid on the table: Previously, if you clicked once every 4.6 seconds, you could watch the mouse slowly move toward "Clear Warehouse" or "Confirm Transfer," and still have time to grab the mouse and press stop; **Now `0.17` every second, it takes one blink to click three times in a row. **Independent Red Team reviews show that when faced with social worker traps disguised as system pop-ups and hidden visual prompt injections on web pages, high-speed screen control proxies still have a **`13% ～ 29%`** delay rate—once a malicious page tricks the front probe, the human eye can't even hit the brakes.

　　Connecting the 30 years of evolution, the debate over "future AI will rely on pixel mouse or MCP and API" actually has the clearest engineering answer—**neither can replace the other, but we must not use the opposite place:**

- ** Already have high-frequency core workflows with command line, structured interfaces, or standard MCP, firmly stick to locally controllable MCP and don't use screen recording clicks to regress. ** Reading and writing local documents, running code tests, loading databases, or batch generating Office reports, using structured tools not only results in zero visual errors and zero continuous traffic burn, but also locks permissions for every whitelist directory — this is also why I insist on deeply decoupling local large models from deterministic multimodal MCP toolboxes while refining the free desktop workbench [LocalBrain](https://hyphentech.top/localbrain-local-ai-box/) ([GitHub Releases full platform installation package release page](https://github.com/HackerChi-Hub/localbrain-releases/releases)).
- **Forty-year-old legacy industrial software, outdated financial clients, and cross-network banking closed-source windows without interfaces are left to the visual control screen in the isolated sandbox to backfire. **The pixels on the monitor are the only universal interface that requires no approval from any old vendors; Anyone who wants to hand over full keyboard and mouse control to a cloud-based high-speed screen control agent must be locked in an independent test account or virtual machine sandbox, and immediately disconnect the real-time session after use.

　　From the button wizard `F10` in 2001 in internet cafes that watched red and blue blood cells, to today's 0.17-second neural reflex arc that takes over the entire screen while listening to you, machines have spent thirty years finally climbing over that pixel wall; But the faster the computer runs, the more we have to hold the `Esc` stop button in our palms that can cut off and take over at any moment.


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
