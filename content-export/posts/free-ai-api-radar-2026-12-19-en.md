---
title: "December Free Large Model API Red and Black Rankings: 3-Day Availability Test"
slug: free-ai-api-radar-2026-12-19-en
status: published
lang: en
translation_of: free-ai-api-radar-2026-12-19
translation_source: machine
source_sha256: cc573f8894497ceb
date: 2026-12-19
updated: 2026-12-19
summary: "Based on HyphenBox's continuous inspection over three days (12.15–19) of 125 candidate entry points and the OpenRouter endpoint availability panel, we screened out the true card-free red list and identified <75% of the uninterrupted hidden risks."
categories:
  - Resources
tags:
  - AI
  - Free resources
cover: "/obsidian-assets/free-ai-api-radar-2026-12-19/cover-14975d3d28.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
article_type: "article"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/free-ai-api-radar-2026-12-19/) is authoritative.

> [!abstract]
> Special topic date: 2026-12-19 · Second review: 2026-12-19
> HyphenTech

> [!tip]
> In late December 2026, I used the HyphenBox directory inspection robot to automatically retest 125 free internet-circulated interfaces for three consecutive days (from 2026.12.15.1 to 2026.12.18.1). On the morning of 2026-12-19, I ran real-time endpoint availability and latency probing across 477 OpenRouter models and mainstream official platforms: among the 477 models, only 13 had the :free suffix (2 of which included). The latest generic alias endpoint is directly 404, with only 11 genuine zero-price endpoints, 100% hosted by a single vendor. The baidu/ernie-5.5-flash-preview:free and Recraft free raw images that were still on sale last month have been removed, while the newly listed z-ai/glm-5.3:free and crashed models below the 75% redline must carefully check actual test data before connecting.

> [!warning]
> Strictly enforce the v2.1 availability demining hard gate: Any free endpoint with availability dropping below 75% in the past 1–3 days or experiencing real-time abnormal status (such as the recently caught nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free only 71.67% and 0% availability in the past 30 minutes) will be kicked out of the main recommendation, and prominent bets will only be used as backup downgrades.

## How do I retest, and where exactly is the free option stuck here?

　　Let's first look at the harsh reality of three consecutive days of inspection: 125 candidate interfaces collected from various "free access lists" circulating online. After HyphenBox ran three rounds of probes on 2026.12.15.1, 2026.12.16.1, and 2026.12.18.1, there were 52 non-publicly usable standard inference addresses, 5 paths invalid, 3 completely unconnected, and 50 forced authentication or card binding. Truly key-free and naked access to the community is extremely rare. At the big tech level, Mistral's free API, Hugging Face monthly credit, and GitHub Models independent interface remain suspended, while Cerebras continues to lock foreign currency cards for a one-time $5 30-day trial.

　　Breaking down the OpenRouter endpoint panel data just pulled back early morning on 2026-12-19 (477 models site-wide, interface probe live 903ms): 11 real on-shelf :free models, all handled by only one upstream vendor (eps=1) at a single point. Among them, the highlights that emerged in December were z-ai/glm-5.3: free (1048576 words with millions of contexts, carried by a single Decart node, with a 1-day availability rate of 85.06%) and recursive/flint-v1.1: free (262144 context, availability rate 99.93%), scaledown/toolcall-fast: free (availability rate 98.26%); Evergreens google/gemma-4-31b-it:free (99.86%), nvidia/nemotron-3.5-lightning:free (98.13%), and nvidia/nemotron-3-ultra-ultra-550b-a55b:free (90.56%) remain strong. But avoid nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free—its availability dropped to 0% in nearly 30 minutes today, and 24-hour availability dropped to 71.67% (status -5 crash), meaning code execution will inevitably cause errors!

　　The selection of feeds by domestic direct connection and international network lines is very clear: in domestic agent-free environments, Zhipu BigModel (2026-12-19 direct connection probe only 68ms, GLM-4.7-Flash 200K permanently free and default no data training) and Moda ModelScope (direct connection /v1/models 200 OK, only 106ms, daily fee 250 Moli tuned Kimi-K3.1-Pro) firmly hold the two aces; international network without card binding environment, Groq (probe activation 1157ms, qwen/qwen 3.8-27b 30 RPM) and Google AI Studio (gemini-3.5-flash-lite and gemini-embedding-2) remain the most stable main forces; For zero-registration temporary single-thread scripts, use OVHcloud (direct connection 200 OK 647ms) or Pollinations (direct connection 200 OK 806ms).

## In short, I recommend it

