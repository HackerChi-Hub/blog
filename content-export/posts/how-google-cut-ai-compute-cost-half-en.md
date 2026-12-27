---
title: "Forcing OpenAI to issue a red alert: 10 papers thoroughly debunked Google's computing power to halve and turn the tables"
slug: how-google-cut-ai-compute-cost-half-en
status: published
lang: en
translation_of: how-google-cut-ai-compute-cost-half
translation_source: machine
source_sha256: 08c6b35278fe9af1
date: 2026-12-24
updated: 2026-12-25
summary: "Connecting Google's 10 core papers over the past decade with the 2026 computing power bill: from TPU optical switch micromirror bypass cards, Ironwood inference costs being halved, to AlphaEvolve's full-stack heavy industry trump card for automatically rewriting Verilog to draw chip circuits."
categories:
  - Thoughts
tags:
  - AI
  - News
cover: "/obsidian-assets/how-google-cut-ai-compute-cost-half-en/cover-en-2264038ca6.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
article_type: "article"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/how-google-cut-ai-compute-cost-half/) is authoritative.

> [!abstract]
> From Bard's 2023 scandal that cost hundreds of billions of dollars, to TPU v7 inference costs being halved, AlphaEvolve designing its own chip circuits, and even top competitor Anthropic having to sign a 3.5 gigawatt computing power contract.
> HyphenTech · Industry and System Architecture Breakdown · 2026-12-25

　　In May 2023, a leaked internal Google memo went viral across Silicon Valley—"We Don't Have a Moat, and So Doesn't OpenAI." At that time, Bard's launch had just gotten the Webb Telescope common sense wrong, its market value evaporated by over $100 billion overnight, and its stock price crashed past **`89.21` dollars**, with the whole internet ringing the death knell for the old powerhouse; But just two and a half years later, Gemini 3 and Gemini 4 repeatedly climbed the charts, and the "red alert" card was slapped back onto Ultraman's desk intact.

　　To understand this comeback, you can't just focus on the chat box for benchmarking. If you connect Google's ten core papers spanning ten years with the latest chip bills for 2026, you'll see: in the early 'workshop era' when competing for a few geniuses, Google lost due to heavy burdens and internal friction; But once it enters the deep waters of tens of thousands of cards crossing data centers and billions in electricity bills, Google's self-developed chips and all-optical interconnection hidden deep in data centers drag competition into a heavy industry war where others can't afford taxes. **

## 1. Holding two Trump cards but losing the first round: the 200 billion advertising shackles and internal strife between the two factions

