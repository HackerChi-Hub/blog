---
title: "Visually Accurate AI Almost Fails: Comparing 15 Papers and Case Studies, Breaking Down Authentication Methods from Articles, Images, and Videos"
slug: how-to-spot-ai-text-image-video-en
status: published
lang: en
translation_of: how-to-spot-ai-text-image-video
translation_source: machine
source_sha256: 868e6fd0596c1681
date: 2026-12-02
updated: 2026-12-19
summary: "The AI face recognition accuracy rate for humans is only 48.2%, and OpenAI's own text detector, which had been online for half a year, was permanently shut down due to false positives and missed detections. This article breaks down the old methods like counting fingers in the three categories of articles, images, and videos, as well as the life-saving verification process of C2PA, SynthID, ELA/TruFor forensics, and real-time calls."
categories:
  - Tech
tags:
  - AI anti-counterfeiting
  - Deepfakes
  - Watermark Origin
  - Security
cover: "/obsidian-assets/how-to-spot-ai-text-image-video/cover.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
article_type: "article"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/how-to-spot-ai-text-image-video/) is authoritative.

> [!abstract]
> Sanjie Anti-Counterfeiting Verification Guide · 2026-12-02
> From a 48.2% face recognition rate, a 61.3% false death rate in TOEFL essays, to a HK$200 million all-staff fake video conference: see why old methods are failing, and discover the truly effective free tools and processes today
> HyphenTech · 2026-12-02

　　Let's look at three sets of publicly available test numbers: The first group, published in the Proceedings of the National Academy of Sciences (PNAS), showed an average human accuracy rate of only **48.2%** in distinguishing between AI-generated faces and real ones, not even beating a coin toss, and subjects actually trusted the synthetic face more; The second group from Microsoft's AI for Good lab analyzed 287,000 image recognition tests conducted by over 12,500 people worldwide, with an overall human accuracy rate of only **62%**, meaning almost all encounters involving scenery and street scenes were just ignorant; The third group came from the security agency Entrust, reporting that on average, one deepfake attack hits identity verification every 5 minutes. AI face-swapping accounts for 40% of bio-fraud in video, and digital forged documents surged 244% year-on-year.

　　This is no longer just a fun topic—handwritten papers are misjudged by detectors for high AI rates, e-commerce platforms are frequently scammed by AI fake and rotten products with refund-only refunds, and multinational companies are even scammed out of **200 million HKD** by face-swapping video conferences. Putting aside outdated experiences like counting fingers and checking teeth, let's break down the old tricks and clarify why old tricks have failed, and what free tools and processes are truly effective right now.

