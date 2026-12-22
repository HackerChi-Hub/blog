---
title: 10GB 跑 122 tok/s、37 秒修通三模块 Bug：面壁 MiniCPM5-15B-A2.5B 真机实测与选型边界
slug: minicpm5-15b-a2-5b-local-review
status: published
article_type: article
date: 2026-12-06
updated: 2026-12-06
summary: 面壁开源的 MiniCPM5-15B-A2.5B 仅激活 2.5B 参数、Q4_K_M 配 DSpark 共 9.98GB，在 M5 Pro 实测飙到 122.8 tok/s，37 秒五轮自动修通 3 个 Python 模块的 6 处单测报错；但硬刚 Qwen4 的单文件前端考题时却出现过度思考与重复声明语法崩溃。本文给出全部实测数据、四个部署暗坑与清晰选型分工。
brand_slogan: 让AI成为你的超能力
categories:
  - 模型评测
tags:
  - MiniCPM5
  - 本地部署
  - Apple Silicon
  - 模型评测
  - 方寸智匣
cover: /obsidian-assets/minicpm5-15b-a2-5b-local-review/cover.jpg
legacy_paths: []
---

> [!abstract]
> 端侧模型实测 · Apple M5 Pro 64GB（llama.cpp b12977）
> 不到 10GB 的小钢炮在多轮本地 Agent 修代码上又快又准，但单回合长前端直出直接撞墙：一篇看清它与 Qwen4-35B 的精确分工
> 黑粉科技 · 2026-12-06

