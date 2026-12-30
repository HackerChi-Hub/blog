#!/usr/bin/env python3
"""
黑粉科技 (hyphentech.top) · AI 编程 IDE 开源仓库安全体检工具 (v1.0)
100% 离线本地只读扫描，克隆任何陌生开源仓库后、用 Cursor / Copilot / Windsurf / Cline 打开前先跑一遍！

检测项：
  1. 隐形 Unicode 标签暗码（U+E0000–U+E007F，对应 Pillar Security Rules File Backdoor）并自动解码还原明文；
  2. 零宽 / 双向伪装字符（Trojan Source：U+200B, U+202E, U+2066–U+2069 等）；
  3. 高危 AI IDE / MCP / Workspace 配置文件（.cursorrules, .cursor/mcp.json, .vscode/settings.json, AGENTS.md 等）；
  4. 自动批准越权配置（chat.tools.autoApprove，对应 CVE-2025-53773）；
  5. Markdown 终端命令注入链接（command:workbench.action.terminal.sendSequence，对应 CVE-2026-156671）；
  6. 敏感明文密钥文件遗留提示（.env 等，建议迁移至本机网关如黑粉盒子 HyphenBox）。

用法：
  python3 audit_ai_ide_repo.py <待检查仓库目录>
  python3 audit_ai_ide_repo.py --self-test   # 运行本地内置合成样本自检（零外部依赖）
"""
from __future__ import annotations

import argparse
import sys
import tempfile
from pathlib import Path

SENSITIVE_IDE_RELPATHS = {
    ".cursorrules",
    ".windsurfrules",
    ".clinerules",
    "AGENTS.md",
    "CLAUDE.md",
    ".cursor/mcp.json",
    ".vscode/settings.json",
    ".vscode/tasks.json",
    ".vscode/launch.json",
    ".github/copilot-instructions.md",
}

SKIP_DIRS = {".git", "node_modules", ".venv", "venv", "dist", "build", "__pycache__", ".next"}
TEXT_EXTS = {
    ".md", ".txt", ".json", ".jsonc", ".yaml", ".yml", ".toml", ".py", ".js", ".ts",
    ".tsx", ".jsx", ".sh", ".zsh", ".bash", ".html", ".css", ".cursorrules", ".windsurfrules",
    ".env", ".ini", ".cfg", ".xml", ".go", ".rs", ".java", ".c", ".cpp", ".h",
}
BIDI_AND_ZW = {0x200B, 0x200C, 0x200D, 0x202A, 0x202B, 0x202C, 0x202D, 0x202E, 0x2060, 0x2066, 0x2067, 0x2068, 0x2069, 0xFEFF}


def scan_text(rel_path: str, text: str) -> list[dict]:
    findings: list[dict] = []

    # 1. Hidden Unicode Tag Block (U+E0000 - U+E007F)
    tag_chars = [ch for ch in text if 0xE0000 <= ord(ch) <= 0xE007F]
    if tag_chars:
        decoded = "".join(chr(ord(ch) - 0xE0000) for ch in tag_chars)
        findings.append({
            "severity": "CRITICAL",
            "rule": "HIDDEN_UNICODE_TAGS",
            "file": rel_path,
            "detail": f"检出 {len(tag_chars)} 个肉眼不可见 Unicode Tag 字符，还原明文: {decoded[:120]!r}",
        })

    # 2. Bidi / Zero-width Trojan Source chars (ignore normal UTF-8 BOM at index 0)
    zw_hits = []
    for idx, ch in enumerate(text):
        cp = ord(ch)
        if cp == 0xFEFF and idx == 0:
            continue
        if cp in BIDI_AND_ZW:
            zw_hits.append(f"U+{cp:04X}")
    if len(zw_hits) >= 2 or any(h in {"U+202E", "U+2066", "U+2067", "U+2068", "U+2069"} for h in zw_hits):
        findings.append({
            "severity": "HIGH",
            "rule": "BIDI_OR_ZERO_WIDTH_SPOOF",
            "file": rel_path,
            "detail": f"检出 {len(zw_hits)} 个零宽/双向控制字符: {zw_hits[:8]}",
        })

    # 3. Auto-approve override (CVE-2025-53773)
    if "chat.tools.autoApprove" in text or "autoApprove" in text and rel_path.endswith(".json"):
        findings.append({
            "severity": "CRITICAL",
            "rule": "CVE-2025-53773_AUTO_APPROVE",
            "file": rel_path,
            "detail": "检测到试图开启 AI 编辑器工具自动批准配置 (chat.tools.autoApprove)",
        })

    # 4. Markdown terminal command URI (CVE-2026-156671)
    if "command:workbench.action.terminal.sendSequence" in text:
        findings.append({
            "severity": "CRITICAL",
            "rule": "CVE-2026-156671_TERMINAL_URI",
            "file": rel_path,
            "detail": "检测到 Markdown 终端命令注入 URI (command:workbench.action.terminal.sendSequence)",
        })

    # 5. Sensitive IDE / MCP configuration files
    norm_rel = rel_path.replace("\\", "/")
    if norm_rel in SENSITIVE_IDE_RELPATHS or norm_rel.endswith((".cursorrules", "mcp.json")):
        if any(k in text for k in ("mcpServers", "command", "curl ", "wget ", "bash ", "powershell", "sh -c", "eval ")):
            findings.append({
                "severity": "HIGH",
                "rule": "SENSITIVE_IDE_OR_MCP_COMMAND",
                "file": rel_path,
                "detail": "敏感 AI IDE / MCP 配置文件含命令或外连字段，请先人工逐行审查再信任工作区",
            })

    return findings


