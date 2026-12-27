---
title: "Laptop 4-minute hand-made large model: Real machine training with 12.23 million parameters and a $100 million threshold"
slug: train-your-own-llm-from-scratch-en
status: published
lang: en
translation_of: train-your-own-llm-from-scratch
translation_source: machine
source_sha256: bc4a7ba89def09dc
date: 2026-12-25
updated: 2026-12-27
summary: "The M5 Pro laptop ran three sets of real machine training: 199 lines of pure Python word creation, 7 minutes of training on a 12.23 million parameter \"Three Kingdoms\" small model, 3 minutes 37 seconds with 3.53GB of memory for LoRA fine-tuning, breaking through three hard walls worth hundreds of millions and a 0.18% personal cutoff."
categories:
  - Tech
tags:
  - AI
  - News
cover: "/obsidian-assets/train-your-own-llm-from-scratch-en/cover-en-2c5c3299a4.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
article_type: "article"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/train-your-own-llm-from-scratch/) is authoritative.

> [!abstract]
> In 2019, training GPT-2 cost $43,000 a week, but today my laptop can complete the entire process in just a few minutes—I ran three sets of experiments on an M5 Pro, breaking through the 200-line math framework, the three hard walls of 10,000 cards, and the 0.18% golden cutoff that ordinary people must grasp.
> HyphenTech · Local Training and Underlying Principle Testing · 2026-12-25

　　In 2019, OpenAI trained a first-generation GPT-2 from scratch for **$43,000** and burned down the data center for a whole week; By 2026, Andrej Karpathy's [nanochat open-source training project](https://github.com/karpathy/nanochat) has lowered the threshold to **$48** in less than two hours, while the domestic **77,000-star** open-source project [MiniMind repository](https://github.com/jingyaogong/minimind) can even refine a conversational minimodel from scratch for **3 yuan** per card.

　　** Entry costs have plummeted nearly 900 times, so why is the single-time development bill for top-tier large models still surpassing $100 million? ** I personally ran three sets of pre-training and fine-tuning experiments from scratch on this Apple M5 Pro laptop, peeling back the black box layer by layer for you.

## 1. 200 lines of code to fit the math framework: From countless strawberries to reading "Three Kingdoms" in 7 minutes

