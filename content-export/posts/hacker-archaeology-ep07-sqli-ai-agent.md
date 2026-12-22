---
title: SQL注入活了28年：为何AI代理也防不住？
slug: hacker-archaeology-ep07-sqli-ai-agent
status: published
article_type: article
date: 2026-12-10
updated: 2026-12-19
summary: 从 SQLite 16 条字节码密码校验蒸发，到只读数据库被二阶投毒的 AI 代理拖出 480 万高管年薪：拆透八类注入谱系与 4 道内核硬闸。
categories:
  - 学习思考
tags:
  - AI
  - 热点速递
cover: /obsidian-assets/hacker-archaeology-ep07-sqli-ai-agent/cover-b8e752c092.jpg
brand_slogan: 让AI成为你的超能力
legacy_paths: []
---

> [!abstract]
> 本机扒开 SQLite 字节码与只读连接盲区：为什么锁了 PRAGMA query_only=ON、加了关键词黑名单，AI 汇总一笔 300 元订单还是把 480 万高管年薪端上了桌
> 黑粉科技 · 2026-12-10

　　网安史上有一个漏洞不需要猜内存地址，也不用写一行汇编，单靠键盘上一枚单引号就活了整整 **28 年**：1998 年圣诞节首次在《Phrack》第 54 期公开；2008 年 Albert Gonzalez 靠它撕开 Heartland 支付网盗走 **1.3 亿张**银行卡；2015 年一名 15 岁少年靠它打穿英国电信巨头 TalkTalk 致 15.7 万客户资料外泄；到 2023 年，Clop 团伙利用 MOVEit 零日 SQL 注入（CVE-2023-34362）横扫全球 **2600 多家**机构、波及 **9000 多万人**。

　　很多人以为参数化查询早就把它送进了博物馆。可我刚在本机模拟企业库打开只读开关，让 AI 数据助手汇总一笔 **300 元**的测试订单，返回结果里却并排躺着一条虚拟高管的 **480 万**年薪。把执行前的后台源码一路追到数据库虚拟机字节码，才能看清这棵常青树为什么在 AI Agent 时代借尸还魂。

![词法分析器遇单引号提前闭合字符串状态](/obsidian-assets/hacker-archaeology-ep07-sqli-ai-agent/image-img01-5d7d7b3c5b.jpg)

## 一、16 条 vs 19 条字节码：密码校验是怎么在编译期蒸发的？

　　SQL 注入的病根不是“忘了过滤字符”，而是指令与数据混在同一条文本通道里。当后台把用户输入的 `alice' OR '1'='1' --` 直接拼进查询模板时，词法分析器（Lexer）读到 `alice` 后的单引号当场判定字符串结束，后面的 `OR '1'='1'` 直接逃进指令区，末尾 `--` 把程序员写的密码哈希比对整个吞进注释；语法分析器（Parser）随即把原本的 `AND` 双重校验树嫁接成了恒真 `OR` 树。

　　我在本机 SQLite 3.53.4 上对拼接语句和参数化语句分别跑了 `EXPLAIN`：拼接版编译出的 **16 条** VDBE 字节码里，**读取和比对密码哈希的指令彻底消失**，引擎把 `'1'='1'` 编译成寄存器自己跟自己比对的恒真指令，直接吐出整张表全部 3 行；而参数化预编译（Prepare + Bind）生成的 **19 条**字节码里，先用两条 `Variable` 指令铸死语法树模具，再把那 20 字节恶意字符串走二进制通道直接塞进寄存器 `r[1]`——外部文本全程连词法分析器的大门都没摸着，自然稳稳返回 0 行。

![参数化二进制填位直接写入寄存器绕过词法语法分析](/obsidian-assets/hacker-archaeology-ep07-sqli-ai-agent/image-img02-14d5f2107f.jpg)

　　那为什么用了 ORM 还会爆雷？我在本机逐一复现了三个高频盲区：第一，**`ORDER BY` 和表名列名填不进问号槽**（塞进 `?` 会被当成固定常量导致排序失效），不少开发者图省事改成 `${}` 原生拼接，攻击者塞入 `CASE WHEN` 就能靠排序翻转逐比特偷密钥；第二，**数字型无引号拼接**输入 `101 OR 1=1`，全程 0 个单引号照样拖空订单表；第三，**GBK 宽字节逃逸**中，`0xDF 0x27` 被 `addslashes` 插进反斜杠 `0x5C` 后，前两字节 `0xDF5C` 被 GBK 解码器吞并成繁体汉字“運”，单引号毫发无损逃出牢笼。

## 二、从明牌脱库到 3400 倍延时电码：八类攻击谱系实测

