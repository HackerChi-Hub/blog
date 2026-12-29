---
title: 谷歌TPU反杀内幕：10篇论文拆透全栈算力如何逼出红色警报
slug: how-google-cut-ai-compute-cost-half
status: published
article_type: article
date: 2026-12-24
updated: 2026-12-29
summary: 从2023年泄密备忘录“没有护城河”到反逼OpenAI拉响红色警报：摊开谷歌十年10篇核心论文与三巨头财报，拆透TPU、OCS光交换与AI自画芯片的冷酷底牌。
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
> 2023 年 Bard 翻车蒸发千亿美元，两年半后 Gemini 3 把“红色警报”原封不动甩回奥特曼。摊开十年 10 篇核心 arXiv 论文、SemiAnalysis 核价表与 2026 三巨头财报，看清全栈算力重工业的真实威力。
> 黑粉科技 · 十年核心论文、芯片实测与财报深度复盘

　　2023 年 5 月 4 日，一份出自谷歌高级软件工程师 Luke Sernau 之手的内部泄密备忘录火遍整个硅谷，标题至今读来仍带着一股刺痛感——**《我们没有护城河，OpenAI 也没有（We Have No Moat, and Neither Does OpenAI）》**。他在备忘录里直戳心窝：“当我们和 OpenAI 互相缠斗时，第三股势力开源社区正在悄悄吃掉我们的午餐——他们用 100 美元和 130 亿参数做到的事，我们花 1,000 万美元和 5,400 亿参数还在苦苦挣扎。

　　”更早之前的 2023 年 2 月 8 日，谷歌仓促推上台的 Bard 在演示动画里把 2004 年欧洲南方天文台 VLT 拍的首张系外行星照片错安到了詹姆斯·韦伯太空望远镜头上，Alphabet 股价当月砸穿 **89.21 美元**，单日市值蒸发约 **1,000 亿美元**，全网都在给搜索帝国敲丧钟。

　　谁也没想到，整整三年后的 2025 年 11 月至 12 月，历史甩回了一记极具讽刺意味的回旋镖：**Gemini 3 Pro** 横扫权威盲测冲破 1500 Elo，逼得 OpenAI 首席执行官萨姆·奥特曼（Sam Altman）在内部拉响了**“红色警报（Code Red）”**，紧急暂停 ChatGPT 广告变现计划，亲口承认“预计接下来一段时间外面的风评会很不好受”。甚至到了 2026 年夏天，谷歌内部爆发近十年最剧烈的元老出走潮，华尔街有人唱衰“Gemini 完了”，可 Google Cloud 单季营收照样暴涨 **103%**，连市值飙到 **2.2 万亿美元**的头号对手 Anthropic 都要向谷歌签下 **3.5 吉瓦**下一代 TPU 算力大单。

> [!tip] 穿透三年反转的四组硬核底牌
> • 物理外挂（ISCA 2023 `arXiv:2304.01433`）：2,000 芯片以上集群，传统静态电交换机有效吞吐雪崩跌破 10%，谷歌 MEMS OCS 全光交换微镜毫秒绕行坏点死死托在 75% 以上，扭曲环面零硬件加价再涨 1.63 倍。
> • 独立核价（SemiAnalysis InferenceX 2026）：同跑 FP8 Qwen3.5-397B（100 tok/s），英伟达 B300 每百万词 $0.276、B200 $0.222，谷歌 TPU v7 Ironwood 仅 $0.181，性价比直接便宜 19%–50%。
> • 递归自举（AlphaEvolve `arXiv:2506.13131`）：AI 持续回收全球 Borg 集群 0.7% 总算力、将 Gemini 矩阵内核提速 23% 省掉 1% 总训练时间，更直接改写了下一代 TPU 的 Verilog 硬件电路。
> • 焦土资本战（2026 Q3 财报）：Alphabet 全年 CapEx 砸到 $195B–$205B，换来 Google Cloud 单季 $30.7B（+104.4% YoY）与 $560.8B 积压订单，连对手都在给谷歌交算力租金。

## 一、手握王炸却先输一局：前两篇论文打下地基，两副枷锁锁死手脚

　　要拆透谷歌的闪电逆袭，先得解开一个特别别扭的怪题：现代大模型最关键的两块地基都是谷歌亲手打下去的，2023 年怎么反倒被创业公司按在地上打？

　　看第一篇论文，2017 年 6 月的 **《Attention Is All You Need》**（`arXiv:1706.03762`）。八位谷歌研究员直接甩出 **Transformer** 架构，用自注意力机制干掉了串行缓慢的循环神经网络，而且极其大方地把图纸全文免费开源给了全世界——后来 OpenAI 的 GPT、Anthropic 的 Claude 乃至开源社区几乎所有主力模型，地基全长在这篇论文上。

