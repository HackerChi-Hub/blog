---
title: 换掉整块 SSD 病毒还能复活？UEFI 固件幽灵 5 阶段启动链拆解与只读自检资料包（含 NIST/EDK2 原档）
slug: uefi-firmware-ghost-audit-pack
status: published
date: 2026-12-27
updated: 2026-12-27
summary: 配套提供 100% 纯防御只读的 Windows PowerShell 与 Linux UEFI 固件安全巡检脚本（核查 Secure Boot、PKfail 测试密钥、TPM 2.0 与 LVFS/DBX 状态），以及 TianoCore EDK2 验签源码拆解、五大官方 CVE 档案与 NIST SP 800-147/800-193 原始标准直达清单。
categories:
  - 网络安全
tags:
  - 网络安全
  - 固件安全
  - 配套资料
cover: /obsidian-assets/uefi-firmware-ghost-audit-pack/cover-16x9.jpg
brand_slogan: 让AI成为你的超能力
legacy_paths: []
---

> [!abstract]
> 格式化硬盘、甚至拔掉旧 SSD 换上一块全新固态装系统，重启五分钟后恶意程序怎么还能自己长回来？这篇配套文档把主板 8 脚 SPI 闪存上的 UEFI 五阶段启动链、TianoCore EDK2 验签源码与只读自检脚本一次打包，拿回本机 60 秒即可完成纯防御体检。
> 黑粉科技 · 2026-12-27

　　每次按下电脑电源键，最先醒过来的并不是 Windows、Linux 或杀毒软件，而是焊在主板上的那颗指甲盖大小、只有 `16–32 MB` 容量的 8 脚 SPI NOR 闪存芯片。里面住着一套自带驱动、网络协议栈、图片解码器与签名验证引擎的微型操作系统——UEFI 固件。

　　只要固件层被攻破，你格盘、重装系统甚至换掉整块 NVMe 固态硬盘，主板芯片纹丝不动；下次通电启动时它照样抢在操作系统与杀毒软件之前率先运行。**本配套资料包严格限定 100% 纯防御与教育用途，不含任何刷写、利用或破坏性代码**，只提供一键只读体检脚本、上游 TianoCore EDK2 源码逻辑注释和全部官方 CVE / NIST 文献原链。

## 直接下载纯防御只读自检资料包

　　整包包含 Windows 与 Linux 双端只读巡检脚本、EDK2 源码解析说明和 MITRE / NIST 官方链接索引（全部零外部依赖、只读不改写任何固件与注册表）：

- [直接下载完整 UEFI 防御自检资料包（ZIP，含 Win/Linux 只读脚本 + EDK2 源码笔记 + CVE 清单）](/obsidian-assets/uefi-firmware-ghost-audit-pack/uefi-firmware-ghost-audit-pack-20261227.zip)（`4.9 KB`，SHA-256：`8f6a6796dbe2e9695811c28c0925d900742a507fd2a0b7eac7af6985be61ed9e`）
- [直接下载 Windows PowerShell 只读巡检脚本（audit_uefi_readonly.ps1）](/obsidian-assets/uefi-firmware-ghost-audit-pack/audit_uefi_readonly.ps1)
- [直接下载 Linux 只读巡检脚本（audit_uefi_readonly.sh）](/obsidian-assets/uefi-firmware-ghost-audit-pack/audit_uefi_readonly.sh)

## 60 秒本机只读体检命令

　　如果你不想下载整包，也可以直接把下面四条只读命令贴进管理员终端，一分钟摸清自己主板的四道底层防线：

```powershell
# Windows（以管理员身份运行 PowerShell，纯只读）
Confirm-SecureBootUEFI
[System.Text.Encoding]::ASCII.GetString((Get-SecureBootUEFI -Name PK).Bytes) -match "DO NOT"
Get-Tpm
```

```bash
# Linux 终端（纯只读检查 Secure Boot、硬件安全指数与 LVFS/DBX 吊销列表）
mokutil --sb-state
fwupdmgr security
fwupdmgr get-updates
```

　　重点盯住第二条 `PK` 检查：若命中 `DO NOT TRUST` 或 `DO NOT SHIP` 字符串，说明主板出厂固件带着泄露的测试主密钥（`PKfail / CVE-2024-8105`），需要立即前往主板或整机厂商官网升级最新签名 BIOS。

## UEFI 五阶段启动链与 EDK2 验签悖论

