---
title: 32.8GB 权重靠 SSD 词表压进 21GB 内存：Qwen4-35B-A3B 本地实测、71 分看图与夹爪倒立隐患
slug: qwen4-35b-a3b-local-review
status: published
article_type: article
date: 2026-12-04
updated: 2026-12-04
summary: 阿里开源 Qwen4-35B-A3B 通过第 2 层外挂 20B SSD mmap 词表，在 M5 Pro 64GB 上把 32.80 GiB 权重压进 21.00 GiB 空载内存并跑到 100.7 tok/s。三道零样本直出考题中，物理仿真拿下 94 分、6 张高密度工程截图拿下 71/71 满分，但 3D 机械臂第 347 行暴露夹爪倒立 180° 隐患。本文给出全部实测数据与避坑清单。
brand_slogan: 让AI成为你的超能力
categories:
  - 模型评测
tags:
  - Qwen4
  - 本地部署
  - Apple Silicon
  - 模型评测
  - 方寸智匣
cover: /obsidian-assets/qwen4-35b-a3b-local-review/cover.jpg
legacy_paths: []
---

> [!abstract]
> 端侧全能模型实测 · Apple M5 Pro 64GB（mlx-serve 26.12.1）
> 21GB 空载内存、100 万原生上下文加原生视觉：三道零样本考题实测出它的绝对主场，也抓出普通 4-bit 量化悬崖与 3D 几何细节边界
> 黑粉科技 · 2026-12-04

　　阿里开源的 [Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B) 做了一件在端侧内存算账上很聪明的事：它总参数 350 亿，却只激活约 30 亿；更关键的是，它在第 2 层外挂了一张 200 亿参数的 Per-Layer N-gram 词表，推理时通过 NVMe SSD 内存映射（mmap）留在固态硬盘里，不抢统一内存。

　　在我本机 Apple M5 Pro 64GB 上实测 `oQ4e-mtp` 版本：磁盘占 **32.80 GiB**，加载后空载内存 `phys_footprint` 只有 **21.00 GiB**（RSS 19.53 GiB），直接省下近 12 GiB 统一内存。同时它自带 1 层原生 MTP 多词元预测头和 27 层原生视觉编码器，原生上下文拉到 100 万（64GB 引擎安全上限给到 72.9 万），按 Apache 2.0 协议开源。

![Qwen4-35B-A3B 架构与 SSD 词表省内存实测](/obsidian-assets/qwen4-35b-a3b-local-review/frame-01.jpg)

## 一、架构底牌：Gated DeltaNet 混合注意力 + SSD 词表

　　全模型共 40 层，按「3 层 Gated DeltaNet 线性注意力 + 1 层 Qwen 稀疏注意力」循环排布 10 组，外加 256 选 8 路由专家和 1 个共享专家。把大容量 N-gram 词表（11.92 GiB）留在 SSD 上按需映射，让 32GB 内存 Mac 或 24GB 显存显卡也能稳稳吃下 35B 量级的多模态主力，而 48GB–64GB 机型更能放心喂进几十万词元整仓代码。

## 二、三道零样本直出实测：物理 94 分、看图 71 满分，3D 机械臂 74 分

　　为了不靠截图片段下结论，我在本机 `mlx-serve 26.12.1` 上直接用三道不同侧重的题目做零样本单次直出（不改一行代码）：

　　**第一题：《引力游乐场》（二维数值物理与动量守恒）。** 要求零外部依赖单文件 HTML 跑通。模型一口气吐出 13,745 词元，耗时 168.98 秒，MTP 接收率 63.8%，平均解码 **82.0 tok/s**，成品 15 KB 在 Chrome 零报错开屏。切换到三体预设，它真的套用了经典的 Chenciner–Montgomery 8 字周期轨道初值；滚轮以光标为中心缩放并拖出黄色速度箭头也能正常发星；开启碰撞合并与 4 倍速，三颗天体合并后总质量稳在 1840、总动量归零且全程零 NaN。仅因单步 `DT=1/120` 在两位小数面板上变化偏慢及一处未闭合加粗标签扣 6 分，实得 **94 / 100**。

