---
title: "Tencent Robot Model Opens Weights—Can You Start Working After Downloading?"
slug: 2026-12-05-official-d3b8c8d1efcd-en
status: published
lang: en
translation_of: 2026-12-05-official-d3b8c8d1efcd
translation_source: machine
source_sha256: 40c8e807cb55c4d8
date: 2026-12-05
updated: 2026-12-06
summary: "Tencent Robot Model Opens Weights—Can You Start Working After Downloading?"
categories:
  - Tech
tags:
  - AI
  - Frontier models
cover: "/obsidian-assets/2026-12-05-official-d3b8c8d1efcd-en/wordmark-wide-en-28f627458293.jpg"
brand_slogan: 
legacy_paths: []
article_type: "model"
cover_status: "generated_user_authorized"
model_name: "Hy-Embodied-Apexio-1.0-nano-umt5"
model_category: "AI大模型"
model_stage: "官方发布"
model_url: "https://huggingface.co/tencent/Hy-Embodied-Apexio-1.0-nano-umt5"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/2026-12-05-official-d3b8c8d1efcd/) is authoritative.

　　With a download portal for robot models, how far are we from getting our machines moving? Tencent's Hy-Embodied-Apexio-1.0-nano-umt5 provides a clear path: first obtain pre-training weights, then adapt it to the target robot's body, and finally use its demo data for post-training. **Open is the training starting point, not a download-ready robot skill pack. **

　　If the goal is to train actions for existing robots, this entry point is worth understanding; If you just want to install an assistant on your computer that can chat and view images, then it's not the same purpose. Officially positioned as Hy-Apexio's pre-trained PerAction core, it is called a reference version that uses only text recognition modules.

## The weights are listed, and the actions must be adapted to the machine

　　[Official Model Page](https://huggingface.co/tencent/Hy-Embodied-Apexio-1.0-nano-umt5) lists the weights of model.safetensors, model configurations, and the trimmed UMT5 encoder, tokenizer, and other files, along with download and loading examples. This is no longer just a preview of future openness; But whether the files can be fully downloaded, loaded, and trained in your environment still requires actual execution to be accepted.

　　The key lies in what the weights are learning. The official explanation states that it is trained from scratch on the **100-dimensional full-body states and motion spaces** shared by all pretrained robots, then trimmed to fit the target robot's body. It can be understood as first adopting a common body description, then connecting it to the specific machine's joints and movement definitions. Common description does not mean every machine has the same structure or model loading, nor does it mean the target machine's control interface is already connected.

![Official Model Positioning](https://hyphentech.top/obsidian-assets/2026-12-05-official-d3b8c8d1efcd/source-evidence-1-c1ce6903.webp)

## With small parameters and low latency, why can't you just select the device directly?

　　The official architecture description lists the PerAction core parameter count as **0.47B, or 470 million**. The cognitive part lists the UMT5-small encoder after trimming the vocabulary, with 35M parameters, or 35 million. The first number describes the Action core, which cannot be used as all system parameters or directly replaced by a computer's memory threshold.

　　The nano-umt5's cognitive encoder remains frozen, with target tokens cached outside the control loop. Here, the word can be understood as the encoded instructions for the model: the instruction is first processed into target information and does not repeatedly run this part of the encoding in the control loop. **Using only the text recognition module does not mean the entire robot system only receives text. **The official statement also states that its vision encoder uses DINOv3.

![Official Architecture Explanation](https://hyphentech.top/obsidian-assets/2026-12-05-official-d3b8c8d1efcd/source-evidence-2-53c9f184.webp)

　　The model family table lists the action latency of **7.8 ms** for this model. This is the official result; the instructions do not specify the corresponding test hardware or full measurement conditions, so it cannot be considered the total time your robot takes from receiving instructions to completing the action. The official loading example specifies the CUDA device and BF16 data type, but does not provide a suitable conclusion for a regular laptop or Mac. Before selecting a device, confirm the target runtime environment and training configuration, which is more useful than focusing solely on the name nano.

![Official action delay](https://hyphentech.top/obsidian-assets/2026-12-05-official-d3b8c8d1efcd/source-evidence-3-23519567.webp)

## The real access work comes after downloading

　　The official approach isn't just to put the files into the directory. It requires installing apexio-peraction from the project, initializing the pretraining weights according to the target unit, and then using the target robot's LeRobot v3 demo data for post-training. The demo data provides a sample of how the machine should actually behave; Without this step, the official adaptation path is not complete.

- First, verify the environment and access permissions: the official requirement is to install the project training component; The DINOv3 repository has access thresholds and requires logging in with an account authorized by Meta.
- Re-verify the mech definition: the initialization command uses embodiment to specify the packaged mech name or your own mech configuration, and adapt the universal projection to the target robot.
- Next, prepare demonstration data and training configuration: the official example includes a data directory, normalized statistics files, and initialization weight paths, so you can't just prepare the model files.
- Choose a route based on your own robot: The model page shows a RoboTwin 2.0 example, and the post-training entry point for your own robot also points to the project documentation.

![Dependent Access Condition](https://hyphentech.top/obsidian-assets/2026-12-05-official-d3b8c8d1efcd/source-evidence-4-7f38e667.webp)

　　You can continue from [Official Project Entry](https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0) and [Post-Training Document Entry](https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0/blob/main/docs/agent/post_train.md). Acceptance should follow this route: file download complete, model successfully loaded, machine initialization successful, training data readable, and only then the post-training results and target task actions are performed. **The previous steps are completed and do not replace the acceptance of subsequent tasks. **

![Official Post-Training Process](https://hyphentech.top/obsidian-assets/2026-12-05-official-d3b8c8d1efcd/source-evidence-5-ea63f8a0.webp)

## Being able to download doesn't mean you only have one license to view

　　The licensing section is especially easy to overlook. The model page states that this model is released under Apache-2.0; but it then states that because it uses the DINOv3 visual encoder, the related weights also apply to Meta's DINOv3 license. Its cognitive module UMT5-small is listed as Apache-2.0. **You cannot judge usage authorization for the entire dependency chain just by looking at a single Apache-2.0 tag. **

![Official License Instructions](https://hyphentech.top/obsidian-assets/2026-12-05-official-d3b8c8d1efcd/source-evidence-6-bb0824da.png)

　　When preparing to connect specific projects, they should be checked separately [Model licensing entry](https://huggingface.co/tencent/Hy-Embodied-Apexio-1.0-nano-umt5/tree/main/LICENSE) and [Officially pointed to the DINOv3 license](https://ai.meta.com/resources/models-and-libraries/dinov3-license/) , verify conditions according to actual use. File openness, dependency access permitted, runtime environment availability, bot task completion are matters that need to be resolved separately; none of these can be replaced by the download button.

　　This model provides the starting point for robot action training: weighted and adaptive and post-training routes. What truly determines whether it can be useful is the target robot's configuration, demonstration data, and task results, not just the "small" in the model's name.

## Official information

- [Tencent Hun Yuan Official Release](https://huggingface.co/tencent/Hy-Embodied-Apexio-1.0-nano-umt5)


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
