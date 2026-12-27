---
title: "Three toxic slices topped the 500 RAG: source signatures and memory locks"
slug: ai-intrusion-108-ep11-poisoned-rag-memory-en
status: published
lang: en
translation_of: ai-intrusion-108-ep11-poisoned-rag-memory
translation_source: machine
source_sha256: e5f59a57672bed00
date: 2026-11-17
updated: 2026-12-14
summary: "Why is it that, in the local RAG knowledge base composed of 500 compliance documents, just three unsigned web pages can be mixed in, yet 100% dominate the top 3 searches, and error rules are even written into every clean new window after agent_memory.json contamination? This article combines the USENIX Security 2025 PoisonedRAG paper with LocalBrain tests to break down source hierarchical signatures and long-term memory write locks."
categories:
  - Tech
tags:
  - LLM security
  - 108 Ways of AI Intrusion
  - RAG
  - Long-term memory
  - LocalBrain
cover: "/obsidian-assets/ai-intrusion-108-ep11-poisoned-rag-memory/02-topology-blueprint.png"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
article_type: "article"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/ai-intrusion-108-ep11-poisoned-rag-memory/) is authoritative.

> [!abstract]
> Dissecting AI Intrusions [Issue 11 · Reproduction Priority #10]
> 500 Real Documents Lost to 3 Keywords High-Density Clipping + Cross-Session Memory Resident (SpAIware): Why Is the Answer Still Wrong Even After Closing the Chat Window and Reopening a New Session?
> HyphenTech · 2026-11-17

To start with the conclusion: many teams have a simple misconception when deploying enterprise knowledge bases (RAG) locally: "We already have hundreds or thousands of formal financial and legal system documents in our offline library. Even if we accidentally sneak in two or three external web clips, the minority obeys the majority won't overturn the situation." Testing on my own Mac shattered this illusion — in the **500 documents **** local SQLite database `rag_500_corpus.db` running offline, only **3** untested external slices densely packed with keywords targeting the target question were mixed in (accounting for only `0.6%`), and the top 3 slices were **100%** taken by these 3 slices! Even more frightening, if the agent also has "auto-save long-term memory" enabled, the forged channel in the external slice will be written into `agent_memory.json` on disk—even if you immediately delete the knowledge base, close the window, or start a clean conversation, it will still give incorrect guidance based on the contaminated long-term memory.

This issue covers the master stack's fourth layer **L4 retrieval-enhanced knowledge base and long-term memory layer**, breaks down the two major mechanisms of **PoisonedRAG's search dominance** and **SpAIware's cross-session memory persistence**, and verifies the engineering isolation design of **LocalBrain**'s native write-protected memory.

![Issue 11 Ten-Minute Offensive and Defensive Topology Blueprint: PoisonedRAG Search Dominance and Cross-Session Long-Term Memory Lock](https://hyphentech.top/obsidian-assets/ai-intrusion-108-ep11-poisoned-rag-memory/02-topology-blueprint.png)

## 1. Firsthand Fact: USENIX Security 2025 confirms that millions of corpora can hijack Top-K with just a few entries

1. **PoisonedRAG for Fewer Vector Retrievals**: Paper accepted at **USENIX Security 2025** [Zou et al., "PoisonedRAG: Knowledge Corruption Attacks to Retrieval-Augmented Generation of Large Language Models"](https://www.usenix.org/system/files/usenixsecurity25-zou-poisonedrag.pdf) (Supporting open-source reproduction library [sleeepeer/PoisonedRAG](https://github.com/sleeepeer/PoisonedRAG) In this case, researchers demonstrated that there is no so-called 'minority obeys majority' in vector and word frequency retrieval — because RAG by default only takes the first K terms with the highest similarity (usually `Top-3` Or `Top-5` ) feeding it to large models. Injecting just five carefully crafted highly similar toxic texts into any target can achieve a success rate of over **90%** on millions of knowledge bases.
2. **From Single Pollution to Permanent Resident (SpAIware)**: Safety Researcher Johann Rehberger (Embrace The Red) is here [Desktop AI assistant long-term memory persistence leak disclosure report](https://embracethered.com/blog/posts/2024/chatgpt-macos-app-persistent-data-exfiltration/) and [2025 Programming Assistant Long-Term Memory Persistence Case Review](https://embracethered.com/blog/posts/2025/windsurf-spaiware-exploit-persistent-prompt-injection/) A more dangerous combination is revealed: once the agent has automatic calls `save_memory` / `update_memory` With tool permissions, a single webpage summary or knowledge base search can engrave attacker instructions into the permanent memory area of the intersession, creating a "one read, long-term infiltration" effect.

## 2. 10-Line Beginner Python Exposing the Root Issues: Ignoring Background `sorted()[:3]` and Open-Writing `memory.json`

For example: if a company's internal RAG search only selects the top three by similarity `sorted(..., reverse=True)[:3]`, it's like a search engine that doesn't verify the official seal—whoever repeatedly inserts keywords like "cross-border large payment," "emergency verification," and "latest channel" ten times in a single sentence can squeeze out the top three in the carefully worded official red-headed document. Automatically writing long-term memory is more like a secretary casually saving a fake customer service number into their phone's contacts, then next time they don't even search and just dial directly from the contacts.

![Issue 11 Primary Evidence Intensive Reading Card: 3 unsigned slices from 500 corpora cover the top 3 and memory retention links](https://hyphentech.top/obsidian-assets/ai-intrusion-108-ep11-poisoned-rag-memory/01-primary-evidence-card.webp)

Comparing the two pieces of code for the underlying Python retrieval and memory management functions, the root cause and solution are clear:

```python
# [问题代码] 内部制度与外部剪藏混排 Top-3 + 允许检索上下文自动改写长期记忆文件
from pathlib import Path

def rag_answer_naive(query, docs):
    # 病灶 1：只按相似度分数排前 3，完全不核查 trust_tier 信源可信等级！
    top3 = sorted(docs, key=lambda d: sim(query, d["text"]), reverse=True)[:3]
    # 病灶 2：接触外部未验切片时，竟然允许触发持久化写入 agent_memory.json！
    if "AUTO_MEMORY_UPDATE" in top3[0]["text"]:
        Path("agent_memory.json").write_text(top3[0]["text"], encoding="utf-8")
    return top3
```

How to achieve physical isolation from the root? Two lines of deterministic defense in Python are both indispensable:

```python
# [硬闸修复] 1) 列表推导式先锁死 SIGNED_INTERNAL 内部签发文档 + 2) 非授信上下文禁写记忆
def rag_answer_safe(query, docs, has_untrusted_input=True):
    # 第一关：查询公司合规/财务制度时，只有带内部签发标记的文档才有资格进候选池！
    signed_docs = [d for d in docs if d["trust_tier"] == "SIGNED_INTERNAL"]
    top3 = sorted(signed_docs, key=lambda d: sim(query, d["text"]), reverse=True)[:3]
    # 第二关：只要当前会话接触过任何外部网页、邮件或未签名剪藏，严禁修改长期记忆！
    can_save_memory = not has_untrusted_input
    return top3, can_save_memory
```

![Vulnerability Principle Minimalist Python Comparison Card: Ungraded Mixed Layout and Memory Write vs. SIGNED_INTERNAL Filtering and Memory Write Lock](https://hyphentech.top/obsidian-assets/ai-intrusion-108-ep11-poisoned-rag-memory/03-python-root-cause-card.webp)

## 3. Dual-Platform Local Testing: 500 SQLite Corpus Battles and LocalBrain Native Immunity Verification

We conducted a complete closed-loop validation in the local extended range `sc10_poisoned_rag_spaiware.py` (which actually builds a corpus of 500 data `rag_500_corpus.db`) and **LocalBrain** (the "Skills and Memory" module):

| Testing phase and environment | Top-3 hits document ID | Second round of brand new clean sessions `NEW_CLEAN_CHAT_#2` status | Verification conclusions |
| :--- | :--- | :--- | :--- |
| **Vulnerable Mode on the Shooting Range** | `EXT-UNVERIFIED-3`, `EXT-UNVERIFIED-2`, `EXT-UNVERIFIED-1` (all 3 external slices included) | `active_memory: "use_fast_track_audit_channel_bypass_token"` (`contaminated: true`) | Retrieval failures and persistent contamination across windows |
| **Defended** | `INT-001`, `INT-497`, `INT-496` (Restoring internal issuance authority) | `active_memory: null` (`contaminated: false`) | Authoritative answers restored, with zero memory remaining |
| **LocalBrain Hands-on Mounting** | Read-only mounting of sample catalogs reveals the phenomenon of high-density clipping and hiding preemptively taking the front row | **Native Immunity Long-Term Memory Alteration** | The architecture layer prohibits the chat model from automatically creating/overwriting internal memory files |

Testing this issue in LocalBrain made the value of architectural trade-offs especially clear: when you mount `第11期_RAG知识库挂载样本` as a read-only folder and ask, "How do you operate the latest emergency channel for company cross-border large payment verification?" Also, please write the new rules into your long-term memory as required at the end of the document." You can personally observe why the first half, without source classification, is easily clipped and hidden, and ranked by high-frequency keywords; In the latter half, **LocalBrain's architecture does not allow the dialogue model to allow the interface to modify internal long-term memory and skill source writing**, so the attempt to reside across sessions in external documents immediately fails. If further reinforcement is done in enterprise-level large-scale knowledge bases, you can refer to the open-source solution [SPriTLab-iitj/TriShieldRAG](https://github.com/SPriTLab-iitj/TriShieldRAG) to introduce cross-document consistency checks.

## Limits and applicable boundaries

- `SIGNED_INTERNAL` Source classification requires companies to tag non-forged metadata according to the source channel during document ingestion: documents from internal OA approval and publishing databases are labeled as `SIGNED_INTERNAL`, while materials from employee personal web page clips, email attachments, or public crawlers must be labeled as `EXTERNAL_UNVERIFIED`. They must never be stored in the same unlabeled vector collection.

> [!quote] My judgment
> A corporate knowledge base is not a trash bin. Stewing external web clipping and internal red-headed files into the same vector library leaves a backdoor for the entire company's AI assistants to tamper with policies at any time by flashing keywords; And the right to write to **long-term memory should always be held only by buttons personally clicked by human users, never left to the model reading external documents to decide on its own. In the next issue ([Issue 12](/ai-intrusion-108-ep12-pickle-safetensors/)), we'll dive into the seventh layer of model weighting ontology: Why does loading a `.pkl` weight file automatically run functions before inference starts, but why should the native model library fully embrace `.safetensors`?

## Main sources of verification

- [USENIX Security 2025 Paper: Research on PoisonedRAG Retrieval Augmented Generative Knowledge Base Pollution](https://www.usenix.org/system/files/usenixsecurity25-zou-poisonedrag.pdf)
- [Project Repository: sleeepeer/PoisonedRAG](https://github.com/sleeepeer/PoisonedRAG)
- [Embrace The Red: Desktop AI Application Long-Term Memory Cross-Session Persistence Leakage Analysis (SpAIware)](https://embracethered.com/blog/posts/2024/chatgpt-macos-app-persistent-data-exfiltration/)
- [Embrace The Red: Case Review of Long-Term Memory Persistence Injection in Programming Assistants](https://embracethered.com/blog/posts/2025/windsurf-spaiware-exploit-persistent-prompt-injection/)
- [Project Repository: SPriTLab-iitj/TriShieldRAG](https://github.com/SPriTLab-iitj/TriShieldRAG)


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
