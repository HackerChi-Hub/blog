---
title: "The Inside Story of Google's TPU Counterattack: 10 Papers Reveal How Full-Stack Computing Power Triggered Red Alerts"
slug: how-google-cut-ai-compute-cost-half-en
status: published
lang: en
translation_of: how-google-cut-ai-compute-cost-half
translation_source: machine
source_sha256: 7a2a7e6a40041b9f
date: 2026-12-24
updated: 2026-12-29
summary: "From the 2023 leaked memo saying \"no moat\" to forcing OpenAI to sound a red alert: exposing Google's ten core papers and financial reports from the Big Three over the past decade, exposing the cold cards of TPU, OCS optical swapping, and AI self-painted chips."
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
> In 2023, Bard crashed and lost hundreds of billions of dollars, and two and a half years later, Gemini 3 threw the "red alert" back to Ultraman intact. Unfolding ten core arXiv papers from a decade, SemiAnalysis price lists, and 2026 financial reports from the Big Three, we can see the true power of full-stack computing heavy industry.
> HyphenTech · A decade of core papers, chip field tests, and in-depth financial reviews

　　On May 4, 2023, an internal leaked memo from Google senior software engineer Luke Sernau went viral throughout Silicon Valley. The headline still carries a sharp sting to this day—**We Have No Moat, and Neither Does OpenAI.** In the memo, he struck straight at the heart: "While we are fighting OpenAI, a third force, the open-source community, is quietly eating our lunch—what they did with $100 and 13 billion parameters, we spent $10 million and $540 billion on parameters and are still struggling."

　　"Earlier, on February 8, 2023, Google's hastily launched Bard demo animation mistakenly placed the first exoplanet photo taken by the European Southern Observatory VLT in 2004 onto the James Webb Space Telescope. Alphabet's stock price plunged below **$89.21** that month, wiping out about **$100 billion** in market value in a single day. The entire internet was ringing the death knell for the search empire.

　　No one expected that three years later, from November to December 2025, history would throw back a satirical boomerang: **Gemini 3 Pro** swept authoritative blind tests and broke through 1500 Elos, forcing OpenAI CEO Sam Altman to sound a "Code Red" internally, urgently suspending ChatGPT's ad monetization plan and personally admitting that "the public opinion outside will be very bad for some time." By summer 2026, Google will see the most dramatic exodus of veterans in nearly a decade. Some on Wall Street are pessimistic about "Gemini is finished," yet Google Cloud's quarterly revenue still soared **103%**, and even its top competitor Anthropic, whose market value soared to **$2.2 trillion**, signed a **3.5 GW** next-generation TPU computing power contract with Google.

> [!tip] Four hardcore trump cards that pierce through three years of reversal
> • Physical plugin (ISCA 2023 `arXiv:2304.01433`): Clusters with over 2,000 chips, traditional static electrical switches see effective throughput avalanches fall below 10%, Google MEMS OCS all-optical switching micromirror tightly holds over 75% millisecond bypass bad pixels, and twisted rings with zero hardware markup increase by 1.63 times.
> • Independent Pricing (SemiAnalysis InferenceX 2026): Running FP8 Qwen3.5-397B (100 tok/s), NVIDIA B300 $0.276 per million words, B200 $0.222, Google TPU v7 Ironwood only $0.181, offering 19%–50% better value for money.
> • Recursive Bootstrap (AlphaEvolve `arXiv:2506.13131`): AI continuously reclaims 0.7% of the total computing power of global Borg clusters, speeds up the Gemini matrix kernel by 23%, and saves 1% of total training time, directly rewriting the Verilog hardware circuit of the next-generation TPU.
> • Scorched Earth Capital Battle (Q3 2026 Earnings): Alphabet's full-year CapEx hit $195B–$205B, resulting in Google Cloud quarterly sales of $30.7B (+104.4% YoY) and $560.8B in backlog orders, with even competitors paying Google computing power rents.

## 1. Holding the trump card but losing the first round: The first two papers laid the foundation, but two shackles locked the hands and feet

　　To fully unravel Google's lightning comeback, we first need to solve a particularly awkward question: the two most critical foundations for modern large models were laid by Google itself, so why was it that in 2023 it was suppressed by startups to the ground?

　　Looking at the first paper, the June 2017 **"Attention Is All You Need** (`arXiv:1706.03762`). Eight Google researchers directly threw out the **Transformer** architecture, using self-attention mechanisms to eliminate the serialized slow recurrent neural network, and generously open-sourced the entire blueprint for free to the world—later OpenAI's GPT, Anthropic's Claude, and almost all the main open-source models in the community were entirely based on this paper.

