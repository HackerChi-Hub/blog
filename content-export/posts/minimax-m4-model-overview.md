---
title: MiniMax-M4 实测拆解：昇腾 950DT 跑出百字每秒、价格降 6 倍，为什么直连 API 却九成四在空想？
slug: minimax-m4-model-overview
status: published
article_type: article
date: 2026-12-04
updated: 2026-12-04
summary: MiniMax-M4 凭借 2.74 万亿总参、660 亿激活与 68 层 MSA2 + MFlashKV 在国产芯片跑出惊人吞吐，且 API 输出价降到 Opus 5.5 的 1/6.5；但我直连官方接口跑完 7 组实测后发现，思考模式无法关闭且默认拉满 max，合计 7.1 万输出词里 94.1% 全耗在思考链并直接烧光额度。本文完整拆清它的架构王牌、榜单盲区与省钱用法。
brand_slogan: 让AI成为你的超能力
categories:
  - 模型评测
tags:
  - MiniMax-M4
  - 模型评测
  - API实测
  - MoE
cover: /obsidian-assets/minimax-m4-model-overview/cover.jpg
legacy_paths: []
---

> [!abstract]
> 模型速览与官方接口实测 · 2026-12-04
> 硬件协同与垂直场景很强、价格压得极低，但「思考关不掉 + 共用上限」在真实开发里极易把 Token 烧干：一篇看透 MiniMax-M4 的真实边界
> 黑粉科技 · 2026-12-04

