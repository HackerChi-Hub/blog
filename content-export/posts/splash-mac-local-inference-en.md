---
title: "The Mac local engine, which claims to be twice as fast, tested Chinese only 44% faster"
slug: splash-mac-local-inference-en
status: published
lang: en
translation_of: splash-mac-local-inference
translation_source: machine
source_sha256: 0bdc524fc4bca9bb
date: 2026-09-20
updated: 2026-12-29
summary: "Splash generated Qwen 3.8-27B code on my M5 Pro at 79.3 tok/s, 5.11 times faster than the Nasu MLX with the same weight; Switching to Chinese writing only yields 1.44 times. The difference isn't in the engine, but in the draft model's acceptance rate—code 63.2%, Chinese 11.9%."
categories:
  - Thoughts
tags:
  - AI
  - Local deployment
  - Model releases
cover: "/obsidian-assets/splash-mac-local-inference/cover-8583e365a4.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []

---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/splash-mac-local-inference/) is authoritative.

## October 31 update: Put Splash back into the complete acceleration technology diagram

I organized the inference engine's mechanism into a 3D clay factory explanation: the kernel moves less data, quantizes and shrinks representations, caches and reuses results, heterogeneously arranges hardware division of labor, speculative decoding proposes and validates candidates, and schedules multiple requests to be continued. Splash combines dedicated metal execution, prefix reuse, and draft validation, and speed changes need to be understood along these steps.

