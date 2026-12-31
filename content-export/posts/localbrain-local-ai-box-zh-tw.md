---
title: "LocalBrain：Mac、Windows、Linux 的本機 AI 工作台"
slug: localbrain-local-ai-box-zh-tw
status: published
lang: zh-TW
translation_of: localbrain-local-ai-box
date: 2026-09-28
updated: 2027-01-01
summary: "LocalBrain Mac 2.7.7（Windows / Linux 同步維持 2.7.6）正式於 Apple Silicon（M1–M5 · macOS 15+）接入受管自包含 OXIL 0.3.13 + libmlx 0.33.0 Direct Metal 4 極速推論引擎：① 支援 TQ4 1M 超長上下文、HYPIC NVMe 增量前綴拼接與 HYPREX 唯讀 MoE 專家分層，設定頁提供 OXIL 執行參數設定；② 首頁支援對已裝 Qwen4 / Mistral 5 / Muse-Glimmer / Gemma 4 / Inkling 2 零拷貝一鍵「OXIL 極速啟動」（M5 Pro 64 GB 實測復用 Qwen4-35B-A3B-oQ4e-mtp 冷啟動 15.70 s、常駐 21.76 GiB、中文產生 70.6–73.65 tok/s、次輪前綴首字 172.4 ms）；③ 精選目錄新增 Swift-Qwen4 MLX 4bit、Qwen4 oQ2.5e-mtp、NemoChonk 95B OXIL FITQ-MTP 與 Mistral 5 OXIL Lite 四款榜單旗艦包，並延續 2.7.6 扁平梯度框架與四套四字主題。"
categories:
  - 資源分享
tags:
  - 工具
  - 開發
cover: https://hyphentech.top/obsidian-assets/localbrain-local-ai-box/cover-7a52f6d721.jpg
legacy_paths: []
---

## 2.7.7（Apple Silicon Mac 專屬更新；Windows / Linux 維持 2.7.6）· 接入自包含 OXIL 0.3.13 Direct Metal 4 極速推論引擎、零拷貝一鍵加速與 4 款 OXIL 榜單旗艦模型

- **Apple Silicon（M1–M5 · macOS 15+）受管自包含 `OXIL 0.3.13 + libmlx 0.33.0` 極速引擎**：
  - **獨立配套零衝突部署**：內建自動下載校驗 `oxil-v0.3.13-macos-arm64.tar.gz` 與獨立配套 `mlx_metal 0.33.0` 動態函式庫（透過私有 `DYLD_LIBRARY_PATH` 隔離，不干擾系統 Homebrew 或現有 MLX 虛擬環境），自動開啟 Direct Metal 4 與 M5 NAX 硬體矩陣加速，並同步支援 `TQ4` 1M 上下文 KV 量化、`HYPIC` NVMe 增量前綴快取拼接與 `HYPREX` 唯讀 MoE 專家分層（可於 **設定 → OXIL 執行參數** 按需調整）。
  - **零拷貝一鍵「OXIL 極速啟動」**：無需重新下載或搬運權重，首頁自動辨識已安裝的 `Qwen4 / Mistral 5 / Muse-Glimmer / Gemma 4 / Inkling 2` 等相容 MLX/GGUF 模型並顯示 **「OXIL 極速啟動」** 按鈕，直接掛載同一份本機目錄高速推論。
  - **M5 Pro 64 GB 實機實測（直接復用已裝 `mlx-community/Qwen4-35B-A3B-oQ4e-mtp`）**：冷載入含 Metal 著色器預熱 **`15.70 s`**，實體記憶體常駐 **`21.76 GiB`**（`PLE mmap` 卸載 + `TQ4` 1M 上下文 + 按需視覺載入），原生 `MTP k=1` 中文解碼 **`70.6–73.65 tok/s`**（`77.8%` 接受率），多輪對話命中 `HYPIC` 前綴快取首字延遲 **`172.4 ms`**。
