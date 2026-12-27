---
title: 狂吐2.8万词卡死：Inkling架构深扒
slug: inkling-looped-moe-architecture
status: published
article_type: article
date: 2026-11-26
updated: 2026-12-19
summary: 20.16GB 体积跑分追平千问 27B、M5 Pro 改码飙上 102.4 tok/s，为何遇到对称逻辑题却狂吐 28,672 词卡死？逐行拆解源码四大病根与可变循环进化路。
categories:
  - 学习思考
tags:
  - AI
  - 热点速递
cover: /obsidian-assets/inkling-looped-moe-architecture/cover-8f28c87614.jpg
brand_slogan: 让AI成为你的超能力
legacy_paths: []
---

> [!abstract]
> 拆开本机 config.json、inkling2/model.py 引擎源码与 M5 Pro 64GB 六分支实测台账：为什么它改代码飙到 102.4 tok/s，撞上对称逻辑题却陷入 28,672 词死循环？
> 黑粉科技 · 2026-11-26

　　前 OpenAI 首席技术官 Mira Murati 带队创办 Thinking Machines Lab 后，交出的第一份开源权重答卷 **Inkling-2-Mini**，刚发出来那两天直接把本地部署圈炸开了锅。看纸面成绩单确实太唬人：原包主权重 **19.53 GB** 外加 **0.64 GB** 投机草稿头，总体积刚过 **20.16 GB**，却在权威评测平台 Artificial Analysis 智力指数上拿到 **20.1 分**，跟实打实的稠密旗舰 **Qwen3.8-27B** 打成平手；SWE-bench Verified 真实仓库修补刷到 **79.2%**，LiveBench 2.0 推理冲到 **87.1%**。

![一手原图｜Artificial Analysis 智力指数与 5.4B 激活参数帕累托前沿](/obsidian-assets/inkling-looped-moe-architecture/image-aa-index-04043beaae.webp)

　　可等大家兴冲冲把权重拉回自己电脑一跑，评论区风向一夜反转。外网社区拿经典 SVG 画图题考它，画出来的鹈鹕空间构图严重失真；我在手头这台 **Apple M5 Pro 64GB** 真机上测了一道五枚芯片互相指认好坏的对称逻辑压力题，现场更离谱——它直接在 `<think>` 思考框里原地打转，连续狂吐 **28,672 个思考词元**、跑满 **25 分钟**撞上超时红线，最后正文连一个字都没憋出来。

![社区一手原图｜Simon Willison 鹈鹕骑自行车 SVG 空间拓扑实测](/obsidian-assets/inkling-looped-moe-architecture/image-pelican-svg-7f2c0a46a3.jpg)

　　纸面榜单没输过，一干复杂活就偏科甚至卡死。“能刷高分”和“能当日常全能主力”，在端侧模型上完全不是一回事。

　　今天咱们不聊别的模型，直接拆开本机硬盘里 `thinkingmachines/Inkling-2-Mini` 的原始 `config.json`、`chat_template.jinja`、底层推理引擎 `inkling2/model.py` 与 Metal 核函数源码、官方发布页一手图表以及 M5 Pro 六分支实测实测台账，把这套**循环混合专家架构（Looped MoE）**从头拆穿：它底层到底怎么转的？为什么甜点区极快、复杂题却集体翻车？下一代又会怎么填平这些坑？

## 底层源码拆解：前奏重置、64 维增益遗忘门控与零 RoPE 四道软截断

　　打开仓库里的 `config.json`，第一眼就能看懂 Thinking Machines 的野心。传统端侧模型想涨智商只能死堆物理层数，参数一涨，16GB 和 24GB 内存的笔记本直接爆显存出局。

　　Inkling-2-Mini 采用了马里兰大学 Jonas Geiping 团队在《Scaling up Test-Time Compute with Latent Reasoning: A Recurrent Depth Approach》（arXiv:2502.05171）中验证的**隐空间递归深度**思路：跳过硬垒物理层数的老路，改用让同一批神经网络层在时间轴上反复循环。官方消融实验也直接给出了证据：把循环放在中段核心层可带来 **1.51–1.91×** 的等效预训练算力增益，显著优于放在末段层的 **1.24–1.36×**。

