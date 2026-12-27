---
title: "Stealing passwords even without unplugging the network cable? Proven 5 types of physical side-channel cutting-edge technologies"
slug: hacker-archaeology-ep11-airgap-side-channels-en
status: published
lang: en
translation_of: hacker-archaeology-ep11-airgap-side-channels
translation_source: machine
source_sha256: 0a002cb97ee82bf9
date: 2026-12-23
updated: 2026-12-23
summary: "Flipping through five sets of top security papers from 1985 to 2024: Zoom key recognition accuracy of 93%, hard drive light with 0.064-second key transfer, memory module wall transformer, AI reverse recovery of HDMI screens, and zero-cost physical defense rules for ordinary people."
categories:
  - Thoughts
tags:
  - AI
  - News
cover: "/obsidian-assets/hacker-archaeology-ep11-airgap-side-channels-en/cover-en-6e6eabf1d3.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
article_type: "article"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/hacker-archaeology-ep11-airgap-side-channels/) is authoritative.

> [!abstract]
> Dismantle all wireless cards, block USB drives, unplug speakers, lock in Faraday metal cages—flip through five sets of top security papers from 1985 to 2024 and see how sound, optics, electricity, and magnetism turn internet-disconnected computers into radio stations.
> HyphenTech · Hacker Intrusion Archaeology [011] · 2026-12-23

　　They unplugged the network cable of a computer storing the core private key, removed the wireless network card and Bluetooth module, sealed the USB port with glue, and even soldered the motherboard's speakers and microphone completely off. Do you think that with this completely physically air-gapped machine, even if it had wings, secrets couldn't escape this room?

　　Lab-tested physical reality is even more absurd than spy movies: ** A phone listens to you typing on a laptop from 17 centimeters away, AI can reproduce 95% of the keys without guessing words; The memory sticks on the motherboard act as a radio station, transmitting a 256-bit private key in 0.26 seconds through a 7-meter brick wall; Even if the computer is free of viruses, competitors can still reproduce text on your HDMI monitor through a wall if they set up a software-defined radio (SDR) next door with a deep learning model. **

　　Why can't unplugging the network cable block them? Because firewalls and network cables only lock the "logical channels originally designed for data transmission"; But as long as a computer is plugged in and running, hundreds of millions of transistor switches, fan motors spinning, and LEDs switching between brightness and darkness inevitably release **sound, light, high-frequency electromagnetic waves, and low-frequency magnetic fields** outward. Operating systems can control data packets, but they cannot control Maxwell's equations. Let's directly unfold five sets of classic papers from 1985 to 2024, thoroughly breaking down these five physical side-channels and the ironclad laws of self-defense.

## 1. Acoustic double kill: Zoom meeting listening key recognition accuracy is 93%. Even if you remove the speakers, you can still use a cooling fan to send telegrams

　　The first trick closest to ordinary people, and that doesn't require installing any trojans on your computer, is acoustic keyboard monitoring. In August 2023, Durham University, University of Surrey, and Royal Holloway, University of London, jointly published a paper [A Practical Deep Learning-Based Acoustic Side Channel Attack on Keyboards (arXiv:2308.01074)](https://arxiv.org/abs/2308.01074).

　　The researchers specifically selected a **2021 MacBook Pro scissor-footed keyboard**, known for its quietness, typed each of the 36 common keys 25 times, placed a regular iPhone 13 mini recording at **17 cm** nearby, converted it into a Mel spectrum chart, and fed it to the visual classification network `CoAtNet`.

![kb_setup](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep11-airgap-side-channels/image-kb-setup-74a42b34f3.webp)

　　Without relying on large language models to guess context, **relying purely on voice recognition with single-key accuracy—soars to `95%`! **Even more painful is the remote test at the end: without putting down the phone, directly recording the other person's microphone typing through **Zoom video conference**, with a single-key reproduction rate still as high as **`93%`** (even with Skype, **`91.7%`**).

　　Many people wonder, "Every key sounds like a click, so how can AI distinguish A from K?" —The human ear hears loudness, but the spectrum chart sees the mechanical skeleton: **36 buttons are fixed at different coordinates on the aluminum alloy body, and the millisecond-level difference between the bottom plate resonance mode and the bottom-touch shockwave and the finger's release and rebound at the moment of press are as clear as fingerprints. **

![kb_mel](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep11-airgap-side-channels/image-kb-mel-19a5381c6a.webp)

　　What if the server room manager ruthlessly dismantled the speakers, sound cards, and microphones completely, turning them into a complete "acoustic isolation machine"?

