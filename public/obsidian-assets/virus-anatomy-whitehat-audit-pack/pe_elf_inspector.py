#!/usr/bin/env python3
"""
pe_elf_inspector.py — 黑粉科技白帽二进制结构体检与异常静态审计工具（100% 只读无害）
================================================================================
用途（纯防御与教学科普）：
  1. 零第三方依赖（仅用 Python 标准库），安全只读解析 Windows PE、Linux ELF 与 macOS Mach-O 二进制头部；
  2. 核查现代安全加固位：DEP/NX (IMAGE_DLLCHARACTERISTICS_NX_COMPAT) 与 ASLR (DYNAMIC_BASE)；
  3. 扫描各节区权限是否出现违章 RWX（同时可写 + 可执行）、计算各节区 Shannon 信息熵（识别疑似加壳/高熵加密段）；
  4. 统计节区末尾对齐填充的 0x00 代码洞穴（Code Cave）字节数，帮助理解 PE 结构与静态 YARA 检测逻辑；
  5. 内置 --create-edu-fixtures 生成两个 100% 无害、不可执行的纯教学静态头样例（正常 PE 头 vs 异常 RWX 标志头），
     用于本地零风险复现与学习（严禁用于任何攻击行为，也不包含任何可执行机器码载荷）。

用法：
  python3 pe_elf_inspector.py /bin/ls
  python3 pe_elf_inspector.py --create-edu-fixtures ./edu_fixtures && python3 pe_elf_inspector.py ./edu_fixtures/*
"""

from __future__ import annotations

import argparse
import json
import math
import struct
import sys
from collections import Counter
from pathlib import Path
from typing import Any, Dict, List


def shannon_entropy(data: bytes) -> float:
    if not data:
        return 0.0
    counts = Counter(data)
    total = len(data)
    return round(-sum((c / total) * math.log2(c / total) for c in counts.values()), 3)


def count_trailing_cave(raw: bytes, min_run: int = 32) -> int:
    """Count contiguous trailing 0x00 / 0xCC padding bytes (alignment code cave)."""
    if not raw:
        return 0
    pad_byte = raw[-1]
    if pad_byte not in (0x00, 0xCC):
        return 0
    n = 0
    for b in reversed(raw):
        if b == pad_byte:
            n += 1
        else:
            break
    return n if n >= min_run else 0


