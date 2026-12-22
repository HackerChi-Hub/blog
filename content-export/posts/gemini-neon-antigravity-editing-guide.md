---
title: Gemini 4 Neon 自动剪辑教程：Editroom、HyperFrames、网感口播三条路
slug: gemini-neon-antigravity-editing-guide
status: published
date: 2026-12-01
updated: 2026-12-01
summary: 把 Gemini 4 Neon 与 Antigravity 接入剪辑：Editroom 操作时间轴，HyperFrames 做代码动效，逐字时间轴加对标视频完成网感口播。附提示词、排障与权限边界。
categories:
  - 学习思考
tags:
  - AI
  - 热点速递
legacy_paths: []
article_type: article
cover: /obsidian-assets/gemini-neon-antigravity-editing-guide/cover-a05ac27e41.jpg
brand_slogan: 让AI成为你的超能力
---

> [!abstract]
> Editroom、HyperFrames、网感口播三条路，一次讲清怎么选、怎么接、怎么验收
> 黑粉科技｜2026年12月1日

　　一条口播原片丢进去，AI 自己看素材、切镜头、加字幕、配乐，最后还能回头挑毛病——这类演示最近越来越多。可真到自己电脑上，最先卡住的往往不是模型，而是**到底该让谁剪、用什么工具接、交出来的是时间轴还是一段不能再改的 MP4**。

