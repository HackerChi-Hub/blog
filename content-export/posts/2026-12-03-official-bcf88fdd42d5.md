---
title: "机器人模型能直接用吗？腾讯混元双臂权重的接入门槛"
slug: "2026-12-03-official-bcf88fdd42d5"
status: "published"
date: "2026-12-03"
updated: "2026-12-03"
summary: "机器人模型能直接用吗？腾讯混元双臂权重的接入门槛"
categories: ["技术分享"]
tags: ["AI", "新锐模型"]
collection: "新锐模型"
cover: "/obsidian-assets/2026-12-03-official-bcf88fdd42d5/wordmark-wide-98180dd558b8.jpg"
legacy_paths: []
review_status: "pending"
cover_status: "generated_user_authorized"
source_event_id: "bcf88fdd42d53485c379b524"
article_type: "model"
model_name: "Hy-Embodied-Apexio-1.0-m-hy05-RoboTwin"
model_category: "AI大模型"
model_stage: "官方发布"
model_url: "https://huggingface.co/tencent/Hy-Embodied-Apexio-1.0-m-hy05-RoboTwin"
cover_pipeline: "programmatic-wordmark-v1"
---

　　拿到机器人模型权重，离机械臂真正照着指令干活，还有多远？腾讯混元的这份模型说明给出了具体落点：Hy-Embodied-Apexio-1.0-m-hy05-RoboTwin 面向 RoboTwin 2.0 的双臂任务，官方标注已可提供服务，同时列出了权重、配置和客户端调用方式。**接下来要对齐的，是机器人观测、动作接口和依赖授权。**

## 权重已有明确入口，目标是双臂任务

　　这款模型是 Apexio 系列的 m 档版本，使用 HY-Embodied-0.5 作为认知模块，并在 RoboTwin 2.0 的 aloha-agilex、50 项任务上做了后训练。官方写明，它在双臂关节空间工作：输出面向关节动作，而不是给聊天窗口生成一段操作建议。

![官方模型说明](/obsidian-assets/2026-12-03-official-bcf88fdd42d5/source-evidence-1-6ad4c795.webp)

　　截至2026年12月3日，官方模型页已经列出 checkpoint_step_20000.safetensors 权重文件，以及运行配置、归一化统计文件和认知模块处理器。需要获取资源，可以从[官方模型页](https://huggingface.co/tencent/Hy-Embodied-Apexio-1.0-m-hy05-RoboTwin)查看文件说明；这不是一份只承诺未来开放权重的预告。

![官方文件说明](/obsidian-assets/2026-12-03-official-bcf88fdd42d5/source-evidence-2-5bc2eb4c.webp)

　　如果目标是研究这套双臂任务接口，官方已经给出了接入起点。如果目标是让另一种机器人直接上手，型号、相机和关节定义就需要另行适配。**开放了模型文件，不等于任意机械臂都能直接接上。**

## 模型接收现场观测，返回关节目标

　　官方把核心称为 PerAction，包含感知、动作和预测专家，参数量为 3.26B，也就是32.6亿。配套的 HY-Embodied-0.5 认知模块标注总参数 4B、激活参数 2.2B，分别是40亿和22亿。总参数是模块拥有的参数规模，激活参数描述实际参与计算的部分；它们都不是安装包大小，也不能直接换算成整套服务需要多少内存。

　　更影响使用选择的是输入和输出。官方客户端示例同时发送文字指令、14 维关节状态，以及头部、左腕、右腕相机的图像；返回的是 15 × 14 的原始关节目标值。文字负责说明要做什么，现场图像和关节状态负责告诉模型机器人现在处于什么位置，输出再交给后续执行链路。

![官方接口示例](/obsidian-assets/2026-12-03-official-bcf88fdd42d5/source-evidence-3-d622d548.webp)

　　因此，接入不能只验收“文字请求有回复”。应先检查服务握手返回的布局、相机和图像尺寸，再确认观测能够按约定送入、关节目标能够按对应格式取回。官方给出的[模型使用说明](https://huggingface.co/tencent/Hy-Embodied-Apexio-1.0-m-hy05-RoboTwin#usage)适合作为接口检查起点；真正完成任务，还需要把这些动作放回目标环境里验证。

## 接入先过视觉授权，再对齐数据

　　安装入口位于[官方代码仓库](https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0)，模型页要求安装 apexio-peraction，并特别说明：DINOv3 视觉编码器来自受访问控制的仓库，需要使用已获 Meta 授权的账号登录。**拿到主模型文件后，视觉依赖仍有单独的访问条件。**准备部署时，先确认这项权限，再安排环境安装。

![视觉依赖授权](/obsidian-assets/2026-12-03-official-bcf88fdd42d5/source-evidence-4-c8429f50.webp)

　　动作数值也有配套规则。模型附带的 normalization_stats.safetensors 保存 RoboTwin 训练数据的统计量，服务端据此处理输入状态和输出动作，所以客户端发送、接收的是原始关节值。如果换数据做后训练，官方要求重新生成统计量；不能只替换训练数据，却继续沿用原来的数值处理条件。

![动作数值处理](/obsidian-assets/2026-12-03-official-bcf88fdd42d5/source-evidence-5-5acd07a8.webp)

　　官方给出的 RoboTwin 2.0 评测设置通过 XPolicyLab 和仓库适配器运行，并列出了去噪、重规划、编译与权重精度设置。想复现对应流程，应从[官方列出的 RoboTwin 适配目录](https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0/tree/main/examples/benchmarks/robotwin)继续查看。模型页这一节没有给出任务成功率，不能把“提供了评测接法”当成“已经证明任务表现”。

## 许可不只一层，部署仍需单独验收

　　官方模型页标注 Apache-2.0，同时说明权重派生自 DINOv3，适用其许可；认知模块派生自 HY-Embodied-0.5，也受腾讯 HY 社区许可约束。页面还写明，腾讯 HY 社区许可不适用于欧盟、英国和韩国。计划用于具体项目时，需要沿[官方许可说明](https://huggingface.co/tencent/Hy-Embodied-Apexio-1.0-m-hy05-RoboTwin#license)分别查看相关条款，不能只看 Apache-2.0 标签就作使用决定。

![官方许可说明](/obsidian-assets/2026-12-03-official-bcf88fdd42d5/source-evidence-6-51f22529.webp)

　　对已有对应环境的开发者，下一步是确认依赖权限、核对观测与动作格式，再按官方适配流程检查闭环结果。对想用普通电脑体验机器人的读者，模型页没有给出消费级设备的最低配置或部署成本，现阶段不适合据此购买硬件，也不能承诺某台电脑能流畅运行。

　　这次资源开放的实际价值，是把双臂任务模型的权重、数据处理和服务接口摆到了同一条接入路径上。能否用到自己的机器人上，最终取决于这些接口和条件能否对齐，并在目标环境中完成任务。

## 官方资料

- [腾讯混元 官方发布说明](https://huggingface.co/tencent/Hy-Embodied-Apexio-1.0-m-hy05-RoboTwin)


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