　　看第二篇，甚至比 Transformer 还早两个月公开的 ISCA 2017 论文 **《TPU v1》**（`arXiv:1704.04760`）。当同行还在拿通用图形显卡凑合跑神经网络时，谷歌直接流片造出超大脉动阵列（Systolic Array）专用矩阵芯片，把当年数据中心推理的每瓦能效硬干到了通用 GPU 的 **30 到 80 倍**。

![论文一｜2017年《Attention Is All You Need》原页：八位谷歌作者开源现代大模型地基](/obsidian-assets/how-google-cut-ai-compute-cost-half/image-paper-transformer-cdcd85d68f.png)

![论文二｜ISCA 2017《TPU v1》原页：脉动阵列专用芯片把推理能效推到当年GPU的30至80倍](/obsidian-assets/how-google-cut-ai-compute-cost-half/image-paper-tpu-v1-3223f88cdb.png)

　　手握算法和专用芯片两张王炸，2023 年却先输掉第一回合，病根压根不在技术储备，而在大公司身上沉甸甸的**两副枷锁**。第一副是每年两千多亿美元的搜索广告现金牛：传统搜索靠用户点进十条蓝链接、顺手点广告赚钱，对话机器人一步把答案吐在屏幕上，点广告的人就越少，内部高管谁敢主动砸掉自家铁饭碗？第二副是持续多年的山头内耗：**Google Brain** 和收购来的 **DeepMind** 各自为战，互抢 TPU 算力配额、各推各的模型路线，连一张统一发版节奏表都排不齐。

　　2023 年 2 月 Bard 翻车蒸发千亿美元，终于把谷歌打醒了。

　　两个月后的 2023 年 4 月，CEO 桑达尔·皮查伊（Sundar Pichai）痛下狠手，把 Google Brain 和 DeepMind 强行合体成统一的 **Google DeepMind**，由后来斩获 2024 年诺贝尔化学奖的戴密斯·哈萨比斯（Demis Hassabis）统一挂帅；2024 年 8 月又毫不手软砸下约 **27 亿美元**，把出走创业的 Transformer 核心作者诺姆·沙齐尔（Noam Shazeer）连人带团队请了回来。拆掉官僚刹车之后，谷歌机房最深处埋了多年的重工业底盘，终于开始全速转起来。

## 二、机房最深处的物理外挂：Pathways、OCS 全光交换与打穿地板的 TPU 核价

　　中文互联网聊谷歌逆袭，大多只泛泛提一句“谷歌有自研 TPU”，却很少有人把第三篇和第四篇机房底层论文翻开看——恰恰是这两篇论文里的硬功夫，在万卡规模上拉开了对手几年追不上的代差。

　　第三篇是 2022 年杰夫·迪恩（Jeff Dean）团队在 MLSys 发布的 **《Pathways》**（`arXiv:2203.12533`）。传统万卡集群用同步锁步机制调度，像一条被绳子死死绑在一起的巨型蜈蚣——几千颗芯片必须齐步走，哪怕其中一条腿抽筋断连，整条队伍就得原地趴窝重来。

　　Pathways 在软件层把分布在多个机柜甚至多座机房里的几万颗芯片，抽象成一台**单控制器异步数据流总控台**，研究员写接近单机逻辑的 Python/JAX 代码，底层就能自动把不同子网络动态切分、错峰编排到海量芯片上跑。

![论文三｜MLSys 2022《Pathways》原页：单控制器异步数据流总控台打破万卡锁步死锁](/obsidian-assets/how-google-cut-ai-compute-cost-half/image-paper-pathways-b7b6ec2fd8.png)

　　第四篇更是直接把芯片和网络同行看懵的物理外挂——ISCA 2023 顶会论文 **《TPU v4》**（`arXiv:2304.01433`）披露的 **MEMS OCS（微机电光路电路交换机）**。别家搭超算集群，靠昂贵的铜缆和电交换机一层层硬连机柜，光信号进了交换机得先转电信号、查路由表、再转回光信号，既烧电又卡延迟，拓扑焊死之后坏一块卡就拖垮一片。谷歌干脆在机柜之间塞进装满上百面微米级硅反射镜的 **OCS 光学黑盒**——压根不转电信号，直接靠微镜偏转角度，用激光在芯片机柜之间拉直连光路！

![物理外挂｜ISCA 2023《TPU v4》MEMS OCS全光交换微镜阵列：不转电信号直接用激光连芯片](/obsidian-assets/how-google-cut-ai-compute-cost-half/image-ocs-mirrors-934bdf9a53.jpg)

　　论文第 3 页的实测曲线堪称超算领域教科书级铁证：假设单台宿主机可用率是 99.0%，当集群规模拉升到 **2,000 颗芯片以上**时，传统静态电互联集群的有效算力吞吐（Goodput）会瞬间断崖式雪崩、**跌破 10%**——意味着超过九成的天价电费和折旧全在空转里白烧了！

