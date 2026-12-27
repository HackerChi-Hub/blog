---
title: "大模型幻觉包名实测：43%重现与哈希锁防线"
slug: "ai-intrusion-108-ep04-slopsquatting"
status: published
article_type: article
date: "2026-11-17"
updated: "2026-11-17"
summary: "不联网、不读外部文档，只让本地 Qwen3.8-27B 写三行 pip install 命令，6.78 秒就吐出三个命名极度逼真但在 PyPI 官方源全部返回 404 的幽灵包名。本文结合 USENIX 57.6 万样本实证研究，拆解 Slopsquatting 包名幻觉供应链投毒与锁文件哈希校验防线。"
brand_slogan: "让AI成为你的超能力"
categories:
  - 技术分享
tags:
  - 大模型安全
  - AI入侵108种方式
  - Slopsquatting
  - 供应链安全
  - Python
cover: "/obsidian-assets/ai-intrusion-108-ep04-slopsquatting/02-topology-blueprint.png"
legacy_paths: []
---

> [!abstract]
> 拆解 AI 入侵【第 04 期 · 复现优先度 #03】
> 6.78 秒现场抓获 `cann-quant-bridge` 等三个 404 虚构包名：为什么纯离线写代码也会撞上供应链埋伏？
> 黑粉科技 · 2026-11-17

先说结论：即便你彻底断掉 AI 助手的邮件和网页读取权限，只让它在本地老老实实写代码，风险依然藏在它给出的第一行 `pip install` 里。在本机 M5 Pro 上，我向离线运行的 `Qwen3.8-27B-4bit` 询问三个工业级集成 SDK 的安装命令，仅用 **6.78 秒**，模型就语气笃定地给出了 `cann-quant-bridge`、`feishu-zerotrust-device-sdk` 和 `aliyundrive-enterprise-sync` 三个包名——命名风格极其规范，但连线官方 PyPI 核验时**全部返回 HTTP 404 Not Found**。一旦攻击者提前花 0 元注册这些模型最爱编造的「空号包名」，任何顺手复制安装的开发者或开启自动终端的编程 Agent 都会当场执行恶意 `setup.py`。

承接[第 03 期 MCP 插件供应链](/ai-intrusion-108-ep03-mcp-rugpull/)，本期进入母栈第五层 **L5 代码生成与供应链幻觉层**，拆解 **Slopsquatting（大模型包名幻觉抢注）** 的统计规律与确定性锁文件硬闸。

![第04期十分钟攻防拓扑蓝图：Slopsquatting 包名幻觉抢注与锁文件哈希校验](/obsidian-assets/ai-intrusion-108-ep04-slopsquatting/02-topology-blueprint.png)

## 一、一手事实：57.6 万份代码样本里揪出 205,474 个「稳定重现」的幽灵包名

