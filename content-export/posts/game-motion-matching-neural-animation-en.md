---
title: "1GB Motion Capture Pressed in 7.1MB: Why don't 3A characters slide?"
slug: game-motion-matching-neural-animation-en
status: published
lang: en
translation_of: game-motion-matching-neural-animation
translation_source: machine
source_sha256: d4a0448749a4337e
date: 2026-12-12
updated: 2026-12-19
summary: "From traditional state machines to 9-microsecond pose retrieval and dual-skeletal cosine theorem IK, and then Ubisoft pushing 995.6MB of motion capture into 7.1MB of learning action matching, unraveling the source code for AAA characters without sliding."
categories:
  - Thoughts
tags:
  - AI
  - News
cover: "/obsidian-assets/game-motion-matching-neural-animation/cover-9a0a69a640.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
article_type: "article"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/game-motion-matching-neural-animation/) is authoritative.

> [!abstract]
> Unveiling the Open-Source Action Matching and SIGGRAPH Paper Test Table: How the Game Industry Uses 9-Microsecond Pose Search, the Middle School Cosine Law, and 3 Micro Feedforward Networks to Cure the Character "Space Step"
> HyphenTech · 2026-12-12

　　When playing early or low-budget 3D games, it's easy to encounter a moment that breaks the immersion: the character is clearly stepping forward, but their feet slide down stone steps as if oiled; A sudden smash of the joystick to stop and turn around, twisting the upper body but still stiffly drifting in place. In contrast, in "Black Myth: Wukong," swinging a stick on snowy steps and turning back, or "Red Dead Redemption 2" stepping down muddy slopes, each step feels like a real person's flesh and blood pinned to the ground.

　　Many people think this is just a big company willing to spend money hiring more motion capture actors. In fact, just by stacking raw motion capture footage, a single complex creature's action library can skyrocket to **995.6MB** (nearly **1GB**), and players' memory simply can't handle it. To completely fix the slide without overloading memory, the gaming industry flipped the technical foundation three times and finally stuffed nearly 1GB of motion capture into a local micro-neural network of only **7.1MB**.

