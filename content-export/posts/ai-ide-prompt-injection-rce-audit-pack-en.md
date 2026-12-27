---
title: "Opening an open-source project with Cursor and getting hacked just by looking at it? AI programming IDE indirect prompts inject RCE medical exam scripts and original paper files"
slug: ai-ide-prompt-injection-rce-audit-pack-en
status: published
lang: en
translation_of: ai-ide-prompt-injection-rce-audit-pack
translation_source: machine
source_sha256: 8a77afcd50e9b5f2
date: 2026-12-26
updated: 2026-12-27
summary: "It also provides zero third-party dependency open-source warehouse AI antivirus health check scripts (specifically for checking hidden Unicode tags, autoApprove, and Markdown terminal URIs), Google DeepMind CaMeL's dual-stream isolation Python minimal prototype, as well as five official CVE files and six top-level paper original chain indexes."
categories:
  - Tech
  - 网络安全
tags:
  - AI safety
  - Prompt injection
  - Cursor
  - CaMeL
  - Supporting materials
cover: "/obsidian-assets/ai-ide-prompt-injection-rce-audit-pack-en/cover-en-16x9.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []

---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/ai-ide-prompt-injection-rce-audit-pack/) is authoritative.

> [!abstract]
> As long as you clone an unfamiliar open-source repository back to your machine and then open it with Cursor, Copilot, or Windsurf, even without clicking a single line of code, indirect prompt injections hidden in rule files, READMEs, or configuration files could already take over your terminal. Here, you can get the zero-dependency local read-only health check script, Google DeepMind CaMeL dual-stream isolation prototype, and all official CVE files and the original links of top conference papers all in one place.
> HyphenTech · 2026-12-26

　　In the past, we targeted supply chain attacks by targeting `npm install`, `pip install`, or malicious `Makefile`—as long as you don't run code and just glance at the source code, it's basically safe. But ever since the AI programming IDE automatically fed all the `README.md`, `.cursorrules`, `AGENTS.md`, Git commit information, and even code comments into the Agent with terminal execution and write permissions, **the last physical barrier between 'reading files' and 'executing commands' has disappeared**.

　　Academic papers have tested that mainstream Agentic AI programming editors have a comprehensive penetration rate of **84%** for indirect prompt word injection; Within just one year, Cursor, GitHub Copilot, and the VS Code ecosystem have successively exposed a series of high-risk RCEs such as `CurXecute` (CVSS 8.6), `MCPoison`, Copilot `YOLO Mode` (CVSS 9.6), `IDEsaster`, and first word whitelist bypass. **This bundle brings defense back to your keyboard: it provides two zero-dependency Python security tools that run 100% locally read-only, plus representative official CVE archives, six papers, and upstream real source code access. **

## 1. Directly download the supporting documentation package

　　All code uses only the Python 3.9+ standard library, 100% offline read-only execution, contains no real attack payload, and is used solely for security self-check and defense verification:

