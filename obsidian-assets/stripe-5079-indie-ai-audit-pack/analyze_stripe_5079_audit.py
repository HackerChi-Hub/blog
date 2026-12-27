#!/usr/bin/env python3
"""
HyphenTech (hyphentech.top) — 5,079 Stripe-Verified Indie AI Revenue & Net-Profit Auditor
Zero third-party dependencies (Python 3.9+).

Examples:
    python3 analyze_stripe_5079_audit.py
    python3 analyze_stripe_5079_audit.py --mrr 169 --api-cost 90 --saas-cost 60 --stripe-fee-pct 3.2
"""
from __future__ import annotations

import argparse
import json
from pathlib import Path


def load_dataset() -> dict:
    here = Path(__file__).resolve().parent / "stripe_5079_audit_dataset.json"
    if here.is_file():
        return json.loads(here.read_text(encoding="utf-8"))
    return {
        "scope_A_oriensx_march_2026_5079_stripe": {
            "sample_size": 5079,
            "overall_median_monthly_usd": 169,
            "ai_category_count": 1245,
            "ai_median_monthly_usd": 156,
            "category_medians_usd": {"Marketplaces": 1170, "Sales": 711, "E-commerce": 599, "Overall": 169, "AI": 156},
        },
        "scope_B2_bigideasdb_nov_2026_paying_only": {
            "median_mrr_usd": 140,
            "mean_mrr_usd": 4031,
            "b2b_median_mrr_usd": 184,
            "b2c_median_mrr_usd": 94,
            "under_100_mrr_share_pct": 44.8,
        },
        "scope_C_forensic_blind_spots": [
            "1. +/-30% API drift vs native Stripe.",
            "2. 30-day cash (annual/LTD spikes) != recurring MRR.",
            "3. Marketplace GMV distortion (Gumroad + easytools = 60.2% in Aug 2026 snapshot).",
            "4. Gross cash != post-API net profit (margins & team sizes are self-reported).",
        ],
    }


def simulate_unit_economics(mrr: float, api_cost: float, saas_cost: float, fee_pct: float) -> None:
    stripe_fee = mrr * (fee_pct / 100.0)
    net = mrr - stripe_fee - api_cost - saas_cost
    margin = (net / mrr * 100.0) if mrr > 0 else 0.0
    verdict = "POSITIVE CASH FLOW" if net > 0 else "NEGATIVE CASH FLOW (BADGE HIDES LOSS)"
    print("\n[Indie AI Post-API Unit Economics Check]")
    print(f"  Verified Gross MRR : ${mrr:,.2f}/mo")
    print(f"  Payment Fee ({fee_pct:.1f}%) : -${stripe_fee:,.2f}/mo")
    print(f"  Cloud LLM API Burn : -${api_cost:,.2f}/mo")
    print(f"  Infra / SaaS Bills : -${saas_cost:,.2f}/mo")
    print(f"  ----------------------------------------")
    print(f"  Estimated Net Cash : ${net:,.2f}/mo ({margin:.1f}% real margin) -> {verdict}")


def main() -> None:
    ap = argparse.ArgumentParser(description="5,079 Stripe Receipts Indie AI Audit & Net-Margin Simulator")
    ap.add_argument("--mrr", type=float, default=156.0, help="Monthly gross MRR in USD (default: AI median $156)")
    ap.add_argument("--api-cost", type=float, default=85.0, help="Monthly cloud LLM API spend in USD (default: $85)")
    ap.add_argument("--saas-cost", type=float, default=75.0, help="Monthly hosting/SaaS/tooling spend in USD (default: $75)")
    ap.add_argument("--stripe-fee-pct", type=float, default=3.2, help="Effective Stripe + FX fee %% (default: 3.2)")
    args = ap.parse_args()

    data = load_dataset()
    a = data["scope_A_oriensx_march_2026_5079_stripe"]
    b2 = data["scope_B2_bigideasdb_nov_2026_paying_only"]

    print("=" * 72)
    print(" HyphenTech Audit — 5,079 Stripe-Verified Startups & Indie AI Reality")
    print("=" * 72)
    print(f"  All 5,079 Median Monthly Rev : ${a['overall_median_monthly_usd']}/mo")
    print(f"  AI (n={a['ai_category_count']}) Median Monthly  : ${a['ai_median_monthly_usd']}/mo (BELOW overall median)")
    print(f"  Paying-Only Skew (BigIdeasDB): Median ${b2['median_mrr_usd']} vs Mean ${b2['mean_mrr_usd']} (~29x skew)")
    print(f"  B2B vs B2C Paying Median     : B2B ${b2['b2b_median_mrr_usd']} vs B2C ${b2['b2c_median_mrr_usd']} (nearly 2x)")
    print(f"  Paying Apps Earning < $100   : {b2['under_100_mrr_share_pct']}%")
    print("\n[4-Point Forensic Blind Spot Checklist]")
    for item in data["scope_C_forensic_blind_spots"]:
        print(f"  - {item}")

    simulate_unit_economics(args.mrr, args.api_cost, args.saas_cost, args.stripe_fee_pct)
    print("=" * 72)


if __name__ == "__main__":
    main()