[Watch the full video: Why do inference engines make large models faster? Six types of acceleration technologies behind Splash and Strata](https://www.bilibili.com/video/BV1frxC6WEw7/). Around 01:24, we talk about kernels and removal, 03:34, caching, and 05:59, we move on to speculative decoding.

![Segmentation and Storage Hierarchy in Attention Computation | Illustration of this episode's animation](https://hyphentech.top/obsidian-assets/splash-mac-local-inference/attention-memory-20261031-1f486bfc2e.jpg)

The diagram uses FlashAttention to explain how attention operations are arranged for chunking and read/write; Splash's dedicated Metal kernel and draft validation are still understood according to the model paths introduced in [Project Documentation](https://github.com/incoai/splash). When selecting an engine, I also look at acceptance rate, validation overhead, context hits, and full task time. The relationship between the six types of technologies and platforms is shown in [Mechanism Overview](https://hyphentech.top/inkling-2-mini-versions-m5-pro-compare/).

Below, we continue to keep the original Chinese and code task test records and corresponding conditions.

## Actual test records from September 2026

The day before yesterday, Inco AI open-sourced an inference engine exclusively for Apple chips, called Splash. The first part of the README was a big deal: on a 48GB M5 Pro, the Qwen 3.8-27B decodes twice as fast as the second-fastest engine, and when the 32K context cache hits, the first token takes only 282 milliseconds. I installed it and tested it all day, and the conclusion is: the engine is real, and that double is true, but when I use it to write Chinese drafts, the acceleration drops to only 44%. Same machine, same model, same engine, code speed is 79.3 tok/s, Chinese 25.6 tok/s, a difference of 3.1 times.

![incoai/splash Repository page: Apache-2.0, labeled apple-silicon, llm-inference, metal, speculative-decoding, released two days ago, 369 stars, 25 forks](https://hyphentech.top/obsidian-assets/splash-mac-local-inference/splash-github-repo.webp)

## Let me be clear first: where does its speed come from?

Splash's speed isn't mystical; its core is one thing—speculative decoding. It assigns each model a much smaller "draft model" called DFlash 2, which has only 5 layers and 1.18 GiB. When generating the draft, it first guesses 7 tokens at once, then the 27B large model performs **once** forward computation, verifying all 7 tokens together. If you guess a few correctly, you get a few free rewards, and if you guess wrong, you start by discarding the wrong one and start over.

The closest analogy is the input method candidate association. If you type "speculative solution," it will provide you with "speculative decoding," and you can just press Enter and get through; If it provides "speculative explanation," you have to retrace and retype. When you guess correctly, typing is fast; when you don't, typing is more exhausting than typing word by word. This gambling method is not new; it has been lying in the CPU for thirty years—branch prediction: if the prediction is correct, the pipeline runs smoothly; if the prediction is wrong, the entire pipeline is emptied and reinstalled. The difference is that if the CPU guesses wrong, it only loses a few clock cycles; if the draft model guesses wrong, it voids all seven proposals at once, which is much more costly.

So speculative decoding has a very hard premise: **What you write must be predictable**. This sentence is the master switch for all the numbers that follow.

## Actual test: the same machine is 3.1 times different

My machine is an M5 Pro, 20-core GPU, 64GB unified memory, macOS 26.7, which is a notch better than Inco's own test machine (16-core GPU, 48GB). `brew install incoai/tap/splash` After installing the 213MB main unit, I downloaded the 17.4GB model package (the other 35B package was 20.9GB). There was a line in the boot log worth noting: `Kernel policy for GPU family 10 with 20 cores`—it recognized my GPU cores, selected the corresponding precompiled kernel preset, and loaded in 9 seconds. The memory ledger is also clearly divided: weights 14.12 GiB, drafts 1.18 GiB, visual encoders 0.87 GiB, with fixed usage totaling 17.86 GiB, and the remaining KV cache dynamic budget cap is 32.94 GiB.

![Splash's /status interface returns memory planning: Apple M5 Pro, macOS 26.7.0, GPU family 10, 20 cores, 64GB; Weights 15159640064 bytes, drafts 1266040832, visual 930250752, fixed runtime 19175964672, dynamic budget 35373568164](https://hyphentech.top/obsidian-assets/splash-mac-local-inference/splash-status-memory-plan.webp)

No need to guess these numbers—its `/status` interface is all laid out, and the one above is the original return of the machine (only indentation formatting).

I prepared three sets of questions, each set of 4, running 3 times each, with the thinking off and output limit of 512 tokens. Code questions involved writing parsers, modifying asynchronous tasks, and writing TypeScript generics; Chinese questions involved writing verbal openings, expanding explanations, and writing article endings—tasks I do every day. To separate the two factors of "language" and "genre," I added a set of English essays as a reference—this step was crucial; otherwise, the test would only show that Chinese is slow, not what's slow.

| What I write | Decoding speed | Draft acceptance rate | Each verification spitting out tokens |
|---|---:|---:|---:|
| Code | 79.3 tok/s | 63.2% | 5.45 |
| English prose | 33.5 tok/s | 20.8% | 2.44 |
| Chinese oral broadcast/article | 25.6 tok/s | 11.9% | 1.84 |

The attribution is very clean. From code to prose, acceptance rate dropped from 63.2% to 20.8%, which is the **genre** fault; the next word in prose is hard to guess; From English prose to Chinese prose, the rate dropped from 20.8% to 11.9%, which is the **language** fault; the draft model was clearly fed English and code.

You don't need to look at my table to see the difference; Splash's built-in web interface will automatically show the speed. On the same machine, in the same session, I first asked a Chinese question, then had it write a Python paragraph:

![Splash comes with a built-in web interface to answer Chinese questions, showing 21.5 tok/s in the lower left corner; The model explains that low draft hit rates cause computing power consumption on verification and rollback](https://hyphentech.top/obsidian-assets/splash-mac-local-inference/splash-webui-chinese-21tps.webp)

![In the same session, when Splash wrote a Python parsing function, the interface showed 52.2 tok/s, which is 2.4 times faster than the Chinese version](https://hyphentech.top/obsidian-assets/splash-mac-local-inference/splash-webui-code-52tps.webp)

21.5 versus 52.2, a direct difference of 2.4 times in the interface. These two numbers are lower than my benchmark table's 25.6 and 79.3, because the interface readings are generated in a single run, including the time spent waiting for the first token, and the problems weren't the same batch — the calibers are different, so references can't be mixed with the tables above. But the fact that the code is faster than Chinese also applies to the product's own readings. By the way, that Chinese answer was written by the model itself, and it explained the reason more accurately than I did: the computing power is mainly spent on validation and rollback, not efficient generation.

At first, I didn't quite believe the acceptance rate, so I found a way to verify it. DFlash 2 fixedly raises 7 tokens per step. If the large model validates the entire block at once and spits out at least 1, there should be an identity: output tokens = number of validations + number of acceptances, where validation count = number of drafts ÷ 7. I applied data from 24 test attempts, with an error of ±1.0 tokens. The equation holds true, indicating my understanding of the mechanism is correct. The result from the reverse analysis is even more interesting: the naked forward rate of the large model is 13.8 to 14.4 times per second, **the three loads basically unchanged**. This is exactly what memory bandwidth limits should look like. The cost of moving 14 GiB weights has nothing to do with what you write, so the speed difference comes entirely from "how many tokens can be generated per verification"—5.45 codes and 1.84 Chinese tokens.

This script has already been played out in video encoding. Still images are compressed to tens of KB, and the camera flickers to overload bitrate, because predictable content is cheap. Speculative decoding simply applies the same pattern to tokens—so when you see "average speed," you should first ask what kind of frame you're testing.

Push it one step forward. In the past, when asked "How fast is my Mac at 27B?", the answer was a number: bandwidth divided by model size, which belongs to the machine. Now it has no single answer—same machine, same engine, 79.3 and 25.6. **Splash didn't make my M5 Pro faster**; 14 forwards per second is the bandwidth pin floor; it changes how many tokens you can get back each 14 GiB weight. Speed is no longer a machine property; it's determined by the machine and what you write.

I also checked every number the manufacturer could reproduce, and the results are as follows:

| Indicators | Inco Announcement (16 cores / 48GB) | My test (20 cores / 64GB) |
|---|---|---|
| 32K cache replays the first token | 282 ms | 300 ms |
| 32K prefill rate | 363 tok/s | 450 tok/s |
| 32K cold read first token | 96 seconds | 71 seconds |

The cache one is hard reproduction, 282 versus 300, and it does reuse 31,872 out of 31,881 tokens; I added a real repeat (a few more words in the same context), with the first token at 434 milliseconds, slightly slower than precise replay, matching its claim that "you still have to pay for new tokens for a real round." I'm faster than it for cold read and prefill, so the difference of four extra cores makes sense. But by the way, the absolute value of 71 seconds for cold read is really painful—the first time you let it read a 32K piece of code, you have to wait over a minute, and it doesn't have much magic in that part.

In the end, I set the same upstream weight for comparison. Splash's manifest states that its 27B comes from a specific commit from `mlx-community/Qwen3.8-27B-4bit`, so I placed a 14.98 GiB weight according to that commit number, checked SHA-256 file by file, and ran the same problem with a simple mlx-lm with no speculative decoding: code 16.6 tok/s, Chinese 17.8 tok/s. So Splash's net acceleration relative to "no speculation" is **5.11 times code, 1.44 times Chinese speed**.

![Hugging Face incoai/Qwen3.8-27B-Splash model card: label speculative-decoding, dflash2, 4-bit precision, Apache-2.0, and specify the packaged content and upstream source](https://hyphentech.top/obsidian-assets/splash-mac-local-inference/splash-hf-model-card.webp)

The model card wrote out both the upstream repository and the specific commit number, so I received the **identical weight**, not another 4-bit conversion.

## What these numbers can and cannot prove

First, let's talk about my major weaknesses in this round of testing—there are four places, all quite significant.

**First, my problem isn't theirs. ** Inco uses coding problems from NVIDIA SPEED-Bench, and I use four questions I wrote myself. I rerun the code questions according to its original criteria (open thinking, medium mode, 1024 max), and got 58.9 tok/s, with an acceptance rate dropping to 48.3%—its published 74 is between my two configurations. This only means I'm on the same scale as it, so **I can't say I'm replicating 74**.

**Second, I didn't test that 7.3x speed. ** Inco said its cache hit is 7.3 times faster than the second-fastest engine, which is a cross-engine comparison; I didn't install the engine I used for comparison. The 'cold read 71 seconds vs. replay 300 milliseconds' I measured was the same engine's temperature difference. The two things can't be mutually validated, and no one should use my numbers to prove it.

**Third, and most critically: I chose the wrong baseline. ** I used the "completely unspeculated, simple MLX" as a comparison, but the setup I was actually running on my own computer wasn't it. I flipped through my own LocalBrain code, and when v1.2.70 started llama.cpp, it was already passing `--spec-draft-model` and `--spec-type draft-dflash`, and DFlash 2 was automatically downloaded as a companion component to Qwen 3.8-27B—in other words, my active link had already been speculatively decoding. That 5.11x was compared to a weaker competitor than my current one. For what I actually use, Splash's net gain must be smaller, and I haven't tested it yet.

That's how graphics card manufacturers reported peak computing power back then: nominal values hold on specific operators, but when it comes to actual load, the denominator is hidden in the footnotes, and whoever picks wins the competition. I was praising Inco for honestly picking competitors—it was comparing it to oMLX, which had already predicted with many tokens, not the weakest one—but I ended up stepping into the same pit myself.

**Fourth, the version I tested is no longer the one you installed now. ** I tested 1.0 throughout, and 1.0.1 was released the morning I wrote this, and the Homebrew recipe has already been referenced. It changes memory handling, shared prefix reuse under concurrency, and prefill scheduling, and also adds `--port` that was written in the README in 1.0 but not on the command line. Single request decoding is unlikely to be affected, but I didn't retest concurrency, so don't just apply my numbers directly.

There's another point I haven't touched at all: the cost of quality. Its weight is tiled 4-bit, and the KV cache is 8-bit (`/status` the interface says `symmetric_int8`). The developer who wrote the MTPLX engine warned on release day that certain layers of Qwen 3.8-27B are especially sensitive to quantization. Speed won't be wasted, but I can't say how much the cost is this round.

## Who is earning, who is silent

Inco is not a Mac software company; its main business is data center inference. On Artificial Analysis's provider list, it ranks first in output speed for Kimi K3, MiniMax-M3, GLM-5.3, and GLM-5.3-Flash. Open-sourcing a Mac engine is like making the same technology a signature—its blog post ended with a self-written statement saying it was hiring.

![Artificial Analysis's Inco vendor page: In the Fastest section, GLM-5.3-Flash, GLM-5.3, MiniMax-M3, and Kimi K3 all rank first in output speed](https://hyphentech.top/obsidian-assets/splash-mac-local-inference/inco-artificial-analysis-providers.webp)

LM Studio is the channel winner. Bionic 1.1.5 directly included Splash in the experimental backend, which is my strongest evidence that it's not a shell itself: LM Studio won't give a fake engine a first-class citizen position.

![The official LM Studio blog posted a separate post for Splash, explaining how to install the Splash (Metal) backend under the Settings → Runtime in Bionic 1.1.5](https://hyphentech.top/obsidian-assets/splash-mac-local-inference/splash-lmstudio-backend.webp)

Apple is also a beneficiary, with recommended specs starting at 48GB, requiring M3 or later. M1 and M2 users can't even add memory, so the chip gate has already filtered out people.

Who loses out? A 36GB machine just passed the line, with model plus draft fixed at 17.86 GiB, leaving a tight KV margin; Creators mainly in Chinese get the smallest gain among the three groups, 1.44x.

The most noteworthy side is the silent side: ** So far, no one has published acceptance rates for non-coding workloads. ** Inco's benchmark sheet only contains coding problems; the draft model is trained with no corpus. The side reporting numbers according to the coding benchmark has no motivation to tell you that Chinese will drop to 12%; this silence itself is a conclusion. And as long as this number is not published, the local reasoning benchmark table is no longer comparable—anyone can pick a coding problem and report numbers, and coding happens to be the smoothest game for speculative decoding. It also points to a real gap—the Chinese draft model. DFlash 2 is no longer new. On Hugging Face, `incoai/Qwen3.8-27B-DFlash2` has 401,108 downloads in the past 30 days. The technology is ready-made, but what's missing is someone feeding Chinese corpus into it. Whoever makes it will have to recalculate the cost-effectiveness of local Chinese-generated products.

## I plan to connect it to LocalBrain (this is the plan, not the finished one).

At this point, I must clarify: the following paragraph is a plan, not a single line of code has been implemented, and there is no timetable.

I want to take it because I'm already halfway down this path. LocalBrain now manages four runtimes—mlx-env, torch-env, self-managed llama.cpp, and a dedicated Prism build for three-value quantization in Bonsai 2. The speculative decoding layer is already running: when the window is under 64K, there is a draft file, and there is a unified memory path, it will attach DFlash 2. There are two details that I look back on quite proudly: when the window reaches 64K or more, the draft automatically closes because drafts increase peak memory when the context is large; If the window counts as zero after adding a draft, it retracts the draft to preserve the main model—optional acceleration cannot turn a model that could start into a non-startable one. So connecting Splash as the fifth backend is not starting from scratch.

But there are two obstacles that need to be addressed first, and I don't want to be vague. **First, it only relies on self-packaged models. ** It never loads ordinary MLX or Transformers checkpoints; it must be Splash packages. Today, there are only two: Qwen3.8-27B and Qwen3.6-35B-A3B. LocalBrain's design premise is "arbitrary import," and schema recognition is deliberately made unrelated to architecture—it reads GGUF metadata, and the schema name is only used as a key prefix; if it can't be retrieved, it explicitly states "KV cost unknown," not pretending to understand. These two philosophies conflict; if you bring them in, it can only be "one more high-performance exception," not "one more general-purpose backend." I don't intend to make this the latter. **Second, the memory ledger needs to be recalculated. ** Splash's memory budget is capped at 50.8 GiB, and LocalBrain's hardware-aware window design needs to be realigned with it; otherwise, if both sides are counted separately, users will encounter inexplicable allocation failures.

Before that, I want to add a test: **Splash is using my current LocalBrain plus llama.cpp and DFlash 2**, the same Qwen 3.8-27B, same batch of Chinese and English problems. Both sides are speculating and decoding; the only differences are Splash's dedicated Metal kernel, batch scheduling, and memory planning. That number is the real criterion for whether it's worth taking on and what I need to do next; After testing, I will publish the results along with the caliber of this article.

## Whoever suits you shouldn't rush first

To make a judgment, it's the opposite of the vendor's order. Inco puts "2× decoding" in the first sentence of the README. After a day of testing, I think the order should be reversed: **Cache multiplexing first, memory planning second, decoding acceleration only third. ** The cache line is completely language-neutral; 32K context restarts in 300 milliseconds, which is the dividing line between usable and unusable agents for multiple rounds. Memory planning is calculated at startup; if it can't fit, it prints the budget breakdown to stop you from crashing halfway—that's engineering taste, not a performance metric. Decoding acceleration is the heaviest factor: code 5.11x, Chinese 1.44x. Who gets it depends on what they write.

**Worth installing:** For those who use local models as the backend for coding agents. Five times is real, plus 32K context restarts take only 300 milliseconds (while cold reads take 71 seconds), so the experience of multiple agent cycles is different. The machine threshold is M3 or above, macOS 26.4 or above, 36GB RAM, and 48GB is the only comfortable option.

**Don't rush yet:** Mainly for people who use it to write Chinese. 1.44 times, and 25.6 tok/s is still slow for long drafts, and the online interface is faster and more convenient. Spending 17.4GB on a 44% hard drive and a day of hassle—you have to calculate that yourself.

**Don't count on it:** Use it instead of a generic local inference solution. Two models, format locked, your existing GGUF libraries won't use either. The solution is to "push both models to the extreme," not "everything can run."

This is exactly the bet it bets. llama.cpp and MLX are model zoos, capable of running anything and doing well; Splash only accepts two, but the kernel precompiles the exact tensor shapes of these two models, trains drafts specifically for the target model, and pre-counts memory plans based on known sizes. If you bet correctly, local inference will converge like a game console to a few polished combinations; If you bet wrong, it becomes a toy that can only run two models. LM Studio connects it as a first-class citizen backend on day zero, at least indicating an important channel is pushing the former.

My own conclusion: install it, use it as a coding backend, Chinese scripts should take a different path. As for connecting to LocalBrain, first check out the missing reference first—after all, I just caught myself picking a weak target in this article, so I can't repeat the same mistake.

## Title, code, and source of verification

An article saying benchmark scores can't be compared, but your own benchmark scores are comparable. So the titles are all posted below.

Code problems (speculative decoding is a favorable game; vendors also use this genre):

```text
1. 写一个 Python 函数，把 Prometheus 文本格式解析成 {指标名: float}，跳过注释、处理 label
2. 把 fetch_all() 改写成用 asyncio.gather 的异步版，保持每项独立的错误处理
3. 用 TypeScript 写 chunkByTokenBudget<T>(items, cost, budget)：贪心装箱不超预算，
   单项超预算就抛错
4. 写个 bash 脚本，找出目录下所有 .safetensors 并按 MiB 倒序打印
```

Chinese questions (the kind I write every day):

```text
1. 为一期讲「本地推理引擎为什么能比通用引擎快一倍」的视频写约 300 字口播开场，
   第一句就抛出反直觉的事实，不要「大家好」这类套话
2. 把「投机解码让小模型先猜、大模型一次性批量验证」扩写成 300 字，面向没有技术背景
   的读者，不要比喻堆砌，要有具体数字感
3. 写约 300 字，主题是「为什么厂商自己发的性能基准不能直接采信，但也不该一概否定」，
   给出两条具体判断方法
4. 为一篇讲 Mac 本地部署的文章写约 300 字结尾，落到读者能立刻执行的一件事上
```

The English essay questions correspond to the English versions of these four Chinese questions.

There are only two key points in measurement, both of which are prone to error:

```python
# 坑一：不能按 SSE chunk 数算 token。投机解码下，一次被接受的多个 token 会在同一个
# chunk 里一起吐出来；按 chunk 计数会系统性低估 Splash，把结论往「厂商吹牛」那边推。
ctok  = usage["completion_tokens"]          # 只认 usage，chunk 数仅作交叉校验
tok_s = ctok / (t_last - t_first)           # 分母是首个 token 之后的解码区间

# 坑二：接受率要取 /metrics 的增量。服务端计数器是累计的，必须在每个请求前后各抓
# 一次求差，否则前面跑过的题会把后面的稀释掉。
m0 = get_metrics()
r  = stream_once(prompt, max_tokens=512, reasoning="none")
m1 = get_metrics()
drafted   = m1["splash_drafted_tokens_total"]        - m0["splash_drafted_tokens_total"]
accepted  = m1["splash_accepted_draft_tokens_total"] - m0["splash_accepted_draft_tokens_total"]
acc_ratio = accepted / drafted
```

After finishing this article, I ran through the entire set again, and the result is worth mentioning: **Draft count and acceptance count are the same byte by byte**—code 4851/2904, English 15645/3249, Chinese 11277/1446, not a single number changed; Speed fluctuated by 2% to 6%, code 79.3 became 77.3, Chinese 25.6 became 24.1. So you have your own numbers to which digit you should trust: acceptance rate is the nature of the model and content, stable; tok/s depends on the machine's state at the time, and the difference in single digits doesn't matter.

Other sources of verification:

- Splash source code and README:github.com/incoai/splash (Apache-2.0; 1.0 released on 2026-09-18, 1.0.1 released on 2026-09-20, tested in this article as version 1.0)
- Inco AI publishes a blog post and a complete benchmark: inco.ai/blog/splash
- LM Studio integration instructions: lmstudio.ai/blog/splash-engine (Bionic 1.1.5 and later)
- Model pack and source submission: incoai/Qwen3.8-27B-Splash on Hugging Face
- Data center-side third-party rankings: Artificial Analysis's provider rankings
- Local test: M5 Pro / 20-core GPU / 64GB / macOS 26.7; questions, scripts, and raw results are in the next section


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