　　The Mordechai Guri team at Ben-Gurion University in Israel proposed a second trick in paper [Fansmitter (arXiv:1606.05915)](https://arxiv.org/abs/1606.05915): **As long as the case still has cooling fans running, the computer will naturally have built-in speakers. **Malicious code that has infiltrated the offline host doesn't need to touch the audio driver at all; just adjust the PWM fan speed (or control CPU load) to make a 7-blade fan switch between **1000 rpm** and **1600 rpm** — the fundamental frequency of the blades cutting through air will jump between approximately **`117 Hz`** and **`187 Hz`**, stretching out a full **`70 Hz`** of clear frequency shift keying (FSK) signals.

　　An ordinary phone 8 meters away can record fan hum and reliably decode, transmitting 900 bits per hour. Stealing a 256-bit private key takes just over ten minutes.

![fan_setup](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep11-airgap-side-channels/image-fan-setup-40e44c1103.webp)

## 2. Optical Frenzy: A grain-sized hard drive flashes 5,800 times per second, shooting the key out the window in 0.064 seconds

　　Even if the data center grits teeth and switches to fanless passive cooling, the third move directly cuts to the optical track—codename **LED-it-GO** ([arXiv:1702.06715 original paper archive](https://arxiv.org/abs/1702.06715)). Almost every desktop, NAS, and server front panel has an inconspicuous hard drive read/write indicator light (HDD LED). Malicious programs only need to initiate disk read/write system calls at specific times to turn this small light into a free-space optical communication transmitter.

![led_drone](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep11-airgap-side-channels/image-led-drone-d3885b58ae.webp)

　　According to actual tests, the hard drive light on a typical motherboard can be driven to flash up to ** per second `5,800` Next ( `5800 Hz` ) **! The human eye's visual limit is only a few dozen Hz; beyond this frequency, staring intently at the case will only make the hard drive light faintly on, completely unaware of it broadcasting wildly. Twenty meters outside the window, a drone with a high-speed shutter hovers or a hundred-yuan optodiode sensor on the opposite floor can reach a maximum reception rate of ** per second `4,000` Bit**——** After passing a 256-bit AES encryption key, just `0.064` In the blink of an eye, the secret flew out the window. **

![led_wave](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep11-airgap-side-channels/image-led-wave-68b6e223c3.webp)

## 3. Partition Electromagnetic and Cage Magnetic Field: Memory modules become radios, and Faraday cages cannot lock in low-frequency magnetic pulses

　　Cutting the hard drive light cables and completely blocking the windows should be enough, right? The **RAMBO attack** (*Radiation of Air-gapped Memory Bus for Offense*, [arXiv:2409.02292 paper](https://arxiv.org/abs/2409.02292)) was released in September 2024 directly turning the memory sticks on the motherboard into wall-penetrating radios. Every time the CPU bypasses the cache and reads or writes data to the DDR memory stick, the memory bus voltage flips rapidly, naturally triggering electromagnetic radiation in the hundreds of megahertz bands.

![rambo_lab](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep11-airgap-side-channels/image-rambo-lab-f204c35b79.webp)

　　Malicious code is used `clflush` Instructions combined with the Power On Control (OOK) and Manchester coding control memory read/write rhythms — dense flash memory is a representative `1` , Silent pause represents the main sign `0` . In the next room, **3 to 7 meters** away, the attacker uses an SDR receiver costing several dozen dollars with a standard antenna, with an interception rate reaching ** per second `1,000` Bit**: Transmitting 256-bit keys only requires ** `0.26` Transmitting a 4096-bit RSA private key takes just over 4 seconds**.

![rambo_spec](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep11-airgap-side-channels/image-rambo-spec-ecd5b65f72.webp)

　　What if you lock the entire computer inside the military-grade "Faraday metal shielding cage"? The same research team broke through a often overlooked physical dead spot in the [ODINI attack (arXiv:1802.02700)](https://arxiv.org/abs/1802.02700): **The copper mesh Faraday cage perfectly reflects high-frequency radio waves but cannot block extremely low-frequency magnetic fields**—just like stuffing a compass into a sealed metal case, the pointer still obediently points north. Malicious code schedules multi-core CPUs to beat full load and idle current, radiating low-frequency magnetic pulses outward like electromagnets, penetrating the Faraday cage 1.5 meters away at 40 bits per second and securely being captured by the magnetic sensor.

![odini_cage](https://hyphentech.top/obsidian-assets/hacker-archaeology-ep11-airgap-side-channels/image-odini-cage-c5ce022342.webp)

## 4. Viewing the screen through walls with no trojans: From modifying old TVs in 1985 to reverse-engineering HDMI images in 2024 with AI

　　Pay attention to a key dividing line: the previously mentioned fan, hard drive light, memory radio, and cage magnetic field all have a hard premise—**attackers must first insert malicious broadcasting code into that disconnected machine through the supply chain, USB drive repair, or insider. **But the fifth technology completely flips the table:** Your computer is spotless and free of viruses, and the opponent can still spying on your monitor in real time from outside the wall! **

　　This is the famous **TEMPEST** in top-secret US military and NATO archives. In 1985, Dutch engineer Wim van Eck publicly demonstrated for the first time reconstructing an old CRT screen by modifying old TVs and antenna partitions; In 2004, Cambridge University security scholar Markus Kuhn published a paper shattering the illusion that "replacing the LCD screen and digital interface is safe"—modern **HDMI/DVI high-speed differential digital video cables** still leak strongly correlated RF envelopes in the hundreds of megahertz frequency bands when transmitting pixel clocks.

　　By July 2024, the team from the University of the Republic of Uruguay published [Deep-TEMPEST (arXiv:2407.09717)](https://arxiv.org/abs/2407.09717), connecting the real HDMI radiation signals intercepted by SDRs to a deep residual denoising network `DRUNet`:** Previously, traditional open-source tools restored real screens filled with snowflakes and character recognition error rates exceeding `90%`. After AI intervened, the average character error rate dropped by over 60 percentage points to `35.3%`**. Commands and large document titles typed in terminals can now be outlined by the naked eye!

| Physical side channel techniques | Core Carriers and Papers | Whether code is required to be embedded first | Measured distance and peak rate | Stealing a 256-bit key takes time |
| --- | --- | --- | --- | --- |
| Acoustic keyboard monitoring | Scissor Foot Sole Resonance + CoAtNet (2308.01074) | No implantation required (purely passive) | Mobile 17cm (95%) / Zoom Remote (93%) | Tap to restore in real time |
| Fansmitter fans make noise | 7-blade cooling fan 1000/1600 RPM (1606.05915) | A speed regulation code must be embedded | 0 ~ 8 meters · 900 bit/h | About 17 minutes |
| LED-it-GO hard drive light | Front panel HDD LED 5800Hz blinking (1702.06715) | Disk read/write code must be embedded | 20 meters outside the window+ · 4,000 bit/s | 0.064 seconds |
| RAMBO memory radio | DDR bus voltage jump + SDR (2409.02292) | Cache refresh code must be embedded | Partition wall 3 ~ 7 meters · 1,000 bit/s | 0.26 seconds |
| ODINI low-frequency magnetic cage | CPU Full Load Current Low-Frequency Magnetic Field (1802.02700) | Load scheduling code must be embedded | Penetrates Faraday cage 1.5 meters · 40 bit/s | About 6.4 seconds |
| Deep-TEMPEST Wall Viewing | HDMI Cable RF Radiation + DRUNet (2407.09717) | No implantation required (purely passive) | Partition SDR Interception · Error rate reduced to 35.3% | Real-time peeping at screen text |

## 5. How to Defend Military Equipment Rooms? Ordinary people only need to do these three zero-cost small tasks well

　　After reading these five moves, don't panic—physical offense and defense rely on distance and signal-to-noise ratio. The NATO **`SDIP-27 / SDIP-28`** (formerly US Military `NACSIM 5100A`) standards enforced by national-level classified data centers are very pragmatic: electromagnetic fields and sound wave energy decay exponentially with distance, so the top-tier `Level A` (assuming the opponent is just 1 meter apart) is used in fully metal shielded custom machines with a low-frequency magnetic shielding chamber `SCIF`, full fiber optic replacing copper wires, power supply with RF filters; At `Level B` and `Level C`, directly pull out a **20 to 100 meter physical control zone**, where even the weakest radiation is drowned out by ambient noise.

　　Back to our daily developers and hardcore players who store cold wallets and private keys, we don't need to build million-level shielded rooms at home. Just make the following three zero-cost actions a habit and you'll block 99% of real-world threats:

- **Before entering the password for online voice meetings, click mute, prioritize using the password manager for auto-filling**: Zoom or Tencent Meeting microphones crackle by hand tapping the master password and API key, effectively giving away a free acoustic spectrum sample; One-click auto-fill with zero tapping sounds, no matter how strong the monitoring model is, it can only record silence.
- **Offline cold devices should not be pressed against street-facing floor-to-ceiling windows; black tape should stick to high-frequency hard drive lights + replacement with a proper HDMI cable with metal braided shielding**: For just a few cents, electrical black tape can eliminate 4000-bit optical channels per second, and thick multi-layer shielded cables can significantly reduce video pixel clock RF leakage.
- **Strictly guarding the offline machine's USB drive and installation package verification gate**: fans, hard drive lights, memory radios, and cage magnetic fields—these four tricks are all scrap metal until you insert the toxic code into the machine. Before importing any scripts or open-source files offline, verify the SHA-256 hash on the connected machine to prevent trojans from entering, and the hidden radio will never boot.

　　Physical network disconnection has always been just the starting point of safety design, not a get-out-of-jail-free card. Understanding the real boundaries of sound, light, electricity, and magnetism—neither blindly believing in "unplugging the network cable and worrying about peace" nor intimidated by lab papers—implementing entry signature verification and casual muting is the clearest defense line for technicians.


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
