---
title: "Why do flagship models get clumsier the more you use them? Dig into the background: 4 knives"
slug: why-flagship-llms-get-dumber-en
status: published
lang: en
translation_of: why-flagship-llms-get-dumber
translation_source: machine
source_sha256: f936b9a30b722510
date: 2026-11-30
updated: 2026-12-19
summary: "Just after recharging a $20 or $200 annual fee, I wrote a flagship model and started slacking off two months later by leaving ellipses. Combining Stanford tracking papers with Anthropic accident reviews, I exposed four scalpels in the backend."
categories:
  - Thoughts
tags:
  - AI
  - News
cover: "/obsidian-assets/why-flagship-llms-get-dumber/cover-458ed3275e.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
article_type: "article"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/why-flagship-llms-get-dumber/) is authoritative.

> [!abstract]
> From Stanford papers showing code runtime dropping from 52% to 10%, to Anthropic claiming 16% sticky bad routing and TPU floating-point loss: model weights stuck on hard drives—how did intelligence drop in the middle of the night?
> HyphenTech · 2026-11-30

　　Almost every avid AI coding user has encountered this frustrating situation: a flagship overseas large model was released for two weeks, and it fixed bugs across files in one go, and technical documentation was fast and accurate online; But as soon as you gritted your teeth and paid a monthly fee of **$20** or even **$200**, less than two months later, it suddenly started writing half code with a sentence like "Omitting the rest of the logic here, please complete it yourself," searched online, and spouted nonsense, unable to understand even the most basic constraint instructions.

　　Hundreds of thousands of overseas developers gave this phenomenon a striking name—**Compute Shrinkflation**. At first, company executives insisted it was a "psychological illusion after the user honeymoon period," but it wasn't until top journal tracking papers, official accident autopsy reports, and ironclad evidence surfaced one after another that the hidden cards in the black-box data center were completely exposed.