![本机原件｜config.json 核心架构参数](/obsidian-assets/inkling-looped-moe-architecture/image-config-json-9cf69fb31d.webp)

![官方一手架构图｜Thinking Machines 前奏 1 遍 + 核心块 3 遍 + 消息传递](/obsidian-assets/inkling-looped-moe-architecture/image-tm-arch-fig-043ffeddff.png)

![官方消融原图｜中段循环（1.51–1.91×）对比末段循环（1.24–1.36×）等效算力增益](/obsidian-assets/inkling-looped-moe-architecture/image-tm-loop-gain-ea02caff0a.png)

　　核对 `num_hidden_layers: 24` 与 `loop_config`，整颗模型的物理层只有 **24 层**，执行调度却被拆成 **48 次逻辑层访问（Layer Visits）**：开头第 `0–5` 层叫**前奏（Prelude）**，只跑 1 遍；结尾第 `18–23` 层叫**尾声（Coda）**，也只跑 1 遍；最核心的中间第 `6–17` 层共 12 层，每生成一个词都要原地循环跑满 **3 遍（36 次访问）**。但翻开本机 `omlx/patches/inkling2/model.py` 第 `908–933` 行源码，你会发现一个全网几乎没人提过的硬核细节：

![引擎源码｜inkling2/model.py 前奏重置与 64 维增益遗忘门控](/obsidian-assets/inkling-looped-moe-architecture/image-loop-code-804c8f26fa.webp)

　　**它绝非把第 17 层的输出粗暴塞回第 6 层重跑！** 看右侧源码第 `919` 行 `h, blocks = prelude[0], list(prelude[1])`：在进入第 2 圈和第 3 圈之前，主干隐向量 `h` 会**强制重置回第 5 层前奏的初始输出**！上一圈跑出来的 6 层块表征则被打包进记忆库 `bank`，通过一套 **`gate_rank: 64` 的低秩下投影（`loop_down`）与增益遗忘门控器（`loop_gain_forget`）**，分四路精准注入下一圈的 `Q`、`K`、`V` 与 `MLP` 输入端。

　　与此同时，每一层内部塞入了 **128 个由 Sigmoid + 偏置打分的细粒度路由专家**，每次只挑 **Top-8** 干活（单圈激活 `3.4B`，三圈动态换专家后等效激活推高到 `5.4B`），并按 `n_layers_per_attn_res_block: 6` 集成了月之暗面 Kimi 团队提出的 **Attention Residuals（注意力残差，arXiv:2603.15031）**，让 48 次访问聚合成 **8 个单位 RMS 归一化记忆块**跨层直连。

![论文一手原图｜Kimi Block Attention Residuals（arXiv:2603.15031 Figure 1）](/obsidian-assets/inkling-looped-moe-architecture/image-paper-attnres-b616275ac4.webp)

　　为了防止同一套共享权重连乘三圈引发激活值指数级爆炸，工程师在底层连下了**四道数值铁箍**：① 注意力 Value 向量开启无参数强归一化（`use_value_norm_no_gamma: true`）；② Query/Key 与相对偏置分别锁死 `22.63`（$16\sqrt{2}$）和 `8.0` 的 L2 模长上限；③ MoE 专家门控压在 **`mlp_gate_softcap: 4.0`**、上投影压在 **`25.0`**；④ 最终词表输出再套一道 **`30.0`** 的 $\tanh$ 软截断。

　　更反常规的是，它的文本主干里**完全取消了传统的 RoPE 旋转位置编码**！词序感知全靠每层 **4 组核宽 `K=4` 的 FP32 因果一维短卷积**（`k_sconv, v_sconv, attn_sconv, mlp_sconv`）外加 **16 维输入条件相对位置偏置（`d_rel: 16, rel_extent: 1024`）**。配合预训练第一天起就跑在 **20 层 NVFP4（Group 16 双级缩放）+ 4 层 MXFP8（Group 32）**上的原生低位权重，主包精确体积定格在 **19.53 GB（19,526,019,168 字节）**。

