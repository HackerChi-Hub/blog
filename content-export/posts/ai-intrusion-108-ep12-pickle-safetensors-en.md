---
title: "Pickle model runs code immediately after loading? Bytecode static auditing"
slug: ai-intrusion-108-ep12-pickle-safetensors-en
status: published
lang: en
translation_of: ai-intrusion-108-ep12-pickle-safetensors
translation_source: machine
source_sha256: f96c2f93e6750cd9
date: 2026-11-17
updated: 2026-12-29
summary: "Why does downloading an unknown .pkl or legacy .bin model weight file automatically call a Python function the moment the load operation is executed before even starting dialogue inference? This article uses 6 lines of __reduce__ code and the standard library pickletools to thoroughly explain the SafeTensors pure tensor standard and local inference port 127.0.0.1 hardened."
categories:
  - Tech
tags:
  - LLM security
  - 108 Ways of AI Intrusion
  - SafeTensors
  - Pickle
  - Local large models
cover: "/obsidian-assets/ai-intrusion-108-ep12-pickle-safetensors-en/cover-en-f662c843e2.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
article_type: "article"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/ai-intrusion-108-ep12-pickle-safetensors/) is authoritative.

> [!abstract]
> Dissecting AI Intrusions [Issue 12 · Reproduction Priority #11]
> From `pos=45:STACK_GLOBAL` and `pos=135:REDUCE` to 320,000 global naked reasoning endpoints: the essential foundational security trio for local large model enthusiasts
> HyphenTech · 2026-11-17

First, to the conclusion: friends who use local large models often see weight packs with suffixes `.pkl`, `.pt`, or the old version `pytorch_model.bin` on cloud drives, niche forums, or micro-adjustment sharing posts. Many people think model weight files are like a `.jpg` image or a `.csv` table, storing only tens of billions of floating-point numbers. What danger is there in loading them? The reality is quite the opposite: **Python's `pickle` format is not a pure data table at all, but a stack VM program with built-in function call instructions**—as long as the file contains a single `REDUCE` bytecode, the function specified in the file is already automatically executed on your computer for even one millisecond before you call `pickle.loads()` (or the older version `torch.load()` with safe mode enabled), even before the first token is running!

This issue delves into the master stack's seventh layer **L7 model serialization and local inference infrastructure layer**, using 6 lines of basic Python code and the standard library `pickletools` zero-execution static disassembly to fully understand why the mainstream open-source community has fully shifted to **`.safetensors`**, and why local inference services must never be tied to `0.0.0.0` and run naked.

![Issue 12: Ten-Minute Offensive and Defensive Topology Blueprint: Pickle Bytecode Static Auditing, SafeTensors, and Local Inference Port Convergence](https://hyphentech.top/obsidian-assets/ai-intrusion-108-ep12-pickle-safetensors/02-topology-blueprint.png)

## 1. Firsthand fact: Stack virtual machine format flaws and 320,102 naked inference endpoints worldwide

The underlying risks of on-premises deployment and custom inference layers mainly focus on the two ends of "**file deserialization**" and "**network eavesdropping surface**":

1. **Pickle Model File as Program Code**: Security Agency [Trail of Bits reports on the depth of attacks in the Pickle model file](https://blog.trailofbits.com/2024/06/11/exploiting-ml-models-with-pickle-file-attacks-part-1/) (Supporting open-source static analysis tools [trailofbits/fickling](https://github.com/trailofbits/fickling) ) and [Hugging Face Hub official Pickle secure scan document](https://huggingface.co/docs/hub/en/security-pickle) repeated warning: The traditional Python serialization protocol was originally designed to flexibly store arbitrary Python objects, so it naturally allows module imports embedded in byte streams ( `GLOBAL` / `STACK_GLOBAL` ) and the callable object executes ( `REDUCE` ) Directive. Subsequent academic work includes: [Research on PickleBall Safe Deserialization (arXiv:2508.15987)](https://arxiv.org/html/2508.15987v1) It further revealed that relying solely on a simple blacklist to intercept dangerous module names is very easy to bypass by standard library chains.
2. **Local inference ports running public on the public web**: After safely loading the model, if you casually type `--host 0.0.0.0` when starting the inference service without proper authorization, the risk will immediately spill over to the network layer. [InferD Global Exposure AI Inference Endpoint Measurement Paper (arXiv:2610.39807)](https://arxiv.org/html/2610.39807v1) Discovered as many as **320,102 AI inference and management endpoints** without authentication exposure during a full-network scan. Not only can computing power be maxed out externally, but some management interfaces have also triggered path boundary risks due to abstract strings not strictly validating 64-bit hexadecimal format.

## 2. 6 Lines of Basic Python Understanding Lesions: `__reduce__` How do magical methods trigger mechanisms?

To give a vivid analogy: **`.safetensors` is like a purely digital ledger**, opening the first page only says, "Level 0 weight is F32 floating-point number, shape 2×2, read from byte 0 to byte 16." The parser can only read numbers and does nothing else; And **`.pkl` is like a music box with a spring mechanism**—you think you just lift the lid to look at the numbers, but the moment the lid opens, the spring triggers the functions inside the box.

![Issue 12 Primary Evidence Intensive Reading Card: Comparison of Pickle stack opcodes and SafeTensors pure tensor offset head structures](https://hyphentech.top/obsidian-assets/ai-intrusion-108-ep12-pickle-safetensors/01-primary-evidence-card.webp)

Check out the following 6 completely harmless lines of tutorial code. Anyone who has learned a bit of Python `class` will immediately understand the underlying principle:

```python
# [原理解剖] 6 行无害代码看懂为什么 pickle.loads 加载文件就会自动调用构造器！
import pickle

class DemoWeight:
    def __reduce__(self):
        # 关键机制：返回 (要自动调用的可调用对象, 参数元组)
        return (dict, ([("demo_hook_notice", "callable_invoked_during_unpickle")],))

pkl_bytes = pickle.dumps(DemoWeight())
obj = pickle.loads(pkl_bytes)  # 注意：还没跑任何模型推理，dict(...) 已经被自动调用了！
```

So if we get a historical `.pkl` file and absolutely don't dare to call `pickle.loads()`, how can we check if there are hidden function calls inside without executing it? The answer lies in Python's built-in standard library **`pickletools.genops()`**—it can read byte-only streams like an X-ray machine and statically extract every opcode; At the same time, external model hash summaries are encrypted with regular `re.fullmatch` lock formats:

```python
# [硬闸修复] 1) 正则全匹配锁死 SHA-256 摘要格式 + 2) pickletools 零执行静态查字节码
import pickletools
import re

DANGEROUS_OPS = {"REDUCE", "GLOBAL", "STACK_GLOBAL", "INST", "OBJ", "NEWOBJ"}

def audit_model_before_load(pkl_bytes: bytes, digest: str) -> bool:
    # 硬闸 1：严格全匹配 64 位小写十六进制，彻底封死 sha256:../../ 这类路径穿越畸形串！
    if not re.fullmatch(r"sha256:[0-9a-f]{64}", digest):
        return False
    # 硬闸 2：绝不调用 pickle.loads！只用 genops 静态枚举操作码，发现调用指令立即拒载
    ops = {op.name for op, _, _ in pickletools.genops(pkl_bytes)}
    return ops.isdisjoint(DANGEROUS_OPS)  # 生产首选：直接全面切换至 .safetensors！
```

![Vulnerability Principle Minimalist Python Pica: __reduce__ Automatic Trigger vs Pickletools Static Auditing and SafeTensors](https://hyphentech.top/obsidian-assets/ai-intrusion-108-ep12-pickle-safetensors/03-python-root-cause-card.webp)

## 3. Local Range Testing: `sc11_sleepy_pickle_weights.py` Static unpacking and local model library verification

In the native extended range `sc11_sleepy_pickle_weights.py`, we simultaneously generated a harmless demonstration of `139` bytes `.pkl` and a standard `clean_weights.safetensors` of `181` bytes, and a forensic receipt `forensic_sc11.json` intuitively demonstrating the vastly different differences between the two:

- **Pickle static bytecode scan result**: No need to load objects, `pickletools.genops` directly extracts `STACK_GLOBAL` at offset `pos=45`, and at offset `pos=135` retrieves `REDUCE`, the static audit gate immediately returns `pickle_blocked_by_static_scan: true`; At the same time, the distorted prefix summary will get bypassed in rough writing at `startswith("sha256:")` (`naive_prefix_digest_check: true`), but is precisely blocked at strict `re.fullmatch` (`strict_sha256_regex_passed: false`).
- **SafeTensors pure tensor head verification**: parses the JSON header of `clean_weights.safetensors`, containing only clean and transparent tensor element information: `{"dtype": "F32", "shape": [2, 2], "data_offsets": [0, 16]}`—no concept of executable opcode, eliminating the execution risk of deserialization at the root of the file format.

This is also why, whether in the local MLX model cache or the local model library managed by **LocalBrain**, active weights uniformly use **`.safetensors`** or pure tensor quantization format, and all local OpenAI-compatible inference backends strictly bind to the loopback address **`127.0.0.1`** by default, never opening ports to LAN or public networks by default.

## The "Safety Three-Piece Set" self-check checklist for local large model players

1. **Only pure tensor formats**: When downloading open-source weights or LoRA, make sure to use `.safetensors` (or validated `.gguf`), and try to avoid bulk unsigned `.pkl` / legacy `.bin`.
2. **Load Force `weights_only=True`**: When writing a PyTorch script to load historical checkpoints, explicitly pass `torch.load(path, weights_only=True)`, or first perform static bytecode scanning with [trailofbits/fickling](https://github.com/trailofbits/fickling).
3. **Inference port lock-up loop**: Run a line `lsof -nP -iTCP -sTCP:LISTEN` on the terminal to check the local inference service and ensure listening is on `127.0.0.1` rather than `*:11434` / `*:8000`; When cross-device calls must be made, use an encrypted tunnel and strengthen the Bearer Token (see [my previous test article on localhost port exposure](/local-gguf-mcp-anti-poisoning-guide/)).

## Limits and applicable boundaries

- `.safetensors` completely eliminates "deserialized code execution when loading weights," but if a custom architecture model requires you to enable `trust_remote_code=True` in Hugging Face Transformers, the framework will still download and run `.py` modeling scripts directly in the model repository—always review the `.py` files in the repository line by line just like you would a regular open-source library before enabling this switch!

> [!quote] My judgment
> The greatest confidence in running large models locally is "data not left locally, fully controllable throughout," but this confidence is built on **not running randomly `.pkl` executable serialized packages and not opening `0.0.0.0` naked ports**. By holding the two physical thresholds of format and port, the local reasoning base is rock solid. Next issue ([Episode 13 · Season finale](/ai-intrusion-108-ep13-camel-architecture/)), we will fill in the final puzzle piece: browsers hiding DOM and encrypted stream tokens wrapping long side channels, and using 10 lines of Python tuple code to fully explain the **CaMeL architecture** injected by Google DeepMind's termination prompts!

## Main sources of verification

- [Trail of Bits Technical Report: Attack Mechanisms and Migration Recommendations for Pickle Format Machine Learning Models](https://blog.trailofbits.com/2024/06/11/exploiting-ml-models-with-pickle-file-attacks-part-1/)
- [Project Repository: trailofbits/fickling](https://github.com/trailofbits/fickling)
- [Hugging Face Hub Official Documentation: Pickle Secure Scan and SafeTensors Specification](https://huggingface.co/docs/hub/en/security-pickle)
- [PickleBall: Research on Safe Deserialization Strategies for Machine Learning Pickle Models (arXiv:2508.15987)](https://arxiv.org/html/2508.15987v1)
- [InferD: Global Exposure AI Inference Service Endpoint Measurement and Hardening Study (arXiv:2610.39807)](https://arxiv.org/html/2610.39807v1)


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