- 🟢 Main international network cards without binding required: Groq (qwen/qwen3.8-27b / gpt-oss-120b, 30 RPM ultra-fast card-free) + Google Gemini API (gemini-3.5-flash-lite and gemini-embedding-2 stable and free) + OpenRouter selected high availability models (gemma-4-31b-it: free 99.86%, nemotron-3.5-lightning: free 98.13%, newly listed z-ai/glm-5.3: free 85.06%).
- 🟢 Domestic direct connection without agent main feature: Zhipu BigModel (direct connection 68ms, +86 phone real-name GLM-4.7-Flash 200K free and no training by default) + Moda ModelScope (direct connection 106ms, linked to Alibaba Cloud real-name and daily pay 250 Moli Tune Kimi-K3.1-Pro).
- 🟡 Zero-registration password-free single emergency response: OVHcloud AI Endpoints (direct connection 647ms) and Pollinations (direct connection 806ms), but are subject to a single IP of 429 cooldown of about 49 minutes and a hard limit of 1 reply every 45 seconds, respectively.
- 🔴 Key Warnings and Warnings for December: ⚠️ OpenRouter's nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free usability dropped to 71.67% (30m is 0%, status -5), strictly prohibited as a main force, wildcards like ~z-ai/glm-latest:free directly check endpoints to 404, ernie-5.5-flash-preview:free has been removed; Mistral / HF / GitHub Models have no free API, Cerebras forces foreign currency card binding.

## Verify and check quickly

| Platform | Currently verified |
| --- | --- |
| Groq (Overseas Speed Mainstay) | 🟢 Tested pass (4/4 requests 200 OK, 409–1125ms) | requires card-free registration + international network |
| Google Gemini API (AI Studio) | 🟢 Tested and passed (both flash-lite and vector 4/4 passed) | Requires Google account + international network |
| OpenRouter (zero-price aggregation pool) | 🟢 Selected Adjustable Options (tested from 2012-19, 11 out of 477 models have valid zero-price endpoints, newly added GLM-5.3: Free, found 1 model <75% crash and hidden issues) |
| Zhipu Open Platform BigModel (the preferred direct connection in China) | 🟢 Official permanent free policy confirmation (12-19 Mainland China direct connection to Tanhuo 68ms) | Requires +86 mobile number + real-name authentication |
| Pairing with the ModelScope API-Inference | 🟢 Official daily Moli free pool confirmed (12-19 mainland direct connection, 200 OK 106ms) | requires +86 phone + real-name Alibaba Cloud binding |
| NVIDIA NIM (build.nvidia.com) | 🟡 Official 36 free development endpoints available (12-19 direct connection list, 200 OK, 1169ms) | Email registration verification required |
| OVHcloud AI Endpoints (no registration, no password, no password) public interface) | 🟡 Key-free public interface survival (12-19 direct connection list, 200 OK, 647ms, strict single-IP burst rate limiting) |
| Pollinations (no registration, no passwords required, no confidentiality community interface) | 🟡 Key-free community interface survival (12-19 direct connection to model list 200 OK 806ms, anonymous limit 1 entry every 45 seconds) |
| SiliconFlow | 🟡 The official L0 free policy remains, but the existing test number on the local device triggers HTTP 402 insufficient balance interception |
| Cloudflare Workers AI | 🟡 Official daily 10,000 Neurons free reset confirmation | Suitable for lightweight edge small models and vectors |
| Cerebras Cloud (Card-free free tier has been canceled) | 🟠 Tightening threshold: a credit card must be linked to receive a one-time $5 / 30-day trial |
| Mistral AI La Plateforme (free API discontinued) | 🔴 Pitfall discouragement: The original free Experiment API has been canceled; creating an API Key requires a card to pay for it |
| Hugging Face Inference Providers (monthly gift cancelled) | 🔴 Pitfall Warning: Free users' monthly quota has been reset to zero (None), and the old $0.10/month is no longer valid |
| GitHub Models (independent free inference API retired) | 🔴 Retired: Local device holding valid GitHub Token after retesting and confirmation will no longer return to large model completion |

> Topic date: 2026-12-19; status review on 2026-12-19

> [!warning]
> Only officially and legally publicly available developer free tiers and password-free experience endpoints are included; Truthfully label +86 phone number, real-name authentication, international network or credit card thresholds, zero black and gray industry transit stations.

---

## Groq (Overseas Speed Mainstay)

🟢 ** Tested pass (4/4 requests 200 OK, 409–1125ms) | Card-free registration + international network required**

