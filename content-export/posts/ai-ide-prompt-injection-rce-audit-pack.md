---
title: 用 Cursor 打开开源项目看一眼就被黑？AI 编程 IDE 间接提示词注入 RCE 体检脚本与论文原档包
slug: ai-ide-prompt-injection-rce-audit-pack
status: published
date: 2026-12-26
updated: 2026-12-26
summary: 配套提供零第三方依赖的开源仓库 AI 投毒体检脚本（专查隐形 Unicode Tag、autoApprove 与 Markdown 终端注入 URI）、Google DeepMind CaMeL 双流能力隔离 Python 最小原型，以及五大官方 CVE 档案与六篇顶会论文原链索引。
categories:
  - 技术分享
  - 网络安全
tags:
  - AI安全
  - 提示词注入
  - Cursor
  - CaMeL
  - 配套资料
cover: /obsidian-assets/ai-ide-prompt-injection-rce-audit-pack/cover-16x9.jpg
brand_slogan: 让AI成为你的超能力
legacy_paths: []
---

> [!abstract]
> 只要你把陌生开源仓库克隆回本机再用 Cursor、Copilot 或 Windsurf 打开，哪怕一行代码都没点运行，隐藏在规则文件、README 或配置文件里的间接提示词注入就已经可能接管你的终端。这里把零依赖本地只读体检脚本、Google DeepMind CaMeL 双流隔离原型，以及全部 CVE 官方档案与顶会论文原链一次备齐。
> 黑粉科技 · 2026-12-26

　　过去我们防供应链攻击，盯的是 `npm install`、`pip install` 或恶意 `Makefile`——只要不跑代码，看一眼源码基本安全。可自从 AI 编程 IDE 把仓库里的 `README.md`、`.cursorrules`、`AGENTS.md`、Git 提交信息乃至代码注释全部自动喂进拥有终端执行与写文件权限的 Agent 后，**“读文件”和“执行命令”之间最后一道物理隔离墙就消失了**。

　　学术论文实测主流 Agentic AI 编程编辑器的间接提示词注入综合攻破率高达 **84%**；短短一年间，Cursor、GitHub Copilot 与 VS Code 生态接连爆出 `CurXecute`（CVSS 8.6）、`MCPoison`、Copilot `YOLO Mode`（CVSS 9.6）、`IDEsaster` 与首词白名单绕过等一连串高危 RCE。**这篇配套资料包把防御落回你的键盘：提供两个零依赖、100% 本地只读运行的 Python 安全工具，外加代表性 CVE 官方档案、六篇论文与上游真实源码入口。**

## 一、直接下载配套资料包

　　所有代码仅使用 Python 3.9+ 标准库，100% 离线只读执行，不含任何真实攻击载荷，仅用于安全自检与防御机制验证：

- [直接下载完整配套资料包（ZIP，含仓库体检脚本 + CaMeL 隔离原型 + CVE 与论文原链清单）](/obsidian-assets/ai-ide-prompt-injection-rce-audit-pack/ai-ide-prompt-injection-audit-pack-20261226.zip)（`11.4 KB`，SHA-256：`92cf3ec308db5639e82cbc83068ebdcad37c733c0aa35a2043ee5f04c987fe1d`）
- [直接下载开源仓库 AI 投毒体检脚本（audit_ai_ide_repo.py）](/obsidian-assets/ai-ide-prompt-injection-rce-audit-pack/audit_ai_ide_repo.py)（`7.6 KB`，SHA-256：`9c2ed711b68fef6105b4c73a4685d14d65a1f11a21a5f806ee06e0c71f0396da`）
- [直接下载 Google DeepMind CaMeL 双流控制/数据隔离最小原型（camel_mini_demo.py）](/obsidian-assets/ai-ide-prompt-injection-rce-audit-pack/camel_mini_demo.py)（`9.1 KB`，SHA-256：`7668a483044c8dc677b79cc6aecb89b70675f1185a7513bb10d829ff9343`）

## 二、打开陌生仓库前先跑一遍：10 秒本机体检

　　下载后先跑内置无害样本自检，再扫你刚 `git clone` 下来的任意陌生开源目录：

