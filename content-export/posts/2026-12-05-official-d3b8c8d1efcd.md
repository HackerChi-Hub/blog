---
title: "腾讯机器人模型开放权重，下载后就能干活吗？"
slug: "2026-12-05-official-d3b8c8d1efcd"
status: "published"
date: "2026-12-05"
updated: "2026-12-05"
summary: "腾讯机器人模型开放权重，下载后就能干活吗？"
categories: ["技术分享"]
tags: ["AI", "新锐模型"]
collection: "新锐模型"
cover: "/obsidian-assets/2026-12-05-official-d3b8c8d1efcd/wordmark-wide-d020c491f832.jpg"
legacy_paths: []
review_status: "pending"
cover_status: "generated_user_authorized"
source_event_id: "d3b8c8d1efcd9f4e94fedf7a"
article_type: "model"
model_name: "Hy-Embodied-Apexio-1.0-nano-umt5"
model_category: "AI大模型"
model_stage: "官方发布"
model_url: "https://huggingface.co/tencent/Hy-Embodied-Apexio-1.0-nano-umt5"
cover_pipeline: "programmatic-wordmark-v1"
---

　　机器人模型有了下载入口，离让自己的机器动起来还有多远？腾讯这款 Hy-Embodied-Apexio-1.0-nano-umt5 给出的路线很明确：先取得预训练权重，再适配目标机器人的身体，接着用它的演示数据做后训练。**开放的是训练起点，不是下载即用的机器人技能包。**

　　如果目标是给已有机器人训练动作，这个入口值得了解；如果只是想在电脑上安装一个能聊天、看图的助手，就不是同一种用途。官方把它定位为 Hy-Apexio 的预训练 PerAction 核心，并称其为仅使用文本认知模块的能力参照版本。

## 权重已经列出，动作还得适配自己的机器