　　Look at the second paper, which was released two months earlier than Transformer, the ISCA 2017 paper **"TPU v1"** (`arXiv:1704.04760`). While competitors were still scraping by with general-purpose graphics cards for neural networks, Google directly taped out to create a dedicated matrix chip for the Systolic Array, pushing data center inference per watt to 30 to 80 times that of general-purpose GPUs.

![Paper 1 | 2017 "Attention Is All You Need" original page: Eight Google authors open-source modern large model foundation](https://hyphentech.top/obsidian-assets/how-google-cut-ai-compute-cost-half/image-paper-transformer-cdcd85d68f.png)

![Paper 2 | ISCA 2017 "TPU v1" Original Page: Pulsating array dedicated chips push inference energy efficiency to 30 to 80 times that of GPUs of the year](https://hyphentech.top/obsidian-assets/how-google-cut-ai-compute-cost-half/image-paper-tpu-v1-3223f88cdb.png)

　　Holding two trump cards—algorithms and dedicated chips—in 2023, they lost the first round. The root cause is not technical reserves, but the heavy **two shackles** on big companies. The first is the annual cash cow of over $200 billion in search ads: traditional search relies on users clicking on ten blue links and casually clicking ads to make money, while chatbots spit answers onto the screen in one step, so fewer people click ads. Which internal executive dares to voluntarily ruin their iron jobs? The second is years of internal strife: **Google Brain** and its acquired **DeepMind** each fight their own battles, competing for TPU computing power quotas, each pushing their own model routes, unable to even set up a unified release schedule.

　　In February 2023, Bard crashed and lost hundreds of billions of dollars, finally waking Google up.

　　Two months later, in April 2023, CEO Sundar Pichai took drastic action, forcibly merging Google Brain and DeepMind into the unified **Google DeepMind**, with Demis Hassabis, who later won the 2024 Nobel Prize in Chemistry, taking charge; In August 2024, he mercilessly invested about **$2.7 billion** to bring back Noam Shazeer, the core creator of Transformer who had left to start his own business, along with his team. After removing the bureaucratic brakes, the heavy industry chassis buried deep inside Google's data center for years finally started spinning at full speed.

## 2. The Deep Physical Plugins in the Data Center: Pathways, OCS Full Optical Switching, and TPU Pricing for Floor-Penetrating Systems

　　When talking about Google's comeback on the Chinese internet, most people only mention a vague phrase like "Google has a self-developed TPU," but few people look back at the third and fourth data center papers—it's precisely the hard skills in these two papers that widened the gap in tens of thousands of cards that competitors can't catch up to in years.

　　The third is the 2022 **Pathways** (`arXiv:2203.12533`) released by Jeff Dean's team on MLSys. Traditional Wanka clusters use a synchronized lock-step mechanism for scheduling, like a giant centipede tightly bound by a rope—thousands of chips must move in unison, and even if one leg cramps and breaks, the entire team has to start over on the spot.

　　At the software layer, Pathways abstracts tens of thousands of chips distributed across multiple cabinets or even multiple server rooms into a single **single-controller asynchronous data flow master console**. Researchers write Python/JAX code close to single-machine logic, and at the core, they can automatically dynamically partition and stagger different subnets to run on massive chips.

![Paper 3 | MLSys 2022 "Pathways" Original Page: Single Controller Asynchronous Data Flow Console Breaks Wanka Lock-Step Deadlock](https://hyphentech.top/obsidian-assets/how-google-cut-ai-compute-cost-half/image-paper-pathways-b7b6ec2fd8.png)

　　The fourth article is even more of a physical plugin that directly confuses chip and network peers—the ISCA 2023 top conference paper **TPU v4**(`arXiv:2304.01433`) disclosed **MEMS OCS (Micro-Electromechanical Optical Circuit Switch)**. Other companies build supercomputing clusters, relying on expensive copper cables and electrical switches to connect cabinets layer by layer. Once optical signals enter the switch, they must first be converted to power signals, then checked by routing tables, and then back to optical signals, which consumes power and causes lag. Once the topology is soldered and one piece of card breaks, it can drag down the entire network. Google simply stuffed a **OCS optical black box** filled with hundreds of micron-level silicon mirrors between cabinets—not transferring electrical signals at all, relying on micromirror deflection angles to use lasers to straighten optical paths between chip cabinets!

![Physical plugin | ISCA 2023 'TPU v4' MEMS OCS all-optical swap micromirror array: Laser connection directly to chip without transmitting electrical signals](https://hyphentech.top/obsidian-assets/how-google-cut-ai-compute-cost-half/image-ocs-mirrors-934bdf9a53.jpg)

　　The measured curve on page 3 of the paper is textbook proof in the field of supercomputing: assuming a single host machine availability rate of 99.0%, when cluster size increases to **over 2,000 chips**, the effective computing power throughput (Goodput) of traditional static electrical interconnection clusters will instantly plummet like a cliff, **falling below 10%**—meaning over 90% of sky-high electricity costs and depreciation are wasted in idle operation!

　　On Google's side, whenever a TPU slice suddenly fails, the OCS micromirror uses millisecond-level deflection angles, and the laser automatically bends around dead pixels, firmly holding the supercomputer's effective throughput above **75%–90%**. On page 4 of the paper, there's an even more impressive trick: the optical path can dynamically twist a regular 3D torus into a **twisted torus** without adding a single hardware cost, boosting global All-to-All communication throughput by **1.63 times**.

![Cluster Destruction Resistance | Static electrical exchange throughput avalanche above 2000 cores fell below 10%, OCS millisecond optical path bypass held steadily above 75%](https://hyphentech.top/obsidian-assets/how-google-cut-ai-compute-cost-half/image-ocs-goodput-4ffaa53d55.jpg)

　　The compound interest rollover of self-developed dedicated chips combined with all-optical interconnection into 2025 and 2026 has directly become a sword that cuts through the cost floor of large model inference. On April 9, 2025, Google released the seventh-generation **TPU v7 Ironwood** — the first monster-class chip in history designed specifically for large-scale inference: a single fully liquid-cooled super node (Pod) strung together **9,216 chips**, stacking **42.5 Exaflops of FP8 computing power** and **1.77PB of massive shared high-bandwidth VRAM**.

![Mystery Monster | Seventh-generation TPU v7 Ironwood chip cluster: 9216 chips stacked with 42.5 Exaflops FP8 and 1.77PB shared video memory](https://hyphentech.top/obsidian-assets/how-google-cut-ai-compute-cost-half/image-ironwood-v7-d20eea422d.jpg)

　　Words are unreliable. Let's look directly at the benchmark price table for the same topic from independent chip analysis firm **SemiAnalysis's 2026 *InferenceX*** benchmark: also running an open-source large model with 397 billion parameters using FP8 precision `Qwen3.5-397B`, and also sticking to a smooth interaction speed of 100 words per second (100 tok/s). The total hardware cost for generating one million output words is as follows: **NVIDIA B300 costs $0.276, B200 $0.222, and Google's TPU v7 Ironwood costs only $0.181** (34.4% cheaper than B300, saving **19%-50%** compared to competitors across different configurations). The economics behind it are cold and straightforward: any company buying finished cards from NVIDIA must pay an "NVIDIA tax" of up to 70% gross profit per card; Google designs its own architecture and hires Broadcom to coordinate tape-out, wiping out the entire middleman's gross margin in one stroke.

![Independent Pricing | SemiAnalysis InferenceX Tested FP8 Million Word Cost: Ironwood $0.181 34.4% cheaper than B300](https://hyphentech.top/obsidian-assets/how-google-cut-ai-compute-cost-half/image-inferencex-0181-0ac4109966.jpg)

　　Of course, Ironwood is not without shortcomings—it launched without native FP4 ultra-low-precision hardware units. Google's quick follow-up is astonishing, and in 2026 it will launch the **8th generation TPU dual-specialized trainer-in-the-run route**: the training specialized version **TPU 8t** switches to chiplet separate packaging, single-pod capacity is pulled to **9,600 chips**, and computing power tripled; the agent-based inference specialized version **TPU 8i** features chip-level direct copper tube liquid cooling, **12-layer stacked HBM3E**, and doubled **six-way 224G high-speed SerDes interconnect**. Even the host server CPU responsible for data feeding has been replaced with Samsung's own Arm-based **Axion chip**, completely eliminating the last bit of external hardware tax.

　　Compared to Ironwood's 8-layer HBM3E and six-channel 112G channels, the eighth-generation chip directly pushes single-card memory bandwidth and cross-card interconnect throughput to a whole level, targeting agent workloads that easily exceed millions of contexts, long thought chains, and multi-turn tool calls after 2026.

![Full-stack tax removal | 8th generation TPU 8t and 8i dual-specialized training-in-push processors: 9600 cores, 12-layer HBM3E, six-channel 224G, and self-developed Arm Axion](https://hyphentech.top/obsidian-assets/how-google-cut-ai-compute-cost-half/image-tpu-8t-8i-fe12086ab8.jpg)

## 3. The four-step leap on the model side and the terrifying recursive flywheel of "AI painting chips themselves."

　　After the data center chassis was fully welded, the model team released six hardcore papers in one go from late 2023 to mid-2025, turning the previously accumulated computing power advantage into ranking dominance.

　　The fifth article is the December 2023 issue of **Gemini 1.0** (`arXiv:2312.11805`). While other early multimodal platforms mostly used pure text language models as external visual encoders to "patch" them, Google natively integrated text, images, audio, and video into a single unified word stream from day one of pre-training.

　　Just two months later, the sixth paper, **Gemini 1.5** (`arXiv:2403.05530`), completely shattered the ceiling of long texts: in the legendary "needle in a haystack" comparison on page 12, GPT-4 Turbo on the right ran to 128K and hit a wall of dead error reports causing complete amnesia; on the left, Gemini 1.5 Pro ran pure green all the way to **10 million words**, with a recall rate still stable at **99.2%**, able to swallow a full 10.5-hour AlphaGo documentary video or the entire Linux kernel source code into a contextually precise single-frame frame. On page 8 of the paper, it even demonstrated throwing in a hand-drawn sketch, allowing the model to accurately find the corresponding plot page numbers in the original English version of Les Misérables on page 1,382**.

![Ten Million Window | Paper 6: 'Gemini 1.5' Needle in a Haystack Test: Pure Green All the Way to 10 Million Words with a Recall Rate as High as 99.2%](https://hyphentech.top/obsidian-assets/how-google-cut-ai-compute-cost-half/image-gemini15-10m-4ef299d255.jpg)

　　Articles seven and eight, one offensive and one defensive, fully exposed Google's strategic vision. In January 2025, **Titans** (`arXiv:2501.00663`) directly targeted the static Transformer he invented eight years ago—the weights freeze off after the traditional model goes live, forcing him to repeatedly flip through limited scratch paper with attention; During the test-time inference period, Titans inserts a **neural long-term memory module**, which updates memory weights online when encountering highly unexpected new information, pioneering the next generation architecture from the mathematical foundation.

　　Two months later, in March 2025, **Gemma 3** (`arXiv:2503.19786`) open-sourced the multimodal small cannon with 1 billion to 27 billion parameters for free. By alternating local and global attention to aggressively cut VRAM usage, a single consumer-grade graphics card could smoothly run ultra-long inferences—top-tier closed-source harvesting corporate cloud profits, open-source small cannons firmly locked the global developer ecosystem, and the "open source eating lunch" most feared in the leak memo was turned into a moat wall by Google.

![Paper 7 | 2025 Titans Original Page: Inserting Neural Nerves During the Reasoning Period, Online Weight Updates for Weight Challenge, Static Transformer](https://hyphentech.top/obsidian-assets/how-google-cut-ai-compute-cost-half/image-paper-titans-0a71f6796d.png)

　　What truly sent chills down the spine of Silicon Valley were the last two nuclear-level papers to be implemented in mid-2025. The ninth paper is the June 2025 issue of **AlphaEvolve** (`arXiv:2506.13131`)—the Hassabis team has integrated Gemini into automated evaluation and genetic evolution cycles, letting AI modify code, benchmark real machines, and survive the fittest.

　　Opening pages 14 to 16 of the paper, four results already running in real production environments are increasingly outrageous: mathematically breaking Strassen's **56-year** record of $4\times 4$ complex matrix multiplication, pushing it down to **48 scalar multipliers**; A new heuristic algorithm written for Google's global data center master scheduling system **Borg** has continuously and continuously recycled 0.7% of Google's entire network computing resources on average after launch**; It also accelerated Gemini's own matrix block operator kernel by **23%**, directly shortening Gemini's overall training time by **1%** and reducing months of kernel tuning by human experts to just a few days; The most spine-chilling line is printed on page 16—**It directly uses the hardware description language Verilog to rewrite matrix multiplication arithmetic circuits and eliminate redundant logic bits. After review by human chip engineers, it has been incorporated into the next-generation TPU chip design! **

![Recursive bootstrap | Paper 9: AlphaEvolve achievements: Matrix kernel speed increased by 23% and directly rewrote the Verilog circuit of the next-generation TPU](https://hyphentech.top/obsidian-assets/how-google-cut-ai-compute-cost-half/image-alphaevolve-verilog-b85036c904.jpg)

```text
# 1) 只有全栈通吃才转得起的「左脚踩右脚」递归硬件飞轮：
自研 TPU 集群 ──(训出)──> Gemini 旗舰 ──(驱动)──> AlphaEvolve 进化环
       ▲                                                      │
       └────── 改写下一代 TPU Verilog 电路 + Borg 回收 0.7% 算力 + 矩阵内核提速 23% (-1% 训练耗时)

# 2) SemiAnalysis InferenceX (2026) 独立实测：Qwen3.5-397B FP8 @ 100 tok/s 百万词成本
NVIDIA B300 (外采含高毛利税) : $0.276 / 1M tokens   [基准 100%]
NVIDIA B200 (外采含高毛利税) : $0.222 / 1M tokens   [-19.6%]
Google TPU v7 Ironwood       : $0.181 / 1M tokens   [-34.4% vs B300，区间优势 19%–50%]
```

Google Full-stack Recursive Acceleration Flywheel and Single Million Token Inferential Economics Breakdown (all based on paper-based tests and SemiAnalysis data)

　　The tenth finale is the July 2025 **Gemini 2.5 Technical Report** (`arXiv:2507.06261`). Page 4 directly reveals the harsh truth about ultra-large-scale training: the power supply of a single data center has long been at its ceiling, and Google must cross multiple remote data centers** to simultaneously connect multiple **8,960-chip TPUv5p Pod** for joint training.

　　There are so many machines that hardware failures **occur several times per hour**; In traditional clustering, rescheduling checkpoints can cost over 10 minutes, but thanks to Pathways' flexible slicing mechanism and Split-Phase Data Corruption Detection (Split-Phase SDC), Google can heat out bad slices in seconds, and all remaining slices continue to run nonstop at **97% effective throughput**; The lightweight 2.5 Flash inference speed soared to **335 tok/s**, officially launching Google's price grinder strategy of "next-generation Flash ten times cheaper to beat the previous flagship Pro head-on."

![Paper 10 | "Gemini 2.5" Joint Training on Multiple 8960-Core TPUv5p Across Multiple Data Centers: Chip Damage Reliably Withstands Over 97% Throughput in Just Seconds](https://hyphentech.top/obsidian-assets/how-google-cut-ai-compute-cost-half/image-gemini25-crossdc-d0b424a8a9.jpg)

| Number and year | Milestone paper / conference number | Core technology breakthroughs | It can verify the effectiveness of quantified combat results and strategic impact |
| --- | --- | --- | --- |
| 01 · 2017-06 | Attention Is All You Need (arXiv:1706.03762) | Eight authors proposed the Self-Attention Transformer | Free and open-source, all modern large language models share the common foundation |
| 02 · 2017-04 | TPU v1 (ISCA 2017 / arXiv:1704.04760) | Matrix inference chip dedicated to ultra-large pulsation arrays | Inference efficiency reached 30–80 times that of the general GPU, laying the groundwork for a decade of tax removal initiatives |
| 03 · 2022-03 | Pathways (MLSys 2022 / arXiv:2203.12533) | Single-controller asynchronous data flow orchestration of 10,000 cards | Breaking the traditional cluster lock-up and deadlock, unifying sparse computing power scheduling across data centers |
| 04 · 2023-04 | TPU v4 & OCS (ISCA 2023 / arXiv:2304.01433) | MEMS micromirror full optical circuit switch | 2000+ core Goodput from <10% to 75%+; Torsion torque speed increased by 1.63x |
| 05 · 2023-12 | Gemini 1.0 (arXiv:2312.11805) | Native unified multimodal word flow pre-training | Break free from the pure text plugin visual patch route and lay out a full-modal foundation |
| 06 · 2024-03 | Gemini 1.5 (arXiv:2403.05530) | Breakthroughs in tens of millions of long-term contextual architectures | Needle in a Haystack 10 million words, 99.2% recall, crushing 128K gray walls in the same period |
| 07 · 2025-01 | Titans (arXiv:2501.00663) | Neural long-term memory is updated online during the reasoning period | Breaking through static freeze-dead weights from the mathematical foundation, pioneering the Transformer architecture |
| 08 · 2025-03 | Gemma 3 (arXiv:2503.19786) | 1B–27B Open-source multimodal alternating attention | A long article on single-card consumer-grade VRAM, incorporating the global open-source developer defense line |
| 09 · 2025-06 | AlphaEvolve (arXiv:2506.13131) | Gemini drives the evolution of automated code | Breaking the 1956 record of 4×4 matrices, Borg reduced by 0.7%, kernel +23%, and TPU Verilog was rewritten |
| 10 · 2025-07 | Gemini 2.5 (arXiv:2507.06261) | Flexible multi-data center synchronous joint training with ten thousand cards | Multiple 8,960-chip pods withstand 97%+ throughput after hot shake in just a few dozen seconds; Flash 335 tok/s |

> All ten core papers are sourced from the original arXiv PDF, ISCA, and MLSys conference archives.

## 4. 2026: Veteran Turmoil, 200 Billion Capital Gamble, and the End of the Big Three's "Computing Power Taxation."

　　The momentum of ten papers fully exploded in the second half of 2025: in July, Gemini Deep Think won a gold medal of **35/42** at the International Mathematical Olympiad (IMO); On November 18, **Gemini 3 Pro** surpassed 1500 Elo, and with the real-time world model Genie 3 and native 4K Nano Banana 3 went viral across the board, sending the "Red Alert" back to OpenAI's desk intact.

　　But if you think this is the perfect happy ending, you're thinking too mildly about Silicon Valley and Wall Street. Just as he took the throne, 2026 saw Google's most violent internal earthquake in nearly a decade. Co-founder Sergey Brin** made a strong comeback with a wartime "founder model," directly intervening in computing scheduling and publishing pace without holding a specific executive title, advocating a high-intensity sprint of 60 hours per week; As external cloud orders surged, friction over TPU computing power allocation between Google's DeepMind R&D team and cloud business head Thomas Kurian kept escalating.

　　In June 2026, Noam Shazir resigned two years earlier for $2.7 billion to join OpenAI; On August 5, Hassabis stepped down as CEO and became chairman. Google's engineering totem Jeff Dean** led Sanjay Ghemawat, Quoc Le, Oriol Vinyals, and other architectural veterans to launch a new lab called **Discovery Loop** (and secured $1.2 billion in funding on December 3, 2026; Hacker News comment section directly praised these people as "solid engineers who were 100x engineers before the AI era"). On August 7, chip analysis firm SemiAnalysis immediately launched a bold article titled "Gemini is over, but Google Cloud is a big win," sharply pointing out the internal computing power struggle: "In the past, the Gemini team and GCP fought desperately for computing power quotas, but now the situation is clear—cloud business leader Thomas Kurian has won." ”

　　Looking at it from a higher perspective, between 2024 and 2026, Google actually won two other invisible battles: the first was the smooth resolution of the antitrust split crisis, with search, Android, Chrome, and YouTube—a zero-acquisition distribution pipeline covering 2 billion global users**—intact; NotebookLM, AI Overviews, and Workspace were rolled out with one click along the original entry points, eliminating the need to spend sky-high prices on user acquisition like pure model startups; the second was leveraging TPU cost advantages to leverage the "next-generation Flash counterattacking the previous Pro"** rhythm — Gemini 3 Flash at the end of 2025 and Gemini Helium at the end of 2026 could defeat flagship Pros from half a year ago at fractional prices, directly squeezing small and medium-sized model makers lacking computing power into unprofitable cracks. Even enterprise giants like Salesforce CEO Marc Benioff who originally sided with competitors in early 2026 publicly switched sides after experiencing Gemini 3, driven by the inertia created by the simultaneous interlocking of computing costs, long context, and cloud ecosystems.

　　Is Google really finished? Put Alphabet's stock price history curve from 2023 to 2026 on the same table, and instantly see the big picture clearly.

![Stock Price Review | Alphabet (GOOGL) Four-Year Trend from 2023 to 2026: From a low of $89.21 to $408.61, then pullback and digestion](https://hyphentech.top/obsidian-assets/how-google-cut-ai-compute-cost-half/image-googl-stock-8709873c08.png)

　　Looking at the price swing: Alphabet (`GOOGL`) climbed out from the **$89.21** low at the end of February 2023, was building momentum at $153.92 in March 2025, then doubled for eight months under the continuous catalyst of Gemini 2.5, Ironwood, and Gemini 3, and surged to an intraday all-time high of $408.61 in May 2026**; By the end of 2026, it retraced about 30% to around **$282.49** (with a total market cap still as high as **$3.42 trillion to $3.47 trillion**).

　　The fundamental reason Wall Street has pulled back in the short term isn't that the model is falling behind, but that **Google is crazy in building data centers**—Alphabet's annual capital expenditure (CapEx) soared from $32.25 billion in 2023, $52.54 billion in 2024, and $91.45 billion in 2025 to the full-year 2026 guidance of $195 billion to $205 billion** ($51.36 billion in Q3 2026 alone, 1.6 times the full-year 2023 total!). ), which forcibly dumped free cash flow for Q2 and Q3 2026 into $5.9 billion** and $9.1 billion**.

　　The leverage gained from the heavy-asset scorched earth battle is truly terrifying: if you trace Alphabet's cloud revenue and capital expenditure from Q1 2023 to Q3 2026 into a timeline spanning 15 quarters, you can clearly see that exponential turning point—Google Cloud revenue for the full year 2023: **$33.50 billion**, CapEx **$32.25 billion**; Cloud revenue for 2024 to **$43.23 billion**, CapEx to **$52.54 billion**; By 2025, Gemini 2.5, Ironwood, and Gemini 3 will be launched one after another, cloud revenue will soar to **$58.56 billion** (Q4 year-on-year acceleration to +47.7%), and full-year CapEx will soar to **$91.45 billion**; Entering 2026, Google Cloud's growth will soar — Q1 revenue $19.9 billion (+62.3%), Q2 hardware including TPU confirmed to soar to $24.8 billion (+82.1%), and Q3 single-quarter surged 104.4% (about 103%) year-on-year, surging to $30.7 billion (annualized breakthrough $122.8 billion**), holding a massive cloud backlog of $560.8 billion**! Placing the AI giants on the same table for a horizontal evaluation, the magical endgame instantly surfaced:

![Big Three Showdown | Alphabet's $200 Billion CapEx vs. Cloud's 103% Compared to OpenAI's $45 Billion Burn and Anthropic's $2.2 Trillion IPO](https://hyphentech.top/obsidian-assets/how-google-cut-ai-compute-cost-half/image-big3-capex-9830a7f645.png)

| Fiscal quarter interval | Google Cloud revenue | Cloud year-over-year growth | Alphabet Capital Expenditure (CapEx) | Key technology and business nodes during the same period |
| --- | --- | --- | --- | --- |
| 2023 Q1–Q4 (Full Year) | $7.45B → $9.19B (annual $33.50B) | +22.5% – +28.0% | Full year $32.25B (Q4 $11.02B) | Bard crash, Brain+DeepMind merge, Gemini 1.0 |
| 2024 Q1–Q4 (Full Year) | $9.57B → $11.96B (annual $43.23B) | +28.4% – +35.0% | Full Year $52.54B (Q4 $14.28B) | Gemini 15 million context, Trillium TPU, Nobel Prize |
| 2025 Q1–Q3 | $12.26B → $15.02B | +28.1% → +32.3% | $17.20B → $23.95B / quarter | Gemini 2.5 Pro, Ironwood TPU v7, AlphaEvolve, IMO Gold |
| Q4 2025 (Full Year) | $17.66B (annual $58.56B) | +47.7% | $27.85B (annual $91.45B) | Gemini 3 Pro breaks 1500 Elo, prompting OpenAI to issue a red alert |
| 2026 Q1 | $19.90B | +62.3% | $35.67B | Gemini App has surpassed 750 million monthly active users, Gemini 3.1 Pro |
| 2026 Q2 | $24.80B (including TPU sales) | +82.1% | $44.92B (FCF -$5.9B) | Heavy asset investments weigh on free cash flow, and Noam Shazeer resigned |
| 2026 Q3 | $30.70B (annualized >$120B) | +104.4% | $51.36B (Full-year guidance $195B–$205B) | Single-quarter CapEx exceeded the full-year 2023 by 1.6 times; Cloud backlog reached $560.8B |

> Data is verified from Alphabet's quarterly financial disclosure ledger (alphabet_google_ai_financials_2023_2026.json) from Q1 2023 to Q3 2026.

| Financial and Computing Power Dimensions (as of the end of 2026) | Alphabet / Google (GOOGL) | Anthropic (ANT · Listed November 2026) | OpenAI (not listed) |
| --- | --- | --- | --- |
| Revenue leaps from 2023 → 2025 | $307.39B → $402.83B (Cloud $33.5B → $58.56B) | $41M → $4.585B (explosive hundredfold growth) | ~$1.0B → $13.07B |
| 2026 revenue / annualized ARR | Group TTM breaks $500B; Cloud Q3 $30.7B (annualized >$120B) | First 9 months: $33.242B; October: ARR ~$81B | Full-year forecast ~$35B; Year-end ARR ~$50B |
| Profit/Loss and Capital Expenditure | 2025 operating profit +$129B; 2026 Massive $200B CapEx causing short-term losses in Q2/Q3 FCF | Q2 2026 First to achieve GAAP operating profit of +$974M (Q3 loss $567M) | Operating loss for the first three quarters of 2026 is -$35.1B, with full-year cash burn forecast of -$45B |
| End of 2026 market capitalization / valuation | $3.42T–$3.47T (peak $408.61, year-end $282.49) | In November, Nasdaq raised $81B, and by December, its market value soared to $2.1T–$2.3T | In March, raised $852B to raise $122B; At year-end, pushed $1.25T but encountered cash-burning resistance |
| The underlying computing power gate and symbiotic relationship | 100% self-developed TPU v7/v8 + OCS + Axion; Early investment in Anthropic and Discovery Loop | Occupying ~55% of enterprise API share, yet signing a ~3.5 GW next-generation TPU contract with Google and Broadcom | The consumer side ranks first globally in active activity but heavily relies on purchased NVIDIA GPUs and external cloud computing power |

> The financial reports and valuation data of the Big Three are based on Alphabet's 15-quarter financial report, Anthropic's 2026 IPO prospectus, and public financing disclosures (as of 2026-12-21).

　　Understand the last line of the show, and you truly grasp the brutal landscape of the AI battlefield at the end of 2026: OpenAI holds onto the world's largest consumer traffic, but burns **$45 billion** of cash a year to buy graphics cards and pay cloud rents; Anthropic, leveraging its enterprise API and programming dominance, went viral on Nasdaq in November 2026, soaring to a market value of **$2.1 trillion to $2.3 trillion**, but still had to sign a **3.5 gigawatt** next-generation TPU computing power deal with Google and Broadcom (even the Jeff Dean team that left Discovery Loop to invest and continue as a cloud infrastructure partner).

　　Even as many legendary veterans left the team, Google's industrialized computing power pipeline continued to roar: by the end of 2026, **Gemini 4 (Argon / Carbon / Neon / Helium)** and the 8th generation TPU were launched one after another. The cost-effective **Gemini Helium** set an extremely aggressive **$1.5 input / $7.5 output** per million words**, long-video comprehension `Video-MME-v2` achieved **64.6%** (ahead of GPT-6.1 Terra's 56.7% and Claude Sonnet's 5.5's 49.0%), and 1 million contextual reasoning `GraphWalks` soared to **86.8%** (competitors were 76.0% and 77.9%, respectively). More importantly, Google holds the **2 billion zero-user acquisition distribution pipeline** across Search, YouTube, Android, and Workspace, pushing its Gemini App to **1 billion monthly active users (MAU)**, powering Apple's new Siri on iOS and macOS, and selling its self-developed TPU computing power to almost the entire AI industry through cloud leader Thomas Kurian—no matter who leads the front-end model chart for months, backend equity and computing power rental steadily flow into Alphabet's account.

## 5. Google's ten core papers over the past decade and the official in-depth technical source index

| Number / Type | Paper / Official Technical Article / Research Report Title | Firsthand verification of the original chain |
| --- | --- | --- |
| Paper 01 | Attention Is All You Need (Transformer, 2017) | [View page: arxiv.org · 1706.03762](<https://arxiv.org/abs/1706.03762>) |
| Paper 02 | In-Datacenter Performance Analysis of a TPU (TPU v1, ISCA 2017) | [View page: arxiv.org · 1704.04760](<https://arxiv.org/abs/1704.04760>) |
| Paper 03 | Pathways: Asynchronous Distributed Dataflow for ML (MLSys 2022) | [View page: arxiv.org · 2203.12533](<https://arxiv.org/abs/2203.12533>) |
| Paper 04 | TPU v4: An Optically Reconfigurable Supercomputer (ISCA 2023) | [View page: arxiv.org · 2304.01433](<https://arxiv.org/abs/2304.01433>) |
| Paper 05 | Gemini: A Family of Highly Capable Multimodal Models (Gemini 1.0) | [View page: arxiv.org · 2312.11805](<https://arxiv.org/abs/2312.11805>) |
| Paper 06 | Gemini 1.5: Unlocking multimodal understanding across millions of tokens | [View page: arxiv.org · 2403.05530](<https://arxiv.org/abs/2403.05530>) |
| Paper 07 | Titans: Learning to Memorize at Test Time (2025-01) | [View page: arxiv.org · 2501.00663](<https://arxiv.org/abs/2501.00663>) |
| Paper 08 | Gemma 3 Technical Report (2025-03) | [View page: arxiv.org · 2503.19786](<https://arxiv.org/abs/2503.19786>) |
| Paper 09 | AlphaEvolve: A coding agent for scientific and algorithmic discovery | [View page: arxiv.org · 2506.13131](<https://arxiv.org/abs/2506.13131>) |
| Paper 10 | Gemini 2.5 Technical Report (Elastic Slicing across Ten Thousand Cards across Data Centers) | [View page: arxiv.org · 2507.06261](<https://arxiv.org/abs/2507.06261>) |
| Official chip | Ironwood: The first Google TPU for the age of inference | [View page: blog.google · ironwood-tpu-age-of-inference](<https://blog.google/innovation-and-ai/infrastructure-and-cloud/google-cloud/ironwood-tpu-age-of-inference/>) |
| 8th generation architecture | TPU 8t and TPU 8i Technical Deep Dive (Google Cloud) | [View page: cloud.google.com · tpu-8t-and-tpu-8i-technical-deep-dive](<https://cloud.google.com/blog/products/compute/tpu-8t-and-tpu-8i-technical-deep-dive>) |
| The latest model | Introducing Gemini Helium (Official release and benchmark for December 2026) | [View page: blog.google · introducing-gemini-helium](<https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/>) |
| Industry criticism | SemiAnalysis — Gemini is Cooked but GCP is Cooking (2026-08) | [View page: newsletter.semianalysis.com · gemini-is-cooked-but-gcp-is-cooking](<https://newsletter.semianalysis.com/p/gemini-is-cooked-but-gcp-is-cooking>) |

> When accessing overseas sites like arXiv, Google Blog, and SemiAnalysis, some regions require an international network environment.

　　After connecting these ten papers and four years of capital battles, Google's underlying logic for comeback is cold and clear: early on, Google lost due to heavy advertising burdens and internal strife among geniuses in the workshop skill; But once it enters the deep waters of tens of thousands of cards crossing data centers, millions of contexts, and hundreds of billions in electricity bills, this battle completely turns into a heavy industry war of self-developed chips, optical interconnection, flexible scheduling, and global distribution. **Champion models will take turns as the leader, and legendary experts will come and go; As long as the world's fiercest competitors are still renting your TPUs and buying your cloud, Google has transformed from a nearly fallen old dominant player into a low-level engine that collects taxes for the entire AI era. **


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
