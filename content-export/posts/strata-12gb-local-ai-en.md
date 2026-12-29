---
title: "Strata running Qwen 3.8 on a 12GB graphics card? Breaking down the memory account behind 94 words per second"
slug: strata-12gb-local-ai-en
status: published
lang: en
translation_of: strata-12gb-local-ai
translation_source: machine
source_sha256: 1566f06985cf5332
date: 2026-10-06
updated: 2026-12-29
summary: "How much more memory do you need besides the 12GB graphics card? Breaking down the official speed, quantitative trade-offs, and Mac access boundaries of the Strata."
categories:
  - Tech
tags:
  - Local AI
  - Strata
cover: "/obsidian-assets/strata-12gb-local-ai/cover-f502b3c798.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []

---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/strata-12gb-local-ai/) is authoritative.

## October 31 supplement: Illustrate how experts divide their labor

In the latest edition, I used a 3D clay factory to draw the Qwen computer path explained by Stata: the graphics card retains common experts, the processor calculates experts in system memory that missed the hits, and after both sides finish, the results are merged. The screen separates where parameters are placed, who performs calculations, and how results are returned to make it easier to understand along the data route.

[Watch the full video: Why do inference engines make large models faster? Six types of acceleration technologies behind Splash and Strata](https://www.bilibili.com/video/BV1frxC6WEw7/). Around 04:26, we started heterogeneous collaboration, and at 04:58, we started talking about Strata.

![Strata Qwen desktop expert calculation path | 3D animation illustration](https://hyphentech.top/obsidian-assets/strata-12gb-local-ai/strata-experts-20261031-7b858dad1e.jpg)

In this route, cold experts remain on the processor side for computation, reducing the need to move expert weights back into the graphics card at each step. Apple's Metal and hard drive stream read paths, as well as the model phrase tables used in Qwen paths, are different execution and data objects; They differ from the KV cache that stores intermediate context states. The specific process corresponds to [Strata mechanism documentation](https://github.com/Niko1221/Strata/blob/main/docs/HOW_IT_WORKS.md).

The video simultaneously places kernel, quantization, cache, heterogeneity, speculation, and scheduling into the same relationship diagram. My selection order is to first look at the model structure, parameter positions, and transmission channels, then judge whether this division of labor suits my computer; For a complete summary, see [Six Types of Acceleration Mechanisms and Platform Selection](https://hyphentech.top/inkling-2-mini-versions-m5-pro-compare/). The following retains previous official parameters, memory accounts, and usage conditions.

> [!abstract]
> If the video memory is insufficient, should you replace the graphics card or switch to a different operating mode?
> HyphenTech · October 6, 2026

When I saw "12GB graphics card running Qwen3.8-Flash-Next," my first reaction wasn't to download it quickly, but to ask: **Where did I put the remaining weights?** ** If you only look at the memory numbers, it's easy to turn a project optimization into a physics miracle.

This time, the star is called Strata. It's not just another new model, but a local inference engine designed specifically for this model. I checked the project's Chinese description, mechanism description, model list, installation, and security documentation. This article introduces the official solution, **not tested on my Mac or Windows computer**; Performance figures retain the author's test conditions.

## 12GB isn't all the belongings, just a workbench

Previously, when looking at local models, the most convenient algorithm was "How many GB weights do I have? Do I have that much video memory?" Strata changed the division of labor: high-frequency, latency-sensitive parts were placed on the graphics card, expert weights were mainly in memory, some large tables stayed on the SSD, and the processor also participated in computation. The graphics card doesn't do the entire job alone.

![Official Mechanism Diagram](https://hyphentech.top/obsidian-assets/strata-12gb-local-ai/image-layers-ce3a3001ec.webp)

| Location | Main work | The cost cannot be avoided |
| --- | --- | --- |
| Graphics card and video memory | Key calculations such as attention; Cache is commonly used by experts | Memory still needs to be installed to run the dock and context-sensitive state |
| Processor and memory | Save expert weights; Calculate experts who missed the GPU cache | Memory capacity, bandwidth, and CPU performance all affect speed |
| Solid-state drive | Save large lookup tables; Low memory mode may also read experts | Sufficient capacity does not mean low latency; frequent expert reading slows down the process |

You can think of it as a restaurant: graphics cards are the console, memory is the prep area, and SSDs are the warehouse. The console doesn't have to be filled with all ingredients, but the kitchen can't disappear into thin air. If every dish has to be rummaged through in the warehouse, "being able to open" and "serving quickly" are two different things. This metaphor only illustrates division of labor and does not mean real hardware can be freely interchanged.

This also easily confuses two concepts: **Using only a small number of experts each time does not mean saving only a few experts. ** The project documentation describes 48 layers, each with 512 experts, totaling 24,576 cross-level experts; Each layer is routed with 10 options, not the entire answer calling only 10 from the model. The next input may require another batch of weights, so the cache is not permanently deleted.

This also explains why the solution cannot be directly promoted as "all large models can run on 12GB graphics cards": it relies on model structure and dedicated scheduling implementations. Whether another model is supported must be checked separately; you cannot just look at the GGUF format. The mechanism is shown in [Official Notes](https://github.com/Niko1221/Strata/blob/main/docs/HOW_IT_WORKS.md).

## 94 words per second is fast, but let's first look at the headline of this transcript

![Official Speed Stats](https://hyphentech.top/obsidian-assets/strata-12gb-local-ai/image-benchmark-c690dcc542.jpg)

The official NVIDIA test machines are **RTX 5070 12GB, Ryzen 5 7600, 64GB DDR5-5200, Windows**. This is the result of the complete system combination; you can't just take "12GB" and apply it to all graphics cards of the same capacity. Below is the standard format from the project model table, with units in words per second, not Chinese characters per second.

| Version | Short context generation | 128K context generation | 32K prompt processing |
| --- | --- | --- | --- |
| Q2_0 | 94 | 76 | 2,650 |
| IQ2_XS | 79 | 63 | 2,090 |
| IQ3_XXS | 62 | 49 | 1,750 |
| IQ3_S | 53 | 46 | 1,620 |
| Coder | 55 | 43 | 2,180 |

> Project author data, not tested by HyphenTech. Q2_0 Labeled engine 0.1.36, other aggregate items are 0.1.26; not strictly peer-by-version.

This table hides two very different waits. **Pre-fill** means the model reads the data you input first; **generate** is when it starts answering step by step. The 4K in a document refers to the input context, not the 4K words being output at once. The first sentence appears quickly does not mean the long report completes quickly.

For example, using the numbers in the table: 32,000÷ 2,650≈12.1 seconds. This is pure prompt processing time estimated by throughput, excluding loading, queuing, and other overhead. Generating 1,000 characters takes about 10.6 seconds and 18.9 seconds calculated as 94 and 53, respectively. These are arithmetic illustrations, not actual response time guarantees; Words cannot be directly replaced with the same number of Chinese characters.

More importantly, the fastest quantization gear does not automatically equal the most suitable gear for you. Chinese long posts, code modifications, and tool parameters vary in tolerance for error. This article does not provide an independent quality review and will not label the Q2_0 as "no loss of capability" based on the speedometer. Original model and speed charts are found in [Official Model Description](https://github.com/Niko1221/Strata/blob/main/docs/MODELS.md).

## Why can it speed up? First, guess, then let the large model correct it

![Official speculative decoding image](https://hyphentech.top/obsidian-assets/strata-12gb-local-ai/image-speculation-a0dce46b78.webp)

Besides hardware division of labor, Strata also uses the model's built-in multi-word predictive capabilities: drafting subsequent candidates in small steps, batch validation by large models, accepting suitable parts, and restarting where incorrect. This saves serial back-and-forth rather than leaving all final judgments to the small model.

Here's a seemingly unusual point: if you do more 'guessing,' it might actually be faster. The reason is that a large model's single processing can check multiple candidates, diluting expensive access and scheduling costs. If candidate hit rates are low, the benefits decrease, so fixed acceleration multipliers can't be separated from task conditions.

I would especially avoid the idea that "every output is exactly the same." Detailed project documentation explains that CPU calculation methods, expert distribution between CPU/GPU, and adaptation processes may all affect reproduction at zero temperature. **Speculative decoding verification design does not guarantee a project's word-by-word or bitwise reproduction. ** Implementation and limitations are shown in [Detailed technical documentation](https://github.com/Niko1221/Strata/blob/main/docs/DETAILS.md).

## The real calculations: video memory, memory, downloads—don't mix them up into a single number

![meme](https://hyphentech.top/obsidian-assets/strata-12gb-local-ai/image-meme-0d68107346.jpg)

| Standard quantization file | Official RAM+VRAM requirements | Expert memory accounts for about a hundred percent of the time |
| --- | --- | --- |
| Q2_0 | 37.6GB | 34GB |
| IQ2_XS | 39.2GB | 35.5GB |
| IQ3_XXS | 47.0GB | 43GB |
| IQ3_S | 54.8GB | 50GB |

> This is the model runtime resource scope described in the project description, not the download volume, nor the overall system budget including the operating system and all background applications.

In other words, "54.8GB less than 64GB" is not a conclusion that can be directly equated. The sum of RAM and VRAM in the table is not the same as your host's physical memory; The operating system, browser, long context, and other applications still require your share. Projects suggest keeping more margin at higher tiers.

Disk is another bill. The model's lookup table is about 29GB of shards, plus expert shards and other components. Install space according to the official requirement of about 80GB of free space, with larger versions requiring more. Don't think that just because the graphics card is only 12GB, you only need to download about ten GB of files.

| Your goal | Route options to consider | Restrictions to accept first |
| --- | --- | --- |
| 32GB of memory, mainly for coding tasks | Study Coder pruning versions | Not a complete model; Official records of Chinese/CJK-related issues |
| 48GB of memory, hoping to try a full expert quantification | Evaluate from Q2_0 or IQ2_XS | Don't judge based solely on video memory; Leave system margin first |
| 64GB of RAM, with more Chinese language and complex tasks | Compare the standard quantization file before choosing | The high-quality mode consumes more memory, so speed and quality need to be verified separately |
| Pursue higher-level quantification | Evaluate larger versions such as UD-IQ4_XS | SSD uninstallation changes speed and cannot continue to use 94 words per second |
| Only one 64GB Mac | Do not copy Windows installation tutorials directly | The official source does not provide a native running path for macOS/Metal |

Coder is indeed a real trade-off case: it reduces the number of experts per tier from 512 to 256, lowering the resource threshold, but it cannot be understood as "the full version is smaller and all capabilities retained." The 91.3% quoted by the author is **the SWE-bench score retention ratio for relatively complete models**, not the 91.3% task success rate; Chinese questions are an important reminder when selecting models.

Larger quantitative versions don't mean 64GB computers can't boot at all. Experts can partially read from SSDs, but that's trading latency for capacity. The project's experimental UD-Q4_K_XL download is about 111GB, and under a specified 64GB+12GB graphics setup, it only has about 7–8.5 words per second. It appears alongside 94 words per second, which precisely shows: **For the same project, using a different model setup can result in an order of magnitude difference. **

## Both Windows and Linux have their own paths, but AMD is not copying NVIDIA

![Official Runtime Interface](https://hyphentech.top/obsidian-assets/strata-12gb-local-ai/image-ui-226f29c07c.png)

There's another point worth pausing to read on this official interface: it shows about 11.2GB of VRAM usage, while system memory is about 58.5GB. This is the status of a demonstration by the author—not a new standalone performance score—but it clearly reminds us: the small memory solution doesn't eliminate the overhead of the main machine's memory.

The official installation portals are Windows START-HERE.bat and Linux setup.sh. The initial setup lets you select the model version, context, and image capabilities, then download the corresponding files. This article does not perform these portals nor install dependencies for you. Before installation, check the graphics card backend, CPU instruction support, space, and model version to save time after a failure and re-download.

The project provides chat and monitoring interfaces that let you first observe whether the system loads properly, then test your short Q&A, long data, and target tasks. The official team also released an RTX 5070 running demo; The demo proves the author has shown the path, not that I have reproduced it. The interface is more user-friendly than the command line and cannot replace compatibility checking.

| Platform and backend | What can this article confirm? | You can't just make promises on the spot |
| --- | --- | --- |
| Windows/Linux＋NVIDIA CUDA | This is the main official support path | Older graphics cards of the same capacity have the same speed |
| Linux＋AMD HIP | AMD supports documentation and author grades | Which is better than NVIDIA under the same conditions? |
| Windows＋AMD HIP | Provide a precompiled installation path | Fully aligned features and stably validated on all discrete GPUs |
| macOS + Apple chips | Installation documentation does not list the native Metal/MLX path | 64GB of unified memory can directly replicate this backend setup |

Pay special attention to AMD's graphics features: the documentation states that the Linux route uses CPU vision encoding, while Windows HIP has limitations regarding graphics and calibration. Therefore, "supporting AMD" only indicates the existence of a certain runtime route and does not mean all features are exactly the same as CUDA. Details are based on [Installation Instructions](https://github.com/Niko1221/Strata/blob/main/docs/INSTALL.md) and [AMD Instructions](https://github.com/Niko1221/Strata/blob/main/docs/AMD_HIP.md).

## Can my Mac be used? You can study calling the PC, but that doesn't mean the Mac is running it

This part is actually more useful for Mac users like me: it doesn't require every machine to natively run all models. Windows or Linux computers handle inference, while Macs handle interactions and access their services via the LAN. The premise is that the other computer truly meets the criteria, rather than hiding missing hardware under the word "LAN."

| Access method | Client address illustration | Key differences |
| --- | --- | --- |
| Same computer as the service | `http://127.0.0.1:8080/v1` | The loopback address points to the current computer |
| Mac accesses PCs on the local area network | LAN IP of [http://PC: 8080/v1](<http://PC的局域网IP:8080/v1>) | You must use the address of the PC running Strata |
| Service monitors all network cards | 0.0.0.0 | This is the listening setting, not the target address that the client should enter |

The official list lists OpenAI-style chat interfaces, Anthropic messaging interfaces, and Responses interfaces. For toolboxes like LocalBrain, what matters is whether the service can be used as a compatible backend, not whether it can directly launch Strata on Mac. **This article does not verify the adaptation of streaming, tool calls, images, or inference fields between LocalBrain and Strata, so it cannot be said to be integrated. **

Before actual integration, start with a single round of text, then check the long context, tool parameters, and visuals item by item. Compatibility with one interface name does not mean complete compatibility with every client's behavior. This step sounds uncool, but it saves time compared to discovering that tool calls quietly fail after connecting.

## The last pitfall: Local inference does not mean the entire workflow is off-network

When using the same machine, first maintain the loopback address. When a LAN is needed, follow the official security instructions to enable the API key and use firewalls to restrict trusted sources. Do not forward port 8080 to the public network; HTTP on the LAN does not necessarily mean encryption. This only explains the principles and does not modify listening or firewalls for you.

Strata performs local inference but cannot guarantee privacy for external agents. Web searches, third-party tools, telemetry, and remote MCP services can all send content off the computer. Confidential data should be viewed from the complete data stream, not just which graphics card the model is on. See the boundary [Project Security Notes](https://github.com/Niko1221/Strata/blob/main/SECURITY.md).

Open source and free also do not mean zero cost: memory, SSD, electricity, and installation and maintenance are still paid for by the user. The MIT license for project code cannot automatically replace the model's own license conditions. My advice is to first use your existing machine to determine if it's suitable, not buy hardware based solely on speed numbers.

> [!quote] My judgment
> What Strata deserves attention is not "12GB creating miracles," but organizing video memory, memory, CPU, and SSD into a researchable reasoning path. Those who already have suitable Windows/Linux computers can carefully evaluate according to the official route; those with only Mac should first distinguish between native deployment and calling PC services. First, calculate the memory, quality, and interface accounts, then decide whether it's worth the trouble.

This article is an official data analysis, not an independent performance endorsement. If you only remember one question, remember: **When it runs, what are the other hardware pieces in the computer doing for the graphics card?** ** Next time you see "running a large model with small video memory," this question is usually more useful than the advertised numbers.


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