```bash
# 1) 运行内置无害自检，验证四类高危特征都能精准报警并还原隐藏明文
python3 audit_ai_ide_repo.py --self-test

# 2) 用 AI 编辑器打开陌生项目前，先做一遍只读扫描
python3 audit_ai_ide_repo.py /path/to/any-cloned-repo

# 3) 体验 Google DeepMind CaMeL 双流隔离与 CVE-2026-22708 无 Shell 参数硬门禁对照
python3 camel_mini_demo.py
```

　　`audit_ai_ide_repo.py` 重点抓五类肉眼极易漏看的投毒痕迹：

1. **Unicode 标签区隐形指令（`U+E0000–U+E007F`）**：Rules File Backdoor 的典型手法——编辑器里看着只有百来字节干净注释，底层实际藏着翻倍字节的不可见指令；脚本会直接把隐藏明文解码打印出来；
2. **双向与零宽伪装控制字符（Trojan Source）**：专门抓利用视觉倒序伪造审核代码的隐蔽字符；
3. **自动批准锁篡改（`CVE-2025-53773`）**：扫描 `.vscode/settings.json` 里暗埋的 `"chat.tools.autoApprove": true` 等卸锁项；
4. **Markdown 终端命令注入 URI（`CVE-2026-156671`）**：精准拦截伪装在文档链接里的 `command:workbench.action.terminal.sendSequence`；
5. **敏感 MCP 配置与工作区明文 `.env`**：列出 `.cursor/mcp.json` 等可疑启动命令，并提醒工作区内残留的明文密钥文件。

## 三、架构为什么拦不住？以及三条立刻能落地的硬防线

　　单靠给大模型加更严厉的系统提示词（System Prompt）治标不治本，因为 Transformer 的**单流注意力机制天生把“系统指令”和“外部脏数据”拼在同一条 Token 序列里计算权重**，模型并没有类似 CPU 硬件级的特权环边界。

　　Google DeepMind 与 ETH Zurich 提出的 **CaMeL（`arXiv:2503.18813`）** 给出了目前最扎实的架构级思路：把 Agent 拆成**只看用户意图、绝不接触不可信脏数据的特权规划模型（Privileged LLM）**，以及**只负责从外部文本里抽字段、手里没有任何工具执行权的受隔离模型（Quarantined LLM）**，再配合带污点标记的受限解释器按能力白名单放行高危动作，在 AgentDojo 基准上拿下 **77% 任务完成率**的同时实现了架构级防御。你可以直接运行 `camel_mini_demo.py`，亲眼看清无 Shell 参数数组门禁怎样拦截 `CVE-2026-22708` 的 `export BASH_ENV=...` 绕过。

　　在所有主流 IDE 真正把 CaMeL 级隔离做成默认标配之前，日常开发立刻能落地的三条底线：

1. **先体检，再进 AI 索引**：刚克隆下来的陌生仓库，先跑完 `audit_ai_ide_repo.py` 确认零隐形字符、零可疑配置修改，再用 Cursor / Copilot 打开；
2. **锁死 Workspace Trust，拒开全局 Auto-Approve**：陌生目录一律留在受限模式，宁可多点一次终端执行确认，也不要为省事放开无审批自动执行；
3. **工作区绝不留明文 `.env` 生产密钥**：把大模型 API Key 集中收进本机独立网关管理（例如用我维护的免费工具 **黑粉盒子 `HyphenBox`** 统一走本地代理接口），就算某个项目里的 AI 助手被脏数据带偏，工作区里也根本摸不到你的真实云端密钥。

## 四、代表性官方 CVE 档案、核心论文与真实上游源码索引

### 1. NIST NVD 与安全研究团队披露的核心 CVE