　　而谷歌这边，只要哪个 TPU 切片爆红故障，OCS 微镜在毫秒级偏转角度，激光自动拐弯绕开坏点，把整座超算的有效吞吐死死托在 **75% 以上（75%–90%）**。论文第 4 页还有更绝的一手：光路无需人工拔插一根网线，直接把普通三维环面（3D Torus）动态拧成**扭曲环面（Twisted Torus）**，一分钱硬件不加，全局 All-to-All 通信吞吐直接再涨 **1.63 倍**。

![集群抗毁｜2000芯以上静态电交换吞吐雪崩跌破10%，OCS毫秒光路绕行稳守75%以上](/obsidian-assets/how-google-cut-ai-compute-cost-half/image-ocs-goodput-4ffaa53d55.jpg)

　　自研专用芯片叠加全光互联的复利滚到 2025 和 2026 年，直接化成了砍穿大模型推理成本地板的屠刀。2025 年 4 月 9 日谷歌发布第七代 **TPU v7 Ironwood**——历史上第一颗专为大规模推理打造的怪兽级芯片：单个全液冷超级节点（Pod）串起 **9,216 颗芯片**，堆出 **42.5 Exaflops 的 FP8 算力**和 **1.77 PB 超大共享高带宽显存**。

![推理怪兽｜第七代TPU v7 Ironwood芯片集群：9216芯堆出42.5 Exaflops FP8与1.77PB共享显存](/obsidian-assets/how-google-cut-ai-compute-cost-half/image-ironwood-v7-d20eea422d.jpg)

　　口说无凭，直接看独立芯片分析机构 **SemiAnalysis 2026 年 *InferenceX*** 的同题实测核价表：同样使用 FP8 精度运行 3,970 亿参数的开源大模型 `Qwen3.5-397B`，同样卡死每秒 100 词元（100 tok/s）的流畅交互速度，每生成一百万输出词元的综合硬件成本分别是——**英伟达 B300 要 0.276 美元，B200 要 0.222 美元，而谷歌 TPU v7 Ironwood 只要 0.181 美元**（对比 B300 直接便宜 **34.4%**，综合不同配置比竞品省出 **19% 到 50%**）。背后的经济学冷酷又直白：凡是找英伟达买成品卡的公司，每一张卡都得交一笔高达七成毛利的“英伟达税”；谷歌自己画架构找博通协同流片，把整道中间商毛利直接一刀抹平。

![独立核价｜SemiAnalysis InferenceX实测FP8百万词成本：Ironwood 0.181美元比B300便宜34.4%](/obsidian-assets/how-google-cut-ai-compute-cost-half/image-inferencex-0181-0ac4109966.jpg)

　　当然 Ironwood 也并非毫无短板——它发布时缺少原生 FP4 超低精度硬件单元。谷歌的补刀快得惊人，2026 年顺手推出**第八代 TPU 训推双专精路线**：训练专精版 **TPU 8t** 改用 Chiplet 分离封装、单 Pod 拉到 **9,600 颗芯片**、算力再翻三倍；智能体推理专精版 **TPU 8i** 配备芯片级直接铜管液冷、**12 层堆叠 HBM3E** 与翻倍的 **六路 224G 高速 SerDes 互联**，连旁边负责喂数据的宿主服务器 CPU 都统统换成了自家基于 Arm 的 **Axion 芯片**，把最后一点外部硬件税彻底清零。

　　对比 Ironwood 当年的 8 层 HBM3E 与六路 112G 通道，第八代芯片直接把单卡显存带宽与跨卡互联吞吐同步推上一整个台阶，就是冲着 2026 年以后动辄上百万上下文、长思考链和多轮工具调用的智能体工作负载去的。

![全栈去税｜第八代TPU 8t与8i训推双专精：9600芯、12层HBM3E、六路224G与自研Arm Axion](/obsidian-assets/how-google-cut-ai-compute-cost-half/image-tpu-8t-8i-fe12086ab8.jpg)

## 三、模型侧四级跳与“AI 自己画芯片”的恐怖递归飞轮

　　机房底盘彻底焊死之后，模型团队在 2023 年底到 2025 年中一口气甩出六篇硬核论文，把前面攒下的算力优势直接兑现成榜单统治力。

　　第五篇是 2023 年 12 月的 **《Gemini 1.0》**（`arXiv:2312.11805`）。别家早期多模态大多是拿纯文字语言模型外挂视觉编码器“打补丁”，谷歌从预训练第一天就把文字、图像、音频、视频原生搓进同一条统一词元流里。

