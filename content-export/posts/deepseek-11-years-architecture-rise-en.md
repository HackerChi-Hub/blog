---
title: "DeepSeek's 11-Year Hardcore Review: From Firefly Wanka, PTX Compilation to Millions of Contexts"
slug: deepseek-11-years-architecture-rise-en
status: published
lang: en
translation_of: deepseek-11-years-architecture-rise
translation_source: machine
source_sha256: ac34571263d7a8a9
date: 2026-12-28
updated: 2026-12-29
summary: "Opening 12 first-hand papers and open-source weekly code, DeepSeek thoroughly analyzes how DeepSeek removed 93.3% of cache from Magic Square's Firefly supercomputer, MLA, and PTX squeezed out H800 to 2026 million contexts and heterogeneous computing power synergies."
categories:
  - Tech
tags:
  - AI
  - News
cover: "/obsidian-assets/deepseek-11-years-architecture-rise-en/cover-en-ca247a6291.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
article_type: "article"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/deepseek-11-years-architecture-rise/) is authoritative.

> [!abstract]
> From building a 10,000-card cluster in a quant data center in 2015, to joint training with NVIDIA and Ascend 950DT with millions of contexts by the end of 2026, restoring an 11-year hidden thread of cost reduction in computing power with 12 papers and production code.
> HyphenTech · In-depth review of firsthand papers and production source code

　　On January 27, 2025, when the US stock market opened, Wall Street was in an uproar. DeepSeek, an open-source assistant from Hangzhou, surged to the top of the Apple App Store's free chart in the US, pushing ChatGPT behind. On the same day, Nvidia's stock price plunged 16.97%, closing at $118.42, wiping out $593 billion in market value in a single day. The Nasdaq index followed with a 3.1% drop, and North America's chip and data center power sectors all pulled back.

　　At the time, the most popular script for overseas media was "a mysterious dark horse suddenly emerged from Hangzhou, overturning Silicon Valley's multi-billion dollar arms race with millions of dollars." But if you lay out DeepSeek's engineering archives from the past eleven years, 12 core arXiv papers, and production-grade CQ/CUDA/PTX code released during open source weeks along the timeline, you'll find this script reversed the most critical cause and effect: **It was not a lucky single miracle, but a group of system engineers accustomed to high-frequency quantization, who, since 2015, have been relentlessly tackling hardware efficiency, mathematical compression, and low-level communications, enduring eleven years before breaking through the industry's cost floor. **

