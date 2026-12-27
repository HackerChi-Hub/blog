---
title: "Just make a direct judgment without writing a long answer: What is the purpose of Tencent WeMM-Decision-9B?"
slug: 2026-12-07-official-67678eef7cdc-en
status: published
lang: en
translation_of: 2026-12-07-official-67678eef7cdc
translation_source: machine
source_sha256: 07607b85f30b66d1
date: 2026-12-07
updated: 2026-12-14
summary: "Just make a direct judgment without writing a long answer: What is the purpose of Tencent WeMM-Decision-9B?"
categories:
  - Tech
tags:
  - AI
  - Frontier models
cover: "/obsidian-assets/2026-12-07-official-67678eef7cdc-en/wordmark-wide-en-7789b391b401.jpg"
brand_slogan: 
legacy_paths: []
article_type: "model"
cover_status: "generated_user_authorized"
model_name: "WeMM-Decision-9B"
model_category: "AI大模型"
model_stage: "官方发布"
model_url: "https://huggingface.co/tencent/WeMM-Decision-9B"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/2026-12-07-official-67678eef7cdc/) is authoritative.

　　The workflow only needs to decide which tool to call next, but the chat model writes an explanation first, then extracts options from the answer. Tencent's **WeMM-Decision-9B** takes a different approach: it receives text, images, or videos, and directly returns options, probabilities, and ratings, avoiding the path of generating long verbatim answers. For steps that require clear judgment, this output format is even more noteworthy.

## Is a decision needed, or an explanation?

　　The official position is that it is a multimodal decision model based on Qwen/Qwen 3.5-9B. It does not handle open chat, but makes choices with clear rules: how the tool should distribute traffic, whether the conditions in the image are met, and what score a result should receive according to the standard. The official applications also include document review, interface status checks, and content risk grading.

![Official Model Positioning](https://hyphentech.top/obsidian-assets/2026-12-07-official-67678eef7cdc/source-evidence-1-327dbd4d.webp)

　　These two needs must be separated first. Let the model explain why a diagram has problems and need readable reasons; Let the program decide whether the diagram moves to the next step, requiring a processable judgment. This model focuses on the latter. If the business must retain detailed explanations, structured decisions cannot be used directly as substitutes for interpreting text.

## How are options, conditions, and scores returned?

- Option Selection: Choice supports up to 255 custom options, returning the selected option, full probability distribution, and confidence level.
- Judgment Condition: noul is used for true/false, true/false, compliance, or validation conditions, and outputs calibration probability within the range [0, 1].
- Scoring by Criteria: Score supports an ordered evaluation scale from 2 to 10, returning the expected continuous score, probability at each level, and confidence level.

![Official Decision Interface](https://hyphentech.top/obsidian-assets/2026-12-07-official-67678eef7cdc/source-evidence-2-529d1e1c.webp)

　　These outputs solve different problems. choice first gives the candidates, score clearly states the scoring tiers, and noul clarifies the conditions to be validated. The model receives not only the material but also the judgment rules; If candidates are missing or the thresholds are ambiguous, even if the format is complete, it may not support business actions.

　　The probability distribution is not an explanation with a different format. It shows how the model allocates judgments between options or levels to facilitate further processing. The official term for these probabilities is "calibrated," but the provided materials do not include calibration tests or results. To use probabilities for automatic release or risk interception, data from target tasks must be used to verify whether they match the actual correct situation.

## If you don't generate text, which step is skipped?

　　Ordinary chat output generates text step by step, and downstream programs read the answers. According to the official introduction, this model outputs structured decisions directly through a forward computation, without autoregressive text generation, and marks the output words as **output_tokens = 0**. Words are segments used by the model when processing text; The key point here is that response fragments are no longer generated individually.

![Official Reasoning Explanation](https://hyphentech.top/obsidian-assets/2026-12-07-official-67678eef7cdc/source-evidence-3-8a3d69c4.webp)

　　This route eliminates the parsing step of free-text answers, but does not mean the entire task is free of calculation. Input still needs to be processed by the model, and images and videos must also be understood. **Zero output words does not mean zero operating costs**, nor is it a promise of a free API. The official materials do not provide service prices that can be calculated based on this, nor do they provide specific latency or throughput results, so architecture features cannot be converted into speed increases for now.

　　If the bottleneck is indeed in "generating explanations and extracting answers," this design is worth candidates; If the task requires open-ended analysis, detailed reasons, or long text generation, you shouldn't choose it based solely on low-latency positioning. You can check [Official Capability Description](https://huggingface.co/tencent/WeMM-Decision-9B#key-capabilities) Compare output types to determine what the business actually needs.

## If the warehouse can be opened, what is the point of being accessible?

　　[Official model page](https://huggingface.co/tencent/WeMM-Decision-9B) Can be viewed publicly, but file access is conditional: the page requires login, agreeing to relevant conditions, and sharing Hugging Face information before accessing model content. The official description states that the package contains weights, runtime modules, a standalone command line, and HTTP tools, supporting offline or online deployment; Actual file access must be completed first.

![Model Access Conditions](https://hyphentech.top/obsidian-assets/2026-12-07-official-67678eef7cdc/source-evidence-4-d3e18ec8.webp)

　　The official table labels this version as Dense 9B, with a weight of about **16.8 GB** and recommended video memory of **≥ 24 GB**. The environment requirements list Python 3.10+, NVIDIA GPU, and testing on Python 3.12 and CUDA 12.x. Weight File size and runtime video memory are different metrics; you can't judge a device just by how much files can be stored on the disk.

![Official deployment requirements](https://hyphentech.top/obsidian-assets/2026-12-07-official-67678eef7cdc/source-evidence-5-3ddf80f8.png)

　　This set of requirements cannot be directly extrapolated to Mac or other inference frameworks that already adapt. When preparing to connect, you also need to separately review file access conditions, licenses, runtime, and hardware requirements. The official text does not specify specific license terms; actual terms should be reviewed before commercial use; The official Python example also enables trust_remote_code=True, meaning code provided by the repository will be executed during loading, so code and dependencies need to be checked first.

　　The page also indicates that no Inference Provider has deployed this model. If you want to experience it with the managed interface first, you can't treat the model page as a ready-made service entry; If you want to deploy yourself, you can obtain the model files, prepare dependencies, and run the official verification and demonstration from the model directory.

```bash
bash inference/quickstart.sh
python3 inference/run_infer.py --demo
```

![Official Verification Portal](https://hyphentech.top/obsidian-assets/2026-12-07-official-67678eef7cdc/source-evidence-6-0abdff6a.png)

　　These two commands come from [Official Quick Start Explanation](https://huggingface.co/tencent/WeMM-Decision-9B#quickstart) and are not the complete installation process. The official team also provides [Inference Explanation entry entry](https://huggingface.co/tencent/WeMM-Decision-9B/blob/main/inference/README.md) for further review of batch processing, HTTP services, and runtime configuration. After the demonstration runs, acceptance should return to the real task: whether candidates can cover the business, whether the scoring criteria can distinguish results, what actions incorrect judgments trigger, and whether actual response times meet process requirements. For release, review, or repair operations, manual review and rollback should be reserved for now.

　　WeMM-Decision-9B demonstrates a more specialized division of labor: judgments under clear rules are directly handed over to the program. Whether it is worth integrating depends on whether the real task can be expressed in these output forms, and whether the quality and response time of the judgments after deployment can pass.

## Official information

- [Tencent Hun Yuan Official Release](https://huggingface.co/tencent/WeMM-Decision-9B)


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
