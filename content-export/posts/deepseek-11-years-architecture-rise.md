---
title: DeepSeek十一年硬核复盘：从萤火万卡、PTX汇编到百万上下文
slug: deepseek-11-years-architecture-rise
status: published
released_from_schedule_at: 2026-12-28T09:10:02.000Z
linked_video_dir: 01_已发布与已定时/DeepSeek发展之路-20261222
title_approved: true
publish_at: 2026-12-28T09:30:00.000Z
article_type: article
date: 2026-12-28
updated: 2026-12-29
summary: 翻开12篇一手论文与开源周生产代码，拆透DeepSeek从幻方萤火超算、MLA砍掉93.3%缓存、PTX榨干H800到2026百万上下文与异构算力协同。
categories:
  - 技术分享
tags:
  - AI
  - 热点速递
cover: /obsidian-assets/deepseek-11-years-architecture-rise/cover-d471da2837.jpg
brand_slogan: 让AI成为你的超能力
legacy_paths: []
---

> [!abstract]
> 从 2015 年量化机房自建万卡集群，到 2026 年底百万上下文与英伟达、昇腾 950DT 联合训练，用 12 篇论文与生产代码还原一条 11 年的算力降本暗线。
> 黑粉科技 · 一手论文与生产源码深度复盘

　　2025 年 1 月 27 日美股开盘，华尔街直接炸了锅。来自杭州的开源助手 DeepSeek 冲上美国区苹果应用商店免费榜第一，把 ChatGPT 挤到了后面。同一天，英伟达股价暴跌 16.97%，收盘砸到 118.42 美元，单日市值蒸发 5,930 亿美元，纳斯达克指数跟着下挫 3.1%，北美芯片与数据中心电力板块全线回调。

　　当时海外媒体最爱讲的剧本，是“杭州突然杀出一匹神秘黑马，用几百万美元掀翻了硅谷百亿美元军备竞赛”。可只要你把 DeepSeek 过去十一年的工程档案、12 篇核心 arXiv 论文和开源周放出来的生产级 C++/CUDA/PTX 代码顺着时间线摊在桌上，就会发现这个剧本把最关键的因果讲反了：**它根本不是运气好撞上的单点奇迹，而是一群做惯高频量化的系统工程师，从 2015 年就开始一层一层死磕硬件效率、数学压缩和底层通信，硬生生熬了十一年才砸穿行业成本地板的结果。**

![市场重估｜2025年1月27日英伟达单日暴跌16.97%蒸发5930亿美元与纳指回撤实录](/obsidian-assets/deepseek-11-years-architecture-rise/image-nvda-593b-255730b1de.jpg)

> [!tip] 先看十一年四组硬核坐标（全部来自原始论文与生产报告）
> • 超算底子（SC24 `arXiv:2408.14158`）：用普通 PCIe A100 配合自研通信调度，跑出昂贵 DGX-A100 约 80% 性能，整机功耗压到 60% 以下。
> • 架构三刀（2024 上半年）：DeepSeekMoE 用约 40% 算力打平 7B 稠密模型；GRPO 砍掉同体量评委模型；V2 的 MLA 直接把 KV 缓存打掉 93.3%、生成吞吐拉高 5.76 倍。
> • 工程极限（2024.12–2025.02）：V3（671B 总参 / 37B 激活）在出口受限的 H800 上手写 PTX 汇编、硬划 20 个 SM 专职通信，正式训练用掉 278.8 万 H800 小时（折算 557.6 万美元）；开源周公开 5 大生产仓库，单日测算理论成本利润率冲到 545%。
> • 2026 纵深（V4 / V4.1-Flash-1214）：100 万上下文窗口下，CSA+HCA 把单词元计算量压到 V3.2 的 27%、KV 缓存只剩 10%；V4.1-Flash-1214 由英伟达 GPU 与华为昇腾 950DT 联合训练跑通，并正式踏进真实桌面软件操控。

## 一、量化机房里的十年伏笔：别人在买楼分红，他们在攒万卡超算

　　把时间拨回 2015 年，梁文锋和几位浙大同学创办幻方量化。很多外界读者直到 2025 年才听说这家公司，却没注意它官网历程里写得很直白的两行时间锚点：2016 年深度学习生成的股票仓位就上了实盘，到 2017 年底几乎全部量化策略都切换成了人工智能模型。高频量化是个极度冷血的行当——策略慢几毫秒、硬件多烧一度电、显存多漏一个字节，都会直接从净值里扣真金白银。

　　当年靠量化赚到第一桶金的机构，大多把钱投向写字楼、股权或分红；幻方却选了一条同行看不懂的路，把利润源源不断砸进自己的 AI 机房。2019 年成立幻方 AI 并启动萤火一号，2020 年投用，2021 年直接铺出约上万张英伟达显卡规模的萤火二号超算集群。回头看，这步棋歪打正着在高端芯片出口管制收紧之前，帮团队攒下了极为稀缺的物理算力家底。

