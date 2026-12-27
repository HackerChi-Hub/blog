---
title: "Why does a shark bite through 7,000 meters of submarine cable and keep netting? A miracle of penetrating the deep sea floor in 0.2 seconds"
slug: how-the-internet-works-undersea-cables-bgp-en
status: published
lang: en
translation_of: how-the-internet-works-undersea-cables-bgp
translation_source: machine
source_sha256: f3c32e06ac0bfdda
date: 2026-12-25
updated: 2026-12-27
summary: "99% of global transoceanic traffic is trapped in 7,000 meters of deep sea cables only 17 millimeters thick: from the first collapse news LO in 1969, the 10,000-volt high-voltage optical amplifier, to the debunking of 2,060 DNS root mirrors, to the removal of BGP routing black holes and hollow-core fiber."
categories:
  - Thoughts
tags:
  - AI
  - News
cover: "/obsidian-assets/how-the-internet-works-undersea-cables-bgp-en/cover-en-2ee7707d49.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
article_type: "article"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/how-the-internet-works-undersea-cables-bgp/) is authoritative.

> [!abstract]
> In those 200 milliseconds when you open the page, the laser is racing through glass fibers as thick as garden hoses at 7,000 meters deep under 15,000 volts of high voltage—from the "LO" left by the 1969 crash to today's air-core fiber connecting AI supercomputers, revealing the true nature of the internet all at once.
> HyphenTech · Hardcore Science Popularization and Agreement Breakdown · 2026-12-25

　　The moment you click on this article, in less than **`200` milliseconds**, data packets have crossed more than half the globe and landed on the screen. Every day, we talk about "cloud computing" and "cloud storage," as if the data of the world's **6.3 billion** netizens is floating in the sky; **But the physical truth of 2026 is exactly the opposite—the global intercontinental traffic exceeding `99%` is not in the sky at all, but all lying on the pitch-black, icy 4,000 to 8,000-meter deep sea floor. **

## 1. From the two letters "LO" left behind by crashes to distributed fishing nets that can still operate after blowing up half of the nodes

　　In the 1950s, long-distance calls relied on operators manually inserting copper wires into "circuit switching"—connecting both ends and monopolizing the entire line, deleting one telephone exchange in the middle and losing contact on the spot. At the height of the Cold War, RAND engineer Paul Baran drew the "centerless distributed fishing net" that changed human civilization, proposing to cut data into small packages with their own addresses and serial numbers, each running through the air—even if half the middle node was destroyed, the remaining packets would still be rerouted to the end and reassembled to their original state.