　　仅仅两个月后，第六篇论文 **《Gemini 1.5》**（`arXiv:2403.05530`）彻底炸穿长文本天花板：第 12 页那张封神的“大海捞针”对比图里，右边 GPT-4 Turbo 跑到 128K 就撞上一整片死灰报错墙彻底失忆，左边 Gemini 1.5 Pro 一路纯绿干到 **1,000 万词元**，召回率依然稳在 **99.2%**，一口气能把 10.5 小时完整 AlphaGo 纪录片视频或整套 Linux 内核源码吞进上下文精准定位单帧画面，甚至在论文第 8 页演示过直接扔进一张手绘草图，让模型在 **1,382 页**英文原版《悲惨世界》全书里精准翻出对应情节页码。

![千万窗口｜论文六《Gemini 1.5》大海捞针测试一路纯绿拉到1000万词元且召回率高达99.2%](/obsidian-assets/how-google-cut-ai-compute-cost-half/image-gemini15-10m-4ef299d255.jpg)

　　第七篇和第八篇一攻一守，把谷歌的战略眼光暴露无遗。2025 年 1 月的 **《Titans》**（`arXiv:2501.00663`）直接拿刀砍向自己八年前发明的静态 Transformer——传统模型上线后权重就冻死了，只能靠注意力反复翻有限的草稿纸；Titans 在推理期（Test-Time）塞进一个**神经长期记忆模块**，遇到高意外度的新信息直接在线更新记忆权重，从数学底层探路下一代架构。

　　两个月后 2025 年 3 月的 **《Gemma 3》**（`arXiv:2503.19786`）把 10 亿到 270 亿参数的多模态小钢炮免费开源，靠局部与全局注意力交替排布狠砍显存占用，单张消费级显卡就能流畅跑超长推理——顶配闭源收割企业云利润，开源小钢炮牢牢锁死全球开发者生态，当年泄密备忘录里最忌惮的“开源吃掉午餐”，被谷歌反手收编成了护城河外墙。

![论文七｜2025年《Titans》原页：推理期塞入神经长期记忆在线更新权重挑战静态Transformer](/obsidian-assets/how-google-cut-ai-compute-cost-half/image-paper-titans-0a71f6796d.png)

　　真正让整个硅谷脊背发凉的，是 2025 年年中落地的最后两篇核弹级论文。第九篇是 2025 年 6 月的 **《AlphaEvolve》**（`arXiv:2506.13131`）——哈萨比斯团队把 Gemini 塞进自动化评测与遗传进化循环里，让 AI 自己改代码、上真机跑分、优胜劣汰。

　　翻开论文第 14 到第 16 页，四个已经跑在真实生产环境里的战果一个比一个离谱：数学上打破施特拉森（Strassen）尘封 **56 年**的 $4 \times 4$ 复数矩阵乘法纪录，压到 **48 次**标量乘法；给谷歌全球数据中心总调度系统 **Borg** 写出的新启发式算法，上线后**持续平均回收谷歌全网 0.7% 的算力资源**；它还把 Gemini 自己的矩阵分块算子内核**提速 23%**，直接把 Gemini 整体训练时间缩短 **1%**，把人类专家耗时数月的内核调优压成几天；最让人后背发麻的一行字印在第 16 页——**它直接用硬件描述语言 Verilog 改写了矩阵乘法算术电路、消除了冗余逻辑位，经人类芯片工程师验审后已经合进下一代 TPU 芯片设计里！**

![递归自举｜论文九《AlphaEvolve》实绩：矩阵内核提速23%且直接改写下一代TPU的Verilog电路](/obsidian-assets/how-google-cut-ai-compute-cost-half/image-alphaevolve-verilog-b85036c904.jpg)

```text
# 1) 只有全栈通吃才转得起的「左脚踩右脚」递归硬件飞轮：
自研 TPU 集群 ──(训出)──> Gemini 旗舰 ──(驱动)──> AlphaEvolve 进化环
       ▲                                                      │
       └────── 改写下一代 TPU Verilog 电路 + Borg 回收 0.7% 算力 + 矩阵内核提速 23% (-1% 训练耗时)

# 2) SemiAnalysis InferenceX (2026) 独立实测：Qwen3.5-397B FP8 @ 100 tok/s 百万词成本
NVIDIA B300 (外采含高毛利税) : $0.276 / 1M tokens   [基准 100%]
NVIDIA B200 (外采含高毛利税) : $0.222 / 1M tokens   [-19.6%]
Google TPU v7 Ironwood       : $0.181 / 1M tokens   [-34.4% vs B300，区间优势 19%–50%]
```

谷歌全栈递归加速飞轮与单百万 Token 推理经济学拆解（全部基于论文实测与 SemiAnalysis 数据）

　　压轴第十篇是 2025 年 7 月的 **《Gemini 2.5 技术报告》**（`arXiv:2507.06261`）。第 4 页直接掀开了超大规模训练的残酷真相：单座数据中心的电力早顶到了天花板，谷歌必须跨越**多座遥远数据中心**，同步连起多个 **8,960 芯片 TPUv5p Pod** 联合训练。

