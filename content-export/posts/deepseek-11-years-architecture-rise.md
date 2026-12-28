---
title: 把大模型训练成本干掉9成：从幻方萤火到V4拆透DeepSeek十一年
slug: deepseek-11-years-architecture-rise
status: published
released_from_schedule_at: "2026-12-28T17:10:02+08:00"
linked_video_dir: "01_已发布与已定时/DeepSeek发展之路-20261222"
title_approved: true
publish_at: "2026-12-28T17:30:00+08:00"
article_type: article
date: 2026-12-25
updated: 2026-12-25
summary: 从 2015 量化机房攒出万卡萤火超算、MLA 砍掉 93.3% 缓存、手写 PTX 汇编、开源周晒 545% 利润率，拆到 2026 百万上下文 V4 与昇腾 950DT 异构联训的十一年工程暗线。
categories:
  - 学习思考
tags:
  - AI
  - 热点速递
cover: /obsidian-assets/deepseek-11-years-architecture-rise/cover-d471da2837.jpg
brand_slogan: 让AI成为你的超能力
legacy_paths: []
---

> [!abstract]
> 2025 年初一夜震掉英伟达 5930 亿美元市值绝非天降神兵——翻开从 SC24 萤火超算、MLA、手写 PTX 汇编、五天开源周到 2026 年底昇腾 950DT 异构联训的全部原始论文，看清一条走了十一年的长期主义暗线。
> 黑粉科技 · 架构史与产业深挖 · 2026-12-25

　　2025 年 1 月 27 日那个周一，华尔街开盘直接被一家杭州团队砸懵了：开源助手 **DeepSeek** 把 ChatGPT 挤下美区苹果应用商店免费榜第一，同一天英伟达股价暴跌近 **17%**、单日市值蒸发 **`5,930` 亿美元**。媒体最爱把这一幕写成“神秘黑马一夜逆袭”；但只要你顺着它的论文和 GitHub 生产源码往回翻就会发现，**世上哪有什么横空出世，这分明是一条从 2015 年量化机房开始、整整埋头拱了十一年的重装工程暗线。**

## 一、同行赚钱买楼，它拿利润攒出万卡“萤火”：PCIe 显卡跑出 DGX 八成性能

　　把时间拨回 2015 年梁文锋与浙大同学创立幻方量化：2017 年底全仓策略实现 AI 化后，别家赚钱忙着买写字楼分红，幻方却把利润源源不断砸进了算力机房——2019 年搭萤火一号，2021 年赶在高端芯片禁令收紧前铺出了上万张 A100 规模的**萤火二号超算**。

　　更见硬功底的是他们在超算顶会 `SC24` 公开的《萤火 AI-HPC》架构论文：**不买天价 DGX 整机，硬是用普通服务器插 PCIe 版 A100 配合自研通信与拓扑调度，跑出了 DGX 整机 `80%` 的集群性能，总功耗反而砍到了 `60%` 以下。**正是这副不靠风投脸色、不被短期变现绑架的机房家底，托起了 2023 年独立切出的 DeepSeek。

![firefly_hpc](/obsidian-assets/deepseek-11-years-architecture-rise/image-firefly-hpc-592d01d594.webp)

## 二、2024 三把算法手术刀与 PTX 汇编极限压榨：在受限显卡上打穿一折地板价

　　2024 年硅谷巨头忙着比谁堆的卡多，DeepSeek 却连续挥出三把数学手术刀，刀刀砍在显存与计算浪费的大动脉上：

![moe_arch](/obsidian-assets/deepseek-11-years-architecture-rise/image-moe-arch-e5ef38e23f.webp)

![v2_mla](/obsidian-assets/deepseek-11-years-architecture-rise/image-v2-mla-ae9047944f.webp)

- **第一刀 `DeepSeekMoE`（2024.01）**：把专家切细成 64 个路由专家加 2 个常驻共享专家，16.4B 模型每词只叫醒 2.8B，用 7B 稠密模型 **40% 的计算量**打出同级精度。
- **第二刀 `GRPO` 强化学习（2024.02）**：做数学强化学习不再额外养一颗吃双倍显存的同体量评委模型，直接让模型对同一题答一组解、组内互相打分算基线——这颗种子一年后直接在 R1 上引爆全球。
- **第三刀 `MLA` 多头潜在注意力（2024.05 `DeepSeek-V2`）**：把推理最吃显存的上下文 KV 缓存压进极窄的低秩潜空间，**KV 缓存当场暴降 `93.3%`、最大吞吐飙升 `5.76` 倍**！物理成本一打穿，V2 直接亮出**每百万词元 1 元人民币**（不到当年 GPT-4 的 1%），一周内逼得国内所有大厂集体杀价最高直降 97%。