![底层核函数｜零 RoPE 短卷积、1024 相对偏置与禁用标准 FlashAttn](/obsidian-assets/inkling-looped-moe-architecture/image-sconv-code-5dbc3137e2.webp)

## 甜点区真香：四出口马尔可夫草稿头、双归一化玄机与 102.4 tok/s 狂飙

　　客观评价，只要落进语法高度收敛的代码修改甜点区，这套循环架构快得让人惊喜。同一个词元经过核心层连续三次提纯，代码补全时的输出概率尖峰极高。

　　它附带的 **0.64 GB 多词元预测草稿头（`mtp.safetensors`）** 跳出了普通单层线性头局限，专门专门挂载在第 **`5、23、41、48`** 四个全局逻辑出口上（分别对应前奏末、第 1 圈末、第 3 圈末与尾声末），用 3 层混合解码块加 **`markov_rank: 256` 的循环隐藏态头**一次性并行连猜 **8 个词元（`block_size: 8`）**！

![运行时源码｜MTP 双重归一化（87% vs 58%）与 40×40 视觉空间折叠](/obsidian-assets/inkling-looped-moe-architecture/image-mtp-vis-code-f8b8d38ecc.webp)

　　看上面左侧 `inkling_vlm_runtime.py` 第 `27–30` 行注释还藏着一个极易踩坑的引擎实现细节：草稿头的词嵌入必须经过 `block.embed_norm(backbone.embed_norm(embed(ids)))` **双重 RMSNorm**，如果推理框架漏掉一层直接喂原始嵌入，第 0 层草稿一致率会当场从 **`87%` 暴跌到 `58%`**！一旦把双归一化和有状态窗口对齐，投机加速立刻火力全开：

![官方实测榜｜Strata 循环算子跨硬件单流吞吐对比（RTX 5090 达 250.3 tok/s）](/obsidian-assets/inkling-looped-moe-architecture/image-strata-speed-9aeb8814fd.webp)

![本机一手实测图｜Apple M5 Pro 64GB 六引擎解码速度与常驻物理内存对比](/obsidian-assets/inkling-looped-moe-architecture/image-m5-speed-rss-aac0b1a9cc.webp)

| 推理引擎与档位（Apple M5 Pro 64GB） | 冷启动 | 峰值物理内存 | 代码重写吞吐 | edit_file 耗时 | T5 逻辑题 / 长文首字 |
| --- | --- | --- | --- | --- | --- |
| Strata v0.2.20 · SQ-15（原生循环内核） | 2.27s | 12.21 GiB | 102.40 tok/s | 3.09s（62.7/s） | 3/3 全对 · 45.3K 暖首字 0.228s |
| Unsloth b12651 · Unbound v2.1 IQ2_M + DSpark | 5.80s | 13.81 GiB | 54.44 tok/s（95.4%接受） | 6.75s（81.5%接受） | 3/3 全对 · 8/8 看图全中 |
| oMLX 0.8.3 · oQ4-mtp + 4-bit TurboQuant KV | 8.39s | 9.39 GiB | 40.77 tok/s（76.6%接受） | 5.54s（84.8%接受） | 省近 7 GiB · 14.6K 暖首字 0.985s |
| oMLX 0.8.3 · 关闭 MTP 与 KV4 对照 | 6.47s | 16.34 GiB | 35.45 tok/s | 14.87s | 48 次访问缓存吃掉 6.95 GiB |
| Atomic Engine · AD-IQ2_M（8GB 固态流式） | 5.00s | 6.34 GiB | 41.67 tok/s | 7.68s | 488,434 次 SSD 冷读 · 16GB 可跑 |

> 本机实测完整实测台账：localbrain/docs/benchmarks/INKLING_2_4_9_M5_PRO_BENCHMARK.json

