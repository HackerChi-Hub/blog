---
title: 12月免费大模型API红黑榜：3日可用率实测
slug: free-ai-api-radar-2026-12-19
status: published
article_type: article
date: 2026-12-19
updated: 2026-12-19
summary: 基于黑粉盒子连续 3 日（12.15–12.19）巡检 125 个候选入口与 OpenRouter 端点可用率面板，筛出真免卡红榜并揪出 <75% 熔断暗雷。
categories:
  - 资源分享
tags:
  - AI
  - 免费白嫖
cover: /obsidian-assets/free-ai-api-radar-2026-12-19/cover-14975d3d28.jpg
brand_slogan: 让AI成为你的超能力
legacy_paths: []
---

> [!abstract]
> 专题日期：2026-12-19 · 二次复核：2026-12-19
> 黑粉科技

> [!tip]
> 进入 2026 年 12 月下旬，我用黑粉盒子目录巡检机器人连续 3 日（2026.12.15.1 至 2026.12.18.1）自动复测了全网 125 个网传免费接口，并在 2026-12-19 清晨对 OpenRouter 全站 477 个模型及主流官方平台跑了实时端点可用率与延迟探活：477 款模型里带 :free 后缀的仅剩 13 个（其中 2 个 latest 通配别名查端点直接 404，仅 11 个真实零价端点且 100% 为单供应商承载），上月还在架的 baidu/ernie-5.5-flash-preview:free 与 Recraft 免费生图已下架，而新上架的 z-ai/glm-5.3:free 与跌破 75% 红线的宕机型号必须看清实测数据再接。

> [!warning]
> 严格执行 v2.1 可用率排雷硬闸：凡近 1–3 日可用率跌破 75% 或实时状态异常的 :free 端点（如本次抓获的 nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free 仅 71.67% 且近 30 分钟可用率 0%）一律踢出主力推荐，醒目标注仅作降级备胎。

## 我怎么复测，以及免费到底卡在哪

　　先看连续 3 日巡检最直观的残酷现实：网传各种“白嫖大全”里收集的 125 个候选接口，黑粉盒子连续跑完 2026.12.15.1、2026.12.16.1、2026.12.18.1 三轮探针后，有 52 个压根没有公开可用的标准推理地址、5 个路径失效、3 个彻底失联、50 个强制鉴权或绑卡，真正免 Key 裸调能通的社区入口凤毛麟角。大厂层面，Mistral 免费 API、Hugging Face 月赠额度与 GitHub Models 独立接口依然维持停供状态，Cerebras 继续锁死绑外币卡领一次性 5 美元 30 天试用。

　　再拆 2026-12-19 清晨刚拉回来的 OpenRouter 端点面板数据（全站 477 个模型，接口探活 903ms）：11 个真实在架的 :free 模型清一色只有 1 家上游供应商（eps=1）单点硬扛。其中 12 月新冒出来的亮点是 z-ai/glm-5.3:free（1048576 词元百万上下文，由 Decart 单节点承载，近 1 日可用率 85.06%）与 recursive/flint-v1.1:free（262144 上下文，可用率 99.93%）、scaledown/toolcall-fast:free（可用率 98.26%）；常青树 google/gemma-4-31b-it:free（99.86%）、nvidia/nemotron-3.5-lightning:free（98.13%）与 nvidia/nemotron-3-ultra-550b-a55b:free（90.56%）依然坚挺。但千万避开 nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free——它今天近 30 分钟可用率直接掉到 0%、24 小时可用率跌至 71.67%（status -5 宕机），写死在代码里必报错！

　　按国内直连与国际网络两条线选口粮非常清楚：国内免代理环境，智谱 BigModel（2026-12-19 直连探活仅 68ms，GLM-4.7-Flash 200K 永久免费且默认不拿数据训练）与魔搭 ModelScope（直连 /v1/models 200 OK 仅 106ms，每日领 250 魔粒调 Kimi-K3.1-Pro）稳居双王牌；国际网络免绑卡环境，Groq（探活 1157ms，qwen/qwen3.8-27b 30 RPM）与 Google AI Studio（gemini-3.5-flash-lite 与 gemini-embedding-2）依然是最稳主力；零注册临时跑单条脚本则用 OVHcloud（直连 200 OK 647ms）或 Pollinations（直连 200 OK 806ms）。

## 一句话推荐

- 🟢 国际网络免绑卡主力：Groq（qwen/qwen3.8-27b / gpt-oss-120b，30 RPM 极速免卡）+ Google Gemini API（gemini-3.5-flash-lite 与 gemini-embedding-2 稳定免费）+ OpenRouter 精选高可用率款（gemma-4-31b-it:free 99.86%、nemotron-3.5-lightning:free 98.13%、新上架 z-ai/glm-5.3:free 85.06%）。
- 🟢 国内直连免代理主力：智谱 BigModel（直连 68ms，+86 手机实名享 GLM-4.7-Flash 200K 永久免费且默认不训练）+ 魔搭 ModelScope（直连 106ms，绑实名阿里云每日领 250 魔粒调 Kimi-K3.1-Pro）。
- 🟡 零注册免密单次救急：OVHcloud AI Endpoints（直连 647ms）与 Pollinations（直连 806ms），但分别受单 IP 429 冷却约 49 分钟与每 45 秒 1 条回复硬限。
- 🔴 12 月重点排雷与劝退：⚠️ OpenRouter 的 nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free 可用率跌至 71.67%（30m 为 0%，status -5）严禁当主力，~z-ai/glm-latest:free 等通配符直查端点 404，ernie-5.5-flash-preview:free 已下架；Mistral / HF / GitHub Models 无免费 API，Cerebras 强制绑外币卡。

