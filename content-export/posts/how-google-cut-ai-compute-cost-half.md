---
title: 逼OpenAI拉红色警报：10篇论文拆透谷歌算力砍半逆袭
slug: how-google-cut-ai-compute-cost-half
status: published
article_type: article
date: 2026-12-24
updated: 2026-12-25
summary: 串起谷歌十年 10 篇核心论文与 2026 算力账单：从 TPU 光路交换机微镜绕坏卡、Ironwood 推理成本砍半，到 AlphaEvolve 自动改写 Verilog 画芯片电路的全栈重工业底牌。
categories:
  - 学习思考
tags:
  - AI
  - 热点速递
cover: /obsidian-assets/how-google-cut-ai-compute-cost-half/cover-f544c4d846.jpg
brand_slogan: 让AI成为你的超能力
legacy_paths: []
---

> [!abstract]
> 从 2023 年 Bard 翻车蒸发千亿美元，到 TPU v7 推理成本砍半、AlphaEvolve 自己画芯片电路、甚至连头号对手 Anthropic 都得签下 3.5 吉瓦算力大单。
> 黑粉科技 · 产业与系统架构拆解 · 2026-12-25

　　2023 年 5 月，一份谷歌内部泄密备忘录火遍硅谷——《我们没有护城河，OpenAI 也没有》。那会儿 Bard 发布会刚答错韦伯望远镜常识、市值一夜蒸发上千亿美元，股价一度砸穿 **`89.21` 美元**，全网都在给旧霸主敲丧钟；可短短两年半后，Gemini 3 与 Gemini 4 连番刷榜，反手把那张“红色警报”原封不动拍回了奥特曼办公桌上。

　　想看懂这场逆袭，不能只盯聊天框跑分。把谷歌横跨十年的 **10 篇底层核心论文**和 2026 年最新芯片账单串成一条线就会发现：**早期拼几个天才调参的“作坊时代”谷歌输在包袱重、内耗多；可一旦跨进万卡跨机房和百亿电费的深水区，谷歌藏在机房最深处的自研芯片与全光互联，直接把竞争拖进了别人交不起税的重工业战争。**

## 一、手握两张王炸却先输一局：两千亿广告枷锁与双山头内耗