![v3_cost](/obsidian-assets/deepseek-11-years-architecture-rise/image-v3-cost-277a01d9fd.webp)

![grpo_alg](/obsidian-assets/deepseek-11-years-architecture-rise/image-grpo-alg-6678932886.webp)

　　到了 2024 年 12 月 26 日 `671B` 的 **DeepSeek-V3** 亮出那张震动全球的 **278.8 万 H800 卡时（折算 `557.6 万美元`）**训练表时，系统层面的狠活才彻底显形：面对出口管制把 H800 卡间互联带宽砍到 `400 GB/s`，工程师直接绕过常规 CUDA 封装**手写底层 `PTX` 汇编指令**，把芯片上 132 个流处理器硬划出 **20 个专职跑跨卡压缩通信**，再配自研双向流水线 `DualPipe` 把计算与搬运严丝合缝叠在一起，硬把受限硅片榨出了满血吞吐。

## 三、从 R1 开源掀桌到“五天开源周”晒 545% 利润率：把底牌摊在阳光下

　　2025 年 1 月 20 日 **DeepSeek-R1** 用纯强化学习 `R1-Zero` 证明了大模型不靠人类手把手喂题解，也能在试错中自发涌现“等一下，重新验算”的反思顿悟，正式版在 `AIME 2024` 考出 **79.8 分**、`MATH-500` 干到 **97.3 分**追平闭源 o1，反手以 **MIT 协议**连同 1.5B～70B 六颗蒸馏小钢炮全量白送。更让全世界系统工程师服气的是 2 月 24 日开启的**五天开源周**：`FlashMLA`（解码带宽拉满 `3000 GB/s`）、含内联 PTX 的 `DeepEP`、仅约 300 行核心逻辑跑出 `1350+ TFLOPS` 的 `DeepGEMM`、`DualPipe` 与聚合读速 **`6.6 TB/s`** 的 `3FS` 文件系统一天发一个线上生产真库；第六天顺手晒出线上单节点账单——**理论成本利润率高达 `545%`**，当场击碎了“赔本赚吆喝”的质疑。

![fs_3fs](/obsidian-assets/deepseek-11-years-architecture-rise/image-fs-3fs-ff503a6f70.webp)

![day6_profit](/obsidian-assets/deepseek-11-years-architecture-rise/image-day6-profit-c1accad9d7.png)

## 四、2026 百万上下文只占一成缓存，以及 GPU + 昇腾 950DT 异构联训破局

　　登顶后的 2025～2026 年，这条架构进化链一步没停：从 `V3.1` 快慢思考合一、`V3.2-Exp` 闪电索引稀疏注意力 `DSA`、`DeepSeekMath-V2` 三方互审拿下 `Putnam` **118/120 分**，一路推到 **2026 年 4 月 `DeepSeek-V4` 冲破 100 万上下文**（1.6 万亿总参 / 49B 激活，靠 `CSA + HCA` 把百万窗口计算量压到 V3.2 的 **27%**、KV 缓存压到仅剩 **10%**）。9 月的 `V4.1-Flash` 更打破十年对称解码器定式，用 552B 非对称因果编解码结构（预填充仅激活 8B、解码激活 16B）把全局 KV 缓存压到惊人的**每词约 `890 字节`**。

![v4_eff](/obsidian-assets/deepseek-11-years-architecture-rise/image-v4-eff-3479b542d0.webp)

　　而就在 **2026 年 12 月 14 日**刚上线的 [DeepSeek-V4.1-Flash-1214 官方发布模型](https://huggingface.co/deepseek-ai) 里，两张新牌已经指向了下一个十年：一是原生并行工具调用与真实电脑操控（`Terminal-Bench 4.1` 跃至 **61.1**，自己动手操控 Blender 建房间、切 Photoshop 排版海报）；二是官方技术说明中明确披露——**该版本由英伟达 GPU 与国产华为昇腾 950DT 在同一超大规模训练流水线上联合训练完成**，正式捅破了异构国产算力协同训前沿主力的窗户纸。

　　回看斯坦福 AI 指数（中美顶尖模型 MMLU 分差一年内从 `17.5` 个百分点抹平到 `0.3`）与 Hugging Face 22 亿次下载榜单（中国开源新模型下载份额以 **`17.1%`** 反超美国的 `15.8%`，DeepSeek 一家独占 **`9.6%`**），最提气的从来不是一句口号，而是中国工程师把论文、权重、底层汇编和生产系统大大方方摊在全人类桌面上——当数学极限、系统工程与开源精神拧成真正的长期主义，后来者一样能亲手改写牌桌的规则。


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