　　看官方跨硬件榜单和我的 M5 Pro 真机实测台账：专门重写循环算子的 **Strata** 在 RTX 5090 上单流飙到 **250.3 tok/s**，`SQ-15` 档与原版选词一致率达 **96.68%**；在我这台 M5 Pro 上单流冲上 **102.40 tok/s**，修补 Rust `src/slots.rs` 除零崩溃调用 `edit_file` 仅需 **3.09 秒**，45.3K 长文热前缀首字延迟低至 **0.228 秒**。`Unbound v2.1 + DSpark` 代码重写接受率更是刷到 **95.4%**；而 `Atomic Engine` 靠 **48.8 万次** NVMe 固态冷专家按需流式读取，硬是把峰值常驻内存锁死在 **6.34 GiB**，让 16GB 入门款 Mac 也能跑出 **41.67 tok/s** 的代码补全。

## 四大翻车病根全破案：专家截肢、40×40 空间折叠、滑窗失忆与 48 次访问显存墙

　　把源码逐行翻到底，外网和咱们实测撞上的所有怪毛病，全都找到了严丝合缝的工程病根：

　　**病根一：`TextArgs` 默认 384 专家留铁证——中途砍掉 256 个低频专家 + `n_shared_experts: 0` 零底座偏科。** 回看前面 `inkling2/model.py` 第 `69` 行源码，`TextArgs` 类里的默认参数赫然写着 **`n_routed_experts: int = 384`**！

　　官方技术报告也坦白，模型预训练起锅时每层确实有 384 个专家；训练中途为了塞进消费级电脑，团队按激活频率一刀砍掉了整整三分之二（**256 个低频专家**），仅留最高频的 **128 个专家**做蒸馏恢复，同时在 `config.json` 第 `61` 行把常驻共享专家设为 **`"n_shared_experts": 0`**（DeepSeek 与千问 MoE 均保留常驻共享专家托底基础常识）。高频英文 Python 套路全挤在留存的 128 个专家里，刷榜分数自然不掉；但低频调用的**三维空间几何坐标、SVG 矢量拓扑和冷门多语言细节**，全跟着那 256 个专家被一刀切没了！

　　**病根二：23 层 HMLP 视觉塔把 `40×40` 像素硬折成 1 个词元，加上 20 层窄滑窗与 `rel_extent=1024` 超距归零。** 为什么它看细密中文界面会把“**离线优先**”认成“**高线优先**”？拆开 `modeling_inkling.py` 第 `863` 行 `fold_timespace_to_depth` 就明白了：视觉端弃用了标准 ViT，改用用 23 层空间折叠感知机，原生切片 `native_patch_size: 20` 再叠两倍 `adapter_merge_size: 2`，相当于每 **`40×40` 像素区域被硬生生压扁成 1 个视觉词元**，细小汉字笔画直接糊成一团！

　　更隐蔽的是注意力视野：24 层里有 **20 层被锁死在 `1024` 窄滑窗**，仅剩第 `5、11、17、23` 四层全局注意力；而看 `language.py` Metal 核函数第 `132` 行，就连这 4 层全局层的相对位置偏置跨度 `REL_EXTENT` 也只有 **1024 词**——超过 1024 词距偏置直接归零，并且因为自定义偏置矩阵设了 `_supports_flash_attn = False`，未专门适配内核的框架跑长文极易失速丢约束。

![本机一手原片｜T9 控制台“离线优先→高线优先”细字误读原片与 T10 暖前缀缓存](/obsidian-assets/inkling-looped-moe-architecture/image-t9-ocr-fail-f58d80aee6.webp)

![源码取证｜chat_template 默认 0.9 暗雷与 visit_caches 48 次访问缓冲](/obsidian-assets/inkling-looped-moe-architecture/image-cache-jinja-code-e3ea2feaea.webp)

![论文一手原图｜Geiping 隐空间递归 PCA 闭合极限环轨迹（arXiv:2502.05171）](/obsidian-assets/inkling-looped-moe-architecture/image-geiping-orbit-05e3107c6e.png)

![官方一手原图｜Figure 10 思维链可控性随长度跨越 1K–10K 词元断崖下跌](/obsidian-assets/inkling-looped-moe-architecture/image-tm-cot-ctrl-e8d59db982.webp)