　　机器多到硬件故障**每小时都会发生好几次**；换作传统集群，重排一次检查点动辄损失 10 分钟以上，但靠着 Pathways 弹性切片机制与双阶段静默数据损坏检测（Split-Phase SDC），谷歌几十秒就能把坏切片热甩出去，剩下所有切片照常以 **97% 以上有效吞吐**不停机狂奔；轻量版 2.5 Flash 推理速度更是飙到 **335 tok/s**，正式开启了谷歌用“下一代 Flash 便宜十倍正面打爆上一代旗舰 Pro”的价格绞肉机打法。

![论文十｜《Gemini 2.5》跨多数据中心多个8960芯TPUv5p联训：几十秒甩坏片稳扛97%以上吞吐](/obsidian-assets/how-google-cut-ai-compute-cost-half/image-gemini25-crossdc-d0b424a8a9.jpg)

| 编号与年份 | 里程碑论文 / 会议编号 | 核心技术突破 | 可验证量化战果与战略作用 |
| --- | --- | --- | --- |
| 01 · 2017-06 | Attention Is All You Need (arXiv:1706.03762) | 八位作者提出自注意力 Transformer | 免费开源现代全部大语言模型共同地基 |
| 02 · 2017-04 | TPU v1 (ISCA 2017 / arXiv:1704.04760) | 超大脉动阵列专用矩阵推理芯片 | 推理能效达当年通用 GPU 的 30–80 倍，埋下十年去税先手 |
| 03 · 2022-03 | Pathways (MLSys 2022 / arXiv:2203.12533) | 单控制器异步数据流万卡编排 | 打破传统集群锁步死锁，统一跨机房稀疏算力调度 |
| 04 · 2023-04 | TPU v4 & OCS (ISCA 2023 / arXiv:2304.01433) | MEMS 微镜全光路电路交换机 | 2000+ 芯 Goodput 从 <10% 托至 75%+；扭曲环面提速 1.63x |
| 05 · 2023-12 | Gemini 1.0 (arXiv:2312.11805) | 原生统一多模态词元流预训练 | 摆脱纯文字外挂视觉补丁路线，铺通全模态底座 |
| 06 · 2024-03 | Gemini 1.5 (arXiv:2403.05530) | 千万级长上下文架构突破 | 大海捞针 1,000 万词元 99.2% 召回，碾压同期 128K 灰墙 |
| 07 · 2025-01 | Titans (arXiv:2501.00663) | 推理期在线更新神经长期记忆 | 从数学底层突破静态冻死权重，探路后 Transformer 架构 |
| 08 · 2025-03 | Gemma 3 (arXiv:2503.19786) | 1B–27B 开源多模态交替注意力 | 单卡消费级显存跑长文，收编全球开源开发者防线 |
| 09 · 2025-06 | AlphaEvolve (arXiv:2506.13131) | Gemini 驱动自动化代码进化环 | 破 56 年 4×4 矩阵纪录、Borg 省 0.7%、内核 +23%、改写 TPU Verilog |
| 10 · 2025-07 | Gemini 2.5 (arXiv:2507.06261) | 跨多数据中心弹性万卡同步联训 | 多座 8,960 芯 Pod 几十秒热甩坏片稳扛 97%+ 吞吐；Flash 335 tok/s |

> 十篇核心论文全部核自 arXiv 原版 PDF、ISCA 与 MLSys 会议档案。

## 四、2026 元老震荡、两千亿资本豪赌与三巨头“算力收税”终局

　　十篇论文蓄满的势能在 2025 下半年彻底引爆：7 月 Gemini Deep Think 在国际数学奥林匹克（IMO）斩获 **35/42 分**金牌水准；11 月 18 日 **Gemini 3 Pro** 冲破 1500 Elo，搭配实时世界模型 Genie 3 和原生 4K 画质 Nano Banana 3 全线刷屏，直接把“红色警报”原封不动砸回了 OpenAI 桌上。

　　可如果你以为这就是完美大团圆爽文，那就把硅谷和华尔街想得太温和了。刚坐上王座，2026 年的谷歌就爆发了近十年最剧烈的内部地震。联合创始人**谢尔盖·布林（Sergey Brin）**以战时“创始人模式”强势回归，没有挂具体高管头衔却直接介入算力排期与发版节奏，提倡每周六十小时高强度冲刺；随着外部云订单暴涨，Google DeepMind 研发团队和云业务掌门 **Thomas Kurian** 之间关于 TPU 算力分配的摩擦不断升级。