| Project | Verify the content |
| --- | --- |
| Available models | qwen/qwen3.8-27b, openai/gpt-oss-120b, openai/gpt-oss-20b, allam-2-7b |
| Access | OpenAI compatible; Requires an international network environment (direct connections from mainland China are easily blocked) |
| Base URL | [https://api.groq.com/openai/v1](<https://api.groq.com/openai/v1>) |
| Free type | Perpetual free tier |
| Verify authority | Register a Groq account to create an API Key (supports email / Google / GitHub, no phone real-name required) |
| Free limit | The official free mode for the main model is 30 RPM, 1000 RPD, 8000 TPM, and 200,000 TPD |
| Reset cycle | Automatically restores by minute and daily windows |
| Expiration date | Long-term effectiveness |
| Region | International (local agent required) |
| Payment/real-name thresholds | No need to bind a credit card or recharge money |
| Privacy Policy | By default, API requests are not used for model training |
| Verify the conclusions | Local gateway tests show QWEN/QWEN3.8-27B with 4 consecutive sessions (including longer Chinese backup schemes) and 2 conversations with gpt-oss-120b with 200 passes, with latency of only 409–1125ms. |
| Evidence status | 2026-12-19 International endpoint probing (1157ms) + HyphenBox directory verification |

> [!warning]
> A single ultra-long context can first hit the 8000 TPM minute limit; Direct connections to mainland China are unreliable and require an international network.

- Official source: [Document: console.groq.com · rate-limits](<https://console.groq.com/docs/rate-limits>)

![Groq Official Rate Limit Rules Page](https://hyphentech.top/obsidian-assets/free-ai-api-radar-2026-12-19/image-groq-1-662b8efc41.webp)

---

## Google Gemini API (AI Studio)

🟢 ** Tested and passed (both flash-lite and vector 4/4 passed) | Requires Google account + international network **

| Project | Verify the content |
| --- | --- |
| Available models | gemini-3.5-flash-lite (main recommendation), gemini-embedding-2, gemini-3.1-flash-lite, gemini 4 Hydrogen (throttle mode); Note: Gemini 4 Carbon/Neon is paid only |
| Access | Native REST + OpenAI compatibility layer; International networks in supported regions |
| Base URL | [https://generativelanguage.googleapis.com/v1beta/openai/](<https://generativelanguage.googleapis.com/v1beta/openai/>) |
| Free type | Permanent cycle free tier (designated lightweight model) |
| Verify authority | You need to log in to your Google account and generate a key with one click in AI Studio |
| Free limit | Display RPM/RPD free quotas in AI Studio by model and account level |
| Reset cycle | Resets every minute and at midnight Pacific Time |
| Expiration date | Long-term effectiveness |
| Region | International (requires support for regional agent exports) |
| Payment/real-name thresholds | Free tier does not require binding a credit card |
| Privacy Policy | ⚠️ The official pricing page clearly states: Free tier inputs and outputs will be used to improve Google products and models |
| Verify the conclusions | gemini-3.5-flash-lite four-session (621–1387ms) and gemini-embedding-2 quadruple vectors (495–785ms) all passed 200; but gemini-3.6-flash and gemma-4-31b-it repeatedly popped HTTP 503 High Demand during peak periods. |
| Evidence status | 2026-11-27 Official pricing page verified + local real request approved |

> [!warning]
> Never use paid Gemini 4 Carbon/Neon as free models; Do not share private commercial code on free tiers.

- Official source: [Price details: ai.google.dev · pricing](<https://ai.google.dev/gemini-api/docs/pricing>)

![Google Gemini API Official Pricing Page (Gemini 4 series and Free tier data training instructions are available on the right)](https://hyphentech.top/obsidian-assets/free-ai-api-radar-2026-12-19/image-gemini-1-50221b8c6a.webp)

---

## OpenRouter (zero-price aggregation pool)

🟢 ** Selected Adjustable Connectivity (tested 12-19, 11 out of 477 models have valid zero-price endpoints, newly released GLM-5.3: Free, found 1 model <75% downtime hidden issues)**

| Project | Verify the content |
| --- | --- |
| Available models | High availability available on shelves: google/gemma-4-31b-it:free (99.86%), recursive/flint-v1.1:free (99.93%), scaledown/toolcall-fast:free (98.26%), nvidia/nemotron-3.5-lightning:free (98.13%), nvidia/nemotron-3-ultra-550b-a55b:free (90.56%), z-ai/glm-5.3:free (85.06%, 1048576 context); ⚠️ High-frequency current limiting/downtime backup: nvidia/nemotron-3-nano-omni-30b-a3b-reasoning: free (71.67%, 30m is 0%) |
| Access | OpenAI compatible; 2026-12-19 Mainland China direct connection /api/v1/models tested 200 OK (903ms) |
| Base URL | [https://openrouter.ai/api/v1](<https://openrouter.ai/api/v1>) |
| Free type | Specify :free zero-price variant |
| Verify authority | You need to register an account and create a key (email / Google / GitHub login) |
| Free limit | Free account about 20 RPM, 50 times per day (after recharging 10 credits, account limit 1000 times per day) |
| Reset cycle | Resets daily, with real-time traffic limits from a single supplier |
| Expiration date | Upload and download anytime in collaboration with upstream (Recraft free raw images marked as of 2026-11-28) |
| Region | International (direct domestic connection) |
| Payment/real-name thresholds | No credit card required; However, if the account has a negative balance, free calls will be locked |
| Privacy Policy | ⚠️ Free upstream endpoints commonly record prompts for product improvement |
| Verify the conclusions | On December 19, endpoint panels were checked one by one: last month's ernie-5.5-flash-preview:free and Recraft raw images have been removed, and a million contexts have been added. z-ai/glm-5.3:free (carried by Decart) has been added; ~z-ai/glm-latest:free and ~recursive/flint-latest:free dynamic aliases return 404 when checking endpoints, nemotron-3-nano-omni-30b:free fell below the 75% red line (71.67%). |
| Evidence status | 2026-12-19 Site-wide 477 model scan + endpoint-by-endpoint availability panel test (903ms) |

> [!warning]
> 11 valid zero-price models are 100% single-vendor (eps=1) bearers; hard-coded single:free models in production scripts are strictly prohibited; automatic 429/502 downgrade routing is required.

- Official source: [View page: openrouter.ai · models](<https://openrouter.ai/models?max_price=0>)
- Official source: [Document: openrouter.ai · limits](<https://openrouter.ai/docs/api-reference/limits>)

![2026-12-19 OpenRouter zero-price endpoint availability test with <75% fuse mine clearance table](https://hyphentech.top/obsidian-assets/free-ai-api-radar-2026-12-19/image-openrouter-1-c702624c91.webp)

![HyphenBox inspected 125 candidate interfaces and direct connection latency for 3 consecutive days (12.15–12.19)](https://hyphentech.top/obsidian-assets/free-ai-api-radar-2026-12-19/image-openrouter-2-a8ce898eef.webp)

---

## Zhipu Open Platform BigModel (the preferred direct connection in China)

🟢 ** Official permanent free policy confirmation (12-19 Mainland direct connection to Tanhuo 68ms) | Requires +86 mobile number + real-name authentication**

| Project | Verify the content |
| --- | --- |
| Available models | GLM-4.7-Flash (30B·200K context), GLM-4.6V-Flash (128K multimodal), GLM-4-Flash-250414, CogView-3-Flash (raw images) |
| Access | OpenAI compatible; 2026-12-19 Mainland China's native direct-connected endpoint probing only 68ms, no proxy required |
| Base URL | [https://open.bigmodel.cn/api/paas/v4](<https://open.bigmodel.cn/api/paas/v4>) |
| Free type | Permanently free model + 20 million tokens trial package for new users |
| Verify authority | You need to log in with an SMS verification code of +86 China phone number (or scan with WeChat) and create an API Key |
| Free limit | The above Flash series has a unit price of 0, with the number of simultaneous concurrent requests limited by account level (V0–V3). |
| Reset cycle | Concurrent connections are released upon completion, with no daily total limit |
| Expiration date | Long-term validity (old GLM-4.5-Flash and GLM-Z1-Flash have been discontinued and migrated) |
| Region | Domestic (Direct Domestic Connection) |
| Payment/real-name thresholds | No credit card required; API calls require domestic real-name authentication |
| Privacy Policy | ✅ The official protocol explicitly forbids user API inputs and outputs from being used for model training |
| Verify the conclusions | Built-in browser verification requires +86 SMS verification code to ensure unauthorized login, but the official free documentation and price list fully confirm that GLM-4.7-Flash is permanently free, with 137ms of direct endpoint probing in mainland China. |
| Evidence status | 2026-12-19 Direct Endpoint Probing (68ms) + Official Free Model Documentation Verification |

> [!warning]
> Note the free suffix: GLM-5.3-Flash and GLM-5.4 are both paid models, and typos will directly deduct the trial fund or balance.

- Official source: [Document: docs.bigmodel.cn · glm-4.7-flash](<https://docs.bigmodel.cn/cn/guide/models/free/glm-4.7-flash>)

![Zhipu Open Documentation: GLM-4.7-Flash (200K context, supports tool calls and thinking patterns)](https://hyphentech.top/obsidian-assets/free-ai-api-radar-2026-12-19/image-zhipu-1-4b3f91b182.webp)

---

## Pairing with the ModelScope API-Inference

🟢 ** Official daily Moli free pool confirmed (12-19 Mainland direct connection, 200 OK 106ms) | Requires +86 phone + real-name Alibaba Cloud link**

| Project | Verify the content |
| --- | --- |
| Available models | Popular open-source and domestic models such as Kimi-K3.1-Pro, DeepSeek-V4.1-Flash-1017, Qwen3.8-27B, and GLM-5.3-Flash |
| Access | OpenAI compatible; 2026-12-19 Mainland direct connection /v1/models tested 200 OK (106ms) |
| Base URL | [https://api-inference.modelscope.cn/v1/](<https://api-inference.modelscope.cn/v1/>) |
| Free type | Log in daily to claim free "Magic Seeds" redemption |
| Verify authority | You need to register with a +86 phone number to register and verify your email address, and forcibly bind a real-name verified Alibaba Cloud account |
| Free limit | Log in daily to receive 200 short-term Magic Particles + add 50 short-term Magic Seeds per day when linked to Alibaba Cloud (approximately 125–500 free adjustments per day) |
| Reset cycle | Daily login refresh (short-term Magic Particles valid for 24 hours) |
| Expiration date | Long-term open (single concurrent experience for developers) |
| Region | Domestic (Direct Domestic Connection) |
| Payment/real-name thresholds | No credit card is required; Alibaba Cloud real-name authentication binding must be completed |
| Privacy Policy | ⚠️ The universal protocol does not make a separate zero-retention and no-training commitment for the free inference interface |
| Verify the conclusions | If you want to get Kimi K3.1 Pro or Qwen 3.8-27B level large models for free in China without agents, Moda is currently a generous official and legitimate option, provided you are willing to complete Alibaba Cloud real-name binding and log in daily to claim Moli. |
| Evidence status | 2026-12-19 Mainland Direct Link List 200 OK (106ms) + Official Magic Particle Rules Verified |

> [!warning]
> Dynamic single concurrency limits and cannot be used as a commercial backend with high concurrency interfaces; In short-term periods, Moli will not be automatically accumulated without logging in.

- Official source: [Document: modelscope.cn · intro](<https://modelscope.cn/docs/model-service/API-Inference/intro>)

![Modai API-Inference Official Page: Log in to receive 200 Magic Particles and bind a real-name Alibaba Cloud account requirement](https://hyphentech.top/obsidian-assets/free-ai-api-radar-2026-12-19/image-modelscope-1-8023031cad.webp)

---

## NVIDIA NIM (build.nvidia.com)

🟡 ** Official 36 free development endpoints available (12-19 direct connection list, 200 OK, 1169ms) | Email registration verification required**

| Project | Verify the content |
| --- | --- |
| Available models | 36 models labeled Free Endpoint (including kimi-k3.1-pro, Mistral Large 4, nemotron-3.5-super-vl-120b, etc.) |
| Access | OpenAI compatible; 2026-12-19 Direct interface connection /v1/models tested 200 OK (1169ms) |
| Base URL | [https://integrate.api.nvidia.com/v1](<https://integrate.api.nvidia.com/v1>) |
| Free type | Free developer prototype endpoint (not charged by tokens) |
| Verify authority | Email registration and verification are required to join the NVIDIA Developer Program to generate API Keys |
| Free limit | The free endpoint has a maximum rate limit of about 40 RPM, and account-level development quotas are managed by the console |
| Reset cycle | Controlled by the minute rate window |
| Expiration date | Developer testing period is valid |
| Region | International (direct connection via interface) |
| Payment/real-name thresholds | No credit card binding required |
| Privacy Policy | ⚠️ The official record clearly states that inputs and outputs are used to improve NVIDIA products and AI models |
| Verify the conclusions | Suitable for individual developers who want to try cutting-edge open-source models with very large parameters for free. You only need email verification without card binding, but note that data will be recorded. |
| Evidence status | 2026-12-19 /v1/models tested 200 OK (1169ms) + verified by the official model center |

> [!warning]
> Only models labeled as Free Endpoint are free and strictly prohibited from production environments.

- Official source: [View page: build.nvidia.com · models](<https://build.nvidia.com/models>)

![NVIDIA Build Model Center (screens 36 models from Free Endpoint)](https://hyphentech.top/obsidian-assets/free-ai-api-radar-2026-12-19/image-nvidia-1-9289d158d0.webp)

---

## OVHcloud AI Endpoints (no registration, no password, no password) public interface)

🟡 ** Keyless public interface survival (12-19 direct connection list 200 OK 647ms, strict single IP burst rate limiting)**

| Project | Verify the content |
| --- | --- |
| Available models | Qwen3.8-27B, gpt-oss-120b, Mistral-Small-3.2-24B-Instruct-2506, bge-m3 (1024-dimensional vector), etc |
| Access | OpenAI compatible; No registration required, no key, 2026-12-19 Direct connection to mainland China /v1/models tested 200 OK (647ms) |
| Base URL | [https://oai.endpoints.kepler.ai.cloud.ovh.net/v1](<https://oai.endpoints.kepler.ai.cloud.ovh.net/v1>) |
| Free type | Publicly available password-free trial interface (strict single-IP frequency limiting) |
| Verify authority | The anonymous layer requires no registration or key; For high-frequency use, you need to register an OVH Public Cloud account to create a token |
| Free limit | Anonymous IP about 2 RPM with strict time quotas (over-limit retry_after about 2,967,537ms, approximately 49 minutes) |
| Reset cycle | Recovery by single IP cooling window |
| Expiration date | The official trial period is public |
| Region | International (European nodes, domestic direct connection available) |
| Payment/real-name thresholds | Anonymous experience with zero barriers; Official cloud accounts require EU/international payment verification |
| Privacy Policy | Public anonymous interface: Do not pass any sensitive information |
| Verify the conclusions | The Chinese mainland direct connection keyless request Qwen3.8-27B (1415ms), gpt-oss-120b (2090ms), and BGE-M3 vectors (1087ms) all successfully returned true results in the first round, immediately triggering single IP 429 cooldown. |
| Evidence status | 2026-12-19 Direct connection no-credential list probing 200 OK (647ms) + single IP 49-minute cooldown rule |

> [!warning]
> It's only suitable for running the first demo with zero configuration when writing scripts; it absolutely can't withstand continuous dialogues or Agent loops.

- Official source: [View page: endpoints.ai.cloud.ovh.net](<https://endpoints.ai.cloud.ovh.net/>)

![OVHcloud AI Endpoints Official Website (clearly marked as no sign-up required and free model card)](https://hyphentech.top/obsidian-assets/free-ai-api-radar-2026-12-19/image-ovhcloud-1-ba906871f2.webp)

---

## Pollinations (no registration, no passwords required, no confidentiality community interface)

🟡 ** Key-free community interface survival (12-19 direct connection to model list 200 OK 806ms, anonymous limit 1 entry every 45 seconds)**

| Project | Verify the content |
| --- | --- |
| Available models | Communities like OpenAI aggregate text with basic image interfaces |
| Access | OpenAI compatible; 2026-12-19 Direct connection /models tested 200 OK (806ms) |
| Base URL | [View page: text.pollinations.ai · openai](<https://text.pollinations.ai/openai>) |
| Free type | Key-free public interface (or free registration for key increase) |
| Verify authority | Anonymous direct tune, no registration required, no key; Go to enter.pollinations.ai to register for a free key to remove the 45s limit |
| Free limit | Anonymous: Limited to 1 reply per IP every 45 seconds (overclocked returns HTTP 402 FREE_LIMIT) |
| Reset cycle | Roll recovery at 45-second intervals |
| Expiration date | The community does its best to provide |
| Region | International (domestic direct connections are slow but available) |
| Payment/real-name thresholds | No credit card required |
| Privacy Policy | Public community gateways, strictly prohibiting sending private or sensitive code |
| Verify the conclusions | Local mainland direct connections on the local device return 200 times each time twice and the first two proxy attempts with 200 successful returns. The third fast request returns HTTP 402 to clearly inform the new rule: 1 reply every 45 seconds per IP. |
| Evidence status | 2026-12-19 Direct connection to Exploration 200 OK (806ms) + Anonymous 45-second frequency limit verification |

> [!warning]
> The anonymous layer only allows slow single-sentence Q&A; high-frequency calls require obtaining a free key from the official website or switching to Groq.

- Official source: [View page: pollinations.ai](<https://pollinations.ai/>)
- Official source: [View page: enter.pollinations.ai](<https://enter.pollinations.ai/>)

![Pollinations Official Homepage Entry](https://hyphentech.top/obsidian-assets/free-ai-api-radar-2026-12-19/image-pollinations-1-cd029e81fe.webp)

---

## SiliconFlow

🟡 ** Official L0 free policy still in effect, but existing test accounts on the local machine trigger HTTP 402 insufficient balance interception**

| Project | Verify the content |
| --- | --- |
| Available models | Qwen/Qwen2.5-7B-Instruct, Qwen/Qwen3-8B, BAAI/bge-m3, PaddlePaddle/PaddleOCR-VL-1.5, FunAudioLLM/SenseVoiceSmall |
| Access | OpenAI compatible; 2026-12-19 Mainland China direct connection endpoint probing 129ms |
| Base URL | [https://api.siliconflow.cn/v1](<https://api.siliconflow.cn/v1>) |
| Free type | Real-name account specifies zero-price call for L0 model |
| Verify authority | Registration and real-name authentication are required with a +86 mobile number |
| Free limit | L0 free model fixed rate limiting: dialogue 1000 RPM / 50000–80000 TPM, vector 2000 RPM / 500000 TPM |
| Reset cycle | Scroll recovery by minutes and day windows |
| Expiration date | Long-term effectiveness |
| Region | Domestic (Direct Domestic Connection) |
| Payment/real-name thresholds | No credit card required, mandatory real-name verification; Note that unpaid accounts will block free models |
| Privacy Policy | Executed according to the domestic standard cloud API protocol |
| Verify the conclusions | The official documentation still states that after confirming the name, the free model consumption is zero, but the old account bound locally in this request for Qwen/Qwen2.5-7B-Instruct and PaddleOCR-VL-1.5 both returned HTTP 402 (code 30001), indicating that you cannot blindly assume that having a key will always work through it. |
| Evidence status | 2026-12-19 Direct connection active (129ms) + official L0 free and overdue 402 rule verification |

> [!warning]
> The easiest pitfall is adding Pro/ or LoRA/ prefixes to the paid version of the same-name model, and once the bonus is deducted, it triggers a 402 issue.

- Official source: [Document: docs.siliconflow.cn · rate-limit-and-upgradation](<https://docs.siliconflow.cn/cn/userguide/faqs/rate-limit-and-upgradation>)

![Official document on Silicon Mobile: After real-name authentication, the free model call bill consumption is 0](https://hyphentech.top/obsidian-assets/free-ai-api-radar-2026-12-19/image-siliconflow-1-cbf0a2373f.webp)

---

## Cloudflare Workers AI

🟡 ** Official daily 10,000 Neurons free reset confirmation | Suitable for lightweight edge small models and vectors**

| Project | Verify the content |
| --- | --- |
| Available models | Workers Free is an open, lightweight, open-source model for conversation, translation, and embedding |
| Access | Cloudflare REST (with dedicated account_id) or Worker binding; Direct connection 743ms / Agent 544ms |
| Base URL | `https://api.cloudflare.com/client/v4/accounts/{account_id}/ai/run/{model}` |
| Free type | Resets the free computing power pack daily |
| Verify authority | You need to register a Cloudflare account to obtain an Account ID and API Token |
| Free limit | A total of 10,000 Neurons are free daily (calculated by hash rate, not directly equal to the number of tokens) |
| Reset cycle | Reset is automatically reset daily at 00:00 UTC |
| Expiration date | Long-term effectiveness |
| Region | International (direct domestic connection) |
| Payment/real-name thresholds | Workers Free plan requires no card binding (no billing is generated upon exceeding limits); Some large models require card binding to upgrade Paid |
| Privacy Policy | By default, the customer inference payload is not used for model training |
| Verify the conclusions | Suitable for developers who already use Cloudflare Workers to deploy personal widgets or blog interfaces, with about a hundred short conversations per day being enough. |
| Evidence status | Screenshot of official pricing document verified on 2026-11-27 |

> [!warning]
> The interface URL structure has account_id; before connecting to the standard OpenAI client, a compatible path must be confirmed.

- Official source: [Price details: developers.cloudflare.com · pricing](<https://developers.cloudflare.com/workers-ai/platform/pricing/>)

![Cloudflare Workers AI Official Pricing Page (10,000 Neurons Free Reset per Day)](https://hyphentech.top/obsidian-assets/free-ai-api-radar-2026-12-19/image-cloudflare-1-88d47928ef.webp)

---

## Cerebras Cloud (Card-free free tier has been canceled)

🟠 ** Tightening threshold: Credit card linked to receive a one-time $5 / 30-day trial**

| Project | Verify the content |
| --- | --- |
| Available models | qwen-3.8-27b (300 RPM) , gpt-oss-120b (5 RPM / 1M TPD) |
| Access | OpenAI compatible; Login is protected by reCAPTCHA and requires an international network |
| Base URL | [https://api.cerebras.ai/v1](<https://api.cerebras.ai/v1>) |
| Free type | A one-time 30-day trial fee for card binding |
| Verify authority | You need to register an account internationally, complete the reCAPTCHA, and link a valid payment method |
| Free limit | After card binding verification, a one-time $5 Free Trial (valid for 30 days) will be issued. |
| Reset cycle | One-time trial use, paused upon expiration or when fully used, with no monthly reset |
| Expiration date | 30 days after activation |
| Region | International (requires agent + foreign currency card) |
| Payment/real-name thresholds | ⚠️ A valid credit card/payment method must be linked to activate the trial limit |
| Privacy Policy | ✅ The official commitment is zero retention and never used for model training |
| Verify the conclusions | Although reasoning is extremely fast and privacy terms are excellent, the cancellation of the card-free free tier is no longer suitable for long-term freeloading for users without foreign currency cards in China. |
| Evidence status | 2026-11-27 Official pricing and flow limit document verification |

> [!warning]
> Don't use old guides to register empty-handed and find free keys; Fortunately, the $5 will automatically shut down once you run out, so if you don't buy PayGo, you won't be charged back.

- Official source: [Price details: www.cerebras.ai · pricing](<https://www.cerebras.ai/pricing>)
- Official source: [Document: inference-docs.cerebras.ai · rate-limits](<https://inference-docs.cerebras.ai/support/rate-limits>)

![Cerebras Official Rate Limits and Tiers Documentation](https://hyphentech.top/obsidian-assets/free-ai-api-radar-2026-12-19/image-cerebras-1-6e36af8e4a.webp)

---

## Mistral AI La Plateforme (free API discontinued)

🔴 ** Pitfall Warning: The original free Experiment API has been canceled, creating an API Key requires a linked card to pay **

| Project | Verify the content |
| --- | --- |
| Available models | No free API model (Free mode is only available on the web Vibe / Studio trial) |
| Access | OpenAI compatible; Requires international network and mandatory billing activation |
| Base URL | [https://api.mistral.ai/v1](<https://api.mistral.ai/v1>) |
| Free type | No free API layer anymore |
| Verify authority | After registering an account, to create an API Key, you must first activate Billing and link your credit card |
| Free limit | API side: 0 free quota (all paid as you go) |
| Reset cycle | Not applicable |
| Expiration date | Free API has been canceled |
| Region | International |
| Payment/real-name thresholds | 🔴 Only when payment methods are bound and pay-as-you-go is enabled are API keys allowed |
| Privacy Policy | Free/Pro is enabled by default for training improvements, but you need to manually opt-out it off in the settings |
| Verify the conclusions | A large number of old freebie lists list Mistral / Codestral as a card-free god site. This verification of official documentation confirms that Free mode has completely removed API permissions. |
| Evidence status | Official Usage and Limits document screenshot from 2026-11-27 |

> [!warning]
> Once linked to a card, you are charged with real money and usage, no longer considered free purchases.

- Official source: [Document: docs.mistral.ai · usage-limits](<https://docs.mistral.ai/admin/billing-usage/usage-limits>)

![The official Mistral documentation clearly states: Free mode does not include API access permissions; creating a key requires activation and billing](https://hyphentech.top/obsidian-assets/free-ai-api-radar-2026-12-19/image-mistral-1-24a872ebfc.webp)

---

## Hugging Face Inference Providers (monthly gift cancelled)

🔴 ** Pitfall Warning: Free users' monthly limit has been reset to zero (None), old $0.10/month no longer valid **

| Project | Verify the content |
| --- | --- |
| Available models | No free inference management quota |
| Access | Compatible with OpenAI; Requires international network and requires top-up or PRO subscription |
| Base URL | [https://router.huggingface.co/v1](<https://router.huggingface.co/v1>) |
| Free type | The monthly free account bonus has been canceled |
| Verify authority | Free account registration no longer has deduction bonuses; you need to buy credits or upgrade to PRO ($9/month). |
| Free limit | Free Users monthly gift limit = None |
| Reset cycle | None |
| Expiration date | The free tier has been discontinued |
| Region | International |
| Payment/real-name thresholds | 🔴 A top-up or paid subscription is required to call the managed inference API |
| Privacy Policy | Implemented according to specific downstream reasoning clauses |
| Verify the conclusions | Browsing Spaces Demo on the web is still free, but the way to use free HF Tokens to tune router.huggingface.co has been completely blocked. |
| Evidence status | Screenshot verified on the official Pricing page on 2026-11-27 |

> [!warning]
> If the old script is continuously adjusted, it will directly report insufficient quotas.

- Official source: [Price details: huggingface.co · pricing](<https://huggingface.co/docs/inference-providers/pricing>)

![Hugging Face Official Pricing Page: Free Users monthly limit clearly set to None](https://hyphentech.top/obsidian-assets/free-ai-api-radar-2026-12-19/image-huggingface-1-28dd00a429.webp)

---

## GitHub Models (independent free inference API retired)

🔴 ** Retired: Local device holding valid GitHub Token confirmed after retesting, no longer returning to large model completion **

| Project | Verify the content |
| --- | --- |
| Available models | Independent API has been discontinued (only Copilot within the editor is retained) |
| Access | Discontinued |
| Base URL | [View page: models.github.ai · inference](<https://models.github.ai/inference>) |
| Free type | Retiring |
| Verify authority | The original GitHub PAT card-free GPT-4 interface was retired on 2026-07-30 |
| Free limit | None |
| Reset cycle | None |
| Expiration date | It was retired on 2026-07-30 |
| Region | International |
| Payment/real-name thresholds | Not applicable |
| Privacy Policy | Not applicable |
| Verify the conclusions | Local test requests /catalog/models only return 4-byte empty arrays, POST inference only returns 2-byte plain text OK instead of dialogue JSON, fully confirming the fact of retirement. |
| Evidence status | 2026-11-27 Official retirement notes + Actual test verification of the GITHUB_TOKEN of this machine |

> [!warning]
> If you see outdated articles still teaching GitHub Token to get the GPT-4 API for free, you can just swipe away.

- Official source: [Document: docs.github.com · github-models](<https://docs.github.com/en/github-models>)
- Official source: [View page: hyphentech.top · free-ai-api-radar-2026-09-23](<https://hyphentech.top/free-ai-api-radar-2026-09-23/>)

![HyphenTech official website Radar archive from September 23](https://hyphentech.top/obsidian-assets/free-ai-api-radar-2026-12-19/image-github-models-1-a6a04a3f54.webp)

---

## Important reminder

- ⚠️ Single vendor circuit breaker warning: All 11 OpenRouters are valid; all free models are single-vendor (eps=1) bearers; Among them, nemotron-3-nano-omni-30b-a3b-reasoning: free has a usability rate of only 71.67% (< 75% red line, high-frequency 429/502 only as downgrade spare tires), scaledown/toolcall:free is in status -2 downgrade (95.21%) and must be cut via HyphenBox automatic failover.
- Silicon-based mobile (direct connection probing 129ms) retains the real-name L0 free model, but if an account defaults due to misusing the Pro/prefix model, it will trigger HTTP 402 (code 30001) global interception.
- Business code privacy red lines: Google AI Studio free tier, NVIDIA NIM (direct connection with 1169ms active data, 36 Free Endpoints), and OpenRouter free nodes all record inputs and outputs; Private code only runs through Zhipu or the local LocalBrain.

## My access priority

- First priority (balancing speed and tool calls, requires international network + email/Google card-free registration): Groq + Google Gemini 3.5 Flash-Lite.
- Second priority (domestic direct connection with zero agent, requires +86 mobile number + real-name authentication): Zhipu GLM-4.7-Flash + Moda Daily Magic Chip Pool.
- Third priority (ultra-long context supplement, requires card-free registration + automatic fault-tolerant routing): OpenRouter on-the-shelf zero-price model (downgraded via HyphenBox automatic cooling).
- Fourth choice (zero-bill absolute privacy ultimate safety net): M5 Pro / local computer running Ollama, MLX, and LocalBrain.

> [!summary] Final conclusion
> In late December 2026, free large model APIs compete not in terms of who has more saved URLs, but who focuses on real-time availability: domestic direct connections focus on Zhipu GLM-4.7-Flash (68ms) and Moda Moli (106ms), international card-free models like Groq, Gemini 3.5 Flash-Lite, and OpenRouter with >90% availability, and submits single-point fault models below 75% to HyphenBox for automatic circuit breaker downgrading, leaving core privacy tasks to local open-source authority.


---

## 🧰 Tools I build

I build and maintain these free desktop tools for macOS, Windows, and Linux. Check the official release pages for downloads, updates, and known limits.

> [!info] HyphenBox
> **Status:** Official releases
>
> Free LLM API radar and unified local router: continuously re-tested availability, one local endpoint, and API keys kept strictly on your device.
>
> [Downloads & updates：HyphenBox](https://github.com/HackerChi-Hub/hyphenbox-release/releases)

> [!info] LocalBrain
> **Status:** Official releases
>
> Local AI workbench and multimodal MCP toolbox: local LLMs, transcription, speech, image and video generation, and desktop control in one app.
>
> [Downloads & updates：LocalBrain](https://github.com/HackerChi-Hub/localbrain-releases/releases)

---

> [!quote] HyphenTech
> **Make AI your superpower**
> Local AI · Free AI Radar · Security & Systems · Self-Made Tools
> [HyphenTech](https://hyphentech.top)
