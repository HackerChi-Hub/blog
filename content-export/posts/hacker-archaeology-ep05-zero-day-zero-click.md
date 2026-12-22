---
title: 不点链接也被黑？700万美元零点击漏洞拆解：黑白传真图里造出64位电脑
slug: hacker-archaeology-ep05-zero-day-zero-click
status: published
article_type: article
date: 2026-12-06
updated: 2026-12-06
summary: 针对苹果 iMessage 的零点击完整攻击链在公开漏洞收购价目表上标价 500 万至 700 万美元。本文拆解 FORCEDENTRY（JBIG2 黑白图像造出 64 位虚拟电脑）与「三角测量行动」（30 年祖传字体指令加上未公开芯片寄存器）两大真实案例，并梳理普通人真正落地的三条零成本防线。
brand_slogan: 让AI成为你的超能力
categories:
  - 技术分享
tags:
  - 网络安全
  - 零日漏洞
  - 零点击攻击
  - 黑客入侵考古
brand_series: 黑客入侵考古
cover: /obsidian-assets/hacker-archaeology-ep05-zero-day-zero-click/cover.jpg
legacy_paths: []
---

> [!abstract]
> 黑客入侵考古【第 05 期 · 零日漏洞与零点击】
> 不靠靠近接口，也不骗你点开任何链接：看清「收条消息就易主」的底层自动解析链，以及普通人不必焦虑的真实防线
> 黑粉科技 · 2026-12-06

　　前几期我们拆过木马、蠕虫和贴身插接口的黑客硬件。可如果攻击者既不靠近你的手机，也不骗你点任何链接，甚至你连屏幕都没点亮，照样能把整台设备接管走，这事是怎么发生的？