- **精選模型目錄新增 4 款 OXIL 榜單旗艦包**：
  - **低思考開銷快響版**：[查看模型權重與用法：ukisai/Swift-Qwen4-35B-A3B-MLX-4bit](https://huggingface.co/ukisai/Swift-Qwen4-35B-A3B-MLX-4bit)（`33.88 GB` 下載、`~21.3 GiB` 常駐，自動跳過冗餘 GGUF 視覺附件）。
  - **24 GB 記憶體甜心檔**：[查看模型權重與用法：mlx-community/Qwen4-35B-A3B-oQ2.5e-mtp](https://huggingface.co/mlx-community/Qwen4-35B-A3B-oQ2.5e-mtp)（`27.85 GB` 下載、`~14.5 GiB` 常駐，兼顧 35B 旗艦能力與輕記憶體佔用）。
  - **95B 超大 MoE 專屬 FITQ-MTP 包**：[查看模型權重與用法：oxil-engine/NemoChonk-Nano-95B-A7B-OXIL-Q2.5-FITQ-MTP](https://huggingface.co/oxil-engine/NemoChonk-Nano-95B-A7B-OXIL-Q2.5-FITQ-MTP)（`37.57 GB` 含 `Q3-MTP` `47.43 GB` 檔位，面向 48–64 GB Mac 跑 95B 參數模型）。
  - **輕量原生 OXIL 包**：[查看模型權重與用法：oxil-engine/Mistral-5-OXIL-Lite](https://huggingface.co/oxil-engine/Mistral-5-OXIL-Lite)（`27.95 GB`，原生適配 OXIL 推論管線）。

目前最新三平台正式安裝包與校驗值（Apple Silicon Mac 已升至 `2.7.7` 並通過 `codesign --strict` 與 `/health` 本機覆蓋安裝驗收；Windows x64 與 Linux amd64 因 OXIL 屬 Apple Silicon 專屬能力繼續沿用 `2.7.6` 正式包，應用程式內更新清單 `latest-darwin-aarch64.json` 指向 `2.7.7`、`latest-windows-x86_64.json` 與 `latest-linux-x86_64.json` 維持 `2.7.6`）：

- **Apple Silicon Mac（`LocalBrain_2.7.7_aarch64.dmg`）**：`82,024,253` 位元組（本機簽章，未經 Apple 公證），SHA-256：`666db7059ba0ef9b8a3da2cfee2fa930d0199290b987e08e28996d8195247318`
- **Windows x64（`LocalBrain_2.7.6_x64-setup.exe`）**：`45,321,453` 位元組（未使用 Authenticode 簽章），SHA-256：`a0a873c6b435538203976c5f4fac37c3d6db01240ca06d733a8210f425804173`
- **Linux Debian amd64（`LocalBrain_2.7.6_amd64.deb`）**：`125,241,562` 位元組，SHA-256：`58c8a5f7d00584809e9ed354463e21db6751a5f7224e9b990a69a6de96206ae2`
- **Linux AppImage amd64（`LocalBrain_2.7.6_amd64.AppImage`）**：`198,060,536` 位元組，SHA-256：`589952b4bcd773e8ed6104e7c0c348d68727ba70adbbc7bdf1cadef591d10c7b`

[下載安裝包：方寸智匣 LocalBrain Mac 2.7.7（Apple Silicon DMG）](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.7.7/LocalBrain_2.7.7_aarch64.dmg) · [下載安裝包：方寸智匣 LocalBrain Windows x64 2.7.6（NSIS 安裝程式）](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.7.6/LocalBrain_2.7.6_x64-setup.exe) · [下載安裝包：方寸智匣 LocalBrain Linux Debian amd64 2.7.6（.deb）](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.7.6/LocalBrain_2.7.6_amd64.deb) · [下載安裝包：方寸智匣 LocalBrain Linux AppImage amd64 2.7.6](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.7.6/LocalBrain_2.7.6_amd64.AppImage) · [查看 2.7.6 三平台 SHA-256 校驗檔案](https://github.com/HackerChi-Hub/localbrain-releases/releases/download/v2.7.6/SHA256SUMS-2.7.6.txt) · [下載與更新：方寸智匣 LocalBrain 發行頁](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest)

## 2.7.6（Mac / Windows / Linux 三平台同步）· ChatGPT / Claude 風格扁平梯度框架重構、精選四套四字主題（含老式復古極客綠）、底層全線升級與 7 款 2026-12 前沿模型

- **ChatGPT / Claude 風格扁平無凸出梯度框架（告別懸浮重影與分頁脫節）**：
  - **雙層平鋪畫布與零重黑投影**：左側主導覽列採用獨立微差軌道底色，與主工作區形成自然一層明度差；徹底移除卡片 `0 8px 24px` 重黑懸浮投影與主按鈕外發光，所有卡片統一回歸純平鋪表面 + `1px` 克制細邊。
  - **無邊框三級梯度側欄與二級分類欄**：左側主導覽、設定二級分類欄與聊天對話側欄全部取消孤立亮色外框，統一為「靜息透明 → 懸停微灰 → 選中柔和平鋪實底 + 主字加粗 + 僅小圖示點綴主題色」，與相鄰未選中項自然融合不凸出。
  - **全站統一一體式嵌入式分段軌道分頁**：探索頁（「全部模型 / 已安裝 / 下載任務 / 快取管理」）、執行環境元件分類、網路安全工作台、個人裝置檢查、技能卡篩選/詳情分頁及聊天參數與工具工作台全部統一收入嵌入式淺底槽內，形成「畫布底 → 軌道槽 → 當前項平鋪面」的連貫梯度。
- **精選收斂為四套四字主題（`2×2` 規整矩陣，預設「極簡純白」）與跨平台現代字體棧**：
  - 剔除雜亂舊色，精選四套辨識度清晰的四字主題：**「極簡純白」**（預設亮白）、**「極簡純黑」**（中性暗黑護眼）、**「暗黑駭客」**（寒曜深藍 × 電光冰青 `#38BDF8`）與 **「復古極客」**（老式 CRT 墨綠終端 × 復古磷光綠 `#4ADE80`），全量通過 WCAG 對比度、主按鈕字色與 OKLab 色差門禁，升級自動無損遷移舊主題設定；字體棧自動配對 Apple `SF Pro Text / PingFang SC`、Windows `Segoe UI Variable / 微軟雅黑` 與開源 `Inter / Noto Sans CJK SC`。
- **DocFactory 寒曜預設產出 + 底層受管執行環境全線升級 + 7 款 2026-12 前沿模型（含 `2.7.4 / 2.7.5` 基準）**：
  - 內建 DocFactory 預設提供 `cyber_hacker` 簡報主題、暗黑高反差 HTML 報告（`@media print` 自動切白底深鈷藍省墨排版）及寒曜鈷藍試算表/文件預設。
  - 跨平台受管執行環境全線升至 **`llama.cpp b13813`**、**`Splash 1.9.3`**、**`Sushi 1.11.2`**、**`PrismML prism-b12397-30256a2`**、**`stable-diffusion.cpp master-1352-400a530`** 及 **`mlx-vlm 0.8.6` / `mlx-audio 0.6.13` / `playwright 1.66.1` / `filelock 4.7.0`**（保留上一版離線回滾點）。
  - 精選目錄新增 **面壁 `MiniCPM-o 5.5` 官方全模態 GGUF**（自動掛載 `vision/*-vision-*.gguf` 視覺塔）、**`Meta Muse-Glimmer 1.5 30B · Ora`（`10.76 / 12.62 GB` 含 DFlash-2）**、**`Agent-Venus 35B A3B`**、**`Qwen4 35B A3B Heretic v3`**、**`Muse-Glimmer 1.5 30B MLX oQ4e`**、**`Mistral 5 Nano (95B A7B) MLX oQ4e-MTP`** 與 **`GLM-5.4` 去審查 GSQ-RCO**，並固化跨類別分片與 `dflash-*` 草稿頭防誤判隔離。

三平台 `2.7.6` 正式安裝包與校驗值（Apple Silicon Mac 2.7.6 原包保留；Windows x64 2.7.6 已完成本機覆蓋安裝、14,893 項檔案核對、Node 24.24.0 DSH 宿主、扁平四主題介面、`Unsloth b12651` CUDA 12.8 執行環境校驗與原生 `Inkling-2-Mini-GGUF` `Q2_K_XL` 工具往返；Linux amd64 2.7.6 已於 WSL2 Ubuntu 22.04 完成 `.deb` 安裝、`.deb`/`.AppImage` Xvfb 啟動與 ext4 DSH 宿主校驗，裸機 GPU 與 Linux 模型推論尚未實測；三平台合併與分平台自動更新清單均已統一對齊至 `2.7.6` 並通過 Tauri 更新器驗簽）：

- **Apple Silicon Mac（`LocalBrain_2.7.6_aarch64.dmg`）**：`83,272,285` 位元組（本機簽章，未經 Apple 公證），SHA-256：`e0d25f2788b85168dae954880e72bb822660d954311dc0323e9985cc2d7497eb`
- **Windows x64（`LocalBrain_2.7.6_x64-setup.exe`）**：`45,321,453` 位元組（未使用 Authenticode 簽章），SHA-256：`a0a873c6b435538203976c5f4fac37c3d6db01240ca06d733a8210f425804173`
- **Linux Debian amd64（`LocalBrain_2.7.6_amd64.deb`）**：`125,241,562` 位元組，SHA-256：`58c8a5f7d00584809e9ed354463e21db6751a5f7224e9b990a69a6de96206ae2`
- **Linux AppImage amd64（`LocalBrain_2.7.6_amd64.AppImage`）**：`198,060,536` 位元組，SHA-256：`589952b4bcd773e8ed6104e7c0c348d68727ba70adbbc7bdf1cadef591d10c7b`

*Mac 歷史版本安裝包已由上方 `2.7.7` 統一替代，Windows / Linux 沿用 `2.7.6`，請透過上方最新入口或 [下載與更新：方寸智匣 LocalBrain 發行頁](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest) 取得最新簽章安裝包。*

## 2.7.3（Mac / Windows / Linux 三平台同步）· 離線神經核（ANE）極速串流語音與雙擎硬隔離、大段文字與表格整塊原子秒貼、宿主視窗安全最小化

- **即時語音操控極速化與物理雙擎硬隔離（提速 15～30 倍，零顯存爭搶）**：
  - **Apple Neural Engine 原生離線串流聽寫（macOS 預設 `⚡ 極速神經核` 通道）**：直調系統 `Speech.framework`（強制 `requiresOnDeviceRecognition = YES` 純本機離線，絕不上傳音訊），`0 MB` 額外顯存佔用、邊說話邊即時串流出字；VAD 斷句靜音收緊至 **`0.5s`**，停頓後定稿僅需 **`35～85 ms`**（較傳統整句離線 Whisper 提速 15～30 倍）。
  - **物理雙擎硬隔離與非阻塞串流協程**：開啟或切換至 `⚡ 極速神經核` 時全程嚴格只跑 ANE，並自動關停閒置的 `whisper:main` 後端，將 `1.6 GB` 統一記憶體與 Metal GPU 頻寬 100% 歸還主對話大模型，徹底根治連續多句語音積壓變慢；支援在語音欄一鍵切換 `⚡ 極速神經核` 與 `Whisper 模型`。
  - **本機 Whisper / Qwen3-ASR 零 `ffmpeg` 記憶體直傳預熱加速**：移除每次辨識寫暫存檔與拉起外部 `ffmpeg` 子程序的開銷，改為 `16kHz` PCM 記憶體直餵 `numpy` 零拷貝解碼、啟動即背景預熱常駐，並鎖定即時短指令單次貪婪解碼（`temperature=0.0`）消除 6 輪溫度回退卡頓。
- **大段文字處理與表格彙總統一升級為「記憶體算好 → 剪貼簿整塊原子秒貼」**：
  - **表格二維矩陣與公式一鍵貼入（`paste_table_block`）**：針對螢幕上已開啟的桌面或網頁表格（Excel / Numbers / LibreOffice / 飛書線上表 / Google Sheets / 網頁後台表），模型先在記憶體一次性算完完整二維資料與 `=SUM()` 公式矩陣，單次定位首格整塊貼入並在 `65 ms` 後無損還原使用者原剪貼簿，告別逐格慢敲與序列錯格。
  - **長文章與多行程式碼自動整塊瞬貼（`paste_text_block` 及 `type_element / type_text` 自動升級）**：凡輸入 `>= 24` 字或包含換行/定位字元的大段文字，自動跳過慢速逐鍵模擬與中文輸入法候選框干擾，幾千字長文 `~80 ms` 原樣上屏。
- **宿主視窗安全最小化與背景語音不斷流**：
  - 無障礙掃描顯式區分 macOS 視窗左上角 `AXCloseButton / AXMinimizeButton / AXZoomButton`（關閉 / 最小化 / 全螢幕縮放）；語音或文字下達「把方寸智匣最小化 / 恢復方寸智匣」（及宿主自保守衛攔截誤點紅叉或 `Cmd+W / Cmd+H`）統一經 AppKit 主執行緒直調原生 `window.minimize()` 正常縮進 Dock 欄，背景語音監聽與正在執行的對話/桌面操控任務 **100% 持續執行不斷流**。

三平台 `2.7.3` 正式安裝包與校驗值（Windows 與 Linux 安裝包完成 CI 靜默安裝與 `/health` 啟動冒煙測試，並使用 Tauri 更新器私鑰統一簽章）：

- **Apple Silicon Mac（`LocalBrain_2.7.3_aarch64.dmg`）**：`83,236,053` 位元組（本機簽章，未經 Apple 公證），SHA-256：`f5ab2d5b70b5823986d088b340a6ef62b2a942389808f7739978cf4f172051cf`
- **Windows x64（`LocalBrain_2.7.3_x64-setup.exe`）**：`44,863,406` 位元組，SHA-256：`86c56711b2db3f2801606bf208029d0e59f9506c0730be02b3fe99e66ae22e8c`
- **Linux Debian amd64（`LocalBrain_2.7.3_amd64.deb`）**：`84,611,718` 位元組，SHA-256：`723e68a31d9e10ce8ab5d70e70a9e72478f5d96bce70ad36454c4d9b5f148656`
- **Linux AppImage amd64（`LocalBrain_2.7.3_amd64.AppImage`）**：`162,032,120` 位元組，SHA-256：`f1649a2640e0a86a0a0147944c934fccdd2b670753228b5c05c62728fb3ec496`

*歷史版本安裝包已由上方最新版本統一替代，請直接前往 [下載與更新：方寸智匣 LocalBrain 發行頁](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest) 取得最新簽章安裝包。*

## 2.7.2（Mac / Windows / Linux 三平台同步）· 桌面操控引擎正式升級為「HyphenControl（單輪連招 + 連續拖曳手繪 + 背景無焦點真並行 + 11ms 直通反射）」、上線騰訊 UI-Mate 27B/9B 等 16 款前沿模型並升級 llama.cpp b13708 / oMLX 0.8.9

- **原生桌面操控引擎正式定名並重構為 `HyphenControl`（`hyphen-control-v2`，告別一步一截圖序列等待與實體滑鼠搶佔）**：
  - **文字優先免截圖 + 多應用獨立快照環增量 Diff（Words before pictures）**：`desktop_observe` 針對具備豐富無障礙控制項的視窗預設免全螢幕截圖，毫秒級回傳可互動控制項表與 `+新增 / ~變更 / -消失` 增量狀態，僅在 3D 視埠、畫布或顯式請求時按單視窗無陰影截圖；全面支援 macOS 中英文本地化視窗名雙向匹配。
  - **單輪連招巨集（`steps[]`）+ 平滑拖曳與連續向量手繪（`drag / draw_path`）+ 按 PID 背景無焦點真並行（`lanes[]`）**：一次模型呼叫即可在本機以 `30–50 ms/步` 連貫跑完點擊、輸入、快捷鍵、`target_label` 動態新控制項匹配、`wait_text` 本機 25ms 微輪詢、時間軸拖曳與連續軌跡手繪；多軟體協同支援 `lanes[]` 按應用 PID 於背景多執行緒並行直投（`AXPress / AXValue / CGEventPostToPid`），M5 Pro 實測 3 應用 11 步底層並行派發僅 **`147 ms`** 且全程 **`0 px` 實體滑鼠干擾**（配合 `Qwen4-35B oQ4e-MTP` 雙應用端到端 **`2.53 s`**，較傳統序列提速 **`29.6×`**）。
  - **零大模型直通反射快道（`10–20 ms`）+「MCP 優先 + `HyphenControl` 破壁兜底」雙核分流**：常見明確單步口令直接經 Rust 本機 `HyphenControl` 直通反射通道 `11 ms` 級秒執行；寫 Word / Excel / PPT / 本機檔案繼續直走毫秒級 `DocFactory`（同題 20 步複雜網頁採數加公式圖表建表實測：程式化 MCP 直生 `.xlsx` 僅 **`1.40 s`**、純底層產出 **`8.83 ms`**，無開放介面閉源視窗走 `HyphenControl` **`7.28 s`** 破壁取數），並全面精修對話操控彈窗、直通回執卡片、側欄膠囊與模型清單的字級層次與防折字排版。
- **全平台上新騰訊 `UI-Mate 27B / 9B` 等 16 款前沿模型 + 執行環境基準升至 `llama.cpp b13708` 與 `oMLX 0.8.9`**：
  - 精選目錄新增騰訊混元原生跨系統桌面 GUI 智慧體旗艦 [查看模型權重與用法：bartowski/tencent_UI-Mate-27B-GGUF](https://huggingface.co/bartowski/tencent_UI-Mate-27B-GGUF)（`OSWorld-Verified 77.0%` 超越人類基準，`10.68–29.60 GB` 全五檔量化含 BF16 視覺）及輕量版 [查看模型權重與用法：bartowski/tencent_UI-Mate-9B-GGUF](https://huggingface.co/bartowski/tencent_UI-Mate-9B-GGUF)（`5.2–6.8 GB`，8–16GB 裝置可常駐）等 16 款最新精選模型；跨平台綁定執行環境同步升級至 **`llama.cpp b13708`** 與 **`oMLX 0.8.9`**。

三平台 `2.7.2` 正式安裝包與校驗值（Windows 與 Linux 安裝包完成 CI 靜默安裝與 `/health` 啟動冒煙測試，並使用 Tauri 更新器私鑰統一簽章）：

- **Apple Silicon Mac（`LocalBrain_2.7.2_aarch64.dmg`）**：`83,192,518` 位元組（本機簽章，未 Apple 公證），SHA-256：`f341f6cec8252a959b26b646537507ac614dd2f6f280a57801772571e80cf87c`
- **Windows x64（`LocalBrain_2.7.2_x64-setup.exe`）**：`44,852,894` 位元組，SHA-256：`4f7e3c89bfa731b9e7aca89c2cfe7784a74c4c25937c514b40752efb85b010e1`
- **Linux Debian amd64（`LocalBrain_2.7.2_amd64.deb`）**：`84,594,582` 位元組，SHA-256：`4fb38f0d7c4afa95ead75911b4fa73250ee699761cb8c3b34255d646a920e933`
- **Linux AppImage amd64（`LocalBrain_2.7.2_amd64.AppImage`）**：`162,011,640` 位元組，SHA-256：`4b11744706a066759fa0341751090ac358871808736be901a6ace1ddb2cf5746`

*歷史版本安裝包已由上方 `2.7.3` 統一替代，請直接前往 [下載與更新：方寸智匣 LocalBrain 發行頁](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest) 取得最新三平台簽章套件。*

## 2.7.1（Mac / Windows / Linux 三平台同步）· 免按鍵即時語音操控與對話流全過程紀錄、三端原生桌面操控（Computer Use）及高危動作底層熔斷

- **免按鍵即時語音操控 + 對話流內分步過程時間軸 + macOS 麥克風權限徹底打通（`2.7.1`）**：
  - **零外部相依原生 macOS CoreAudio 連續監聽與自適應底噪 VAD（背景操控其他軟體照樣回應）**：繞開 Tauri v2 macOS `WKWebView` 對 `getUserMedia` 的攔截與切背景掛起，直調系統 `AudioToolbox`（`AudioQueueNewInput` `16kHz` 單聲道 `16-bit PCM`）低開銷常駐收音；內建 `600ms` 句首環形預緩衝（不吞開頭第一個字）、桌面 40–70cm 正常輕聲說話自適應底噪門限、約 `0.9s` 自然停頓自動切句（亦支援一鍵「立即辨識本句」）與靜默幻覺過濾，開啟即背景預熱本機 `11435` 連接埠 `Whisper / Cohere Transcribe 2` 離線語音服務；Windows 與 Linux 端同步配備同參數 Web Audio 連續 VAD 監聽。
  - **對話流內全過程視覺化紀錄 + 自由直說 / 可選喚醒詞 + 語音急停**：點擊對話欄 **「語音指令」** 一鍵開啟免按鍵即時聆聽（預設 **自由直說 · 說完即發**，支援隨時切換「喚醒詞：關/開（支援 `方寸 / 智匣 / 小匣 / LocalBrain` 及 6.5 秒跟說視窗）」與「說完即發 / 僅填輸入框」）；對話訊息流底部即時呈現 **「即時語音操控 · 對話過程紀錄」** 時間軸（逐條展示人聲偵測、收音秒數、離線轉寫原文、指令派發/排隊，以及每一步獨立不摺疊的桌面視窗觀察與控制項點擊/輸入回執）；AI 執行中直接喊 **「停止 / 別動 / 取消 / 急停」** 即刻中止產生並收回桌面控制權。
  - **補齊 macOS Hardened Runtime 麥克風 Entitlements 與權限引導**：新增 `Entitlements.plist`（宣告 `com.apple.security.device.audio-input` 與 `com.apple.security.automation.apple-events`）及 `Info.plist` 麥克風用途說明，採用 Apple 全域 Objective-C Block（`_NSConcreteGlobalBlock`）可靠觸發系統麥克風授權彈窗並寫入系統設定清單，未授權時提供一鍵「開啟系統麥克風設定」直達按鈕。
- **Mac / Windows / Linux 三端原生桌面操控引擎（`MCP 優先 + 桌面操控兜底`）與不可偽造安全閘（`2.7.0`）**：
  - **三平台零額外相依原生接管**：新增 `desktop_observe / desktop_act / desktop_status` 工具，macOS 直調 `AXUIElement` 無障礙控制項樹 + `CoreGraphics` 快照，Windows 直調內建 `.NET UIAutomation` + `GDI CopyFromScreen`，Linux 對接 `X11 / xdotool`；產出 Word/Excel/PPT 仍優先走 `DocFactory`、聯網檢索走 `WebMiner`，僅在操作無介面外部桌面軟體時啟用桌面操控；自動跳過方寸智匣自身視窗鎖定下方業務視窗，並對密碼框（`AXSecureTextField / IsPassword`）底層物理去識別化為 `[密碼框已脫敏]`。
  - **對話級三態隔離（`Off / Dry-Run / Live`）、宿主高危熔斷與連按兩次 `Esc` 實體急停**：`Dry-Run` 安全預演模式零鍵鼠注入，直接在截圖繪製青/金色靶心核驗落點；涉及刪除、垃圾桶、清空、對外傳送、付款扣款、`Cmd+Backspace`、`rm -rf` 等高危動作（含裸像素座標反查無障礙控制項）於 Rust 層強制只認宿主原生確認彈窗授權位（阻斷模型偽造確認參數），並支援連按兩次 `Esc`（`<=800ms`）或真人實體點擊滑鼠瞬間急停奪回控制權。

三平台 `2.7.1` 正式安裝包與校驗值（Windows 與 Linux 安裝包完成 CI 靜默安裝與 `/health` 啟動冒煙測試，並使用 Tauri 更新器私鑰統一簽章）：

- **Apple Silicon Mac（`LocalBrain_2.7.1_aarch64.dmg`）**：`83,118,665` 位元組（本機簽章，未經 Apple 公證），SHA-256：`995b4dec30c1f185ff635286ee13aeee4076dab195266cd7a3c53418f4bc2ad6`
- **Windows x64（`LocalBrain_2.7.1_x64-setup.exe`）**：`44,820,856` 位元組，SHA-256：`83e67220510c0141a148146f614a939f4206b7ba63bb216f1ed909b79c125f70`
- **Linux Debian amd64（`LocalBrain_2.7.1_amd64.deb`）**：`84,543,978` 位元組，SHA-256：`e70e6f5f1f9736e037f65d55fb1855b622ed0a101557c5b86c1d82dba5b018fa`
- **Linux AppImage amd64（`LocalBrain_2.7.1_amd64.AppImage`）**：`161,958,392` 位元組，SHA-256：`d38c12cc5a741125a46003f0ec7c79ba6ed0d447e2dcce57a0398e03bc9d0a2b`

*歷史版本安裝包已由上方 `2.7.3` 統一替代，請直接前往 [下載與更新：方寸智匣 LocalBrain 發行頁](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest) 取得最新三平台簽章套件。*

## 把 Mac 變成 私有 AI 盒子

> 不是再造一個聊天網頁，而是把本機模型、多媒體、文件和 Agent 工具收進同一個 Mac 工作台。

> [!note]
> 黑粉科技 HyphenTech · LocalBrain 1.9.4 · 2026-10-18 · 本頁另有简体中文與 English 版本（標題下方切換）

---

我做 LocalBrain，不是因為本機模型已經能打贏雲端。同一個複雜任務，頂級雲端模型通常還是更聰明、更穩。真正讓我頭大的，是模型在一個目錄，MLX 在一個終端機，GGUF 又要另一套服務；轉寫、配音、生圖、影片和文件還各有自己的執行方式。

所以目標一直沒變：**不造一個更聰明的大腦，而是造一個更省心的本機 AI 總開關。** 這頁正文寫於 1.4.8，現行版本是 1.9.4。下面按頁面走一遍，圖都是 1.4.6 的真實介面（之後的版本陸續加了安全檢查、辦公文件、Splash 模型等，見文末「1.4.8 之後」「1.4.8 新增」「1.4.7 新增」）：任務過程全透明、產生的檔案和快取可以指定位置並徹底清理、完整的三種介面語言。

> [!note]
> LocalBrain 的定位不是取代 Codex、Claude Code 或 OpenCode，而是給它們和內建對話提供一組可控、按需啟動、盡量留在本機的模型與工具。

### ▍首頁：一屏看清這台機器的記憶體帳

打開軟體，首頁先回答三個問題：這台機器是什麼配置，現在誰在佔記憶體，還能再開什麼。下圖是我的 M5 Pro（64 GB 統一記憶體），正在跑 Qwen3.6-35B-A3B 的 Splash 版本。

![# 首頁：晶片、統一記憶體、可用磁碟，記憶體條拆成「系統」和「AI 模型」兩段；執行中的服務標明預計佔用。](/obsidian-assets/localbrain-local-ai-box/v146-zh-TW-home.webp)

- **記憶體條拆兩段**：系統佔多少、AI 模型佔多少、還剩多少，直接寫出來。模型卡片上的「預估佔用」來自模型體積，Splash 按體積的 1.1 倍估算。
- **啟動前先仲裁**：記憶體仲裁會把已執行的後端和待啟動的模型放在一起算，資源不夠就明確拒絕，而不是先把系統撐爆再報錯。
- **三種引擎一套開關**：MLX、llama.cpp（GGUF）和 Splash 用同樣的方式啟停。Splash 自帶草稿模型做推測解碼，能看圖的模型會單獨標出來。
- **多媒體後端按需啟動**：語音轉寫、語音合成（含聲音克隆）、影像產生、影像編輯、影片產生、音樂產生各佔一張卡；閒置一段時間或記憶體吃緊時自動釋放。

※ 這不是「記憶體越大就一定更快」的承諾。能不能開、開多大，最後以首頁和探索頁依本機算出來的數字為準。

---

### ▍探索：下載之前就知道能不能跑

大模型動輒幾十 GB，下完才發現跑不動是最貴的試錯。探索頁的每張卡片把這件事提前了。

![# 探索頁：能力標籤、官方基準原始數字、量化檔位與依本機算出的最低 / 建議記憶體，都在下載按鈕之前。](/obsidian-assets/localbrain-local-ai-box/v146-zh-TW-discover.webp)

- **精選目錄 40 多條**：語言、視覺、語音、影像、影片和音樂模型，依加入時間排列。卡片寫明能力標籤、官方基準的原始數字和出處（比如上圖 Qwen3.8 2B 蒸餾版的 MMLU-CoT 0.283→0.548），以及每個量化檔位的體積。
- **記憶體依本機算**：「最低 / 建議統一記憶體」不是抄模型卡，是結合本機記憶體和模型結構算出來的。
- **授權放在下載按鈕之前**：禁止商用這類比通常更嚴的限制會提前標出，並附原文連結，不留到下完才發現。
- **下載來源測速**：ModelScope、HF-Mirror 和 Hugging Face 官方之間一鍵測速，選當次最快的；下載結束再做 SHA-256 校驗，「體積看著對」但內容損壞的檔案不會被當成成功。
- **已有模型不用搬家**：選中已經下載好的目錄即可掛載，自動識別引擎、類別與上下文能力，不複製權重、不改動來源目錄。
- **登記前先核對身分（1.4.4 新增）**：用卡片上的「使用現有」選資料夾時，會先辨識資料夾裡到底是什麼模型。確定對不上的直接拒絕，比如把影片模型包登記成圖像編輯模型；只是名稱或類別看起來不一致，就把辨識結果列出來請你確認，改過名的資料夾照樣能匯入。我自己的機器上就查出過一條：圖像編輯模型 Mage-Flow 的登記，指向的是一個 MiniMax H3 影片包的目錄，而那個目錄早就不在了。這種指向已不存在目錄的舊登記，以前會被悄悄略過，現在首頁的「失效的模型登記」會列出來，一鍵移除，只刪登記、不碰模型檔案。

> [!note]
> **識別到不等於一定能啟動。** 格式、模型架構、視覺投影檔案和目前執行環境都會影響相容性；軟體會盡量給出具體原因，不把「掃到了」包裝成「肯定能跑」。

---

### ▍對話：從回答一句話，到交付一個檔案

內建對話支援串流輸出、附件、停止、會話保存和本機工具。但我更在意的是：你讓它改一個網頁、做一份表格，它能不能真的交付，而且過程經得起檢查。

![# 對話頁（示範資料）：自檢報錯 → 只改一行判空 → 再自檢通過；完成摘要給出 8 輪、9 次工具、2 次失敗和四段耗時。](/obsidian-assets/localbrain-local-ai-box/v146-zh-TW-chat.webp)

上圖是一段示範對話，但每一種顯示都是 1.4.6 的真實介面：

- **每一步都擺出來**：讀檔案、列目錄、聯網檢索、寫檔案、逐處編輯、網頁自檢，各自顯示目標和耗時；複雜任務會先列計畫，計畫卡片註明「模型自記，非獨立驗收」。
- **失敗不藏**：同一工具的重複呼叫合併成「頁面自檢 ×2」，但「1 次失敗」照樣寫在旁邊。圖裡模型第一次自檢拿到頁面報錯，只改了一行判空，再自檢才通過。
- **自檢是真跑**：產生的網頁會在無頭瀏覽器裡檢查畫布是否存在、動畫影格是否推進、主控台有沒有錯誤，不靠模型自己說「我檢查過了」。
- **時間去哪了**：任務結束給出總用時、輪數、工具次數、失敗次數，並把時間拆成預填、思考、輸出、工具四段。
- **長任務不卡介面**：1.3.27 修掉了快模型長輸出時介面卡死的問題，串流刷新和計量都做了節流。

文件任務還能直接交付 DOCX、PPTX、XLSX 或 PDF。沒有真實產生檔案時，零產物閘門會拒絕把任務報成「已完成」。

---

### ▍儲存與清理：1.4 的主角

用了一個多月，我自己的機器上積了一堆看不見的東西：檢查截圖、任務檢查點、日誌、早期版本寫進暫存目錄的圖片和配音。1.4.0 把它們全部擺到了設定裡。

![# 設定 · 儲存與清理：產物目錄和快取目錄都能換位置；依類別顯示檔案數與佔用，勾選即可清理。](/obsidian-assets/localbrain-local-ai-box/v146-zh-TW-storage.webp)

- **兩個目錄都能換位置**：「產物目錄」放產生的文件、圖片、配音、影片、音樂和網路素材；「快取目錄」放日誌、任務檢查點、檢查截圖和暫存檔案。都可以改到外接硬碟。
- **換位置自動搬家**：同一顆硬碟直接移動；跨硬碟先複製、核對無誤，再把舊的移到垃圾桶。
- **預設移到垃圾桶**：勾選清理時預設移到垃圾桶，也可以選永久刪除；移到垃圾桶的資料夾名稱帶著來源目錄，一眼認得出是哪一類。
- **自動收斂**：日誌總量、檢查點天數、暫存檔天數各有門檻，由程式在背景定時執行，視窗沒開也照常清理。

圖裡的數字是我這台機器的實測：系統輸出 13.3 MB、204 個檔案，網頁檢查截圖 27.9 MB、262 個檔案。裝上 1.4.0 後第一次自動收斂，移走了 145 個任務檢查點和 35 組舊檢查截圖。我對照應用程式保存的會話清單逐個核對過，那 145 個檢查點沒有一個屬於還在的會話。

---

### ▍接入：把本機能力交給別的 Agent

![# 整合頁：本機 MCP 工具一鍵寫入各客戶端設定，本機模型透過 OpenAI 相容介面對外提供。](/obsidian-assets/localbrain-local-ai-box/v146-zh-TW-integrations.webp)

- **本機 MCP 工具**：文件處理、語音轉寫、語音合成、影像、影片和聯網研究，一鍵寫入 Claude Code、OpenCode、Codex、DeepSeek Harness 的設定。只增改 `localbrain-*` 這幾項，不動你的模型設定和其他 MCP；需要時一鍵恢復到寫入前的原樣。
- **本機模型當腦**：OpenCode、ScreenLex、DeepSeek Harness 可以透過 `127.0.0.1:11434/v1` 這個 OpenAI 相容介面直接用本機模型，不需要 API key。
- **MCP 自檢**：檢查協定與工具發現是否正常，不載入模型、不佔額外記憶體。

Codex 和 Claude Code 更穩的用法，是保留它們的雲端推理模型，只透過 MCP 呼叫 LocalBrain 的本機工具。**LocalBrain 能提供介面和工具，但不能替第三方客戶端解除它自身的模型或工具限制。**

---

### ▍三種介面語言，這次是真的補齊了

1.2.70 起就有簡體中文、繁體中文和英文三種介面。但做這組截圖時，我讓截圖台把英文介面上實際出現的中文逐條列出來，結果查出幾十處漏網：模型目錄裡 26 條沒有譯文，確認框、數字和單位的拼接也有問題。這些之前的自動檢查全是綠的，因為它們只認一種寫法。

1.4.3 把這些補齊了，並把三類漏譯方式加進了測試。1.4.4 又把約 1400 條英文逐條審校了一遍，改掉機翻腔和前後不統一的用詞；思考檔位、相容性表、附件處理狀態這類由程式拼出來的標籤，在英文和繁體介面裡也不再漏出簡體。切換語言只翻譯介面，不改對話、模型回答、程式碼和檔案路徑。

---

### ▍「私有」的邊界：哪些留在 Mac，哪些仍然會聯網

本機推理、轉寫和媒體產生可以留在 Mac 上，對話也只保存在這台電腦裡。但「本機 AI」不等於「所有操作永遠斷網」：下載模型會存取模型來源，聯網檢索會把查詢送到搜尋引擎，Codex 或 Claude Code 如果用雲端模型，推理也不在本機。

檔案工具預設只能讀取你允許的目錄。執行專案命令的能力預設關閉，打開後每次執行前都會跳出確認，並寫明「工作目錄限制不等於系統沙箱」。1.4.7 新增的「存取網路裝置」同樣預設關閉，開啟後模型才能發 HTTP 請求或用 SSH 連你 `~/.ssh/config` 裡的裝置，變更類操作每次也先請你確認。**私有不是一個標籤，而是你能看清資料去向、授權目錄和後端生命週期。**

| 如果你是這種情況 | 我的建議 |
| --- | --- |
| 本機已散落多套 MLX、GGUF、語音或媒體模型 | 適合，統一目錄引用、啟停、資源管理和清理 |
| 想讓 OpenCode 或雲端 Agent 呼叫本機多媒體工具 | 適合，用整合頁一鍵寫入或複製設定 |
| 只有一兩個 Ollama 模型，偶爾問幾句 | 未必需要再加一層管理 |
| 期待本機小模型在所有任務上取代頂級雲端模型 | 不適合，本機的優勢是控制、隱私和可重複使用，不是所有能力都更強 |

---

### ▍四步上手

- 從 **GitHub Releases** 下載最新 DMG，把 LocalBrain.app 拖進「應用程式」。

- 在「設定」安裝需要的執行環境，選好介面語言、模型目錄和下載來源。

- 在「探索」下載一個適合本機的模型，或把已有模型目錄掛載進來。

- 回首頁啟動模型，用內建對話測一次；需要外部 Agent 時再去「整合」寫入設定。

### ▍1.4.8 新增：第二個本機影片引擎 LTX-2.5

**寫一句帶引號的台詞，影片裡的人會把它說出來。** LTX-2.5 是和 MiniMax H3 並列的第二個影片引擎：文字、首幀、首尾幀都能產生帶同步立體聲的影片。它和 H3 共用同一套影片介面——時長同樣是 1～30 秒，單次最長 10 秒，更長的自動分段接力（下一段以上一段的最後一幀作首幀，接縫處畫面連續）；提示詞模板、分段拼接和 MCP `generate_video` 都照常可用，模板在 LTX 上另有一套實測結論。參考機（M5 Pro 64GB）上 1024×576 的 4 秒約 2 分鐘、10 秒約 6 分鐘、20 秒約 12 分鐘；峰值記憶體文字生成約 25 GB，帶首幀或接力的 10 秒一段約 37 GB，放不下時自動逐塊載入。參考圖還是要用 MiniMax H3 REF2VA。

![# 影片生成面板選中 LTX-2.5：時長拉到 20 秒自動接力兩段，提示寫明單次 10 秒與接力時的台詞重複；預估按段累加。](/obsidian-assets/localbrain-local-ai-box/v148-zh-TW-video-ltx25.webp)

**探索頁一鍵下載，中國大陸直連。** 43.4 GB，檔案和 mlx-community 發布的一字不差；選 ModelScope 來源即可直連——Hugging Face 上這兩個倉庫是 Xet 儲存，hf-mirror 只轉發、不快取。影片執行環境 ltx-2-mlx 在首次啟動時自動安裝，約 404 MB。從 ModelScope 下載的模型現在也逐檔核對 SHA-256，之前只比大小。

**執行環境預設的 54 GB 峰值，壓到了 25 GB。** 同一段 4 秒影片，執行環境預設參數下行程峰值 54 GB：它的 Gemma 編碼器把快取上限拉到記憶體的 90%，解碼又從不分塊。方寸智匣把快取鉗在 2 GiB、解碼每塊 5 個潛幀，峰值降到 25 GB，耗時不變。

### ▍1.4.7 新增：文件能出八種格式，以及「存取網路裝置」

**文件不再只有 DOCX 和 PDF。** 讓模型「寫一份文件」時，現在還能直接產出 Markdown、HTML、TXT、RTF、ODT 和 EPUB。更要緊的是所有格式都先過一道清洗：模型寫來的內容裡那些 `{"type":"markdown", ...}` 包裝、被轉義的換行、零寬字元會先被拆掉、還原、清掉，再變成真正的標題、（能巢狀、能帶勾選框的）清單、表格和程式碼區塊——不是把一段原始 JSON 塞進 Word。這修的是一個真實翻車：一份讓它「寫一個瀏覽器三維飛行遊戲」的需求，因為其中一句「建立階段 0 文件」被整個派給了文件工具，結果幾百行原始碼被塞進八個內容沒清洗的 DOCX。現在這類寫程式、做工程的活會交給能真正寫工程檔案的通用代理，除非你點名要 DOCX、PDF、EPUB 這樣的檔案格式。

**遇到難點能聯網查、能 SSH 設定別的機器。** 新增的「存取網路裝置」開關預設關；打開後，模型能發 HTTP 請求呼叫 API 或讀取端點、用 SSH 在你 `~/.ssh/config` 裡的裝置上執行命令和傳檔案、檢查連通性與 TLS 憑證、查看本機網路狀態。SSH 只用金鑰登入，方寸智匣不碰也不儲存密碼。權限按對話來：查看類操作直接放行，會變更的（重啟服務、改設定、上傳檔案、POST/PUT 之類）每次先請你確認，你也可以在某個對話裡開啟完全信任，之後不再逐次打斷。它和「聯網檢索」是兩件事、各自獨立——那一項是查網頁，這一項是操作別的機器；掃連接埠、抓封包這類對別人網路做探測的能力，沒有做。

### ▍1.4.8 之後：安全檢查、辦公文件、社群模型、下載體驗（現行 1.9.4）

正文與截圖停在 1.4.8，之後的版本各有專題文章，這裡只把主線列出來：

- **授權網路安全檢查（1.5～1.6）**：工作區安全審查與授權網路檢查兩個入口，固定參數向量、隔離沙箱執行、本機靶場反向驗證，全程 fail-closed。詳見[[localbrain-network-security|網路安全測試]]。
- **辦公文件保格式（1.6.8）**：DOCX / XLSX / PPTX 的保格式編輯與模板填充，「按表格填入、不改原格式」。
- **對話裡直接呼叫多媒體（1.8.0）**：模型執行時，語音、轉寫、圖片、音樂、影片進同一個任務代理。詳見[[localbrain-media-chat-180|對話多媒體呼叫]]。
- **Splash 社群模型（1.8.x）**：社群四位模型的下載、組裝與啟動，支援魔搭傳輸、斷流自動續傳與固定提交雜湊核對。
- **下載速度顯示（1.8.8）**：進度裡直接顯示即時速度與預計剩餘時間；斷流後撤下舊讀數並提示等待資料，不再出現虛高或滯留的假速度。
- **技能與長期記憶（1.8.9）**：探索其他代理的資料位置，選擇唯讀掛載或複製匯入，在軟體內編輯，並分別設為自動、僅手動或關閉。模型目前可檢索與讀取資料，不能自行新增或啟用內部技能與記憶。
- **上下文整理（1.9.1）**：長聊天像一疊聊天記錄：程式保留原文，另寫一份接續提綱。達到筆數或容量門檻後增量合併摘要，也可在閒置時點「立即壓縮」；工具對話採精簡中文摘要，還原不重新執行已完成工具。安裝版本輪自動整理約2.97秒、手動約2.48秒，只代表這次樣例；摘要仍可能遺漏細節。

- **設定與介面修復（Mac 1.9.3）**：還原外部客戶端設定時僅回退受管欄位，空備份保留後來新增項，格式錯誤則保留原檔與備份。首頁失焦暫停輪詢，探索頁切換視窗不再掃描目錄；對話可搜尋與改名，清單與附件減少無關刷新。媒體記憶體衝突可手動切換，語言模型停止失敗時不繼續啟動媒體。Windows／Linux 保留各自1.9.2版本。

---

- **個人裝置唯讀檢查（Mac 1.9.4）**：手機、電腦、嵌入式與韌體分開登記，先批次加入名單，再到對話補充要求並手動傳送。Android僅擷取已授權的系統／修補資訊，電腦查詢本機安全狀態，網路裝置限制少量授權連接埠；韌體只做指紋、單執行緒識別或離線元件比對。模型不能自選任意路徑或借其他工具擴大範圍。缺少依賴與漏洞庫會明確提示，不將失敗當成零漏洞；本機與離線樣例已驗證，真實手機及嵌入式硬體仍待實測。

#### LocalBrain 2.7.6

方寸智匣：把 Mac、Windows、Linux 上的本機模型、多媒體、文件、即時語音和 `HyphenControl` 桌面操控收進同一個工作台。

> [!note]
> 平台 macOS 13.0+（Apple Silicon 現行 2.7.6）· Windows 10/11 x64 / Linux amd64（現行 2.7.4） · Mac 安裝包 `LocalBrain_2.7.6_aarch64.dmg`

[下載與更新：方寸智匣 LocalBrain 發行頁](https://github.com/HackerChi-Hub/localbrain-releases/releases/latest)

目前 Mac 安裝包的 SHA-256 是 **`e0d25f2788b85168dae954880e72bb822660d954311dc0323e9985cc2d7497eb`**。它使用開發簽章，尚未完成 Apple 公證；第一次打開被 Gatekeeper 攔下時，先確認下載來源和雜湊，再用下面的命令移除隔離屬性。

```shell
xattr -dr com.apple.quarantine /Applications/LocalBrain.app
```

*只對從官方 Releases 下載且已核對雜湊的安裝包使用。*

如果它幫上了忙，側欄「關注黑粉科技」裡的「贊助」可以看到微信贊助碼；贊助完全自願，不影響任何功能。

> **// 雲端模型負責把複雜問題想明白，本機工具負責把你的檔案、模型和工作流程握在自己手裡。這兩件事不衝突。**

---

> [!note]
> 最後的選擇很簡單
> 
> 如果你的本機模型和工具已經多到開始反過來管理你，LocalBrain 能省下的就不只是幾條命令，而是每次重啟、換模型、換任務、清快取時重複折騰的時間。如果你只需要偶爾聊幾句，保持現在的簡單工具就好。


---

## 🧰 我做的工具

這些工具都由我持續維護，macOS / Windows / Linux 免費下載；版本更新與已知邊界以官方發行頁為準。

> [!info] 黑粉盒子 HyphenBox
> **狀態：** 正式迭代
>
> 免費大模型 API 雷達與本地統一路由：持續複測可用性，統一本地接口，密鑰只存本機。
>
> [下載與更新：黑粉盒子 HyphenBox](https://github.com/HackerChi-Hub/hyphenbox-release/releases)

> [!info] 方寸智匣 LocalBrain
> **狀態：** 正式迭代
>
> 本地 AI 工作臺與多模態 MCP 工具箱：本地大模型、語音轉寫、配音、生圖、視頻與桌面操控一站接入。
>
> [下載與更新：方寸智匣 LocalBrain](https://github.com/HackerChi-Hub/localbrain-releases/releases)

---

> [!quote] 黑粉科技
> **讓AI成為你的超能力**
> 本地部署 · 免費白嫖 · 安全與底層原理 · 自製軟件
> [黑粉科技](https://hyphentech.top)