　　这篇整理自 Leaf Yeah!（@leaf_sanren）11月30日发布的[公开教程](https://x.com/leaf_sanren/article/2127390179979850070)，再对照 Google、Editroom、HyperFrames 和 SeeCut 的官方资料重排。原作者的演示仍归原作者，咱们把能复用的流程、容易踩的坑和更稳妥的起步方法拆开。

![原作者教程封面](/obsidian-assets/gemini-neon-antigravity-editing-guide/image-original-cover-5a2c7d632e.jpg)

## 先把四个角色分清，才知道该装什么

　　**Gemini 4 Neon 是模型，Antigravity 是调用模型和工具的智能体环境。** Neon 负责理解素材、分析参考片、写代码和判断下一步；Antigravity 负责读写项目文件、运行命令、连接 MCP。它们都不是传统剪辑软件。

　　真正改变素材的，是下面两类工具：Editroom 直接操作多轨时间轴；HyperFrames 把 HTML、CSS、JavaScript、视频和音频按时间逐帧渲染成 MP4。一个更像把遥控器交给 AI，另一个更像让 AI 把画面写成可重复运行的工程。

| 名字 | 在这条链路里做什么 | 最终交给你的东西 |
| --- | --- | --- |
| Gemini 4 Neon | 理解参考、拆解风格、生成代码、做判断 | 分析、规则、代码或修改意见 |
| Antigravity | 调用模型、文件、命令和 MCP 工具 | 可追踪的操作过程 |
| Editroom | 导入素材、上轨、剪切、字幕、转场、混音 | 仍能手动修改的剪辑工程 |
| HyperFrames | 把网页与媒体按时间轴逐帧渲染 | MP4 + 可修改的代码工程 |

　　还有一个容易传偏的点：Gemini 的确支持视频和音频输入，但[官方视频理解文档](https://aistudio.google.com/docs/video-understanding)写得很清楚，默认静态模式仍按 **1 FPS** 抽帧。Neon 也支持主动开启的 agentic video understanding，让模型按需查看时间线和片段。**能输入视频，不等于永远逐帧看完；快速切镜和细小动作仍要人工复核。**

![原作者总结的三条路线](/obsidian-assets/gemini-neon-antigravity-editing-guide/image-routes-453b8c9735.jpg)

## 开工前先做小样，别一上来就全自动跑长片

　　第一次跟做，准备一段 **20–30 秒**的自有口播，或者两段足够短的对比素材就够了。再建一个独立项目目录，把原片、参考视频、代码和输出都放进去。目标不是立刻做完整节目，而是先得到一个能播放、能检查、能继续修改的小结果。

　　Antigravity CLI 里可以先用 `agy models` 看当前账号实际可用的型号，再通过 `/model` 选择 Neon。长任务建议保留沙箱和权限确认；`--dangerously-skip-permissions` 的官方含义是自动批准全部工具请求，不适合直接对着整个工作目录长期运行。

```bash
agy models
agy --mode auto --sandbox
# 进入 CLI 后执行：
/model
/permissions
```

先核实模型、自动模式和权限；沙箱不可用时按提示逐项确认

> [!warning]
> 原文提供了带 `--dangerously-skip-permissions` 的一键别名。它会跳过工具审批，别把“省确认”置于文件安全之上。优先用 `auto + sandbox`，并只为当前项目开放必要目录和 MCP 工具。

　　素材超过一分钟，先切出最有代表性的一段；参考片只保留你想学习的色彩、构图、节奏和镜头功能。**先让 20 秒跑通，比让整条片子在错误方向上自动忙半小时更省时间。**

## 路线一：Editroom，让 AI 改时间轴，你保留最后手感

　　手里已经有原片、B-roll、字幕或音乐，希望 AI 做完以后还能自己拖两下，Editroom 是最直接的一条路。它是免费开源的 Mac 剪辑器，具备素材库、多轨时间线、调色、转场、自动字幕和音频混合，并通过 MCP 把剪辑动作开放给 Agent。

![Editroom 官方界面](/obsidian-assets/gemini-neon-antigravity-editing-guide/image-editroom-ui-787db5347f.webp)

　　当前官方要求是 **macOS 14 或更新版本，并使用 Apple Silicon Mac**。它与 Intel Mac 上跑代码渲染不是同一套系统条件，别拿别人的低内存动效经验推断这台机器也能安装 Editroom。

### 第一步：先接 MCP，再做一个左右对比小视频

　　当前 [Editroom 官方 README](https://github.com/robbietilton/Editroom)提供 Settings › Magic 的连接方式；原教程还给出了 Editroom 的 stdio MCP 启动命令。若你的当前版本仍提供该入口，可在 Antigravity 工作区的 `.agents/mcp_config.json` 中这样登记，然后用 `/mcp` 检查是否真的发现工具：

```json
{
  "mcpServers": {
    "editroom": {
      "command": "/Applications/Editroom.app/Contents/MacOS/Editroom",
      "args": ["--mcp"]
    }
  }
}
```

MCP 配置示例；以当前 Editroom 版本实际提供的入口为准

　　连接成功以后，先别让它同时开一堆客户端。用一个连接把“原片在左、成片在右、顶部加标题、重复音轨静音”做完，确认时间轴还能编辑，再考虑多连接分工。

```text
连接本地 Editroom MCP，先用 /mcp 或等效方式确认 editroom 已启用。
读取 <素材文件夹>，先列出素材真实时长、帧率和音轨，不要直接上轨。
最小任务：
1. 原片放左、成片放右，顶部加短标题；
2. 原片重复音轨静音，保留一条清晰主音轨；
3. 每段时长对齐到整数帧，转场两侧不能留 1 帧缝隙；
4. 剪完从头播放并截取关键画面给我看，先不要导出；
5. 保留可编辑时间轴，等我确认后再精修。
```

Editroom 最小任务提示词

![原作者演示：不同 Agent 光标操作同一时间轴](/obsidian-assets/gemini-neon-antigravity-editing-guide/image-editroom-agents-cd093452fc.jpg)

　　原教程里出现过多个光标同时拖素材的画面。**多光标代表多个 MCP 客户端在分工，不等于速度会随连接数线性增长。**素材时长、轨道冲突和音轨链接没处理好，人越多反而越容易撞车。

### 这些报错，多半不是模型笨，是时间轴条件没对齐

- **转场提示 “Nothing ends where this clip starts”**：先检查两段素材首尾是否差了 1 帧，再按实际帧率对齐时长。
- **素材被吞或互相覆盖**：同轨放置前先量真实时长，明确写入开始时间和持续时间，不让 Agent 凭文件名猜。
- **画面跑出屏幕**：位置参数按当前工具定义填写，先用中心点和小范围移动验证，不直接套像素坐标。
- **打开后全是旧轨道**：先保存当前工程，再处理自动恢复；不要为排障直接删掉旧工程目录。
- **声音丢块或重复**：把需要独立控制的声音抽出来放到单独音轨，再检查视频与音频的链接状态。
- **画面能看但不好用**：让 Agent 交回时间轴，你自己做最后一轮节奏、遮挡和音量调整。

## 路线二：HyperFrames + 动效库，把视觉参考变成代码工程

　　需要片头、数据动画、产品发布短片或一段可复用的 B-roll，HyperFrames 更合适。它不替你“生成一段现实视频”，而是把网页、文字、图片、视频和动画组织成工程，再确定性渲染出来。改一个字、一种颜色或一个镜头，都能回到代码里改。

　　官方开源 CLI 需要 **Node.js 22.19+ 和 FFmpeg**。先安装官方技能，再初始化一个独立项目：

```bash
npx skills add heygen-com/hyperframes
npx hyperframes init my-video
cd my-video
npx hyperframes preview
npx hyperframes render
```

HyperFrames 官方最小流程；首次安装先看交互选项

　　想让画面脱离“AI 默认审美”，参考比形容词管用。可以看 [HyperFrames 官方示例](https://hyperframes.heygen.com/examples)、[video-shotcraft 镜头库](https://github.com/Vincentwei1021/video-shotcraft)或 [vibe-motion/skills](https://github.com/vibe-motion/skills)。

　　后者页面没有明确列出统一许可证，商用前逐个核对，不把“能下载”误当成“可随意使用”。

![video-shotcraft 官方镜头库示例](/obsidian-assets/gemini-neon-antigravity-editing-guide/image-shotcraft-032b96337f.webp)

　　原作者那条 22 秒演示把 20 种动效塞进同一条片子，适合展示能力边界；真正做项目时，没必要把风格数量当目标。抽帧能看到其中一种半调纸拼贴效果，真正决定能不能用的是它是否服务当前那句话。

![原作者动效演示｜8秒处有效抽帧](/obsidian-assets/gemini-neon-antigravity-editing-guide/image-vibe-grid-20b847e079.jpg)

　　**先找参考，再做初版；先截图检查，再渲染终版。** 字是否溢出、鼠标是否挡住主体、循环动画在截图时是否刚好空白，这些都不是“代码没报错”能发现的问题。

![原作者自查：修正鼠标遮挡位置](/obsidian-assets/gemini-neon-antigravity-editing-guide/image-vibe-review-682af2c24c.jpg)

```text
用 HyperFrames 做一条 <时长> 秒、<画幅> 的动效小样，主题是 <主题>。
视觉参考：<仓库地址或参考视频路径>。先拆它的配色、构图、字体和动效节奏，再说明准备复用哪些规则。
执行要求：
1. 电脑内存有限时优先 2D 画布，一次只渲染一条，不并开多个 3D 场景；
2. 先做预览，不直接出终版；
3. 在关键时刻截图检查文字溢出、元素相撞、遮挡主体和空白帧；
4. 修正后再渲染，保留代码工程和素材；
5. 音效与 BGM 只使用来源和许可清楚的素材，人说话时降低背景音量。
```

HyperFrames 小样提示词

　　完成一个阶段就保存工程版本，再换任务时清空无关上下文。这样做的好处很实际：下一版改崩了能退回去，配声音时也不用让模型继续背着前面一长串画面讨论。

## 路线三：网感口播，先拆“哪句话配什么画面”

　　真人口播或数字人口播最难的地方，不是把字幕贴上去，而是决定**什么时候让人出镜，什么时候切去证据、对比、拼贴或关键词**。原作者这条路线用一条对标视频拆风格，再用逐字时间轴把画面卡在真正说出口的词语上。

![原作者演示：参考风格与复刻成片对照](/obsidian-assets/gemini-neon-antigravity-editing-guide/image-talking-style-9436716457.jpg)

　　这里复刻的是节奏和视觉规则，不是把别人的内容逐帧搬过来。原片和你的文案长度不同，真正要学的是色板、镜头功能、字幕位置、画面密度和切换时机。人脸、声音、音乐与视频片段仍要有使用权。

### 正确顺序：时间轴 → 视觉编排表 → 小样 → 整条复核

- **逐字时间轴**：用 faster-whisper 等工具拿到词级时间，后续弹字、音效和切镜对准关键词，而不是统一卡在句首。
- **拆参考规则**：记录参考片用了哪些颜色、什么句子配什么画面、人物贴纸放在哪里、多久换一次视觉。
- **先写视觉编排表**：每段写明时间范围、关键词、A-roll 或 B-roll、画面内容和音效；在表上改，比渲染后返工便宜。
- **再做小样**：原片按框架的原生视频播放方式接入，避免拆成图片后口型对不上；先验证一小段，再扩展。
- **最后看完整视频**：截图只能发现布局和遮挡，卡顿、声画错位、背景音量压不住人声，必须靠整条播放检查。

　　原作者给的示例参数是 1080×1920、60 帧竖屏，A-roll 与 B-roll 每 **2–3.5 秒**交替。可以把它当起步参考，不用把每个视频都剪成同一种频率；信息没讲完就硬切，观众照样累。

![原作者修正：红章从遮挡人物移到上方](/obsidian-assets/gemini-neon-antigravity-editing-guide/image-talking-fix-e977270f19.jpg)

```text
1. 用 faster-whisper 把 <口播.mp4> 转成逐字时间轴，标出关键词出口时间。
2. 分析 <对标.mp4> 的色板、构图、字幕、贴纸、镜头功能和切换节奏，不复制其具体文案与素材。
3. 先写《视觉编排表》：每段列出时间范围、关键词、A-roll/B-roll、画面内容与音效；人物镜头不挡脸。
4. 用 HyperFrames 做一小段竖屏小样，原片使用原生视频播放，保证口型同步。
5. 每个镜头截图检查文字溢出、元素相撞、挡脸、黑边和空白帧，修完再渲染。
6. 整条播放复核声画同步与节奏；BGM 和音效在人说话时降低，保留最终工程。
```

网感口播小样提示词

　　想少写一点底层规则，可以继续看原作者的 [SeeCut](https://github.com/YeJe-cpu/SeeCut)。它已经整理了素材理解、证据截图、视觉编排、HyperFrames 渲染和看片返工流程；但其许可为 **PolyForm Noncommercial 1.0.0**，商业使用之前先看许可，不把开源两个字等同于任意商用。

## 三条路怎么选，又怎么串成一条完整工作流

| 你现在的起点 | 优先路线 | 为什么 | 验收重点 |
| --- | --- | --- | --- |
| 已有原片、音乐、B-roll | Editroom | 直接操作素材和轨道，后续可手调 | 时间轴仍可编辑，音轨不丢 |
| 需要片头、图表或动效零件 | HyperFrames | 代码工程可复用、可修改、可重渲 | 无空白帧，文字不溢出 |
| 已有真人或数字人口播 | 时间轴 + 编排表 + HyperFrames | 先把语言节奏翻译成镜头，再施工 | 声画同步，风格服务内容 |
| 既要动效又要时间轴精修 | 组合使用 | 先做零件，再进口播工程统一排 | 工程、素材、声音和最终成片一致 |

　　如果你还想把“生成原片”也接进来，可以接着看[ Gemini 4 + Antigravity 自动出片闭环](https://hyphentech.top/gemini-4-antigravity-auto-video-pipeline/)。那篇解决素材生成，这篇解决生成以后的剪辑和验收，别把两件事压成一个“一键完成”。

![原作者踩坑清单](/obsidian-assets/gemini-neon-antigravity-editing-guide/image-six-notes-9757cfc8d9.jpg)

　　第一次动手，选一段自己的 20–30 秒素材，只做一个小样。能在预览里完整播放，画面没有空白帧，文字没有挡脸，声音没有盖住人声，工程还能继续改，这一轮就算成了。

　　**AI 剪掉的是重复操作，参考、审美和最终责任仍在人手里。** 把这一点守住，自动化才真正省工。

## 主要查证来源

- [Leaf Yeah! 原教程：Antigravity + Gemini 4 自动化剪辑](https://x.com/leaf_sanren/article/2127390179979850070)
- [Google DeepMind：Gemini 4 Neon 模型卡](https://deepmind.google/models/model-cards/gemini-4-neon/)
- [Google：Gemini 视频理解文档](https://aistudio.google.com/docs/video-understanding)
- [Antigravity：CLI 命令与参数](https://antigravity.google/docs/cli/reference)
- [Antigravity：MCP 配置](https://antigravity.google/docs/mcp)
- [Antigravity：权限与沙箱](https://antigravity.google/docs/permissions)
- [Editroom 官方开源仓库](https://github.com/robbietilton/Editroom)
- [HyperFrames 官方开源仓库与快速开始](https://github.com/heygen-com/hyperframes)
- [SeeCut 网感口播精剪](https://github.com/YeJe-cpu/SeeCut)
- [video-shotcraft 镜头配方库](https://github.com/Vincentwei1021/video-shotcraft)
- [vibe-motion/skills 动效技能库](https://github.com/vibe-motion/skills)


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
