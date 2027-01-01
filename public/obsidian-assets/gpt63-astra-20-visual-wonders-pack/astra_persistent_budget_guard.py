#!/usr/bin/env python3
"""
astra_persistent_budget_guard.py — 持久模式（Persistent Mode）阶段检查点与算力预算硬熔断守卫
黑粉科技 · hyphentech.top（纯 Python 标准库，零外部依赖、零联网、零硬编码密钥）

用途：
  1. 在长时 Agent（如 Codex Persistent Mode）多轮自修循环前设置 Token 与美元硬上限；
  2. 记录每个阶段（白模/材质/渲染自检）的检查点摘要与累计消耗；
  3. 自动识别“连续报错重复 / 超过单阶段重试阈值 / 触及预算上限”，立即触发熔断防止通宵烧穿周额度。

示例：
  python3 astra_persistent_budget_guard.py --self-test
  python3 astra_persistent_budget_guard.py --budget-usd 12.0 --input-tokens 450000 --output-tokens 120000 --same-error-streak 2
"""
from __future__ import annotations

import argparse
from dataclasses import dataclass, asdict
import json
import sys
from typing import List, Optional


DEFAULT_INPUT_USD_PER_1M = 8.0
DEFAULT_OUTPUT_USD_PER_1M = 40.0


@dataclass
class CheckpointRecord:
    stage: str
    iteration: int
    input_tokens: int
    output_tokens: int
    error_signature: str = ""
    visual_ok: bool = False


@dataclass
class GuardDecision:
    action: str  # "CONTINUE" | "CHECKPOINT_SAVE" | "TRIP_BUDGET" | "TRIP_LOOP" | "COMPLETE"
    spent_usd: float
    budget_usd: float
    utilization_pct: float
    same_error_streak: int
    reason: str


def estimate_cost_usd(
    input_tokens: int,
    output_tokens: int,
    input_price_per_1m: float = DEFAULT_INPUT_USD_PER_1M,
    output_price_per_1m: float = DEFAULT_OUTPUT_USD_PER_1M,
) -> float:
    return round(
        (max(0, input_tokens) / 1_000_000.0) * input_price_per_1m
        + (max(0, output_tokens) / 1_000_000.0) * output_price_per_1m,
        4,
    )


def evaluate_guard(
    *,
    total_input_tokens: int,
    total_output_tokens: int,
    budget_usd: float,
    same_error_streak: int = 0,
    max_same_error_streak: int = 2,
    iteration: int = 1,
    checkpoint_every: int = 3,
    visual_ok: bool = False,
    input_price_per_1m: float = DEFAULT_INPUT_USD_PER_1M,
    output_price_per_1m: float = DEFAULT_OUTPUT_USD_PER_1M,
) -> GuardDecision:
    spent = estimate_cost_usd(
        total_input_tokens,
        total_output_tokens,
        input_price_per_1m=input_price_per_1m,
        output_price_per_1m=output_price_per_1m,
    )
    util = round((spent / budget_usd) * 100.0, 2) if budget_usd > 0 else 100.0

    if visual_ok:
        return GuardDecision(
            action="COMPLETE",
            spent_usd=spent,
            budget_usd=budget_usd,
            utilization_pct=util,
            same_error_streak=same_error_streak,
            reason="视觉自检已达标，保存最终快照并退出持久循环。",
        )

    if spent >= budget_usd:
        return GuardDecision(
            action="TRIP_BUDGET",
            spent_usd=spent,
            budget_usd=budget_usd,
            utilization_pct=util,
            same_error_streak=same_error_streak,
            reason=f"已触及预算硬熔断线（${spent:.2f} / ${budget_usd:.2f}），立即停止续跑防止烧穿周额度。",
        )

    if same_error_streak >= max_same_error_streak:
        return GuardDecision(
            action="TRIP_LOOP",
            spent_usd=spent,
            budget_usd=budget_usd,
            utilization_pct=util,
            same_error_streak=same_error_streak,
            reason=f"同一三维拓扑/编译报错连续重复 {same_error_streak} 次，判定死循环自修风险，强制熔断交人工接管。",
        )

    if checkpoint_every > 0 and iteration > 0 and iteration % checkpoint_every == 0:
        return GuardDecision(
            action="CHECKPOINT_SAVE",
            spent_usd=spent,
            budget_usd=budget_usd,
            utilization_pct=util,
            same_error_streak=same_error_streak,
            reason=f"抵达第 {iteration} 轮阶段检查点（已用 {util:.1f}% 预算），落盘快照后再继续。",
        )

    return GuardDecision(
        action="CONTINUE",
        spent_usd=spent,
        budget_usd=budget_usd,
        utilization_pct=util,
        same_error_streak=same_error_streak,
        reason=f"消耗正常（${spent:.2f} / ${budget_usd:.2f}，{util:.1f}%），允许进入下一轮闭环。",
    )