　　**病根三：64 维重置瓶颈 + 40 次滑窗跨千词“失忆” + `chat_template` 默认 `0.9` 暗雷 = 28,672 词脑腐死循环。** 这段机制最让人拍案叫绝：遇到五芯片互测真伪这种正反条件完全对称的陷阱题时，每圈重置回前奏并挤过 `64` 维窄门控，微弱的破局信号瞬间被压扁，隐向量滑入动力系统闭合**极限环吸引子**。哪怕尾声层在 `<think>` 里已经清醒写出“等等，我在重复自己，立刻给答案”，一旦思考长度跨过 `1,024` 个词，**48 次访问里有 40 次滑窗访问根本看不见一千词之前的自我警告**，眼里只剩最近一千词的复读节拍，当场把下一个词重新吸回死胡同！

　　雪上加霜的是看上面左侧 `chat_template.jinja` 第 `5` 行：调用时不显式传 `reasoning_effort`，模板会默认注入 **`0.9`（High）高强度思考**，在小窗口下疯狂自我反诘（日常改码手动传 `low` 即 `0.2` 立竿见影）。此外，由于 Value 无可学习缩放系数且门控软截断卡在 `4.0`，粗暴单向量消融微扰会在三圈里按 $(1+\epsilon)^3$ **三次方放大**冲垮门控；而第三方 `1,000` 题密封盲测图（下图）与我本机实测共同证实：绕开跨圈门控流形的 **Unbound OAS v2.1** 将 KL 散度压在 **`0.055`**、选词一致率 **`92.4%`**，在 M5 Pro 上压到 `IQ2_M` 两比特照样 **3/3 逻辑题满分通关**。

![密封盲测原图｜Unbound OAS v2.1 分布散度 0.055 与 92.4% 选词一致率](/obsidian-assets/inkling-looped-moe-architecture/image-unbound-drift-b206989f41.png)

　　**病根四：`visit_caches` 强制按 48 次访问分配独立缓存 + 192 份 FP32 短卷积缓冲的显存刺客。** 看上面 `inkling2/model.py` 右侧第 `879–895` 行 `visit_caches` 函数：如果你只传 24 层缓存，引擎当场抛异常报错！

　　它强制要求按 48 次访问开辟 **8 份完整长上下文全局 KV 缓存 + 40 份滑窗缓存 + $48 \times 4 = 192$ 份 FP32 短卷积状态缓冲**。长上下文显存开销直接比普通 24 层模型翻倍——这正是我打开 `oMLX 0.8.3` **4-bit KV 压缩**后，物理内存能从 **16.34 GiB** 暴降 **6.95 GiB** 直达 **9.39 GiB** 的底层原因。

## 下一代四大进化预测：从 is_varloop 预埋开关看端侧循环完全体

　　看清全部源码细节后结论反而非常乐观：Inkling-2-Mini 并非路线走歪，实则是第一代涡轮增压刚上车，泄压阀和刹车片还没装齐。顺着代码里预埋的接口往后推演，下一代循环大模型有四项确定性极高的进化：

![论文一手原图｜KAIST 与 Google 松弛递归逐圈专属 LoRA（arXiv:2410.20672）](/obsidian-assets/inkling-looped-moe-architecture/image-paper-relaxed-2b00c331cf.png)

![官方一手架构图｜GLM-5.4 阻尼门控与双库跨圈稀疏 KV 缓存共享](/obsidian-assets/inkling-looped-moe-architecture/image-glm54-arch-e97a0c483d.webp)

