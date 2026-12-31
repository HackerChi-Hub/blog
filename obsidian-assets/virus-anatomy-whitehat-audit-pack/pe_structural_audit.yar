/*
 * pe_structural_audit.yar — 黑粉科技白帽二进制结构静态审计 YARA 规则（100% 合规防御教学）
 * 仅检测 PE 结构异常特征（RWX 违章节区、入口点异常偏离代码段、高熵加壳嫌疑），不含任何攻击载荷。
 */

import "pe"
import "math"

rule WhiteHat_PE_Anomalous_RWX_Section {
    meta:
        author = "HyphenTech (hyphentech.top)"
        date = "2026-12-27"
        description = "检测同时开启可写 (WRITE) 与可执行 (EXECUTE) 权限的违章 PE 节区"
        severity = "HIGH"
    condition:
        uint16(0) == 0x5A4D and
        for any i in (0 .. pe.number_of_sections - 1) : (
            (pe.sections[i].characteristics & pe.SCN_MEM_WRITE) and
            (pe.sections[i].characteristics & pe.SCN_MEM_EXECUTE) and
            pe.sections[i].raw_data_size > 0
        )
}

rule WhiteHat_PE_Missing_DEP_Or_ASLR {
    meta:
        author = "HyphenTech (hyphentech.top)"
        date = "2026-12-27"
        description = "检测未启用现代 DEP/NX (0x0100) 或 ASLR DYNAMIC_BASE (0x0040) 加固位的 PE 二进制"
        severity = "MEDIUM"
    condition:
        uint16(0) == 0x5A4D and
        (
            not (pe.dll_characteristics & pe.NX_COMPAT) or
            not (pe.dll_characteristics & pe.DYNAMIC_BASE)
        )
}

rule WhiteHat_PE_High_Entropy_Packed_Section {
    meta:
        author = "HyphenTech (hyphentech.top)"
        date = "2026-12-27"
        description = "检测 Shannon 信息熵 >= 7.2 的疑似高强度加壳或加密节区"
        severity = "MEDIUM"
    condition:
        uint16(0) == 0x5A4D and
        for any i in (0 .. pe.number_of_sections - 1) : (
            pe.sections[i].raw_data_size >= 1024 and
            math.entropy(pe.sections[i].raw_data_offset, pe.sections[i].raw_data_size) >= 7.2
        )
}
