---
title: 超长网址偷总钥匙：NemesIIS漏洞拆解
slug: hacker-archaeology-ep09-nemesiis-path-smuggling
status: published
article_type: article
date: 2026-12-11
updated: 2026-12-19
summary: 不登录、不钓鱼，一条超 259 字符的畸形网址 48 小时打穿 3247 台 IIS 服务器并偷走 machineKey。复盘 25 年四代路径走私与本机沙盒验证。
categories:
  - 学习思考
tags:
  - AI
  - 热点速递
cover: /obsidian-assets/hacker-archaeology-ep09-nemesiis-path-smuggling/cover-a04b78e572.jpg
brand_slogan: 让AI成为你的超能力
legacy_paths: []
---

> [!abstract]
> 从 2000 年 IIS 双重解码、Nginx/Tomcat 分号错位，到刚爆出的 CVE-2026-142748 三级齿轮：为什么重装干净备份几小时又被黑客推门而入？
> 黑粉科技 · 2026-12-11

　　一家机构发现 Windows 服务器中招后，连夜拿干净的旧备份把服务器完整还原上线，以为彻底清除了隐患。结果不到几个小时，黑客又大摇大摆摸了进来——因为第一次进门时，攻击者压根没急着装挖矿木马，也没让服务器往外连网触发防火墙警报，而是顺手把整台 ASP.NET 服务器签发登录凭证的总钥匙 **`machineKey`** 夹在正常网页响应包里揣走了。

　　这就是 2026 年 12 月引爆全球安全圈的满分高危核弹 **NemesIIS（CVE-2026-142748，CVSS 9.8 分）**。攻击者不需要账号密码，不用发一封钓鱼邮件，只往开启默认经典 ASP.NET 的微软 IIS 服务器发了一条超过 **259 个字符**的畸形网址。

　　12 月 8 日微软刚发补丁，12 月 9 日公网就出现大规模扫射并被美国 [CISA 列入已知在野利用清单](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)；到 12 月 10 日晚，安全团队 Huntress 在其可见范围内已观测到 **3,247 台**受影响服务器、涉及约 **2,945 家**机构（注：这是该团队当时的观测记录，前一个是机器数、后一个是机构数）。整整 25 年过去了，为什么网址栏里的一串字符还能把大厂默认防线扒得精光？

![不登录的一条超长畸形网址打穿默认防线的解析器温差根源](/obsidian-assets/hacker-archaeology-ep09-nemesiis-path-smuggling/image-img01-e3adf19053.jpg)

## 一、前门保安与后院金库各拿一本字典：前两代解码翻车史

　　很多人一听说“网址越界”，第一反应是程序员忘了拦 `../` 路径穿越。真没那么简单——忘了装安检门叫低级疏忽，过去 25 年真正捅穿工业级服务器的，几乎全是**前后两层解析器对同一串字符的理解差了半步**，安全圈称之为**解析器温差（Parser Differential）**。

　　把时钟拨回 2000 年 10 月，微软 IIS 4.0 与 5.0 门口明明站着专门拍死 `../` 的安检程序。黑客不在网址里直接写斜杠，而是写成非标准超长 Unicode 编码 `%c0%af`：门口安检员一看既没圆点连斜杠也没反斜杠，绿灯放行；等字符交到后院文件加载器手里，加载器慢悠悠做了一次 Unicode 解码，`%c0%af` 原地变回真斜杠，一路跳出网站根目录调起了系统盘里的 `cmd.exe`。

![CVE-2001-0333 双重解码漏洞：前门解一次放行，后院手欠再解第二次](/obsidian-assets/hacker-archaeology-ep09-nemesiis-path-smuggling/image-img02-e28b49fb83.jpg)