　　比囤卡更关键的，是他们怎么省着把这批卡榨到极限。在超算顶会 SC24 发表的《Fire-Flyer AI-HPC》论文（`arXiv:2408.14158`）里，团队摊开了整座机房的底层设计：他们没有无脑采购单台售价高昂的英伟达 DGX-A100 整机，而是大量采用普通 PCIe 接口的 A100 服务器，再用自研的 **HFReduce 集合通信库**、**HaiScale 并行调度框架**和 **3FS 分布式高速存储**把软件栈从头重写一遍。

　　论文实测结果很震撼——这套 PCIe 方案跑出了 DGX-A100 大约 **80% 的实测性能**，整机功耗却砍到了 **60% 以下**。

![超算前史｜SC24《萤火AI-HPC》论文实证：PCIe A100跑出DGX约八成性能且功耗低于六成](/obsidian-assets/deepseek-11-years-architecture-rise/image-firefly-sc24-a3ca10659e.jpg)

　　2023 年，幻方切出独立团队 DeepSeek 专攻通用人工智能。和硅谷动辄靠多轮融资讲故事的创业公司不同，它不急着拿传统风投的钱，也不被季度商业化指标绑住手脚，团队画像清一色是顶尖高校出来的年轻极客与系统工程师。

　　同年 11 月 2 日和 11 月 29 日，DeepSeek-Coder（1.3B / 5.7B / 6.7B / 33B，16K 上下文，2 万亿词元，主打项目级补全与 FIM 中间填充）和 DeepSeek LLM（7B / 67B，2 万亿中英双语词元，67B Chat 在 HumanEval 拿到 73.8、GSM8K 拿到 84.1）先后开源，直接给商用友好授权。打第一天起，把论文和权重摊到台面上接受全球验货，就是这家公司的底色。

## 二、2024 上半年三把架构手术刀：从 MoE、GRPO 到 MLA 打穿物理成本

　　2024 年整个硅谷还在比谁家买到的 H100 更多、谁家的万卡集群更大，DeepSeek 在上半年半年内连续挥出三把架构手术刀，每一刀都精准切在传统 Transformer 最费钱的神经上。

### 第一刀：DeepSeekMoE 的细粒度切分与共享专家隔离

　　2024 年 1 月 11 日发布的 `DeepSeekMoE`（`arXiv:2401.06066`）盯上了稠密模型的算力浪费。传统稠密网络就像一家全能大诊所，哪怕病人只是来开盒感冒药，也得把骨科、神经科、眼科几十位专家全叫进诊室会诊一遍；早期粗粒度 MoE 虽然拆了科室，但每块专家体积太大，还是容易知识重叠、互相抢活。

　　DeepSeekMoE 做了两处极其干净的改造：**细粒度专家切分（Fine-Grained Expert Segmentation）**与**共享专家隔离（Shared Expert Isolation）**。

　　以 16B 版本为例，它把网络拆成 64 个路由专家加 2 个常驻共享专家——共享专家兜底语法、常识这类所有句子都用得上的公共知识，每次推理再按输入内容动态唤醒 6 个最对口的细粒度路由专家。最终总参数 16.4B 的模型，每个词元只激活约 **2.8B** 参数，用自家 7B 稠密模型大约 **40% 的计算量**，就打出了同级甚至更强的表现。

![架构第一刀｜DeepSeekMoE原论文架构图：64路由专家加2共享专家每次仅激活2.8B参数](/obsidian-assets/deepseek-11-years-architecture-rise/image-moe-arch-e5ef38e23f.png)

### 第二刀：DeepSeekMath 的 GRPO，直接把 PPO 的评委模型省掉了

　　不到一个月，2024 年 2 月 5 日的 `DeepSeekMath 7B` 论文（`arXiv:2402.03300`）掏出了一颗后来引爆全球的种子——**GRPO（Group Relative Policy Optimization，群组相对策略优化）**。

　　在它之前，业界给大模型做强化学习几乎清一色用 PPO，而 PPO 有个要命的显存黑洞：除了主策略模型（Actor）和参考模型，你必须额外再养一个同等参数规模的价值评委模型（Critic）来给每一步动作打基线分。训一个 671B 大模型时，光是养这个评委模型就让显存和算力开销直接翻倍。

　　GRPO 的数学解法干脆利落：不要评委模型了。针对同一道题 $q$，先让当前策略采样出一组（例如 $G$ 条）候选回答 $\{o_1, o_2, \dots, o_G\}$，用规则或验证器拿到每条回答的标量奖励 $r_i$，然后直接在这一组内部算均值和标准差，拿相对优势 $A_i$ 替代 Critic 的价值估计：

