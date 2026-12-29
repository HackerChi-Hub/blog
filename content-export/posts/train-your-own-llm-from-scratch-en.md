---
title: "Laptop 4-minute hand-made large model: Real machine training with 12.23 million parameters and a $100 million threshold"
slug: train-your-own-llm-from-scratch-en
status: published
lang: en
translation_of: train-your-own-llm-from-scratch
translation_source: machine
source_sha256: e9eaff8a3a2a9731
date: 2026-12-25
updated: 2026-12-29
summary: "M5 Pro three-set real machine training transcript: 199 lines of pure Python word creation, 7 minutes from scratch to 12.23 million parameter \"Three Kingdoms\" model, 3 minutes 37 seconds 3.53GB memory to run LoRA and detect Iter 40 to pass the fitting turning point, breaking through three hard walls of 100 million yuan."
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
> From spending $43,000 running a week in 2019, to today creating a dedicated patch on my laptop in 3 minutes and 37 seconds—I ran three complete experiments on my M5 Pro, uncovering 199 rows of skeleton, three hard walls worth hundreds of millions, and a 0.18% personal breakthrough in one go.
> HyphenTech · Underlying Principles of Large Models and Local Tests · 2026-12-29

　　In 2019, OpenAI spent **$43,000** to train the original GPT-2 from scratch, and the data center graphics cards roared for a whole week. By 2026, former OpenAI core member Andrej Karpathy's open-source project [nanochat](https://github.com/karpathy/nanochat) has reduced training to **$48**, less than two hours; The domestic **77,000-star open-source project [MiniMind](https://github.com/jingyaogong/minimind) even runs a single consumer graphics card for two hours and costs about **3 yuan**, and can train a 64-million-parameter conversational model from scratch.

　　In just seven years, the entry barrier for training from scratch has plummeted by nearly **900 times**. But the problem immediately appeared: if laptops can run now, why does investment in top-tier cutting-edge large model R&D still soar past **$100 million**? I decided to skip the empty talk and directly run three sets of pre-training and fine-tuning experiments from scratch with this **Apple M5 Pro (20-core GPU, 64GB unified memory)**—from 199 lines of pure Python character creation, to training a 12.23-million-parameter "Three Kingdoms" continuation model in 7 minutes, to 4-bit LoRA-exclusive fine-tuning in 3 minutes and 37 seconds, fully revealing the physical reality of every step after text is loaded onto the graphics card.

> [!tip] Three sets of real-world M5 Pro training and test overview
> (1) MicroGPT skeleton verification: 199 lines of zero-dependency, pure Python, 4,192 parameters single-core CPU runs in 97.75 seconds, loss reduced from 3.366 to 2.064; (2) Pre-trained Chinese GPT from scratch: 12.23 million parameters consume 620,000 words of "Romance of the Three Kingdoms"; the first round of initialization forgot to shrink the standard deviation to 250.77, and after correction, it completed the Classical Chinese continuation in 7 minutes (peak only 475.5 MB VRAM); (3) mlx-lm LoRA fine-tuning: 984 MB Qwen3-1.7B with 0.289% bypass, 3 minutes 37 seconds, 3.53 GB peak memory spits out a 57 MB dedicated patch, and also detected the Iter 40 validation set overfitting early stop inflection point.

## 1. Peeling Back the Alchemy Black Box: Three Levels of Text Entering the Graphics Card, plus 199 lines of pure Python math framework

　　When it comes to training large models, many people think it's like doing black magic in a data lab. Let's follow a Chinese phrase and type the real path into the graphics card, peeling down the filters layer by layer.

　　**The first challenge is tokenization. **The graphics card doesn't recognize Chinese characters or English letters at all; it only recognizes a row of integer numbers. The [BPE subword splitting (arXiv:1508.07909)](https://arxiv.org/abs/1508.07909) core logic is about **20 lines**: continuously scanning massive corpora to merge adjacent characters that appear together into new roots.

