---
title: 3B本地读穿验证码：25年人机攻防拆解
slug: hacker-archaeology-ep08-captcha-25-years
status: published
article_type: article
date: 2026-12-10
updated: 2026-12-19
summary: 全网人类为点验证码白干 8.19 亿小时、折合 61 亿美元工资；如今一台笔记本跑 3B 开源视觉模型 3.7 秒即可读穿经典扭曲字符。复盘 25 年人机边界迁移。
categories:
  - 学习思考
tags:
  - AI
  - 热点速递
cover: /obsidian-assets/hacker-archaeology-ep08-captcha-25-years/cover-1d3087dd0e.jpg
brand_slogan: 让AI成为你的超能力
legacy_paths: []
---

> [!abstract]
> 从 1998 年 AltaVista 专利、替《纽约时报》免费录入旧报的 reCAPTCHA，到 M5 Pro 本机 3B 视觉模型实测：那条押了四分之一个世纪的不对称性还剩多少？
> 黑粉科技 · 2026-12-10

　　每天上网点掉十几个验证码框的时候，很少有人算过全人类到底在上面耗掉了多少生命。2023 年发表在预印本平台上的一项历时 **13 个月**的追踪研究（[arXiv:2311.10911](https://arxiv.org/abs/2311.10911)）给出了一组让人倒吸凉气的统计：全球网民累计在验证码上白干了 **8.19 亿个小时**，按工时折算相当于 **61 亿美元**的工资。

　　更戏剧性的是我刚在手头这台 M5 Pro 笔记本上跑完的一组对照实验：拿维基百科档案里那张 2005 年前后的经典 **Gimpy-R** 扭曲验证码原件（四个字母标准答案 `smwm`），喂给当年同代的老牌开源 OCR 引擎 `tesseract`，**0.05 秒**吐出一串乱码 `SIfceeD`，四个字母一个都没蒙对；转头换成我本机离线跑的 **30 亿参数（3B）**4-bit 量化开源视觉模型 `Qwen2.5-VL`，连带模型加载一共只花 **3.7 秒**，当场念出 `smmm`（4 认对 3），换一张捷克语验证码原件更是把加粗词一把读穿。

![从 1998 年专利原型到 AI 代理时代的验证码 25 年四幕演进脉络](/obsidian-assets/hacker-archaeology-ep08-captcha-25-years/image-img01-f848903919.jpg)

## 一、命名之前的五年前传与一条押了 25 年的赌注

　　流传最广的一个误会，是以为验证码诞生于 2003 年的学术界。其实名字确实是 2003 年起的，但工程图纸早了整整 **5 年**。

　　1998 年 4 月 13 日，当年如日中天的搜索引擎 AltaVista 提交了编号 **[US6195698B1](https://patents.google.com/patent/US6195698B1/en)** 的美国专利《选择性限制计算机系统访问的方法》，发明人名单里站着 Lillibridge、Bharat 和 Abadi，第一段就写死了初衷：只准人类访问服务器，把自动脚本拦在门外。

![2000 年 idrive 商用测试与 2001 年 PayPal CTO Max Levchin 全面铺开防刷](/obsidian-assets/hacker-archaeology-ep08-captcha-25-years/image-img02-81742027ce.jpg)

　　2000 年 idrive 网站率先用扭曲文字保护注册页（即 Gausebeck-Levchin 测试），2001 年 PayPal 在 CTO Max Levchin 推动下全面商用防刷。直到 2003 年，卡内基梅隆大学的 Luis von Ahn 联手图灵奖得主 Manuel Blum、Nicholas Hopper 与 John Langford 在欧洲密码学大会 EUROCRYPT 发表论文《[CAPTCHA: Using Hard AI Problems for Security](https://link.springer.com/chapter/10.1007/3-540-39200-9_18)》（第 **294 至 311 页**），才正式把 **CAPTCHA** 钉进计算机词典，并立下整个学科的设计宪法：**用困难的 AI 问题做安全**——这道题必须对人类容易到不费吹灰之力，对机器难到算力破产。

　　这条“人是便宜玩家、机器是昂贵读者”的不对称性，在图像时代塌得比谁都快。2007 年微软研究院推出 **ASIRRA** 猫狗大图分类验证码，论文测出人类 **30 秒内**通过率高达 **99.6%**；结果深度学习卷积网络一抬头，这张猫狗防线只活了 **6 年出头**，就在 2014 年 10 月宣告关停。

## 二、reCAPTCHA 的天才阳谋：全网网民顺手替《纽约时报》录完百年旧报

　　既然人类每次验证都要消耗宝贵的 **10 秒**脑力循环，能不能让这 10 秒顺手干第二份工？2007 年 5 月 27 日，von Ahn 等卡内基梅隆 **7 人团队**上线了 **reCAPTCHA**（2009 年 9 月被 Google 整体收编，机制发表于 2008 年《[Science](https://www.science.org/doi/10.1126/science.1160379)》第 **321 卷 5895 期**第 **1465 至 1468 页**）。

![2007 年 CMU 七人团队上线 reCAPTCHA 并在 2008 年登上《Science》正刊](/obsidian-assets/hacker-archaeology-ep08-captcha-25-years/image-img03-80c13c4545.jpg)

　　它的双词计分机制设计得极其精妙：每次弹出的两个词里，第一个是系统早已知晓答案的**控制词**，答对就放行；第二个则是两套 OCR 引擎都认不出来的**扫描残字**（比如 1945 年旧报纸上的模糊铅字）。两套 OCR 引擎各占 **0.5 分**，你提交的人类答案占 **1 分**，凑够 **2.5 分**机器就正式学会这个词；一旦 **3 个不同用户**填出相同答案，这个生僻词直接晋升为新的控制词。

　　到 2010 年，reCAPTCHA 每天展示突破 **1 亿次**，悄无声息地帮《纽约时报》把百年历史旧报库全部数字化，紧接着又在 2012 年切入 **Street View** 街景门牌与路标识别，把全球网民变成了训练早期视觉模型的免费众包大军。

![2012 年 Street View 街景门牌题上线：人机验证正式撞上深度学习军备竞赛](/obsidian-assets/hacker-archaeology-ep08-captcha-25-years/image-img04-0f7c8db599.jpg)

## 三、三次缩水退场与 M5 Pro 本机视觉实测

　　当机器读图能力追平甚至反超人眼，防守方没法再把谜题出到连真人都认不出来，只能连续三次往后撤退：

| 阶段与时间节点 | 前端交互形态 | 底层验证真身 | 连带代价与转折 |
| --- | --- | --- | --- |
| 2000–2012 · 谜题时代 | 扭曲字母 / 猫狗图 / 街景九宫格 | 考你的眼睛与语义识别 | 深度学习崛起后 OCR/VLM 全面读穿；2018-03-31 v1 关停 |
| 2014-12-03 · 轨迹时代 | No CAPTCHA 勾选“我不是机器人” | 考鼠标移动加速度与浏览器指纹 | 高风险时仍回退九宫格点红绿灯 |
| 2017–2020 · 行为评分时代 | Invisible / v3 无感 0–1 打分 | 跨站行为画像与环境信誉评分 | 引发跨站追踪隐私争议；2020-04 Cloudflare 迁出并推 Turnstile |
| 2026 · AI 代理敲门时代 | Turnstile（占全网 20%）/ AI Agent 验证 | 硬件证明、私有访问令牌与意图识别 | 来敲门的已是替主人跑腿的本地/云端多模态 Agent |

![Cloudflare Turnstile 无感验证与 hCaptcha 转向 AI 代理行为甄别](/obsidian-assets/hacker-archaeology-ep08-captcha-25-years/image-img05-43af911219.jpg)

　　想在自己电脑上直观感受“谜题防线”为什么彻底破产，不需要买任何云端打码服务，用离线开源工具对照跑一张公开历史样本（**注：仅限离线测试本地公开档案图片以研究防线演进，严禁用于绕过任何线上网站人机验证**）就能看个明明白白：

```bash

```

![M5 Pro 本机离线实测：老牌 tesseract 整词读崩 vs 3B 开源视觉模型 3.7 秒读穿](/obsidian-assets/hacker-archaeology-ep08-captcha-25-years/image-img06-823694227b.jpg)

　　一台消费级笔记本、一颗不要钱的 **3B** 开源权重，**3.7 秒**就把当年逼退一整代爬虫的扭曲字符拆解殆尽。那条押了 25 年的不对称性并没有凭空蒸发，只是被明码标价换算成了参数量与几毫瓦电费。今天防火墙真正棘手的终极拷问，早已从“屏幕前是不是人”，变成了**“来敲门的这位 AI 代理，究竟是黑产放出来的蝗虫，还是真人合法派出来跑腿的管家”**——而你每次顺手勾下的那个方框，正是旧时代留给互联网的最后一块脚手架。

## 参考与核验来源

- [US6195698B1 — AltaVista 1998 年限制非人类访问专利原件](https://patents.google.com/patent/US6195698B1/en)
- [von Ahn et al. — CAPTCHA: Using Hard AI Problems for Security (EUROCRYPT 2003)](https://link.springer.com/chapter/10.1007/3-540-39200-9_18)
- [von Ahn et al. — reCAPTCHA: Human-Based Character Recognition (Science 2008)](https://www.science.org/doi/10.1126/science.1160379)
- [Drowned in CAPTCHAs: 8.19 亿小时与 61 亿美元人类耗时统计 (arXiv:2311.10911)](https://arxiv.org/abs/2311.10911)
- [Cloudflare Turnstile 官方产品架构与隐私说明](https://www.cloudflare.com/application-services/products/turnstile/)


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