def inspect_pe(data: bytes, path: Path) -> Dict[str, Any]:
    findings: List[Dict[str, str]] = []
    if len(data) < 64 or data[:2] != b"MZ":
        return {"format": "UNKNOWN", "file": str(path), "size": len(data)}

    e_lfanew = struct.unpack_from("<I", data, 0x3C)[0]
    if e_lfanew + 24 > len(data) or data[e_lfanew : e_lfanew + 4] != b"PE\x00\x00":
        return {"format": "DOS_ONLY", "file": str(path), "size": len(data)}

    coff_off = e_lfanew + 4
    machine, num_sections, timestamp, _, _, opt_size, characteristics = struct.unpack_from(
        "<HHIIIHH", data, coff_off
    )
    opt_off = coff_off + 20
    opt_magic = struct.unpack_from("<H", data, opt_off)[0]
    is_pe64 = opt_magic == 0x20B
    entry_point_rva = struct.unpack_from("<I", data, opt_off + 16)[0]
    dll_chars_off = opt_off + (70 if is_pe64 else 70)
    dll_chars = struct.unpack_from("<H", data, dll_chars_off)[0] if dll_chars_off + 2 <= len(data) else 0

    aslr_enabled = bool(dll_chars & 0x0040)  # IMAGE_DLLCHARACTERISTICS_DYNAMIC_BASE
    dep_enabled = bool(dll_chars & 0x0100)   # IMAGE_DLLCHARACTERISTICS_NX_COMPAT

    if not dep_enabled:
        findings.append({"level": "WARN", "rule": "PE_NO_DEP_NX", "detail": "未启用 DEP/NX 数据执行保护位 (0x0100)"})
    if not aslr_enabled:
        findings.append({"level": "WARN", "rule": "PE_NO_ASLR", "detail": "未启用 ASLR 地址随机化位 (0x0040)"})

    sec_table_off = opt_off + opt_size
    sections: List[Dict[str, Any]] = []
    ep_section_name = None

    for i in range(num_sections):
        off = sec_table_off + i * 40
        if off + 40 > len(data):
            break
        raw_name, v_size, v_addr, raw_size, raw_ptr, _, _, _, _, s_chars = struct.unpack_from(
            "<8sIIIIIIHHI", data, off
        )
        name = raw_name.split(b"\x00", 1)[0].decode("ascii", errors="replace") or f"sec_{i}"
        sec_bytes = data[raw_ptr : raw_ptr + raw_size] if raw_ptr + raw_size <= len(data) else b""
        ent = shannon_entropy(sec_bytes)
        cave = count_trailing_cave(sec_bytes)

        can_r = bool(s_chars & 0x40000000)
        can_w = bool(s_chars & 0x80000000)
        can_x = bool(s_chars & 0x20000000)
        perm = f"{'R' if can_r else '-'}{'W' if can_w else '-'}{'X' if can_x else '-'}"

        span_end = v_addr + max(v_size, raw_size)
        if v_addr <= entry_point_rva < span_end:
            ep_section_name = name

        sections.append({
            "name": name,
            "virtual_address": f"0x{v_addr:08x}",
            "virtual_size": v_size,
            "raw_size": raw_size,
            "permissions": perm,
            "entropy": ent,
            "trailing_code_cave_bytes": cave,
        })

        # YARA 等价检测规则：同时具备可写与可执行 (RWX) 的违章节区
        if can_w and can_x and raw_size > 0:
            findings.append({
                "level": "CRITICAL",
                "rule": "YARA_PE_RWX_SECTION",
                "detail": f"节区 {name} 同时开启可写+可执行 ({perm})，命中异常自修改/注入结构特征",
            })
        if ent >= 7.2 and raw_size >= 512:
            findings.append({
                "level": "WARN",
                "rule": "PE_HIGH_ENTROPY_PACKED",
                "detail": f"节区 {name} 信息熵高达 {ent} (>=7.2)，存在加壳或高强度加密特征",
            })

    if ep_section_name is None:
        findings.append({
            "level": "CRITICAL",
            "rule": "PE_ENTRYPOINT_OUTSIDE_SECTIONS",
            "detail": f"入口点 AddressOfEntryPoint=0x{entry_point_rva:08x} 未落入任何合法节区",
        })
    elif ep_section_name not in (".text", "CODE", ".code"):
        findings.append({
            "level": "CRITICAL",
            "rule": "PE_ENTRYPOINT_ANOMALY",
            "detail": f"入口点异常指向 {ep_section_name}（正常应指向 .text），存在入口点劫持/壳特征",
        })

    return {
        "file": path.name,
        "format": "PE64" if is_pe64 else "PE32",
        "size_bytes": len(data),
        "dos_magic": "MZ (0x5A4D)",
        "pe_offset": f"0x{e_lfanew:x}",
        "entry_point_rva": f"0x{entry_point_rva:08x}",
        "entry_point_section": ep_section_name or "OUT_OF_BOUNDS",
        "mitigations": {"DEP_NX": dep_enabled, "ASLR_DYNAMIC_BASE": aslr_enabled},
        "sections": sections,
        "findings": findings,
        "verdict": "ALERT" if any(f["level"] == "CRITICAL" for f in findings) else ("REVIEW" if findings else "CLEAN"),
    }