　　The two most critical cornerstones of the large model era were originally held entirely by Google: in June 2017, [Attention Is All You Need (arXiv:1706.03762)](https://arxiv.org/abs/1706.03762) Transformer blueprints were given away to the world for free; Two months earlier, the unveiled "TPU v1" improved inference efficiency to **30 to 80 times** of general-purpose graphics cards at the time thanks to dedicated pulsation arrays. The root of the problem of early and late production is not technology, but two shackles: first, the annual cash cow of over $200 billion in search ads—the more directly AI gives answers, the fewer people click on ad links; second, Google Brain and DeepMind have long been separate factions competing for computing power, until April 2023, when Pichai forcefully merged the two forces under the command of Hassabis, finally unifying the dormant data center foundation.

![transformer_2017](https://hyphentech.top/obsidian-assets/how-google-cut-ai-compute-cost-half/image-transformer-2017-cdcd85d68f.webp)

![tpu_v1](https://hyphentech.top/obsidian-assets/how-google-cut-ai-compute-cost-half/image-tpu-v1-3223f88cdb.webp)

## 2. Physical plugins in the data center: laser micromirrors deflect and bypass broken cards, exempting 70% of the "NVIDIA tax" and cutting costs in half

　　What truly widened Google's pace with all competitors who rely on buying graphics cards and racks is the third and fourth system papers, which are rarely fully explored in the Chinese-speaking community. In 2022, Jeff Dean's team led "Pathways," virtualizing tens of thousands of chips into a unified asynchronous data flow console; while the 2023 top conference paper "TPU v4" directly revealed a hardware plugin that left competitors stunned—the **Optical Path Switch (OCS)**.

![pathways](https://hyphentech.top/obsidian-assets/how-google-cut-ai-compute-cost-half/image-pathways-b7b6ec2fd8.webp)

　　Other racks rely on copper cables to connect electrical switches; after exceeding **2,000 chips**, even slight fluctuations in single card availability cause the effective throughput (goodput) of traditional static clusters to collapse below `10%`**, with 90% of electricity costs wasted. Google directly filled the switch with hundreds of micron-scale silicon mirrors, without transmitting electrical signals, directly connecting chips with lasers—whenever a slice went red, the micromirror deflected milliseconds to avoid dead pixels, firmly holding the effective throughput of 10,000 cards above `75%`**; It can also dynamically twist into twisted torus according to the model structure, with no hardware added at a penny, and communication throughput can increase **`1.63` times**.

![tpu_v4_ocs](https://hyphentech.top/obsidian-assets/how-google-cut-ai-compute-cost-half/image-tpu-v4-ocs-4ead1ec1e5.webp)

　　This self-developed silicon chip combined with all-optical interconnect rolls into 2025~2026, completely turning into a slaughter knife that breaks through the floor price of inference. Seventh-generation fully liquid-cooled **TPU v7 Ironwood** single cluster strung **9,216 chips** (42.5 Exaflops FP8 computing power, 1.77 PB shared video memory).

　　According to independent tests by chip analysis firm [SemiAnalysis InferenceX](https://semianalysis.com/), running a 397-billion-parameter model at FP8 and maintaining 100 words per second output: **NVIDIA B300 costs `0.276` USD per million words, B200 at `0.222` USD, while Google's Ironwood costs only `0.181` USD, cutting costs by 19% to 50%! **Immediately after, in 2026, the eighth generation will release dual-specialized training and promotion (9600 cores `TPU 8t` tripled computing power + 12-layer HBM `TPU 8i` paired with self-developed Arm Axion CPU), completely eliminating the intermediary tax on external hardware.

## 3. The scariest thing is left foot on the right flywheel: AlphaEvolve lets AI modify Verilog itself to draw circuits for next-generation TPUs

　　After the chassis is welded on, the model layer has evolved from native multimodal in Gemini 1.0, to the 10 million context `99.2%` recall rate in Gemini 1.5, to the online neural long-term memory update during Titans' inference period, all the way to Gemma 3's 1B~27B open-source cannon absorbing the developer ecosystem. What truly sent chills down the spine of all Silicon Valley was the ninth paper **AlphaEvolve** launched in June 2025.

![titans_mem](https://hyphentech.top/obsidian-assets/how-google-cut-ai-compute-cost-half/image-titans-mem-0a71f6796d.webp)

　　Google has integrated Gemini into the evolution loop for automated real machine evaluation, allowing AI to modify its own underlying code for survival of the fittest, directly delivering four production results: breaking Strassen's **56-year** record of `4×4` complex matrix multiplication (reduced to 48 multiplications); rewriting the global cluster scheduling system `Borg` algorithm, **free-for-all back to Google Global `0.7%` total computing power**; speeding up Gemini's own matrix kernel by **23%** (saving 1% total training time); and most impressively, page 16 of the paper wrote—**it directly rewrites the arithmetic circuits of the hardware description language `Verilog` and has incorporated it into next-generation TPU chip tape-out design! **TPUs train Gemini → Gemini drives AlphaEvolve → which in turn paints circuits for the next generation of TPUs. This full-stack closed-loop flywheel is only able to spin by players who build their own chips.

![alphaevolve_hw](https://hyphentech.top/obsidian-assets/how-google-cut-ai-compute-cost-half/image-alphaevolve-hw-9352e617fc.png)

## 4. The departure of veterans and the 200 billion gamble: Even if the top player leaves, the top rival will have to rent its cloud

　　Of course, Google's 2026 return to the throne will not be amicable: Sergey Brin restarted a 60-hour weekly wartime sprint, and conflicts over TPU quotas escalated between R&D and cloud businesses; Noam Shaqir, who was rehired in June for $2.7 billion, joined OpenAI; in August, Hassabis stepped down as chairman, and Jeff Dean led the team to found `Discovery Loop` (raising $1.2 billion by year). At the same time, Google raised its full-year 2026 capital expenditure guidance to **$195 billion to $205 billion**, forcibly dumping Q2 and Q3 free cash flow into negative $5.9 billion and negative $9.1 billion respectively, causing the stock price to retrace from the May high of $`408.61` to around $`282`.

![googl_stock](https://hyphentech.top/obsidian-assets/how-google-cut-ai-compute-cost-half/image-googl-stock-8709873c08.webp)

![big3_capex](https://hyphentech.top/obsidian-assets/how-google-cut-ai-compute-cost-half/image-big3-capex-9830a7f645.webp)

　　But looking behind the financial report reveals the harsh truth: **Google Cloud's quarterly revenue soared `103%` to $30.7 billion, holding onto `5608 亿美元` backlogged orders; Even Anthropic, the top rival with a market value surpassing $2 trillion, had to sign `3.5 吉瓦` next-generation TPU computing power orders with Google and Broadcom! **And on Gemini 4 and Helium, which launched at the end of the year, the million-word interface has been pushed down to $`1.5 / 7.5`.

　　The champion model always takes turns as the winner, and legendary masters come and go; But when competitors worldwide rent your optical data center and pay your computing tolls, the workshop-style model competition has already ended, and full-stack heavy industry is just beginning.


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
