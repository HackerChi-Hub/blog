#!/usr/bin/env python3
"""
黑粉科技 · 2026 圣诞周四大 AI 新王（Kimi K3.2 Flash / 混元 Hy4.1 Flash / GLM-5.4 / OpenAI 双弹）
真实 API 话痨倍率算账工具 + 本地显存与 Engram 固定哈希表内存估算器

零第三方依赖、零硬编码路径，直接 python3 运行即可：
  python3 model_roi_and_vram_estimator.py --demo
  python3 model_roi_and_vram_estimator.py --tasks 100 --input-k 80 --output-k 6 --cache-hit 0.7 --kimi-effort max --ram-gb 64
"""
from __future__ import annotations

import argparse
from dataclasses import dataclass
from typing import List


@dataclass(frozen=True)
class ModelPricing:
    name: str
    input_usd_per_m: float
    cached_usd_per_m: float
    output_usd_per_m: float
    verbosity_mult: float
    note: str


PRICING_TABLE: List[ModelPricing] = [
    ModelPricing("Kimi K3.2 Flash (Medium 推荐)", 0.30, 0.006, 1.20, 1.15, "手调中档思考避开话痨税，缓存 98% 折扣"),
    ModelPricing("Kimi K3.2 Flash (Max 默认陷阱)", 0.30, 0.006, 1.20, 3.40, "AA 实测平均狂吐 277K Token，真实账单反弹至 Pro 41%"),
    ModelPricing("Kimi K3.1 Pro (3T 旗舰基准)", 2.50, 0.50, 10.00, 1.00, "作为参考对照（纸面单价约 K3.2 Flash 8 倍）"),
    ModelPricing("GLM-5.4 (Z.ai Loop 官方 API)", 1.40, 0.26, 4.40, 0.90, "Loop 隐式深度使显式输出缩 10-14%，复杂任务防马拉松思考"),
    ModelPricing("混元 Hy4.1 Flash (参考办公口径)", 0.20, 0.04, 0.80, 1.00, "官方 WorkIndex 2.0 单办公任务约 $0.05（较 DS-V4.1 Flash 省 ~7x）"),
]


@dataclass(frozen=True)
class WeightProfile:
    model: str
    quant: str
    backbone_gb: float
    fixed_engram_gb: float
    kv_overhead_gb: float
    source: str

    @property
    def total_gb(self) -> float:
        return round(self.backbone_gb + self.fixed_engram_gb + self.kv_overhead_gb, 2)


LOCAL_WEIGHTS: List[WeightProfile] = [
    WeightProfile("混元 Hy4.1 Flash", "GGUF IQ2_CH (2-bit)", 62.74, 63.36, 8.0, "AngelSlim/Hy4.1-flash-GGUF"),
    WeightProfile("混元 Hy4.1 Flash", "GGUF Q3_K (3-bit)", 92.01, 63.36, 10.0, "AngelSlim/Hy4.1-flash-GGUF"),
    WeightProfile("混元 Hy4.1 Flash", "GGUF Q4_K_M (4-bit)", 104.99, 63.36, 12.0, "AngelSlim/Hy4.1-flash-GGUF"),
    WeightProfile("混元 Hy4.1 Flash", "官方 INT4", 152.03, 63.36, 14.0, "tencent/Hy4.1-flash-INT4 (215.39 GB)"),
    WeightProfile("混元 Hy4.1 Flash", "官方 BF16", 377.17, 63.36, 24.0, "tencent/Hy4.1-flash (440.53 GB)"),
    WeightProfile("智谱 GLM-5.4", "官方完整权重 (292分片)", 780.24, 0.00, 48.0, "zai-org/GLM-5.4 (780.24 GB)"),
]


def calc_api_cost(m: ModelPricing, tasks: int, input_k: float, output_k: float, cache_hit: float) -> float:
    in_m = (input_k / 1000.0) * tasks
    out_m = (output_k / 1000.0) * tasks * m.verbosity_mult
    cost_in = in_m * ((1.0 - cache_hit) * m.input_usd_per_m + cache_hit * m.cached_usd_per_m)
    cost_out = out_m * m.output_usd_per_m
    return cost_in + cost_out


def run_report(tasks: int, input_k: float, output_k: float, cache_hit: float, ram_gb: float, rmb_rate: float) -> None:
    print("=" * 84)
    print("黑粉科技 · 圣诞周四大 AI 新王真实账单与本地显存自测器（2026-12-26 一手实测口径）")
    print("=" * 84)
    print(f"测试工况：{tasks} 次任务 | 单次输入 {input_k:.1f}K Token（缓存命中 {cache_hit*100:.0f}%）| 基准输出 {output_k:.1f}K Token\n")
    print(f"{'模型与档位':<34} {'实际输出/次':>10} {'总费用(USD)':>12} {'折合人民币':>10}  说明")
    print("-" * 84)
    for m in PRICING_TABLE:
        usd = calc_api_cost(m, tasks, input_k, output_k, cache_hit)
        rmb = usd * rmb_rate
        eff_out = output_k * m.verbosity_mult
        print(f"{m.name:<32} {eff_out:>8.1f}K  ${usd:>10.2f}  ¥{rmb:>8.2f}  {m.note}")

    print("\n" + "=" * 84)
    print(f"本地显存 / 统一内存可行性评估（你的机器可用内存：{ram_gb:.0f} GB）")
    print("=" * 84)
    print(f"{'模型':<18} {'量化版本':<24} {'主干':>8} {'Engram锁死':>10} {'含KV总需':>9}  结论")
    print("-" * 84)
    for w in LOCAL_WEIGHTS:
        verdict = "✅ 可本地流畅部署" if ram_gb >= w.total_gb else (
            "⚠️ 临界（需极限压上下文/多机）" if ram_gb >= w.total_gb * 0.88 else f"❌ 缺口 {w.total_gb - ram_gb:.1f} GB"
        )
        print(f"{w.model:<16} {w.quant:<22} {w.backbone_gb:>6.2f}GB {w.fixed_engram_gb:>8.2f}GB {w.total_gb:>7.2f}GB  {verdict}")
    print("\n提示：OpenAI GPT-Ada (Voyager) 与 GPT-6.2 Cyber (Daybreak Red) 仅限企业邀请与 FIDO2 硬件密钥接入，不开放公开 API 与本地权重。")


def main() -> None:
    ap = argparse.ArgumentParser(description="2026 圣诞周四大 AI 新王真实成本与显存自测器")
    ap.add_argument("--demo", action="store_true", help="运行默认典型 Agent 工况演示（100次长上下文任务 / 64GB 本机）")
    ap.add_argument("--tasks", type=int, default=100, help="任务总数（默认 100）")
    ap.add_argument("--input-k", type=float, default=80.0, help="单次输入千 Token 数（默认 80K）")
    ap.add_argument("--output-k", type=float, default=6.0, help="基准单次输出千 Token 数（默认 6K）")
    ap.add_argument("--cache-hit", type=float, default=0.70, help="前缀缓存命中率 0~1（默认 0.70）")
    ap.add_argument("--ram-gb", type=float, default=64.0, help="本机显存或 Mac 统一内存 GB（默认 64）")
    ap.add_argument("--rmb-rate", type=float, default=7.25, help="美元兑人民币参考汇率（默认 7.25）")
    args = ap.parse_args()
    run_report(args.tasks, args.input_k, args.output_k, max(0.0, min(1.0, args.cache_hit)), args.ram_gb, args.rmb_rate)


if __name__ == "__main__":
    main()