```text
# 传统 PPO：必须维护与主模型等大的 Critic 网络 V_phi(s) 来计算优势函数
# DeepSeek GRPO：对同一提示 q 采样 G 条输出 {o_1, ..., o_G}，拿规则奖励 r_i 做组内标准化

Advantage_i = ( r_i - mean(r_1, ..., r_G) ) / ( std(r_1, ..., r_G) + eps )

# 效果对比：
# 1) 省去整个 Critic 模型权重与优化器状态（671B 级别直接省下数 TB 显存压力）
# 2) 特别适配数学题、代码单元测试这类可确定性验对错的客观奖励信号
# 3) DeepSeekMath 7B 借此在 MATH 基准冲到 51.7%（自一致性投票 60.9%），一年后在 R1 上彻底引爆
```

GRPO 核心相对优势公式：组内互评替代同规模 Critic 价值网络，直接砍掉约一半强化学习显存占用

![架构第二刀｜DeepSeekMath原论文GRPO算法图：组内相对打分彻底省掉同规模价值网络](/obsidian-assets/deepseek-11-years-architecture-rise/image-grpo-alg-6678932886.png)

### 第三刀：DeepSeek-V2 的 MLA，把 KV 缓存压缩掉 93.3%

　　真正让大模型推理经济学发生质变的，是 2024 年 5 月 6 日 `DeepSeek-V2`（`arXiv:2405.04434`）提出的 **MLA（Multi-Head Latent Attention，多头潜在注意力）**。

　　很多朋友用本地电脑或服务器部署长上下文模型时都有体会：跑着跑着显存就爆了，瓶颈往往不在模型权重本身，而在随着对话长度线性暴涨的 **KV Cache（键值缓存）**。业界此前用 MQA 或 GQA 合并注意力头来省显存，但这就像强行把十几份专业笔记合抄成一份摘要，省了纸却容易丢细节、掉智商。

　　MLA 的妙处在于把高维的 Key 和 Value 联合投影压缩进一个极窄的低秩潜在向量 $c_t^{KV}$ 里，推理时显存里只需要存这份压缩潜向量，算注意力时再通过矩阵吸收技巧把上投影矩阵直接合并进权重里还原计算，同时把位置编码 RoPE 解耦到独立小维度上避免冲突。结果极其夸张：236B 总参、21B 激活、128K 上下文的 DeepSeek-V2，跟自家 67B 稠密模型相比，**训练成本省掉 42.5%，KV 缓存直接暴降 93.3%，最高生成吞吐飙升 5.76 倍**。

![架构第三刀｜DeepSeek-V2多头潜在注意力MLA：训练省42.5%、KV缓存降93.3%、吞吐升5.76倍](/obsidian-assets/deepseek-11-years-architecture-rise/image-v2-mla-4f23525336.jpg)

　　物理成本彻底打穿之后，DeepSeek 直接掀了国内云厂商的桌子：V2 API 输入定价直接打到**每百万词元 1 元人民币**，不到当时 GPT-4 价格的百分之一。短短一周内，字节、阿里、百度、腾讯全线跟进降价，部分主力接口降幅直逼 97%，把中国大模型调用一口气拽进了按分钱计费的时代。

　　紧接着 6 月 `Coder-V2` 把支持语言扩到 338 种、9 月 `V2.5` 把对话与代码底座合一、12 月 `VL2` 把稀疏专家搬进多模态视觉（Tiny / Small / 标准版分别激活 1.0B / 2.8B / 4.5B）——到 2024 年底，DeepSeek 的全栈架构拼图已经严丝合缝。

## 三、DeepSeek-V3 与 PTX 汇编：在受限 H800 上抠出 557.6 万美元奇迹

　　2024 年 12 月 26 日，`DeepSeek-V3` 正式发布（`arXiv:2412.19437`）：671B 总参数、每词激活 37B、128K 上下文、吃进 14.8 万亿词元。真正让全球基础设施工程师反复把论文翻烂的，是表 1 那张精确到小数点后三位的训练工时单。

　　预训练消耗 **266.4 万 H800 GPU 小时**，长上下文扩展消耗 **11.9 万小时**，后训练消耗 **5 千小时**，三项合计 **278.8 万 H800 小时**。按当时每小时 2 美元的公开云租赁价折算，单次正式训练的账面算力开销是 **557.6 万美元**。

　　这里必须把边界讲清楚，避免跟风吹过头：论文白纸黑字注明，这 557.6 万美元只算了最后这一趟正式训练的机时费，**不包含前期架构试错、消融实验、数据清洗、人力工资和万卡机房硬件购置成本**。即便扣掉夸张的民间解读，能在卡间互联带宽被砍半的 H800 上把 671B 旗舰一次训稳，靠的也是一整套毫不妥协的软硬协同工程。

![工时原表｜DeepSeek-V3论文表1：278.8万H800小时与557.6万美元正式训练账面明细](/obsidian-assets/deepseek-11-years-architecture-rise/image-v3-cost-277a01d9fd.png)