## 核实速查

| 平台 | 当前核实 |
| --- | --- |
| Groq（海外极速主力） | 🟢 实测通过（4/4 请求 200 OK，409–1125ms）｜需免卡注册 + 国际网络 |
| Google Gemini API（AI Studio） | 🟢 实测通过（flash-lite 与向量均 4/4 通过）｜需 Google 账号 + 国际网络 |
| OpenRouter（零价聚合池） | 🟢 精选可调通（12-19 实测 477 款中 11 款有效零价端点，新上 glm-5.3:free，揪出 1 款 <75% 宕机暗雷） |
| 智谱开放平台 BigModel（国内直连首选） | 🟢 官方永久免费政策确认（12-19 大陆直连探活 68ms）｜需 +86 手机号 + 实名认证 |
| 魔搭 ModelScope API-Inference | 🟢 官方每日魔粒免费池确认（12-19 大陆直连 200 OK 106ms）｜需 +86 手机 + 绑实名阿里云 |
| NVIDIA NIM（build.nvidia.com） | 🟡 官方 36 款免费开发端点在架（12-19 直连列表 200 OK 1169ms）｜需邮箱注册验证 |
| OVHcloud AI Endpoints（免注册免密公共接口） | 🟡 免 Key 公共接口存活（12-19 直连列表 200 OK 647ms，单 IP 突发限流严格） |
| Pollinations（免注册免密社区接口） | 🟡 免 Key 社区接口存活（12-19 直连模型列表 200 OK 806ms，匿名每 45 秒限 1 条） |
| 硅基流动 SiliconFlow | 🟡 官方 L0 免费政策仍在，但本机既有测试号触发 HTTP 402 余额不足拦截 |
| Cloudflare Workers AI | 🟡 官方每日 10000 Neurons 免费重置确认｜适合轻量边缘小模型与向量 |
| Cerebras Cloud（免卡免费层已取消） | 🟠 门槛收紧：必须绑定信用卡才给一次性 $5 / 30 天试用 |
| Mistral AI La Plateforme（免费 API 已取消） | 🔴 踩坑劝退：原 Experiment 免费 API 已取消，创建 API Key 必须绑卡付费 |
| Hugging Face Inference Providers（月赠已取消） | 🔴 踩坑劝退：免费用户月度额度已归零（None），旧 $0.10/月已失效 |
| GitHub Models（独立免费推理 API 已退役） | 🔴 已退役：本机持有效 GitHub Token 复测确认不再返回大模型补全 |

> 专题日期 2026-12-19；状态复核于 2026-12-19

> [!warning]
> 仅收录官方合法公开的开发者免费层级与免密体验端点；如实标注 +86 手机号、实名认证、国际网络或信用卡门槛，零黑灰产中转站。

---

## Groq（海外极速主力）

**🟢 实测通过（4/4 请求 200 OK，409–1125ms）｜需免卡注册 + 国际网络**