　　2026 年 6 月，两年前花 27 亿美元请回来的诺姆·沙齐尔离职转投 OpenAI；8 月 5 日，哈萨比斯卸任日常 CEO 转任董事长，谷歌工程图腾 **杰夫·迪恩（Jeff Dean）** 带着 Sanjay Ghemawat、Quoc Le、Oriol Vinyals 等一众架构元老集体出走，创办新实验室 **Discovery Loop**（并在 2026 年 12 月 3 日拿下了 **12 亿美元**融资，Hacker News 评论区直接感叹这批人是“AI 时代之前就实打实的百倍工程师”）。8 月 7 日，芯片分析机构 SemiAnalysis 立刻甩出刷屏狠文《Gemini 完了，但谷歌云赢麻了（Gemini is Cooked but GCP is Cooking）》，一针见血点出内部算力争夺的胜负：“过去 Gemini 团队和 GCP 拼死争抢算力配额，现在局势再清楚不过——是云业务掌门 Thomas Kurian 赢了。”

　　把视角再拉高一层看，2024 到 2026 年之间谷歌其实同时赢下了另外两场隐形战役：第一场是反垄断拆分危机平稳落地，搜索、Android、Chrome 与 YouTube 这套覆盖全球 **20 亿级用户**的零获客分发管道完好无损，NotebookLM、AI Overviews 与 Workspace 顺着原有入口一键铺开，完全不用像纯模型创业公司那样花天价买量获客；第二场是靠 TPU 成本优势打出的**“下一代 Flash 反杀上一代 Pro”**节奏——2025 年底的 Gemini 3 Flash 和 2026 年底的 Gemini Helium，用零头价格就能干掉半年前的旗舰 Pro，直接把缺乏自有算力的中小模型厂压缩进无利可图的夹缝里。哪怕 2026 年初 Salesforce CEO Marc Benioff 这类原本站队竞品的企业巨头，也在体验完 Gemini 3 后公开倒戈，背后的推力正是算力成本、长上下文与云生态同时咬合产生的惯性。

　　谷歌真完了吗？把 Alphabet 2023 到 2026 年的股价历史曲线，以及 AI 三巨头的硬核财务账本摆在同一张桌上，瞬间看清全局真相。

![股价复盘｜Alphabet(GOOGL)2023至2026四年走势：从89.21美元低谷飙至408.61美元再回撤消化](/obsidian-assets/how-google-cut-ai-compute-cost-half/image-googl-stock-8709873c08.png)

　　看股价波段：Alphabet（`GOOGL`）从 2023 年 2 月底的 **89.21 美元**低谷爬出，2025 年 3 月还在 153.92 美元蓄势，随后在 Gemini 2.5、Ironwood 和 Gemini 3 连续催化下 8 个月翻倍，并于 **2026 年 5 月冲出 408.61 美元盘中历史新高**；到了 2026 年底回撤约 30% 至 **282.49 美元**附近（总市值仍高达 **3.42 万亿至 3.47 万亿美元**）。

　　华尔街短期吓出回撤的根本原因不是模型掉队，而是**谷歌砸钱建机房太疯了**——Alphabet 年度资本开支（CapEx）从 2023 年 322.5 亿美元、2024 年 525.4 亿美元、2025 年 914.5 亿美元，一路飙升到 2026 全年指引的 **1,950 亿至 2,050 亿美元**（仅 2026 Q3 单季就砸出 513.6 亿美元，是 2023 全年的 1.6 倍！），硬生生把 2026 年二、三季度的自由现金流砸成了 **-59 亿美元**和 **-91 亿美元**。

　　可重资产焦土战换回来的筹码极其吓人：把 Alphabet 从 2023 年 Q1 到 2026 年 Q3 整整 15 个季度的云营收与资本开支拉成一条时间线，能清清楚楚看到那个指数级拐点——2023 年全年 Google Cloud 营收 **335.0 亿美元**、CapEx **322.5 亿美元**；2024 年云营收升至 **432.3 亿美元**、CapEx 拉到 **525.4 亿美元**；到了 2025 年，Gemini 2.5、Ironwood 和 Gemini 3 接连落地，云营收飙至 **585.6 亿美元**（Q4 同比加速到 +47.7%）、全年 CapEx 冲到 **914.5 亿美元**；而进入 2026 年，Google Cloud 增速直接起飞——Q1 营收 199.0 亿美元（+62.3%）、Q2 含 TPU 硬件确认飙到 248.0 亿美元（+82.1%）、**Q3 单季更是同比暴涨 104.4%（约 103%），一口冲到 307.0 亿美元**（年化突破 **1,228 亿美元**），手握高达 **5,608 亿美元**的巨额云积压订单！再把 AI 三巨头放同一张表横评，魔幻的终局瞬间浮出水面：

![三巨头对决｜Alphabet 2000亿美元CapEx与云增103%对照OpenAI烧钱450亿及Anthropic 2.2万亿上市](/obsidian-assets/how-google-cut-ai-compute-cost-half/image-big3-capex-9830a7f645.png)