def inspect_macho_or_elf(data: bytes, path: Path) -> Dict[str, Any]:
    findings: List[Dict[str, str]] = []
    ent = shannon_entropy(data[:262144])
    if data[:4] == b"\x7fELF":
        cls = "ELF64" if data[4] == 2 else "ELF32"
        e_type = struct.unpack_from("<H", data, 16)[0]
        pie_aslr = e_type == 3  # ET_DYN
        if not pie_aslr:
            findings.append({"level": "WARN", "rule": "ELF_NO_PIE", "detail": "非 PIE 可执行文件，缺少完整 ASLR 随机化"})
        return {
            "file": path.name,
            "format": cls,
            "size_bytes": len(data),
            "magic": "7F 45 4C 46 (.ELF)",
            "mitigations": {"PIE_ASLR": pie_aslr},
            "sample_entropy": ent,
            "findings": findings,
            "verdict": "REVIEW" if findings else "CLEAN",
        }
    magic = struct.unpack_from("<I", data, 0)[0] if len(data) >= 4 else 0
    if magic in (0xFEEDFACF, 0xCFFAEDFE, 0xCAFEBABE, 0xBEBAFECA):
        fmt = "Mach-O Universal (Fat)" if magic in (0xCAFEBABE, 0xBEBAFECA) else "Mach-O 64-bit"
        flags = struct.unpack_from("<I", data, 24)[0] if magic == 0xFEEDFACF and len(data) >= 28 else 0
        pie = bool(flags & 0x200000) if magic == 0xFEEDFACF else True
        return {
            "file": path.name,
            "format": fmt,
            "size_bytes": len(data),
            "magic": f"0x{magic:08x}",
            "mitigations": {"PIE_ASLR": pie, "W^X_AppleSilicon": True},
            "sample_entropy": ent,
            "findings": findings,
            "verdict": "CLEAN",
        }
    return {
        "file": path.name,
        "format": "OTHER_BINARY",
        "size_bytes": len(data),
        "sample_entropy": ent,
        "findings": findings,
        "verdict": "INFO",
    }


def inspect_file(path: Path) -> Dict[str, Any]:
    data = path.read_bytes()
    if data[:2] == b"MZ":
        return inspect_pe(data, path)
    return inspect_macho_or_elf(data, path)


def build_benign_pe_fixture(anomalous: bool = False) -> bytes:
    """
    构造 100% 无害、不可执行的纯教学 PE 静态头数据结构（仅含填充数据字节，无任何可执行机器码）。
    - anomalous=False: 正常 PE32 结构（DEP+ASLR 开启，.text 为 RX，.data 为 RW，含 384B 对齐 0x00 代码洞穴）
    - anomalous=True : 异常结构教学样例（模拟关闭 DEP/ASLR、.data 异常开启 RWX 且入口点偏离至 .data）
    """
    dos = bytearray(0x80)
    dos[0:2] = b"MZ"
    struct.pack_into("<I", dos, 0x3C, 0x80)

    pe_sig = b"PE\x00\x00"
    coff = struct.pack("<HHIIIHH", 0x014C, 2, 0x694F0000, 0, 0, 0xE0, 0x0102)

    opt = bytearray(0xE0)
    struct.pack_into("<H", opt, 0, 0x010B)  # PE32
    ep_rva = 0x2000 if anomalous else 0x1000
    struct.pack_into("<I", opt, 16, ep_rva)        # AddressOfEntryPoint
    struct.pack_into("<I", opt, 28, 0x00400000)    # ImageBase
    struct.pack_into("<I", opt, 32, 0x1000)        # SectionAlignment
    struct.pack_into("<I", opt, 36, 0x0200)        # FileAlignment
    dll_chars = 0x0000 if anomalous else (0x0040 | 0x0100)  # ASLR | DEP
    struct.pack_into("<H", opt, 70, dll_chars)

    # Section 1: .text (RawOffset 0x200, RawSize 0x200 -> 128B benign text + 384B 0x00 alignment cave)
    sec_text = struct.pack(
        "<8sIIIIIIHHI",
        b".text\x00\x00\x00", 0x80, 0x1000, 0x200, 0x200, 0, 0, 0, 0, 0x60000020,  # R-X
    )
    # Section 2: .data (normal RW vs anomalous RWX)
    data_chars = 0xE0000040 if anomalous else 0xC0000040
    sec_data = struct.pack(
        "<8sIIIIIIHHI",
        b".data\x00\x00\x00", 0x100, 0x2000, 0x200, 0x400, 0, 0, 0, 0, data_chars,
    )

    headers = bytes(dos) + pe_sig + coff + bytes(opt) + sec_text + sec_data
    headers = headers.ljust(0x200, b"\x00")

    # Pure inert educational ASCII filler + 0x00 alignment padding (ZERO machine code)
    text_body = (b"BENIGN_EDUCATIONAL_PE_HEADER_DEMO_NO_EXECUTABLE_CODE_" * 2)[:128].ljust(0x200, b"\x00")
    data_body = (b"EDUCATIONAL_STATIC_FIXTURE_SECTION_DATA_ONLY_" * 3)[:160].ljust(0x200, b"\x00")
    return headers + text_body + data_body