　　算法侧，V3 上了三件利器：第一是**无辅助损失负载均衡（Auxiliary-Loss-Free Load Balancing）**——过去为了防止 MoE 专家“冷热不均”，得在损失函数里强加惩罚项，结果为了均匀反而伤了模型精度，V3 改成动态微调每个专家的路由偏置项，既治好了专家扎堆又不污染梯度；第二是 **MTP（多词元预测）**，让模型每步多往后看几个词元，训练时压榨出更密的数据信号，推理时还能天然兼容投机解码加速；第三是**原生 FP8 混合精度训练**，采用细粒度块级量化（1×128 激活分组、128×128 权重分组）叠加高精度累加，在不掉点的前提下把 Hopper 架构单卡算力直接翻倍。

　　可真正让同行头皮发麻的，在系统底层。由于出口限制，H800 的卡间 NVLink 互联带宽被阉割到了 **400 GB/s**，跨节点还有昂贵的 All-to-All 专家路由通信。如果照搬标准 PyTorch 和 NCCL 通信封装，GPU 大量时间都会傻等网卡搬数据。

　　DeepSeek 工程师干脆绕开常规 CUDA 高层接口，直接钻进更底层的 **PTX（Parallel Thread Execution）虚拟机汇编指令**写通信内核！下面这段摘自开源仓库 `deep_ep/include/deep_ep/common/ptx.cuh` 的真实生产源码，能让你直观看懂什么叫“把硅片榨到最后一滴油”：

```cpp
// 源自 DeepSeek 开源周 Day 2 仓库 deep_ep/include/deep_ep/common/ptx.cuh
__forceinline__ __device__ int elect_one_sync() {
    int pred = 0;
    asm volatile(
        "{\n"
        ".reg .b32 %%rx;\n"
        ".reg .pred %%px;\n"
        "      elect.sync %%rx|%%px, %1;\n"
        "@%%px mov.s32 %0, 1;\n"
        "}\n"
        : "+r"(pred) : "r"(0xffffffff));
    return pred;
}

__forceinline__ __device__ void mbarrier_init_with_fence(mbarrier* ptr, const int& arrive_count = 1) {
    asm volatile("mbarrier.init.shared::cta.b64 [%1], %0;" ::
                 "r"(arrive_count), "r"(static_cast<uint32_t>(__cvta_generic_to_shared(ptr))));
    asm volatile("fence.mbarrier_init.release.cluster;" ::);
}
// 同时配合 L2 缓存驱逐提示 kEvictFirst，让通信数据流过即清、绝不挤掉常驻 L2 的计算权重
```

真实生产源码节选（DeepEP/ptx.cuh）：直接用 PTX 内联汇编控制异步内存屏障与线程束选举，绕过高层封装开销

![底层狠活｜DeepEP生产级内联PTX汇编源码：绕开常规CUDA封装守住L2缓存榨干400GB/s带宽](/obsidian-assets/deepseek-11-years-architecture-rise/image-h800-ptx-1ee7a0074c.jpg)

　　硬件资源切分更是精确到流处理器级别。一颗 H800 共有 **132 个流多处理器（SM）**，DeepSeek 硬生生划出 **20 个 SM 专职负责跨卡网络通信**，剩下 **112 个 SM 全力跑矩阵计算**，同时用自研双向流水线并行算法 **DualPipe** 把前向计算、反向梯度和跨卡 All-to-All 通信严丝合缝叠在同一个时间槽里，把流水线等待气泡几乎压到归零。别人拿到受限显卡先叹气，他们直接下钻到汇编层和缓存驱逐策略，把物理瓶颈拆解成了可精确调度的工程问题。

![硅片切分｜H800芯片132个流处理器硬划112块计算核与20块通信核配合DualPipe零气泡重叠](/obsidian-assets/deepseek-11-years-architecture-rise/image-h800-sm132-1e10374e79.jpg)

## 四、R1 纯强化学习顿悟时刻与震撼硅谷的“开源周”

　　V3 亮相还不到一个月，2025 年 1 月 20 日，**DeepSeek-R1**（`arXiv:2501.12948`）正式引爆全球海啸。这里有一个技术圈经常混为一谈的关键区分，读完原论文你就不会再被带偏：**R1-Zero 和正式版 R1 并不是同一条训练流水线。**

　　实验版 `DeepSeek-R1-Zero` 走的是极端纯血路线：直接在基座模型上跳过所有人工监督微调（SFT），不喂一条人类手写解题过程，纯粹靠前面提到的 GRPO 强化学习，让模型自己在数学和代码题海里靠最终对错奖惩试错。结果惊人的一幕发生了——模型自己长出了**延长思考链、自我验算、发现逻辑矛盾后停下来推倒重来的“顿悟时刻（Aha Moment）”**，单靠纯 RL 就把 AIME 2024 竞赛分推到了 71 分。

　　只不过纯 RL 产出的思维链容易中英夹杂、排版难读，所以正式交付版 `DeepSeek-R1` 加入了数千条精选冷启动长思维链，再走“两阶段 SFT + 两阶段 RL”打磨可读性与通用对齐，最终把 **AIME 2024 Pass@1 拉到 79.8 分、MATH-500 干到 97.3 分**，正面追平当时闭源收高价月费的 OpenAI o1。