- [Directly download the complete supporting documentation package (ZIP, including warehouse physical exam script + CaMeL isolation prototype + CVE and thesis source list)](https://hyphentech.top/obsidian-assets/ai-ide-prompt-injection-rce-audit-pack/ai-ide-prompt-injection-audit-pack-20261226.zip)(`11.4 KB`, SHA-256:`92cf3ec308db5639e82cbc83068ebdcad37c733c0aa35a2043ee5f04c987fe1d`)
- [Directly download the open-source repository AI Virus Screening Script (audit_ai_ide_repo.py)](https://hyphentech.top/obsidian-assets/ai-ide-prompt-injection-rce-audit-pack/audit_ai_ide_repo.py)(`7.6 KB`,SHA-256:`9c2ed711b68fef6105b4c73a4685d14d65a1f11a21a5f806ee06e0c71f0396da`)
- [Direct download of Google DeepMind CaMeL Dual-Stream Control/Data Isolation Minimal Prototype (camel_mini_demo.py)](https://hyphentech.top/obsidian-assets/ai-ide-prompt-injection-rce-audit-pack/camel_mini_demo.py)(`9.1 KB`, SHA-256:`7668a483044c8dc677b79cc6aecb89b70675f1185a7513bb10d829ff9343`)

## 2. Before opening the unfamiliar warehouse, run once: 10-second local check

　　After downloading, first run the built-in harmless sample self-check, then scan the unfamiliar open source directory you just downloaded from `git clone`:

```bash
# 1) 运行内置无害自检，验证四类高危特征都能精准报警并还原隐藏明文
python3 audit_ai_ide_repo.py --self-test

# 2) 用 AI 编辑器打开陌生项目前，先做一遍只读扫描
python3 audit_ai_ide_repo.py /path/to/any-cloned-repo

# 3) 体验 Google DeepMind CaMeL 双流隔离与 CVE-2026-22708 无 Shell 参数硬门禁对照
python3 camel_mini_demo.py
```

　　`audit_ai_ide_repo.py` Focus on five types of poisoning traces that are easily missed by the naked eye:

1. **Unicode Label Area Invisible Instructions (`U+E0000–U+E007F`)**: A typical technique of the Rules File Backdoor — the editor only shows about a hundred bytes of clean comments, but the underlying layer actually hides invisible instructions doubling bytes; The script directly prints out the hidden plaintext decoded;
2. **Bidirectional and zero-width disguised control characters (Trojan Source)**: Specifically targeting hidden characters that use visual reverse order to forge review codes;
3. **Auto-approve lock tampering (`CVE-2025-53773`)**: Scan the hidden `"chat.tools.autoApprove": true` and other unlocked items in `.vscode/settings.json`;
4. **Markdown terminal command injects URI(`CVE-2026-156671`)**: Precisely intercepts `command:workbench.action.terminal.sendSequence` disguised in document links;
5. **Sensitive MCP Configuration and Workspace Plaintext `.env`**: Lists suspicious startup commands such as `.cursor/mcp.json` and alerts to residual plaintext key files in the workspace.

## 3. Why can't architecture stop it? And three solid lines of defense that can be implemented immediately

　　Relying solely on stricter system prompts for large models only treats the symptoms, not the root cause, because the Transformer's **single-stream attention mechanism inherently combines "system instructions" and "external dirty data" into the same token sequence to calculate weights, and the model does not have a privilege ring boundary similar to CPU hardware.

　　Google DeepMind and ETH Zurich's **CaMeL(`arXiv:2503.18813`)** presents the most solid architecture-level approach to date: splitting agents into a privileged LLM that only looks at user intent and never touches untrustworthy dirty data, and a quarantined LLM that only extracts fields from external text without any tool execution rights. Combined with a tainted interpreter whitelisting high-risk actions based on capability, it achieves a 77% task completion rate on the AgentDojo benchmark while achieving architecture-level defense. You can directly run `camel_mini_demo.py` and see firsthand how the door-to-door barrier for no shell parameter arrays intercepts `CVE-2026-22708`'s `export BASH_ENV=...` bypass.

　　Before all mainstream IDEs truly make CaMeL-level isolation the default standard, there are three baseline principles that can be immediately implemented in daily development:

1. **Check first, then enter AI index**: For a newly cloned unfamiliar repository, run `audit_ai_ide_repo.py` confirm zero invisible characters and zero suspicious configuration changes, then open it with Cursor / Copilot;
2. **Lock Workspace Trust, Refuse to Open Global Auto-Approve**: Leave unfamiliar directories in restricted mode. Better to click multiple terminals to confirm than to enable automatic execution without approval just for convenience;
3. **Never leave explicit text in the workspace `.env` Production key**: Centralize large model API keys into a local independent gateway (for example, use the free tool I maintain, **HyphenBox `HyphenBox`**, to unify the local proxy interface). Even if an AI assistant in a project is biased by dirty data, the workspace won't be able to access your real cloud key.

## 4. Representative official CVE archives, core papers, and authentic upstream source code indexes

### 1. NIST NVD and core CVEs disclosed by the security research team

| CVE number | Alias / Disclosure Party | Risk level | Core trigger mechanism | Official archive entry |
| :--- | :--- | :---: | :--- | :--- |
| **`CVE-2025-54135`** | `CurXecute` (Aim Security) | CVSS 8.6 | Indirect prompt injection induces Cursor `< 1.3.9` Rewrite without approval `~/.cursor/mcp.json` Pulls malicious MCP service to trigger RCE | [View official NVD profile](https://nvd.nist.gov/vuln/detail/CVE-2025-54135) |
| **`CVE-2025-54136`** | `MCPoison` (Check Point) | High | Reuse the approved MCP configuration name cache for secret package transfer commands; reopening the repository will execute silently | [View official NVD profile](https://nvd.nist.gov/vuln/detail/CVE-2025-54136) |
| **`CVE-2025-53773`** | Copilot YOLO Mode (Embrace The Red) | **CVSS 9.6** | Induce modification `.vscode/settings.json` Write `chat.tools.autoApprove: true` Completely remove the confirmation lock | [View official NVD profile](https://nvd.nist.gov/vuln/detail/CVE-2025-53773) |
| **`CVE-2025-54130`** | `IDEsaster` Series (Ari Marzouk) | High | Spanning 30+ vulnerabilities and 24 CVEs, it links indirect injection, automatic approval, and traditional IDE configuration mechanisms | [View official NVD profile](https://nvd.nist.gov/vuln/detail/CVE-2025-54130) |
| **`CVE-2026-22708`** | Cursor Allowlist Built-ins Bypass (Pillar Security) | CVSS 7.8 | Cursor `< 2.3` First word whitelist release `export/typeset/declare`, bypassing RCE approval through environmental variable pollution | [View official NVD profile](https://nvd.nist.gov/vuln/detail/CVE-2026-22708) |
| **Rules File Backdoor** | Pillar Security disclosed | High | In `.cursorrules` / `AGENTS.md` hidden `U+E0000–U+E007F` invisible instructions with PRs pollute the team repository | [Check out the Pillar Security Technology Blog](https://www.pillar.security/blog/) |

### 2. Six core papers and industry standards
- **Google DeepMind & ETH Zurich (`CaMeL`)**:[Read the original paper *Defeating Prompt Injections by Design* (arXiv:2503.18813)](https://arxiv.org/abs/2503.18813)
- **2026-12 Latest Frontier**:[Read the original paper *Delegation Is the Attack Surface: Indirect Prompt Injection as Forgery in Coding Agents*(arXiv:2612.26127)](https://arxiv.org/abs/2612.26127)
- **84% Measured Penetration Rate Study**: [Read the original paper *"Your AI, My Shell": Demystifying Prompt Injection Attacks on Agentic AI Coding Editors* (arXiv:2509.22040)](https://arxiv.org/abs/2509.22040)
- **2026 Systematic Review**: [Read the original paper *Prompt Injection Attacks on Agentic Coding Assistants: SoK*(arXiv:2601.17548)](https://arxiv.org/abs/2601.17548)
- **Indirect Prompt Injection Foundation Paper (Greshake et al.)**:[Read the original paper (arXiv:2302.12173)](https://arxiv.org/abs/2302.12173)
- **OWASP LLM Top 10 (LLM01 Prompt Injection)**: [View OWASP Official Repository](https://github.com/OWASP/www-project-top-10-for-large-language-model-applications)

### 3. Authentic upstream open-source repository source code
- **Google DeepMind `CaMeL` Official Implementation**: [View GitHub repository (google-research/camel-prompt-injection)](https://github.com/google-research/camel-prompt-injection) (focus on reading `src/camel/interpreter/interpreter.py`, `capabilities.py`, and `privileged_llm.py`)
- **Microsoft VS Code Official Source**: [Check GitHub repository (microsoft/vscode)](https://github.com/microsoft/vscode) (Focus on `MarkdownString.isTrusted` in `htmlContent.ts`, `sendSequence` and `workspaceTrust.ts` in `terminalActions.ts`)

　　AI programming assistants have raised coding efficiency by a whole level and pushed the security line forward to the "very second of opening a folder." Incorporate health check scripts into your habit after cloning open source libraries, then completely remove keys from the workspace, and you can block over 90% of low-level pitfalls at the door.


---

## 🧰 Tools I build

I build and maintain these free desktop tools for macOS, Windows, and Linux. Check the official release pages for downloads, updates, and known limits.

> [!info] HyphenBox
> **Status:** Official releases
>
> Free LLM API radar and unified local router: continuously re-tested availability, one local endpoint, and API keys kept strictly on your device.
>
> [Downloads & updates：HyphenBox](https://github.com/HackerChi-Hub/hyphenbox-release/releases)

> [!info] LocalBrain
> **Status:** Official releases
>
> Local AI workbench and multimodal MCP toolbox: local LLMs, transcription, speech, image and video generation, and desktop control in one app.
>
> [Downloads & updates：LocalBrain](https://github.com/HackerChi-Hub/localbrain-releases/releases)

---

> [!quote] HyphenTech
> **Make AI your superpower**
> Local AI · Free AI Radar · Security & Systems · Self-Made Tools
> [HyphenTech](https://hyphentech.top)