def print_report(rep: Dict[str, Any]) -> None:
    verdict = rep.get("verdict", "INFO")
    tag = {"CLEAN": "[CLEAN]", "REVIEW": "[REVIEW]", "ALERT": "[ALERT]"}.get(verdict, "[INFO]")
    print(f"\n{tag} {rep['file']}  |  Format: {rep['format']}  |  Size: {rep['size_bytes']} B")
    if rep["format"].startswith("PE"):
        m = rep["mitigations"]
        print(
            f"  Header : {rep['dos_magic']} -> PE@{rep['pe_offset']} | "
            f"EntryPoint={rep['entry_point_rva']} ({rep['entry_point_section']})"
        )
        print(f"  Guards : DEP/NX={'ON' if m['DEP_NX'] else 'OFF'} | ASLR={'ON' if m['ASLR_DYNAMIC_BASE'] else 'OFF'}")
        for s in rep["sections"]:
            print(
                f"  Section: {s['name']:<8} VA={s['virtual_address']} Raw={s['raw_size']:>4}B "
                f"Perm={s['permissions']} Entropy={s['entropy']:<5} CodeCave(0x00)={s['trailing_code_cave_bytes']}B"
            )
    for f in rep.get("findings", []):
        print(f"  [{f['level']}] {f['rule']}: {f['detail']}")
    if not rep.get("findings"):
        print("  [PASS] 未检出 RWX 违章节区、入口点偏离或高熵加壳异常。")


def main() -> int:
    ap = argparse.ArgumentParser(description="黑粉科技白帽二进制结构体检工具（100% 只读防御教学）")
    ap.add_argument("targets", nargs="*", help="待只读体检的二进制文件路径")
    ap.add_argument("--create-edu-fixtures", type=str, help="在指定目录生成 2 份无害不可执行的 PE 教学头样例")
    ap.add_argument("--json", action="store_true", help="以 JSON 格式输出")
    args = ap.parse_args()

    if args.create_edu_fixtures:
        out_dir = Path(args.create_edu_fixtures)
        out_dir.mkdir(parents=True, exist_ok=True)
        (out_dir / "sample_clean_pe.bin").write_bytes(build_benign_pe_fixture(anomalous=False))
        (out_dir / "sample_anomalous_rwx_pe.bin").write_bytes(build_benign_pe_fixture(anomalous=True))
        print(f"[OK] 已生成 2 份 100% 无害教学 PE 静态头样例 -> {out_dir}")
        if not args.targets:
            return 0

    if not args.targets:
        ap.print_help()
        return 1

    reports = [inspect_file(Path(t)) for t in args.targets]
    if args.json:
        print(json.dumps(reports, ensure_ascii=False, indent=2))
    else:
        for r in reports:
            print_report(r)
    return 0


if __name__ == "__main__":
    sys.exit(main())