　　更狠的组合拳在后面：DeepSeek 用最宽松的 **MIT 协议**直接公开全部权重，还顺手把 671B 大模型的长思维链蒸馏进 Qwen（1.5B / 7B / 14B / 32B）和 Llama（8B / 70B）六款小模型里，让普通开发者用单张消费级显卡甚至 Mac 笔记本就能在本地跑起长链推理；一周后又放出解耦视觉编码的统一多模态模型 `Janus-Pro-7B`。

　　1 月 28 日，微软 Azure AI Foundry、GitHub、亚马逊 AWS Bedrock 和英伟达 NIM 连夜把 R1 接入自家云端。2 月 2 日，Hugging Face Open-R1 团队做独立复测，把 `R1-Distill-Qwen-32B` 在 MATH-500 上跑出了 **95.0 分**（甚至略高于官方自报的 94.3 分），同时也客观指出完整训练数据与 671B 端到端训练代码并未全部公开——权重开源加论文可复现，本身已经足够把闭源推理模型的溢价彻底打穿。

　　如果说 R1 震碎了华尔街对闭源推理护城河的想象，那一个月后 2025 年 2 月 24 日启动的**“开源周（Open-Source Week）”**，就是直接把全世界的系统工程师看服气了。连续五天，DeepSeek 每天放一个线上正在跑的核心基础设施仓库，没有一句 PPT 空话，全是真刀真枪的生产代码，第六天还顺手晒出了单日真实吞吐与利润账单：

| 日期 | 开源仓库 / 发布项 | 核心技术机制与源码级亮点 | 官方公开实测硬指标 |
| --- | --- | --- | --- |
| Day 1 | FlashMLA | 面向 Hopper GPU 的 MLA 解码内核，支持 BF16 与块大小 64 的分页 KV 缓存，优化变长序列访存 | H800 显存带宽拉满 3,000 GB/s；BF16 算力上限 580 TFLOPS |
| Day 2 | DeepEP | 业界首个开源 MoE 专家并行 All-to-All 通信库，打通节点内 NVLink 与跨节点 RDMA，原生 FP8 分发 | 直接公开内联 PTX 汇编与低延迟解码内核，支持计算通信重叠 |
| Day 3 | DeepGEMM | 纯即时编译（JIT）的 FP8 矩阵乘法库，无重型依赖，支持稠密与两种 MoE 布局，核心逻辑仅约 300 行 | Hopper 架构实测冲破 1,350+ FP8 TFLOPS，多尺寸反超手工调优库 |
| Day 4 | DualPipe + EPLB + profile-data | 双向流水线并行重叠前向/反向/通信；专家并行负载均衡器；完整公开 V3/R1 计算通信重叠剖析档案 | 流水线气泡压近归零，全行业首次直接看到满血 671B 调度剖析图 |
| Day 5 | 3FS + Smallpond | Fire-Flyer 分布式并行文件系统与轻量数据处理框架，榨干现代 NVMe SSD 与 RDMA 网络强一致随机读 | 180 节点聚合峰值读速 6.6 TiB/s；25 节点 GraySort 3.66 TiB/min；单客户 KVCache 读取 40+ GiB/s |
| Day 6 | 推理系统单日生产账单 | 大规模跨节点 EP 批量扩展 + Prefill/Decode 分离 + 昼夜错峰调度压低物理算力成本 | 单 H800 节点 73.7k 输入 / 14.8k 输出 tok/s；按 R1 标准价测算理论成本利润率 545% |

> 数据全部核自 DeepSeek Open-Infra 官方仓库 open_infra_index README 及 Day 1–6 发布实录（2025-02-24 至 03-01）；另见 ISCA 2025 硬件反思论文 arXiv:2505.09343。

![开源周核心｜DeepGEMM约300行极简即时编译内核在Hopper显卡飙出1350+ FP8 TFLOPS](/obsidian-assets/deepseek-11-years-architecture-rise/image-open-deepgemm-2a9a709c69.jpg)

![存储引擎｜自研分布式文件系统3FS在180节点集群实测聚合峰值读速冲破6.6 TiB/s](/obsidian-assets/deepseek-11-years-architecture-rise/image-fs-3fs-ff503a6f70.png)

![单位经济｜开源周第六天公开单日账单：单H800节点73.7k/14.8k吞吐与545%理论利润率](/obsidian-assets/deepseek-11-years-architecture-rise/image-day6-545-983f0bbb48.jpg)

　　盯紧第六天那组数字：单个 H800 节点每秒吞吐 **73,700 输入词元、14,800 输出词元**，按 R1 官方公开定价折算，理论成本利润率高达 **545%**（当然官方也坦诚说明，实际收入因为网页端免费、App 免费以及夜间半价优惠会低于理论值）。但这张公开账单彻底封死了“低价只是靠贴钱补贴赚吆喝”的质疑——人家靠跨节点大 Batch、3FS 高速缓存命中和计算通信重叠，把极低定价做成了高毛利的工程印钞机。