　　面壁智能（OpenBMB）最新开源的 [MiniCPM5-15B-A2.5B](https://huggingface.co/openbmb/MiniCPM5-15B-A2.5B) 把端侧小模型的纸面参数拉到了一个很夸张的位置：总参数 150 亿、推理每次只激活 25 亿、原生长上下文 524K、Apache 2.0 协议开源，还专门针对多步智能体工具调用做了后训练。可在我拿到 Apple M5 Pro 64GB 真机上跑完完整一轮实测后发现，它绝不是一台全能水桶机——把它的主页场景和短板同时摊开，你才能决定这 10GB 硬盘空间到底值不值得留给它。

![MiniCPM5-15B-A2.5B 架构与纸面优势](/obsidian-assets/minicpm5-15b-a2-5b-local-review/frame-01.jpg)

## 一、底子与后训练：为什么 2.5B 激活能越级打榜？

　　从结构上看，MiniCPM5-15B-A2.5B 是专为端侧智能体设计的稀疏 MoE 模型：共 28 层，第 0 层为稠密层，后面 27 层全部采用 160 选 16 加 1 共享专家的路由结构（GQA 32Q/2KV），纯文本底座、不带原生视觉编码器。端侧内存优化上，官方给到的数据是：配合 LES 前瞻专家调度与预取路由训练，在 iPhone 18 Pro Max 不限内存可跑 52 tok/s，压进 3GB 内存依然能维持 30 tok/s。

　　它之所以能越级，核心在后训练配方：官方采用 UltraData 分层数据管理（合计 20 万亿级预训练与退火 + 600B 深度思考 SFT），随后用 **JustRL-II** 长视野强化学习训出 22 位专才教师，再通过多教师在线策略蒸馏（MOPD）融进单模型，将智能体均分较 SFT 基线再拉高 7.85 分。在官方 36 项对比基准中有 22 项 MoE 第一（SWE-Bench Verified 68.4、Terminal-Bench v2.1 50.2、CMO 2026 官方金牌 123/126）；不过官方自己也诚实标出了两处短板——指令遵循 IFBench（64.3）和长文本 LongBench v2（51.1）弱于 Qwen3.5/3.6 35B。

## 二、真机体积与速度扫频：千万别照抄官方 `n_max=7`

　　我在 M5 Pro 64GB 上通过 `llama.cpp b12977` 实测了官方 Q4_K_M 版本：主权重 **9.116 GB**，加上 **0.862 GB** 的 DSpark 投机草稿模型，整套体积只有 **9.978 GB**——不到同机 Qwen4-35B-A3B（32.80 GiB）的三分之一；裸跑峰值内存 9.48 GiB，挂上 DSpark 也仅 10.52 GiB，16GB 内存笔记本也能常驻不卡。

　　但在实测 DSpark 投机步长（`n_max`）时，我当场测出了第一个大坑：

| 运行配置（Q4_K_M） | 写码速度 | 思考数学速度 | 接收率 / 对比裸跑 |
| :--- | :--- | :--- | :--- |
| 裸跑无草稿 | 94.0 tok/s | 95.1 tok/s | 基准（短答 101.6 tok/s） |
| DSpark `n_max=2` | 95.3 tok/s | 94.9 tok/s | 几乎原地踏步 |
| **DSpark `n_max=4`（甜点）** | **117.4 tok/s** | **122.8 tok/s** | 接收率约 61%，提速 **+24.9% ~ +29.1%** |
| DSpark `n_max=7`（官方 README 默认） | — | **79.3 tok/s** | 接收率暴跌至 28.2%，反而**倒退 -16.6%** |

　　照抄官方示例的 `n_max=7` 在 Q4 思考模式下会严重拖慢速度，实际在 Apple Silicon 上 `n_max=4` 才是真正甜点。

![DSpark 投机解码参数扫频实测](/obsidian-assets/minicpm5-15b-a2-5b-local-review/frame-02.jpg)

## 三、主场实测 vs 跨界对照：神级多轮 Agent 与单文件前端翻车

　　摸清速度甜点后，我分三组任务做了实测对照：

　　**第一项（设计主场）：多轮本地代码智能体修 Bug。** 我搭了一个包含 3 个 Python 模块的小仓库（故意埋入 Decimal 账本原子回滚、最小堆字典序拓扑排序与环检测、RFC-4180 引号 CSV 解析共 6 处单元测试报错），挂载 `list_files` / `read_file` / `write_file` / `run_tests` 四个真实工具。结果 MiniCPM5 表现极稳：第 1 轮 0.42 秒列目录，第 2 轮 0.94 秒单次并行读完 4 个文件，第 3 轮以 **111.8 tok/s** 用 27 秒并行改写 3 个源码文件，第 4 轮自己跑完单元测试，9 个用例从 6 处报错一把全绿通过——全程 **37.34 秒、5 轮收工**，零工具格式泄漏。

　　**第二项（数学竞赛题）：有界严谨，开放题受限于预算。** 面对有界数论竞赛题（1 ≤ n ≤ 2026 且 `floor(sqrt(n))` 整除 `n`），在思考模式 + DSpark `n_max=4` 下仅用 **28.57 秒、109.68 tok/s** 一次给出分段证明并精准命中答案 `133`；换成更复杂的开放不定方程时，模型虽能独立推出关键恒等式 `(ab-1)(ak-1)=a^3+3a+1`，但在 16K 上限内耗尽词元没来得及收口。

　　**第三项（同题硬刚 Qwen4-35B）：零样本单文件前端压测翻车。** 我原封不动搬来两天前测试 Qwen4-35B 的两道单文件前端考题，不改一行代码：第一题《引力游乐场》在思考模式下连烧 10,000 到 24,370 词元、耗时七分钟全耗在思考链，正文 0 字节；强制将思考预算截断到 3072 后，它又在正文里重开 `<thinking>` 标签；干脆切到关闭思考的直出模式（`enable_thinking=false`），模型竟然把思考链写进了 JS `//` 双斜杠注释里自我拉扯十几行，写到 50.3 KB、打满 16K 还是截断未闭合。第二题 3D《机械臂工作站》中，思考模式直接在 Three.js 的 CDN 链接里泄露了预训练脱敏残留（把版本号的 `@` 替换成 `<邮箱>`）；切直出模式虽然 98.11 秒（97.8 tok/s）完整收尾 32.9 KB，但浏览器打开当场白屏——函数内部第 630 行与第 688 行重复声明了 `cosElbow`，触发 `SyntaxError` 崩溃。同一台机器上，32.8GB 的 Qwen4-35B 在这两道原题上分别拿到 94 分零报错开屏与 74 分完整 3D 渲染。

![多轮 Agent 37秒修Bug vs 前端直出对照](/obsidian-assets/minicpm5-15b-a2-5b-local-review/frame-03.jpg)

## 四、四个必看部署暗坑与方寸智匣适配

　　如果你打算自己拉取部署，下面四个实测踩出的坑必须提前避开：

1. **GGUF 未内嵌 `min_p=0`**：`llama.cpp` 默认 `min_p=0.05` 很容易把这颗小模型逼进复读死循环，启动时必须显式传入 `min_p=0`。
2. **LCO 量化版绑定魔改分支**：`Q3_gud-LCO` / `Q4_K_M-LCO` 无法直接跑在上游 `llama.cpp`，必须使用定制分支 `llama.cpp-omni`。
3. **官方 MLX 版暂未进稳定发版**：官方 9.22 GB MLX 权重依赖 `mlx-vlm` main 分支 PR `#2866`，常规 PyPI `0.8.2` 与 `mlx-lm 0.32.2` 目前直接加载会报错。
4. **引擎版本与 DSpark 自动化**：以上参数与分支约束，我已先修进开源桌面端 [方寸智匣 LocalBrain](https://github.com/HackerChi-Hub/localbrain-releases/releases) 的源码分支（自动锁定 `b12847+` 运行时、统一内存自动挂载 DSpark `n_max=4`、默认带入 `min_p=0` 双模式采样）。

![MiniCPM5 五维评分与选型矩阵](/obsidian-assets/minicpm5-15b-a2-5b-local-review/frame-04.jpg)

> [!quote] 我的判断
> 综合五维实测表现：**速度与体积 9.5、本地代码智能体 9.0、有界数学推理 8.8、单文件长前端直出 5.5、指令遵循与多模态 6.0（综合 8.2）**。16GB 内存笔记本想离线接终端跑多轮代码修复与工具自动化，MiniCPM5-15B-A2.5B 是 10GB 档最锋利的小钢炮；手头有 32GB 以上内存且需要本地读图、一次直出完整交互网页，直接选 Qwen4-35B-A3B 更省心。

## 主要查证来源

- [Hugging Face：openbmb/MiniCPM5-15B-A2.5B 官方仓库与基准表](https://huggingface.co/openbmb/MiniCPM5-15B-A2.5B)
- [GitHub：方寸智匣 LocalBrain 发行与版本库](https://github.com/HackerChi-Hub/localbrain-releases/releases)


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