　　[官方模型页](https://huggingface.co/tencent/Hy-Embodied-Apexio-1.0-nano-umt5)列出了 model.safetensors 权重、模型配置，以及裁剪后的 UMT5 编码器、分词器等文件，还提供了下载和加载示例。这已经不是一句未来开放的预告；但文件能否在你的环境中完整下载、加载和训练，仍要实际执行才能验收。

　　关键在权重学的是什么。官方说明，它从头训练于各预训练机器人共用的 **100 维全身状态与动作空间**，随后再裁切适配目标机器人的身体。可以把它理解为先采用一套共同的身体描述，再对接具体机器的关节与动作定义。共同描述不等于每台机器拥有相同结构，模型能加载，也不等于已经接好了目标机器的控制接口。

![官方模型定位](/obsidian-assets/2026-12-05-official-d3b8c8d1efcd/source-evidence-1-c1ce6903.webp)

## 参数小、延迟短，为什么仍不能直接选设备？

　　官方架构说明给出的 PerAction 核心参数量是 **0.47B，也就是 4.7 亿**。认知部分另列为裁剪词表后的 UMT5-small 编码器，参数量为 35M，也就是 3500 万。前一个数字描述的是动作核心，不能拿来当整套系统的全部参数，更不能直接换成某台电脑的内存门槛。

　　这款 nano-umt5 的认知编码器保持冻结，目标词元缓存在控制循环之外。这里的词元可以理解为指令经过编码后供模型使用的表示：指令先处理成目标信息，不在控制循环里反复运行这部分编码。**仅使用文本认知模块，也不等于整个机器人系统只接收文本。**官方同时说明，其视觉编码器使用 DINOv3。

![官方架构说明](/obsidian-assets/2026-12-05-official-d3b8c8d1efcd/source-evidence-2-53c9f184.webp)

　　模型家族表为这款模型列出的动作延迟是 **7.8 ms**。这是官方列出的成绩，所给说明没有交代对应测试硬件与完整测量条件，不能当成你的机器人从接收指令到完成动作的总耗时。官方加载示例指定 CUDA 设备与 BF16 数据类型，也没有据此给出普通笔记本或 Mac 的适配结论。选设备前，先确认目标运行环境和训练配置，比只盯着 nano 这个名字更有用。

![官方动作延迟](/obsidian-assets/2026-12-05-official-d3b8c8d1efcd/source-evidence-3-23519567.webp)

## 真正的接入工作，在下载之后

　　官方路线不是把文件放进目录就结束。它要求从项目安装 apexio-peraction，将预训练权重按目标机体初始化，再使用目标机器人的 LeRobot v3 演示数据做后训练。演示数据提供的是这台机器实际该怎么动作的样本；缺少这一环，就还没有走完官方给出的适配路径。

- 先核对环境与访问权限：官方要求安装项目训练组件；DINOv3 仓库有访问门槛，需要使用已获 Meta 授权的账号登录。
- 再核对机体定义：初始化命令通过 embodiment 指定已打包的机体名称，或自己的机体配置，将通用投影适配到目标机器人。
- 随后准备演示数据与训练配置：官方示例包含数据目录、归一化统计文件和初始化权重路径，不能只准备模型文件。
- 按自己的机器人选择路线：模型页展示的是 RoboTwin 2.0 示例，自有机器人的后训练入口另指向项目文档。

![依赖访问条件](/obsidian-assets/2026-12-05-official-d3b8c8d1efcd/source-evidence-4-7f38e667.webp)

　　具体操作可以从[官方项目入口](https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0)和[后训练文档入口](https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0/blob/main/docs/agent/post_train.md)继续。验收也应顺着这条路线往下走：文件下载完整、模型成功加载、机体初始化成功、训练数据能够读取，然后才是后训练结果与目标任务的动作表现。**前面的步骤通过，不替代后面的任务验收。**

![官方后训练流程](/obsidian-assets/2026-12-05-official-d3b8c8d1efcd/source-evidence-5-ea63f8a0.webp)

## 能下载，不等于只有一份许可要看

　　许可部分尤其容易看漏。模型页写明，这款模型按 Apache-2.0 发布；但紧接着又说明，由于使用 DINOv3 视觉编码器，相关权重也适用 Meta 的 DINOv3 许可。它的认知模块 UMT5-small 则列为 Apache-2.0。**不能只看一个 Apache-2.0 标签，就替整个依赖链作出使用授权判断。**

![官方许可说明](/obsidian-assets/2026-12-05-official-d3b8c8d1efcd/source-evidence-6-bb0824da.png)

　　准备接入具体项目时，应分别查看[模型许可入口](https://huggingface.co/tencent/Hy-Embodied-Apexio-1.0-nano-umt5/tree/main/LICENSE)与[官方指向的 DINOv3 许可](https://ai.meta.com/resources/models-and-libraries/dinov3-license/)，按实际用途核对条件。文件开放、依赖获准访问、运行环境可用、机器人任务完成，是需要分别解决的事情，任何一项都不能被下载按钮代替。

　　这款模型提供的是机器人动作训练的起点：有权重，也有适配与后训练路线。真正决定它能否派上用场的，是目标机器人的配置、演示数据和任务结果，而不只是模型名字里的“小”。

## 官方资料

- [腾讯混元 官方发布说明](https://huggingface.co/tencent/Hy-Embodied-Apexio-1.0-nano-umt5)


---

## 🧰 我做的工具

这些工具都由我持续维护，macOS / Windows / Linux 免费下载；版本更新与已知边界以官方发行页为准。

> [!info] 黑粉盒子 HyphenBox
> **状态：** 正式迭代
>
> 免费大模型 API 雷达与本地统一路由：持续复测可用性，统一本地接口，密钥只存本机。
>
> [下载与更新：黑粉盒子 HyphenBox](https://github.com/HackerChi-Hub/hyphenbox-release/releases)

> [!info] 方寸智匣 LocalBrain
> **状态：** 正式迭代
>
> 本地 AI 工作台与多模态 MCP 工具箱：本地大模型、语音转写、配音、生图、视频与桌面操控一站接入。
>
> [下载与更新：方寸智匣 LocalBrain](https://github.com/HackerChi-Hub/localbrain-releases/releases)

---

> [!quote] 黑粉科技
> **让AI成为你的超能力**
> 本地部署 · 免费白嫖 · 安全与底层原理 · 自制软件
> [黑粉科技](https://hyphentech.top)
