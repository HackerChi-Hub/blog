---
title: 鲨鱼咬断7000米海缆为何不断网？拆透0.2秒穿深海底层奇迹
slug: how-the-internet-works-undersea-cables-bgp
status: published
article_type: article
date: 2026-12-25
updated: 2026-12-25
summary: 全球 99% 跨洋流量趴在 7000 米深海仅 17 毫米粗的光缆里：从 1969 年首条崩溃消息 LO、万伏高压光放大器、2060 座 DNS 根镜像辟谣，拆到 BGP 路由黑洞与空芯光纤。
categories:
  - 学习思考
tags:
  - AI
  - 热点速递
cover: /obsidian-assets/how-the-internet-works-undersea-cables-bgp/cover-e8c11c95c6.jpg
brand_slogan: 让AI成为你的超能力
legacy_paths: []
---

> [!abstract]
> 你点开页面这 200 毫秒里，激光正顶着一万五千伏高压电在七千米深海只有花园软管粗的玻璃丝里狂奔——从 1969 年死机留下的“LO”到今天连接 AI 超算的空芯光纤，一次看清互联网真身。
> 黑粉科技 · 硬核科普与协议拆解 · 2026-12-25

　　你点开这篇文章的瞬间，不到 **`200` 毫秒**，数据包就已经跨越大半个地球落进了屏幕。我们每天把“云计算”“云存储”挂在嘴边，仿佛全球 **63 亿**网民的数据都在天上飘着；**可 2026 年的物理真相恰恰相反——全球超过 `99%` 的跨洲际流量根本不在天上，全都趴在漆黑冰冷的四千到八千米深海海床上。**

## 一、从死机留下的两个字母“LO”，到炸毁一半节点照样通车的分布式渔网

　　上世纪五十年代打长途电话靠的是话务员手工插铜线的“电路交换”，两头一接独占整根线，中间炸掉一座电话局就当场失联。冷战高峰期，兰德公司工程师保罗·巴兰画出了那张改变人类文明的**无中心分布式渔网**，提出把数据切碎成自带地址和序号的小包裹各自找空路狂奔——哪怕中间一半节点被毁，剩下的包照样绕路到终点拼回原样。

![baran_mesh](/obsidian-assets/how-the-internet-works-undersea-cables-bgp/image-baran-mesh-4afcab0027.webp)

![arpanet_lo](/obsidian-assets/how-the-internet-works-undersea-cables-bgp/image-arpanet-lo-4e45e12c77.jpg)

　　1969 年 10 月 29 日晚十点半，UCLA 实验员坐在冰箱大小的 `BBN IMP` 路由器前向斯坦福敲出人类第一条远程登录指令 `LOGIN`：敲 `L` 收到，敲 `O` 收到，刚敲下 `G` 对面主机当场崩溃，手写日志上永远定格了滑稽的 **`LO`**。此后文顿·瑟夫与罗伯特·卡恩写出 `TCP/IP` 给全球异构网络统一了普通话（1983 年元旦正式切换），蒂姆·伯纳斯-李又在 1991 年那台贴着“严禁关机”纸条的黑色 `NeXTcube` 上点亮了人类第一个万维网页面。

![cern_next](/obsidian-assets/how-the-internet-works-undersea-cables-bgp/image-cern-next-a088297e90.jpg)

## 二、深海 7000 米只有花园软管粗：万伏直流电泵浦与“鲨鱼背锅”真相

