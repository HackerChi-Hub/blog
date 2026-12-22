---
title: "A hundred-yuan development board broke through NASA's internal network: Four major hackers' hardware dismantling and the strict rules of physical self-defense for ordinary people"
slug: hacker-archaeology-ep04-hardware-implants-en
status: published
lang: en
translation_of: hacker-archaeology-ep04-hardware-implants
translation_source: machine
source_sha256: efe6f37821e30460
date: 2026-12-02
updated: 2026-12-19
summary: "From the cheap Raspberry Pi that was named by NASA audit reports for hiding 500MB of confidential data for ten months, to the O.MG cable that produced nearly 900 keys in a single second when inserted into a Type-C connector, the Unsaflok vulnerability affecting 3 million hotel doors, and the mythologized Flipper Zero dolphin debunking the truth or falsehood. An article debunks the four major hacker hardware principles and the zero-cost physical defense line for ordinary people."
categories:
  - Tech
tags:
  - Hardware security
  - BadUSB
  - FlipperZero
  - Raspberry pie
  - Hacking archaeology
cover: "/obsidian-assets/hacker-archaeology-ep04-hardware-implants/cover.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
article_type: "article"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/hacker-archaeology-ep04-hardware-implants/) is authoritative.

> [!abstract]
> Hacker Intrusion Archaeology [Issue 04 · Hacker Hardware Equipment]
> When the firewall solders the network cable, hackers simply "walk" into the house with USB drives, data cables, and small handheld devices: which are fake short video jokes, which can really penetrate computers and rooms in three seconds?
> HyphenTech · 2026-12-02

　　Before the New York mayor's inauguration, the security department posted a contraband list that included not only common dangerous items but also two everyday gadgets that puzzled digital enthusiasts: a development board **Raspberry Pi** and a handheld device resembling an electronic pet **Flipper Zero**. Many people think the official is making a mountain out of a molehill, but if you look up the 2019 audit report **IG-19-022** released by NASA's Inspector General, you can't help but laugh—in 2018, hackers quietly hid for nearly **ten months** by following an unapproved cheap Raspberry Pi embedded in NASA's Jet Propulsion Laboratory (JPL) intranet by employees, stealing 23 documents totaling about **500 MB** containing classified materials related to weapons export controls at the Mars Science Laboratory!

　　When the software firewall welds the door shut, hackers simply pull out USB drives, charging cables, and pocket launchers and walk straight into the house with the hardware. Today, we'll break down the four major types of hacker hardware that flood the entire internet at once: distinguish which are fake short video jokes and which can actually penetrate your computer and door in three seconds.

![NASA Raspberry Pi Loss and the Starting Point of the Hardware Intrusion](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep04-hardware-implants/frame-01.jpg)

## 1. Rubber ducks disguised as "insiders," BadUSB, and O.MG invisible cables

　　The first type is the most unpredictable: **Rubber Ducky** and **BadUSB**, which look exactly like regular USB drives. Many people think that even if the USB drive hides viruses, just plug it in and get rid of it. The problem is, the Rubber Ducky can **not contain a single virus file** inside the USB Rubber Ducky.

　　USB ports have a hidden underlying design that has lasted decades: as long as the device reports "I am a HID keyboard," Windows and macOS default to unconditional trust without hardware authentication. Since the release of Rubber Duck with Hak5 in 2010 and BadUSB by Black Hat researcher Carsten Noel in 2014, these chips plug into a computer and disguise themselves as invisible keyboards with incredible speed within two or three seconds, pressing shortcuts to call up the backend terminal, typing hundreds of characters per second to pull remote commands—antivirus software is busy scanning disk files and cannot stop the keyboard from typing.

　　Never be confident that "I'm not stupid, I won't plug randomly." In 2016, the University of Illinois and Google security researchers conducted a campus experiment at the IEEE S&P summit: they randomly threw **297**** ordinary test USB drives, **98%** were casually picked up, and **135 (45%)** were inserted into computers and opened files. The fastest one landed in less than 6 minutes, and many just wanted to see if there was any contact information for the owner. This human weakness was quickly targeted by the extortion gang **FIN7**: In 2022, the FBI issued a special alert, and FIN7 sent exquisite gift boxes directly via legitimate couriers to defense, insurance, and transportation companies containing forged gift cards and a **LilyGO** modified BadUSB chip; The even more ruthless **O.MG Cable** (priced just over $200) looks and charges almost identically to the original data cable, but the small Type-C connector fits a microcontroller and wireless card. After plugging it into a phone or computer, attackers can connect to its hotspot from dozens of meters away to remotely inject commands nearly 900 times per second, along with password recording.

![Rubber Duck BadUSB and O.MG Cable Principle Breakdown](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep04-hardware-implants/frame-02.jpg)

## 2. Long-term undercover agents: Raspberry Pi and Pi Zero 2 W

　　If the rubber duck is an assassin who runs away after fighting, then the second type of equipment is a mini agent who can go undercover for a long time. Normally, you can mount a **Raspberry Pi 4B** on a local LAN, with a quad-core ARM processor and 4GB of RAM, running the full Debian 12 Linux system, with a standby temperature of only 43°C, making it a great tool for geeks running automated scripts; But the **Pi Zero 2 W**, only half the size of a bank card (reference price about $15), can be flashed in security testing circles with **P4wnP1** firmware disguised as keyboard, mouse, and virtual network card to hijack traffic, or put on an e-ink screen to make **Pwnagotchi** hang on the bag and grab encrypted handshake packets from nearby wireless routers while walking.