## 五、2025 到 2026：从稀疏注意力、自验证数学到百万上下文与双芯片联训

　　很多团队拿到一次全球出圈就容易飘在庆功宴里，DeepSeek 在整个 2025 年和 2026 年的发布频率反而像一台精密节拍器，几乎每隔两三个月就甩出一次架构升级，而且每一步都死死咬住同一条主线——**更少激活、更小缓存、更强自主验证与更低长文算力。**

　　先看 2025 年的密集进化：3 月 `V3-0324` 补强前端与函数调用，把 MMLU-Pro 从 75.9 推到 81.2、GPQA 从 59.1 拉到 68.4；5 月 `R1-0528` 加厚后训练和思考深度，把 AIME 2025 从 70.0 一口拉到 87.5、AIME 2024 推上 91.4，明显压低了幻觉；8 月 `V3.1` 用单一权重融合慢思考（Think）和快回答（Non-Think），追加约 8,400 亿词元长上下文续训并引入 `UE8M0 FP8` 缩放格式，主战场正式从聊天转向多步工具调用；9 月 `V3.1-Terminus` 治好了中英混杂的顽疾，把 SWE-Verified 从 66.0 提到 68.4、Terminal-bench 从 31.3 提到 36.7。

　　真正为 2026 年百万窗口铺路的两枚重磅拼图在 2025 年底落地。一枚是 9 月底 `V3.2-Exp` 首次推出的 **DSA（DeepSeek Sparse Attention，细粒度稀疏注意力）**——它给长上下文装了一个极轻量的“闪电索引器（Lightning Indexer）”，每次计算注意力前先筛出最相关的前 K 块 KV 片段，避开把几十万词元全盘两两相乘的二次方算力爆炸。另一枚是 11 月底 `DeepSeekMath-V2`（`arXiv:2511.22570`），把推理从“只赌最终答案蒙对没”推进到了**可自验证定理证明**：让生成器写证明、验证器挑错、元验证器再审计验证器有没有放水。

　　高算力搜索评测下，它在 **IMO 2025 达到 83.3%、CMO 2024 达到 73.8%、Putnam 2024 拿下了 120 满分里的 118 分**。紧接着 12 月 `V3.2` 正式版把后训练强化学习算力拉到预训练成本的 **10% 以上**，把深度思考直接织进了工具调用循环里，高算力版 `Speciale` 在 IMO、CMO、IOI、ICPC 四项国际赛复测里全部触达金牌线（注：系官方按竞赛规则复测成绩，非正式现场参赛）。

![自验证证明｜DeepSeekMath-V2三方互审突破IMO 2025 83.3%与Putnam 118/120高分](/obsidian-assets/deepseek-11-years-architecture-rise/image-mathv2-imo-180e386086.jpg)

　　到了 2026 年，战火烧向“100 万词元上下文真能用起来”与“真实生产力桌面代理（CUA）”。4 月 24 日发布的 `DeepSeek-V4` 预览版（`arXiv:2606.19348`）把原生窗口直接推到 **100 万词元**：大杯 `V4-Pro` 总参 1.6 万亿、激活 49B，小杯 `V4-Flash` 总参 284B、激活 13B。

　　为了不让百万上下文沦为显存炸裂、跑起来慢如蜗牛的花瓶，V4 引入了 **CSA（压缩稀疏注意力）叠加 HCA（重度压缩注意力）**混合架构——在 100 万词元长度下，V4-Pro 的单 token 推理计算量硬压到 V3.2 的 **27%**，KV 缓存只剩原来的 **10%**！8 月 13 日 `V4-Pro-0813` 正式版进一步强化生产级代理，把 Terminal Bench 2.1 从 72.1 拉到 **87.9**，DeepSWE 从 12.8 暴涨到 **62.7**，并原生支持 low / high / max 三档思考深度以及 Responses API / Codex 工作流。

![百万上下文｜DeepSeek-V4技术报告实证：CSA加HCA把百万窗口算力压至27%、KV显存压至10%](/obsidian-assets/deepseek-11-years-architecture-rise/image-v4-eff-a020f53b13.jpg)

　　9 月 10 日的 `V4.1-Flash` 甚至打破了沿用多年的对称解码器架构定式，换上 552B 骨干的**非对称因果编解码结构（Asymmetric Causal Encoder-Decoder）**：读取超长上下文的 Prefill 阶段只激活 **8B** 参数，生成吐字的 Decode 阶段激活 **16B** 参数，原生支持图文输入，把全局 KV 缓存压到了每词元约 **890 字节**，比同年的 V4-Flash 又砍掉四分之三！

　　而就在 2026 年 12 月 14 日，最新发布的 `V4.1-Flash-1214` 亮出了两张足以改写行业格局的硬牌。第一张是并行工具调用与真实电脑操控能力（CUA）：Terminal-Bench 4.1 从 39.2 跳到 **61.1**，THU-ResearchMath 从 42.7 飙到 **65.7**，官方无剪辑实测里，它能自己打开 Blender 从零搭三维房间模型、切进 Photoshop 排海报，还能打开京东比对显示器参数、翻用户评价、问客服走完真实下单链路。