![Market Revaluation | On January 27, 2025, Nvidia plunged 16.97% in a single day, wiping out $593 billion and the Nasdaq pullback record](https://hyphentech.top/obsidian-assets/deepseek-11-years-architecture-rise/image-nvda-593b-255730b1de.jpg)

> [!tip] First, let's look at the four hardcore coordinates from the eleventh year (all from original papers and production reports)
> • Supercomputing base (SC24 `arXiv:2408.14158`): Using a standard PCIe A100 combined with self-developed communication scheduling, it delivers about 80% of the expensive DGX-A100's performance and keeps overall power consumption below 60%.
> • Architecture Triple Knife (First Half of 2024) :D eepSeekMoE uses about 40% computing power to beat the dense 7B model; GRPO cuts out the same-scale judge model; V2's MLA directly removes KV cache by 93.3%, boosting generation throughput by 5.76 times.
> • Engineering Limit (2024.12–2025.02): V3 (671B General Staff / 37B activated) handwritten PTX assembly and hard-marked 20 SM dedicated communications on export-restricted H800s, with formal training costing 2.788 million H800 hours (equivalent to $5.576 million); Open source week publicly revealed five major production warehouses, single-day theoretical cost profit margin surged to 545%.
> • 2026 Depth (V4 / V4.1-Flash-1214): Under 1 million context windows, CSA+HCA reduced single meta computation to 27% of V3.2 and KV cache to only 10%; V4.1-Flash-1214 was jointly trained and run by NVIDIA GPUs and Huawei Ascend 950DT, officially entering real desktop software control.

## 1. Ten-year foreshadowing in the quantitative data lab: while others are buying property dividends, they are saving up for supercomputers

　　Rewinding to 2015, Liang Wenfeng and several classmates from Zhejiang University founded Magic Quantitative Trading. Many outside readers only heard about the company in 2025, but didn't notice the two straightforward time anchors on its official website: in 2016, deep learning-generated stock positions were placed in real trading, and by the end of 2017, almost all quantitative strategies had switched to AI models. High-frequency quantitative trading is an extremely cold-blooded profession—strategies are a few milliseconds slow, hardware burns an extra kilowatt-hour, or memory is lost by one byte, and real money is directly deducted from net asset value.

　　Back then, institutions that made their first pot of gold through quant mostly invested money in office buildings, equity, or dividends; Magic, however, chose a path that peers couldn't understand, pouring profits continuously into its own AI data center. In 2019, Illusion AI was founded and launched Firefly One, put into use in 2020, and in 2021 directly laid out a supercomputing cluster with about ten thousand NVIDIA graphics cards. Looking back, this move was a stroke of luck before tightening export controls on high-end chips, helping the team accumulate extremely rare physical computing power assets.

　　More critical than hoarding cards is how they save money to squeeze this batch to the limit. In the supercomputing summit SC24 paper "Fire-Flyer AI-HPC" (`arXiv:2408.14158`), the team laid out the underlying design of the entire data center: they did not mindlessly purchase the expensive NVIDIA's DGX-A100 entire unit, but instead heavily used standard PCIe A100 servers, then rewrote the software stack from scratch using self-developed **HFReduce aggregated communication library**, **HaiScale parallel scheduling framework**, and **3FS distributed high-speed storage**.

　　The paper's real-world test results are impressive—this PCIe solution delivers about **80% of the DGX-A100's actual performance**, while overall power consumption is reduced to **below 60%**.

![Supercomputing History | SC24 'Firefly AI-HPC' Paper Empirical Evidence: PCIe A100 Achieves About 80% DGX Performance with Power Consumption Below 60%](https://hyphentech.top/obsidian-assets/deepseek-11-years-architecture-rise/image-firefly-sc24-a3ca10659e.jpg)

　　In 2023, Magic Fang launched an independent team called DeepSeek, specializing in general artificial intelligence. Unlike Silicon Valley startups that often rely on multiple rounds of funding to tell stories, DeepSeek is not in a hurry to take traditional venture capital money or be tied down by quarterly commercialization targets; its team is composed entirely of young geeks and system engineers from top universities.

　　On November 2 and 29 of the same year, DeepSeek-Coder (1.3B / 5.7B / 6.7B / 33B, 16K context, 2 trillion words, focusing on project-level completion and FIM intermediate filling) and DeepSeek LLM (7B / 67B, 2 trillion bilingual Chinese-English tokens, 67B Chat obtained 73.8 on HumanEval, GSM8K achieved 84.1) were open-sourced, directly licensed to commercial users. From day one, putting papers and weights on the surface for global review is the company's true identity.

## 2. Three architectural scalpels for the first half of 2024: from MoE and GRPO to MLA to breaking through physical costs

　　In 2024, Silicon Valley is still competing over who can buy more H100s or whose clusters of tens of thousands of cards are larger. DeepSeek has unleashed three architectural scalpels in half a year, each precisely targeting the most costly nerves of traditional Transformers.

### First Cut: DeepSeekMoE's fine-grained segmentation and expert isolation with shared experts

　　The `DeepSeekMoE`(`arXiv:2401.06066`) released on January 11, 2024, targeted the dense model's wasting computing power. Traditional dense networks are like an all-around clinic—even if patients just come to open cold medicine, dozens of orthopedics, neurology, and ophthalmology experts must be called in for consultations; Early coarse-grained MoE departments were split, but each expert was too large, making it easy for knowledge to overlap and compete for each other's resources.

　　DeepSeekMoE has undergone two extremely clean transformations: **Fine-Grained Expert Segmentation** and **Shared Expert Isolation**.

　　Take version 16B as an example: it splits the network into 64 routing experts plus 2 resident shared experts—sharing experts cover syntax, common sense, and other common knowledge useful for all sentences. Each inference, it dynamically wakes up 6 fine-grained routing experts based on input. The final model with total parameters of 16.4B activates only about **2.8B** parameters per token. Using about **40% of the computation** of its own dense 7B model, it delivers performance of its class or even stronger.

![Architecture First Cut | DeepSeekMoE Original paper architecture diagram: 64 routing experts plus 2 shared experts, only 2.8B parameters activated each time](https://hyphentech.top/obsidian-assets/deepseek-11-years-architecture-rise/image-moe-arch-e5ef38e23f.png)

### Second Strike: DeepSeekMath's GRPO directly omits the judge model from PPO

　　In less than a month, on February 5, 2024, the `DeepSeekMath 7B` paper (`arXiv:2402.03300`) uncovered a seed that later ignited the world—**GRPO (Group Relative Policy Optimization)**.

　　Before it, the industry almost exclusively used PPO for reinforcement learning for large models, but PPO has a deadly memory black hole: besides the main policy model (Actor) and reference model, you have to raise an additional value critic model with the same parameter scale to score each action as a baseline. When training a 671B large model, just raising this judge model doubles the VRAM and computing overhead.

　　GRPO's mathematical solution is straightforward: no more judge models. For the same problem $q$, the current strategy first samples a set of candidate answers (e.g., $G$) of candidate answers $\{o_1, o_2, \dots, o_G\}$, then uses rules or validators to obtain a scalar reward of $r_i$ for each answer, then calculates the mean and standard deviation within this group, using the relative advantage $A_i$ to replace the Critic's value estimate:

```text
# 传统 PPO：必须维护与主模型等大的 Critic 网络 V_phi(s) 来计算优势函数
# DeepSeek GRPO：对同一提示 q 采样 G 条输出 {o_1, ..., o_G}，拿规则奖励 r_i 做组内标准化

Advantage_i = ( r_i - mean(r_1, ..., r_G) ) / ( std(r_1, ..., r_G) + eps )

# 效果对比：
# 1) 省去整个 Critic 模型权重与优化器状态（671B 级别直接省下数 TB 显存压力）
# 2) 特别适配数学题、代码单元测试这类可确定性验对错的客观奖励信号
# 3) DeepSeekMath 7B 借此在 MATH 基准冲到 51.7%（自一致性投票 60.9%），一年后在 R1 上彻底引爆
```

GRPO core relative advantage formula: intra-group peer reviews replace the Critic value network of the same scale, directly cutting about half of the reinforcement learning VRAM usage

![Architecture Second Cut | DeepSeekMath Original Paper GRPO Algorithm Diagram: Relative Scoring Within the Group Completely Eliminates Value Networks of the Same Scale](https://hyphentech.top/obsidian-assets/deepseek-11-years-architecture-rise/image-grpo-alg-6678932886.png)

### Third Cut: DeepSeek-V2's MLA, which compresses the KV cache by 93.3%

　　What truly brought about a qualitative change in large model inferential economics was the **MLA (Multi-Head Latent Attention)** proposed on May 6, 2024, by `DeepSeek-V2`(`arXiv:2405.04434`).

　　Many friends have experienced when deploying long-context models on local computers or servers: while running, the memory suddenly crashes. The bottleneck often doesn't lie in the model weights themselves, but in the **KV Cache (key-value cache)** that increases linearly with conversation length. Previously, the industry used MQA or GQA to merge attention heads to save VRM, but this was like forcibly copying a dozen professional notes into one summary—saving paper but easily losing details and IQ.

　　The brilliance of MLA lies in compressing the high-dimensional key and value joint projection into an extremely narrow low-rank latent vector $c_t^{KV}$. For inference, only this compressed latent vector needs to be stored in video memory. During attention calculation, matrix absorption techniques are used to directly merge the up-projection matrix into weights for restoration computation, while decoupling the positional RoPE into independent small dimensions to avoid conflicts. The results are extremely exaggerated: with 236B total parameters, 21B activation, and 128K context, DeepSeek-V2 reduces training costs by 42.5%, KV cache drops by 93.3%, and generates throughput soars by 5.76 times.

![Architecture Third Cut | DeepSeek-V2 Bull Potential Attention MLA: Training Saves 42.5%, KV Cache Down 93.3%, Throughput Increased by 5.76 Times](https://hyphentech.top/obsidian-assets/deepseek-11-years-architecture-rise/image-v2-mla-4f23525336.jpg)

　　After breaking through physical costs, DeepSeek directly overturned the tables of domestic cloud providers: V2 API input pricing hit **1 RMB per million words**, less than 1% of GPT-4's price at the time. Within just one week, ByteDance, Alibaba, Baidu, and Tencent all followed suit with price cuts, with some major APIs dropping nearly 97%, ushering Chinese large model calls into the era of cent-based billing.

　　Then, in June `Coder-V2`, supported languages were expanded to 338; in September `V2.5`, dialogue and code infrastructure were integrated; in December `VL2`, sparse experts were brought into multimodal vision (Tiny / Small / Standard activated 1.0B / 2.8B / 4.5B respectively)—by the end of 2024, DeepSeek's full-stack architecture puzzle was perfectly aligned.

## 3. DeepSeek-V3 and PTX Compilation: Extracting a $5.576 million miracle on a restricted H800

　　On December 26, 2024, `DeepSeek-V3` officially released (`arXiv:2412.19437`): 671B total parameters, 37B activated per word, 128K context, and consumed 14.8 trillion words. What truly made global infrastructure engineers repeatedly turn the paper was the training time sheet in Table 1, accurate to three decimal places.

　　Pretraining consumed **2.664 million H800 GPU hours**, long context expansion **119,000 hours**, and post-training consumed **5,000 hours**, totaling **2.788 million H800 hours**. Based on the public cloud rental price of $2 per hour at the time, the actual hash overhead for a single formal training session was **$5.576 million**.

　　Here, the boundaries must be clearly defined to avoid blindly following trends: the paper clearly states that this $5.576 million only counts the machine hour cost for the final official training trip, **excluding early architecture trial and error, ablation experiments, data cleaning, labor and wages, and hardware purchase costs for the 10,000-card data center**. Even excluding exaggerated public interpretations, being able to firmly train the 671B flagship on the H800, where inter-card interconnection bandwidth has been halved, requires an uncompromising set of software-hardware collaboration engineering.

![Original Work Hours Sheet | DeepSeek-V3 Paper Sheet 1: 2.788 million hours of H800 hours and $5.576 million official training account details](https://hyphentech.top/obsidian-assets/deepseek-11-years-architecture-rise/image-v3-cost-277a01d9fd.png)

　　On the algorithm side, V3 introduced three powerful tools: first, **Auxiliary-Loss-Free Load Balancing**—previously, to prevent MoE experts from "heating and cooling off," penalty terms had to be imposed in the loss function. However, this effort to ensure uniformity actually harmed model accuracy. V3 changed this to dynamically fine-tuning each expert's routing bias, solving the problem of expert clustering without contaminating the gradient; Second is **MTP (Multi-Word Prediction)**, which allows the model to look back several words at each step, squeezing out denser data signals during training and naturally compatible with speculative decoding acceleration during inference; The third is **native FP8 mixed-precision training**, which uses fine-grained block-level quantization (1×128 activation grouping, 128×128 weight grouping) combined with high-precision accumulation, doubling the computing power of a single Hopper architecture card without losing any points.

　　But what truly makes competitors shudder is at the system level. Due to export restrictions, the H800's inter-card NVLink interconnect bandwidth has been cut to **400 GB/s**, and there is expensive all-to-all expert routing across nodes. If you copy standard PyTorch and NCCL communication packages directly, GPUs spend a lot of time waiting for the network card to move data.

　　DeepSeek engineers simply bypassed the conventional CUDA high-level interfaces and drilled directly into the lower-level **PTX (Parallel Thread Execution) virtual machine assembly instructions** to write the communication kernel! The following excerpt from the real production source code from the open-source repository `deep_ep/include/deep_ep/common/ptx.cuh` will give you a clear understanding of what it means to "squeeze silicon wafers to the last drop of oil":

```cpp
// 源自 DeepSeek 开源周 Day 2 仓库 deep_ep/include/deep_ep/common/ptx.cuh
__forceinline__ __device__ int elect_one_sync() {
    int pred = 0;
    asm volatile(
        "{\n"
        ".reg .b32 %%rx;\n"
        ".reg .pred %%px;\n"
        "      elect.sync %%rx|%%px, %1;\n"
        "@%%px mov.s32 %0, 1;\n"
        "}\n"
        : "+r"(pred) : "r"(0xffffffff));
    return pred;
}

__forceinline__ __device__ void mbarrier_init_with_fence(mbarrier* ptr, const int& arrive_count = 1) {
    asm volatile("mbarrier.init.shared::cta.b64 [%1], %0;" ::
                 "r"(arrive_count), "r"(static_cast<uint32_t>(__cvta_generic_to_shared(ptr))));
    asm volatile("fence.mbarrier_init.release.cluster;" ::);
}
// 同时配合 L2 缓存驱逐提示 kEvictFirst，让通信数据流过即清、绝不挤掉常驻 L2 的计算权重
```

Real production source code excerpts (DeepEP/ptx.cuh): directly use PTX inline assembly to control asynchronous memory barriers and thread bundle selection, bypassing high-level packaging overhead

![Deep EP Production-Grade Inline PTX Assembly Source Code: Bypassing Conventional CUDA Packages to Hold L2 Cache Drained by 400GB/s Bandwidth](https://hyphentech.top/obsidian-assets/deepseek-11-years-architecture-rise/image-h800-ptx-1ee7a0074c.jpg)

　　Hardware resource segmentation is even more precise down to the stream processor level. A single H800 has **132 stream multiprocessors (SMs)**. DeepSeek forcibly assigns **20 SMs dedicated to cross-card network communication**, while **112 SMs focus on matrix computation**. At the same time, the self-developed bidirectional pipeline parallel algorithm **DualPipe** seamlessly stacks forward computation, reverse gradients, and cross-card All-to-All communication into a single time slot, pushing pipeline waiting bubbles almost to zero. Others sigh when they get limited graphics cards, but they drill into the assembly layer and cache eviction strategies, breaking down physical bottlenecks into precisely scheduled engineering problems.

![Silicon Chip Splitting | H800 chip: 132 stream processors hard-strung 112 compute cores and 20 communication cores combined with DualPipe zero bubble overlap](https://hyphentech.top/obsidian-assets/deepseek-11-years-architecture-rise/image-h800-sm132-1e10374e79.jpg)

## 4. R1: Pure Reinforcement Learning Epiphany and the Silicon Valley Shocking "Open Source Week"

　　V3 has been around for less than a month, and on January 20, 2025, **DeepSeek-R1** (`arXiv:2501.12948`) officially triggered a global tsunami. Here's a key distinction often confused in tech circles: after reading the original paper, you won't be misled: **R1-Zero and the official R1 aren't on the same training pipeline. **

　　The experimental version `DeepSeek-R1-Zero` follows an extremely pure path: it skips all human-supervised fine-tuning (SFT) on the base model, does not feed a single human handwritten problem-solving process, and relies purely on the aforementioned GRPO reinforcement learning, allowing the model to experiment through math and code problems through final right and wrong, rewards, and penalties. A shocking scene unfolded—the model developed a "Aha Moment" that extends its thought chain, self-checks, and pauses to overturn and redo after discovering logical contradictions. Pure RL alone pushed the AIME 2024 competition score to 71.

　　However, pure RL production of chain-of-thought often mixes Chinese and English and is difficult to read, so the official release `DeepSeek-R1` added thousands of carefully selected cold-start long chains of thought, then followed a "two-stage SFT + two-stage RL" approach to refine readability and general-purpose alignment, ultimately pushing **AIME 2024 Pass@1 to 79.8 and MATH-500 to 97.3 points**, directly matching OpenAI's high-priced closed-source monthly fee at the time.

　　An even tougher combination came later: DeepSeek used the most lenient **MIT license** to directly disclose all weights, and conveniently distilled the long chain of thought of the 671B large model into six small models: Qwen (1.5B / 7B / 14B / 32B) and Llama (8B / 70B), allowing ordinary developers to run long-chain reasoning locally on a single consumer-grade graphics card or even a Mac laptop; A week later, they released a unified multimodal model `Janus-Pro-7B` with decoupled visual encoding.

　　On January 28, Microsoft Azure AI Foundry, GitHub, Amazon AWS Bedrock, and NVIDIA NIM overnight integrated R1 into their own cloud. On February 2, the Hugging Face Open-R1 team conducted independent retesting, scoring `R1-Distill-Qwen-32B` a **95.0** on MATH-500 (even slightly above the official self-reported 94.3), and objectively pointed out that the full training data and 671B end-to-end training code are not fully public—weighted open source and reproducible papers alone are enough to completely break through the premium of closed-source inference models.

　　If R1 shattered Wall Street's imagination of a closed-source reasoning moat, then the **Open-Source Week** launched a month later on February 24, 2025, directly won the respect of system engineers worldwide. For five consecutive days, DeepSeek put a core infrastructure warehouse running online every day, not a single empty PPT phrase, only real production code. On the sixth day, it even casually posted a daily real throughput and profit statement:

| Date | Open source repository / release items | Core technical mechanisms and source-level highlights | Official public hard test indicators |
| --- | --- | --- | --- |
| Day 1 | FlashMLA | MLA decoding core for Hopper GPUs, supporting BF16 and 64-block size paging KV cache, optimized for variable-length sequence access | H800 VRAM bandwidth maxed out at 3,000 GB/s; BF16 maximum computing power at 580 TFLOPS |
| Day 2 | DeepEP | The industry's first open-source MoE expert parallel all-to-all communication library, connecting node-wide NVLink and cross-node RDMA, native FP8 distribution | Directly exposes inline PTX assembly and low-latency decoding kernel, supporting overlapping computational communication |
| Day 3 | DeepGEMM | A pure just-in-time compilation (JIT) FP8 matrix multiplication library, no heavy dependencies, supporting dense and two MoE layouts, with core logic of only about 300 lines | The Hopper architecture has proven to exceed 1,350+ FP8 TFLOPS in real-world tests, surpassing manual tuning libraries in multiple sizes |
| Day 4 | DualPipe + EPLB + profile-data | Bidirectional pipeline parallel overlap forward/backward/communication; Expert parallel load balancer; Full disclosure of V3/R1 computational communication overlap profiling | The pipeline bubble has nearly dropped to zero, and for the first time in the industry, a full-blood 671B dispatch analysis chart is directly visible |
| Day 5 | 3FS + Smallpond | Fire-Flyer is a distributed parallel file system and lightweight data processing framework, extracting the best of modern NVMe SSDs and RDMA networks for strong consistent random reads | 180-node aggregated peak read rate of 6.6 TiB/s; 25-node GraySort 3.66 TiB/min; Single client KVCache read 40+ GiB/s |
| Day 6 | The inference system produces daily bills | Large-scale cross-node EP batch expansion + Prefill/Decode separation + day-night staggered scheduling reduces physical computing costs | Single H800 node 73.7k input / 14.8k output tok/s; Theoretical cost-profit rate calculated at R1 standard price 545% |

> All data is sourced from the official DeepSeek Open-Infra repository open_infra_index README and the release transcript from Day 1–6 (2025-02-24 to 03-01); See also ISCA 2025 Hardware Reflection paper arXiv:2505.09343.

![Open source weekly core | DeepGEMM about 300 lines of minimalist instant compilation kernel on Hopper graphics card surges 1350+ FP8 TFLOPS](https://hyphentech.top/obsidian-assets/deepseek-11-years-architecture-rise/image-open-deepgemm-2a9a709c69.jpg)

![Storage Engine | Self-developed distributed file system 3FS tested aggregate peak read speed breaking 6.6 TiB/s in a 180-node cluster](https://hyphentech.top/obsidian-assets/deepseek-11-years-architecture-rise/image-fs-3fs-ff503a6f70.png)

![Unit Economy | Open Source Week Day 6 Single-Day Billing: Single H800 node 73.7k/14.8k throughput with 545% theoretical profit margin](https://hyphentech.top/obsidian-assets/deepseek-11-years-architecture-rise/image-day6-545-983f0bbb48.jpg)

　　Keeping an eye on the numbers on day six: a single H800 node throughput **73,700 input tokens and 14,800 output tokens** per second. Based on the official R1 public pricing, the theoretical cost-profit margin is as high as **545%** (of course, the official candidly explains that actual revenue is lower than theoretical due to free web platforms, free apps, and nighttime half-price discounts). But this public bill completely silences the doubt that "low prices are just subsidies to gain hype"—they turn ultra-low pricing into a high-margin engineering money printing machine by leveraging cross-node large batches, 3FS cache hits, and overlapping computational communications.

## 5. 2025 to 2026: From Sparse Attention and Self-Validation Mathematics to Million Contexts and Dual-Chip Joint Training

　　Many teams get carried away at a global breakout event, but DeepSeek's release frequency throughout 2025 and 2026 is more like a precision metronome, releasing an architecture upgrade almost every two or three months, and every step firmly sticks to the same main thread — fewer activations, smaller cache, stronger autonomous verification, and lower long-form computational power. **

　　Let's look at the intensive evolution in 2025: March `V3-0324` Reinforced frontend and function calls, pushing MMLU-Pro from 75.9 to 81.2 and GPQA from 59.1 to 68.4; May `R1-0528` Thickened training and thinking depth, pushing AIME 2025 from 70.0 to 87.5 and AIME 2024 to 91.4, significantly reducing hallucinations; August `V3.1` Using a single weight to fuse slow thinking (Think) and non-think (fast answer), adding about 840 billion words of context for continuing training and introducing `UE8M0 FP8` scaling format, officially shifting the main battlefield from chat to multi-step tool calls; September `V3.1-Terminus` Resolved the chronic problem of mixing Chinese and English, raising SWE-Verified from 66.0 to 68.4 and Terminal-bench from 31.3 to 36.7.

　　The two blockbuster puzzles that truly paved the way for the million-window in 2026 will be realized by the end of 2025. One is the **DSA (DeepSeek Sparse Attention)** first launched at the end of September `V3.2-Exp` — it equips long contexts with an ultra-lightweight "Lightning Indexer," filtering out the most relevant top K blocks of KV before each attention calculation, avoiding quadratic computing power explosions that multiply hundreds of thousands of words in pairs. The other is at the end of November `DeepSeekMath-V2`(`arXiv:2511.22570`), pushing reasoning from "blindly betting on whether the final answer is correct" to **self-verifiable theorem proofs**: having the generator write proofs, validators picking errors, and metavalidators then auditing whether validators have let go of their side.

　　In high-compute search evaluations, it reached 83.3% in **IMO 2025, 73.8% in CMO 2024, and 118 out of 120 in Putnam 2024**. Immediately after, in December `V3.2`, the official version pushed post-training reinforcement learning computing power to over **10% of pre-training cost**, weaving deep thinking directly into tool call loops. The high-compute version `Speciale` reached the gold mark in all four international retests (Note: results are official retest results according to competition rules, not for official on-site participation).

![Self-Validation Proof | DeepSeekMath-V2 Tripartite Mutual Review Breakthrough IMO 2025 83.3% vs. Putnam 118/120 High Score](https://hyphentech.top/obsidian-assets/deepseek-11-years-architecture-rise/image-mathv2-imo-180e386086.jpg)

　　By 2026, the battle will shift to "1 million words of context really working" and "True Productivity Desktop Proxy (CUA)." The `DeepSeek-V4` preview version (`arXiv:2606.19348`) released on April 24 pushes the native window directly to **1 million words**: Big Cup `V4-Pro` Total Index 1.6 trillion, activation 49B, Small Cup `V4-Flash` Total Input 284B, activation 13B.

　　To prevent millions of contexts from becoming flashy vases with explosive memory and slow as snails, V4 introduces a hybrid architecture of **CSA (Compressed Sparse Attention) and HCA (Heavy Attention Compression)**—at 1 million words, the single-token inference load of V4-Pro is pushed down to **27%** in V3.2, and KV cache is reduced to **10%**! August 13 `V4-Pro-0813` The official release further strengthens production-grade proxies, raising Terminal Bench 2.1 from 72.1 to **87.9**, DeepSWE surging from 12.8 to **62.7**, and natively supports three levels of thinking depth: low/high/max, as well as Responses API / Codex workflows.

![Million Contexts | DeepSeek-V4 Technical Report Demonstrative: CSA plus HCA reduces the computing power of the Million Window to 27%, and KV VRAM to 10%](https://hyphentech.top/obsidian-assets/deepseek-11-years-architecture-rise/image-v4-eff-a020f53b13.jpg)

　　The September 10 `V4.1-Flash` even broke the long-standing symmetric decoder architecture formula and replaced it with the 552B backbone's **Asymmetric Causal Encoder-Decoder**: the Prefill phase for reading extremely long contexts only activates the **8B** parameter, while the Decode stage for generating speech activates the **16B** parameter. It natively supports text and image input, reducing the global KV cache to about **890 bytes** per word, which is three-quarters less than the V4-Flash of the same year!

　　And on December 14, 2026, the newly released `V4.1-Flash-1214` revealed two tough cards that could reshape the industry landscape. The first is Parallel Tool Calls and Real Computer Operation (CUA): Terminal-Bench 4.1 jumped from 39.2 to **61.1**, THU-ResearchMath soared from 42.7 to **65.7**. In official no-edit tests, it can open Blender to build 3D room models from scratch, cut into Photoshop to arrange posters, and even open JD.com to compare monitor parameters, check user reviews, and ask customer service to complete the real ordering process.

　　The second tough card is even heavier—**V4.1-Flash-1214 was jointly trained by NVIDIA GPUs and Huawei Ascend 950DTs**. This means China's most advanced open-source large models and domestic computing chips can now run together on the same ultra-large-scale training pipeline, officially breaking the tight restriction of single hardware.

![Heterogeneous Breakthrough | V4.1-Flash-1214 jointly trained on the same ultra-large-scale production line by NVIDIA GPUs and Huawei Ascend 950DT](https://hyphentech.top/obsidian-assets/deepseek-11-years-architecture-rise/image-dual-silicon-b9532ea575.jpg)

| Time | Milestone version / paper | General Reference / Activation / Window | Key architectural breakthroughs and verification of quantifiable results |
| --- | --- | --- | --- |
| 2019–2024 | Firefly One / Two AI-HPC (SC24) | Ten-thousand card PCIe A100 cluster | HFReduce + HaiScale + 3FS hardware-software synergy, achieving approximately 80% performance and power consumption <60% of DGX-A100 |
| 2023-11 | DeepSeek-Coder & LLM 67B | 1.3B–67B / 16K | 2T lemmats are solidly bilingual and code based, commercial-friendly and open-source, 67B Chat HumanEval 73.8 / GSM8K 84.1 |
| 2024-01 | DeepSeekMoE | 16.4B / 2.8B | 64 routes + 2 shared fine-grained expert isolations, delivering about 40% computational load with a 7B dense model delivering comparable performance |
| 2024-02 | DeepSeekMath (GRPO) | 7B | Group relative rewards omit PPO and the same size Critic judge model, MATH 51.7% (self-consistency 60.9%) |
| 2024-05 | DeepSeek-V2 (MLA) | 236B / 21B / 128K | Low-rank latent space compression KV cache -93.3%, training savings 42.5%, throughput 5.76x, sparking a price war at 1 yuan per million words |
| 2024-12 | DeepSeek-V3 | 671B / 37B / 128K | 14.8T lexem, lossless equilibrium, MTP, FP8, PTX 20 SM communication with DualPipe; Formal training: 2.788 million hours of H800 ($5.576M) |
| 2025-01 | DeepSeek-R1 & R1-Zero | 671B + 6 distilled notes | Pure RL emerges with self-validation reflection chains; R1 reaches AIME 2024 79.8 / MATH-500 97.3, MIT open-source tops the US free chart |
| 2025-02 | Open Source Week 5 warehouse + Day 6 | Production-grade full-stack infrastructure | FlashMLA 3000 GB/s, DeepEP, DeepGEMM 1350+ TFLOPS, DualPipe, 3FS 6.6 TiB/s, theoretical profit margin 545% |
| 2025-08–12 | V3.1 / DSA / Math-V2 / V3.2 | 671B / 128K | Mixed fast and slow thinking, Lightning indexer DSA, third-party mutual theorem proof (IMO 83.3% / Putnam 118/120), RL computing power breaks pretraining 10% |
| 2026-04–08 | DeepSeek-V4 & V4-Pro-0813 | 1.6T / 49B / 1M | CSA+HCA reduced the 1M window computing power to 27% of V3.2's and KV to only 10%; Terminal Bench 2.1 87.9 / DeepSWE 62.7 |
| 2026-09–12 | V4.1-Flash & 1214 | 552B / 8B-16B / 1M | Asymmetric causal codec (KV ~890 B/tok), joint training with NVIDIA GPU + Huawei Ascend 950DT, and practical desktop CUA implementation |

> All architecture parameters and scores are verified from DeepSeek's official paper (arXiv), official model cards, and release announcements.

## 6. Unifying the three main threads: How can China's open-source ecosystem overtake and rewrite the rules?

　　Connecting these eleven years into a complete curve, DeepSeek's true success was never a single top list, but the complete closure of the algorithm, systems engineering, and open-source ecosystem chains: algorithms pushed the ceilings of reasoning and long contexts, systems engineering drilled into assembly and file systems to push physical costs to the bottom, and MIT open source brought in global developers and cloud vendors to verify, distill, deploy, and recreate together.

　　Two independent international statistics quantify this landscape restructuring very directly. The first is Stanford University's "2025 AI Index" report: In 2024, U.S. institutions still lead China with 40 key foundational models, with 15, but the performance gap between top Chinese and American models has narrowed dramatically in just one year—the MMLU gap narrowed from 17.5 percentage points to 0.3, MATH from 24.3 to 1.6, HumanEval from 31.6 to 3.7, and MMMU from 13.5 to 8.1**.

　　The second is an empirical study covering 851,000 open-source models and 2.2 billion downloads on the Hugging Face platform (`arXiv:2512.03073`): from August 2024 to August 2025, among the rolling download shares of newly created models, **Chinese developers surpassed the US's 15.8%** with 17.1%. Just `deepseek-ai` alone holds 9.6%, and Alibaba's Qwen takes 4.6% (of course, this must be in standard definition; this is the share of open-source model downloads within a specific window, not equal to the global commercial market share).

![Open source territory | Covering 851,000 models and 2.2 billion downloads. Statistics: China's new models share 17.1%, surpassing the US at 15.8%](https://hyphentech.top/obsidian-assets/deepseek-11-years-architecture-rise/image-hf-share-23d7e575f9.jpg)

> [!warning] Open source weighting is just the ticket to enter; there are three tough battles ahead
> Laying papers, weights, and inference kernels out in the sunlight is indeed encouraging, but don't treat open source as the end. Complete training corpus governance, security permission isolation during multi-step desktop proxy (CUA) execution, and stable scheduling of cross-architecture heterogeneous chips on larger clusters are all tough challenges that cannot be avoided going forward. For individuals and small to medium teams, local deployment of full-power 671B still faces memory threshold limitations; prioritizing the cost-effective APIs of distilled versions or V4.1-Flash is the pragmatic path.

## 7. Primary papers, official releases, and authoritative original chain indexes in open-source warehouses

| Classification | Original paper / official document / repository name | Firsthand verification of the original chain |
| --- | --- | --- |
| Supercomputing infrastructure | Fire-Flyer AI-HPC (SC24 Firefly No. 2 Soft-Hardware Collaboration) | [View page: arxiv.org · 2408.14158](<https://arxiv.org/abs/2408.14158>) |
| Underlying architecture | DeepSeekMoE (Fine-grained and Shared Expert Isolation) | [View page: arxiv.org · 2401.06066](<https://arxiv.org/abs/2401.06066>) |
| Reinforce learning | DeepSeekMath (GRPO Group Relative Strategy Optimization) | [View page: arxiv.org · 2402.03300](<https://arxiv.org/abs/2402.03300>) |
| Video memory compression | DeepSeek-V2 (Bullish Potential Attention MLA) | [View page: arxiv.org · 2405.04434](<https://arxiv.org/abs/2405.04434>) |
| Flagship project | DeepSeek-V3 Technical Report (including Table 12.788 million hours) | [View page: arxiv.org · 2412.19437](<https://arxiv.org/abs/2412.19437>) |
| Reasoning breaks the boundary | DeepSeek-R1 (R1-Zero pure RL with 6 distillation models) | [View page: arxiv.org · 2501.12948](<https://arxiv.org/abs/2501.12948>) |
| Hardware reflection | Insights into DeepSeek-V3 (ISCA 2025 Hardware Architecture Paper) | [View page: arxiv.org · 2505.09343](<https://arxiv.org/abs/2505.09343>) |
| Self-verified mathematics | DeepSeekMath-V2 (IMO 83.3% / Putnam 118/120) | [View page: arxiv.org · 2511.22570](<https://arxiv.org/abs/2511.22570>) |
| Sparse agents | DeepSeek-V3.2 (DSA Sparse Attention and Tool Fusion) | [View page: arxiv.org · 2512.02556](<https://arxiv.org/abs/2512.02556>) |
| Millions of windows | DeepSeek-V4 (1M Contextual CSA+HCA Efficiency Report) | [View page: arxiv.org · 2606.19348](<https://arxiv.org/abs/2606.19348>) |
| Latest developments | V4.1-Flash-1214 Official Announcement (Dual-Chip Joint Training and CUA) | [https://api-docs.deepseek.com/zh-cn/news/news261214/](<https://api-docs.deepseek.com/zh-cn/news/news261214/>) |
| Open source Zhou general catalog | DeepSeek Open-Infra Index (including full links for Day 1–6) | [Project Repository: deepseek-ai/open-infra-index](<https://github.com/deepseek-ai/open-infra-index>) |
| Kernel source code | FlashMLA / DeepEP / DeepGEMM / DualPipe / 3FS | [Project Repository: deepseek-ai/DeepEP](<https://github.com/deepseek-ai/DeepEP>) |
| Independent statistics | Stanford 2025 AI Index Technology Performance Gap Report | [View page: hai.stanford.edu · technical-performance](<https://hai.stanford.edu/ai-index/2025-ai-index-report/technical-performance>) |
| Open source download | 851,000 open-source models / 2.2 billion downloads share research | [View page: arxiv.org · 2512.03073](<https://arxiv.org/abs/2512.03073>) |

> When accessing overseas sites like GitHub, arXiv, or Hugging Face, if your network is limited, you need an international network environment.

　　From the Firefly supercomputer in the Hangzhou quant data lab, through MoE, GRPO, MLA, handwritten PTX compilation, and five consecutive days of open-source weeks revealing trump cards, to the million-yuan context and cross-architecture computing power training by the end of 2026, DeepSeek has proven something simple yet brutal over eleven years: at a card table with limited computing power, you can't win the game by shouting slogans. Only by comprehensively compressing math and making underlying systems engineering a ten-year long-term approach is qualified to personally rewrite the global AI game rules. **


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