　　根据 [TeleGeography 2026 全球海底光缆统计](https://www.submarinecablemap.com/)，今天海底趴着 **694 条**跨洋光缆系统（607 条在役，连接 1,893 座登陆站，总长 **130 万至 150 万公里**，够绕赤道三十多圈）。很多人以为海底光缆像大桥钢索那么粗——其实只有近海浅滩防船锚段才裹双层钢铠，**一旦沉进四千至八千米的深海平原，整根跨洋光缆直径只有 `17 ～ 20` 毫米，跟家里浇花软管一样细！**

![cable_map](/obsidian-assets/how-the-internet-works-undersea-cables-bgp/image-cable-map-ad960de07d.jpg)

![cable_section](/obsidian-assets/how-the-internet-works-undersea-cables-bgp/image-cable-section-554b10c90f.webp)

　　切开这根 17 毫米软管，正中央扛起半个大洲通信的只是几对头发丝粗的超纯石英光纤，靠波分复用同时塞进上百种颜色的激光波长飙出数十 Tbps 吞吐；为了解决激光跑 70 公里衰减的死结，陆地登陆站直接顺着光缆铜管硬灌 **`10,000 ～ 15,000` 伏超高压直流电**，每隔 **50 到 80 公里**驱动一台海底钛合金掺铒光放大器原地给光脉冲续命。

![cable_ship](/obsidian-assets/how-the-internet-works-undersea-cables-bgp/image-cable-ship-e9a31c1dca.jpg)

　　至于网上疯传的“鲨鱼咬断海缆导致全网瘫痪”，鲨鱼实在替人类背了大锅：**全球海缆故障里 `66% ～ 75%` 全是人类渔船拖网与货轮抛锚干的**（2011 年格鲁吉亚一位 75 岁老太太挖废铜甚至一铁锹铲断了邻国亚美尼亚 90% 的国网）。即便单条海缆被锚扯断你也毫无察觉，是因为分组交换与骨干网早就自动把光脉冲切去了备用跨洋环路；而天上超过 **1.11 万颗**在轨星链卫星虽然完美补齐了远洋荒漠盲区，总带宽加起来仍不及几条主干海缆的零头。

## 三、辟谣“炸掉 13 台根服务器全网瘫痪”，以及一行命令蒸发的 Facebook

　　敲下网址后的 200 毫秒之所以稳如钟表，靠的是五层协议严丝合缝的接力——这里顺手破掉一个流传二十年的老谣言：**“全世界只有 13 台 DNS 根服务器，毁掉它们互联网就完了。”**大错特错！`A` 到 `M` 只是 **13 组逻辑根编号**，借着任播（Anycast）路由技术，2026 年它们早就在全球铺开了 **`2,060` 座物理镜像节点**，你永远就近连向身边最快的那台镜像，根本不存在单点毁灭开关。

![dns_roots](/obsidian-assets/how-the-internet-works-undersea-cables-bgp/image-dns-roots-004bd8aa27.jpg)

![bgp_map](/obsidian-assets/how-the-internet-works-undersea-cables-bgp/image-bgp-map-848041dfb1.jpg)

　　真正既伟大又脆弱的十字路口，是连接全球 **7.5 万到 8 万个独立自治系统（AS）**的边界网关协议 **BGP**（单法兰克福 `DE-CIX` 一座交换中心，2026 年 10 月峰值流量就冲破了 **`21.47 Tbps`**）。BGP 诞生于八十年代，底层几乎全凭各家运营商广播路牌的“君子互信”：2008 年巴基斯坦电信手滑广播错一条路由，直接把全球 YouTube 流量吸进黑洞两小时；2021 年 10 月 4 日 Facebook 一条维护指令误撤自家全部 BGP 宣告，整座社交帝国瞬间从互联网地图上蒸发六个多小时，连抢修工程师冲到机房门口都刷不开联网门禁卡。

## 四、2026 物理极限再改写：微软买下 1.5 万公里“空芯光纤”把跨城 AI 连成一块芯片

　　运转五十七年后，这张巨网连光速的介质极限都在被 AI 倒逼改写。传统实心石英玻璃折射率让激光速度只剩真空光速的三分之二；而最新商用的**空芯光纤（Hollow-Core Fiber）**直接把纤芯掏空充入空气，**让激光传输速度暴涨 `30% ～ 45%`、每千公里硬砍 `1.5 毫秒` 延迟、损耗跌破 `0.1 dB/km`**，微软已率先签下 **1.5 万公里**订单专门用来把跨城 AI 超算中心拼成同一块逻辑算力板。

　　与此同时，基于 UDP 的 `HTTP/3 QUIC` 已拿下全球 21% 流量，抗量子破解的后量子加密更是悄然覆盖了过半人类网页请求。

　　从 1969 年死机在 `LO` 的四台大学主机，到今天 150 万公里深海激光、2060 座根镜像与八万个自治联邦——没有独裁总控台，也没有一把能关掉全网的总闸，只凭几份纯文本开放协议就把 63 亿人与无数智能体连成一体，这就是人类工程史上最浪漫的奇迹。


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