　　第二张硬牌分量更重——**V4.1-Flash-1214 由英伟达 GPU 与华为昇腾 950DT 联合训练完成**。这意味着中国最前沿的开源大模型与国产算力芯片，已经能在同一条超大规模训练流水线上协同跑通，单一硬件锁死的紧箍咒正式撕开了一道口子。

![异构突破｜V4.1-Flash-1214由英伟达GPU与华为昇腾950DT在同一条超大规模流水线联合训练](/obsidian-assets/deepseek-11-years-architecture-rise/image-dual-silicon-b9532ea575.jpg)

| 时间 | 里程碑版本 / 论文 | 总参 / 激活 / 窗口 | 关键架构突破与核验量化战果 |
| --- | --- | --- | --- |
| 2019–2024 | 萤火一号 / 二号 AI-HPC (SC24) | 万卡 PCIe A100 集群 | HFReduce + HaiScale + 3FS 软硬协同，达 DGX-A100 约 80% 性能、功耗 <60% |
| 2023-11 | DeepSeek-Coder & LLM 67B | 1.3B–67B / 16K | 2T 词元扎实双语与代码底座，商用友好开源，67B Chat HumanEval 73.8 / GSM8K 84.1 |
| 2024-01 | DeepSeekMoE | 16.4B / 2.8B | 64 路由 + 2 共享细粒度专家隔离，用 7B 稠密模型约 40% 计算量打出同级水准 |
| 2024-02 | DeepSeekMath (GRPO) | 7B | 群组相对奖励省掉 PPO 同体量 Critic 评委模型，MATH 51.7%（自一致性 60.9%） |
| 2024-05 | DeepSeek-V2 (MLA) | 236B / 21B / 128K | 低秩潜空间压缩 KV 缓存 -93.3%、训练省 42.5%、吞吐 5.76x，每百万词 1 元引爆价格战 |
| 2024-12 | DeepSeek-V3 | 671B / 37B / 128K | 14.8T 词元、无辅助损失均衡、MTP、FP8、PTX 20 SM 通信与 DualPipe；正式训练 278.8 万 H800 小时（$5.576M） |
| 2025-01 | DeepSeek-R1 & R1-Zero | 671B + 6 款蒸馏 | 纯 RL 涌现自验证反思链；R1 达 AIME 2024 79.8 / MATH-500 97.3，MIT 开源登顶美区免费榜 |
| 2025-02 | 开源周 5 仓库 + Day 6 | 生产级全栈基建 | FlashMLA 3000 GB/s、DeepEP、DeepGEMM 1350+ TFLOPS、DualPipe、3FS 6.6 TiB/s、理论利润率 545% |
| 2025-08–12 | V3.1 / DSA / Math-V2 / V3.2 | 671B / 128K | 混合快慢思考、闪电索引器 DSA、三方互审定理证明（IMO 83.3% / Putnam 118/120）、RL 算力破预训练 10% |
| 2026-04–08 | DeepSeek-V4 & V4-Pro-0813 | 1.6T / 49B / 1M | CSA+HCA 把 1M 窗口算力压至 V3.2 的 27%、KV 仅 10%；Terminal Bench 2.1 87.9 / DeepSWE 62.7 |
| 2026-09–12 | V4.1-Flash & 1214 | 552B / 8B-16B / 1M | 非对称因果编解码（KV ~890 B/tok）、英伟达 GPU + 华为昇腾 950DT 联合训练、桌面 CUA 实操落地 |

> 所有架构参数与评分均核自 DeepSeek 官方论文（arXiv）、官方模型卡与发布公告。

## 六、把三条主线拧成一股绳：中国开源生态怎么反超并改写规则

　　把这十一年连成一条完整曲线，DeepSeek 真正跑通的从来不是某一次榜单第一，而是**算法、系统工程与开源生态三条链的彻底闭合**：算法把推理和长上下文的天花板顶出来，系统工程钻进汇编和文件系统把物理成本砸到底，MIT 开源把全球开发者和云厂商全部卷进来一起验证、蒸馏、部署、再创造。

　　两份独立的国际统计把这场格局重构量化得很直白。第一份是斯坦福大学《2025 AI Index》报告：2024 年重要基础模型数量上，美国机构依然以 40 个领先中国的 15 个，可中美顶尖模型之间的性能分差在短短一年里断崖式抹平——**MMLU 差距从 17.5 个百分点缩到 0.3，MATH 从 24.3 缩到 1.6，HumanEval 从 31.6 缩到 3.7，MMMU 从 13.5 缩到 8.1**。

