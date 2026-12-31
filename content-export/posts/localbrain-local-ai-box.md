---
title: "LocalBrain：Mac、Windows、Linux 的本地 AI 工作台"
slug: localbrain-local-ai-box
status: published
date: 2026-08-30
updated: 2027-01-01
summary: "LocalBrain Mac 2.7.7（Windows / Linux 同步保持 2.7.6）正式在 Apple Silicon（M1–M5 · macOS 15+）接入受管自包含 OXIL 0.3.13 + libmlx 0.33.0 Direct Metal 4 极速推理引擎：① 支持 TQ4 1M 超长上下文、HYPIC NVMe 增量前缀拼接与 HYPREX 只读 MoE 专家分层，设置页提供 OXIL 运行参数配置；② 主页支持对已装 Qwen4 / Mistral 5 / Muse-Glimmer / Gemma 4 / Inkling 2 零拷贝一键「OXIL 极速启动」（M5 Pro 64 GB 实测复用 Qwen4-35B-A3B-oQ4e-mtp 冷启动 15.70 s、常驻 21.76 GiB、中文生成 70.6–73.65 tok/s、次轮前缀首字 172.4 ms）；③ 精选目录新增 Swift-Qwen4 MLX 4bit、Qwen4 oQ2.5e-mtp、NemoChonk 95B OXIL FITQ-MTP 与 Mistral 5 OXIL Lite 四款榜单旗舰包，并延续 2.7.6 扁平梯度框架与四套四字主题。"
categories:
  - 资源分享
tags:
  - 工具
  - 开发
cover: https://hyphentech.top/obsidian-assets/localbrain-local-ai-box/cover-7a52f6d721.jpg
legacy_paths: []
---

## 2.7.7（Apple Silicon Mac 专属更新；Windows / Linux 保持 2.7.6）· 接入自包含 OXIL 0.3.13 Direct Metal 4 极速推理引擎、零拷贝一键加速与 4 款 OXIL 榜单旗舰模型

- **Apple Silicon（M1–M5 · macOS 15+）受管自包含 `OXIL 0.3.13 + libmlx 0.33.0` 极速引擎**：
  - **独立配套零冲突部署**：内置自动下载校验 `oxil-v0.3.13-macos-arm64.tar.gz` 与独立配套 `mlx_metal 0.33.0` 动态库（通过私有 `DYLD_LIBRARY_PATH` 隔离，不干扰系统 Homebrew 或现有 MLX 虚拟环境），自动开启 Direct Metal 4 与 M5 NAX 硬件矩阵加速，并同步支持 `TQ4` 1M 上下文 KV 量化、`HYPIC` NVMe 增量前缀缓存拼接与 `HYPREX` 只读 MoE 专家分层（可在 **设置 → OXIL 运行参数** 按需调节）。
  - **零拷贝一键「OXIL 极速启动」**：无需重新下载或搬运权重，主页自动识别已安装的 `Qwen4 / Mistral 5 / Muse-Glimmer / Gemma 4 / Inkling 2` 等兼容 MLX/GGUF 模型并展示 **「OXIL 极速启动」** 按钮，直接挂载同一份本地目录高速推理。
  - **M5 Pro 64 GB 实机实测（直接复用已装 `mlx-community/Qwen4-35B-A3B-oQ4e-mtp`）**：冷加载含 Metal 着色器预热 **`15.70 s`**，物理内存常驻 **`21.76 GiB`**（`PLE mmap` 卸载 + `TQ4` 1M 上下文 + 按需视觉加载），原生 `MTP k=1` 中文解码 **`70.6–73.65 tok/s`**（`77.8%` 接受率），多轮对话命中 `HYPIC` 前缀缓存首字延迟 **`172.4 ms`**。