　　**第二题：《机械臂工作站》（Three.js 3D 层级、解析逆运动学与抓取状态机）。** 这题吐出 17,811 词元，耗时 229.16 秒，平均 **77.9 tok/s**（MTP 接收率 61.6%）。页面打开后工业机械臂、地面软阴影、半透明可达球壳与三色方块目标区一应俱全，手拖关节滑块层级不脱节，输入不可达坐标 `(9,5,9)` 也会变红报警且不产生 NaN 翻转。但真正测试抓取红方块时暴露了几何隐患：目标明明可达，夹爪末端到目标的距离却始终卡在 `1.40` 单位抓不到地面方块。翻开第 347 行代码才看清原因——两根手指建模本来就朝下，腕部补偿公式 `wristG.rotation.x = Math.PI - cur.sh - cur.el` 多写了一个 `Math.PI`，把整只夹爪翻成了 180° 倒立朝天，尖端恒定悬高两倍爪长。这一行符号偏差让搬运闭环没跑通，因此诚实给 **74 / 100**。

![机械臂工作站第347行夹爪倒立180度定位](/obsidian-assets/qwen4-35b-a3b-local-review/frame-02.jpg)

　　**第三题：6 张高密度工程截图视觉核验（71 个事实点）。** 我拿 6 张包含中文界面、暗色表格、双柱状图、四阶段架构图、多参考图网格与文档表格的真实截图做盲测。结果全篇拿下 **71 / 71 满分、零幻觉**——方寸智匣中文参数、vMLX 表格 12 格点、50 层 DiT 与 32 kHz 转 40 Hz 细节，甚至第 5 张图最后一栏人物怀里的黄色牛头玩偶全部准确认出；单图耗时仅 **6.76–8.70 秒**，解码速度飙到 **89.8–100.7 tok/s**（MTP 接收率最高 85.8%）。

![6张高密度工程截图71分满分零幻觉](/obsidian-assets/qwen4-35b-a3b-local-review/frame-03.jpg)

## 三、公开榜单对照与两个必避部署大坑

　　对照官方 12 项基准与 Artificial Analysis v5.0.2 指数，Qwen4-35B-A3B 的强弱项非常清晰：它在工程代理（DeepSWE v1.1 61.8、NL2Repo 51.7）和多模态（Chartography 27.8、VideoIndex 52.9）上明显越级，AA 综合指数拿到 25 分，压过 Qwen3.8-27B（20）与 Inkling 2 Mini（13）；但在硬核算法 FrontierCode 2.0（16.1 vs Flash-Next 27.1）与 GPQA（86.9 vs 91.7）上仍有明显代差。

　　实际拉到本地跑，有两处坑一定要绕开：

1. **普通 4-bit 量化悬崖**：据 Unsloth 11 评测集实测，未校准的普通 `mlx_lm.convert -q` 4-bit 平均 KLD 误差飙升到 **0.3356**，竟然比 1-bit 动态量化（0.30）还差；换成校准后的 `oQ4e`、`Unsloth MLX 4-bit` 或 `UD-Q4_K_XL`，误差直降 87% 到 **0.043**。下载权重时千万别拉未校准的普通 4-bit 转换版。
2. **Day-0 引擎版本与思考开关**：必须升级到 `llama.cpp b12977+` 或 `mlx-serve 26.12.1+` 才能免 `trust_remote_code` 原生跑 MTP 与 SSD mmap；且当前 `mlx-serve 26.12.1` 默认开启思考模式，需要纯直出时应显式传入 `--reasoning-budget 0`。这两项运行时支持与精选卡片也已同步集成进开源客户端 [方寸智匣 LocalBrain](https://github.com/HackerChi-Hub/localbrain-releases/releases)。

![Qwen4-35B-A3B 五维评分与硬件甜点](/obsidian-assets/qwen4-35b-a3b-local-review/frame-04.jpg)

> [!quote] 我的判断
> 五维评分：**硬件亲和与速度 9.2、端侧工程与视觉 8.9、长上下文与代理 8.6、开箱生态成熟度 7.5、复杂 3D 几何与极限算法 6.8**。手头有 32GB 以上统一内存（或 24GB 显存）且需要一台能看图、能读整仓、速度冲到百字/秒的全能本地主力，直接选 `oQ4e-mtp` 或 `UD-Q4_K_XL`；如果只有 16GB 内存，可转向 10GB 档的 MiniCPM5 负责多轮工具，硬核算法与复杂三维仍建议交给云端旗舰。

## 主要查证来源

- [Hugging Face：Qwen/Qwen4-35B-A3B 官方模型卡](https://huggingface.co/Qwen/Qwen4-35B-A3B)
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