　　过去 28 年里，防守方每堵死一条回显通道，攻击者就撬开一条更隐蔽的暗道。除了认证绕过、带外 DNS 信道（OOB）与堆叠写 WebShell，我在本机 SQLite 上实测了最典型的四类取数手法与二阶存储型攻击：

![本机 UNION SELECT 探测系统表并跨表读取敏感列](/obsidian-assets/hacker-archaeology-ep07-sqli-ai-agent/image-img03-e45cd7e826.jpg)

| 注入形态 | 本机 SQLite 3.53.4 实测手段 | 实测耗时与泄露结果 |
| --- | --- | --- |
| 联合查询（UNION） | 先查 `sqlite_master` 摸清 3 张表，再焊上 `UNION SELECT` | 单次请求跨表拖出高管薪酬记录 |
| 报错注入（Error） | 把敏感字段拼进 `json_extract` 非法路径逼内核抛异常 | 报错 `bad JSON path` 当场念出完整 **11 位**演示密钥 |
| 布尔盲注（Boolean） | 页面零回显零报错，仅靠真假状态跑 ASCII 二分查找 | 仅问 **74 次**、耗时 **0.48 毫秒**抠出 11 位密钥（比 1045 次穷举快 **14.1 倍**） |
| 时间盲注（Time） | 百万次递归 CTE 拉满单核制造延时，卡秒表读莫尔斯码 | 未命中仅 **0.02 毫秒**，命中飙至 **171.77 毫秒**（延时拉开超 **3400 倍**） |
| 二阶存储型（2nd-Order） | 注册接口用合规参数化存入 `alice'--`，改密接口读库再拼接 | 二次拼接引爆注释符，直接篡改正常用户 `alice` 密码 |

![递归 CTE 时间盲注制造超 3400 倍响应延迟差](/obsidian-assets/hacker-archaeology-ep07-sqli-ai-agent/image-img04-eb6122576e.jpg)

![前端参数化合规仍被后台二次拼接引爆的二阶注入](/obsidian-assets/hacker-archaeology-ep07-sqli-ai-agent/image-img05-13a5076d3e.jpg)

## 三、为什么 AI Agent 让只读数据库照样裸奔？

　　到了 2025–2026 年，SQL 注入在 AI 应用上集中返潮（ICSE 2025 论文在 7 款主流大模型与 LangChain 上证实 Prompt-to-SQL 注入，Vanna 曝出 CVE-2024-5565，LangGraph SQLite 模块曝出 CVE-2025-8709，OWASP 也将 LLM06 过度代理列入十大风险），原因一句话就能点透：**我们亲手换掉了写 SQL 的人。**过去语法树由程序员写死在代码里，参数化能锁死模具；如今 Text-to-SQL 与各类 MCP 数据库插件把整条 `SELECT` 的起草权交给了大模型——外部客户只要在订单备注里埋一句伪装成汇总规则的毒丸，几天后内部员工让 Agent 查低价订单，模型把带毒备注吞进上下文，当场就会自己写出跨表 `UNION SELECT`。

![PRAGMA query_only=ON 拦住 DELETE 却放行跨表 UNION SELECT](/obsidian-assets/hacker-archaeology-ep07-sqli-ai-agent/image-img06-86309c3a82.jpg)

　　我在本机实测了开发团队最爱依赖的三道表面防线，结果全线穿孔：**只读模式（`PRAGMA query_only=ON`）**确实拦住了 `DELETE`，却对跨表偷看高管年薪的 `UNION SELECT` 照单全收——只读只管不能增删改，不管 `SELECT` 能看哪张表；**写操作关键词正则黑名单**（拦 `DROP/DELETE/UPDATE`）对纯 `SELECT + UNION` 绿灯放行；**系统提示词叮嘱“严禁查薪酬表”**更是口头君子协定，数据库内核根本看不见提示词。

　　真正有效的解药，是把大模型当成完全不可信的草稿员，在宿主与数据库内核焊死 **4 道物理硬闸**：① 传统接口死守参数化填位，动态排序与表列名一律走源码静态枚举字典映射；② Text-to-SQL 在宿主层做 **AST 语法树白名单校验**，只放行单条受控表的 `SELECT`，默认拦死多语句与 `UNION` 并强套 `LIMIT`；③ **权限下沉至数据库内核**——我在同一 SQLite 连接挂上 `sqlite3_set_authorizer` 编译期回调后，恶意语句刚碰薪酬表字段当场抛 `SQLITE_DENY` 熔断，切回脱敏视图 `v_safe_public_orders` 则丝滑返回 300 元订单（生产库同理用最小权限账号 + 脱敏视图 + PostgreSQL RLS 行级安全）；④ 审计日志必须落盘实际执行的 SQL 原句、触碰表列与返回行数。敲危险语句的手从粗心程序员换成了智能体，但焊在数据库底座里的那把金库锁永远不能省。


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