　　第二份是覆盖 Hugging Face 平台 85.1 万个开源模型、22 亿次下载记录的实证研究（`arXiv:2512.03073`）：在 2024 年 8 月到 2025 年 8 月新创建模型的滚动下载份额里，**中国开发者以 17.1% 反超美国的 15.8%**，光 `deepseek-ai` 一家就独占 9.6%，阿里 Qwen 拿下 4.6%（当然必须标清口径，这是特定窗口内开源模型下载份额，不等同于全球商业总市场份额）。

![开源版图｜覆盖85.1万模型与22亿次下载统计：中国新模型份额17.1%反超美国15.8%](/obsidian-assets/deepseek-11-years-architecture-rise/image-hf-share-23d7e575f9.jpg)

> [!warning] 开源权重只是入场券，后面还有三场硬仗
> 把论文、权重和推理内核摊在阳光下确实提气，但也别把开源当成终点。完整训练语料治理、多步桌面代理（CUA）执行过程中的安全权限隔离、以及跨架构异构芯片在更大规模集群上的稳定调度，都是接下来绕不开的硬骨头。对于个人与中小团队，今天本地部署满血 671B 仍受显存门槛限制，优先用好蒸馏版或 V4.1-Flash 的高性价比 API 才是务实路径。

## 七、一手论文、官方发布与开源仓库权威原链索引

| 分类 | 原始论文 / 官方文档 / 仓库名称 | 一手验证原链 |
| --- | --- | --- |
| 超算基建 | Fire-Flyer AI-HPC（SC24 萤火二号软硬协同） | [查看页面：arxiv.org · 2408.14158](<https://arxiv.org/abs/2408.14158>) |
| 底层架构 | DeepSeekMoE（细粒度与共享专家隔离） | [查看页面：arxiv.org · 2401.06066](<https://arxiv.org/abs/2401.06066>) |
| 强化学习 | DeepSeekMath（GRPO 群组相对策略优化） | [查看页面：arxiv.org · 2402.03300](<https://arxiv.org/abs/2402.03300>) |
| 显存压缩 | DeepSeek-V2（多头潜在注意力 MLA） | [查看页面：arxiv.org · 2405.04434](<https://arxiv.org/abs/2405.04434>) |
| 旗舰工程 | DeepSeek-V3 技术报告（含表 1 278.8 万小时工时） | [查看页面：arxiv.org · 2412.19437](<https://arxiv.org/abs/2412.19437>) |
| 推理破圈 | DeepSeek-R1（R1-Zero 纯 RL 与 6 款蒸馏模型） | [查看页面：arxiv.org · 2501.12948](<https://arxiv.org/abs/2501.12948>) |
| 硬件反思 | Insights into DeepSeek-V3（ISCA 2025 硬件架构论文） | [查看页面：arxiv.org · 2505.09343](<https://arxiv.org/abs/2505.09343>) |
| 自验证数学 | DeepSeekMath-V2（IMO 83.3% / Putnam 118/120） | [查看页面：arxiv.org · 2511.22570](<https://arxiv.org/abs/2511.22570>) |
| 稀疏代理 | DeepSeek-V3.2（DSA 稀疏注意力与工具融合） | [查看页面：arxiv.org · 2512.02556](<https://arxiv.org/abs/2512.02556>) |
| 百万窗口 | DeepSeek-V4（1M 上下文 CSA+HCA 效率报告） | [查看页面：arxiv.org · 2606.19348](<https://arxiv.org/abs/2606.19348>) |
| 最新动态 | V4.1-Flash-1214 官方公告（双芯联训与 CUA） | [https://api-docs.deepseek.com/zh-cn/news/news261214/](<https://api-docs.deepseek.com/zh-cn/news/news261214/>) |
| 开源周总目 | DeepSeek Open-Infra 索引（含 Day 1–6 全链接） | [项目仓库：deepseek-ai/open-infra-index](<https://github.com/deepseek-ai/open-infra-index>) |
| 内核源码 | FlashMLA / DeepEP / DeepGEMM / DualPipe / 3FS | [项目仓库：deepseek-ai/DeepEP](<https://github.com/deepseek-ai/DeepEP>) |
| 独立统计 | Stanford 2025 AI Index 技术性能分差报告 | [查看页面：hai.stanford.edu · technical-performance](<https://hai.stanford.edu/ai-index/2025-ai-index-report/technical-performance>) |
| 开源下载 | 85.1 万开源模型 / 22 亿次下载份额研究 | [查看页面：arxiv.org · 2512.03073](<https://arxiv.org/abs/2512.03073>) |

> 访问 GitHub、arXiv 或 Hugging Face 等海外站点时，如遇网络受限需要国际网络环境。

　　从杭州量化机房里的萤火超算，一路穿过 MoE、GRPO、MLA、手写 PTX 汇编和五天连掀底牌的开源周，再打到 2026 年底的百万上下文与跨架构算力联合训练，DeepSeek 用十一年证明了一件朴素又残酷的事：**在算力受限的牌桌上，靠喊口号赢不了牌局，把数学压缩和底层系统工程做成十年如一日的长期主义，才有资格亲手重写全球 AI 的游戏规则。**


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