| 财季区间 | Google Cloud 营收 | Cloud 同比增速 | Alphabet 资本开支 (CapEx) | 同期关键技术与商业节点 |
| --- | --- | --- | --- | --- |
| 2023 Q1–Q4 (全年) | $7.45B → $9.19B（年 $33.50B） | +22.5% – +28.0% | 全年 $32.25B（Q4 $11.02B） | Bard 翻车、Brain+DeepMind 合并、Gemini 1.0 |
| 2024 Q1–Q4 (全年) | $9.57B → $11.96B（年 $43.23B） | +28.4% – +35.0% | 全年 $52.54B（Q4 $14.28B） | Gemini 1.5 千万上下文、Trillium TPU、诺奖 |
| 2025 Q1–Q3 | $12.26B → $15.02B | +28.1% → +32.3% | $17.20B → $23.95B / 季 | Gemini 2.5 Pro、Ironwood TPU v7、AlphaEvolve、IMO 金牌 |
| 2025 Q4 (全年) | $17.66B（年 $58.56B） | +47.7% | $27.85B（年 $91.45B） | Gemini 3 Pro 破 1500 Elo 反逼 OpenAI 发红色警报 |
| 2026 Q1 | $19.90B | +62.3% | $35.67B | Gemini App 破 7.5 亿月活、Gemini 3.1 Pro |
| 2026 Q2 | $24.80B（含 TPU 销售） | +82.1% | $44.92B（FCF -$5.9B） | 重资产投入压负自由现金流、Noam Shazeer 离职 |
| 2026 Q3 | $30.70B（年化 >$120B） | +104.4% | $51.36B（全年指引 $195B–$205B） | 单季 CapEx 超 2023 全年 1.6 倍；云积压订单达 $560.8B |

> 数据核自 Alphabet 2023 Q1–2026 Q3 逐季财报披露台账（alphabet_google_ai_financials_2023_2026.json）。

| 财务与算力维度（截至 2026 年底） | Alphabet / Google (GOOGL) | Anthropic (ANT · 2026.11 上市) | OpenAI（未上市） |
| --- | --- | --- | --- |
| 2023 → 2025 营收跃迁 | $307.39B → $402.83B（Cloud $33.5B → $58.56B） | $41M → $4.585B（爆发百倍增长） | ~$1.0B → $13.07B |
| 2026 年营收 / 年化 ARR | 集团 TTM 破 $500B；Cloud Q3 $30.7B（年化 >$120B） | 前 9 月 $33.242B；10 月 ARR ~$81B | 全年预测 ~$35B；年末 ARR ~$50B |
| 盈利 / 亏损与资本开支 | 2025 营业利润 +$129B；2026 豪砸 $200B CapEx 致 Q2/Q3 FCF 短负 | 2026 Q2 率先实现 GAAP 营业盈利 +$974M（Q3 亏 $567M） | 2026 前三季营业亏 -$35.1B，全年预测现金燃烧 -$45B |
| 2026 年末市值 / 估值 | $3.42T–$3.47T（峰值 $408.61，年末 $282.49） | 11 月纳斯达克上市募资 $81B，12 月市值飙至 $2.1T–$2.3T | 3 月以 $852B 融资 $122B；年末冲 $1.25T 遇烧钱阻力 |
| 底层算力命门与共生关系 | 100% 自研 TPU v7/v8 + OCS + Axion；早期参投 Anthropic 与 Discovery Loop | 霸占 ~55% 企业 API 份额，却向谷歌与博通签下 ~3.5 GW 次世代 TPU 大单 | C 端周活全球第一，但高度依赖外购 NVIDIA GPU 与外部云算力 |

> 三巨头财报与估值数据均核自 Alphabet 15 季度财报、Anthropic 2026 IPO 招股文件及公开融资披露（截至 2026-12-21）。

　　看懂表里最后一行，你就真正看懂了 2026 年末 AI 战场的残酷格局：OpenAI 守着全球最大 C 端流量，但一年要烧掉 **450 亿美元**现金买显卡交云租；Anthropic 凭借企业 API 和编程统治力在 2026 年 11 月纳斯达克逆天上市飙到 **2.1 万亿至 2.3 万亿美元**市值，可它背后照样得给谷歌和博通签下 **3.5 吉瓦**下一代 TPU 算力大单（甚至连出走创办 Discovery Loop 的 Jeff Dean 团队，谷歌也反手参投并继续充当云基础设施伙伴）。