　　固件幽灵之所以能绕过系统里的安全软件，关键就在启动时序差：`SEC`（硬件信任根复位）→ `PEI`（拉起主板芯片组与内存）→ **`DXE`（无限制系统权限加载数百个固件驱动）** → `BDS`（挑选引导设备）→ 调用 `ExitBootServices()` 后才把机器交接给 Windows / Linux 内核。

　　哪怕打开了 Secure Boot，2023 年现身的 BlackLotus（`~80 KB`，地下论坛叫价 5,000 美元）照样在已打补丁的 Windows 11 上撕开了口子。翻开主板广泛采用的开源参考实现 [TianoCore EDK2 DxeImageVerificationLib.c](https://github.com/tianocore/edk2/blob/master/SecurityPkg/Library/DxeImageVerificationLib/DxeImageVerificationLib.c)（第 `1965–2050` 行）一眼就能看懂原因：

1. 先算引导程序哈希 `HashPeImageByType`；
2. 查吊销黑名单 `dbx`（`IsForbiddenByDbx`）；
3. 查允许证书白名单 `db`（`IsAllowedByDb`）——合法微软签名直接置 `IsVerified = TRUE`；
4. 再按程序哈希核对一次 `dbx` 列表，没命中就返回 `EFI_SUCCESS` 放行。

　　微软早在 2022 年 1 月就修了 `CVE-2022-21894`（Baton Drop），但为了不把旧版系统恢复盘一刀切变砖，没有立刻把所有旧版带微软合法签名的引导程序全塞进全局 `dbx` 黑名单（微软后续通过 `KB5025885` 分阶段推进吊销）。攻击者直接自带一份老旧但签名合法的微软引导程序，顺利通过了 `db` 白名单校验，在系统启动前关闭了 Defender、HVCI 与 BitLocker。

## 官方标准、核心 CVE 与历史案例一手原档

| 编号 / 案例 | 披露时间 | 关键实测与影响边界 | 官方权威原链 |
| :--- | :---: | :--- | :--- |
| **CVE-2022-21894**（Baton Drop / BlackLotus） | `2022-01-11` | 合法旧签名引导程序未及时入 `dbx` 导致 Secure Boot 绕过（CVSS `4.4`） | [查看 NVD 官方档案](https://nvd.nist.gov/vuln/detail/CVE-2022-21894) |
| **CVE-2023-24932**（KB5025885） | `2023-05-09` | 微软分阶段 UEFI `dbx` 吊销治理框架（CVSS `6.7`） | [查看 NVD 官方档案](https://nvd.nist.gov/vuln/detail/CVE-2023-24932) ｜ [阅读微软 KB5025885 指南](https://support.microsoft.com/en-us/topic/kb5025885-how-to-manage-the-windows-boot-manager-revocations-for-secure-boot-changes-associated-with-cve-2023-24932-41a975df-beb2-40c1-99a3-b3ff139f832d) |
| **CVE-2023-5058 / CVE-2023-40238**（LogoFAIL） | `2023-12-07` | 开机 Logo 解析器（BMP/JPEG/PNG/GIF）约 24+ 个 DXE 内存破坏漏洞（横跨 AMI / Insyde / Phoenix） | [查看 Phoenix CVE-2023-5058](https://nvd.nist.gov/vuln/detail/CVE-2023-5058) ｜ [查看 Insyde CVE-2023-40238](https://nvd.nist.gov/vuln/detail/CVE-2023-40238) |
| **CVE-2024-8105**（PKfail） | `2024-08-26` | 生产主板误装带 `DO NOT TRUST` 字样的泄露测试主密钥；MITRE 官方收录 **743 款**机型（技嘉 648、戴尔 48、惠普 14、联想 12、宏碁 9、富士通 7 等） | [查看 NVD 官方档案](https://nvd.nist.gov/vuln/detail/CVE-2024-8105) |
| **NIST SP 800-147 / 800-193** | — | 硬件信任根（Intel Boot Guard / AMD PSP）、TPM 2.0 度量启动（PCR 0–7）与平台固件韧性标准 | [阅读 NIST SP 800-147](https://csrc.nist.gov/pubs/sp/800/147/final) ｜ [阅读 NIST SP 800-193](https://csrc.nist.gov/pubs/sp/800/193/final) |

　　防住重装系统也杀不死的固件级隐患，靠的不是多装几套杀毒软件，而是把硬件信任根（Boot Guard / AMD PSP）、TPM 2.0 度量启动、及时更新的厂商 BIOS 与 `dbx` 吊销清单四层同时合上。花 60 秒跑一遍上面的只读脚本，先确认你的主板没有用着一把印着 `DO NOT TRUST` 的测试锁。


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