　　The **NASA Jet Propulsion Laboratory Incident** mentioned at the beginning of the article** (report IG-19-022, pages 16–19) was precisely due to incomplete asset ledgers and a lack of horizontal isolation on the intranet, turning an unregistered Raspberry Pi worth about a hundred dollars into a fatal stepping stone to penetrate NASA's intranet, ultimately forcing a temporary disconnection even to Johnson Space Center in Houston.

## 3. The Flipper Zero Little Dolphin Myth Mythized by Short Videos: Truth and Falsehood, Myth Refutation, and Real Risks

　　The third star piece of equipment is the **Flipper Zero**, which houses pixelated dolphins on the screen and costs about $169 (often called the little dolphin by domestic enthusiasts). The compact body integrates 125kHz low-frequency RF, 13.56MHz NFC, CC1101 GHz radio, infrared, Bluetooth, GPIO, and BadUSB. After going viral with short videos like "press the Tesla charging cover and pretend to open a roadside car instantly," it was even seized by Brazil in 2023 and publicly banned by Canadian officials in February 2024.

　　First, pour cold water on the rumor: **A single Little Dolphin can't steal a Hyundai car** alone. Since the late 1990s, car keys have long used encrypted **rolling codes**—every time you press unlock, both the key and the car chip synchronously generate a new code that is used up and discarded, recording the old signal and playing it back, with the car denying any credit. Because global security researchers immediately contradicted it, Canada later quietly withdrew its blanket ban; In the professional radio audit community, the access card specialists **Proxmark3** and the 1MHz–6GHz **HackRF One** analyze far deeper than the Little Dolphin.

![Flipper Zero Debunks the Truth and Falsehood of Little Dolphin and Unsaflok Hotel Lock Vulnerabilities](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep04-hardware-implants/frame-03.jpg)

　　However, the real risks of near-field radio frequency cannot be underestimated. There are three real issues that penetrate everyday scenarios: First, many old residential communities and office buildings in China still use unencrypted **125kHz low-frequency access cards**, which only store plaintext numbers that readers can copy every few centimeters; Second, a community-created Bluetooth pop-up plugin once caused nearby unpatched iPhones to crash and reboot, forcing Apple to urgently block them in **iOS 17.2**; Third, the [Unsaflok vulnerability](https://unsaflok.com/) publicly revealed in March 2024 directly targeted the Saflok electronic door lock from hotel giant Dormakaiba, affecting about 13,000 hotels in 131 countries worldwide **over 3 million room doors**—attackers only need to take an expired checkout card to deduce the old MIFARE Classic key rules, forge two special cards that are swiped in sequence, and any hotel door will pop open on the spot.

## 4. The Invisible Trap in the Air: WiFi Pineapple Wireless Pineapple

　　Finally, there's the **WiFi Pineapple**, which looks like a mini router and costs $150–250. As long as your phone or laptop has Wi-Fi on, wherever you go, it will actively broadcast the names of previously connected cafés, hotels, and company hotspots (Probe Request) into the air. Wireless Pineapple hears which name you're looking for and immediately creates an identical "evil twin" hotspot to automatically suck the device over, instantly exposing unencrypted traffic and phishing pages.

## 5. Four zero-cost hard rules for ordinary people to block physical backdoors

　　The reason these four major hacker hardware works ultimately comes down to the old habits of the hardware world—the default assumption is that anyone who can touch an interface is one of us. Blocking them doesn't require spending a fortune; remember these four hard rules:

1. **Never plug in unknown USB drives or charging cables; use a blocker on the public port**: never plug in roadside USB drives, unfamiliar package gift drives, or cables from unknown sources; Often charging at public USB ports on airport high-speed trains, spend over ten yuan to buy a **pure power USB data blocker**, physically cutting off the data pins and leaving only charging current.
2. **Lock screen when leaving, Mac opens peripheral access to prompt**: In macOS "System Settings → Privacy & Security," change **Allow accessory connections** to **Ask every time**. If an unfamiliar USB is plugged in, you can't type a single word without your nod.
3. **The first thing to do when staying in a hotel is to install a purely mechanical lock**: No matter how advanced the electronic door lock is, when entering the room, you can casually hang a **physical security chain or lock latch**—no matter how delicate the electronic card vulnerability, it can't open a solid metal bolt.
4. **Turn off public hotspots and automatically join; toys at home isolate the network segment**: Turn off Wi-Fi when going out and connect automatically; use cellular data for important transfers; When using Raspberry Pi, NAS, or local large model devices at home, try not to place your main computer in a large flat network without isolation, and regularly check the router's online device list.

![Four zero-cost self-defense rules for physical safety](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep04-hardware-implants/frame-04.jpg)

> [!quote] My judgment
> Software firewalls can block port scans from thousands of miles away, and physical security is as close as possible. Ultimately, it is the last barrier that can be held by unnoticed habits like "no unfamiliar ports, no connecting to unknown networks, and locking mechanical doors."

## Main sources of verification

- [NASA OIG Report IG-19-022 (NASA Jet Propulsion Laboratory Unauthorized Raspberry Pi Intrusion Audit Report, 2019)](https://oig.nasa.gov/docs/IG-19-022.pdf)
- [IEEE S&P 2016: Users Really Do Plug in USB Drives They Find](https://elie.net/publication/users-really-do-plug-in-usb-drives-they-find/)
- [Unsaflok Official Disclosure Page (Doma Kaiba Saflok Hotel Door Lock 3 Million Door Vulnerabilities, 2024)](https://unsaflok.com/)
- [Flipper Zero Official Hardware Documentation](https://docs.flipper.net/)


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