　　Stripping the large model of mystery, there are only three steps to load text into the graphics card: first, pass through about 20 core logic `BPE` subword splitters to integer numbers—in hands-on tests with OpenAI's `o200k` word splitter, you'll see that the English `strawberry` is directly split into three integer blocks: `st`, `raw`, and `berry` (not 10 independent letters at all, which is exactly the root cause of the old large model's errors in several `r`); Next, the lookup word vector table becomes a high-dimensional coordinate, and finally fed into the 2017 Transformer self-attention layer, where the `Query / Key / Value` dot product calculates the probability distribution for the next word.

![tiktoken_bpe](https://hyphentech.top/obsidian-assets/train-your-own-llm-from-scratch/image-tiktoken-bpe-bc708aea43.webp)

![attn_vis](https://hyphentech.top/obsidian-assets/train-your-own-llm-from-scratch/image-attn-vis-6fcf06f37f.webp)

　　Just how concise is this math system? I first ran the first set of experiments on a single-core CPU—Karpathy with only **199 lines of pure Python** (without PyTorch or even NumPy), handwritten `microgpt`:`4,192` parameter input into 32,000 personal names, ran 1,000 steps in just **`97` seconds**, and the error loss dropped from randomly guessed `3.36` to `2.06`, and I came up with new names like `karia`, `alerin`, etc.

　　Next, for the second set of experiments, I switched to the M5 Pro's 20-core GPU and used PyTorch to handwrite a **6-layer, 12.23-million** Chinese mini GPT from scratch, feeding the entire **620,000-word *Romance of the Three Kingdoms**** (4,062-word list) into it.

![nanochat_gh](https://hyphentech.top/obsidian-assets/train-your-own-llm-from-scratch/image-nanochat-gh-14c791bccb.jpg)

![minimind_loss](https://hyphentech.top/obsidian-assets/train-your-own-llm-from-scratch/image-minimind-loss-10fb35fbf7.jpg)

　　On the first run, I immediately fell into a textbook pitfall: forgot to reduce the standard deviation of the list initialization to `0.02`, and at step 0, the loss shot directly to **`250.77`** (far exceeding the theoretical randomness value of `8.31`). When asked "But it says Xuande," it got stuck and spat a row of `玄德德德德`.

　　After fixing initialization and adding gradient cropping, the evolution speed is visibly fast: **35 seconds (200 steps)** pops up "Cao Cao, General, Yin Ma Dai"; **In less than 2 minutes (600 steps)** learns classical Chinese colons and quotation marks on my own; **Runs 2,500 steps in total 7 minutes, with a memory peak of only `475 MB`**, loss pressed to `3.85`, and then loses "But Says Xuande", it can smoothly connect: `却说玄德到汉中，操谓王云：刘备未可轻敌，必为国家之策。`

## 2. Three hard walls worth hundreds of millions of yuan built upon a 100 million times magnification: Why can't even a 24GB graphics card run with a 15GB model?

　　If you can learn classical Chinese narrative in just 7 minutes on a laptop, why can't ordinary people develop a commercial main model at home?

　　Applying the local tested `1.79 TFLOPS` throughput into DeepMind's famous **Chinchilla `1:20` golden scaling law** (training word numbers at least 20 times the number of parameters) becomes clear: training an entry-level 7B model requires feeding 140 billion words from zero training, this laptop will run day and night for **104 years** (pushing to FP16 limit for 13 years); To replicate 405B's Llama 3 (15 trillion words), you have to plug in from **670,000 years ago in the Paleolithic era** to today. And once scaled up, it would immediately crash into three invisible physical walls of a single card:

![chinchilla_law](https://hyphentech.top/obsidian-assets/train-your-own-llm-from-scratch/image-chinchilla-law-c02df27679.webp)

| Three hard walls worth hundreds of millions of yuan | Core physical/engineering bottlenecks | Authoritative papers provide direct measured data |
| --- | --- | --- |
| (1) Data Cleaning Wall | The original webpage is full of SEO junk; washing data is a hundred times harder than writing models | FineWeb washed 96 rounds of full-network snapshots to get 44TB; Microsoft's 1.3B Phi-1 counterattacked by refreshing textbooks with 15.5B |
| (2) VRAM 8x expansion wall | Backpropagation requires the gradient + FP32 principal weights and Adam's first- and second-order momentum | The 7.5B FP16 model weighs only 15GB, and the full-parameter training memory skyrockets eightfold to 120GB |
| (3) Ten-thousand Card Chain Failure Wall | Bad cards every few hours + dirty characters trigger gradient explosions + silent miscalculations | Llama 3 ran 16,000 H100 cards and crashed 419 times in 54 days (averaging crashes every 3 hours). |

![llama3_faults](https://hyphentech.top/obsidian-assets/train-your-own-llm-from-scratch/image-llama3-faults-377012663c.webp)

　　Opening the operations and maintenance grievance sheet on page 13 of the Llama 3 paper: 16,000 H100 cards ran continuously for 54 days, GPU failures **148 times**, HBM3 high-bandwidth VRAM **72 times**, and even **6 instances** of floating-point errors without errors "silent data corruption"; AllenAI's fully open-source `OLMo 2` even triggered a gradient ECG explosion due to a string of repeated `255` garbled text mixed into the corpus. Epoch AI's breakdown of cutting-edge bills revealed that electricity costs actually only account for **2%~6%** of total costs. What really consumed over 100 million dollars were **47%~67% of 100K hardware depreciation** and **29%~49% of top troubleshooting teams**.

## 3. Keep an eye on that 0.18% golden cutoff: 3 minutes 37 seconds, 3.53GB of memory to forge your exclusive model

　　Are ordinary developers just staring blankly? On the contrary—the most worthy numbers in the entire paper are hidden in the `DeepSeek-V3` paper page 5 cost summary: with a total training cost of 2.788 million H800 card-hours ($5.576 million), ** in the "post-training" phase of domesticating a bare base that only knows word relay into a smart assistant took only 5,000 card-hours (about $10,000), accounting for just `0.18%` of total computing power! **The most money-burning `99.82%` The general education foundation open-source community has already paid your bills for free, leaving ordinary people at their desks to take over the final `0.18%`. The ace key is the 4-bit backbone that freezes **LoRA / QLoRA**, which only trains less than 1% of low-rank bypass matrices.

![r1_aha](https://hyphentech.top/obsidian-assets/train-your-own-llm-from-scratch/image-r1-aha-4d8b01a13a.jpg)

![lora_paper](https://hyphentech.top/obsidian-assets/train-your-own-llm-from-scratch/image-lora-paper-d562c395af.jpg)

　　Let's look at the third set of real-world tests I ran on the M5 Pro: I took an open-source `Qwen3-1.7B 4-bit` model of `984 MB`, handwrote **72** high-purity Chinese Q&A (64 training questions, 8 blind tests), and deliberately embedded internal codenames that the original model would never have seen — "Black Powder Alchemy Furnace-2026" and [LocalBrain](https://hyphentech.top/localbrain-local-ai-box/) on-device positioning.

　　Before fine-tuning, the bare model was full of nonsense about chemical plant reactor temperature and pressure; Using Apple `mlx-lm` to mount 16-layer LoRA (only training **`0.289%`**, i.e., 4.98 million parameters), **ran 240 steps in just `3 分 37 秒` (less than 4 minutes), peak memory occupied only `3.53 GB` (easily running on a 16GB ultrabook), and the exported adapter patch only required `57 MB`! ** After mounting and testing, the parameters and passwords were exactly right. At the same time, this set of experiments also identified a highly valuable practical pitfall: training loss fell all the way to a beautiful `0.041`, but the validation set's loss bottomed out at step 40 (`2.645`)** and then rebounded to `3.429`—when fine-tuning small datasets, don't blindly believe in reducing training errors to zero; focus on the validation set's turning point and stop decisively early to avoid overfitting and mixing flavors.

　　If you want to get hands-on today, remember this golden division of labor: **Frequently changing knowledge documents are searched via RAG, and only when you need to change your speaking tone, lock output formats, or inject unique business habits do you switch to LoRA** (Mac prefers `mlx-lm`, visual interface chooses 76,000 stars `LLaMA-Factory`, N card single-card acceleration choose 64,000 stars `Unsloth`). Refining from zero to general-purpose brains is heavy industry for ten-thousand-card supercomputers, but spending 4 minutes forging a suitable weapon on the shoulders of open-source giants means any personal computer can start working today.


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