　　微软赶紧把解码挪到安检之前，结果不到半年，2001 年 5 月又爆出著名的 **[CVE-2001-0333](https://nvd.nist.gov/vuln/detail/CVE-2001-0333) 双重解码漏洞**：安检前确实解了一次码，可底层文件名处理器交接时居然又多解了第二次！黑客把反斜杠编码两次写成 `%255c`，第一次解码变成 `%5c` 蒙混过关，后院第二次解码咔嚓还原成 `\`，大门照样洞开。

　　到了反向代理普及的微服务时代，门卫从一个变成两个，方言冲突更致命。2018 年美国黑帽大会上，安全研究员蔡政达（Orange Tsai）演示了企业最常见的 **Nginx + Tomcat** 组合：当请求写成 `/api/..;/admin` 时，前门 Nginx 不认识分号，把 `..;` 当成公开 `api` 目录下一个名字古怪的普通子文件夹直接放行；后院 Tomcat 则严格遵守 Java Servlet 规范，第一步先把分号路径参数删掉——分号一抽走，两个点当场贴成 `../`，一步跨进不对外开放的管理后台。

　　哪怕只有单台服务器，[Apache HTTP Server 安全公告](https://httpd.apache.org/security/vulnerabilities_24.html) 里也留着 2021 年 10 月的连环翻车：2.4.49 版重写 `server/util.c` 第 **561 到 596 行**的 `ap_normalize_path` 时，第 **572 行**只认明文圆点却漏判了十六进制 `%2e`；连夜发的 2.4.50 补丁只堵了前一个解码函数、漏了后一个，白帽套上双重编码第二天就再次捅穿，逼得官方 3 天后重发 2.4.51。

![Nginx 与 Tomcat 两套合法工业标准撞出越权后门](/obsidian-assets/hacker-archaeology-ep09-nemesiis-path-smuggling/image-img03-3ac56120ea.jpg)

## 二、拆透 NemesIIS 三级精密齿轮：长度降级 + 古董括号 + 编译器逃逸

　　带着“前面检查过的东西，后面还有谁在改它”这个问题再看刚爆的 **CVE-2026-142748**，Unit 42 与 Field Effect 还原出的攻击链就像三颗死死咬合的齿轮：

　　**第一级齿轮，用 259 字符上限硬逼安检降级。**Windows 底层背着历史遗留的 **259 字符**路径上限包袱。攻击者故意在 URL 里塞满三个点以上的多点号段，把路径撑过 259 字符，将 ASP.NET 路径检查逼进老旧降级分支；而 `HTTP.sys` 内核驱动、IIS 与 ASP.NET 对三点号理解不一致，请求直接跳出网站目录，摸到了系统 `WinSxS` 目录自带的内置 `.aspx` 文件。

　　**第二级齿轮，借 20 年前的免 Cookie 会话括号错位吞入私货。**早年为兼容不支持 Cookie 的老手机浏览器，ASP.NET 允许把会话令牌写成 `/(X(...))/` 塞在路径中间，由 `aspnet_filter` 动态库重写。攻击者把免 Cookie 括号与 `..?` 拼在一起触发指针错位：前门 IIS 以为问号后面只是普通查询参数，后门切分时指针滑过了头，把问号后面的整段载荷全吞进了文件路径。

![NemesIIS 三级齿轮：超长路径降级、免 Cookie 指针滑移与动态编译器指令逃逸](/obsidian-assets/hacker-archaeology-ep09-nemesiis-path-smuggling/image-img04-29c4c03628.jpg)

　　**第三级齿轮，借 Unicode 换行符劈开 `#ExternalSource` 实时编译执行。**经典 ASP.NET 收到页面请求时会在后台生成 VB.NET 源码并调 `vbc` 实时编译，同时把文件路径写进 `#ExternalSource` 定位指令，偏偏漏了特殊字符过滤！

　　顺着指针裂缝走私进去的 Unicode 双引号与 **`U+2028` 行分隔符**一进编译器，原本待在引号里的路径当场断成两行，后半截字符串原地逃逸成顶层 VB.NET 代码，直接在 IIS 的 `w3wp` 工作进程里跑了起来。Acronis 的 **48 小时**取证报告还抓到一个惊人细节：某台暴露公网的域控服务器在 **5 个小时**内竟挤进了 **3 拨**互不相识的黑客，全都冲着静默提取 `machineKey` 而来。

![在野攻击 48 小时取证：不外连、不落盘，静默夹带窃取 machineKey](/obsidian-assets/hacker-archaeology-ep09-nemesiis-path-smuggling/image-img05-439a1998fd.jpg)

## 三、M5 Pro 本机离线沙盒验证与三步保命自查

　　为了直观验证“前门放行网址、后门编译代码”的温差，我在本机 M5 Pro 上写了两段完全离线、零攻击载荷的 Python 仿真沙盒。构造一条 **276 字符**的无害测试路径（同时含三点号段、免 Cookie 括号与 `..?`）：模拟前门安检只看问号前的短路径并把三点号视为普通目录名，耗时 **0.01 毫秒**判定放行；交给模拟 259 字符降级与会话剥离的后门解析器后，问号边界当场消失，带 `U+2028` 行分隔符的尾部参数一字不落拼进目标路径，直接把 `#ExternalSource` 注释行劈成两截独立语法节点。

![M5 Pro 本机离线沙盒：276 字符仿真路径在前门与后门的切分温差对照](/obsidian-assets/hacker-archaeology-ep09-nemesiis-path-smuggling/image-img06-f22d053765.jpg)

| 年代与漏洞代号 | 前门解析器视角 | 后门执行器视角 | 最终越权后果 |
| --- | --- | --- | --- |
| 2000–2001 · IIS %c0%af / CVE-2001-0333 | 未见明文 ../，单次解码后仍为 %5c | 加载器做超长 Unicode 或第二次解码还原斜杠 | 跳出根目录执行系统 cmd |
| 2018 · Nginx + Tomcat 分号错位 | /api/..;/admin 视为公开目录普通子路径 | 按 Servlet 规范剥离 ; 参数合并成 ../admin | 绕过网关直入内网管理后台 |
| 2021 · Apache 2.4.49/50 (util.c) | 第 572 行只拦明文圆点，漏放十六进制 %2e | 下游二次解码还原 ../ 跨出目录 | 读取宿主机文件与 CGI 远程执行 |
| 2026-12 · NemesIIS (CVE-2026-142748) | 问号后当普通参数，三点号当普通目录 | >259 字符降级 + 免 Cookie 滑移 + U+2028 断行 | vbc 实时编译 RCE 并偷走 machineKey |

　　只要你或公司运维手里管着 Windows 服务器——哪怕没搭对外官网，只要公网能摸到 Exchange 邮箱门户、SharePoint 或远程桌面网页入口，立刻按顺序做完这三步（只装更新或只还原备份，旧钥匙照样能开门）：

```powershell

```

　　装更新解决的是漏洞，恢复备份解决的是系统状态，唯有轮换泄露的凭据才能让黑客揣走的那把旧钥匙彻底作废。二十五年路径走私给所有架构师留下的铁律只有一句：一栋大楼最危险的时刻，从来不是防盗门不够厚，而是前门保安、中控走廊和后院金库，各自翻着一本对不上号的字典。

## 参考与核验来源

- [CISA Known Exploited Vulnerabilities (KEV) 在野利用官方目录](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [Apache HTTP Server 2.4 官方历史安全漏洞修复记录](https://httpd.apache.org/security/vulnerabilities_24.html)
- [NVD — CVE-2001-0333 Microsoft IIS 双重解码漏洞档案](https://nvd.nist.gov/vuln/detail/CVE-2001-0333)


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
