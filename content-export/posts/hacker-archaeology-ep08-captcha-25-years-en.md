---
title: "3B Local Read-Through CAPTCHA: 25 Years of Human-Machine Offense and Defense Breakdown"
slug: hacker-archaeology-ep08-captcha-25-years-en
status: published
lang: en
translation_of: hacker-archaeology-ep08-captcha-25-years
translation_source: machine
source_sha256: 06748ce36b2bb0e1
date: 2026-12-10
updated: 2026-12-19
summary: "Humans across the entire network have wasted 819 million hours working for point-and-file CAPTCHAs, equivalent to $6.1 billion in salaries; Now, a laptop running 3B open-source visual models can read through classic distorted characters in just 3.7 seconds. Reviewing 25 years of human-machine boundary migration."
categories:
  - Thoughts
tags:
  - AI
  - News
cover: "/obsidian-assets/hacker-archaeology-ep08-captcha-25-years/cover-1d3087dd0e.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
article_type: "article"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/hacker-archaeology-ep08-captcha-25-years/) is authoritative.

> [!abstract]
> From the 1998 AltaVista patent and the free reCAPTCHA for The New York Times to the M5 Pro's native 3B vision model test: how much remains of that asymmetry that has been betting on for a quarter of a century?
> HyphenTech · 2026-12-10