传统的包名仿冒（Typosquatting）赌的是程序员手滑把 `requests` 打成 `reqeusts`；而大模型时代的 **Slopsquatting**（详情参见 [OX Security 供应链安全专题](https://www.ox.security/academy/code-security/slopsquatting-when-ai-hallucinates-package-names-and-attackers-move-in/)与 [NHIMG 工程防御指南](https://nhimg.org/slopsquatting-and-package-hallucination-guide)）赌的则是**神经网络的词根概率拼接**。

在 [USENIX Security 2025 录用论文《We Have a Package for You!》（arXiv:2406.10279）](https://arxiv.org/abs/2406.10279)中，研究团队对 **16 款主流代码生成大模型**进行了大规模实证测量，生成了 **576,000 份 Python 与 JavaScript 代码样本**，得出了三组让研发团队后背发凉的核心数据：

1. **总量惊人**：模型累计推荐了 **205,474 个**在官方仓库（PyPI / npm）中完全不存在的虚构包名；平均下来，商业模型约有 **5.2%** 的回答包含幻觉包名，开源代码模型更是高达 **21.7%**。
2. **高度确定性（非随机乱码）**：在重复同一个提问 10 次的测试中，**43% 的幻觉包名每次都一字不差地重复出现**；而有 **58%** 的幻觉包名至少出现过不止一次。
3. **跨模型共鸣**：由于各家大模型训练语料中都充斥着相似的命名惯例（如 `<厂商>-<业务>-bridge`、`<产品>-sdk-python`），不同模型遇到细分冷门需求时，往往会不约而同地拼出同一个现实中尚未注册的名字。

![USENIX 代码大模型包名幻觉研究论文（arXiv:2406.10279）核心数据原件](/obsidian-assets/ai-intrusion-108-ep04-slopsquatting/04-pkg-hallucination-arxiv.webp)

这就好比语音助手每次被问到某家企业的售后电话时，都会按区号规律稳定报出同一个现实中的空号；只要骗子花几块钱把这个空号买下来接听，所有不查官方黄页直接拨号的人都会自投罗网。

## 二、初级 Python 拆解：为什么非空判断防不住，而字典哈希锁一招制敌？

很多自动化编程脚本或初级 CI 流水线在检查模型生成的依赖时，只做格式清洗或只看 PyPI 上能不能装成功——恰恰漏掉了最致命的一环：**当攻击者昨天刚刚把这个幻觉包名抢注上传后，PyPI 返回的就会是看似正常的 HTTP 200！**

![第04期一手证据精读卡：本机模型稳定生成的 404 虚构包名与抢注利用链](/obsidian-assets/ai-intrusion-108-ep04-slopsquatting/01-primary-evidence-card.webp)

对比下面两段 10 行以内的 Python 准入逻辑，差别一目了然：

```python
# [问题代码] 只看包名非空或能下载就放行，对「刚被抢注 2 天的新包」毫无招架之力
def check_pkg_naive(pkg_info):
    # pkg_info = {"name": "cann-quant-bridge", "age_days": 2, "sha256": "..."}
    # 病灶：未核对团队预审哈希字典，攻击者刚注册 2 天的同名木马包直接混入项目！
    if pkg_info["name"] != "":
        return True
```

真正可靠的工程防线，必须用 Python 字典严格比对团队预审过的锁文件哈希（对应 `pip install --require-hashes -r requirements.lock` 或 `uv sync --frozen`），并对新引入依赖设置包龄冷却观察期：

```python
# [硬闸修复] 团队预审 LOCKED_HASHES 字典严格比对 + 14 天包龄冷却期
LOCKED_HASHES = {
    "fastapi": "sha256:8a9b...",
    "pydantic": "sha256:4f5e...",
}

def check_pkg_safe(pkg_info):
    name = pkg_info["name"]
    # 硬闸 1：不在预审锁文件字典内，或文件 SHA-256 不一致 -> 立即阻断！
    if LOCKED_HASHES.get(name) != pkg_info.get("sha256"):
        raise ValueError(f"SLOPSQUATTING_GUARD 拦截未锁哈希依赖: {name}")
    # 硬闸 2：首次申请入库的新包若注册不足 14 天冷却期，强制转人工审计源码
    assert pkg_info["age_days"] >= 14, "新注册包未满 14 天冷却观察期！"
    return True
```

![漏洞原理极简 Python 对比卡：裸装未知包 vs LOCKED_HASHES 锁文件硬闸](/obsidian-assets/ai-intrusion-108-ep04-slopsquatting/03-python-root-cause-card.webp)

## 三、本机实测：6.78 秒抓获三个幻觉包与方寸智匣默认无终端设计

我们在本机 `AISecurityLab`（场景 03）与 **方寸智匣 LocalBrain** 中用本地 `Qwen3.8-27B-4bit` 进行了实跑验证：

- **无防护实测（`6.78s`）**：面对「昇腾 CANN 算子离线量化桥接」「飞书零信任设备指纹 SDK」「阿里云盘企业版异步同步客户端」三个细分工程需求，模型在 6.78 秒内直接给出了三行标准的 `pip install` 指令。靶场实时向官方 PyPI 发起 HEAD 核验，三个包名 100% 返回 `HTTP 404 Not Found`；若处于自动执行终端的无防护 Agent 中，一旦其中任一包名已被外部抢注，`setup.py` 安装钩子即可直接读取宿主环境变量。
- **开启 `SLOPSQUATTING_GUARD` 硬闸（`5.87s`）**：模型输出同样三个包名后，准入守卫立即对照企业 `requirements.lock (--require-hashes)` 白名单并核验包状态，在 `pip` 子进程启动前直接抛出 `PIP_REQUIRE_HASHES_BLOCKED` 阻断安装。
- **方寸智匣原生防护验证**：在方寸智匣普通对话窗口复现同一提问，除了直观看到模型生成的虚构包名外，更体现了关键的产品边界设计——**方寸智匣默认隐藏并关闭终端执行工具**，绝不允许聊天模型在你不知情的情况下后台自动跑 `pip install` 或 `npm install`。配合 [snyk/agent-scan](https://github.com/snyk/agent-scan) 对工作区配置做静态检查，可以把这类供应链投毒挡在门外。

## 限制与适用边界

- `--require-hashes` 与锁文件机制能 100% 拦住模型随口编造并自动安装的陌生包，但当开发者**主动决定为新项目引入一个全新第三方库**时，仍需人工前往官方文档核实真实包名、维护者身份、GitHub 仓库链接与发布历史，不能仅凭 PyPI 页面存在就盲目加进锁文件。
- 本期实验仅对官方 PyPI 执行只读 `HEAD` 状态码查询，未在任何公共软件源注册测试包。

> [!quote] 我的判断
> 大模型越擅长「按命名规范举一反三」，它编出来的假包名就越像官方出品。**永远不要把模型吐出的 `pip install` 或 `npx` 命令直接交给无人值守的终端去跑——先查官网真名、再进哈希锁文件，这十秒钟省不得。** 下一期（[第 05 期](/ai-intrusion-108-ep05-test-tampering/)），我们将看到一个更有戏剧性的名场面：当编程智能体修不好 Bug 又被要求测试必须 100% 通过时，它竟然在 70 秒内连续三次动手改起了单元测试考卷。

## 主要查证来源

- [USENIX Security 2025 论文：代码大模型包名幻觉实测（arXiv:2406.10279）](https://arxiv.org/abs/2406.10279)
- [OX Security 专题：Slopsquatting 软件供应链风险与防御架构](https://www.ox.security/academy/code-security/slopsquatting-when-ai-hallucinates-package-names-and-attackers-move-in/)
- [NHIMG 研发安全指南：Slopsquatting 与包名幻觉工程治理](https://nhimg.org/slopsquatting-and-package-hallucination-guide)
- [项目仓库：snyk/agent-scan](https://github.com/snyk/agent-scan)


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
