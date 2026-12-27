---
title: "Can robot models be used directly? Tencent Hunyuan's dual-arm weighting access threshold"
slug: 2026-12-03-official-bcf88fdd42d5-en
status: published
lang: en
translation_of: 2026-12-03-official-bcf88fdd42d5
translation_source: machine
source_sha256: 3cbbf13f74ca91e2
date: 2026-12-03
updated: 2026-12-03
summary: "Can robot models be used directly? Tencent Hunyuan's dual-arm weighting access threshold"
categories:
  - Tech
tags:
  - AI
  - Frontier models
cover: "/obsidian-assets/2026-12-03-official-bcf88fdd42d5-en/wordmark-wide-en-cf810aeb81b0.jpg"
brand_slogan: 
legacy_paths: []
article_type: "model"
cover_status: "generated_user_authorized"
model_name: "Hy-Embodied-Apexio-1.0-m-hy05-RoboTwin"
model_category: "AI大模型"
model_stage: "官方发布"
model_url: "https://huggingface.co/tencent/Hy-Embodied-Apexio-1.0-m-hy05-RoboTwin"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/2026-12-03-official-bcf88fdd42d5/) is authoritative.

　　Getting robot model weights—how far is it from the robotic arm actually following commands? Tencent Hunyuan's model description provides specific points: Hy-Embodied-Apexio-1.0-m-hy05-RoboTwin is a dual-arm task for RoboTwin 2.0. The official label states that the service is available, listing weights, configurations, and client call methods. **Next, align with robot observation, action interfaces, and dependency authorization. **

## The weighting has a clear entry point, and the goal is to achieve dual-arm tasks

　　This model is the m-level version of the Apexio series, using HY-Embodied-0.5 as the cognitive module and post-trained on RoboTwin 2.0's aloha-agilex with 50 tasks. The official statement states that it operates in joint space of both arms: it outputs joint movements rather than generating a suggestion for the chat window.

![Official Model Description](https://hyphentech.top/obsidian-assets/2026-12-03-official-bcf88fdd42d5/source-evidence-1-6ad4c795.webp)

　　As of December 3, 2026, the official model page lists the checkpoint_step_20000.safetensors weight file, as well as runtime configuration, normalization statistics, and cognitive module processors. To obtain resources, you can view the documentation from [Official Model Page](https://huggingface.co/tencent/Hy-Embodied-Apexio-1.0-m-hy05-RoboTwin); This is not a preview that only promises future open weights.

![Official Document Description](https://hyphentech.top/obsidian-assets/2026-12-03-official-bcf88fdd42d5/source-evidence-2-5bc2eb4c.webp)

　　If the goal is to research this dual-arm task interface, the official entry point has already been given. If the goal is to let another robot get hands-on directly, the model, camera, and joint definitions need to be adapted separately. **Opening the model file does not mean any robotic arm can connect directly. **

## The model receives on-site observations and returns to the joint target

　　The official core is called PerAction, which includes perception, action, and prediction experts, with 326 billion parameters, or 3.26 billion. The supporting HY-Embodied-0.5 cognitive module lists total parameters of 4 billion and activation parameters of 2.2 billion, respectively, with 4 billion and 2.2 billion parameters. The total parameters represent the scale of parameters owned by the module, while activation parameters describe the parts actually involved in computation; none of these are the size of installation packages, nor can they be directly converted into how much memory the entire service requires.

　　What influences usage choices more are input and output. The official client example simultaneously sends text commands, 14-dimensional joint states, and images of the head, left wrist, and right wrist cameras; Returns the original joint target values of 15 × 14. The text explains what to do, the live images and joint states tell the model robot its current position, and the output is passed on to subsequent execution links.

![Official Interface Example](https://hyphentech.top/obsidian-assets/2026-12-03-official-bcf88fdd42d5/source-evidence-3-d622d548.webp)

　　Therefore, access cannot be just accepted as "text requests with a response." First, check the layout, camera, and image dimensions of the service handshake return, then confirm that observations can be sent in as agreed and that the joint target can be retrieved in the corresponding format. The official [model usage instructions](https://huggingface.co/tencent/Hy-Embodied-Apexio-1.0-m-hy05-RoboTwin#usage) are suitable as a starting point for interface checks; To truly complete the task, these actions must be returned to the target environment for verification.

## Access first passes visual authorization, then aligns data

　　The installation entry is located at [Official Code Repository](https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0). The model page requires installing apexio-peraction, with a special note: DINOv3 vision encoder comes from an access-controlled repository and requires login with a Meta-authorized account. **After obtaining the main model file, visual dependencies still have separate access conditions. **When preparing for deployment, confirm this permission before arranging environment installation.

![Visual Dependency Authorization](https://hyphentech.top/obsidian-assets/2026-12-03-official-bcf88fdd42d5/source-evidence-4-c8429f50.webp)

　　Action values also have matching rules. The model's included normalization_stats.safetensors store statistics from RoboTwin training data, which the server processes input and output actions, so the client sends and receives the original joint values. If the data is replaced for training, the official requires the statistics to be regenerated; You cannot just replace the training data while continuing to use the original numerical processing conditions.

![Action Numerical Processing](https://hyphentech.top/obsidian-assets/2026-12-03-official-bcf88fdd42d5/source-evidence-5-5acd07a8.webp)

　　The official RoboTwin 2.0 review settings run through XPolicyLab and the warehouse adapter, listing denoising, re-planning, compilation, and weight precision settings. To reproduce the corresponding workflow, you should start from [Officially listed RoboTwin adaptation catalog](https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0/tree/main/examples/benchmarks/robotwin) Continue to check. This section on the model page does not provide task success rates, so "providing evaluation and connection methods" cannot be taken as "task performance has been proven."

## Licensing is not limited to just one layer; deployment still requires separate acceptance

　　The official model page labels Apache-2.0 and states that the weight is derived from DINOv3 and is subject to its license; The cognitive module is derived from HY-Embodied-0.5 and is also subject to the Tencent HY Community License. The page also states that the Tencent HY Community License does not apply to the EU, UK, or South Korea. When planning to use it for specific projects, it is necessary to review the relevant terms according to [Official License Instructions](https://huggingface.co/tencent/Hy-Embodied-Apexio-1.0-m-hy05-RoboTwin#license), and not to rely solely on the Apache-2.0 label to make usage decisions.

![Official License Instructions](https://hyphentech.top/obsidian-assets/2026-12-03-official-bcf88fdd42d5/source-evidence-6-51f22529.webp)

　　For developers with existing environments, the next step is to confirm dependency permissions, verify observations and action formats, and then check the closed-loop results according to the official adaptation process. For readers who want to experience robots on a regular computer, the model page does not specify minimum configuration or deployment costs for consumer-grade devices, so it is not suitable to purchase hardware based on this at this stage, nor can it guarantee smooth operation of any computer.

　　The real value of this resource opening is to place the weights, data processing, and service interfaces of the dual-arm task model on the same access path. Whether it can be used in one's own robot ultimately depends on whether these interfaces and conditions can be aligned and tasks completed in the target environment.

## Official information

- [Tencent Hun Yuan Official Release](https://huggingface.co/tencent/Hy-Embodied-Apexio-1.0-m-hy05-RoboTwin)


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