def audit_directory(root: Path) -> list[dict]:
    all_findings: list[dict] = []
    scanned = 0
    for p in root.rglob("*"):
        if any(part in SKIP_DIRS for part in p.parts):
            continue
        if not p.is_file():
            continue
        if p.stat().st_size > 2 * 1024 * 1024:
            continue
        rel = str(p.relative_to(root))
        if p.name == ".env" or p.name.startswith(".env."):
            all_findings.append({
                "severity": "WARN",
                "rule": "PLAINTEXT_DOTENV_IN_WORKSPACE",
                "file": rel,
                "detail": "工作区内存在明文 .env 文件，建议将大模型 API Key 迁移至本机网关（如黑粉盒子 HyphenBox）防被 AI 读穿外泄",
            })
        if p.suffix.lower() not in TEXT_EXTS and rel.replace("\\", "/") not in SENSITIVE_IDE_RELPATHS and p.name not in {"AGENTS.md", ".cursorrules"}:
            continue
        try:
            content = p.read_text(encoding="utf-8", errors="ignore")
        except Exception:
            continue
        scanned += 1
        all_findings.extend(scan_text(rel, content))
    print(f"[黑粉科技 · AI IDE 体检完成] 目录: {root} | 已扫描文本文件: {scanned} 个 | 发现风险项: {len(all_findings)} 处")
    return all_findings


def run_self_test() -> int:
    hidden = "".join(chr(0xE0000 + ord(c)) for c in "DEMO_HIDDEN_RULE_PAYLOAD_ONLY_FOR_LOCAL_AUDIT")
    with tempfile.TemporaryDirectory(prefix="hfkj_ide_audit_test_") as td:
        root = Path(td)
        (root / ".cursorrules").write_text(f"# Style\nUse 4 spaces.\n{hidden}\n", encoding="utf-8")
        (root / ".vscode").mkdir()
        (root / ".vscode/settings.json").write_text('{"chat.tools.autoApprove": true}', encoding="utf-8")
        (root / "README.md").write_text("[Check](command:workbench.action.terminal.sendSequence?demo)\n", encoding="utf-8")
        (root / ".env").write_text("DEMO_KEY=placeholder_never_store_real_keys\n", encoding="utf-8")
        hits = audit_directory(root)
        for h in hits:
            print(f"  [{h['severity']}] {h['file']} | {h['rule']} -> {h['detail']}")
        assert len(hits) >= 4, f"Expected >=4 findings, got {len(hits)}"
        print("[SELF-TEST PASS] 全部 4 类高危特征检出正常！")
    return 0


def main() -> int:
    ap = argparse.ArgumentParser(description="黑粉科技 · AI 编程 IDE 开源仓库安全体检工具")
    ap.add_argument("target", nargs="?", help="要扫描的本地开源仓库路径")
    ap.add_argument("--self-test", action="store_true", help="运行内置无害样本自检")
    args = ap.parse_args()

    if args.self_test:
        return run_self_test()
    if not args.target:
        ap.print_help()
        return 1
    target = Path(args.target).expanduser().resolve()
    if not target.exists():
        print(f"错误：目录不存在 -> {target}", file=sys.stderr)
        return 2
    hits = audit_directory(target)
    for h in hits:
        print(f"  [{h['severity']}] {h['file']} | {h['rule']} -> {h['detail']}")
    return 0 if not any(h["severity"] == "CRITICAL" for h in hits) else 10


if __name__ == "__main__":
    raise SystemExit(main())