- **精选模型目录新增 4 款 OXIL 榜单旗舰包**：
  - **低思考开销快响版**：[查看模型权重与用法：ukisai/Swift-Qwen4-35B-A3B-MLX-4bit](https://huggingface.co/ukisai/Swift-Qwen4-35B-A3B-MLX-4bit)（`33.88 GB` 下载、`~21.3 GiB` 常驻，自动跳过冗余 GGUF 视觉附件）。
  - **24 GB 内存甜点档**：[查看模型权重与用法：mlx-community/Qwen4-35B-A3B-oQ2.5e-mtp](https://huggingface.co/mlx-community/Qwen4-35B-A3B-oQ2.5e-mtp)（`27.85 GB` 下载、`~14.5 GiB` 常驻，兼顾 35B 旗舰能力与轻内存占用）。
  - **95B 超大 MoE 专属 FITQ-MTP 包**：[查看模型权重与用法：oxil-engine/NemoChonk-Nano-95B-A7B-OXIL-Q2.5-FITQ-MTP](https://huggingface.co/oxil-engine/NemoChonk-Nano-95B-A7B-OXIL-Q2.5-FITQ-MTP)（`37.57 GB` 含 `Q3-MTP` `47.43 GB` 档位，面向 48–64 GB Mac 跑 95B 参数模型）。
  - **轻量原生 OXIL 包**：[查看模型权重与用法：oxil-engine/Mistral-5-OXIL-Lite](https://huggingface.co/oxil-engine/Mistral-5-OXIL-Lite)（`27.95 GB`，原生适配 OXIL 推理管线）。

当前最新三平台正式安装包与校验值（Apple Silicon Mac 已升至 `2.7.7` 并通过 `codesign --strict` 与 `/health` 本机覆盖安装验收；Windows x64 与 Linux amd64 因 OXIL 属 Apple Silicon 专属能力继续沿用 `2.7.6` 正式包，应用内更新清单 `latest-darwin-aarch64.json` 指向 `2.7.7`、`latest-windows-x86_64.json` 与 `latest-linux-x86_64.json` 保持 `2.7.6`）：

- **Apple Silicon Mac（`LocalBrain_2.7.7_aarch64.dmg`）**：`82,024,253` 字节（本地签名，未 Apple 公证），SHA-256：`666db7059ba0ef9b8a3da2cfee2fa930d0199290b987e08e28996d8195247318`
- **Windows x64（`LocalBrain_2.7.6_x64-setup.exe`）**：`45,321,453` 字节（未做 Authenticode 签名），SHA-256：`a0a873c6b435538203976c5f4fac37c3d6db01240ca06d733a8210f425804173`
- **Linux Debian amd64（`LocalBrain_2.7.6_amd64.deb`）**：`125,241,562` 字节，SHA-256：`58c8a5f7d00584809e9ed354463e21db6751a5f7224e9b990a69a6de96206ae2`
- **Linux AppImage amd64（`LocalBrain_2.7.6_amd64.AppImage`）**：`198,060,536` 字节，SHA-256：`589952b4bcd773e8ed6104e7c0c348d68727ba70adbbc7bdf1cadef591d10c7b`

[下载安装包：方寸智匣 LocalBrain Mac 2.7.7（Apple Silicon DMG）](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.7.7/LocalBrain_2.7.7_aarch64.dmg) · [下载安装包：方寸智匣 LocalBrain Windows x64 2.7.6（NSIS 安装程序）](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.7.6/LocalBrain_2.7.6_x64-setup.exe) · [下载安装包：方寸智匣 LocalBrain Linux Debian amd64 2.7.6（.deb）](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.7.6/LocalBrain_2.7.6_amd64.deb) · [下载安装包：方寸智匣 LocalBrain Linux AppImage amd64 2.7.6](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.7.6/LocalBrain_2.7.6_amd64.AppImage) · [查看 2.7.6 三平台 SHA-256 校验文件](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.7.6/SHA256SUMS-2.7.6.txt) · [下载与更新：方寸智匣 LocalBrain 发行页](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest)

## 2.7.6（Mac / Windows / Linux 三平台同步）· ChatGPT / Claude 风格扁平梯度框架重构、精选四套四字主题（含老式复古极客绿）、底层全线升级与 7 款 2026-12 前沿模型

- **ChatGPT / Claude 风格扁平无凸出梯度框架（告别悬浮重影与选项卡脱节）**：
  - **双层平铺画布与零重黑投影**：左侧主导航栏采用独立微差轨道底色，与主工作区形成自然一层明度差；彻底移除卡片 `0 8px 24px` 重黑悬浮投影与主按钮外发光，所有卡片统一回归纯平铺表面 + `1px` 克制细边。
  - **无边框三级梯度侧栏与二级分类栏**：左侧主导航、设置二级分类栏与聊天会话侧栏全部取消孤立亮色外框，统一为「静息透明 → 悬停微灰 → 选中柔和平铺实底 + 主字加粗 + 仅小图标点缀主题色」，与相邻未选中项自然融合不凸出。
  - **全站统一一体式嵌入式分段轨道选项卡**：发现页（「全部模型 / 已安装 / 下载任务 / 缓存管理」）、运行环境组件分类、网络安全工作台、个人设备检查、技能卡筛选/详情页签及聊天参数与工具工作台全部统一收入嵌入式浅底槽内，形成「画布底 → 轨道槽 → 当前项平铺面」的连贯梯度。
- **精选收敛为四套四字主题（`2×2` 规整矩阵，默认「极简纯白」）与跨平台现代字体栈**：
  - 剔除杂乱旧色，精选四套辨识度清晰的四字主题：**「极简纯白」**（默认亮白）、**「极简纯黑」**（中性暗黑护眼）、**「暗黑黑客」**（寒曜深蓝 × 电光冰青 `#38BDF8`）与 **「复古极客」**（老式 CRT 墨绿终端 × 复古磷光绿 `#4ADE80`），全量通过 WCAG 对比度、主按钮字色与 OKLab 色差门禁，升级自动无损迁移旧主题配置；字体栈自动匹配 Apple `SF Pro Text / PingFang SC`、Windows `Segoe UI Variable / 微软雅黑` 与开源 `Inter / Noto Sans CJK SC`。
- **DocFactory 寒曜默认输出 + 底层受管运行时全线升级 + 7 款 2026-12 前沿模型（含 `2.7.4 / 2.7.5` 基线）**：
  - 内置 DocFactory 默认提供 `cyber_hacker` 演示文稿主题、暗黑高反差 HTML 报告（`@media print` 自动切白底深钴蓝省墨排版）及寒曜钴蓝表格/文档预设。
  - 跨平台受管运行环境全线升至 **`llama.cpp b13813`**、**`Splash 1.9.3`**、**`Sushi 1.11.2`**、**`PrismML prism-b12397-30256a2`**、**`stable-diffusion.cpp master-1352-400a530`** 及 **`mlx-vlm 0.8.6` / `mlx-audio 0.6.13` / `playwright 1.66.1` / `filelock 4.7.0`**（保留上一版离线回滚点）。
  - 精选目录新增 **面壁 `MiniCPM-o 5.5` 官方全模态 GGUF**（自动挂载 `vision/*-vision-*.gguf` 视觉塔）、**`Meta Muse-Glimmer 1.5 30B · Ora`（`10.76 / 12.62 GB` 含 DFlash-2）**、**`Agent-Venus 35B A3B`**、**`Qwen4 35B A3B Heretic v3`**、**`Muse-Glimmer 1.5 30B MLX oQ4e`**、**`Mistral 5 Nano (95B A7B) MLX oQ4e-MTP`** 与 **`GLM-5.4` 去审查 GSQ-RCO**，并固化跨类别分片与 `dflash-*` 草稿头防误判隔离。

三平台 `2.7.6` 正式安装包与校验值（Apple Silicon Mac 2.7.6 原包保留；Windows x64 2.7.6 已完成本机覆盖安装、14,893 项文件核对、Node 24.24.0 DSH 宿主、扁平四主题界面、`Unsloth b12651` CUDA 12.8 运行时校验与原生 `Inkling-2-Mini-GGUF` `Q2_K_XL` 工具往返；Linux amd64 2.7.6 已在 WSL2 Ubuntu 22.04 完成 `.deb` 安装、`.deb`/`.AppImage` Xvfb 启动与 ext4 DSH 宿主校验，裸机 GPU 与 Linux 模型推理尚未实测；三平台合并与分平台自动更新清单均已统一对齐至 `2.7.6` 并通过 Tauri 更新器验签）：

- **Apple Silicon Mac（`LocalBrain_2.7.6_aarch64.dmg`）**：`83,272,285` 字节（本地签名，未 Apple 公证），SHA-256：`e0d25f2788b85168dae954880e72bb822660d954311dc0323e9985cc2d7497eb`
- **Windows x64（`LocalBrain_2.7.6_x64-setup.exe`）**：`45,321,453` 字节（未做 Authenticode 签名），SHA-256：`a0a873c6b435538203976c5f4fac37c3d6db01240ca06d733a8210f425804173`
- **Linux Debian amd64（`LocalBrain_2.7.6_amd64.deb`）**：`125,241,562` 字节，SHA-256：`58c8a5f7d00584809e9ed354463e21db6751a5f7224e9b990a69a6de96206ae2`
- **Linux AppImage amd64（`LocalBrain_2.7.6_amd64.AppImage`）**：`198,060,536` 字节，SHA-256：`589952b4bcd773e8ed6104e7c0c348d68727ba70adbbc7bdf1cadef591d10c7b`

*Mac 历史版本安装包已由上方 `2.7.7` 统一替代，Windows / Linux 沿用 `2.7.6`，请通过上方最新入口或 [下载与更新：方寸智匣 LocalBrain 发行页](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest) 获取最新签名安装包。*

## 2.7.3（Mac / Windows / Linux 三平台同步）· 离线神经核（ANE）极速流式语音与双擎硬隔离、大段文字与表格整块原子秒贴、宿主窗口安全最小化

- **实时语音操控极速化与物理双擎硬隔离（提速 15～30 倍，零显存争抢）**：
  - **Apple Neural Engine 原生离线流式听写（macOS 默认 `⚡ 极速神经核` 通道）**：直调系统 `Speech.framework`（强制 `requiresOnDeviceRecognition = YES` 纯本机离线，绝不上传音频），`0 MB` 额外显存占用、边说话边实时流式出字；VAD 断句静音收紧至 **`0.5s`**，停顿后定稿仅需 **`35～85 ms`**（较传统整句离线 Whisper 提速 15～30 倍）。
  - **物理双擎硬隔离与非阻塞流式协程**：开启或切换至 `⚡ 极速神经核` 时全程严格只跑 ANE，并自动关停空闲的 `whisper:main` 后端，将 `1.6 GB` 统一内存与 Metal GPU 带宽 100% 归还主对话大模型，彻底根治连续多句语音积压变慢；支持在语音栏一键切换 `⚡ 极速神经核` 与 `Whisper 模型`。
  - **本地 Whisper / Qwen3-ASR 零 `ffmpeg` 内存直传预热加速**：移除每次识别写临时文件与拉起外部 `ffmpeg` 子进程的开销，改为 `16kHz` PCM 内存直喂 `numpy` 零拷贝解码、启动即后台预热常驻，并锁定实时短指令单次贪心解码（`temperature=0.0`）消除 6 轮温度回退卡顿。
- **大段文字处理与表格汇总统一升级为「内存算好 → 剪贴板整块原子秒贴」**：
  - **表格二维矩阵与公式一键贴入（`paste_table_block`）**：针对屏幕上已打开的桌面或网页表格（Excel / Numbers / LibreOffice / 飞书在线表 / Google Sheets / 网页后台表），模型先在内存一次性算完完整二维数据与 `=SUM()` 公式矩阵，单次定位首格整块贴入并在 `65 ms` 后无损还原用户原剪贴板，告别逐格慢敲与串行错格。
  - **长文章与多行代码自动整块瞬贴（`paste_text_block` 及 `type_element / type_text` 自动升级）**：凡输入 `>= 24` 字或包含换行/制表符的大段文本，自动跳过慢速逐键模拟与中文输入法候选框干扰，几千字长文 `~80 ms` 原样上屏。
- **宿主窗口安全最小化与后台语音不断流**：
  - 无障碍扫描显式区分 macOS 窗口左上角 `AXCloseButton / AXMinimizeButton / AXZoomButton`（关闭 / 最小化 / 全屏缩放）；语音或文字下达「把方寸智匣最小化 / 恢复方寸智匣」（及宿主自保守卫拦截误点红叉或 `Cmd+W / Cmd+H`）统一经 AppKit 主线程直调原生 `window.minimize()` 正常缩进 Dock 栏，后台语音监听与正在执行的对话/桌面操控任务 **100% 持续运行不断流**。

三平台 `2.7.3` 正式安装包与校验值（Windows 与 Linux 安装包完成 CI 静默安装与 `/health` 启动冒烟测试，并使用 Tauri 更新器私钥统一签名）：

- **Apple Silicon Mac（`LocalBrain_2.7.3_aarch64.dmg`）**：`83,236,053` 字节（本地签名，未 Apple 公证），SHA-256：`f5ab2d5b70b5823986d088b340a6ef62b2a942389808f7739978cf4f172051cf`
- **Windows x64（`LocalBrain_2.7.3_x64-setup.exe`）**：`44,863,406` 字节，SHA-256：`86c56711b2db3f2801606bf208029d0e59f9506c0730be02b3fe99e66ae22e8c`
- **Linux Debian amd64（`LocalBrain_2.7.3_amd64.deb`）**：`84,611,718` 字节，SHA-256：`723e68a31d9e10ce8ab5d70e70a9e72478f5d96bce70ad36454c4d9b5f148656`
- **Linux AppImage amd64（`LocalBrain_2.7.3_amd64.AppImage`）**：`162,032,120` 字节，SHA-256：`f1649a2640e0a86a0a0147944c934fccdd2b670753228b5c05c62728fb3ec496`

*历史版本安装包已由上方最新版本统一替代，请直接前往 [下载与更新：方寸智匣 LocalBrain 发行页](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest) 获取最新签名安装包。*

## 2.7.2（Mac / Windows / Linux 三平台同步）· 桌面操控引擎正式升级为「HyphenControl（单轮连招 + 连续拖拽手绘 + 后台无焦点真并行 + 11ms 直通反射）」、上线腾讯 UI-Mate 27B/9B 等 16 款前沿模型并升级 llama.cpp b13708 / oMLX 0.8.9

- **原生桌面操控引擎正式定名并重构为 `HyphenControl`（`hyphen-control-v2`，告别一步一截图串行等待与物理鼠标抢占）**：
  - **文字优先免截图 + 多应用独立快照环增量 Diff（Words before pictures）**：`desktop_observe` 针对具备丰富无障碍控件的窗口默认免全屏截图，毫秒级返回可交互控件表与 `+新增 / ~变更 / -消失` 增量状态，仅在 3D 视口、画布或显式请求时按单窗口无阴影截图；全面支持 macOS 中英文本地化窗口名双向匹配。
  - **单轮连招宏（`steps[]`）+ 平滑拖拽与连续矢量手绘（`drag / draw_path`）+ 按 PID 后台无焦点真并行（`lanes[]`）**：一次模型调用即可在本地以 `30–50 ms/步` 连贯跑完点击、输入、快捷键、`target_label` 动态新控件匹配、`wait_text` 本地 25ms 微轮询、时间线拖拽与连续轨迹手绘；多软件协同支持 `lanes[]` 按应用 PID 在后台多线程并发直投（`AXPress / AXValue / CGEventPostToPid`），M5 Pro 实测 3 应用 11 步底层并发派发仅 **`147 ms`** 且全程 **`0 px` 物理鼠标干扰**（配合 `Qwen4-35B oQ4e-MTP` 双应用端到端 **`2.53 s`**，较传统串行提速 **`29.6×`**）。
  - **零大模型直通反射快道（`10–20 ms`）+「MCP 优先 + `HyphenControl` 破壁兜底」双核分流**：常见明确单步口令（滚动、切换窗口、唯一控件点击、安全快捷键）直接经 Rust 本地 `HyphenControl` 直通反射通道 `11 ms` 级秒执行；写 Word / Excel / PPT / 本地文件继续直走毫秒级 `DocFactory`（同题 20 步复杂网页采数加公式图表建表实测：程序化 MCP 直生 `.xlsx` 仅 **`1.40 s`**、纯底层生成 **`8.83 ms`**，无开放接口闭源窗口走 `HyphenControl` **`7.28 s`** 破壁取数），并全面精修对话操控弹窗、直通回执卡片、侧栏胶囊与模型列表的字体层级和防折字排版。
- **全平台上新腾讯 `UI-Mate 27B / 9B` 等 16 款前沿模型 + 运行时基线升至 `llama.cpp b13708` 与 `oMLX 0.8.9`**：
  - 精选目录新增腾讯混元原生跨系统桌面 GUI 智能体旗舰 [查看模型权重与用法：bartowski/tencent_UI-Mate-27B-GGUF](https://huggingface.co/bartowski/tencent_UI-Mate-27B-GGUF)（`OSWorld-Verified 77.0%` 超越人类基线，`10.68–29.60 GB` 全五档量化含 BF16 视觉）及轻量版 [查看模型权重与用法：bartowski/tencent_UI-Mate-9B-GGUF](https://huggingface.co/bartowski/tencent_UI-Mate-9B-GGUF)（`5.2–6.8 GB`，8–16GB 设备可常驻）等 16 款最新精选模型；跨平台绑定运行时同步升级至 **`llama.cpp b13708`** 与 **`oMLX 0.8.9`**。

三平台 `2.7.2` 正式安装包与校验值（Windows 与 Linux 安装包完成 CI 静默安装与 `/health` 启动冒烟测试，并使用 Tauri 更新器私钥统一签名）：

- **Apple Silicon Mac（`LocalBrain_2.7.2_aarch64.dmg`）**：`83,192,518` 字节（本地签名，未 Apple 公证），SHA-256：`f341f6cec8252a959b26b646537507ac614dd2f6f280a57801772571e80cf87c`
- **Windows x64（`LocalBrain_2.7.2_x64-setup.exe`）**：`44,852,894` 字节，SHA-256：`4f7e3c89bfa731b9e7aca89c2cfe7784a74c4c25937c514b40752efb85b010e1`
- **Linux Debian amd64（`LocalBrain_2.7.2_amd64.deb`）**：`84,594,582` 字节，SHA-256：`4fb38f0d7c4afa95ead75911b4fa73250ee699761cb8c3b34255d646a920e933`
- **Linux AppImage amd64（`LocalBrain_2.7.2_amd64.AppImage`）**：`162,011,640` 字节，SHA-256：`4b11744706a066759fa0341751090ac358871808736be901a6ace1ddb2cf5746`

*历史版本安装包已由上方 `2.7.3` 统一替代，请直接前往 [下载与更新：方寸智匣 LocalBrain 发行页](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest) 获取最新三平台签名包。*

## 2.7.1（Mac / Windows / Linux 三平台同步）· 免按键实时语音操控与对话流全过程记录、三端原生桌面操控（Computer Use）及高危动作底层熔断

- **免按键实时语音操控 + 对话流内分步过程时间轴 + macOS 麦克风权限彻底打通（`2.7.1`）**：
  - **零外部依赖原生 macOS CoreAudio 连续监听与自适应底噪 VAD（后台操控其他软件照样响应）**：绕开 Tauri v2 macOS `WKWebView` 对 `getUserMedia` 的拦截与切后台挂起，直调系统 `AudioToolbox`（`AudioQueueNewInput` `16kHz` 单声道 `16-bit PCM`）低开销常驻收音；内置 `600ms` 句首环形预缓冲（不吞开头第一个字）、桌面 40–70cm 正常轻声说话自适应底噪门限、约 `0.9s` 自然停顿自动切句（亦支持一键「立即识别本句」）与静默幻觉过滤，开启即后台预热本机 `11435` 端口 `Whisper / Cohere Transcribe 2` 离线语音服务；Windows 与 Linux 端同步配备同参数 Web Audio 连续 VAD 监听。
  - **对话流内全过程可视化记录 + 自由直说 / 可选唤醒词 + 语音急停**：点击对话栏 **「语音指令」** 一键开启免按键实时聆听（默认 **自由直说 · 说完即发**，支持随时切换「唤醒词：关/开（支持 `方寸 / 智匣 / 小匣 / LocalBrain` 及 6.5 秒跟说窗口）」与「说完即发 / 仅填输入框」）；对话消息流底部实时呈现 **「实时语音操控 · 对话过程记录」** 时间轴（逐条展示人声检测、收音秒数、离线转写原文、指令派发/排队，以及每一步独立不折叠的桌面窗口观察与控件点击/输入回执）；AI 运行中直接喊 **「停止 / 别动 / 取消 / 急停」** 即刻中止生成并收回桌面控制权。
  - **补齐 macOS Hardened Runtime 麦克风 Entitlements 与权限引导**：新增 `Entitlements.plist`（声明 `com.apple.security.device.audio-input` 与 `com.apple.security.automation.apple-events`）及 `Info.plist` 麦克风用途说明，采用 Apple 全局 Objective-C Block（`_NSConcreteGlobalBlock`）可靠触发系统麦克风授权弹窗并写入系统设置列表，未授权时提供一键「打开系统麦克风设置」直达按钮。
- **Mac / Windows / Linux 三端原生桌面操控引擎（`MCP 优先 + 桌面操控兜底`）与不可伪造安全闸（`2.7.0`）**：
  - **三平台零额外依赖原生接管**：新增 `desktop_observe / desktop_act / desktop_status` 工具，macOS 直调 `AXUIElement` 无障碍控件树 + `CoreGraphics` 快照，Windows 直调内置 `.NET UIAutomation` + `GDI CopyFromScreen`，Linux 对接 `X11 / xdotool`；写 Word/Excel/PPT 仍优先走 `DocFactory`、联网检索走 `WebMiner`，仅在操作无接口外部桌面软件时启用桌面操控；自动跳过方寸智匣自身窗口锁定下方业务窗口，并对密码框（`AXSecureTextField / IsPassword`）底层物理脱敏为 `[密码框已脱敏]`。
  - **会话级三态隔离（`Off / Dry-Run / Live`）、宿主高危熔断与双击 `Esc` 物理急停**：`Dry-Run` 安全预演模式零键鼠注入，直接在截图绘制青/金色靶心核验落点；涉及删除、废纸篓、清空、对外发送、支付扣款、`Cmd+Backspace`、`rm -rf` 等高危动作（含裸像素坐标反查无障碍控件）在 Rust 层强制只认宿主原生确认弹窗授权位（阻断模型伪造确认参数），并支持连按两次 `Esc`（`<=800ms`）或真人物理点击鼠标瞬间急停夺回控制权。

三平台 `2.7.1` 正式安装包与校验值（Windows 与 Linux 安装包完成 CI 静默安装与 `/health` 启动冒烟测试，并使用 Tauri 更新器私钥统一签名）：

- **Apple Silicon Mac（`LocalBrain_2.7.1_aarch64.dmg`）**：`83,118,665` 字节（本地签名，未 Apple 公证），SHA-256：`995b4dec30c1f185ff635286ee13aeee4076dab195266cd7a3c53418f4bc2ad6`
- **Windows x64（`LocalBrain_2.7.1_x64-setup.exe`）**：`44,820,856` 字节，SHA-256：`83e67220510c0141a148146f614a939f4206b7ba63bb216f1ed909b79c125f70`
- **Linux Debian amd64（`LocalBrain_2.7.1_amd64.deb`）**：`84,543,978` 字节，SHA-256：`e70e6f5f1f9736e037f65d55fb1855b622ed0a101557c5b86c1d82dba5b018fa`
- **Linux AppImage amd64（`LocalBrain_2.7.1_amd64.AppImage`）**：`161,958,392` 字节，SHA-256：`d38c12cc5a741125a46003f0ec7c79ba6ed0d447e2dcce57a0398e03bc9d0a2b`

*历史版本安装包已由上方 `2.7.3` 统一替代，请直接前往 [下载与更新：方寸智匣 LocalBrain 发行页](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest) 获取最新三平台签名包。*

## 把 Mac 变成 私有 AI 盒子

> 不是再造一个聊天网页，而是把本地模型、多媒体、文档和 Agent 工具收进同一个 Mac 工作台。

> [!note]
> 黑粉科技 HyphenTech · LocalBrain 1.9.4 · 2026-10-18 · 本页另有繁體中文与 English 版本（标题下方切换）

---

我做 LocalBrain，不是因为本地模型已经能打赢云端。同一个复杂任务，顶级云模型通常还是更聪明、更稳。真正让我头大的，是模型在一个目录，MLX 在一个终端，GGUF 又要另一套服务；转写、配音、生图、视频和文档还各有自己的运行方式。

所以目标一直没变：**不造一个更聪明的大脑，而是造一个更省心的本地 AI 总开关。** 这页正文写于 1.4.8，现行版本是 1.9.4。下面按页面走一遍，图都是 1.4.6 的真实界面（之后的版本陆续加了安全检查、办公文档、Splash 模型等，见文末「1.4.8 之后」「1.4.8 新增」「1.4.7 新增」）：任务过程全透明、生成文件和缓存可以指定位置并彻底清理、完整的三种界面语言。

> [!note]
> LocalBrain 的定位不是替代 Codex、Claude Code 或 OpenCode，而是给它们和内置对话提供一组可控、按需启动、尽量留在本机的模型与工具。

### ▍主页：一屏看清这台机器的内存账

打开软件，主页先回答三个问题：这台机器是什么配置，现在谁在占内存，还能再开什么。下图是我的 M5 Pro（64 GB 统一内存），正在跑 Qwen3.6-35B-A3B 的 Splash 版本。

![# 主页：芯片、统一内存、可用磁盘，内存条拆成「系统」和「AI 模型」两段；运行中的服务标明预计占用。](/obsidian-assets/localbrain-local-ai-box/v146-zh-CN-home.webp)

- **内存条拆两段**：系统占多少、AI 模型占多少、还剩多少，直接写出来。模型卡片上的「预估占用」来自模型体积，Splash 按体积的 1.1 倍估算。
- **启动前先仲裁**：内存仲裁会把已运行的后端和待启动的模型放在一起算，资源不够就明确拒绝，而不是先把系统撑爆再报错。
- **三种引擎一套开关**：MLX、llama.cpp（GGUF）和 Splash 用同样的方式启停。Splash 自带草稿模型做投机解码，能看图的模型会单独标出来。
- **多媒体后端按需启动**：语音转写、语音合成（含声音克隆）、图像生成、图像编辑、视频生成、音乐生成各占一张卡；空闲一段时间或内存吃紧时自动释放。

※ 这不是「内存越大就一定更快」的承诺。能不能开、开多大，最后以主页和发现页按本机算出来的数字为准。

---

### ▍发现：下载之前就知道能不能跑

大模型动辄几十 GB，下完才发现跑不动是最贵的试错。发现页的每张卡片把这件事前置了。

![# 发现页：能力标签、官方基准原始数字、量化档位与按本机算出的最低 / 建议内存，都在下载按钮之前。](/obsidian-assets/localbrain-local-ai-box/v146-zh-CN-discover.webp)

- **精选目录 40 多条**：语言、视觉、语音、图像、视频和音乐模型，按加入时间排列。卡片写明能力标签、官方基准的原始数字和出处（比如上图 Qwen3.8 2B 蒸馏版的 MMLU-CoT 0.283→0.548），以及每个量化档位的体积。
- **内存按本机算**：「最低 / 建议统一内存」不是抄模型卡，是结合本机内存和模型结构算出来的。
- **许可证放在下载按钮之前**：禁止商用这类比通常更严的限制会提前标出，并附原文链接，不留到下完才发现。
- **下载源测速**：ModelScope、HF-Mirror 和 Hugging Face 官方之间一键测速，选当次最快的；下载结束再做 SHA-256 校验，「体积看着对」但内容损坏的文件不会被当成成功。
- **已有模型不用搬家**：选中已经下载好的目录即可挂载，自动识别引擎、类别与上下文能力，不复制权重、不改动源目录。
- **登记前先核对身份（1.4.4 新增）**：用卡片上的「使用已有」选文件夹时，会先识别文件夹里到底是什么模型。确定对不上的直接拒绝，比如把视频模型包登记成图像编辑模型；只是名字或类别看着不一致，就把识别结果摆出来请你确认，改过名的文件夹照样能导入。我自己的机器上就查出过一条：图像编辑模型 Mage-Flow 的登记，指向的是一个 MiniMax H3 视频包的目录，而那个目录早就不在了。这种指向已不存在目录的旧登记，以前会被悄悄跳过，现在主页的「失效的模型登记」会列出来，一键移除，只删登记、不碰模型文件。

> [!note]
> **识别到不等于一定能启动。** 格式、模型架构、视觉投影文件和当前运行时都会影响兼容性；软件会尽量给出具体原因，不把「扫到了」包装成「肯定能跑」。

---

### ▍对话：从回答一句话，到交付一个文件

内置对话支持流式输出、附件、停止、会话持久化和本地工具。但我更在意的是：你让它改一个网页、做一份表格，它能不能真的交付，而且过程经得起检查。

![# 对话页（演示数据）：自检报错 → 只改一行判空 → 再自检通过；完成摘要给出 8 轮、9 次工具、2 次失败和四段耗时。](/obsidian-assets/localbrain-local-ai-box/v146-zh-CN-chat.webp)

上图是一段演示对话，但每一种显示都是 1.4.6 的真实界面：

- **每一步都摆出来**：读文件、列目录、联网检索、写文件、逐处编辑、网页自检，各自显示目标和耗时；复杂任务会先列计划，计划卡片注明「模型自记，非独立验收」。
- **失败不藏**：同一工具的重复调用合并成「页面自检 ×2」，但「1 次失败」照样写在旁边。图里模型第一次自检拿到页面报错，只改了一行判空，再自检才通过。
- **自检是真跑**：生成的网页会在无头浏览器里检查画布是否存在、动画帧是否推进、控制台有没有报错，不靠模型自己说「我检查过了」。
- **时间去哪了**：任务结束给出总用时、轮数、工具次数、失败次数，并把时间拆成预填、思考、输出、工具四段。
- **长任务不卡界面**：1.3.27 修掉了快模型长输出时界面卡死的问题，流式刷新和计量都做了节流。

文档任务还能直接交付 DOCX、PPTX、XLSX 或 PDF。没有真实生成文件时，零产物闸门会拒绝把任务报成「已完成」。

---

### ▍存储与清理：1.4 的主角

用了一个多月，我自己的机器上积了一堆看不见的东西：检查截图、任务检查点、日志、早期版本写进临时目录的图片和配音。1.4.0 把它们全部摆到了设置里。

![# 设置 · 存储与清理：产物目录和缓存目录都能换位置；按类别显示文件数与占用，勾选即可清理。](/obsidian-assets/localbrain-local-ai-box/v146-zh-CN-storage.webp)

- **两个目录都能换位置**：「产物目录」放生成的文档、图片、配音、视频、音乐和网络素材；「缓存目录」放日志、任务检查点、检查截图和临时文件。都可以改到外置盘。
- **换位置自动搬家**：同一块盘直接移动；跨盘先复制、核对无误，再把旧的移进废纸篓。
- **默认进废纸篓**：勾选清理时默认移进废纸篓，也可以选彻底删除；进废纸篓的文件夹名带着来源目录，一眼认得出是哪一类。
- **自动收敛**：日志总量、检查点天数、临时文件天数各有阈值，由程序后台定时执行，窗口没打开也照常清理。

图里的数字是我这台机器的实测：系统输出 13.3 MB、204 个文件，网页检查截图 27.9 MB、262 个文件。装上 1.4.0 后第一次自动收敛，移走了 145 个任务检查点和 35 组旧检查截图。我对照应用保存的会话列表逐个核对过，那 145 个检查点没有一个属于还在的会话。

---

### ▍接入：把本地能力交给别的 Agent

![# 集成页：本地 MCP 工具一键写入各客户端配置，本地模型通过 OpenAI 兼容接口对外提供。](/obsidian-assets/localbrain-local-ai-box/v146-zh-CN-integrations.webp)

- **本地 MCP 工具**：文档处理、语音转写、语音合成、图像、视频和联网研究，一键写入 Claude Code、OpenCode、Codex、DeepSeek Harness 的配置。只增改 `localbrain-*` 这几项，不动你的模型设置和其它 MCP；需要时一键恢复到写入前的原样。
- **本地模型当脑**：OpenCode、ScreenLex、DeepSeek Harness 可以通过 `127.0.0.1:11434/v1` 这个 OpenAI 兼容接口直接用本地模型，不需要 API key。
- **MCP 自检**：检查协议与工具发现是否正常，不加载模型、不占额外内存。

Codex 和 Claude Code 更稳的用法，是保留它们的云端推理模型，只通过 MCP 调用 LocalBrain 的本地工具。**LocalBrain 能提供接口和工具，但不能替第三方客户端解除它自身的模型或工具限制。**

---

### ▍三种界面语言，这次是真的补齐了

1.2.70 起就有简体中文、繁体中文和英文三种界面。但做这组截图时，我让截图台把英文界面上实际出现的中文逐条列出来，结果查出几十处漏网：模型目录里 26 条没有译文，确认框、数字和单位的拼接也有问题。这些之前的自动检查全是绿的，因为它们只认一种写法。

1.4.3 把这些补齐了，并把三类漏译方式加进了测试。1.4.4 又把约 1400 条英文逐条审校了一遍，改掉机翻腔和前后不统一的用词；思考档位、兼容性表、附件处理状态这类由程序拼出来的标签，在英文和繁体界面里也不再漏出简体。切换语言只翻译界面，不改对话、模型回答、代码和文件路径。

---

### ▍「私有」的边界：哪些留在 Mac，哪些仍然会联网

本地推理、转写和媒体生成可以留在 Mac 上，对话也只保存在这台电脑里。但「本地 AI」不等于「所有操作永远断网」：下载模型会访问模型源，联网检索会把查询发到搜索引擎，Codex 或 Claude Code 如果用云端模型，推理也不在本机。

文件工具默认只能读取你允许的目录。运行项目命令的能力默认关闭，打开后每次执行前都会弹窗确认，并写明「工作目录限制不等于系统沙箱」。1.4.7 新增的「访问网络设备」同样默认关闭，开启后模型才能发 HTTP 请求或用 SSH 连你 `~/.ssh/config` 里的设备，改动类操作每次也先请你确认。**私有不是一个标签，而是你能看清数据去向、授权目录和后端生命周期。**

| 如果你是这种情况 | 我的建议 |
| --- | --- |
| 本机已散落多套 MLX、GGUF、语音或媒体模型 | 适合，统一目录引用、启停、资源管理和清理 |
| 想让 OpenCode 或云端 Agent 调本地多媒体工具 | 适合，用集成页一键写入或复制配置 |
| 只有一两个 Ollama 模型，偶尔问几句 | 未必需要再加一层管理 |
| 期待本地小模型在所有任务上替代顶级云模型 | 不适合，本地的优势是控制、隐私和可复用，不是所有能力都更强 |

---

### ▍四步上手

- 从 **GitHub Releases** 下载最新 DMG，把 LocalBrain.app 拖进「应用程序」。

- 在「设置」安装需要的运行环境，选好界面语言、模型目录和下载来源。

- 在「发现」下载一个适合本机的模型，或把已有模型目录挂载进来。

- 回主页启动模型，用内置对话测一次；需要外部 Agent 时再去「集成」写入配置。

### ▍1.4.8 新增：第二个本地视频引擎 LTX-2.5

**写一句带引号的台词，视频里的人会把它说出来。** LTX-2.5 是和 MiniMax H3 并列的第二个视频引擎：文字、首帧、首尾帧都能生成带同步立体声的视频。它和 H3 共用同一套视频界面——时长同样是 1～30 秒，单次最长 10 秒，更长的自动分段接力（下一段以上一段的最后一帧作首帧，接缝处画面连续）；提示词模板、分段拼接和 MCP `generate_video` 都照常可用，模板在 LTX 上另有一套实测结论。参考机（M5 Pro 64GB）上 1024×576 的 4 秒约 2 分钟、10 秒约 6 分钟、20 秒约 12 分钟；峰值内存文生约 25 GB，带首帧或接力的 10 秒一段约 37 GB，放不下时自动逐块加载。参考图还是要用 MiniMax H3 REF2VA。

![# 视频生成面板选中 LTX-2.5：时长拉到 20 秒自动接力两段，提示写明单次 10 秒与接力时的台词重复；预估按段累加。](/obsidian-assets/localbrain-local-ai-box/v148-zh-CN-video-ltx25.webp)

**发现页一键下载，国内直连。** 43.4 GB，文件和 mlx-community 发布的一字不差；选 ModelScope 源即可直连——Hugging Face 上这两个仓是 Xet 存储，hf-mirror 只转发、不缓存。视频运行时 ltx-2-mlx 在首次启动时自动安装，约 404 MB。从 ModelScope 下载的模型现在也逐文件核对 SHA-256，之前只比大小。

**运行时默认的 54 GB 峰值，压到了 25 GB。** 同一段 4 秒视频，运行时默认参数下进程峰值 54 GB：它的 Gemma 编码器把缓存上限抬到内存的 90%，解码又从不分块。方寸智匣把缓存钳在 2 GiB、解码每块 5 个潜帧，峰值降到 25 GB，耗时不变。

### ▍1.4.7 新增：文档能出八种格式，以及「访问网络设备」

**文档不再只有 DOCX 和 PDF。** 让模型「写一份文档」时，现在还能直接产出 Markdown、HTML、TXT、RTF、ODT 和 EPUB。更要紧的是所有格式都先过一道清洗：模型写来的内容里那些 `{"type":"markdown", ...}` 包装、被转义的换行、零宽字符会先被拆掉、还原、清掉，再变成真正的标题、（能嵌套、能带勾选框的）列表、表格和代码块——不是把一段原始 JSON 塞进 Word。这修的是一个真实翻车：一份让它「写一个浏览器三维飞行游戏」的需求，因为其中一句「创建阶段 0 文档」被整个派给了文档工具，结果几百行源码被塞进八个内容没清洗的 DOCX。现在这类写代码、做工程的活会交给能真正写工程文件的通用代理，除非你点名要 DOCX、PDF、EPUB 这样的文件格式。

**遇到难点能联网查、能 SSH 配置别的机器。** 新增的「访问网络设备」开关默认关；打开后，模型能发 HTTP 请求调 API 或读接口、用 SSH 在你 `~/.ssh/config` 里的设备上执行命令和传文件、检查连通性与 TLS 证书、查看本机网络状态。SSH 只用密钥登录，方寸智匣不碰也不保存密码。权限按对话来：查看类操作直接放行，会改动的（重启服务、改配置、上传文件、POST/PUT 之类）每次先请你确认，你也可以在某个对话里开启完全信任，之后不再逐次打断。它和「联网检索」是两件事、各自独立——那一项是查网页，这一项是动别的机器；扫端口、抓包这类对别人网络做探测的能力，没有做。

### ▍1.4.8 之后：安全检查、办公文档、社区模型、下载体验（现行 1.9.4）

正文与截图停在 1.4.8，之后的版本各有专题文章，这里只把主线列出来：

- **授权网络安全检查（1.5～1.6）**：工作区安全审查与授权网络检查两个入口，固定参数向量、隔离沙箱执行、本地靶场反向验证，全程 fail-closed。详见[[localbrain-network-security|网络安全测试]]。
- **办公文档保格式（1.6.8）**：DOCX / XLSX / PPTX 的保格式编辑与模板填充，「按表格填入、不改原格式」。
- **对话里直接调多媒体（1.8.0）**：模型运行时，语音、转写、图片、音乐、视频进同一个任务代理。详见[[localbrain-media-chat-180|对话媒体调用]]。
- **Splash 社区模型（1.8.x）**：社区四位模型的下载、组装与启动，支持魔搭传输、断流自动续传与固定提交哈希核对。
- **下载速度显示（1.8.8）**：进度里直接显示实时速度与预计剩余时间；断流后撤下旧读数并提示等待数据，不再出现虚高或滞留的假速度。
- **技能与长期记忆（1.8.9）**：发现其他代理的资料位置，选择只读挂载或复制导入，在软件内编辑，并分别设为自动、仅手动或关闭。模型目前可以检索和读取这些资料，不能自行新建或启用内部技能与记忆。
- **上下文整理（1.9.1）**：长聊天像一叠聊天记录：程序保留原文，另写一份接续提纲。达到条数或容量阈值后增量合并摘要，也可以在空闲时点“立即压缩”；工具会话使用精简中文摘要，恢复不重执行已完成工具。安装版本轮自动整理约2.97秒、手动约2.48秒，只代表本次样例；摘要仍可能漏细节。

- **配置与界面修复（Mac 1.9.3）**：恢复外部客户端配置时只回退受管字段，空备份保留后来新增项，格式错误则保留原文件和备份。主页失焦暂停轮询，发现页切窗不再扫描目录；会话可搜索和改名，列表与附件减少无关刷新。媒体内存冲突可手动切换，语言模型停止失败时不继续启动媒体。Windows／Linux 保留各自1.9.2版本。

---

- **个人设备只读检查（Mac 1.9.4）**：手机、电脑、嵌入式和固件分开登记，先批量加入名单，再到对话里补充要求并手动发送。Android只采集已授权的系统/补丁信息，电脑查询本机安全状态，网络设备限制少量授权端口；固件只做指纹、单线程识别或离线组件匹配。模型不能自选任意路径或借其他工具扩大范围。依赖与漏洞库缺失会明确提示，不把失败当零漏洞；本机与离线样例已验证，真实手机和嵌入式硬件仍待实测。

#### LocalBrain 2.7.6

方寸智匣：把 Mac、Windows、Linux 上的本地模型、多媒体、文档、实时语音和 `HyphenControl` 桌面操控收进同一个工作台。

> [!note]
> 平台 macOS 13.0+（Apple Silicon 现行 2.7.6）· Windows 10/11 x64 / Linux amd64（现行 2.7.4） · Mac 安装包 `LocalBrain_2.7.6_aarch64.dmg`

[下载与更新：方寸智匣 LocalBrain 发行页](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest)

当前 Mac 安装包的 SHA-256 是 **`e0d25f2788b85168dae954880e72bb822660d954311dc0323e9985cc2d7497eb`**。它使用开发签名，尚未完成 Apple 公证；首次打开被 Gatekeeper 拦截时，先确认下载来源和哈希，再用下面的命令移除隔离属性。

```shell
xattr -dr com.apple.quarantine /Applications/LocalBrain.app
```

*只对从官方 Releases 下载且已核对哈希的安装包使用。*

如果它帮上了忙，侧栏「关注黑粉科技」里的「赞助」可以看到微信赞助码；赞助完全自愿，不影响任何功能。

> **// 云端模型负责把复杂问题想明白，本地工具负责把你的文件、模型和工作流握在自己手里。这两件事不冲突。**

---

> [!note]
> 最后的选择很简单
> 
> 如果你的本地模型和工具已经多到开始反过来管理你，LocalBrain 能省下的就不只是几条命令，而是每次重启、换模型、换任务、清缓存时重复折腾的时间。如果你只需要偶尔聊几句，保持现在的简单工具就好。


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
