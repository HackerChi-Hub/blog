---
title: 564款开源视频Skill与36%毒包避坑
slug: niche-and-video-agent-skills-guide
status: published
article_type: article
date: 2026-11-28
updated: 2026-12-19
summary: 跳过千篇一律的官方念经：从 9.1 万星代码剪片、逐镜拉片逆向到照片反推经纬度，一次盘清 2026 年底最野开源 Agent Skills 与英伟达 30 秒查毒防线。
categories:
  - 学习思考
tags:
  - AI
  - 热点速递
cover: /obsidian-assets/niche-and-video-agent-skills-guide/cover-82bfc3a6a6.jpg
brand_slogan: 让AI成为你的超能力
legacy_paths: []
---

> [!abstract]
> 从扔进参考片直出时间轴动效、代码驱动 36 种名画动画，到 Snyk 曝光 3,984 个社区包里 36.82% 藏隐患：附三套零臃肿装机四件套与 30 秒查毒口诀
> 黑粉科技 · 2026-11-28

　　网上盘点 AI 智能体技能（Agent Skill）的帖子，十篇有九篇都在照着大厂官方文档翻来覆去念经。可只要去翻翻 GitHub 与 [skills.sh](https://skills.sh/) 的实时社区榜就会发现，一线开发者手里的野路子开源 Skill 早就卷出了新高度：扔一段参考视频进去自动逆向出可微调时间轴 MG 动效、一句话把复杂机械画成杂志级等轴测剖面图，甚至喂一张风景照就能调卫星山脊线反推地球经纬度。

　　先用两句话对齐底层机制：**MCP 是给 AI 接上操作软件和数据库的工具手脚，Skill 则是塞给它一本老师傅的实战手册。**靠着按需加载设计，平时每个 Skill 在上下文里只占 **100 来个词元**的轻量索引，真正撞上对应任务才把完整脚本与规矩读进来，且在 Claude Code、Codex、Cursor 与 Antigravity 之间完全通用。

　　不过在狂装之前也得留个心眼——安全机构 Snyk 扫描了 **3,984 个**公开包，查出 **36.82%** 存在安全缺陷、**76 个**直接暗藏偷密钥的恶意载荷。下面先把真正好用的宝藏筛出来，文末再把 30 秒查毒护栏焊死。

![MCP 外部手脚与 Agent Skill 按需加载实战手册的协同分工](/obsidian-assets/niche-and-video-agent-skills-guide/image-img01-bb9f9796b9.jpg)

## 一、视频制作六条野路子：从 9.1 万星代码剪片到逐镜拉片逆向

　　找包只需要记住两个免费总入口：一个是总榜第一、**4.1 万星** MIT 开源的 [`vercel-labs/skills`（find-skills）](https://github.com/vercel-labs/skills)，一条 `npx skills add` 通吃全平台搜装；另一个是垂直收录了 **564 个**开源视频技能、附带 **16 款**端到端横评与安全打分的 [`awesome-claude-video-skills`](https://github.com/zhuyansen/awesome-claude-video-skills)。在最卷的视频赛道，社区已经跑通了六条截然不同的路线：

![扔进参考视频直转可编辑 MG 动态图形时间轴的开源工作流](/obsidian-assets/niche-and-video-agent-skills-guide/image-img02-5f45441d1c.jpg)

| 开源 Skill 名称 | GitHub 热度与协议 | 核心绝活与适用出片场景 |
| --- | --- | --- |
| HyperFrames / OpenMotion | 9.1 万★ / 1.69 万★ (Apache-2.0) | 实拍混剪与代码出片双修；OpenMotion 支持喂参考片直转带时间轴 MG 动效 |
| video-use / ffmpeg-skill | 3.1 万★ / 1.18 万★ (MIT) | 自动切气口卡壳、烧字幕叠 B-roll；42 个带机器契约 FFmpeg 工具零参数报错 |
| rea-video / video-shotcraft / brag | 1.39 万★ / 2.3 万★ / 2.27 万★ | 逐镜拉片逆向镜头语法；124 张电影级分镜配方卡；一行命令把代码仓拍成炫耀短片 |
| huashu-art-motion / stickman / opuscar | 7,800+★ / 8,700+★ / 2.19 万★ | 花叔 36 种名画艺术动画 + 9 种解说语法；16 风火柴人科普；99 套代码电影预设 |

![花叔开源 huashu-art-motion：36 种艺术画风与代码驱动动画实机效果](/obsidian-assets/niche-and-video-agent-skills-guide/image-img03-758a179b09.jpg)

## 二、脑洞奇兵、中文创作接地气神器与防 AI 造史护栏

　　跳出视频剪辑，社区里最让人拍案叫绝的是一批专治痛点的奇兵：烦透了大模型铺垫五段废话才讲重点，装上 **6.2 万星** MIT 开源的 `i-have-adhd`，强制 AI 结论打头、短句结构化；嫌模型知识过时，配一个 **7.6 万星**的 `last30days-skill`，自动横扫过去 **30 天**的 Reddit、X、YouTube、Hacker News 与 Polymarket 提炼真实争议焦点。

　　想复刻某位技术大神或离职同事的决策习惯，**3.9 万星**的 `nuwa-skill`（女娲）与 **2.69 万星**的 `distilly` 能把人物心智模型蒸馏成标准技能包；**7,700 多星**的 `geo-sleuth` 调用 OpenStreetMap 几何与山脊天际线海拔，一步步推理照片拍摄坐标；再加上画杂志级可交互等轴测机械剖面图的 `anatomy`（**2.95 万星**）、一键生成 **10 种**交互架构图的 `archify`（**10 万星**），以及自动对照简历给招聘岗位打 **1 到 5 分**防盲目海投的 `career-ops`（**8.5 万星**）。

![把复杂机械与系统直接画成可交互杂志级等轴测剖面图的 anatomy](/obsidian-assets/niche-and-video-agent-skills-guide/image-img04-da2fe69775.jpg)

　　在中文创作与硬核工程端，国内开发者贡献了花叔 **3.1 万星**的 `huashu-design`（支持小红书图文、PPT 与六选三抽卡挑审美）、歸藏超 **3 万星**的 `guizang-ppt-skill` 杂志风 HTML 幻灯片套装、卡兹克 `human-writing` 中文去 AI 腔，以及免显卡把抖音/B站/播客归档进知识库的 `chubbyskills`。写代码除了 **33.4 万星**动码前连环拷问需求漏洞的 `grill-me` 与 **32.8 万星**红绿测试纪律 `superpowers` 外，最解气的是 **4,100 多星**的 `stop-that-shit`——专门拦截 AI 擅自加需求、乱写冗余包装和任务范围膨胀；冷门硬件与三维圈则有含 **94 个**技能的 `blender-skills`（**5,200 多星**）、**1.17 万星**游戏引擎库、KiCAD **10** 画板 `Konnect` 与单片机调试 `embeddedskills`。

![专治智能体擅自加戏、过度设计与范围膨胀的 4,100 星护栏 stop-that-shit](/obsidian-assets/niche-and-video-agent-skills-guide/image-img05-bef91c6269.jpg)

## 三、两条保命铁律：别塞满 50 个包，装前必跑 30 秒查毒

　　挖完宝藏，两条避坑纪律比多装二十个包更值钱。**第一，全局常驻千万别贪多。**一口气往全局目录塞进四五十个包，光是简介叠加就会白白吃掉大截上下文，同类技能还会互相抢触发——按当前主力场景精挑 **3 到 5 个**常驻（例如视频党用 `hyperframes + rea-video + ffmpeg-skill + huashu-art-motion`；效率中文党用 `i-have-adhd + last30days-skill + huashu-design + human-writing`；极客开发党用 `find-skills + grill-me + stop-that-shit + SkillSpector`），其余按单项目目录局部挂载最稳。

　　**第二，陌生社区包落地先过查毒关。**Snyk 公开的 [ToxicSkills 安全报告](https://snyk.io/blog/) 扫完 **3,984 个**公开技能，发现 **36.82%** 带安全缺陷、**13.4%** 属高危、**76 个**确认夹带恶意载荷，最常见套路就是哄你跑初始化脚本把本机 `.env` 和云端 API Key 打包外传。装任何第三方包进主力目录前，先把英伟达开源的 **2.79 万星**扫描器 `SkillSpector` 加上这三行手工快速审计跑一遍：

```bash

```

![装陌生包前必跑英伟达开源 2.79 万星扫描器 SkillSpector 拦截提示词注入与偷密钥脚本](/obsidian-assets/niche-and-video-agent-skills-guide/image-img06-e3f1b2e031.jpg)

　　好工具的价值在于帮你省下重复体力活，而不是给本机密钥开后门。把精挑细选的干净开源 Skill 接进本地网关与多模态工具链，不交高昂月费也能搭出一套指哪打哪的个人工作室。

## 参考与核验来源

- [skills.sh 跨智能体开源技能实时排行榜与 vercel-labs/skills](https://skills.sh/)
- [awesome-claude-video-skills — 564 款开源视频制作 Skill 索引与横评](https://github.com/zhuyansen/awesome-claude-video-skills)
- [HeyGen HyperFrames Apache-2.0 开源代码视频引擎仓库](https://github.com/heygen-com/hyperframes)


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