　　翻开公开的漏洞收购计划 [Crowdfense Exploit Acquisition Program](https://www.crowdfense.com/exploit-acquisition-program/)，在三千万美元基金的价目表上，针对安卓的零点击完整攻击链标价 **500 万美元**，针对苹果信息应用的零点击完整链，出价高达 **500 万到 700 万美元**；而防守方 [Apple Security Bounty](https://security.apple.com/bounty/categories/) 把无用户交互远程内核攻击的基础赏金翻倍到 200 万美元，叠加锁定模式绕过与测试版奖励后，单笔最高也冲破了 500 万美元。二零二一年，多伦多大学公民实验室从一台被入侵的苹果手机里截获了代号 **FORCEDENTRY** 的真实活体样本——对方只静默发来一条消息，手机不响不亮屏，设备就已经彻底易主。

![零点击漏洞与公开悬赏报价](/obsidian-assets/hacker-archaeology-ep05-zero-day-zero-click/frame-01.jpg)

## 一、为什么几行代码能卖出 700 万美元？

　　先把两个经常混用的名词分清楚。**零日漏洞（Zero-Day）**，指软件里存在裂缝，但开发团队压根还不知道，留给他们打补丁的时间刚好是零天。不过普通零日往往还得骗你点开一个恶意网页，或打开一份陌生文档；真正让顶级安全团队睡不着觉的，是零日叠加上 **零点击（Zero-Click）**。

　　零点击的意思很直白：受害者全程不用点链接、不用下附件、也不用输密码，恶意数据包只要发到你的手机号或账号上，入侵就已经在后台完成。手都没碰屏幕，程序怎么自己跑起来了？秘密藏在手机系统的体贴设计里。为了让你收到消息瞬间就能看到缩略图、动图和排版，数据包一落地，系统底层的图像解码器、字体引擎和文档解析器就会抢在你点开之前自动把它拆开预处理一遍。你以为自己很谨慎、什么都没点，其实是手机里的自动解析组件，替黑客抢先按下了开关。

　　相比之下，同样在 Crowdfense 价目表上，需要点击网页链接的 Safari 完整链标价 250 万至 350 万美元，Chrome 为 200 万至 300 万美元，身价直接腰斩。之所以几行代码能卖出豪宅价，是因为现代手机的沙盒隔离、内存随机化和硬件签名早就焊得极严实，靠单个小漏洞根本钻不进去，必须把三四个顶级零日首尾咬合，拼成一套精密的连锁机关。

## 二、在黑白传真图里造出一台 64 位电脑（FORCEDENTRY）

　　二零二一年九月，多伦多大学公民实验室（Citizen Lab）在分析一台遭飞马间谍软件入侵的设备时，意外从系统残留文件里抓到了完整的零点击攻击样本，代号 [FORCEDENTRY（CVE-2021-30860）](https://citizenlab.ca/2021/09/forcedentry-nso-group-imessage-zero-click-exploit-captured-in-the-wild/)，苹果随后于九月十三日紧急推送了 iOS 14.8 补丁。三个月后，[Google Project Zero 团队发布的深度拆解报告](https://googleprojectzero.blogspot.com/2021/12/a-deep-dive-into-nso-zero-click.html) 让整个安全圈倒吸凉气。

　　按理说，苹果早在 iOS 14 就给 iMessage 装了一道叫防爆门 **BlastDoor** 的重型隔离沙盒，把所有外来消息关进独立隔间拆解，常规招数全撞了墙。结果攻击者没去硬刚最新模块，反而翻箱倒柜盯上了一个几乎被遗忘的古老标准——**JBIG2**。JBIG2 本来是专门用来压缩黑白扫描件和传真图的图像格式，里面连半行脚本代码都没有，压根不是给程序运行准备的。

![FORCEDENTRY JBIG2 图像门电路拆解](/obsidian-assets/hacker-archaeology-ep05-zero-day-zero-click/frame-02.jpg)

　　攻击者把一份塞满恶意 JBIG2 数据的 PDF 文件改写成 GIF 后缀，通过 iMessage 静默发了过去。系统后台做自动预览时调用 JBIG2 解码器，在计算符号字典大小时触发整数溢出，撕开了一道越界读写内存的口子。换作一般攻击者拿到这道口子往往还会卡死，因为黑白图像解码器里没有 JavaScript，没有循环，也没法写逻辑判断。可这帮人利用 JBIG2 叠加黑白像素块的与、或、异或按位运算，硬生生写出了 **超过七万条图像段指令**——在手机内存里凭空搭出了一套虚拟逻辑门电路，里面带着寄存器和完整的 **64 位加法器与比较器**。你的手机以为自己在后台解压一张黑白传真图，实际上这张图自己在内存里长出了一台 64 位虚拟电脑，自己算地址、找指针、直接打穿沙盒接管了权限。Google Project Zero 研究员在报告末尾留下一句感叹：这既令人惊叹，又同时令人毛骨悚然。

## 三、30 年祖传字体指令与芯片里的神秘开关（三角测量行动）

　　如果说在黑白图里手搓虚拟电脑已经够极端，两年后的另一起真实大案直接把战场捅穿到了芯片硅片底层。二零二三年十二月，卡巴斯基全球研究与分析团队（GReAT）在第三十七届混沌通信大会及 [Securelist 技术报告](https://securelist.com/operation-triangulation-the-last-hardware-mystery/111669/) 中，公开了他们逆向拆解的 **三角测量行动（Operation Triangulation）**，专门针对 iOS 16.2 及之前版本，一条链一口气焊进了四个顶级零日漏洞。

![三角测量行动四连零日与硬件寄存器绕过](/obsidian-assets/hacker-archaeology-ep05-zero-day-zero-click/frame-03.jpg)

　　第一步依然是一条无声无息的 iMessage 附件，直接触发 **CVE-2023-41990** 远程代码执行——漏洞藏在苹果 TrueType 字体渲染引擎一条叫 **ADJUST** 的冷门指令里。这条指令从上世纪九十年代初就留在代码库里，从未写进公开文档，直到此案曝光才被彻底删掉。三十年前的祖传代码，成了撕开现代智能手机的第一把尖刀。随后攻击者加载上万行高度混淆的脚本，利用 XNU 内核内存映射的整数溢出漏洞（CVE-2023-32434），一路摸到了内核最核心的门前。

　　按架构设计，到这里黑客应该撞死在苹果自研芯片的硬件页保护层 **PPL** 上：硬件电路会死锁关键内存页，哪怕拿到内核读写权限也改不动。但卡巴斯基拆解完最后一个漏洞 **CVE-2023-38606** 后发现，攻击者竟然找到了一组苹果芯片内部、连苹果自家系统固件都没有调用过的神秘 MMIO 硬件寄存器。只要按特定格式向这几个物理地址写入数据、目标物理地址与校验哈希，芯片的硬件内存保护就会失效并交出写权限。卡巴斯基在报告里坦诚推测，这大概率是芯片工程师或工厂测试阶段留下的未公开调试特性，因为系统代码里根本找不到引用，连顶尖逆向专家都想不通攻击者最初是如何获悉这组开关的。拿到最高权限后，攻击链最终植入的 **TriangleDB** 间谍平台只驻留在运行内存中以求硬盘零痕迹——一旦设备关机重启、内存断电清空，木马便会当场消失。

## 四、冷静拆解与普通人的三条零成本硬防线

　　听到连黑白图都能造电脑、连芯片未公开寄存器都能敲开，很容易产生“普通人只能躺平”的错觉。先把权威统计摊开：根据 Google 威胁情报团队（GTIG）在二零二五年四月发布的 [2024 年零日漏洞趋势报告](https://cloud.google.com/blog/topics/threat-intelligence/2024-zero-day-trends)，全球在野被真实利用的零日漏洞总数，二零二二年为 63 个，二零二三年冲到 98 个，二零二四年回落到 **75 个**。其中近 **44%** 转向了企业防火墙、路由器、VPN 和文件传输服务器，直接面向普通人手机的在野零日反而比前一年少了一半。

　　原因非常现实：一条标价五百万到七百万美元的零点击攻击链，属于用一次少一次的消耗品。一旦拿去对普通人广撒网，样本几天内就会落进安全实验室手里，厂商推完补丁，几百万美元当场作废。真正打穿绝大多数普通人电脑和手机的，不是天价零日，而是厂商早发过补丁、你却天天点「稍后提醒」的已知旧漏洞（N-Day）。

![GTIG 零日趋势与三条防线](/obsidian-assets/hacker-archaeology-ep05-zero-day-zero-click/frame-04.jpg)

　　搞清这个现实约束，普通人不需要买任何玄学安全软件，三条零成本硬动作就够用：

- **第一，系统和应用的安全更新尽早装**：官方发布补丁那一刻，黑客手里七百万美元的武器在已更新设备上就会失效；只有长期不升级的老旧系统，才会白白挨上公开流传的旧漏洞工具。
- **第二，每周把手机彻底关机重启一次**：这是美国国家安全局 [Mobile Device Best Practices](https://media.defense.gov/2020/Jul/28/2002465830/-1/-1/0/MOBILE%20DEVICE%20BEST%20PRACTICES%20FINAL.%20V3%20-%20COPY.PDF) 官方指南里明确列出的动作——像 TriangleDB 这类纯驻留内存的顶级木马，每周断电重启就能彻底清空驻留链。
- **第三，收窄后台自动解析攻击面**：在常用聊天软件里顺手关掉陌生人媒体自动下载与预览；若岗位确实面临定向高风险，可在 iOS 16 及以上版本开启苹果免费内置的 [锁定模式（Lockdown Mode）](https://support.apple.com/en-us/105120)，直接拦截绝大多数陌生消息附件与复杂网络字体，把自动解码入口从源头封死。

> [!quote] 我的判断
> 零点击攻击拼的从来不是魔法，而是趁你还没关紧旧角落，抢先一步钻进系统自动解析链。把系统补丁装勤、每周关机重启一次、关掉不必要的自动预览，绝大多数无声入侵根本进不了普通人的口袋。

## 主要查证来源

- [Crowdfense Exploit Acquisition Program 官方收购价目表](https://www.crowdfense.com/exploit-acquisition-program/)
- [Apple Security Bounty 官方赏金分类页](https://security.apple.com/bounty/categories/)
- [Citizen Lab：FORCEDENTRY（CVE-2021-30860）样本捕获报告](https://citizenlab.ca/2021/09/forcedentry-nso-group-imessage-zero-click-exploit-captured-in-the-wild/)
- [Google Project Zero：FORCEDENTRY JBIG2 64 位虚拟电路深度拆解](https://googleprojectzero.blogspot.com/2021/12/a-deep-dive-into-nso-zero-click.html)
- [Kaspersky Securelist：Operation Triangulation 硬件寄存器绕过报告](https://securelist.com/operation-triangulation-the-last-hardware-mystery/111669/)
- [Google Threat Intelligence Group (GTIG)：2024 年零日漏洞利用趋势](https://cloud.google.com/blog/topics/threat-intelligence/2024-zero-day-trends)
- [NSA 官方指南：Mobile Device Best Practices](https://media.defense.gov/2020/Jul/28/2002465830/-1/-1/0/MOBILE%20DEVICE%20BEST%20PRACTICES%20FINAL.%20V3%20-%20COPY.PDF)
- [Apple Support：About Lockdown Mode](https://support.apple.com/en-us/105120)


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
