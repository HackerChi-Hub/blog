#!/usr/bin/env python3
"""
Desktop AI Client Telemetry & Local Port Surface Auditor (Read-Only)
====================================================================
黑粉科技（hyphentech.top）合法防御向只读自检脚本。
用途：
  1. 只读扫描本机已安装的 Electron / 桌面 AI 客户端资源目录，列出非标准 .bin / .wasm / .node 原生载荷及体积与 SHA-256（不修改、不反编译、不篡改任何应用文件）；
  2. 只读盘点本机正在监听的回环/本地 TCP 端口，对照公开逆向报告中容易触发风控误判的常见代理与调试端口（如 7890、7897、1080、10808、9222 等）；
  3. 只读检查当前 Shell 环境变量中的遥测隐私开关（如 DISABLE_TELEMETRY、DO_NOT_TRACK、CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC、ANTHROPIC_BASE_URL）。

安全声明：
  - 100% Python 3.9+ 标准库实现，零第三方依赖，零网络外发请求，零文件写入或修改。
  - 仅用于开发者对自己设备的合规可见性审计与网络隔离排查，严禁包含任何破解、补丁或绕过厂商风控的逻辑。
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import platform
import re
import subprocess
import sys
from pathlib import Path
from typing import Any

# 公开逆向报告及常见开发中易触发本地端口/调试特征检查的参考端口表
NOTABLE_LOCAL_PORTS: dict[int, tuple[str, str]] = {
    7890: ("Clash / Mihomo 经典混合端口", "高关注：公开逆向报告显示单靠 TCP 7890 监听即可命中代理标签"),
    7891: ("Clash SOCKS 常见端口", "中关注：常见本地代理端口"),
    7897: ("Clash Verge / FlClash 常见端口", "中关注：常见本地代理端口"),
    1080: ("经典 SOCKS5 代理端口", "高关注：多款客户端风控清单重点排查端口"),
    1081: ("备用代理端口", "中关注：常见本地代理端口"),
    10808: ("v2ray / Xray / sing-box SOCKS 端口", "中关注：常见本地代理端口"),
    10809: ("v2ray / Xray HTTP 端口", "中关注：常见本地代理端口"),
    2080: ("sing-box / Nekoray 常见端口", "中关注：常见本地代理端口"),
    9090: ("代理控制面板 / 本地调试 API 常见端口", "低关注：常伴随代理控制器或 Prometheus"),
    9222: ("Chromium / Electron CDP 远程调试端口", "高关注：可能被归类为自动化或调试注入环境"),
    9229: ("Node.js Inspector 调试端口", "中关注：常见本地开发调试端口"),
    27042: ("Frida 默认服务端端口", "高关注：动态插桩框架默认端口"),
}

TELEMETRY_ENV_KEYS: tuple[tuple[str, str], ...] = (
    ("ANTHROPIC_BASE_URL", "自定义中转地址（注意：仅设此项并不会自动关闭官方事件上报）"),
    ("DISABLE_TELEMETRY", "Claude Code 非必要遥测关闭开关（建议设为 1）"),
    ("DO_NOT_TRACK", "通用隐私拒绝追踪环境变量（建议设为 1）"),
    ("CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC", "Claude Code 关闭非必要后台流量（建议设为 1）"),
    ("HTTP_PROXY", "全局 HTTP 代理环境变量"),
    ("HTTPS_PROXY", "全局 HTTPS 代理环境变量"),
    ("ALL_PROXY", "全局 SOCKS/混合代理环境变量"),
)

DESKTOP_APP_HINTS: tuple[str, ...] = (
    "Claude",
    "ChatGPT",
    "Cursor",
    "Antigravity",
    "Windsurf",
    "Codex",
    "HyphenBox",
    "LocalBrain",
)


PROXY_PROC_HINTS: tuple[str, ...] = (
    "clash",
    "mihomo",
    "sing-box",
    "v2ray",
    "xray",
    "proxifier",
    "surge",
    "flclash",
)

def match_port_note(port: int, proc_name: str) -> tuple[str, str] | None:
    if port in NOTABLE_LOCAL_PORTS:
        return NOTABLE_LOCAL_PORTS[port]
    low = proc_name.lower()
    for hint in PROXY_PROC_HINTS:
        if hint in low:
            return (f"本地代理相关进程 ({proc_name})", "中关注：虽未占 7890 默认端口，但进程名属于常见代理客户端")
    return None

def sha256_prefix(path: Path, length: int = 16) -> str:
    h = hashlib.sha256()
    try:
        with path.open("rb") as fh:
            for chunk in iter(lambda: fh.read(65536), b""):
                h.update(chunk)
        return h.hexdigest()[:length]
    except OSError:
        return "unreadable"


def scan_listening_ports() -> list[dict[str, Any]]:
    system = platform.system()
    results: list[dict[str, Any]] = []
    seen: set[tuple[int, str]] = set()

    try:
        if system == "Darwin":
            proc = subprocess.run(
                ["lsof", "-nP", "-iTCP", "-sTCP:LISTEN"],
                capture_output=True,
                text=True,
                timeout=10,
                check=False,
            )
            for line in proc.stdout.splitlines()[1:]:
                parts = line.split()
                if len(parts) < 9:
                    continue
                cmd_name = parts[0]
                pid = parts[1]
                endpoint = parts[-2] if parts[-1] == "(LISTEN)" else parts[-1]
                m = re.search(r":(\d+)$", endpoint)
                if not m:
                    continue
                port = int(m.group(1))
                key = (port, cmd_name)
                if key in seen:
                    continue
                seen.add(key)
                note = match_port_note(port, cmd_name)
                results.append(
                    {
                        "port": port,
                        "endpoint": endpoint,
                        "process": cmd_name,
                        "pid": pid,
                        "notable": note is not None,
                        "label": note[0] if note else "",
                        "risk_note": note[1] if note else "",
                    }
                )
        elif system == "Linux":
            proc = subprocess.run(
                ["ss", "-ltnp"],
                capture_output=True,
                text=True,
                timeout=10,
                check=False,
            )
            for line in proc.stdout.splitlines()[1:]:
                m = re.search(r":(\d+)\s", line)
                if not m:
                    continue
                port = int(m.group(1))
                pm = re.search(r'users:\(\("([^"]+)"', line)
                cmd_name = pm.group(1) if pm else "unknown"
                key = (port, cmd_name)
                if key in seen:
                    continue
                seen.add(key)
                note = match_port_note(port, cmd_name)
                results.append(
                    {
                        "port": port,
                        "endpoint": f"*:{port}",
                        "process": cmd_name,
                        "pid": "-",
                        "notable": note is not None,
                        "label": note[0] if note else "",
                        "risk_note": note[1] if note else "",
                    }
                )
        elif system == "Windows":
            proc = subprocess.run(
                ["netstat", "-ano", "-p", "TCP"],
                capture_output=True,
                text=True,
                timeout=10,
                check=False,
            )
            for line in proc.stdout.splitlines():
                if "LISTENING" not in line.upper():
                    continue
                parts = line.split()
                if len(parts) < 5:
                    continue
                endpoint, pid = parts[1], parts[4]
                m = re.search(r":(\d+)$", endpoint)
                if not m:
                    continue
                port = int(m.group(1))
                key = (port, pid)
                if key in seen:
                    continue
                seen.add(key)
                note = match_port_note(port, cmd_name)
                results.append(
                    {
                        "port": port,
                        "endpoint": endpoint,
                        "process": f"PID:{pid}",
                        "pid": pid,
                        "notable": note is not None,
                        "label": note[0] if note else "",
                        "risk_note": note[1] if note else "",
                    }
                )
    except Exception as exc:
        results.append({"error": str(exc)})

    results.sort(key=lambda item: (not item.get("notable", False), item.get("port", 99999)))
    return results


def discover_app_resource_dirs(extra_roots: list[str]) -> list[tuple[str, Path]]:
    system = platform.system()
    found: list[tuple[str, Path]] = []
    candidates: list[Path] = []

    if system == "Darwin":
        candidates.extend([Path("/Applications"), Path.home() / "Applications"])
    elif system == "Windows":
        local_app = os.environ.get("LOCALAPPDATA")
        if local_app:
            candidates.append(Path(local_app) / "Programs")
            candidates.append(Path(local_app) / "AnthropicClaude")
    else:
        candidates.extend([Path("/opt"), Path("/usr/lib")])

    for r in extra_roots:
        candidates.append(Path(r).expanduser())

    seen_paths: set[str] = set()
    for root in candidates:
        if not root.exists():
            continue
        try:
            entries = list(root.iterdir())
        except OSError:
            continue
        for entry in entries:
            name = entry.name
            if name.startswith("."):
                continue
            if not any(h.lower() in name.lower() for h in DESKTOP_APP_HINTS):
                continue
            res_dir = entry / "Contents" / "Resources" if entry.suffix == ".app" else entry / "resources"
            target = res_dir if res_dir.exists() else entry
            resolved = str(target.resolve())
            if resolved in seen_paths:
                continue
            seen_paths.add(resolved)
            found.append((name, target))
    return found


def scan_app_payloads(extra_roots: list[str], max_files_per_app: int = 8) -> list[dict[str, Any]]:
    apps = discover_app_resource_dirs(extra_roots)
    report: list[dict[str, Any]] = []
    interesting_exts = {".bin", ".wasm", ".node"}
    skip_bin_names = {"v8_context_snapshot.bin", "v8_context_snapshot.arm64.bin", "snapshot_blob.bin", "icudtl.dat"}

    for app_name, res_dir in apps:
        payloads: list[dict[str, Any]] = []
        umber_finch_hit = False
        try:
            for dirpath, dirnames, filenames in os.walk(res_dir):
                depth = len(Path(dirpath).relative_to(res_dir).parts)
                if depth > 4:
                    dirnames[:] = []
                    continue
                for fname in filenames:
                    low = fname.lower()
                    if "umber-finch" in low or "umber_finch" in low:
                        umber_finch_hit = True
                    ext = Path(fname).suffix.lower()
                    if ext not in interesting_exts:
                        continue
                    if low in skip_bin_names:
                        continue
                    fpath = Path(dirpath) / fname
                    try:
                        size = fpath.stat().st_size
                    except OSError:
                        continue
                    rel = str(fpath.relative_to(res_dir))
                    payloads.append(
                        {
                            "file": rel,
                            "ext": ext,
                            "bytes": size,
                            "sha256_16": sha256_prefix(fpath, 16),
                            "flagged_umber_finch": ("umber-finch" in low or "umber_finch" in low),
                        }
                    )
        except OSError:
            pass

        payloads.sort(key=lambda x: (not x["flagged_umber_finch"], x["ext"] != ".bin", -x["bytes"]))
        report.append(
            {
                "app": app_name,
                "resource_dir": str(res_dir),
                "umber_finch_detected": umber_finch_hit,
                "payload_count": len(payloads),
                "top_payloads": payloads[:max_files_per_app],
            }
        )
    return report


def scan_env_switches() -> list[dict[str, Any]]:
    items: list[dict[str, Any]] = []
    for key, desc in TELEMETRY_ENV_KEYS:
        val = os.environ.get(key)
        is_set = val is not None and val != ""
        redacted = ""
        if is_set:
            if "URL" in key or "PROXY" in key:
                redacted = val[:48] + ("..." if len(val) > 48 else "")
            else:
                redacted = val
        items.append({"key": key, "set": is_set, "value": redacted, "note": desc})
    return items


def print_human_report(data: dict[str, Any]) -> None:
    print("=" * 74)
    print("  黑粉科技 · 桌面 AI 客户端只读自检报告 (Read-Only Surface Audit)")
    print(f"  系统环境: {data['platform']['system']} {data['platform']['release']} ({data['platform']['machine']})")
    print("=" * 74)

    ports = data["listening_ports"]
    notable = [p for p in ports if p.get("notable")]
    print(f"\n[1/3] 本机监听 TCP 端口暴露面（共 {len(ports)} 个监听项，命中高关注特征 {len(notable)} 个）")
    if notable:
        for p in notable:
            print(f"  [!] TCP :{p['port']:<5}  进程={p['process']:<18} | {p['label']}")
            print(f"      └─ {p['risk_note']}")
    else:
        print("  [OK] 未发现 7890 / 1080 / 9222 / 27042 等高关注代理或调试监听端口。")

    others = [p for p in ports if not p.get("notable") and "port" in p][:8]
    if others:
        sample_str = ", ".join(f":{p['port']}({p['process']})" for p in others)
        print(f"  [i] 其余常规本机监听抽样: {sample_str}")

    apps = data["desktop_apps"]
    print(f"\n[2/3] 已安装桌面 AI 客户端资源目录载荷审计（共检出 {len(apps)} 款应用）")
    if not apps:
        print("  [i] 默认应用目录未检出匹配的桌面 AI 客户端（可用 --extra-dir 指定路径）。")
    for app in apps:
        tag = "[!! 发现 umber-finch]" if app["umber_finch_detected"] else "[OK 未见 umber-finch]"
        print(f"  - {app['app']:<24} {tag}  (.bin/.wasm/.node 共 {app['payload_count']} 项)")
        for item in app["top_payloads"][:3]:
            kb = item["bytes"] / 1024.0
            print(f"      • {item['file']} ({kb:.1f} KB, sha256:{item['sha256_16']}..)")

    print("\n[3/3] Shell 遥测与代理环境变量核验")
    for env in data["telemetry_env"]:
        status = f"SET={env['value']}" if env["set"] else "UNSET"
        print(f"  - {env['key']:<42} [{status}]")

    print("\n[防御建议摘要]")
    print("  1. 如日常使用本地代理或开发调试器，请知悉云端风控可能扫描本地 TCP 端口与调试特征；")
    print("  2. 使用 Claude Code CLI 如需关闭非必要遥测，请显式设置 DISABLE_TELEMETRY=1 与 DO_NOT_TRACK=1；")
    print("  3. 生产工作流务必保留多云 API 路由备份与完全离线本地模型后路，避免单账号风控导致停工。")
    print("=" * 74)


def main() -> int:
    parser = argparse.ArgumentParser(
        description="黑粉科技 · 桌面 AI 客户端只读暴露面自检脚本（零修改、零外发、零第三方依赖）"
    )
    parser.add_argument("--json", action="store_true", help="输出结构化 JSON 结果")
    parser.add_argument(
        "--extra-dir",
        action="append",
        default=[],
        help="附加要只读扫描的应用安装根目录（可重复指定）",
    )
    args = parser.parse_args()

    payload = {
        "tool": "hyphentech-desktop-telemetry-surface-audit",
        "version": "1.0.0",
        "read_only": True,
        "platform": {
            "system": platform.system(),
            "release": platform.release(),
            "machine": platform.machine(),
            "python": platform.python_version(),
        },
        "listening_ports": scan_listening_ports(),
        "desktop_apps": scan_app_payloads(args.extra_dir),
        "telemetry_env": scan_env_switches(),
    }

    if args.json:
        print(json.dumps(payload, ensure_ascii=False, indent=2))
    else:
        print_human_report(payload)
    return 0


if __name__ == "__main__":
    sys.exit(main())