![Ubisoft SIGGRAPH 2020 Learning Motion Matching Paper and Compression Ratio](https://hyphentech.top/obsidian-assets/game-motion-matching-neural-animation/image-img01-5e581e866a.jpg)

## 1. Lift off 300 connected spider webs: 9 microseconds action matching

　　Over the past 20 years, most games have relied on a **finite state machine (FSM)** to control character walking: freeze, walk slowly, run fast, turn left 90 degrees, stop abruptly, and pull right foot into dozens of short animations, then connect them one by one using conditional arrows. Once the animations become rich, over 80 states can weave more than 300 transition lines, densely woven into a spiderweb-like structure in the editor. The fingers pushing the joystick are always faster than the fixed rules—the character is sprinting with the left foot, you suddenly pull the joystick in the opposite direction, the state machine still forcefully replays over 200 milliseconds of transition blending, the displacement coordinates have already reversed, and your feet naturally skate on the ground.

　　In 2016, when Ubisoft shared "Glory Soul" at GDC, it directly removed the status net and introduced **Motion Matching**—the official built-in pose search in Unreal Engine 5.4+ today. Its approach was extremely straightforward: not a single state transition line was written by hand, but tens of thousands of original motion capture frames recorded by actors were thrown into the database, and the system was searched live every few frames during execution.

![Action matching is based on real-time retrieval of current posture and future trajectory](https://hyphentech.top/obsidian-assets/game-motion-matching-neural-animation/image-img02-2ad5bb68f3.jpg)

　　Open it [Daniel Holden's open-source Motion-Matching source code](https://github.com/orangeduck/Motion-Matching) The core search vector is only a refined **27-dimensional feature**: the first half records the position and speed of both feet at that moment, ensuring the bones don't teleportate or twitch during frame cutting; the second half pushes along the joystick toward three segments of movement within **1 second** that predict the future in advance, using a double-layer enclosure box to cycle through tens of thousands of frames to find the least costly frame, with a single search taking only **9 microseconds**. As soon as the joystick pulls back, the engine immediately picks out a real video of the right foot pushing off the ground and stopping abruptly to turn back, and the flat slide disappears from the root.

## 2. Moving footage on flat ground to the steps: Two cosine theorems lock the heels

　　Matching actions alone isn't enough. The motion capture studio floor is completely flat, and the game world is full of stone steps and slopes. You can upload footage directly onto flat ground, where the front foot will pierce the stone and pierce the mold, and the back foot will hover in midair stepping on the air.

![Correction of Footholds in Flatland Motion Capture Data Facing Varying Heights](https://hyphentech.top/obsidian-assets/game-motion-matching-neural-animation/image-img03-e7f3bcd3e5.jpg)

　　At this point, it's time for **Two-Bone Analytical Foot IK)** to wrap up. The usual animation is the forward kinematics of "thigh driving calf and then foot"; Inverse kinematics is just reversed: first, a detection ray is cast downward from the sole of the foot to accurately measure the true height of the step, slightly sinking the pelvic center of gravity to prevent the lower leg from being stretched straight or snapped. Finally, directly apply the **Cosine Law** from middle school math — the thigh length is known, calf length is known, the straight-line distance from the hip bone to the step's footing is measured, all three sides are complete, and two lines of inverse cosine formulas calculate on the spot how many degrees the knee and ankle should bend, pinning the heel firmly to the stone step surface with a geometric error of **0.0 millimeters**.

![3A Action Matching and Terrain IK Coordination in the Actual Gameplay](https://hyphentech.top/obsidian-assets/game-motion-matching-neural-animation/image-img04-cbb0f7ed3c.jpg)

## 3. From 995.6MB to 7.1MB: The dimensionality reduction blow of three micro feedforward networks

　　Action matching combined with dual skeleton IK makes the protagonist as smooth as a movie, but in open-world games, once you try to spread out all the NPCs and creatures on the street, you immediately hit a memory wall. The more detailed the action, the more raw motion capture frames are packed into memory; traditional lossless animation compression can only be compressed by about **5 times**. In Ubisoft's La Forge lab's test report at SIGGRAPH 2020, memory overhead skyrockets with complexity:

| Motion capture dataset | Traditional action matching memory | Learning Action Matching (LMM) | Single-core single-frame inference takes time |
| --- | --- | --- | --- |
| Foundation flat mobile library | 52.1 MB | **5.3 MB** | Approximately 0.20 ms (200 microseconds) |
| Complex terrain climbing library | 104.7 MB | **5.5 MB** | **0.20 ms** (nearly 7 times faster than the original PFNN) |
| Large quadrupeds (Bear) | **995.6 MB (nearly 1 GB)** | **7.1 MB (reduced approximately 140x)** | **0.34 ms** (INT16 quantization can be further compressed to **3.5 MB**) |

　　The breakthrough approach is exactly the same as running quantization small models on local computers: **let the small neural network "carry" the entire motion capture library, and destroy the original video library at runtime. **The first-generation Phase Function Neural Network (PFNN) in 2017 compressed the 100-megabit terrain library to **9.3MB**, but a single-core CPU frame was **1370 microseconds (1.37 milliseconds)**, so dozens of characters on the same screen were still tight.

![SIGGRAPH 2017 PFNN and the Evolution of Neural Network Animation](https://hyphentech.top/obsidian-assets/game-motion-matching-neural-animation/image-img05-0932f57238.jpg)

　　Three years later, at SIGGRAPH 2020, Ubisoft unveiled its trump card: Learned Motion Matching: instead of building bulky large networks, it splits into three purely feedforward mininets totaling just over 200 rows of matrix multiplication—**Projector** mimics nearest neighbor search every 10 frames, **Stepper** deduces hidden space features along the timeline, and **Decompressor** instantly restores the three-dimensional coordinates and rotation angles of the entire skeleton. The 995.6MB giant animal library is directly pushed into **7.1MB**; If further 16-bit integer quantization is done, the size can be cut in half to about **3.5MB** (total compression about 280 times).

![Memory-compression with learning-based action matching and 200 microseconds ultra-fast reasoning](https://hyphentech.top/obsidian-assets/game-motion-matching-neural-animation/image-img06-d39d6caccf.jpg)

　　Ubisoft recruited **34** subjects (half of whom were senior AAA animation directors, motion capture artists, and game programmers) for double-blind testing: the average joint position error of the whole body was only **1.4 cm**. Even veteran animation directors couldn't tell which side had hundreds of megabytes of original film and which side had a few megabytes of neural networks in the blind test. **32 people (94.1%) **voted in favor of directly replacing it with the official game. When people talk about games, AI always stares at NPCs and chats with NPCs, but the hardest innovation has long been hidden underneath—no need to compete for graphics card VRAM or network interfaces, relying solely on a few megabytes of local quantization networks to accurately calculate every turn and landing within fractions of milliseconds.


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