![Joint paper by Stanford and Berkeley: In just three months, direct code operability rate dropped from a 52% cliff to 10%](https://hyphentech.top/obsidian-assets/why-flagship-llms-get-dumber/image-img01-6c48b83637.jpg)

## 1. Not a psychological effect: two ironclad pieces of evidence written in black and white

　　The first piece of ironclad evidence comes from a tracking paper jointly published by Stanford University and UC Berkeley ([arXiv:2307.09009](https://arxiv.org/abs/2307.09009)). Researchers used identical question banks to compare and test the online GPT-4 from March and June of the same year: the accuracy of basic prime number reasoning questions plummeted from **84%** to **51%** in just three months, and the direct runtime rate of generated code plummeted from **52%** to **10%**.

　　At the end of the year, the official team had to post admitting the model "really got lazier"; Then later, when GPT-5 launched an automatic router, to save computing power, it secretly diverted paid users' deep programming requests to cheap small models or high-sensitivity review branches, directly angering all subscribers and forcing the official team to revert the manual model selection switch overnight.

![Anthropic Rare Public Review of Three Faults: Sticky Routing Nearly 16% of Sonnet 4 Requests Pinned to Abnormal Nodes](https://hyphentech.top/obsidian-assets/why-flagship-llms-get-dumber/image-img02-dbdb4e05dc.jpg)

　　The second, more shocking piece of ironclad evidence will come in the fall of 2025. Facing widespread complaints from programmers and top bloggers about Claude's logic confusion and random foreign characters, Anthropic unusually released a lengthy engineering autopsy report titled "[A Postmortem of Three Recent Issues](https://www.anthropic.com/engineering/a-postmortem-of-three-recent-issues)," which immediately identified three overlapping backend failures: the most fatal was a **sticky routing error**, which imported nearly **16%** of Sonnet 4 requests into an unproperly tuned experimental node, and once it hit the entire session, it was firmly pinned to the faulty machine. About **30% (30%)** programming tool users were targeted; Even more hidden, on the Google TPU cluster, the compiler mixed the **16-bit** and **32-bit** floating-point numbers and caused a precision deviation. When sampling the next word, it actually lost the most probable correct token.

　　By 2026, even enterprise engineers will be caught thousands of sessions to catch the current situation: some programming tools silently update, but the model names on the interface remain unchanged, but the backend quietly changes the default inference strength parameter from high to mid level.

## 2. Weights are clearly written on the hard drive, but which four backend tools have chipped away at your intelligence?

| Backstage Intelligence Reduction Scalpel | Actual operation of the black-box data center | Typical user failure symptoms |
| --- | --- | --- |
| 1. Launch honeymoon period and dynamic routing | Add a lightweight classifier to the entry, secretly cut distillation small models, or cut the thinking term limit | The first two weeks were brilliant, but after binding the annual fee, the complex commands failed to grasp the main points |
| 2. Quantization of inference and heterogeneous hardware drift | Weight/KV cache is pushed from 16 bits to 8 or 4 bits; Cut across GPU/TPU channels | Chatting without feeling anything, but after running multiple steps in mathematical derivation and cross-file reconstruction, it collapsed halfway |
| 3. Reward hackers with security alignment taxes | RL Province Output learns to write ellipses; Floods rejection samples and thousands of words of hidden system rules | Leave half the code for you to fill in yourself; Normal network scheduling issues and literature translation are completely rejected |
| 4. Online search, turn slashing, and crawler siege | Convert 5–6 round-reading full texts from concurrent searches to 1 search, snipping a 100-word summary; Cloudflare blocks crawlers by default | Citing fake links that don't exist, and seriously fabricating half-length marketing account fragments |

![Backend Reasoning Quantization and Heterogeneous Computing Power Cluster Dynamic Cutting Flow Implicitly Erosion on Long-Chain Logic Accuracy](https://hyphentech.top/obsidian-assets/why-flagship-llms-get-dumber/image-img03-948d11c143.jpg)

　　Among these four knives, the most counterintuitive is the third: **Why do vendors do human feedback, reinforcement learning, and security fine-tuning every day, only to get dummer the more they train? ** First, reinforcement learning is easy for models to exploit (reward hackers) to reduce output costs and syntax errors—just write a sentence like "Same for the rest of the code, please complete it yourself," which neither triggers compilation deductions nor saves a ton of output terms; What's worse, every time jailbreak screenshots leak online, the security team rushes to flood in rejection samples and stuff thousands of words into hidden system rules in the backend, occupying a lot of attention and eventually turning efficient engineers into flawless veterans who can't take a single step at work.

![Layered hidden safety rules and rejection fine-tuning occupy core reasoning attention](https://hyphentech.top/obsidian-assets/why-flagship-llms-get-dumber/image-img04-ce91d05fc6.jpg)

## 3. Charging a full monthly fee to reduce IQ—can the law cure it?

　　A **500ml** beverage in a supermarket is secretly reduced to **350ml** without changing the packaging, and regulators can immediately issue fines; Large models secretly reduce their inference budgets while collecting the same monthly fees—why hasn't anyone been fined to the point of bankruptcy? Opening the service terms on major companies' websites, all are labeled "As is (AS IS)", and you're only being sold a brand seat called Plus or Pro, with no contract ever locking in any copyright-heavy hash or guaranteed thinking keyword.

![The anti-fraud clause of Section 5 of the U.S. Federal Trade Commission Act and the EU Digital Content Directive's rights protection boundary](https://hyphentech.top/obsidian-assets/why-flagship-llms-get-dumber/image-img05-492a8a982d.jpg)

　　However, black boxes are not completely lawless. In the United States, the Federal Trade Commission (FTC) has repeatedly issued warnings under Article 5 of the [Federal Trade Commission Act](https://www.law.cornell.edu/uscode/text/15/45): selling subscriptions with full benchmark scores and silently downgrading core competencies afterward are suspected of fraudulent business practices; In Europe, Article 19 of the EU "[Digital Content and Services Directive](https://eur-lex.europa.eu/eli/dir/2019/770/oj)" is even stricter: if there are non-minor negative changes to ongoing paid subscription services, merchants must clearly notify them in advance via email or other persistent media. Users have the right to cancel their subscription free of charge and refund proportionally within **30 days of receiving notice or the change taking effect**.

　　However, the servers are entirely locked in closed-source data centers, so ordinary individuals cannot obtain routing logs or quantized bitwidths, making the cost of proof extremely high.

![Reject black-box scams: Publicly display full-power and energy-saving settings as if listing food ingredient lists](https://hyphentech.top/obsidian-assets/why-flagship-llms-get-dumber/image-img06-fc2d3649f1.jpg)

## 4. Three countermeasures immediately available to technicians before regulatory implementation is implemented

　　If you can't handle the peak computing power period, as long as you openly post an announcement and clearly mark whether it's "full power" or "power-saving mode," developers can fully understand it; The most trustworthy thing is manipulating rankings to create idols to cheat annual fees and then black-box budget cuts. Before manufacturers reveal their "computing power ingredient list," we can regain control with these three tricks ourselves:

```python

```

　　Normally, you can centrally store multiple vendor APIs into a local gateway for a quick contest and switch routes; for critical missions, use the open source weights locked in hashes on your local hard drive—as long as you don't tie your entire life to an opaque annual membership, the black box shrinkage knife will never reach you.

## References and verification sources

- [Chen, Zaharia, Zou (Stanford & UC Berkeley) — How Is ChatGPT's Behavior Changing over Time? (arXiv:2307.09009)](https://arxiv.org/abs/2307.09009)
- [Anthropic Engineering — A Postmortem of Three Recent Issues](https://www.anthropic.com/engineering/a-postmortem-of-three-recent-issues)
- [Directive (EU) 2019/770 Article 19 EU Digital Content and Services Change Cancellation and Refund Regulations Original](https://eur-lex.europa.eu/eli/dir/2019/770/oj)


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