　　I pulled up OpenAI's `o200k` word parifier (consistent with [Tiktokenizer's online test panel](https://tiktokenizer.vercel.app/)): the English strawberry `strawberry` was directly packaged and cut into `st`, `raw`, `berry` **three integer blocks**, not 10 independent letters at all. This is the root of the large model veteran's confusion about how many `r` parts of the strawberry are — what it sees are always packaged integer numbers, not spelling them letter by letter; while the Chinese "How to train your own large model" has 10 Chinese characters, which are conveniently compressed into **5 tokens**.

![Word segmentation blind spot original file | OpenAI TikTokenizer test: strawberry split into three integers](https://hyphentech.top/obsidian-assets/train-your-own-llm-from-scratch/image-tiktoken-bpe-bc708aea43.png)

　　**The second level is the word vector table (Embedding), and the third is the Heart Transformer self-attention mechanism. **Each integer number first looks up a giant dictionary table, turning it into a long floating-point coordinate. Semantically similar words get closer and closer in higher-dimensional space; Then move on to the core module drawn by Google's 2017 foundational paper [Attention Is All You Need (arXiv:1706.03762)](https://arxiv.org/abs/1706.03762).

　　Each word is multiplied by three sets of weight matrices to generate three vectors: **Query (what clues are you looking for)**, **Key (what label you have on yourself)**, and **Value (the real semantic knowledge you carry)**. Combined with Georgia Tech's open-source [Transformer Explainer real-time visualization](https://poloclub.github.io/transformer-explainer/) You can see through it at a glance: each word uses its own query to score the keys of all previous keywords with points. High-scoring connections light up instantly, then all values are aggregated by weight, and the feedforward network calculates the probability distribution of the next word in the word list.

![Attention Visualization | Georgia Tech Transformer Explainer presents QKV dot product weights and next word probabilities in real time](https://hyphentech.top/obsidian-assets/train-your-own-llm-from-scratch/image-attn-vis-6fcf06f37f.png)

　　Listening to the string of terms, just how complex is this mathematical framework? Let's look directly at the **first minimalist real-world test** I ran natively: Karpathy's `microgpt` released in 2026. The entire source code file **only has `199` lines of pure Python**, no PyTorch installed, and not even NumPy imported—cramming a scalar autoderivative class `Value` (about 48 lines for reverse chain differentiation of the multiplying logarithm), multi-head causal self-attention, MLP feedforward mapping, and an Adam optimizer with bias correction, all packed into less than 200 lines of code. A total of **4,192 parameters**, feeding **32,033 personal names** (a 27-character word list), a pure single-core CPU took only `97.75` seconds to run **1,000 steps**.

　　Look at its convergent original log: step 1 error as high as `3.3660` (basically the theoretical value of 27-letter blind guessing `ln(27) = 3.296`), step 50 drops to `2.4050`, step 250 drops to `2.1581`, step 500 bottoms out **`2.0645`**; After sampling and reasoning, the model really spits out new words `kamon`, `karia`, `alerin`, `anton`, `keylen`—words that are not in the original table but sound like real English names. The mathematical heart of large models can be securely installed in just 200 lines of pure code.

![Real Machine Test 1 | Karpathy 199 lines zero-dependency pure Python runs 1000 steps: 97.75 seconds to reduce loss and create my own name](https://hyphentech.top/obsidian-assets/train-your-own-llm-from-scratch/image-microgpt-199-ab1f14d9f6.jpg)

## 2. M5 Pro Produces 12.23 Million Parameters from Scratch in Seven Minutes "Three Kingdoms" GPT: Pitfalls 250.77 and Visual Evolution

　　Just naming English names wasn't enough to satisfy me. I switched to the M5 Pro's 20-core GPU and used PyTorch to handwrite a mini Chinese GPT with **6 layers, 6 heads, 384 dimensions, 128 context length, and `1,223` 10,000 parameters** (precise 12,230,784). I fed the entire **620,000-character simplified Chinese "Romance of the Three Kingdoms" ** (622,068 Chinese characters and 4,062 word lists) into it as it was. The initial weights were all randomly generated, with zero pre-training background.

　　So-called large model pre-training, stripping away the exterior, is like repeatedly repeating the same four-step closed loop: (1) Give the model a preface, forcing it to guess the next Chinese character; (2) Use the cross-entropy formula to calculate how far the guess is, getting the error **Loss**; (3) Propagating backward according to the chain rule of calculus, calculate how much to blame for each of the 12.23 million parameters; (4) Use the `AdamW` optimizer to gently twist each knob one step below the error valley.

![Real Test 2 | M5 Pro 20-core GPU comparison: Step 0 blasted to 250.77 repeat vs. Step 2500 to continue "Romance of the Three Kingdoms"](https://hyphentech.top/obsidian-assets/train-your-own-llm-from-scratch/image-sanguo-step2500-a60bd6224f.jpg)

　　And on my first run, I hit a textbook-level pitfall: I forgot to reduce the dictionary initialization standard deviation to **`0.02`** according to GPT standards, the weights were too large, and it directly overwhelmed Softmax. The **0-step Loss instantly blew up to `250.77`** (4,062 words of randomly guessed math value `ln(4062)` should have only been `8.31`). At this point, letting it continue writing "Yet Speak of Xuande," the model completely freezes, sputtering a whole row of meaningless "Xuande Dede Dede De......".

　　After gradient cropping and `AdamW` forcing the weights back to the normal valley, I saved the original continuation of the same prompt phrase "Yet speak of Xuande" at six nodes: 0, 200, 600, 1,200, 2,000, and 2,500. Watching a random number grow from zero in seven minutes to develop a classical Chinese linguistic feel was extremely shocking:

- **Step 200 (Takes `35.7` seconds, Train Loss hits `7.56`)**: No longer sputtering garbled text from the repeater, I've already learned high-frequency words from the Three Kingdoms like 'Cao Cao', 'General', and 'Yin Ma Dai', but the sentences are still fragmented and random.
- **Step 600 (Time spent `111.2` seconds, less than two minutes, Train Loss `5.12`)**: No one taught punctuation and grammar; it figured out the colons, quotation marks, and line breaks in classical Chinese dialogue on its own, and wrote "The Grand General, I dare not do this." Then he was greatly shocked and said: "I and I have this myself."
- **Steps 1,200 and 2,000 (4 minutes 18 seconds → 5 minutes 57 seconds, Train Loss `4.54 → 4.12`)**: Begin to grow a full chapter-like rhythm, appearing with "The next day, a cannon fire responds, then I ask the person," and "Please come in...... The lady reports to Liu Bei, then is sent to the mountain city."
- **Step 2,500 (total time `420.3` seconds `7` minutes, consumed `1,024` ten thousand characters)**: average speed reached **`24,361` tokens** per second (about `1.79 TFLOP/s`), GPU peak VRAM only took up **`475.5 MB`**! After lowering Loss to **`3.85`**, ask "But say Xuande," it smoothly answers: `却说玄德到汉中，云长、李典、刘焉、刘备、糜芳……操谓王云：刘备等非，未可轻敌，刘备必为国家之策。`

| Actual test group for this machine | Model scale and corpus | Hardware consumption and time consumption | Key indicator leaps and core discoveries |
| --- | --- | --- | --- |
| Test 1: Karpathy microgpt | 199 lines of pure Python · 4,192 parameters · 32,033 names | Single-core CPU · 1,000 steps · 97.75 seconds | Loss 3.366 → 2.064; zero-frame dependency verification of attention and backpropagation full chain |
| Test 2: Handwritten Chinese Mini GPT | 6 floors, 12.23 million parameters · 620,000 words "Romance of the Three Kingdoms" | M5 Pro 20-core GPU · 2,500 steps · 7 minutes · 475.5 MB video memory | Step 0 Loss was 250.77, then corrected to 3.85; average speed 24,361 tok/s, learning classical Chinese narrative |
| Test 3: mlx-lm LoRA fine-tuning | Qwen3-1.7B-4bit (984 MB) · 72 Chinese Q&As | M5 Pro Metal · 240 steps · 3 minutes 37 seconds · 3.53 GB peak memory | Only 0.289% (4.98 million) parameters were trained to release a 57 MB patch; Caught the Iter 40 Val Loss 2.645 early stop turning point |

## 3. The Three Billion-Yuan Hard Walls Magnified 100 Million Times Killed: Why Can't Even a 24GB Graphics Card Train a 15GB Model?

　　If a laptop can learn classical Chinese from scratch in 7 minutes, and a domestic `MiniMind` can be made for 3 yuan, why scale the model 100 million times to a commercial flagship, causing the cost to immediately surpass $100 million? First, let's take the `1.79 TFLOP/s` throughput we just tested on the M5 Pro, apply the scaling law to calculate a child's multiplication, and you'll immediately wake up.

![Zoom Iron Law Original File | DeepMind Chinchilla Paper: Locked Parameter Quantity and Training Term Elements 1:20 Golden Ratio](https://hyphentech.top/obsidian-assets/train-your-own-llm-from-scratch/image-chinchilla-law-c02df27679.png)

　　2020 OpenAI [Scaling Law paper (arXiv:2001.08361)](https://arxiv.org/abs/2001.08361) Found that model errors steadily decrease along logarithms of computing power, data, and parameters; 2022 DeepMind milestone paper [Chinchilla (arXiv:2203.15556)](https://arxiv.org/abs/2203.15556) Further locked in the **1:20 golden ratio**—to fully feed a model, the number of training terms must be at least 20 times the number of parameters. Based on this setup: Zero Training requires a beginner model with **7 billion (7B) parameters to feed **140 billion tokens**. At the tested speed of the M5 Pro, it runs day and night for **`104.2` years**; even squeezing Apple chips to the theoretical full load limit of FP16 still requires continuous running for **`13` years**; If you want to replicate the 405-billion parameters and 15 trillion tokens of Llama 3, this laptop would have to run nonstop from **`67` millennia ago in the Paleolithic era** to today.

　　The long time is actually just the surface. What truly pushed cutting-edge large model development beyond $100 million is the **three physical and engineering hard walls** that ordinary people can never touch with a single graphics card.

### The first wall: the data cleaning wall—writing a model requires only 200 lines, and corpus washing sets the IQ ceiling

　　Directly loading raw internet pages onto the graphics card produces not an assistant but a repeater full of ad scripts, SEO junk sites, and duplicate templates. Look at Hugging Face's open-source [FineWeb paper (arXiv:2406.17557)](https://arxiv.org/abs/2406.17557): The team repeatedly cleaned, scored quality, and multiple rounds of blurred deduplication over more than ten years of **96 rounds** of historical snapshots across the entire internet, extracting **15 trillion tokens and 44 TB** of high-purity pre-trained corpora from the mud.

　　Microsoft's [Phi-1 paper (arXiv:2306.11644)](https://arxiv.org/abs/2306.11644) directly slapped parameter-only arguments in the face with actual test results: a mere **1.3 billion parameter** small model, by consuming **7 billion ** refined and synthesized "textbook-level" data, scored **50.6** in programming tests, and then took down the **15.5 billion parameter** large model that consumed 1 trillion ordinary web pages. Everyone can copy 200 lines of code skeleton, and a bucket of clean, high-density data is the true moat.

### The second wall: VRAM 8x expansion and bandwidth wall—why does a 15GB load outweigh a 24GB graphics card?

　　Many local deployment players have been puzzled: a **7.5 billion (7.5B) FP16 model file lying on the hard drive is only **15 GB**, and the inference runs so fast. Why does it crash on the moment you start full-parameter training on a 24 GB graphics card?

![VRAM 8x expansion | Microsoft ZeRO memory analysis: 15GB FP16 weights directly increased to 120GB during training](https://hyphentech.top/obsidian-assets/train-your-own-llm-from-scratch/image-vram-8x-zero-62143bffb8.jpg)

![On-chip bandwidth throat | FlashAttention reveals the flow rate gap between GPU on-chip SRAM 19 TB/s and external HBM 1.5 TB/s](https://hyphentech.top/obsidian-assets/train-your-own-llm-from-scratch/image-flash-attn-wall-62238e93ea.jpg)

　　Looking at the above Microsoft [ZeRO paper (arXiv:1910.02054)](https://arxiv.org/abs/1910.02054) The three-color memory stick extracted from the partitioned memory stick, counting every byte clearly, fully understands: a 7.5B parameter model has an FP16 ontology weight of `7.5B × 2 字节 = 15 GB`; Backpropagation stores an FP16 error gradient for each parameter, then consumes **`15 GB`**; The most ruthless is the mainstream `Adam` optimizer—because half-precision gradient accumulation easily overflows to zero, the optimizer must always reside in memory a full-precision **FP32 principal weight (30 GB)**, plus first-order momentum (30 GB) for recording historical gradient means and second-order momentum (30 GB) for recording variance. The optimizer alone swallows **`90 GB`** in one go! The three hard spends together make **`15 + 15 + 90 = 120 GB`**, which is **8 times the inference memory** (not counting the intermediate activation value that increases with the square of the sequence length during batch forward computation).

　　Even if you barely fit it with expensive card slots, you'll soon hit an even more critical loading speed wall. Stanford [FlashAttention paper (arXiv:2205.14135)](https://arxiv.org/abs/2205.14135) Clearly depicts the internal GPU flow rate: the on-chip cache **SRAM** right next to the compute core, with bandwidth up to **19 TB** per second, but only a few dozen MB of capacity; The external model's **HBM high-bandwidth VRAM** is large, but the bandwidth is only **1.5 TB/s**, a full **12.6 times slower**.

　　Early standard attention implementations had to repeatedly move huge intermediate matrices back and forth between HBM and SRAM, causing top-tier chips costing tens of thousands of dollars to spend most of their time waiting for memory. FlashAttention uses IO-aware tiling to insert attention slices into SRAM and then computes them locally to fully release computing power. When a single card cannot hold tens or hundreds of billions of parameters, major manufacturers can only link tens of thousands of liquid-cooled GPUs or Google Trillium TPUs to InfiniBand optical interconnects via NVLink to form supercomputers, overlaying data parallelism (DP), tensor parallelism (TP), pipeline parallelism (PP), context parallelism (CP), and expert parallelism (EP) to form a complete set of **5D parallelism**, forcibly piecing the entire data center into a single logical super graphics card.

### The third wall: Ten-thousand card chain failures and gradient furnace explosion—a card breaks every 3 hours, and a garbled cluster is burned out

　　Once tens of thousands of top-tier chips are connected into the same synchronous training pipeline, the physical world's probability curse immediately descends. Meta publicly tested 24,576 H100 clusters and bluntly stated that if the underlying network congestion is slightly miscalibrated, the communication efficiency of large clusters will instantly fall into a trap.

　　Opening the [Llama 3 official paper (arXiv:2407.21783)](https://arxiv.org/abs/2407.21783) Page **13** The industry-shaking real fault chart: **16,000 H100 sheets ran continuously for 54 days, training was interrupted `466` times, of which `419` were sudden accidents without warning—on average, a card crashed every `3` hour! **A closer look at the causes: GPU hardware failure **148 times**, HBM3 memory burn error **72 times**, and the most chilling of all, **6 instances** of "Silent Data Corruption," where hardware miscalculated floating-point numbers without reporting any abnormalities.

![Original list of 10,000 card failures | Meta Llama 3 paper page 13: 16,000 H100 cards, 419 unexpected interruptions over 54 days](https://hyphentech.top/obsidian-assets/train-your-own-llm-from-scratch/image-llama3-faults-377012663c.png)

![Gradient Explosion Forensics | AllenAI OLMo 2 Transcript: Corpus Mixed with Duplicate 255 Garbled Text Triggers Spikes, Tamed by QK-Norm](https://hyphentech.top/obsidian-assets/train-your-own-llm-from-scratch/image-olmo2-spike-85f94958f2.jpg)

　　Even if the hardware is fully healthy, the model itself can go crazy in the middle of the night. Watch AllenAI's fully open-source [OLMo 2 paper (arXiv:2501.00656)](https://arxiv.org/abs/2501.00656) Monitoring curve: The originally stable blue gradient line suddenly spiked like an ECG and exploded violently. Engineers traced the source code and found that the culprit was a small string of repeated `255` garbled text sequences mixed into trillions of words of corpus, and finally the architecture was tamed with `QK-Norm` and `Z-Loss` to form a steadily descending orange line.

　　After analyzing the billion-yuan expenditure structure of cutting-edge large models, independent research firm Epoch AI provided a very clear range: everyone always thinks the most expensive is data center electricity costs, but in fact, electricity costs only account for **`2% ～ 6%`** of total expenditure; What truly consumes hundreds of millions of dollars are top-tier 10,000-card hardware depreciation accounting for **`47% ～ 67%`**, and top systems and algorithm troubleshooting teams accounting for **`29% ～ 49%`**.

| Three hard walls of 100 million yuan | Underlying physics/engineering deadlocks | Authoritative papers provide firsthand empirical data |
| --- | --- | --- |
| (1) Data Cleaning Wall | The original webpage is filled with ads and template junk, and the data purity is directly locked at the upper limit | FineWeb cleaned 96 rounds of full-network snapshots and obtained 15T tokens / 44TB; Microsoft's 1.3B Phi-1 used 7B textbook data to counterattack the 15.5B model |
| (2) Video memory and bandwidth walls | FP16 weights + gradients + Adam FP32 principal weights and momentum cause 8x expansion; SRAM and HBM flow speed differences are more than ten times | ZeRO tested 7.5B FP16 full-parameter training with 120 GB of VRAM; FlashAttention revealed SRAM 19 TB/s vs HBM 1.5 TB/s |
| (3) Wanka operations and furnace wall explosion | Tens of thousands of cards synchronized for training with high-frequency hardware damage + silent miscalculations + dirty characters triggering gradient spikes | Llama 3 16,000 H100 images ran 54 days with 419 unexpected interruptions (GPU 148 / HBM3 72 / silent errors 6); OLMo 2 repeated 255 garbled gradients |

## 4. Keeping a close eye on DeepSeek's 0.18% gold cut: 3 minutes 37 seconds LoRA test and Iter 40 early stop alert

　　After gritting your teeth and running through three walls and running long pre-training, what the big companies actually get is still just a "half-finished product"—the bare base model only follows the probabilities and does text chaining. If you ask it, "Where is the capital of France?", it might just casually continue writing "Where is the capital of the UK, what is the capital of Germany?" Taming a semi-finished product that only knows how to relay the chain into a smart assistant that understands instructions and can reflect and verify calculations relies entirely on the three key tools of post-training.

　　In 2022, OpenAI's `InstructGPT` set the classic three-step approach: first, high-quality Q&A pairs were used for **supervised fine-tuning (SFT)** to teach conversational format, then an independent **reward model (RM)** was trained to score answers, and finally **PPO reinforcement learning** was used to align human preferences—the downside was that PPO training required loading four weights—policy model, reference model, reward model, and value judge—into VRM, which ordinary small teams simply couldn't handle; Stanford then proposed `DPO` to directly use the good and bad samples of human preferences for closed-side comparative optimization, eliminating the need for independent reward models; By the time `Tülu 3` and [DeepSeek-R1 (arXiv:2501.12948)](https://arxiv.org/abs/2501.12948) arrived, the industry further evolved verifiable reward reinforcement learning (RLVR) and GRPO** for objective right-or-false problems like mathematics and code—using compilers and math checkers instead of expensive human judges, sampling a set of solutions to score each other and calculate baselines. On page 5 of the DeepSeek-R1 paper, the model self-emerged in the problem-solving thinking chain with the phrase "Wait, wait. That's an aha moment," spontaneously emerging in pure reinforcement learning with the ability to check and correct errors.

![Ordinary people's golden cutoff | DeepSeek-V3 total cost of $5.576 million, with post-training accounting for only 0.18% (5,000 card-hours / $10,000)](https://hyphentech.top/obsidian-assets/train-your-own-llm-from-scratch/image-deepseek-018pct-1c5d895976.jpg)

　　The number most worth every individual developer drawing a thick red line to closely watch is hidden in the [DeepSeek-V3 paper (arXiv:2412.19437)](https://arxiv.org/abs/2412.19437) The training cost summary on page **5**: Among the astonishing total expenses of **`557.6` USD and `278.8` million H800 card times**, the post-training phase that determines the final conversational personality and ability was only spent `5,000` card hours, equivalent to `1` USD — just `0.18%` of the total process computing power! **See through this `0.18%`, and the breakthrough for ordinary people suddenly becomes clear: the most money-burning **`99.82%`** General Knowledge foundation, the open-source community has long paid the bills for all humanity for free. You don't need to remake the wheel at your desk, just precisely relay the final `0.18%`.

### M5 Pro Real Test 3: 3.53 GB RAM, 57 MB patch, and the overfit rebound that is essential for small data

　　The core key for regular people to relay training on home computers is Microsoft's [LoRA (arXiv:2106.09685)](https://arxiv.org/abs/2106.09685) and the University of Washington's [4-bit QLoRA (arXiv:2305.14314)](https://arxiv.org/abs/2305.14314). The principle is extremely elegant: the massive 4-bit backbone weight matrix is frozen unchanged, with only two extremely thin low-rank small matrices `A` and `B` paralleled beside it; During training, only **1%** of bypass parameters are updated, memory usage plummets instantly, and after training, `A × B` can be added back to the original matrix losslessly, with zero extra latency for online inference.

![Real Test 3 | M5 Pro 3 minutes 37 seconds, 3.53GB memory forged with 57MB LoRA patch, precise hits on proprietary standards after mounting](https://hyphentech.top/obsidian-assets/train-your-own-llm-from-scratch/image-exp3-lora-patch-f33cecf0ae.jpg)

　　Let's look directly at the **third set of real machine fine-tuning tests** I fully completed on the M5 Pro. I picked only **`984 MB`** open-source `mlx-community/Qwen3-1.7B-4bit`, handwritten **72 clean Chinese technical Q&As entries (64 for training, 8 for validation blind testing), and deliberately embedded a set of fictional specifications "**Black Powder Alchemy Furnace-2026**" (48GB memory redline, 240-step standard verification, password "carbon-based tea, silicon-based competitive"), as well as our self-developed tool [LocalBrain](https://hyphentech.top/localbrain-local-ai-box/) for real on-device positioning.

　　Before fine-tuning, three blind test questions were first tested on the naked model, and the failure was quite comedic: asking it three hard parameters and passwords for the "Black Powder Alchemy Furnace-2026," it seriously made up a chemical plant reactor and reported "temperature control accuracy ±0.5°C, pressure stability ±0.1MPa, reaction time deviation ±2%, acceptance code: temperature stable, pressure accurate, time accurate, fast response, meets standards!" ’”; When asked what LocalBrain does, I guessed it was "an engine for localizing video content processing and supporting behavior and emotion recognition." Next, I launched Apple's official open-source framework [mlx-lm](https://github.com/ml-explore/mlx-lm), mounting only the **16-layer** LoRA bypass (`batch-size=4`, `learning-rate=1.5e-4`, `max-seq-length=512`), with trainable parameters accounting for only **`0.289%`** (about **4.98 million **parameters) of the total parameters.

　　In actual tests, running **240 steps took only `3 分 37 秒`(`216.8` seconds)**, with an average throughput of **`606.6` tokens/sec**, and the peak unified memory consumed only **`3.53 GB`**—more than enough for a 16GB ultrabook! The final exported dedicated adapter patch file was only **`57.07 MB`**. Attaching this 57 MB patch and asking the exact same questions, the model recited word for word: "First, Apple's unified memory peak red line is stuck at 48GB; Second, LoRA standard verification steps default to 240 steps; Third, the final acceptance code is fixed as 'Carbon-based drinks first, silicon-based keeps competing.'" The "LocalBrain" positioning focused on one-click pulling of local MLX and GGUF models, isolating tool execution, and zero cloud privacy leaks was also well received.

![Early Stop Practical Alert | When the training loss is reduced to 0.041, the validation set error has bottomed out at step 40 (2.645) and has begun to rebound](https://hyphentech.top/obsidian-assets/train-your-own-llm-from-scratch/image-exp3-val-earlystop-f0cc0bc680.jpg)

　　But reporting only good news and ignoring bad news is not the style of a practical engineer; the **real overfitting lessons** caught casually in this experiment are more valuable than the success itself. Laying out the complete verification curve in `exp3_summary.json`: the blue training error (Train Loss) smoothly falls from `3.156` to the extremely beautiful **`0.041`**; The red validation error (Val Loss), which represents true generalization ability, actually starts with a rapid drop from step 1 at **`7.303`** to the lowest point at step `40`** at `2.645`**, then completely reverses upward — at step 80 it rises to `3.054`, at step 120 `3.312`, at step 160 `3.324`, at step 200 `3.389`, and by step 240, it has reversed back to **`3.429`**!

　　But in the third open-ended general question, "Why should ordinary people do LoRA fine-tuning?", the over-tweaked model slightly mixed up the original knowledge and actually made up "extract the elite parts of the teacher's model and add a pager." This ironclad rule developed by real machines must be inscribed in practice: **When using dozens to hundreds of private domain small data points for LoRA, you must separate the validation set, run evaluations every 20~40 steps, and save intermediate checkpoints, focus on the validation set's inflection points and decisively stop early**—never blindly focus on pushing training loss to zero.

```bash
# 1) 安装苹果官方 mlx-lm 框架
pip install -U mlx-lm

# 2) 准备 ./data/{train.jsonl,valid.jsonl} 后启动 4-bit LoRA 微调（3.53 GB 峰值内存）
mlx_lm.lora \
  --model mlx-community/Qwen3-1.7B-4bit \
  --train --data ./data \
  --iters 240 --batch-size 4 --learning-rate 1.5e-4 \
  --num-layers 16 --max-seq-length 512 \
  --steps-per-report 10 --steps-per-eval 40 --val-batches 2 \
  --adapter-path ./adapters

# 3) 观察日志里的 Val loss 最低点（本机实测 Iter 40 最低 2.645），用早停权重挂载测试
mlx_lm.generate --model mlx-community/Qwen3-1.7B-4bit --adapter-path ./adapters \
  --prompt "黑粉炼丹炉-2026 实测规范的三条硬参数和验收口令是什么？"
```

mlx-lm LoRA fine-tuning and early stop verification commands can be directly replicated on Apple Silicon Macs

## 5. Hands-on selection watershed and authoritative open-source tools/paper indexes

　　If you want to run it yourself on your own computer after reading today, the selection route is extremely clear: to fully understand the underlying math and backpropagation, first run 199 lines `microgpt` then clone 77,000 stars `MiniMind`; If you want to build custom models for your current business, don't just practice pretraining from scratch; just use an open-source base and pair dozens to hundreds of high-purity private domain Q&A questions — Mac users should blindly choose `mlx-lm`; those who prefer zero-code web interfaces choose 76,000 stars `LLaMA-Factory`; if you want to push VRAM to the limit and speed up more than 2x with a single NVIDIA graphics card, choose 64,000 stars `Unsloth`. Before you start, first clarify the **engineering boundary between RAG and LoRA** by using the following three specific scenarios to avoid 90% of detours:

- **Frequently updated knowledge base and real-time facts → Firmly use RAG for search**: price lists, product update logs, company policies, daily news change daily. Forcing weights into the list requires retraining every update and easily creates hallucinations and flavor confusion. Using plugin searches to add, delete, and modify at any time is the most reliable method.
- **Change your speaking tone, lock output formats, and implant proprietary reasoning habits→ Decisively switch to LoRA**: For example, making the 1.7B~8B local on-device small model output strict JSON, matching your personal technical writing style, or thoroughly understanding the error troubleshooting steps in a specific field—dozens to hundreds of refined samples can be effective in just a few minutes.
- **Strictly follow the discipline of fine-tuning small samples**: First, refine the data quality to zero typos and zero contradictory answers, then cut out 10%~15% for validation blind testing; Focus on the validation set's Loss inflection point throughout training and stop early. For example, my set of 64 test samples should be stopped at Iter 40, never blindly lengthening the steps to make general intelligence dull.

| Authoritative papers / open-source tools | Core Highlights and Measured Positioning | Official direct access to the original chain |
| --- | --- | --- |
| Sennrich et al. (2015) · BPE participle | Only about 20 lines of core logic lay the foundation for modern subword segmentation and token blind spots | [Read BPE original paper](https://arxiv.org/abs/1508.07909) |
| Vaswani et al. (2017) · Transformer | Heart of Modern Large Models: Foundational paper on the Query/Key/Value self-attention mechanism | [Read the original Transformer paper](https://arxiv.org/abs/1706.03762) |
| Tiktokenizer & Transformer Explainer | A visual tool that intuitively breaks down strawberry cuts and QKV dot accumulation thermal weights | [Open TikTokenizer](https://tiktokenizer.vercel.app/) · [Open Explainer](https://poloclub.github.io/transformer-explainer/) |
| Hoffmann et al. (2022) · Chinchilla | Establish parameter quantity and training term 1:20 golden ratio (7B requires 140B tokens) | [Read Chinchilla's original paper](https://arxiv.org/abs/2203.15556) |
| Hugging Face FineWeb & Microsoft Phi-1 | 96 rounds of full-network snapshots yielded 44 TB of clean material; 1.3B refined washing data counterattacked 15.5B | [Read FineWeb](https://arxiv.org/abs/2406.17557) · [Read Phi-1](https://arxiv.org/abs/2306.11644) |
| Microsoft ZeRO & Stanford FlashAttention | Analyzing 8x training memory expansion versus 19 TB/s SRAM versus 1.5 TB/s HBM bandwidth walls | [Read ZeRO](https://arxiv.org/abs/1910.02054) · [Read FlashAttention](https://arxiv.org/abs/2205.14135) |
| Meta Llama 3 & AllenAI OLMo 2 | 16,000 cards, 54 days, 419 unexpected interrupts on the original table + 255 repeated garbled gradient explosion records | [Read Llama 3](https://arxiv.org/abs/2407.21783) · [Read OLMo 2](https://arxiv.org/abs/2501.00656) |
| DeepSeek-V3 & DeepSeek-R1 | Page 5: 0.18% ($10,000) Post-Training Cutoff + GRPO Epiphany Self-Check Original Table | [Read V3 Paper](https://arxiv.org/abs/2412.19437) · [Read R1 Paper](https://arxiv.org/abs/2501.12948) |
| LoRA & QLoRA | Freeze 4-bit backbone with only <1% low-rank bypass, and inference merge with zero throttling | [Read LoRA](https://arxiv.org/abs/2106.09685) · [Read QLoRA](https://arxiv.org/abs/2305.14314) |
| Karpathy nanochat & domestic MiniMind | $48 full-link with a 3-yuan single card to learn benchmarks from the zero-forging 64M dialogue model | [View nanochat](https://github.com/karpathy/nanochat) · [View MiniMind](https://github.com/jingyaogong/minimind) |
| mlx-lm / LLaMA-Factory / Unsloth | Mac native, zero-code web interface, and N card's ultra-fast single-card fine-tuning tools | [mlx-lm](https://github.com/ml-explore/mlx-lm) · [LLaMA-Factory](https://github.com/hiyouga/LLaMA-Factory) · [Unsloth](https://github.com/unslothai/unsloth) |

　　Building a general knowledge brain from scratch is still a heavy industry for a 10,000-card cluster, but on the 99.82% foundation laid out by an open-source community, using dozens of high-purity private domain data records to forge a truly exclusive model that listens to your commands, it can be executed in less than four minutes on your own desk today.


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