| 项目 | 核实内容 |
| --- | --- |
| 可用模型 | qwen/qwen3.8-27b、openai/gpt-oss-120b、openai/gpt-oss-20b、allam-2-7b |
| 接入 | OpenAI 兼容；需国际网络环境（大陆直连易受阻） |
| Base URL | [https://api.groq.com/openai/v1](<https://api.groq.com/openai/v1>) |
| 免费类型 | 永久周期免费层 |
| 鉴权 | 需注册 Groq 账号创建 API Key（支持邮箱 / Google / GitHub，无需手机实名） |
| 免费额度 | 主力模型官方免费档 30 RPM、1000 RPD、8000 TPM、200000 TPD |
| 重置周期 | 按分钟与每日窗口自动恢复 |
| 有效期 | 长期有效 |
| 地区 | 国际（本地需开代理） |
| 支付／实名门槛 | 无需绑定信用卡、无需充值 |
| 隐私政策 | 官方默认不将 API 请求用于模型训练 |
| 核实结论 | 本机网关实测 qwen/qwen3.8-27b 连续 4 次对话（含较长中文备份方案）与 gpt-oss-120b 2 次对话全部 200 通过，延迟仅 409–1125ms。 |
| 证据状态 | 2026-12-19 国际端点探活（1157ms）+ 黑粉盒子目录验真 |

> [!warning]
> 单次超长上下文容易先撞 8000 TPM 分钟上限；大陆直连不可靠，必须配国际网络。

- 官方来源：[文档：console.groq.com · rate-limits](<https://console.groq.com/docs/rate-limits>)

![Groq 官方速率限制规则页](/obsidian-assets/free-ai-api-radar-2026-12-19/image-groq-1-662b8efc41.webp)

---

## Google Gemini API（AI Studio）

**🟢 实测通过（flash-lite 与向量均 4/4 通过）｜需 Google 账号 + 国际网络**

| 项目 | 核实内容 |
| --- | --- |
| 可用模型 | gemini-3.5-flash-lite（主力推荐）、gemini-embedding-2、gemini-3.1-flash-lite、Gemini 4 Hydrogen（限流档）；注：Gemini 4 Carbon/Neon 仅付费 |
| 接入 | 原生 REST + OpenAI 兼容层；需支持地区的国际网络 |
| Base URL | [https://generativelanguage.googleapis.com/v1beta/openai/](<https://generativelanguage.googleapis.com/v1beta/openai/>) |
| 免费类型 | 永久周期免费层（指定轻量型号） |
| 鉴权 | 需登录 Google 账号在 AI Studio 一键生成 Key |
| 免费额度 | 按模型与账户层级在 AI Studio 展示 RPM / RPD 免费配额 |
| 重置周期 | 每分钟及太平洋时间午夜重置 |
| 有效期 | 长期有效 |
| 地区 | 国际（需支持地区代理出口） |
| 支付／实名门槛 | Free 层级无需绑定信用卡 |
| 隐私政策 | ⚠️ 官方定价页明确：Free 层级输入输出会被用于改进 Google 产品与模型 |
| 核实结论 | gemini-3.5-flash-lite 四次对话（621–1387ms）与 gemini-embedding-2 四次向量（495–785ms）全部 200 通过；但 gemini-3.6-flash 与 gemma-4-31b-it 高峰期多次弹出 HTTP 503 High Demand。 |
| 证据状态 | 2026-11-27 官方定价页核实 + 本机真实请求通过 |

> [!warning]
> 切勿把需要付费的 Gemini 4 Carbon/Neon 当免费模型调；免费层勿传私密商业代码。

- 官方来源：[价格说明：ai.google.dev · pricing](<https://ai.google.dev/gemini-api/docs/pricing>)

![Google Gemini API 官方定价页（右侧可见 Gemini 4 系列及 Free 层数据训练说明）](/obsidian-assets/free-ai-api-radar-2026-12-19/image-gemini-1-50221b8c6a.webp)

---

## OpenRouter（零价聚合池）

**🟢 精选可调通（12-19 实测 477 款中 11 款有效零价端点，新上 glm-5.3:free，揪出 1 款 <75% 宕机暗雷）**

| 项目 | 核实内容 |
| --- | --- |
| 可用模型 | 高可用在架：google/gemma-4-31b-it:free（99.86%）、recursive/flint-v1.1:free（99.93%）、scaledown/toolcall-fast:free（98.26%）、nvidia/nemotron-3.5-lightning:free（98.13%）、nvidia/nemotron-3-ultra-550b-a55b:free（90.56%）、z-ai/glm-5.3:free（85.06%，1048576 上下文）；⚠️ 高频限流/宕机备胎：nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free（71.67%，30m 为 0%） |
| 接入 | OpenAI 兼容；2026-12-19 大陆直连 /api/v1/models 实测 200 OK（903ms） |
| Base URL | [https://openrouter.ai/api/v1](<https://openrouter.ai/api/v1>) |
| 免费类型 | 指定 :free 零价变体 |
| 鉴权 | 需注册账号创建 Key（邮箱 / Google / GitHub 登录） |
| 免费额度 | 免费账户约 20 RPM、50 次/日（充过 10 credits 账户日限 1000 次） |
| 重置周期 | 按日重置，叠加单供应商实时限流 |
| 有效期 | 随上游合作随时上下架（Recraft 免费生图已标 2026-11-28 下架） |
| 地区 | 国际（国内直连可通） |
| 支付／实名门槛 | 无需信用卡；但账户若出现负余额会锁死免费调用 |
| 隐私政策 | ⚠️ 免费端点上游普遍记录提示词用于产品改进 |
| 核实结论 | 12 月 19 日逐一核验端点面板：上月 ernie-5.5-flash-preview:free 与 Recraft 免费生图已下架，新增百万上下文 z-ai/glm-5.3:free（Decart 承载）；~z-ai/glm-latest:free 与 ~recursive/flint-latest:free 两个动态别名查端点返回 404，nemotron-3-nano-omni-30b:free 跌破 75% 红线（71.67%）。 |
| 证据状态 | 2026-12-19 全站 477 模型扫描 + 逐端点可用率面板实测（903ms） |

> [!warning]
> 11 款有效零价模型 100% 为单供应商（eps=1）承载，严禁在生产脚本里硬编码单一 :free 模型，必须配自动 429/502 降级路由。

- 官方来源：[查看页面：openrouter.ai · models](<https://openrouter.ai/models?max_price=0>)
- 官方来源：[文档：openrouter.ai · limits](<https://openrouter.ai/docs/api-reference/limits>)

![2026-12-19 OpenRouter 零价端点可用率实测与 <75% 熔断排雷表](/obsidian-assets/free-ai-api-radar-2026-12-19/image-openrouter-1-c702624c91.webp)

![黑粉盒子连续 3 日（12.15–12.19）125 个候选接口巡检与直连延迟](/obsidian-assets/free-ai-api-radar-2026-12-19/image-openrouter-2-a8ce898eef.webp)

---

## 智谱开放平台 BigModel（国内直连首选）

**🟢 官方永久免费政策确认（12-19 大陆直连探活 68ms）｜需 +86 手机号 + 实名认证**

| 项目 | 核实内容 |
| --- | --- |
| 可用模型 | GLM-4.7-Flash（30B·200K 上下文）、GLM-4.6V-Flash（128K 多模态）、GLM-4-Flash-250414、CogView-3-Flash（生图） |
| 接入 | OpenAI 兼容；2026-12-19 大陆原生直连端点探活仅 68ms，无需代理 |
| Base URL | [https://open.bigmodel.cn/api/paas/v4](<https://open.bigmodel.cn/api/paas/v4>) |
| 免费类型 | 永久免费型号 + 新户 2000 万 Tokens 体验包 |
| 鉴权 | 需 +86 中国手机号短信验证码登录（或微信扫码）并创建 API Key |
| 免费额度 | 上述 Flash 系列单价为 0，按账号等级（V0–V3）限制同时在途并发请求数 |
| 重置周期 | 并发连接完成即释放，无日总额上限 |
| 有效期 | 长期有效（旧 GLM-4.5-Flash 与 GLM-Z1-Flash 已下线迁移） |
| 地区 | 国产（国内直连） |
| 支付／实名门槛 | 无需信用卡；API 调用需完成国内实名认证 |
| 隐私政策 | ✅ 官方协议明确默认不将用户 API 输入输出用于模型训练 |
| 核实结论 | 内置浏览器核查因需 +86 手机短信验证码未越权代登，但官方免费文档与价格表完整确认 GLM-4.7-Flash 永久免费，大陆直连端点探活 137ms。 |
| 证据状态 | 2026-12-19 直连端点探活（68ms）+ 官方免费模型文档核实 |

> [!warning]
> 注意区分免费后缀：GLM-5.3-Flash 与 GLM-5.4 均为收费模型，写错名字会直接扣体验金或余额。

- 官方来源：[文档：docs.bigmodel.cn · glm-4.7-flash](<https://docs.bigmodel.cn/cn/guide/models/free/glm-4.7-flash>)

![智谱开放文档：GLM-4.7-Flash（200K 上下文、支持工具调用与思考模式）](/obsidian-assets/free-ai-api-radar-2026-12-19/image-zhipu-1-4b3f91b182.webp)

---

## 魔搭 ModelScope API-Inference

**🟢 官方每日魔粒免费池确认（12-19 大陆直连 200 OK 106ms）｜需 +86 手机 + 绑实名阿里云**

| 项目 | 核实内容 |
| --- | --- |
| 可用模型 | Kimi-K3.1-Pro、DeepSeek-V4.1-Flash-1017、Qwen3.8-27B、GLM-5.3-Flash 等开源与国产热门模型 |
| 接入 | OpenAI 兼容；2026-12-19 大陆直连 /v1/models 实测 200 OK（106ms） |
| Base URL | [https://api-inference.modelscope.cn/v1/](<https://api-inference.modelscope.cn/v1/>) |
| 免费类型 | 每日登录领取「魔粒」免费兑换 |
| 鉴权 | 需 +86 手机号注册魔搭、验证邮箱，并强制绑定已实名认证的阿里云账号 |
| 免费额度 | 每日登录送 200 短期魔粒 + 绑阿里云加送 50 短期魔粒/日（约合每日免费调 125–500 次） |
| 重置周期 | 每日登录刷新（短期魔粒 24 小时有效） |
| 有效期 | 长期开放（面向开发者单并发体验） |
| 地区 | 国产（国内直连） |
| 支付／实名门槛 | 无需信用卡，必须完成阿里云实名认证绑定 |
| 隐私政策 | ⚠️ 通用协议未对免费推理接口作单独零留存免训练承诺 |
| 核实结论 | 想在国内免代理白嫖 Kimi K3.1 Pro 或 Qwen3.8-27B 级别大模型，魔搭是目前给得很大方的官方正规路子，前提是你愿意完成阿里云实名绑定并每天登录领魔粒。 |
| 证据状态 | 2026-12-19 大陆直连列表 200 OK（106ms）+ 官方魔粒规则核实 |

> [!warning]
> 动态单并发限流，不能当商业后端高并发接口；短期魔粒不登录领取不会自动累加。

- 官方来源：[文档：modelscope.cn · intro](<https://modelscope.cn/docs/model-service/API-Inference/intro>)

![魔搭 API-Inference 官方页：登录送 200 魔粒及绑定实名阿里云账号要求](/obsidian-assets/free-ai-api-radar-2026-12-19/image-modelscope-1-8023031cad.webp)

---

## NVIDIA NIM（build.nvidia.com）

**🟡 官方 36 款免费开发端点在架（12-19 直连列表 200 OK 1169ms）｜需邮箱注册验证**

| 项目 | 核实内容 |
| --- | --- |
| 可用模型 | 36 个标注 Free Endpoint 的模型（含 kimi-k3.1-pro、Mistral Large 4、nemotron-3.5-super-vl-120b 等） |
| 接入 | OpenAI 兼容；2026-12-19 接口直连 /v1/models 实测 200 OK（1169ms） |
| Base URL | [https://integrate.api.nvidia.com/v1](<https://integrate.api.nvidia.com/v1>) |
| 免费类型 | 开发者原型免费端点（不按 token 计费） |
| 鉴权 | 需邮箱注册并验证加入 NVIDIA Developer Program 生成 API Key |
| 免费额度 | 免费端点最高限流约 40 RPM，账户级开发配额由控制台管理 |
| 重置周期 | 按分钟速率窗口控制 |
| 有效期 | 开发者测试期有效 |
| 地区 | 国际（接口直连可通） |
| 支付／实名门槛 | 无需绑定信用卡 |
| 隐私政策 | ⚠️ 官方明确记录输入输出用于改进 NVIDIA 产品与 AI 模型 |
| 核实结论 | 适合需要免费试用超大参数前沿开源模型的个人开发者，只需邮箱验证免绑卡，但注意数据会被记录。 |
| 证据状态 | 2026-12-19 /v1/models 实测 200 OK（1169ms）+ 官方模型中心核实 |

> [!warning]
> 仅限带 Free Endpoint 标签的模型免费，且严禁投入生产环境。

- 官方来源：[查看页面：build.nvidia.com · models](<https://build.nvidia.com/models>)

![NVIDIA Build 模型中心（筛选 Free Endpoint 共 36 款模型）](/obsidian-assets/free-ai-api-radar-2026-12-19/image-nvidia-1-9289d158d0.webp)

---

## OVHcloud AI Endpoints（免注册免密公共接口）

**🟡 免 Key 公共接口存活（12-19 直连列表 200 OK 647ms，单 IP 突发限流严格）**

| 项目 | 核实内容 |
| --- | --- |
| 可用模型 | Qwen3.8-27B、gpt-oss-120b、Mistral-Small-3.2-24B-Instruct-2506、bge-m3（1024 维向量）等 |
| 接入 | OpenAI 兼容；免注册免 Key，2026-12-19 大陆直连 /v1/models 实测 200 OK（647ms） |
| Base URL | [https://oai.endpoints.kepler.ai.cloud.ovh.net/v1](<https://oai.endpoints.kepler.ai.cloud.ovh.net/v1>) |
| 免费类型 | 公开免密试用接口（严格单 IP 限频） |
| 鉴权 | 匿名层无需任何注册或 Key；高频使用需注册 OVH Public Cloud 账户建 Token |
| 免费额度 | 匿名 IP 约 2 RPM 且带严格时段配额（超限 retry_after 约 2967537ms 即约 49 分钟） |
| 重置周期 | 按单 IP 冷却窗口恢复 |
| 有效期 | 官方公开体验期 |
| 地区 | 国际（欧洲节点，国内直连可用） |
| 支付／实名门槛 | 匿名体验零门槛；正式云账户需欧区/国际支付验证 |
| 隐私政策 | 公共匿名接口请勿传入任何敏感信息 |
| 核实结论 | 本机中国大陆直连免 Key 请求 Qwen3.8-27B（1415ms）、gpt-oss-120b（2090ms）与 bge-m3 向量（1087ms）首轮均成功返回真实结果，随后立即触发单 IP 429 冷却。 |
| 证据状态 | 2026-12-19 直连免密列表探活 200 OK（647ms）+ 单 IP 49 分钟冷却规则 |

> [!warning]
> 仅适合写脚本时零配置跑通第一条 Demo，绝对扛不住连续对话或 Agent 循环。

- 官方来源：[查看页面：endpoints.ai.cloud.ovh.net](<https://endpoints.ai.cloud.ovh.net/>)

![OVHcloud AI Endpoints 官网（明确标注 no sign-up required 与免费模型卡片）](/obsidian-assets/free-ai-api-radar-2026-12-19/image-ovhcloud-1-ba906871f2.webp)

---

## Pollinations（免注册免密社区接口）

**🟡 免 Key 社区接口存活（12-19 直连模型列表 200 OK 806ms，匿名每 45 秒限 1 条）**

| 项目 | 核实内容 |
| --- | --- |
| 可用模型 | openai 等社区聚合文本与基础图像接口 |
| 接入 | OpenAI 兼容；2026-12-19 直连 /models 实测 200 OK（806ms） |
| Base URL | [查看页面：text.pollinations.ai · openai](<https://text.pollinations.ai/openai>) |
| 免费类型 | 免 Key 公共接口（或免费注册 Key 提额） |
| 鉴权 | 匿名直调免注册免 Key；前往 enter.pollinations.ai 注册免费 Key 可解除 45s 限制 |
| 免费额度 | 匿名每 IP 每 45 秒限 1 次回复（超频返回 HTTP 402 FREE_LIMIT） |
| 重置周期 | 45 秒间隔滚动恢复 |
| 有效期 | 社区尽力提供 |
| 地区 | 国际（国内直连较慢但可用） |
| 支付／实名门槛 | 无需信用卡 |
| 隐私政策 | 公开社区网关，严禁发送隐私或敏感代码 |
| 核实结论 | 本机大陆直连 2 次与代理前 2 次均 200 成功返回，第 3 次快速请求返回 HTTP 402 明确告知新规：1 reply every 45 seconds per IP。 |
| 证据状态 | 2026-12-19 直连探活 200 OK（806ms）+ 匿名 45 秒限频核实 |

> [!warning]
> 匿名层只能慢速单句问答，高频调用必须去官网领免费 Key 或换 Groq。

- 官方来源：[查看页面：pollinations.ai](<https://pollinations.ai/>)
- 官方来源：[查看页面：enter.pollinations.ai](<https://enter.pollinations.ai/>)

![Pollinations 官方主页入口](/obsidian-assets/free-ai-api-radar-2026-12-19/image-pollinations-1-cd029e81fe.webp)

---

## 硅基流动 SiliconFlow

**🟡 官方 L0 免费政策仍在，但本机既有测试号触发 HTTP 402 余额不足拦截**

| 项目 | 核实内容 |
| --- | --- |
| 可用模型 | Qwen/Qwen2.5-7B-Instruct、Qwen/Qwen3-8B、BAAI/bge-m3、PaddlePaddle/PaddleOCR-VL-1.5、FunAudioLLM/SenseVoiceSmall |
| 接入 | OpenAI 兼容；2026-12-19 大陆直连端点探活 129ms |
| Base URL | [https://api.siliconflow.cn/v1](<https://api.siliconflow.cn/v1>) |
| 免费类型 | 实名账户指定 L0 模型零价调用 |
| 鉴权 | 需 +86 手机号注册并完成实名认证 |
| 免费额度 | L0 免费模型固定限流：对话 1000 RPM / 50000–80000 TPM，向量 2000 RPM / 500000 TPM |
| 重置周期 | 按分钟与日窗口滚动恢复 |
| 有效期 | 长期有效 |
| 地区 | 国产（国内直连） |
| 支付／实名门槛 | 无需信用卡，强制要求实名认证；注意账户欠费会阻断免费模型 |
| 隐私政策 | 按国内标准云 API 协议执行 |
| 核实结论 | 官方文档仍明确实名后免费模型消耗为 0，但本机绑定的旧账户本次请求 Qwen/Qwen2.5-7B-Instruct 与 PaddleOCR-VL-1.5 均返回 HTTP 402（code 30001），说明不能盲目假设有 Key 就永远能调通。 |
| 证据状态 | 2026-12-19 直连探活（129ms）+ 官方 L0 免费与欠费 402 规则核实 |

> [!warning]
> 最容易踩坑的是同名模型前加了 Pro/ 或 LoRA/ 前缀变成收费版，一旦把赠金扣穿就会触发 402。

- 官方来源：[文档：docs.siliconflow.cn · rate-limit-and-upgradation](<https://docs.siliconflow.cn/cn/userguide/faqs/rate-limit-and-upgradation>)

![硅基流动官方文档：实名认证后免费模型调用账单消耗为 0](/obsidian-assets/free-ai-api-radar-2026-12-19/image-siliconflow-1-cbf0a2373f.webp)

---

## Cloudflare Workers AI

**🟡 官方每日 10000 Neurons 免费重置确认｜适合轻量边缘小模型与向量**

| 项目 | 核实内容 |
| --- | --- |
| 可用模型 | Workers Free 开放的轻量开源对话、翻译与 Embedding 模型 |
| 接入 | Cloudflare REST（含专属 account_id）或 Worker 绑定；直连 743ms / 代理 544ms |
| Base URL | `https://api.cloudflare.com/client/v4/accounts/{account_id}/ai/run/{model}` |
| 免费类型 | 每日重置免费算力包 |
| 鉴权 | 需注册 Cloudflare 账号获取 Account ID 与 API Token |
| 免费额度 | 每天合计 10000 Neurons 免费（按算力计而非直接等于 token 数） |
| 重置周期 | 每天 00:00 UTC 自动清零恢复 |
| 有效期 | 长期有效 |
| 地区 | 国际（国内直连可通） |
| 支付／实名门槛 | Workers Free 计划免绑卡（超额即停不产生账单）；部分大模型需绑卡升级 Paid |
| 隐私政策 | 默认不将客户推理负载用于训练模型 |
| 核实结论 | 适合本来就在用 Cloudflare Workers 部署个人小工具或博客接口的开发者顺手白嫖，日均约百来次短对话够用。 |
| 证据状态 | 2026-11-27 官方定价文档截图核实 |

> [!warning]
> 接口 URL 结构带 account_id，接到标准 OpenAI 客户端前需确认兼容路径。

- 官方来源：[价格说明：developers.cloudflare.com · pricing](<https://developers.cloudflare.com/workers-ai/platform/pricing/>)

![Cloudflare Workers AI 官方定价页（每日 10,000 Neurons 免费重置）](/obsidian-assets/free-ai-api-radar-2026-12-19/image-cloudflare-1-88d47928ef.webp)

---

## Cerebras Cloud（免卡免费层已取消）

**🟠 门槛收紧：必须绑定信用卡才给一次性 $5 / 30 天试用**

| 项目 | 核实内容 |
| --- | --- |
| 可用模型 | qwen-3.8-27b（300 RPM）、gpt-oss-120b（5 RPM / 1M TPD） |
| 接入 | OpenAI 兼容；登录受 reCAPTCHA 保护，需国际网络 |
| Base URL | [https://api.cerebras.ai/v1](<https://api.cerebras.ai/v1>) |
| 免费类型 | 绑卡一次性 30 天试用金 |
| 鉴权 | 需国际网络注册账号、过 reCAPTCHA 并绑定有效支付方式 |
| 免费额度 | 绑卡验证后发放一次性 $5 Free Trial（30 天有效） |
| 重置周期 | 一次性试用，到期或用尽即暂停，不按月重置 |
| 有效期 | 激活后 30 天 |
| 地区 | 国际（需代理 + 外币卡） |
| 支付／实名门槛 | ⚠️ 必须绑定有效信用卡/支付方式才能激活试用额度 |
| 隐私政策 | ✅ 官方承诺零留存且绝不用于模型训练 |
| 核实结论 | 虽然推理速度极快且隐私条款极佳，但取消免绑卡免费档后已不再适合国内无外币卡用户长期白嫖。 |
| 证据状态 | 2026-11-27 官方定价与限流文档核实 |

> [!warning]
> 不要再按旧攻略去空手注册找免费 Key；好在 $5 用完会自动停机，不买 PayGo 不会反撸扣费。

- 官方来源：[价格说明：www.cerebras.ai · pricing](<https://www.cerebras.ai/pricing>)
- 官方来源：[文档：inference-docs.cerebras.ai · rate-limits](<https://inference-docs.cerebras.ai/support/rate-limits>)

![Cerebras 官方速率限制与层级说明文档](/obsidian-assets/free-ai-api-radar-2026-12-19/image-cerebras-1-6e36af8e4a.webp)

---

## Mistral AI La Plateforme（免费 API 已取消）

**🔴 踩坑劝退：原 Experiment 免费 API 已取消，创建 API Key 必须绑卡付费**

| 项目 | 核实内容 |
| --- | --- |
| 可用模型 | 无免费 API 模型（Free mode 仅限网页端 Vibe / Studio 试用） |
| 接入 | OpenAI 兼容；需国际网络且强制要求开通计费 |
| Base URL | [https://api.mistral.ai/v1](<https://api.mistral.ai/v1>) |
| 免费类型 | 已无免费 API 层 |
| 鉴权 | 注册账号后若要创建 API Key 必须先激活 Billing 并绑定信用卡 |
| 免费额度 | API 端 0 免费额度（全部走 Pay-as-you-go 按量计费） |
| 重置周期 | 不适用 |
| 有效期 | 已取消免费 API |
| 地区 | 国际 |
| 支付／实名门槛 | 🔴 强制绑定支付方式并开启按量计费才允许建 API Key |
| 隐私政策 | Free/Pro 默认允许用于训练改进，需手动在设置中 Opt-out 关闭 |
| 核实结论 | 全网大量旧白嫖清单还在把 Mistral / Codestral 列为免卡神站，本次核查官方文档实锤 Free mode 已彻底踢除 API 权限。 |
| 证据状态 | 2026-11-27 官方 Usage and limits 文档实锤截图 |

> [!warning]
> 绑卡开通后就是真金白银按量扣费，不再属于免费白嫖范畴。

- 官方来源：[文档：docs.mistral.ai · usage-limits](<https://docs.mistral.ai/admin/billing-usage/usage-limits>)

![Mistral 官方文档明确写明：Free mode 不包含 API 访问权限，建 Key 需激活计费](/obsidian-assets/free-ai-api-radar-2026-12-19/image-mistral-1-24a872ebfc.webp)

---

## Hugging Face Inference Providers（月赠已取消）

**🔴 踩坑劝退：免费用户月度额度已归零（None），旧 $0.10/月已失效**

| 项目 | 核实内容 |
| --- | --- |
| 可用模型 | 无免费托管推理额度 |
| 接入 | OpenAI 兼容；需国际网络且需充值或订 PRO |
| Base URL | [https://router.huggingface.co/v1](<https://router.huggingface.co/v1>) |
| 免费类型 | 已取消免费账户月赠 |
| 鉴权 | 免费注册账号已无推理赠金，需买 credits 或升 PRO（$9/月） |
| 免费额度 | Free Users 月度赠送额度 = None |
| 重置周期 | 无 |
| 有效期 | 免费层已停供 |
| 地区 | 国际 |
| 支付／实名门槛 | 🔴 必须充值或付费订阅才可调用托管推理 API |
| 隐私政策 | 按具体下游推理商条款执行 |
| 核实结论 | 网页逛 Spaces Demo 依然免费，但拿免费 HF Token 调 router.huggingface.co 的路子已经彻底堵死。 |
| 证据状态 | 2026-11-27 官方 Pricing 页核实截图 |

> [!warning]
> 旧脚本继续调会直接报额度不足。

- 官方来源：[价格说明：huggingface.co · pricing](<https://huggingface.co/docs/inference-providers/pricing>)

![Hugging Face 官方定价页：Free Users 月度额度明确为 None](/obsidian-assets/free-ai-api-radar-2026-12-19/image-huggingface-1-28dd00a429.webp)

---

## GitHub Models（独立免费推理 API 已退役）

**🔴 已退役：本机持有效 GitHub Token 复测确认不再返回大模型补全**

| 项目 | 核实内容 |
| --- | --- |
| 可用模型 | 独立 API 已下线（仅保留编辑器内 Copilot 自身体系） |
| 接入 | 已停服 |
| Base URL | [查看页面：models.github.ai · inference](<https://models.github.ai/inference>) |
| 免费类型 | 已退役 |
| 鉴权 | 原 GitHub PAT 免卡调 GPT-4 接口已于 2026-07-30 退役 |
| 免费额度 | 无 |
| 重置周期 | 无 |
| 有效期 | 已于 2026-07-30 退役 |
| 地区 | 国际 |
| 支付／实名门槛 | 不适用 |
| 隐私政策 | 不适用 |
| 核实结论 | 本机实测请求 /catalog/models 仅返回 4 字节空数组，POST 推理仅回 2 字节纯文本 OK 而非对话 JSON，彻底印证退役事实。 |
| 证据状态 | 2026-11-27 官方退役说明 + 本机 GITHUB_TOKEN 实测验证 |

> [!warning]
> 看到还在教用 GitHub Token 白嫖 GPT-4 API 的过时文章可直接划走。

- 官方来源：[文档：docs.github.com · github-models](<https://docs.github.com/en/github-models>)
- 官方来源：[查看页面：hyphentech.top · free-ai-api-radar-2026-09-23](<https://hyphentech.top/free-ai-api-radar-2026-12-19/>)

![黑粉科技官网 9 月 23 日上期雷达存档对照](/obsidian-assets/free-ai-api-radar-2026-12-19/image-github-models-1-a6a04a3f54.webp)

---

## 重点提醒

- ⚠️ 单供应商熔断预警：OpenRouter 全部 11 款有效 :free 模型均为单供应商（eps=1）承载；其中 nemotron-3-nano-omni-30b-a3b-reasoning:free 可用率仅 71.67%（<75% 红线，高频 429/502 仅作降级备胎），scaledown/toolcall:free 处于 status -2 降级态（95.21%），必须经黑粉盒子自动故障转移切流。
- 硅基流动（直连探活 129ms）虽保留实名 L0 免费模型，但账户一旦因误调 Pro/ 前缀模型导致欠费就会触发 HTTP 402（code 30001）全局拦截。
- 商业代码隐私红线：Google AI Studio 免费层、NVIDIA NIM（直连探活 1169ms，36 款 Free Endpoint）及 OpenRouter 免费节点均会记录输入输出；私密代码只走智谱或本机 LocalBrain。

## 我的接入优先级

- 第一顺位（速度与工具调用兼顾，需国际网络 + 邮箱/Google 免卡注册）：Groq + Google Gemini 3.5 Flash-Lite。
- 第二顺位（国内直连零代理，需 +86 手机号 + 实名认证）：智谱 GLM-4.7-Flash + 魔搭每日魔粒池。
- 第三顺位（超长上下文补充，需免卡注册 + 自动容错路由）：OpenRouter 在架零价模型（经黑粉盒子自动冷却降级）。
- 第四顺位（零账单绝对隐私终极兜底）：M5 Pro / 本地电脑跑 Ollama、MLX 与方寸智匣 LocalBrain。

> [!summary] 最终结论
> 2026 年 12 月下旬的免费大模型 API 拼的不是谁收藏的网址多，而是谁盯住了实时可用率：国内直连认准智谱 GLM-4.7-Flash（68ms）与魔搭魔粒（106ms），国际免卡认准 Groq、Gemini 3.5 Flash-Lite 与 OpenRouter 可用率 >90% 的在架款，把低于 75% 的单点故障型号交给黑粉盒子自动熔断降级，核心隐私任务留给本地开源权重。


---

## 🧰 我做的工具

这些工具都由我持续维护，macOS / Windows / Linux 免费下载；版本更新与已知边界以官方发行页为准。

> [!info] 黑粉盒子 HyphenBox
> **状态：** 正式迭代
>
> 免费大模型 API 雷达与本地统一路由：持续复测可用性，统一本地接口，密钥只存本机。
>
> [下载与更新：黑粉盒子 HyphenBox](https://github.com/HackerChi-Hub/hyphenbox-release/releases)

> [!info] 方寸智匣 LocalBrain
> **状态：** 正式迭代
>
> 本地 AI 工作台与多模态 MCP 工具箱：本地大模型、语音转写、配音、生图、视频与桌面操控一站接入。
>
> [下载与更新：方寸智匣 LocalBrain](https://github.com/HackerChi-Hub/localbrain-releases/releases)

---

> [!quote] 黑粉科技
> **让AI成为你的超能力**
> 本地部署 · 免费白嫖 · 安全与底层原理 · 自制软件
> [黑粉科技](https://hyphentech.top)