　　大模型时代最关键的两块基石本来全攥在谷歌手里：2017 年 6 月 [Attention Is All You Need（arXiv:1706.03762）](https://arxiv.org/abs/1706.03762) 免费把 Transformer 图纸送给全世界；更早两个月公开的《TPU v1》靠专用脉动阵列把推理能效干到了当年通用显卡的 **30 到 80 倍**。起大早赶晚集的病根不在技术，而在两副枷锁：一是每年两千多亿美元的搜索广告现金牛——AI 越直接给答案，点广告链接的人就越少；二是 Google Brain 与 DeepMind 常年分立山头互抢算力，直到 2023 年 4 月皮查伊痛下狠手将两军强行合体由哈萨比斯统帅，沉睡的机房底座才真正拧成一股绳。

![transformer_2017](/obsidian-assets/how-google-cut-ai-compute-cost-half/image-transformer-2017-cdcd85d68f.webp)

![tpu_v1](/obsidian-assets/how-google-cut-ai-compute-cost-half/image-tpu-v1-3223f88cdb.webp)

## 二、机房里的物理外挂：激光微镜偏转绕坏卡，免交七成“英伟达税”成本直砍一半

　　真正把谷歌和所有靠买显卡拼机柜的对手拉开代差的，是中文圈极少拆透的第三、第四篇系统论文。2022 年杰夫·迪恩带队的《Pathways》把几万颗芯片虚拟成统一的异步数据流总控台；而 2023 年顶会论文《TPU v4》直接亮出了让同行看傻眼的硬件外挂——**光路交换机（OCS）**。

![pathways](/obsidian-assets/how-google-cut-ai-compute-cost-half/image-pathways-b7b6ec2fd8.webp)

　　别家机柜靠铜缆和电交换机死连，超过 **2000 颗芯片**后只要单卡可用率轻微波动，传统静态集群的有效吞吐（Goodput）就会雪崩**跌破 `10%`**，九成电费白烧。谷歌直接在交换机里装满上百面微米级硅反射镜，不转电信号，直接用激光连芯片——哪块切片爆红故障，微镜毫秒级偏转绕开坏点，**把万卡有效吞吐死死托在 `75%` 以上**；还能按模型结构动态拧成扭曲环面（Twisted Torus），一分钱硬件不加，通信吞吐再涨 **`1.63` 倍**。

![tpu_v4_ocs](/obsidian-assets/how-google-cut-ai-compute-cost-half/image-tpu-v4-ocs-4ead1ec1e5.webp)

　　这套自研硅片加全光互联滚到 2025～2026 年，彻底变成了击穿推理地板价的屠刀。第七代全液冷 **TPU v7 Ironwood** 单集群串起 **9,216 颗芯片**（42.5 Exaflops FP8 算力、1.77 PB 共享显存）。

　　根据芯片分析机构 [SemiAnalysis InferenceX 独立实测](https://semianalysis.com/)，同样以 FP8 跑 3970 亿参数模型并维持每秒 100 词输出：**英伟达 B300 每百万词成本 `0.276` 美元，B200 为 `0.222` 美元，而谷歌 Ironwood 只要 `0.181` 美元，成本直接砍掉 19% 至 50%！**紧接着 2026 年第八代拆出训推双专精（9600 芯 `TPU 8t` 算力翻三倍 + 12 层 HBM `TPU 8i` 配自研 Arm Axion 主机 CPU），把外部硬件中间税彻底清零。

## 三、最吓人的左脚踩右脚飞轮：AlphaEvolve 让 AI 自己改 Verilog 给下一代 TPU 画电路

　　底盘焊死后，模型层从《Gemini 1.0》原生多模态、《Gemini 1.5》**1000 万上下文 `99.2%` 大海捞针召回率**、《Titans》推理期在线更新神经长期记忆，一路推到《Gemma 3》1B～27B 开源小钢炮收编开发者生态。而真正让全硅谷脊背发凉的，是 2025 年 6 月落地的第九篇论文 **《AlphaEvolve》**。

![titans_mem](/obsidian-assets/how-google-cut-ai-compute-cost-half/image-titans-mem-0a71f6796d.webp)

　　谷歌把 Gemini 塞进自动化真机评测进化环，让 AI 自己改底层代码优胜劣汰，直接交出四项已上线生产战果：打破施特拉森保持 **56 年**的 `4×4` 复数矩阵乘法纪录（压至 48 次乘法）；重写全球集群调度系统 `Borg` 算法，**白捡回谷歌全球 `0.7%` 总算力**；把 Gemini 自己的矩阵内核提速 **23%**（总训练省时 1%）；最狠的是论文第 16 页白纸黑字写着——**它直接改写了硬件描述语言 `Verilog` 的算术电路，并已合入下一代 TPU 芯片流片设计！**TPU 训出 Gemini → Gemini 驱动 AlphaEvolve → 反过来给下一代 TPU 画电路，这套全栈闭环飞轮只有自己造芯片的玩家才转得起来。

![alphaevolve_hw](/obsidian-assets/how-google-cut-ai-compute-cost-half/image-alphaevolve-hw-9352e617fc.png)

## 四、元老出走与 2000 亿豪赌：哪怕大神离队，头号对手也得租它的云

　　当然，重回王座后的 2026 年谷歌绝非一团和气：谢尔盖·布林重启每周 60 小时战时冲刺，研发与云业务争抢 TPU 配额摩擦升级；6 月花 27 亿美元请回的诺姆·沙齐尔转投 OpenAI，8 月哈萨比斯退居董事长、杰夫·迪恩带队出走创办 `Discovery Loop`（年底融资 12 亿美元）。同时谷歌把 2026 全年资本开支指引一口气拉到 **1950 亿至 2050 亿美元**，硬把二、三季度自由现金流砸成负 59 亿与负 91 亿美元，吓得股价从 5 月高点 `408.61` 美元回撤至 `282` 美元附近。

![googl_stock](/obsidian-assets/how-google-cut-ai-compute-cost-half/image-googl-stock-8709873c08.webp)

![big3_capex](/obsidian-assets/how-google-cut-ai-compute-cost-half/image-big3-capex-9830a7f645.webp)

　　但翻开财报背面才是残酷真相：**谷歌云单季营收暴涨 `103%` 冲上 307 亿美元，手里攥着 `5608 亿美元` 积压订单；连市值突破 2 万亿美元的头号劲敌 Anthropic，也不得不向谷歌与博通签下 `3.5 吉瓦` 的下一代 TPU 算力大单！**而在年底落地的 Gemini 4 与 Helium 上，百万词元接口已被压到 `1.5 / 7.5` 美元。

　　冠军模型永远会轮流坐庄，传奇大神也会来了又走；可当全世界的竞争对手都在租你的光路机房、交你的算力过路费时，作坊式的模型竞赛就已经落幕，全栈重工业才刚刚开局。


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