- **解锁 `config.json` 第 72 行预埋的 `is_varloop: true` + 隐状态余弦熔断器**：开启词元级可变循环后，括号、缩进等简单词跑 **1 圈早退放行**（平均吞吐再涨 40%+），硬核数学题自动深转 **6～8 圈**；同时加装圈间隐向量余弦相似度检测（$\cos(h^{(p)}, h^{(p-1)}) > 0.995$），一旦重合度超标立即强制跳出并自动下调 `reasoning_effort`，从物理根源终结 2.8 万词死循环。
- **挂载 35 MB 圈次专属低秩 LoRA（松弛递归 Transformer，arXiv:2410.20672）**：KAIST 与 Google 已证实，保持主干 **98% 的 NVFP4 专家权重共享**，仅给第 1、2、3 圈分别挂上约 **35 MB 的圈次专属 Rank-16 LoRA 与独立 RMSNorm 缩放系数**，即可让第 1 圈专心粗读上下文、第 2 圈反证挑刺、第 3 圈收敛定稿，以不到 2% 体积代价彻底打破同权重对称死锁。
- **合入 GLM-5.4 式跨圈稀疏 KV 共享 + 全局层稀疏远距锚点**：后两圈直接复用第 1 圈筛出的 Top-K 关键键值块，仅保留最新 **128 词**局部小滑窗，把 8 份全长 KV 砍回 4 份（长文显存立省 50%），并在第 `5、11、17、23` 层补上稀疏长程位置锚点消除 `rel_extent=1024` 盲区。
- **走向“1 常驻共享 + 128 热内存 + 256 固态预取”原生三级分层**：补回 **1 颗常驻共享专家**与动态分辨率视觉切片稳住三维空间及细字 OCR，把 128 个高频编程专家锁在统一内存稳守百字每秒，再将 256 个长尾学科专家原生对齐到 NVMe 固态页表按需预取，彻底告别粗暴砍掉三分之二专家的偏科后遗症。

## 当下四档真机避坑抄作业指南

　　现阶段千万别拿 Inkling-2-Mini 硬替 **Qwen3.8-27B** 干零样本复杂三维前端、长链条总控或细密中文看图；但拿它做**本地极速改代码与调工具副驾驶**依然真香——按手头设备对号入座即可：**24GB+ Mac 追求极致速度**首选 `Strata SQ-15`（`102.40 tok/s`，`12.21 GiB`）；**兼顾深推理、去拒答与多模态**首选 `Unsloth b12651 + Unbound OAS v2.1 IQ2_M + DSpark`（`95.4%` 猜词接受率，`T5` 满分）；**跑 `oMLX 0.8.3`** 务必同时勾上 `4-bit TurboQuant KV` 并将 `reasoning_effort` 设为 `low`（`9.39 GiB` 清爽不啰嗦）；**16GB 入门款 Mac** 直接上 `Atomic Engine 8GB` 固态流式档（`6.34 GiB` 常驻跑通）。

　　跳出这一代的小瑕疵往远看，Inkling 真正有价值的地方在于它撕开了端侧模型的新口子：告别一味堆内存体积的粗放路子，学会在有限硬件里**向时间借深度**。等可变循环刹车、圈次专属 LoRA 和跨圈共享缓存全部合流，轻薄本跑本地大模型的天花板才算真正被掀开。

```python

```

## 核心核验来源、引擎源码与论文原件

- [Thinking Machines Lab — Inkling-2-Mini 官方技术博客（架构图与可变循环消融实验）](https://thinkingmachines.ai/news/inkling-2-mini/)
- [Artificial Analysis — Inkling 2 Mini 独立评测报告与帕累托前沿图表](https://artificialanalysis.ai/articles/inkling-2-mini)
- [Thinking Machines Lab — Inkling-2-Mini 官方权重、config.json 与 chat_template.jinja](https://huggingface.co/thinkingmachines/Inkling-2-Mini)
- [Geiping et al. — Scaling up Test-Time Compute with Latent Reasoning (arXiv:2502.05171)](https://arxiv.org/abs/2502.05171)
- [Kimi Team — Attention Residuals (arXiv:2603.15031)](https://arxiv.org/abs/2603.15031)
- [Bae et al. (KAIST / Google) — Relaxed Recursive Transformers (arXiv:2410.20672)](https://arxiv.org/abs/2410.20672)
- [Strata Engine — Inkling-2-Mini-Strata 原生循环加速包与评测榜](https://huggingface.co/strata-engine/Inkling-2-Mini-Strata)
- [NoKeepAI — Inkling-2-Mini-Unbound-GGUF (OAS v2.1 密封盲测报告)](https://huggingface.co/nokeepai/Inkling-2-Mini-Unbound-GGUF)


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
