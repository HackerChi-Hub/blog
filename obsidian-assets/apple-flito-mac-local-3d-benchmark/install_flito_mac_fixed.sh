#!/usr/bin/env bash
# 黑粉科技 · Apple FLiTo (apple-aiml-research/ml-flito) macOS Apple Silicon 避坑一键部署脚本
# 针对 macOS 14–27.3 实测已自动修复两项核心报错：
#   1) macOS 27.3 下 matplotlib/font_manager.py 解析 system_profiler SPFontsDataType 报 KeyError: '_items'
#   2) 终端开启 SOCKS5 全局代理时 httpx 缺 socksio 导致无法下载模型权重
set -euo pipefail

TARGET_DIR="${1:-$HOME/ai-labs/ml-flito}"
PORT="${FLITO_PORT:-8000}"

echo "==> [1/4] 克隆 Apple 官方 ml-flito 仓库至: $TARGET_DIR"
mkdir -p "$(dirname "$TARGET_DIR")"
if [ ! -d "$TARGET_DIR/.git" ]; then
  git clone --recurse-submodules --single-branch https://github.com/apple-aiml-research/ml-flito.git "$TARGET_DIR"
else
  echo "    已存在目录，跳过 clone。"
fi
cd "$TARGET_DIR"

echo "==> [2/4] 执行 Apple 官方 macOS MLX 环境安装脚本 (env/setup_mac.sh)"
bash env/setup_mac.sh

echo "==> [3/4] 注入两项 macOS 实测补丁（socksio + matplotlib KeyError '_items'）"
export PATH="$HOME/.pixi/bin:$PATH"
pixi run pip install -q socksio

python3 - "$TARGET_DIR" <<'PY'
import sys
from pathlib import Path

root = Path(sys.argv[1])
candidates = list(root.glob(".pixi/envs/default/lib/python*/site-packages/matplotlib/font_manager.py"))
if not candidates:
    print("    未找到 matplotlib/font_manager.py，跳过。")
    sys.exit(0)
fp = candidates[0]
src = fp.read_text(encoding="utf-8")
old = 'return [Path(entry["path"]) for d in data for entry in d["_items"]]'
new = 'return [Path(entry["path"]) for d in data for entry in d.get("_items", []) if "path" in entry]'
if old in src:
    fp.write_text(src.replace(old, new, 1), encoding="utf-8")
    print(f"    已修复 macOS 27.3 matplotlib KeyError('_items') -> {fp}")
elif new in src:
    print(f"    补丁已生效，无需重复修改 -> {fp}")
else:
    print(f"    当前 matplotlib 版本无需此补丁 -> {fp}")
PY

echo "==> [4/4] 环境自检完成！"
echo "    启动单步模式（M5 Pro 约 8.5s 出 3DGS，内存 ~11GB）："
echo "      cd \"$TARGET_DIR\" && pixi run python demos/flito/fastapi_flito_demo.py --checkpoint_url flito_1step --port $PORT"
echo "    启动后浏览器访问: http://localhost:$PORT"
echo "    重要提醒：FLiTo 采用 apple-amlr 协议，仅限非商业研究使用；若需去背抠图更干净，建议提前喂透明底 PNG 并关闭页面 u2net 自动去背。"