![baran_mesh](https://hyphentech.top/obsidian-assets/how-the-internet-works-undersea-cables-bgp/image-baran-mesh-4afcab0027.webp)

![arpanet_lo](https://hyphentech.top/obsidian-assets/how-the-internet-works-undersea-cables-bgp/image-arpanet-lo-4e45e12c77.jpg)

　　At 10:30 p.m. on October 29, 1969, UCLA lab technicians sat in front of a refrigerator-sized `BBN IMP` router and typed humanity's first remote login command `LOGIN`: Input `L` Received, tapped `O` Received, just pressed `G` The host on the other side crashed on the spot, and the handwritten log forever froze the comical **`LO`**. Afterwards, Vinton Cerf and Robert Kahn wrote `TCP/IP` to unify Mandarin for the global heterogeneous network (officially switched to on New Year's Day 1983), and Tim Berners-Lee lit up the first webpage page on the black `NeXTcube` with a "No shutdown" note in 1991.

![cern_next](https://hyphentech.top/obsidian-assets/how-the-internet-works-undersea-cables-bgp/image-cern-next-a088297e90.jpg)

## 2. 7,000 Meters Deep Sea, Only Thick as a Garden Hose: The Truth About 10,000-VoltV DC Pumps and the "Shark Scapegoat"

　　According to [TeleGeography 2026 Global Submarine Cable Statistics](https://www.submarinecablemap.com/), today there are **694 transoceanic optical cable systems lying on the seabed (607 are in service, connecting 1,893 landing stations, totaling **1.3 to 1.5 million kilometers**, enough to circle the equator more than thirty times). Many people think submarine optical cables are as thick as bridge cables—but in fact, only the offshore shoal anti-ship anchor sections are wrapped in double-layer steel armor. **Once sunk to a deep sea plain at 4,000 to 8,000 meters, the entire transoceanic cable is only `17 ～ 20` millimeters in diameter, as thin as a watering hose at home! **

![cable_map](https://hyphentech.top/obsidian-assets/how-the-internet-works-undersea-cables-bgp/image-cable-map-ad960de07d.jpg)

![cable_section](https://hyphentech.top/obsidian-assets/how-the-internet-works-undersea-cables-bgp/image-cable-section-554b10c90f.webp)

　　Cutting this 17mm hose, the center supports communication across half a continent with only a few pairs of ultra-pure quartz fibers as thick as hair, using wavelength division multiplexing to simultaneously insert hundreds of colored laser wavelengths, delivering tens of Tbps throughput; To solve the deadlock of laser attenuation after 70 kilometers, the land landing station directly injects **`10,000 ～ 15,000` volts of ultra-high voltage DC through the copper tubes of the optical cable, driving a subsea titanium alloy erbium-doped optical amplifier every **50 to 80 km** to sustain the light pulses on the spot.

![cable_ship](https://hyphentech.top/obsidian-assets/how-the-internet-works-undersea-cables-bgp/image-cable-ship-e9a31c1dca.jpg)

　　As for the viral online rumor that "sharks bite through submarine cables, causing the entire network to cripple," sharks have truly taken the blame for humanity: **Global cable failures `66% ～ 75%` are all caused by human fishing boats trawling nets and cargo ships anchoring (in 2011, a 75-year-old woman in Georgia mined scrap copper and even shoveled 90% of neighboring Armenia's national grid). Even if a single submarine cable is torn off by anchor, you don't notice it because packet switching and backbone networks have long automatically cut off light pulses from backup transoceanic loops; And although the more than **11,100** satellites in orbit perfectly fill the gaps in the oceanic desert, their total bandwidth is still less than a fraction of the main trunk cables.

## 3. Debunking rumors that "13 main servers were blown up, causing the entire network to crash," and Facebook that vanished with a single command

　　The reason the 200 milliseconds after typing a URL is as stable as clockwork is thanks to the seamless relay of the five-layer protocol—here's a chance-old rumor that's been around for twenty years: **"There are only 13 DNS root servers in the world; just destroy them and the internet is over." "**Completely wrong!" `A` to `M` It's just **13 sets of logical root numbers**. Thanks to Anycast routing technology, by 2026 they'll have **`2,060` physical image nodes worldwide**, so you always connect to the fastest mirror nearby, with no single point of destruction switch.

![dns_roots](https://hyphentech.top/obsidian-assets/how-the-internet-works-undersea-cables-bgp/image-dns-roots-004bd8aa27.jpg)

![bgp_map](https://hyphentech.top/obsidian-assets/how-the-internet-works-undersea-cables-bgp/image-bgp-map-848041dfb1.jpg)

　　The truly great yet fragile crossroads is the border gateway protocol **BGP** (Frankfurt), which connects between 75,000 and 80,000 independent autonomous systems (AS) worldwide `DE-CIX` A single exchange center will surpass peak traffic in October 2026 ** `21.47 Tbps` **) . BGP originated in the 1980s, and at its core, it relied almost entirely on the "mutual trust" of various operators' broadcast signs: in 2008, Pakistan Telecom accidentally broadcast the wrong route, directly sucking global YouTube traffic into a black hole for two hours; On October 4, 2021, a Facebook maintenance order mistakenly removed all its BGP data, causing the entire social empire to vanish from the internet map for over six hours; even repair technicians rushing to the data center entrance couldn't activate the internet access control card.

## 4. 2026 Rewriting Physical Limits: Microsoft Purchases 15,000 Kilometers of "Air-Core Fiber" to Connect Cross-City AI into a Single Chip

　　After fifty-seven years of operation, this giant mesh is being rewritten by AI to rewrite the media's limits at the speed of light. Traditional solid quartz glass refracts laser speeds to only two-thirds of vacuum light speed; The latest commercial hollow-core fiber directly hollows out the core and fills the air, causing laser transmission speeds to skyrocket `30% ～ 45%`, cutting `1.5 毫秒` and dropping latency and losses below `0.1 dB/km`** per 1,000 kilometers. Microsoft has already taken the lead in signing a **15,000 km** order specifically to assemble cross-city AI supercomputing centers into a single logical computing panel.

　　Meanwhile, UDP-based `HTTP/3 QUIC` has captured 21% of global traffic, and post-quantum encryption, which resists quantum cracking, quietly covers more than half of human web page requests.

　　From four university hosts crashing at `LO` in 1969, to today's 1.5 million kilometers of deep-sea lasers, 2,060 root mirrors, and 80,000 autonomous federations—no dictatorial console, no gateway that can shut down the entire network. With just a few plain text open protocols, 6.3 billion people and countless agents are connected. This is the most romantic miracle in human engineering history.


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