def simulate_session(records: List[CheckpointRecord], budget_usd: float, max_streak: int = 2) -> List[dict]:
    tot_in = 0
    tot_out = 0
    last_err = ""
    streak = 0
    trace = []
    for rec in records:
        tot_in += rec.input_tokens
        tot_out += rec.output_tokens
        if rec.error_signature:
            if rec.error_signature == last_err:
                streak += 1
            else:
                last_err = rec.error_signature
                streak = 1
        else:
            last_err = ""
            streak = 0
        dec = evaluate_guard(
            total_input_tokens=tot_in,
            total_output_tokens=tot_out,
            budget_usd=budget_usd,
            same_error_streak=streak,
            max_same_error_streak=max_streak,
            iteration=rec.iteration,
            visual_ok=rec.visual_ok,
        )
        trace.append({"stage": rec.stage, "iteration": rec.iteration, **asdict(dec)})
        if dec.action in ("TRIP_BUDGET", "TRIP_LOOP", "COMPLETE"):
            break
    return trace


def run_self_test() -> int:
    # 1. Verify pricing math ($8 in / $40 out per 1M tokens)
    c1 = estimate_cost_usd(500_000, 100_000)
    assert abs(c1 - 8.0) < 1e-6, f"Expected 8.0, got {c1}"

    # 2. Verify loop circuit-breaker trips on repeated 3D mesh error
    loop_trace = simulate_session(
        [
            CheckpointRecord("whitebox", 1, 100_000, 20_000, error_signature=""),
            CheckpointRecord("rigging", 2, 120_000, 35_000, error_signature="non_manifold_edge"),
            CheckpointRecord("rigging", 3, 140_000, 40_000, error_signature="non_manifold_edge"),
            CheckpointRecord("rigging", 4, 150_000, 45_000, error_signature="non_manifold_edge"),
        ],
        budget_usd=20.0,
        max_streak=2,
    )
    assert loop_trace[-1]["action"] == "TRIP_LOOP", loop_trace

    # 3. Verify hard budget circuit-breaker trips before runaway overnight spend
    budget_trace = simulate_session(
        [
            CheckpointRecord("scene_a", 1, 300_000, 120_000),
            CheckpointRecord("scene_b", 2, 400_000, 180_000),
        ],
        budget_usd=10.0,
    )
    assert budget_trace[-1]["action"] == "TRIP_BUDGET", budget_trace

    # 4. Verify clean completion
    ok_trace = simulate_session(
        [
            CheckpointRecord("whitebox", 1, 80_000, 20_000),
            CheckpointRecord("render_check", 2, 90_000, 25_000, visual_ok=True),
        ],
        budget_usd=10.0,
    )
    assert ok_trace[-1]["action"] == "COMPLETE", ok_trace

    print("[SELF-TEST PASS] All 4 guard scenarios verified (pricing, loop trip, budget trip, clean complete).")
    return 0


def main(argv: Optional[List[str]] = None) -> int:
    ap = argparse.ArgumentParser(description="持久模式阶段检查点与算力预算熔断守卫（纯标准库）")
    ap.add_argument("--self-test", action="store_true", help="运行内置 4 项熔断与计价自测")
    ap.add_argument("--budget-usd", type=float, default=12.0, help="本次长任务硬预算上限（美元）")
    ap.add_argument("--input-tokens", type=int, default=0, help="当前累计输入 tokens")
    ap.add_argument("--output-tokens", type=int, default=0, help="当前累计输出 tokens")
    ap.add_argument("--same-error-streak", type=int, default=0, help="同一报错连续出现次数")
    ap.add_argument("--max-streak", type=int, default=2, help="触发死循环熔断的连续重复次数阈值")
    ap.add_argument("--iteration", type=int, default=1, help="当前迭代轮次")
    ap.add_argument("--visual-ok", action="store_true", help="本轮截图视觉自检是否达标")
    args = ap.parse_args(argv)

    if args.self_test:
        return run_self_test()

    dec = evaluate_guard(
        total_input_tokens=args.input_tokens,
        total_output_tokens=args.output_tokens,
        budget_usd=args.budget_usd,
        same_error_streak=args.same_error_streak,
        max_same_error_streak=args.max_streak,
        iteration=args.iteration,
        visual_ok=args.visual_ok,
    )
    print(json.dumps(asdict(dec), ensure_ascii=False, indent=2))
    return 2 if dec.action in ("TRIP_BUDGET", "TRIP_LOOP") else 0


if __name__ == "__main__":
    sys.exit(main())