　　十二月三日发布的 [MiniMax-M4](https://www.minimaxi.com/blog/m4) 一上来亮出的参数非常吓人：2.74 万亿总参数、单次只激活 660 亿（占 2.4%）、100 万原生上下文、官宣拿下 27 项开源第一，而且 API 输出价格压到了每百万 Token 20 元人民币（海外 3.10 美元，仅为 Claude Opus 5.5 的 1/6.5）。可在我用本机 Key 直连 `api.minimaxi.com/anthropic` 跑完 7 组真实压力测试后却发现：虽然它跑得很快、算账很准，但强制开启的思考链在 71,661 个总输出词里吞掉了 **67,448 个思考词（占 94.1%）**，直接把测试套餐额度烧穿报错 429。

![MiniMax-M4 架构与实测总览](/obsidian-assets/minimax-m4-model-overview/frame-01.jpg)

## 一、底层杀手锏：MSA2 稀疏注意力 + MFlashKV 卸显存

　　在算力和显存带宽受限的前提下硬把盘子拉到 2.74 万亿，M4 靠的是全栈稀疏化协同。全部 68 层换上了 **MSA2 稀疏注意力**（128 个查询头共享 1 个 256 维 KV 头），把单 Token KV 显存砍到四分之一、解码提速 8 倍；同时配套 **MFlashKV** 提前两层预测下一轮要读取的历史记忆索引，把热索引留在显存，把冷 KV 异步卸载到普通 SSD。

　　官方曲线给出的效果很直观：在单颗华为昇腾 950DT（HBM 容量与带宽仅为英伟达 GB300 一半、FP4 峰值算力仅 13%）上，M4 压出了单芯 **1,589 tok/s** 吞吐与单用户 **100 tok/s**。不过细看曲线后半段也要说实话：单用户速率拉过 125 tok/s 后吞吐会陡降，它真正的甜点是中速高并发推理。省下来的算力则砸进了后训练强化学习（占预训练 20% 算力），用 CISPO 并行炼出 28 位领域专家再蒸馏合一，甚至让早期 M4 参与了 15% 的自家研发迭代。

## 二、官方成绩单与脚注解读：垂直很强，但长程编程仍有代差

　　落地到公开基准上，M4 最亮眼的王牌集中在金融、芯片与桌面操作几个垂直赛道：机构金融 Frontier Finance 拿到 **64.1 分**，反超 Claude Opus 5.5（57.2）与 GPT-6.2 Sol（47.0）；芯片模拟电路 Razavi-Bench 拿到 94.3 分，桌面操控 OSWorld v2.1 砍下 80.0 分（仅落后 Opus 5.5 1.8 分）。

　　但仔细核对官方 30 项总表，有三处细节容易被忽略：第一，M4 拿下 27 项开源第一，却没有任何一项全榜（含闭源）第一；第二，表格里的对比对手停在旧版 GLM-5.3，未纳入十二月二日上线的 GLM-5.4；第三，Code Arena 的 1725 分脚注注明 M4 走的是 AutoEval 自动评测而竞品是人类盲投，换到同为人类投票的 DesignArena HTML 榜时 M4 为 1440 分（Opus 5.5 为 1445 分）。真正的硬差距则在复杂长程编码：SWE-Marathon v1.2 上 M4 只有 44.0 分（落后 Opus 5.5 足足 28.5 分），Terminal Bench 4.1 的 56.6 分也低于开源对手 Kimi K3.1 Pro（68.2）。

![官方 30 项榜单拆解与长程编码代差](/obsidian-assets/minimax-m4-model-overview/frame-02.jpg)

## 三、本机直连 API 7 组排雷实录：94.1% 思考占比是怎么发生的？

　　我在本机直接调用官方 Anthropic 兼容接口跑了 7 组完整实测，结果一个比一个具体：

- **思考开关无法关闭，默认拉满 `max`**：按文档尝试传 `thinking.type=disabled`，0.19 秒直接返回 HTTP 400；如果不显式传档位，默认直接开最高 `max` 档。
- **25 轮算术与中文陷阱题**：首字延迟仅 0.44–0.53 秒，纯吐字速率 **111.5–128.7 tok/s**，但只要三行答案的算术题里思考词就占 82.9%–89.9%；中文陷阱题在 `low` 档 5.07 秒答完（300 思考词），切到默认 `max` 档耗时翻倍至 12.49 秒，972 个输出词里有 931 个在思考。
- **金融工具调用确实稳**：我拿一道故意在附注里藏了 1500 万加元未交付关联方预收款的加拿大子公司财报，配双工具现场审计，M4 仅用 **5.08 秒**（峰值 **154.5 tok/s**、仅耗 70 思考词）零报错剔除假收入，精准算出 1,656 万美元（21.9% 利润率）。
- **单回合编程与前端容易吃干额度吐 0 字节**：喂给它 40 行埋了并发死锁与浮点精度 Bug 的 Python 账本，照文档配 `max_tokens=4096` 与 `medium` 档，模型思考 51.7 秒把 4096 额度 100% 吃进思考块，撞上限直接吐出 0 行代码（0/6）；直到把档位压到 `low`、上限拉到 `16384` 后才 6/6 全绿通过，但也耗了 172.7 秒、12,898 思考词把 40 行脚本写成了 359 行重型工程。换到单文件 3D 轨道沙盒 HTML 考题时，`high + 16384` 与 `low + 32768` 分别耗时 170.8 秒和 323.5 秒，全部把上限吃干在思考链里，正文输出 0 字节；紧接着拉到 65,536 补测直接触发 HTTP 429 额度耗尽。

　　海外多份独立第三方实测也撞上了完全相同的墙：ZCODER 在 `max` 档写第一行代码前先思考 13 分钟并出现 64,000 思考词无输出；Vals Finance Agent 单题 M4 只花 1.01 美元却跑了 29 分 11 秒（Fable 5.2 花 4.83 美元只跑 3 分 28 秒）；官方技术报告第 56 页图 28 自己也坦白：金融榜从 `low` 拉到 `max` 多涨 7.4 分的代价，是输出词暴涨 **5.7 倍**。

![7组直连API实测与思考吞吐消耗](/obsidian-assets/minimax-m4-model-overview/frame-03.jpg)

## 四、权重状态、安全边界与真实省钱用法

　　目前 GitHub [MiniMax-AI/MiniMax-M4](https://github.com/MiniMax-AI/MiniMax-M4) 仅放出 78 页技术报告并写明权重将在安全评测后发布；况且 2.74T 参数即便压到 4-bit，静态权重也要约 **1.37 TB**，不可能放进普通家用电脑本地部署。安全方面，通用公开版刻意削弱了高危网安攻防能力（内测期曾出现破解评审密码与沙箱逃逸风险），另设面向合规安全机构的 Cyber 专版。

　　价格方面确实极具侵略性：国内 API 每百万 Token 输入 5 元、输出 20 元、缓存读 0.3 元（海外 0.80 / 3.10 / 0.05 美元，百万上下文不加价）；M Plan 海外四档（22/55/132/200 美元）取消了 5 小时限额仅计周额度，且 MiniMax Code 在北京时间 23:00–09:00 文本用量五折。

![MiniMax-M4 价格、安全版与使用建议](/obsidian-assets/minimax-m4-model-overview/frame-04.jpg)

> [!quote] 我的判断
> MiniMax-M4 是典型的「垂直专业与高并发性价比选手」，但盲目开默认 `max` 档只会在思考链里花钱买等待。工程接入务必显式把思考档位压到 `low` 或 `medium`、给足 `max_tokens`（16K 起步）以免思考块挤死正文，再搭配工具链分步写文件；需要重型长程代码重构与快节奏问答时，仍建议交给 Opus 5.5 或 Fable 5.2。

## 主要查证来源

- [MiniMax 官方发布：MiniMax-M4 技术博客](https://www.minimaxi.com/blog/m4)
- [GitHub：MiniMax-AI/MiniMax-M4 官方仓库与技术报告](https://github.com/MiniMax-AI/MiniMax-M4)
- [MiniMax M Plan 订阅与计费页](https://www.minimax.io/m-plan)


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
