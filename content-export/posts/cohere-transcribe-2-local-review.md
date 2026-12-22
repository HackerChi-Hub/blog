---
title: 提速3.4倍零幻觉：Whisper王座易主？
slug: cohere-transcribe-2-local-review
status: published
article_type: article
date: 2026-12-08
updated: 2026-12-19
summary: Cohere 开源 Transcribe 2：M5 Pro 实测 60 秒中文干声仅 0.87 秒（快 Whisper 3.4 倍）、纯静默 0 字幻觉，附无热词提示等三大中文短板。
categories:
  - 学习思考
tags:
  - AI
  - 热点速递
cover: /obsidian-assets/cohere-transcribe-2-local-review/cover-fd9ce0b4cf.jpg
brand_slogan: 让AI成为你的超能力
legacy_paths: []
---

> [!abstract]
> 2.45GB 的 MLX 8-bit 版 0.87 秒转完一分钟中文干声、彻底治好纯静默“点赞订阅”祖传幻觉；但砍掉热词引导后，哪三类场景依然离不开 Whisper？
> 黑粉科技 · 2026-12-08

　　12 月 7 日 Cohere Labs 一口气以 Apache 2.0 协议开源了两款商用免授权语音识别模型：旗舰 [Cohere Transcribe 2（21.5 亿参数）](https://huggingface.co/CohereLabs/cohere-transcribe-2.0) 与轻量版 Nano（4.5 亿参数），原生覆盖含普通话在内的 **14 种语言**，开源首日即以 9 集英语平均 **4.97%** 错词率冲上 Hugging Face Open ASR 开源榜第一（14 语 FLEURS 均分 2.99%，中文错字率 **6.84%** 压过 Whisper Large-v3 的 7.61% 与 Qwen3-ASR 1.7B 的 7.39%）。

![Open ASR 开源语音榜单成绩与双对齐头架构](/obsidian-assets/cohere-transcribe-2-local-review/image-img01-22c3243760.jpg)

　　它没有沿用 Whisper 的老架构，而是改用 **48 层 FastConformer 编码器 + 8 层分组查询注意力解码器**，还在编码器中间挂了两颗轻量对齐头（80 毫秒 CTC 粗对齐 + 10 毫秒边界精对齐），转写一遍顺手出词级时间戳。

　　社区当天就把 Apple Silicon 原生 MLX 适配并入 `mlx-audio` 主线，2B 八位量化版仅 **2.45GB**，Nano 八位版更缩到 **540MB**（且专门把两颗对齐头留在 `float32` 保精度）。我在 **Apple M5 Pro 64GB** 上拉齐 5 款模型，用 10 条真实录音做了一轮硬碰硬实测。

## 一、速度甩开 3.4 倍、静默 0 幻觉与 5dB 强噪抗压

　　先把 60 秒真实中文口播干声、30 秒零人声纯静默底噪和 5 分贝粉红噪声远场混响三关的同机实测数据摊在桌面上：

![M5 Pro 实测 60 秒中文干声耗时：0.87 秒反超 Whisper 3.4 倍](/obsidian-assets/cohere-transcribe-2-local-review/image-img02-ad5533bc89.jpg)

| 参测模型（M5 Pro 64GB） | 60s 中文干声耗时（实时率） | 峰值内存 | 30s 纯静默幻觉 | 5dB 强噪中英混说 CER |
| --- | --- | --- | --- | --- |
| **Cohere Transcribe 2（2B MLX 8-bit，2.45GB）** | **0.87 秒（69.0×，快 3.4 倍）** | 2,695 MiB | **0 字（0.12s 秒过）** | **12.96%**（仅微涨 1.85pp） |
| Cohere Transcribe 2（2B BF16，4.29GB） | 0.92 秒（65.1×） | 4,588 MiB | **0 字**（精度与 8-bit 完全一致） | **12.96%** |
| **Cohere Nano（450M MLX 8-bit，540MB）** | **0.41 秒（147.5×，快 7.2 倍）** | **765 MiB** | **0 字（0.04s 秒过）** | 中文同音错字偏多 |
| Whisper Large-v3-Turbo（800M fp16） | 2.94 秒（20.4×） | 2,457 MiB | 瞎编 **23 字**“请不吝点赞 订阅…” | 14.81%（`10G` 误听成 `10d`） |
| Qwen3-ASR 0.6B | 0.47 秒（128.1×） | 1,442 MiB | 吐出“嗯。”，长干声末尾丢稿 20 秒 | 16.67%（`代码` 误听成 `带氧`） |

![30 秒零人声底噪下 Whisper 经典幻觉与 Cohere 零输出对比](/obsidian-assets/cohere-transcribe-2-local-review/image-img03-21e304daf0.jpg)

　　有两个发现非常实用：第一，**在 Mac 上直接闭眼下 2.45GB 的 8-bit 版即可**——我把十条录音和 4.29GB 的满血 BF16 逐字核对，错字率精确到小数点后两位完全一致，8-bit 还立省 **1.89GB** 内存、提速 6%。第二，**起音时间戳极准**：19.5 秒真实中文语音在 **0.64 秒**开口（英语样本在 0.93 秒开口），Whisper 把前面整段静音全吞进首词标成 `0.00` 秒起漂，Cohere 2B 则精准卡死在 **0.64 秒**。

![首词起音时间戳对齐：0.64 秒精准锁定对比 0.00 秒起漂](/obsidian-assets/cohere-transcribe-2-local-review/image-img04-0f86212163.jpg)

## 二、实测揪出的三大中文短板：为什么还不能删掉 Whisper？

　　好话说完，实测也抓出了厂商宣传页绝不会高亮的三处硬伤：

　　**第一，540MB 的 Nano 版中文同音词翻车明显。**别看它 147.5 倍实时飞快，遇到中文会把“说话状态”听成“奢华状态”、“10G 硬盘”听成“实际硬盘”，双语安全稿错字率 2.46% 是 2B 版的三倍，只适合纯英语听写或 8GB 老轻薄本应急。

　　**第二，`clean` 去口癖模式与 10ms 精对齐偏向英语**——英语里的 `uh` 和重复词 `go go` 能一键剔除，但喂给它带两遍口误重复的 60 秒中文录音，`clean` 与 `verbatim` 输出一字未改；扒源码也能看到，英文走 10 毫秒边界头，中文和日文实际按 token 落在 **80 毫秒** CTC 网格上（打字幕够准，但别当 10 毫秒逐字卡点）。

![Whisper 凭借 initial_prompt 热词引导反超新专有名词拼写](/obsidian-assets/cohere-transcribe-2-local-review/image-img05-c417042914.jpg)

　　**第三，也是 Whisper 至今没被杀死的护城河：Cohere 砍掉了 `initial_prompt` 自由热词引导！**裸跑中英科技稿时，两家都不认识刚发布的 `Qwen4` 和 `Three.js`；可只要给 Whisper 塞一句热词清单，错字率立竿见影从 **10.19% 降到 7.41%**，`MiniCPM5-15B-A2.5B` 与 `Qwen4` 一个字母不差全拼对。

　　再加上 Cohere 仅支持 14 语（无粤语、无俄语泰语、无语音翻译、无原生流式与说话人分离），多语种访谈和重度专有名词热词场景依然得留着 Whisper。

## 三、三颗首发部署暗坑与一键落地方案

　　自己命令行折腾要注意三颗首发雷：① PyPI 现行 `transformers 5.8.1` 与 `mlx-audio 0.6.10` 均未打包 `cohere_asr_v2`，直接 `pip install` 必报错，须拉取 GitHub 主干最新提交；② 旧版 `pip 25.0` 解析新版依赖标记会炸出 `InvalidVersion: 'stt'`，必须先升到 `pip >= 25.2`；③ 短于 **4 秒**的零碎语音若开自动语种检测易串出外语词，记得显式传 `language` 参数。我已经把这套环境排雷、2B/Nano 双模型卡片、词级时间戳和 `verbatim/clean` 开关全部封进开源工具**方寸智匣 LocalBrain**（主分支已过 534 项单测与真机接口核验）。

![方寸智匣 LocalBrain 原生接入 Cohere Transcribe 2 实机测试](/obsidian-assets/cohere-transcribe-2-local-review/image-img06-577a98dce7.jpg)

　　五维实测总评 **8.7 分**（速度体积 9.6、抗噪零幻觉 9.5、时间戳 9.0、中文双语 8.4、生态扩展 6.8）。选型一句话定死：**Mac 剪长视频字幕、做播客和会议远场转写，主力直接切 2.45GB 的 Cohere Transcribe 2 八位版；碰到粤语小语种或必须靠热词表硬保新模型专有名词时，再切回 Whisper Large-v3-Turbo 兜底。**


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