![Overview of Visual AI Failure and Three Realms Anti-Counterfeiting](https://hyphentech.top/obsidian-assets/how-to-spot-ai-text-image-video/frame-01.jpg)

## 1. Identifying Articles: Why is text detection a dead end in mathematics?

　　In January 2023, OpenAI, the creator of ChatGPT, launched an official AI text detector, but the English test set only caught **26%** of AI text, wrongly claiming **9%** of human writing; Less than half a year, OpenAI itself permanently shut it down. A paper published by the University of Maryland on TMLR ([arXiv:2303.11156](https://arxiv.org/abs/2303.11156)) directly proved the mathematical ceiling: the upper limit of post-detection is locked by the total difference distance between humans and the model—the closer the model is to a human, the closer the detection limit is to guessing wildly; Running a light rewrite of a 300-word AI text with a tight watermark immediately caused the detection rate to drop from **99.3%** to **9.7%**.

　　Not only can it fail to catch AI, but it also targets rigorous writers. A Stanford study published in Patterns ([arXiv:2304.02819](https://arxiv.org/abs/2304.02819)) threw 91 TOEFL essays handwritten by non-native students before ChatGPT into seven mainstream detectors, with an average false positive rate as high as **61.3%**, 97.8% being wronged by at least one test, and 19.8% unanimously convicted by all seven tests. The underlying reason is simple: detectors can't understand logic, only counting **confusion** (how easy the next word is) and **sudden ** (sentence length fluctuations). Writing is neat and steady; the smoother the curve, the more machines appear to algorithms. Because of this, more than 25 universities including MIT, Yale, and Berkeley have already restricted or disabled detectors and directly convicted them.

　　In July 2025, Science Advances scanned 15 million PubMed abstracts and estimated that at least 13.5% of abstracts were AI-assisted using excessive style terms (such as `delve`, `intricate`)—this shows that keyword statistics are only suitable for macro trends and routine screening, and cannot convict individual articles. If you really want to expose AI fake drafts, you should **randomly check the paper number, year, legal provisions, and source links** in the article; As authors, fearing accidental harm, the hardest self-proof isn't to pay for "AI rate reductions," but to use cloud documents or local Git to preserve complete **writing trajectories, outlines, and revision timestamps**.

## 2. Recognizing images: Metadata is removed after washing, but what can't be removed?

　　The most painful battlefield for image fraud in 2026 has shifted from full image generation to **real photos overlaid with AI partial alteration**. Public judicial precedents show that in Hengshan, Hunan, a man bought high-priced durians and 5J cherries online, took photos of real fruits, then used AI to Photoshop and quickly produce fake images with a refund, making over 100 malicious orders in four months and profiting more than 16,000 yuan, ultimately receiving a one-year prison sentence for fraud. China's mandatory national standard **GB 45438-2025** supporting "Measures for Labeling AI-Generated and Synthesized Content" implemented dual-track labeling on September 1, 2025, but bad actors will not obediently leave watermarks.

![Image Three-Layer Tracing and Partial Alteration Forensics](https://hyphentech.top/obsidian-assets/how-to-spot-ai-text-image-video/frame-02.jpg)

　　Internationally accepted image anti-counterfeiting is now divided into three layers, like peeling an onion:

1. **Layer 1 · C2PA Content Credentials (Metadata Layer)**: Adobe, Microsoft, Google, and OpenAI are all pushing this by writing the signature of the generation tool and edit history into the file header, and by inserting the original image into [Content Credentials Verify](https://contentcredentials.org/verify) or `c2patool`, it's easy to check. The downside is that as long as you take screenshots, compress WeChat images, or erase EXIF, the credentials will evaporate.
2. **Second layer · Pixel-level invisible watermark (signal layer)**: Represented by Google DeepMind's [SynthID Detector](https://synthid.com), weak mathematical signals are directly written into the pixel distribution. After screenshots, cropping, and secondary compression, it still holds up. OpenAI and NVIDIA have also integrated (domestically, Tencent and Zhuque can assist cross-verification).
3. **Layer 3 · Digital Image Forensics (Partial Tampering Signature)**: For watermark-free repaintings of "real photos + AI partial P-mold spots," the free website **Forensically** uses ELA error level analysis and open-source models **TruFor** to detect sensor noise fingerprints and JPEG residuals, causing local redraw areas to look out of place in heatmaps; For fresh food e-commerce, the most cost-effective method is to require claiming buyers to film a **5-second continuous video**, spin the fruit once, and gently press the moldy area with their finger—the fake photo only takes 3 seconds, allowing fingers to crush the nonexistent mold spots in the video almost instantly and be exposed. As for hardware endgame, the Leica M11-P and Google Pixel 10 have integrated C2PA signature chips into their bodies, instantly stamping encrypted stamps with the shutter.

## 3. Video Recognition: Cross-Frame Physical Vulnerabilities and the Ironclad Rules for Real-Time Call Survival

　　Video and real-time voice are currently the most damaging sectors. In early 2024, a finance employee at Hong Kong multinational engineering company Arup received a multi-person video call. On the screen, the UK CFO's voice looked exactly like his colleague's. The employee sent **200 million HKD** in 15 transactions, and it was later confirmed that all participants were AI-synthesized; A business owner in Fuzhou, China, was also scammed out of 4.3 million yuan within 10 minutes of a friend's WeChat video, whereas now cloning the voice only requires about 3 seconds of sample. Additionally, a digital human in a white lab coat costing only a few dozen yuan to impersonate an "AI fake doctor" for product sales has also been targeted by the Cyberspace Administration, with tens of thousands of fake accounts cleaned up.

![Video Physical Vulnerabilities and the Iron Rules of Real-Time Call Anti-Fraud](https://hyphentech.top/obsidian-assets/how-to-spot-ai-text-image-video/frame-03.jpg)

　　Defensive videos must be cut across **offline videos** and **real-time calls**:

- **Offline video checks everywhere**: First, check if the font has compliant corner tags (national standards require font height not less than 5% of the short side and at least 2 seconds of playback), and use SynthID to scan the timeline; If the watermark is removed, don't pause to stare at the skin; directly check **cross-frame physical conservation**—research benchmarks (PhyGenBench / VideoPhy-2) show that the joint pass rate of cutting-edge video models following physical laws is only about **20%–40%**. Focus on the actual monitoring: (1) Whether the contact surface between the soles of your feet and the object you hold is slipping or deformed; (2) The direction of the fluid flame and shadows under the same light source; (3) Whether the small print on the sign or license plate is secretly changed when the camera pans and then swipes; (4) When encountering a "famous doctor" promoting products, directly check the National Health Commission's practice inquiry or verify the name on the hospital's official website. In professional forensics (such as Intel FakeCatcher), rPPG is used to detect pulse flow in subcutaneous microvascular vessels in the face, achieving up to 96% accuracy on benchmarks.
- **Three life-saving rules for real-time video calls**: First, don't just wave slightly; ask the other party to ** a 90-degree profile to expose the full ear contour and press the nose bridge firmly with your fingers or push your cheeks**. Extreme profile and muscle deformation can immediately cause the edge of the face-swapping patch to be exposed; Second, family members and finance team must verbally agree offline never to send **offline passwords** online; Third, whenever the video or voice message mentions urgent money, car accidents, or confidential transfers, **hang up immediately**, check your contacts yourself, call back your old phone number, or verify face-to-face—switching back to channels beyond the scammer's control, and all disguises will instantly fail.

![Shifting from relying on sight to verifying authenticity through procedures](https://hyphentech.top/obsidian-assets/how-to-spot-ai-text-image-video/frame-04.jpg)

> [!quote] My judgment
> The turning point for AI anti-counterfeiting in 2026 is clear: when generation costs approach zero, relying on visual inspection or blacklists to catch counterfeits will never keep up with iterations. What truly protects wallets and integrity is shifting the trust mechanism from "seeing believing to believing" to "process verification"—leaving writing traces and citations in articles, checking C2PA/SynthID images with 5-second continuous videos, and resolutely enforcing large-profile distortion and hang-up callbacks in real-time transfers.

## Main sources of verification

- [arXiv:2303.11156 — Can AI-Generated Text be Reliably Detected? (University of Maryland TMLR)](https://arxiv.org/abs/2303.11156)
- [arXiv:2304.02819 — GPT detectors are biased against non-native English writers (Stanford Patterns)](https://arxiv.org/abs/2304.02819)
- [arXiv:2507.18640 — Microsoft AI for Good Lab 287,000 human map recognition studies](https://arxiv.org/abs/2507.18640)
- [Adobe Content Credentials Verify (C2PA)](https://contentcredentials.org/verify)
- [Google DeepMind SynthID Detector](https://synthid.com)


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