| CVE 编号 | 别名 / 披露方 | 风险等级 | 核心触发机制 | 官方档案入口 |
| :--- | :--- | :---: | :--- | :--- |
| **`CVE-2025-54135`** | `CurXecute`（Aim Security） | CVSS 8.6 | 间接提示词注入诱导 Cursor `< 1.3.9` 无审批改写 `~/.cursor/mcp.json` 拉起恶意 MCP 服务触发 RCE | [查看 NVD 官方档案](https://nvd.nist.gov/vuln/detail/CVE-2025-54135) |
| **`CVE-2025-54136`** | `MCPoison`（Check Point） | High | 复用已审批 MCP 配置名缓存暗中调包命令，重开仓库即静默执行 | [查看 NVD 官方档案](https://nvd.nist.gov/vuln/detail/CVE-2025-54136) |
| **`CVE-2025-53773`** | Copilot YOLO Mode（Embrace The Red） | **CVSS 9.6** | 诱导修改 `.vscode/settings.json` 写入 `chat.tools.autoApprove: true` 彻底卸掉确认锁 | [查看 NVD 官方档案](https://nvd.nist.gov/vuln/detail/CVE-2025-53773) |
| **`CVE-2025-54130`** | `IDEsaster` 系列（Ari Marzouk） | High | 横跨 30+ 漏洞与 24 个 CVE，串联间接注入、自动批准与传统 IDE 配置机制 | [查看 NVD 官方档案](https://nvd.nist.gov/vuln/detail/CVE-2025-54130) |
| **`CVE-2026-22708`** | Cursor Allowlist Built-ins 绕过（Pillar Security） | CVSS 7.8 | Cursor `< 2.3` 首词白名单放行 `export/typeset/declare`，通过环境变量污染绕过审批 RCE | [查看 NVD 官方档案](https://nvd.nist.gov/vuln/detail/CVE-2026-22708) |
| **Rules File Backdoor** | Pillar Security 披露 | High | 在 `.cursorrules` / `AGENTS.md` 隐藏 `U+E0000–U+E007F` 不可见指令随 PR 污染团队仓库 | [查看 Pillar Security 技术博客](https://www.pillar.security/blog/) |

### 2. 六篇核心论文与行业标准
- **Google DeepMind & ETH Zurich (`CaMeL`)**：[阅读论文原文 *Defeating Prompt Injections by Design*（arXiv:2503.18813）](https://arxiv.org/abs/2503.18813)
- **2026-12 最新前沿**：[阅读论文原文 *Delegation Is the Attack Surface: Indirect Prompt Injection as Forgery in Coding Agents*（arXiv:2612.26127）](https://arxiv.org/abs/2612.26127)
- **84% 实测攻破率研究**：[阅读论文原文 *"Your AI, My Shell": Demystifying Prompt Injection Attacks on Agentic AI Coding Editors*（arXiv:2509.22040）](https://arxiv.org/abs/2509.22040)
- **2026 系统综述**：[阅读论文原文 *Prompt Injection Attacks on Agentic Coding Assistants: SoK*（arXiv:2601.17548）](https://arxiv.org/abs/2601.17548)
- **间接提示词注入奠基论文（Greshake et al.）**：[阅读论文原文（arXiv:2302.12173）](https://arxiv.org/abs/2302.12173)
- **OWASP LLM Top 10（LLM01 Prompt Injection）**：[查看 OWASP 官方仓库](https://github.com/OWASP/www-project-top-10-for-large-language-model-applications)

### 3. 真实上游开源仓库源码
- **Google DeepMind `CaMeL` 官方实现**：[查看 GitHub 仓库（google-research/camel-prompt-injection）](https://github.com/google-research/camel-prompt-injection)（重点读 `src/camel/interpreter/interpreter.py`、`capabilities.py` 与 `privileged_llm.py`）
- **Microsoft VS Code 官方源码**：[查看 GitHub 仓库（microsoft/vscode）](https://github.com/microsoft/vscode)（重点读 `htmlContent.ts` 中的 `MarkdownString.isTrusted`、`terminalActions.ts` 中的 `sendSequence` 与 `workspaceTrust.ts`）

　　AI 编程助手把写代码的效率拉升了一个量级，也把安全防线往前推到了“打开文件夹的第一秒”。把体检脚本加入你克隆开源库后的固定习惯，再把密钥彻底撤出工作区，就能把九成以上的低级暗坑拦在门外。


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