　　即便传奇元老大批离队，谷歌这台工业化算力流水线照常轰鸣：2026 年底 **Gemini 4（Argon / Carbon / Neon / Helium）** 与第 8 代 TPU 接连落地，高性价比的 **Gemini Helium** 把每百万词元定在极其凶狠的 **1.5 美元输入 / 7.5 美元输出**，长视频理解 `Video-MME-v2` 拿到 **64.6%**（甩开 GPT-6.1 Terra 的 56.7% 与 Claude Sonnet 5.5 的 49.0%），100 万上下文推理 `GraphWalks` 飙到 **86.8%**（对手分别为 76.0% 与 77.9%）。更关键的是，谷歌手里握着 Search、YouTube、Android 与 Workspace 的 **20 亿级零获客分发管道**，一边把自家 Gemini App 推向 **10 亿月活（MAU）**，一边还在 iOS 和 macOS 端为苹果新版 Siri 供能，同时靠云掌门 Thomas Kurian 把自研 TPU 算力卖给几乎整个 AI 产业——不管前台模型榜谁领跑几个月，后台股权与算力租金都在稳稳流进 Alphabet 的账户。

## 五、谷歌十年十篇核心论文与官方深度技术原链索引

| 编号 / 类型 | 论文 / 官方技术长文 / 研报名称 | 一手验证原链 |
| --- | --- | --- |
| 论文 01 | Attention Is All You Need (Transformer, 2017) | [查看页面：arxiv.org · 1706.03762](<https://arxiv.org/abs/1706.03762>) |
| 论文 02 | In-Datacenter Performance Analysis of a TPU (TPU v1, ISCA 2017) | [查看页面：arxiv.org · 1704.04760](<https://arxiv.org/abs/1704.04760>) |
| 论文 03 | Pathways: Asynchronous Distributed Dataflow for ML (MLSys 2022) | [查看页面：arxiv.org · 2203.12533](<https://arxiv.org/abs/2203.12533>) |
| 论文 04 | TPU v4: An Optically Reconfigurable Supercomputer (ISCA 2023) | [查看页面：arxiv.org · 2304.01433](<https://arxiv.org/abs/2304.01433>) |
| 论文 05 | Gemini: A Family of Highly Capable Multimodal Models (Gemini 1.0) | [查看页面：arxiv.org · 2312.11805](<https://arxiv.org/abs/2312.11805>) |
| 论文 06 | Gemini 1.5: Unlocking multimodal understanding across millions of tokens | [查看页面：arxiv.org · 2403.05530](<https://arxiv.org/abs/2403.05530>) |
| 论文 07 | Titans: Learning to Memorize at Test Time (2025-01) | [查看页面：arxiv.org · 2501.00663](<https://arxiv.org/abs/2501.00663>) |
| 论文 08 | Gemma 3 Technical Report (2025-03) | [查看页面：arxiv.org · 2503.19786](<https://arxiv.org/abs/2503.19786>) |
| 论文 09 | AlphaEvolve: A coding agent for scientific and algorithmic discovery | [查看页面：arxiv.org · 2506.13131](<https://arxiv.org/abs/2506.13131>) |
| 论文 10 | Gemini 2.5 Technical Report (跨数据中心万卡弹性切片) | [查看页面：arxiv.org · 2507.06261](<https://arxiv.org/abs/2507.06261>) |
| 官方芯片 | Ironwood: The first Google TPU for the age of inference | [查看页面：blog.google · ironwood-tpu-age-of-inference](<https://blog.google/innovation-and-ai/infrastructure-and-cloud/google-cloud/ironwood-tpu-age-of-inference/>) |
| 第 8 代架构 | TPU 8t and TPU 8i Technical Deep Dive (Google Cloud) | [查看页面：cloud.google.com · tpu-8t-and-tpu-8i-technical-deep-dive](<https://cloud.google.com/blog/products/compute/tpu-8t-and-tpu-8i-technical-deep-dive>) |
| 最新模型 | Introducing Gemini Helium (2026-12 官方发布与基准) | [查看页面：blog.google · introducing-gemini-helium](<https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/>) |
| 行业批判 | SemiAnalysis — Gemini is Cooked but GCP is Cooking (2026-08) | [查看页面：newsletter.semianalysis.com · gemini-is-cooked-but-gcp-is-cooking](<https://newsletter.semianalysis.com/p/gemini-is-cooked-but-gcp-is-cooking>) |

> 访问 arXiv、Google Blog 与 SemiAnalysis 等海外站点时，部分地区需要国际网络环境。

　　串完这十篇论文和四年资本血战，谷歌逆袭的底层逻辑冷酷得一目了然：早期拼几个天才调参的作坊手艺，谷歌输在广告包袱重、山头内耗多；可一旦跨进万卡跨机房、百万上下文和千亿电费的深水区，这场仗就彻底变成了拼自研芯片、光路互联、弹性调度与全球分发的重工业战争。**冠军模型会轮流坐庄，传奇大神也会来了又走；只要全世界最凶的对手都还在租你的 TPU、买你的云，谷歌就已经从险些掉队的旧霸主，变成了给整个 AI 时代收税的底层引擎。**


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