　　When clicking through a dozen CAPTCHA boxes online every day, few people have ever calculated how many lives humanity has actually spent on them. A 2023 follow-up study published on a preprint platform over **13 months** ([arXiv:2311.10911](https://arxiv.org/abs/2311.10911)) presented a set of breathtaking statistics: global netizens have wasted **819 million hours** on CAPTCHAs, which, based on hours worked, is equivalent to **$6.1 billion** in wages.

　　Even more dramatic was a set of controlled experiments I just ran on this M5 Pro laptop: I took the classic **Gimpy-R** twisted CAPTCHA from around 2005 in the Wikipedia archives (the standard four-letter answer `smwm`) and fed it to a well-established open-source OCR engine of the same generation `tesseract`. At **0.05 seconds**, it spat out a string of garbled characters `SIfceeD`, missing a single four letters; Turning to my local offline run of the **3-billion-parameter (3B)** 4-bit quantitative open-source visual model `Qwen2.5-VL`, including loading the model, it took only **3.7 seconds**, and I read `smmm` (4 correct, 3) on the spot. Switching to an original Czech CAPTCHA, it read through the bolded words in one go.

![From the 1998 patent prototype to the era of AI agents: CAPTCHA: a four-act evolution over 25 years](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep08-captcha-25-years/image-img01-f848903919.jpg)

## 1. The five years before naming the story and a 25-year bet

　　The most widely circulated misconception is that CAPTCHAs originated in academia in 2003. Actually, the name was indeed introduced in 2003, but the engineering drawings were a full **5 years earlier**.

　　On April 13, 1998, the then-booming search engine AltaVista submitted the U.S. patent number **[US6195698B1](https://patents.google.com/patent/US6195698B1/en)** titled "Method for Selective Restriction of Computer System Access," listing Lillibridge, Bharat, and Abadi as inventors. The first paragraph clearly stated the original intent: to allow only humans to access the server, blocking automated scripts.

![2000 iDrive commercial testing and 2001 PayPal CTO Max Levchin fully rolled out anti-swipe protection](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep08-captcha-25-years/image-img02-81742027ce.jpg)

　　In 2000, iDrive was the first to use distorted text to protect registration pages (the Gausebeck-Levchin test), and in 2001, PayPal fully implemented commercial anti-swipe protection under CTO Max Levchin. It wasn't until 2003, when Luis von Ahn of Carnegie Mellon University teamed up with Turing Award winners Manuel Blum, Nicholas Hopper, and John Langford to publish a paper titled "[CAPTCHA: Using Hard AI Problems for Security](https://link.springer.com/chapter/10.1007/3-540-39200-9_18)" (pp. 294–311**) at the European Cryptography Conference EUROCRYPT, officially pinning **CAPTCHA** into computer dictionaries and establishing a discipline-wide design constitution: **Secure with difficult AI problems**—problems that must be effortlessly easy for humans and so hard for machines that computing power fails.

　　This asymmetry of "humans are cheap players, machines are expensive readers" collapsed faster than anyone else in the age of images. In 2007, Microsoft Research launched the **ASIRRA** cat and dog large image classification CAPTCHA, and the paper measured that humans had a **30-second** pass rate as high as **99.6%**; As a result, when deep learning convolutional networks took off, this cat-dog defense line only survived **6 years** and was shut down in October 2014.

## 2. reCAPTCHA's brilliant open strategy: netizens across the internet casually recorded the century-old newspaper for The New York Times

　　Since every human verification consumes a valuable **10 seconds** of brain effort, can those 10 seconds be used to do a second job? On May 27, 2007, von Ahn and the Carnegie Mellon **7-person team** went live **reCAPTCHA** (integrated by Google in September 2009, with the mechanism published in [Science](https://www.science.org/doi/10.1126/science.1160379), Vol. 321, Issue 5895, pp. 1465 to 1468** in 2008).

![In 2007, the seven-member CMU team launched reCAPTCHA, and in 2008, it appeared in the regular issue of Science](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep08-captcha-25-years/image-img03-80c13c4545.jpg)

　　Its two-word scoring mechanism is cleverly designed: each time two words pop up, the first is a **control word** the system already knows the answer, and if correct, it is released; the second is a **scanned fragment** that neither OCR engine can recognize (like the blurry lead on an old 1945 newspaper). Each OCR engine scores **0.5 points**; your submitted human answer is **1 point**; if you reach **2.5 points**, the machine officially learns the word; once **3 different users** fill in the same answer, the rare word is directly promoted to a new control word.

　　By 2010, reCAPTCHA had been displayed over **100 million times** daily, quietly digitizing the entire century-old newspaper library for The New York Times. Then, in 2012, it entered **Street View** for street view and road sign recognition, turning global netizens into a free crowdsourced force for training early visual models.

![2012 Street View Street View Address Problem Launched: Human-Machine Verification Officially Clashes with Deep Learning Arms Race](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep08-captcha-25-years/image-img04-0f7c8db599.jpg)

## 3. Three rounds of shrinkage exits, and a visual test of the M5 Pro itself

　　When the machine's map-reading ability matches or even surpasses human eyes, the defenders can no longer solve puzzles so much that even the real person can't recognize them, and can only retreat three times in a row:

| Stages and time nodes | Front-end interaction patterns | Verify the true identity at the bottom level | Costs and twists |
| --- | --- | --- | --- |
| 2000–2012 · The Age of Puzzles | Distorted letters / cat and dog images / street view nine-grid layout | Test your eyes and semantic recognition | With the rise of deep learning, OCR/VLM fully reads through; 2018-03-31 v1 shut down |
| 2014-12-03 · The Era of Trajectory | No CAPTCHA Check "I'm Not a Robot" | Tests mouse movement acceleration and browser fingerprint | At high risk, the nine-grid red light still reverses |
| 2017–2020 · The era of behavioral scoring | Invisible / v3 no feeling 0–1 score | Cross-site behavior profiles and environmental reputation scores | Triggered cross-site tracking privacy controversy; April 2020: Cloudflare moved out and launched Turnstile |
| 2026 · The era of AI agents knocking on doors | Turnstile (20% of the entire network) / AI Agent verification | Hardware proofs, private access tokens, and intent identification | The one knocking was already a local/cloud multimodal agent running errands for the owner |

![Cloudflare Turnstile Seamless Verification and hCaptcha Steering AI Agent Behavior Identification](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep08-captcha-25-years/image-img05-43af911219.jpg)

　　If you want to directly experience why the "Puzzle Defense Line" has completely collapsed on your own computer, you don't need to buy any cloud coding services. Use an offline open-source tool to run a public historical sample (**Note: only offline testing of locally available archive images to study the evolution of the defense line; strictly prohibited from bypassing any online website human-machine verification**) to see everything clearly:

```bash

```

![M5 Pro Offline Test: Classic tesseract Whole Word Reading Collapse vs. 3B Open-Source Visual Model Reads Through in 3.7 Seconds](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep08-captcha-25-years/image-img06-823694227b.jpg)

　　A consumer-grade laptop and a free **3B** open-source weight, in **3.7 seconds**, dismantled the twisted characters that once forced an entire generation of crawlers back. That asymmetry bet for 25 years didn't vanish into thin air; it was simply converted by the clear price tag into parameters and a few milliwatts of electricity cost. Today's truly tricky ultimate firewall question has long shifted from "Is it a person in front of the screen?" to **"Is this AI agent knocking on the door? Is it a locust released by the black market, or a legitimate butler sent out to run errands"—and the box you casually draw is the last scaffolding left to the internet by the old era.

## References and verification sources

- [US6195698B1 — AltaVista 1998 Patent Restricting Non-Human Access Original](https://patents.google.com/patent/US6195698B1/en)
- [von Ahn et al. — CAPTCHA: Using Hard AI Problems for Security (EUROCRYPT 2003)](https://link.springer.com/chapter/10.1007/3-540-39200-9_18)
- [von Ahn et al. — reCAPTCHA: Human-Based Character Recognition (Science 2008)](https://www.science.org/doi/10.1126/science.1160379)
- [Drowned in CAPTCHAs: 819 million hours and $6.1 billion human time statistics (arXiv:2311.10911)](https://arxiv.org/abs/2311.10911)
- [Cloudflare Turnstile Official Product Architecture and Privacy Statement](https://www.cloudflare.com/application-services/products/turnstile/)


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
