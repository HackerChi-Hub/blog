---
title: "The underlying truth of the global internet: 694 deep-sea optical cables, BGP, and air-core fiber cables fully disassembled"
slug: how-the-internet-works-undersea-cables-bgp-en
status: published
lang: en
translation_of: how-the-internet-works-undersea-cables-bgp
translation_source: machine
source_sha256: 1a3d1d6092ece6b4
date: 2026-12-27
updated: 2026-12-29
summary: "Over 99% of global intercontinental traffic is not in the sky, but is entirely buried within a 17mm glass fiber core at a depth of 7,000 meters in the sea. By combining historical archives, terminal running five-layer packets, and RFC standards, we reveal a panoramic view of the internet's 57-year last-layer operations."
categories:
  - Tech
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
> You press Enter in less than 200 milliseconds, and the packet crosses most of the globe and lands on the screen. Dive into 7,000 meters of deep-sea optical cable, dismantle terminal Layer 5 protocols and 80,000 BGP autonomous systems, and see the true foundation of this network operating for 57 years.
> HyphenTech · A panoramic breakdown of underlying protocols, physical submarine cables, and real machine packet capture

　　You click on a high-definition video and send an API request; in less than 200 milliseconds, the image and data have crossed over half the globe and landed on the screen. By 2026, the International Telecommunication Union (ITU) will have **6.3 billion people** on this internet worldwide, with a penetration rate of 76%. But the vast majority of people who constantly talk about "cloud computing" and "cloud storage" have never truly seen what the internet looks like — many instinctively think data is floating in the sky with satellites sending back and forth overhead.

　　The real world is exactly the opposite. TeleGeography's latest monitoring data for 2026 is very straightforward: **Over 99% of global intercontinental internet traffic is not in the sky, lying on the pitch-black, icy deep-sea floor at depths of 4,000 to 8,000 meters, squeezed into a few pairs of ultra-pure quartz glass cores as thick as hair, racing with lasers. **To see through the internet, the largest engineering machine in human history, we need to break down physical submarine cables, five-layer protocol relays, and the global routing federation into a single line.

> [!tip] First, lay out four sets of 2026 foundational hard data that refresh perceptions
> • Physical submarine cables (TeleGeography 2026): There are 694 submarine optical cable systems worldwide (607 in operation), connecting 1,893 landing stations, with a total length of 1.3 to 1.5 million kilometers, and the deep-sea section has an outer diameter of only 17–20 millimeters; 66%–75% of cable breakages are caused by fishing vessel trawlers and cargo ship anchors, with sharks accounting for only a tiny minority.
> • Domain names and protocols (Root-Servers / IETF): Globally, there are not only 13 DNS root servers, but 13 sets of A–M logical numbers spread across 2,060 physical mirrors; RFC 791 and RFC 793, written 45 years ago, still govern every network connection today.
> • Autonomous Federation (RIPE / DE-CIX 2026): The internet has no master switch, with 75,000 to 80,000 independent autonomous systems swapping about 1.2 million routes daily via BGP; The peak of a single data center in Frankfurt DE-CIX alone reached 21.47 Tbps.
> • 2026 Makeover (Cloudflare Radar / Microsoft): HTTP/3 QUIC rises to 21%, post-quantum encryption covers over 50% of human web traffic; Air-core fiber pushes the speed of light back to near a vacuum of 99.7%, cutting 1.5 milliseconds latency per 1,000 kilometers; Microsoft has signed a 15,000-kilometer order.

## First, from the collapse of four machines in the "LO" in 1969 to distributed fishing nets without a single center

　　To understand why today's network is resistant to destruction and can simultaneously withstand hundreds of billions of devices concurrently, we must first return to the era of manually wired telephones. In the 1930s and 1950s, making a long-distance cross-city call required an operator standing in front of the socket wall and personally plugging in a copper wire to physically connect your home and the other's home. This mechanism is called **Circuit Switching**. It has two fatal flaws: first, extreme wastefulness—if you talk for an hour and even if there is half a minute of silence in the middle, the entire expensive copper wire is monopolized and no one can plug in a single word; second, it is extremely fragile—if any central telephone exchange in the middle is blown up or power cuts out, the entire link is instantly cut off.

　　In the most tense year of the Cold War, 1964, RAND engineer Paul Baran drew a topology comparison chart that had been passed down for half a century while studying communication survival rates under nuclear strikes: on the left is a "centralized star" with all nodes connected to a single point, in the middle is a hierarchical "decentralized" tree, and on the far right is a distributed mesh with no single core. Along with this net, he proposed the concept of packet switching** that completely rewrote information civilization—no longer preemptively blocking exclusive channels, but splitting the entire data into small packages with their own destination addresses and serial numbers, each package selecting idle links to crawl forward in the net; Even if half the nodes are destroyed in the middle, the remaining packs still detour to the finish line, then reassemble them with the exact number of seals.

![Cold War Blueprint | Paul Baran's 1964 drawing of a centralized, decentralized, and destructive distributed packet exchange fishing net](https://hyphentech.top/obsidian-assets/how-the-internet-works-undersea-cables-bgp/image-baran-mesh-4afcab0027.png)

　　This concept saw its first ignition five years later. At 10:30 p.m. on October 29, 1969, Charlie Klein, a student at UCLA, sat in front of a refrigerator-sized **BBN interface message processor (IMP)**, sending the world's first cross-host network message via telephone line to Stanford Research Institute (SRI), hundreds of kilometers away. The original plan was to type the login word `LOGIN`: press `L`, and the other end of the phone would say received; press `O`, and the other end would say received; just as he pressed `G`, the remote host buffer overflowed and crashed on the spot. On that yellowed handwritten log, two somewhat comical letters were permanently frozen — **`LO`**.

![Original History | On October 29, 1969, humanity's first online message reached the UCLA handwritten LO log left by the G crash](https://hyphentech.top/obsidian-assets/how-the-internet-works-undersea-cables-bgp/image-arpanet-lo-86b399ce2f.jpg)

　　Throughout the 1970s, laboratories, universities, and military forces across the country successively built dozens of incompatible local area networks and packet networks, with no one understanding each other's dialects. **Vint Cerf** and **Robert Kahn** stepped forward to design the **TCP/IP protocol family**, forcibly establishing a unified standard of Mandarin for computers worldwide. January 1, 1983, is known as the "Flag Day" in internet history. ARPANET forcibly switched to TCP/IP across the entire network, officially giving birth to the modern Internet.

　　The young internet was hit hard just as it turned five: on November 2, 1988, the **Morris Worm** took down about **10% (approximately 6,000)** networked hosts across the entire network within 24 hours, forcing the world's first Emergency Response Center (CERT) to address cybersecurity. What truly brought this engineer-only network to the public was Tim Berners-Lee of CERN in 1989.

　　His hypertext proposal for the World Wide Web was written by his boss with four English words on the cover—*"Vague, but exciting"*. In 1991, he lit up the first human webpage `info.cern.ch` on the black **NeXTcube** in his office, with a handwritten red warning strip on the front of the chassis: "This machine is a server, shutting down strictly forbidden!" ”

![World Wide Web Origin | CERN Tim Berners-Lee Posted the Strict Prohibition Red Text on the Human First Web Server NeXTcube](https://hyphentech.top/obsidian-assets/how-the-internet-works-undersea-cables-bgp/image-cern-next-faeaa16a44.jpg)

　　Three years later, on April 20, 1994, Beijing's Zhongguancun National Computing and Network Facilities (NCFC) connected a dedicated line to Sprint in the US, officially making China the 77th country in the world to fully access the international internet. Back then, ordinary households used to access the internet by plugging their phone lines into a **56K dial-up modem**—after a piercing handshake screech, the home landline was completely busy, and opening a picture hundreds of KB had to be scanned layer by layer, but for the first time, your desktop computer was directly connected to the entire globe.

## 2. The Clouds Are Not Above: Dive 7,000 meters deep to cut open a 17mm optical cable and supply 10,000 volts of power

　　Pull the camera back to the physical base of 2026. According to TeleGeography's latest 2026 submarine cable map, there are currently **694 submarine cable systems built or under construction worldwide** (of which **607** are in service day and night at sea**), connecting **1,893 coastal landing stations** worldwide, with a total laid length of **1.3 to 1.5 million kilometers**, enough to circle the Earth's equator more than thirty times.

　　In recent years, AI cross-continental training and inference traffic have surged, with major tech giants even stepping in to pull the strings—just Meta's ongoing transoceanic cable project, Project Waterworth, has a single cable length reaching an astonishing **50,000 kilometers**.

![Deep Sea Artery | 694 submarine cables carrying over 99% of the world's intercontinental flow and 1.5 million kilometers of seabed map](https://hyphentech.top/obsidian-assets/how-the-internet-works-undersea-cables-bgp/image-cable-map-2e4dab2060.jpg)

　　Many people imagine submarine cables as thick as steel cables on cross-sea bridges, but that's completely wrong. Only in shallow areas near the coast where anchors and trawl nets are likely to be exposed do cables wrap themselves in double-layered galvanized steel wire armor; Once they sink to deep sea plains at 4,000 to 8,000 meters, external threats drop sharply. To reduce payload and laying costs, engineers make the deep-sea segment cables only 17 to 20 millimeters thick—about as thin as a rubber hose in your hand.

　　Using a scalpel, you cut the 17mm hose lengthwise; each layer inside is battling deep sea pressure, seawater corrosion, and light signal attenuation: the outermost layer is a high-pressure insulated polyethylene sheath; Inside is a layer of **solid copper tube** and a high-strength steel wire framework; Tightly protected in the center, carrying the lifeline of international communications across half a continent, are only a few pairs to dozens of ultra-pure quartz glass fibers as thick as a hair.

![Anatomical Section | Deep Sea Section only 17 to 20 mm thick: polyethylene insulation, 10,000-volt copper tube, and quartz glass core wrapped with steel wire](https://hyphentech.top/obsidian-assets/how-the-internet-works-undersea-cables-bgp/image-cable-section-554b10c90f.png)

　　When digit bits 0 and 1 enter the fiber, the optical module modulates them into high-speed flashing laser pulses. The fiber consists of a high refractive index core and a low refractive index cladding. As long as the laser incidence angle exceeds the critical angle, **Total Internal Reflection** will continuously occur at the interface—even if the cable bends around the seabed and mountains, the light pulses remain locked inside the glass core and rush forward. Even more ruthless, **DWDM (Dense Wavelength Division Multiplexing)** technology: engineers simultaneously inject **over 100 different wavelengths** into the same fiber, each transmitting in parallel without interference, allowing the throughput of a single fiber to easily spike to tens of Tbps per second.

![Fiber compounding | Full internal reflection locks in laser overlay DWDM wavelength division multiplexing, allowing a single fiber to concurrently transmit hundreds of wavelengths and reach tens of Tbps](https://hyphentech.top/obsidian-assets/how-the-internet-works-undersea-cables-bgp/image-wdm-100-8b61835cd2.jpg)

　　But even the purest glass has optical loss; laser pulses will noticeably attenuate after traveling 70 kilometers in the sea. At depths of four to five thousand meters, substations can't be built—how can optical signals survive? The answer is highly reminiscent of heavy industrial violence: engineers directly use copper tubes in the optical cable to forcibly inject **10,000 to 15,000 volts (1A–2A) of ultra-high voltage DC into the seabed from landing stations on both shores; Then, every **50 to 80 kilometers (about 70 kilometers on average)**, a titanium alloy **EDFA (erbium-doped fiber amplifier)** withstanding hundreds of atmospheres is directly soldered in series onto the optical cable.

　　Without turning the light back into electricity, high-voltage DC drives a pump laser to excite erbium ions, amplifying the decayed light pulses at full capacity on the cold, pitch-black seabed, crossing the Pacific and Atlantic in relay.

![Underwater Life | Direct on-land injection of 10,000 to 15,000 volts ultra-high voltage DC power, welding titanium alloy erbium-doped optical amplifiers every 50 to 80 kilometers](https://hyphentech.top/obsidian-assets/how-the-internet-works-undersea-cables-bgp/image-edfa-15kv-57a7a08220.jpg)

　　Here's a widely circulated rumor online: many people have seen short videos of deep-sea sharks biting optical cables and assume that the main reason for cable breakages is shark gnawing. The International Commission for the Protection of Submarine Cables (ICPC) has long reported the cold truth—shark bite marks, underwater earthquakes, and volcanic landslides together account for only a tiny fraction. ****66% to 75% of global submarine cable disruptions are primarily caused by human fishing boat bottom trawling and cargo ship anchorage and dragging and anchoring**.

　　In February 2024, the Red Sea shipwreck *Rubymar* tow anchor and directly severed multiple Eurasian backbone cables including AAE-1, EIG, and SEACOM, instantly affecting 25% of regional traffic and forcing a large number of Eurasian packets to detour via Africa's Cape of Good Hope, causing latency to skyrocket. Landing on land is equally vulnerable: On March 28, 2011, a 75-year-old Georgian woman used a shovel to dig up scrap copper and severed cross-border mainline fiber optic cables across the land, shutting down 90% of neighboring Armenia's national network (about 3.2 million people) for a full five hours**.

![Culprit of Cable Breakage | Submarine Optical Cable Repair and Laying Vessels and Real Fault Accounts: 66% to 75% of Cable Breakages Originate from Fishing Boat Trawlers and Cargo Ship Anchors](https://hyphentech.top/obsidian-assets/how-the-internet-works-undersea-cables-bgp/image-cable-ship-faults-d1e38db343.jpg)

　　After the submarine cable lands, it is wired to the backbone router of the data center via micron-level arcs of fiber optic fusion splicers, then finally enters the metropolitan area network, into your home wall with fiber optic and optical modems, or even rushes up to base station towers to become radio waves. Looking at a set of real-world infrastructure data from the China Internet Network Information Center (CNNIC 57th report) in 2026: China alone has built **4.838 million 5G base stations**, steadily supporting **1.125 billion internet users** (penetration rate 80.1%), with mobile internet usage rates as high as **99.6%**, and active IPv6 users surpassing **850 million**.

　　Can the dense transit SpaceX Starlink overhead phase out submarine cables? The scale becomes clear. By the end of 2026, Starlink will have over **11,130 satellites in orbit**, serving **13.6 million users worldwide**, completely rewriting the connectivity challenges of ocean-going cargo ships, airliners, desert mining areas, and remote mountain disaster zones. But radio spectrum bandwidth and single-satellite laser inter-satellite link throughput have physical ceilings—the combined global available bandwidth of tens of thousands of low-Earth orbit satellites is not even a fraction of the fraction of several transatlantic trunk submarine cables. The next decade is very clear: submarine cables will continue to bear the heavy burden of intercontinental traffic, while LEO satellites focus on remote and mobile patches; the two are not substitutions at all. **

## 3. What happens within 200 milliseconds after pressing Enter? Real terminal proof five-layer protocol relay

　　Submarine optical cables pave the physical path, allowing tens of billions of phones, computers, and servers worldwide to fuse lasers simultaneously into submarine cables. Why is it that when you type a URL in your browser and press Enter, the webpage pops up in less than 200 milliseconds, without linking into someone else's mailbox or losing frames or garbled text? It's thanks to the relay of **five-layer precision protocol encapsulation** wrapped outside the data.

　　The textbook model was too dry, so I directly ran real DNS-over-HTTPS (DoH) and `curl -svI --http2` probes on my local terminal, extracting the real return logs and breaking them down line by line:

```bash
# 第一步：DNS 电话簿查询（支持 IPv4 A 记录与 IPv6 AAAA 记录）
$ dig @1.1.1.1 +tcp +stats cloudflare.com
;; HEADER opcode: QUERY, status: NOERROR
;; ANSWER SECTION:
cloudflare.com.   1   IN   A   198.18.5.155

# 第二步：真实访问 B 站首页，完整查看 IPv6 建连、TLS 1.3 加密套件与 HTTP/2 多路复用
$ curl -svI --http2 https://www.bilibili.com/
* Host www.bilibili.com:443 was resolved.
* IPv6: 2001:2::113  |  IPv4: 198.18.1.20
*   Trying [2001:2::113]:443...
* ALPN: curl offers h2,http/1.1
* (OUT), TLS handshake, Client hello (1): [321 bytes]
* (IN),  TLS handshake, Server hello (2): [122 bytes]
* (IN),  TLS handshake, Certificate (11): [4378 bytes]
* SSL connection using TLSv1.3 / AEAD-AES256-GCM-SHA384
* ALPN: server accepted h2
* Connected to www.bilibili.com (2001:2::113) port 443  (using HTTP/2)
```

Real endpoint packet capture record (2026-12-21): From DNS resolution to IPv6 addresses, to TLS 1.3 encrypted handshake and HTTP/2 connection completed seamlessly

![Real Machine Demonstration | Terminal Practical Run DoH Domain Name Resolution with Curl TLS 1.3 Plus HTTP/2 Handshake, 200 milliseconds Five-Layer Packet Breakdown](https://hyphentech.top/obsidian-assets/how-the-internet-works-undersea-cables-bgp/image-terminal-probe-a784f6b1d1.jpg)

　　Let's look at step one: **DNS (Domain Name System, defined in 1987 RFC 1034)**. The human brain is good at remembering `bilibili.com` domain names; router chips only recognize pure numeric IP addresses. Within milliseconds of pressing Enter, the recursive resolver queries the root domain, top-level domain, and authoritative server step by step, translating the domain into the real IPv4 or IPv6 house number. Here's an old rumor: there are always people online who scare people by saying "there are only 13 DNS root servers worldwide, most in the US. Unplug and the whole world is cut off."

　　This confuses logical numbering with physical machines—**A to M's are just 13 sets of logical root identifiers** (limited by early 512-byte UDP packet capacity). Thanks to **BGP Anycast** technology, by 2026, these 13 sets of roots have been deployed globally with **2,060 physical mirror clusters**! Just like this real-time K-root cabinet in the AMS-IX data center in Amsterdam, your DNS requests are always automatically routed to the image closest to you, with no vulnerable single point of 'blowing up 13 machines and paralyzing the world.'

![Rumor busting | Amsterdam AMS-IX On-site Shoot of K Root Physical Cabinet: A to M Thirteen Logical Roots Deployed, 2060 Mirrors Deployed](https://hyphentech.top/obsidian-assets/how-the-internet-works-undersea-cables-bgp/image-dns-roots-905961f22b.jpg)

　　After obtaining the target IP address number, in September 1981, DARPA issued `RFC 791` (IP protocol) and `RFC 793` (TCP protocol) officially took over—these two plain text specifications typed 45 years ago still dominate every click you make today. The network layer's **IP protocol** writes the source address, destination address, and maximum survival number **TTL (Time to Live)** on the packet skin (TTL minus 1 per router, zeroing and then discarding to prevent misroute packets from circling permanently in the network).

　　The old 32-bit **IPv4** has only about **4.3 billion** addresses in total, which have long been split and can only be barely scraped by with NAT; while the 128-bit **IPv6** provides $3.4 \times 10^{38}$ addresses, enough to assign hundreds of millions of unique address numbers to every grain of sand on the Earth's surface.

　　The transport layer **TCP protocol** wrapped inside IP packets is extremely rigorous: it marks large web pages and video slices with sequence numbers, first `SYN → SYN-ACK → ACK` three handshakes confirm normal transmission. If any packet is lost during transmission due to underwater or router congestion, the receiver's confirmation number is stuck, and the sender immediately retransmits and activates congestion control evasion; On top of that, the TLS 1.3** (`AEAD-AES256-GCM-SHA384`) encryption armor seen in the terminal log is applied to prevent man-in-the-middle eavesdropping and tampering, and finally the encrypted byte stream is sent into the browser via the **HTTP/2** pipeline to render as a page. To clearly understand this layered evolution, let's organize the generation difference between the five-layer encapsulation and the third-generation HTTP transmission into a comparison table:

| Protocol layer / Evolution generation | Represents protocols and core RFCs | Core responsibilities and key header fields | 2026 Production Status and Pain Point Breakthroughs |
| --- | --- | --- | --- |
| Application Layer (L5/L7) | HTTP/1.1 → HTTP/2 → HTTP/3 / DNS (RFC 1034) | Request web pages, APIs, audio and video streams; DNS translation of domain names and IPs | Cloudflare 2026: HTTP/2 accounts for 51%, HTTP/1.x accounts for 27%, and HTTP/3 QUIC surges to 21%. |
| Secure encryption layer | TLS 1.3 (RFC 8446) + PQC hybrid key exchange | 1-RTT ultra-fast encrypted handshake, certificate verification, and tamper-proof protection | Post-quantum encryption (PQC), which defends against future quantum computing cracks, now covers over 50% of human web traffic |
| Transport Layer (L4) | TCP (RFC 793) / UDP / QUIC (RFC 9000) | Slice sorting, packet loss retransmission, traffic and congestion control | TCP has front-of-line blocking (losing 1 packet to full stream); UDP-based QUIC fusion TLS 1.3 completely solves the throttle lag |
| Network Layer (L3) | IPv4 (RFC 791) / IPv6 / BGP-4 (RFC 4271) | Cross-network addressing, TTL anti-loop, and cross-autonomous system global routing notifications | China's active IPv6 users exceed 850 million; Globally, 75,000–80,000 AS users rely on BGP to maintain about 1.2 million routing prefixes |
| Link and Physical Layer (L1–L2) | Ethernet / Wi-Fi / 5G / Fiber DWDM & Air-Core Fiber | Transmission of electrical pulses, radio waves, and laser pulses in glass/air | 694 submarine optical cables support over 99% of transcontinental traffic; Air-core optical fibers push the speed of light back to near vacuum by 99.7% |

> The protocol standard is based on IETF RFCs 791/793/1034/8446/9000; 2026 proportion data is verified from Cloudflare Radar Year in Review and CNNIC 57.

## 4. Eighty thousand autonomous federations worldwide: How the BGP "megaphone" supports the world, and why can giants disappear in one second?

　　The IP packet mentioned earlier knows the destination address, but from Hangzhou Telecom to New York Cloudflare, with dozens of different operators in between, how does the router know who to deliver the package to next? The answer is the most shocking and vulnerable layer of the entire internet—**BGP (Border Gateway Protocol)**.

　　The internet has never been the private property of any one giant; at its core, it is a loose federation of 75,000 to 80,000 independent autonomous systems (AS) worldwide. Every major operator, cloud giant, or university has its own unique global identifier—for example, the real ownership we can find directly from the RIPE public routing database: **Cloudflare is `AS13335` (declaration `1.1.1.0/24`), Google is `AS15169` (declaration `8.8.8.0/24`), China Telecom is `AS4134`, Alibaba Cloud is `AS45102` (declaration `223.5.5.0/24`)**.

```json
{
  "1.1.1.1":  { "asns": ["13335"], "prefix": "1.1.1.0/24",  "holder": "CLOUDFLARENET - Cloudflare, Inc." },
  "8.8.8.8":  { "asns": ["15169"], "prefix": "8.8.8.0/24",  "holder": "GOOGLE - Google LLC" },
  "223.5.5.5": { "asns": ["45102"], "prefix": "223.5.5.0/24", "holder": "Alibaba (US) Technology Co., Ltd." }
}
```

RIPEstat Public BGP Database True Ownership Query Returns: The only AS ID card of major global giants in the Autonomous Federation

![Autonomous Federation | A global topology of 75,000 to 80,000 independent autonomous systems worldwide interconnected via BGP Border Gateway protocol](https://hyphentech.top/obsidian-assets/how-the-internet-works-undersea-cables-bgp/image-bgp-map-87c1cd51c7.jpg)

　　These 80,000 autonomous systems are fully loaded with fiber direct interconnection in super Internet exchange centers (IXPs) like Frankfurt's **DE-CIX** and Amsterdam's **AMS-IX**—just the Frankfurt DE-CIX data center alone saw peak switching traffic soar to an astonishing **21.47 Tbps** in October 2026 (DE-CIX's global cluster peak reached **32.1 Tbps**). **BGP is the loudspeaker for these 80,000 giants to shout their way**: every day, about **1.2 million routing claims (RIBs)** roll across the global routing table, and routers shout to their neighbors, "To go to that subnet to find me, just three hops."

　　The problem lies in BGP's origins. It was born in the late 1980s within a small circle of scientists familiar with each other, with the underlying design almost entirely relying on old-fashioned "verbal trust"**—whenever a neighbor shouted a more precise prefix path, everyone would tacitly believe it first (only in recent years did RPKI cryptography route source verification gradually catch up). Thus, history repeatedly experienced absurd and terrifying major network outages:

　　On February 24, 2008, Pakistan Telecom (`AS17557`) originally intended to block YouTube domestically, but accidentally broadcast a thinner `/24` router to Hong Kong's upstream operator PCCW. Within minutes, it spread across backbone routers worldwide, **sucking all the world's YouTube traffic into Pakistan's black hole, causing a nearly two-hour global outage**. The incident on October 4, 2021, was even more dramatic: Facebook (`AS32934`) issued a mistaken order during routine backbone network maintenance to directly deactivate and reset all BGP routes in its data centers.

　　The consequences instantly triggered a chain collapse—Facebook's DNS authoritative servers could not be found, and the three major national apps—Instagram, WhatsApp, and Facebook—completely vanished from the internet map for over 6 hours**; Even their own engineers rushed to the data center to manually plug in and put out the fire, but because the access card verification system was also posted on their own intranet, **couldn't open the data center door**! In a decentralized internet, if you just press the wrong line of command on a sign, a trillion-yuan empire can instantly become an island.

![Routing lost | October 4, 2021 Facebook maintenance order mistakenly unpulled all BGP routes causing DNS crash and six hours of access offline](https://hyphentech.top/obsidian-assets/how-the-internet-works-undersea-cables-bgp/image-bgp-fb-outage-d7d1e57fb7.jpg)

| Year / Date | Landmark events | Underlying failure / breakthrough mechanism | Scope of impact and industry consequences of verification |
| --- | --- | --- | --- |
| 1969-10-29 | UCLA issues its first LO message | ARPANET IMP packet switching first test, hit the G buffer overflow and crashed | Verified packet switching successfully and left behind humanity's first handwritten network operation log |
| 1983-01-01 | TCP/IP Flag Day | ARPANET uniformly switches RFC 791/793 protocol stacks across the entire network | Breaking the fragmentation of heterogeneous local area networks, the modern internet was officially born |
| 1988-11-02 | The Morris worm outbreak | Self-replication exploits the sendmail/finger vulnerability to fill host processes | About 10% (6,000 hosts) across the entire network were outnumbered within 24 hours, leading to the creation of the CERT security system |
| 1994-04-20 | China has full-featured internet access | The Zhongguancun NCFC 64 Kbps dedicated line connects to the US Sprint | China became the 77th country with full access; By 2026, it will reach 1.125 billion internet users |
| 2008-02-24 | Pakistan Telecom hijacks YouTube | AS17557 Accidentally leaking a more precise /24 BGP prefix to the world | Global YouTube traffic was sucked into a black hole and cut off for about 2 hours, exposing BGP's trust blind spot |
| 2011-03-28 | Georgia's shovel cuts off the national grid | A 75-year-old man accidentally digs up scrap copper and accidentally clears cross-border underground backbone optical cables | In neighboring Armenia, 90% (3.2 million people) experienced internet outages for 5 hours, highlighting the redundancy shortcomings of terrestrial cables |
| 2021-10-04 | Facebook BGP has been completely reset to zero | Backbone network maintenance command mistakenly pulls AS32934 all BGP routes | Three major apps were globally disconnected for 6+ hours, DNS crashed, and even data center access control couldn't be swiped |
| 2024-02 | Rubymar in the Red Sea tow anchor and breaks | Shipwrecks tow anchors and break major Eurasian submarine cables such as AAE-1/EIG/SEACOM | Impact 25% of regional traffic, forcing a large number of Eurasian communications to detour through Africa |

> All dates, AS numbers, and impact data are verified from IETF, RIPE, APNIC, TeleGeography, and original incident review files.

## 5. 2026 Fundamental Overhaul: QUIC, post-quantum encryption, air-core fiber, and the undercurrents of machine internet

　　Don't think the internet, which has been running for 57 years, is already finalized. In 2026, the underlying infrastructure is undergoing a comprehensive overhaul from cryptography and transport layers to the physical materials of glass itself. Let's look at the protocol layer: Cloudflare Radar 2026 tests show global internet traffic increased by **19%** year-on-year; At the transport layer, although HTTP/2 still accounts for **51%**, the UDP-based **HTTP/3 QUIC (RFC 9000)**—which integrates encrypted handshakes and traffic control into the same protocol and completely eliminates TCP queue blocking—has already surged to **21%**—when you enter a subway tunnel and cut to base stations, your video no longer freezes for ages; behind it lies QUIC connection migration (Connection ID) as the backup.

　　Meanwhile, to guard against future quantum computers attacking today's data with a "steal ciphertext first, crack later" tactic, **post-quantum encryption (PQC)** hybrid key exchange has quietly covered over **50%** of human web traffic.

　　This even more stunning breakthrough directly rewrites the physical limits of optical fibers. Traditional solid quartz glass has a refractive index of about 1.468, and the laser traveling inside the glass moves at only two-thirds the speed of vacuum light (about **204,000 km/s**), with a one-way travel time of 4.90 milliseconds per 1,000 km. In the past two years, hollow-core fibers that have entered commercial use rely on precise microstructure walls to completely hollow out the glass core, allowing the laser to run wildly through the core's air channels (refractive index $n \approx 1.0003$), instantly restoring the speed of light back to nearly vacuum at **99.7% (about 299,700 km/s)**!

　　One-way travel per 1,000 kilometers has been reduced to 3.34 milliseconds, **transmission speed has surged by 30% to 45%, and about 1.5 milliseconds latency per kilometer has been cut off**; the latest laboratory and engineering loss records have also fallen below **0.1 decibel (0.091 dB/km)**. Microsoft Azure has signed a major contract for **15,000 kilometers** of air-core fiber, specifically connecting cross-city hyperscale AI computing centers into a single low-latency superchip.

![2026 Renewal | Air-core Fiber 1000 km Race Test: Speed of light surges by 30% to 45%, saving 1.5 milliseconds per 1,000 kilometers, Microsoft signs contract for 15,000 kilometers](https://hyphentech.top/obsidian-assets/how-the-internet-works-undersea-cables-bgp/image-hollow-core-fiber-2be9c4be9e.jpg)

> [!warning] Three undercurrents beneath the peak: 2 billion offline users, a 31.4 Tbps flood, and AI crawlers
> This network is far from equal and worry-free for everyone. ITU 2026 data reminds us: a full 2 billion people worldwide are still completely offline, high-income countries have internet connectivity rates as high as 93%, while low-income countries have only 32%. In the connected world, the intensity of offense and defense is soaring exponentially—Cloudflare 2026 tested a single DDoS attack peak of an astonishing 31.4 Tbps, and various AI crawlers have already swallowed 4.2% of global HTML web requests. The internet is rapidly shifting from a "web for people to see" to a "web of machines coexisting with humans and massive AI agents."

## 6. IETF RFC standards, submarine cable maps, and authoritative original link indexes of measured data

| Categories of materials | Standard / Report / Authoritative database name | Firsthand verification of the original chain |
| --- | --- | --- |
| Internet protocol | IETF RFC 791 — Internet Protocol (IPv4, DARPA 1981) | [View page: datatracker.ietf.org · rfc791](<https://datatracker.ietf.org/doc/html/rfc791>) |
| Transmission control | IETF RFC 793 — Transmission Control Protocol (TCP, 1981) | [View page: datatracker.ietf.org · rfc793](<https://datatracker.ietf.org/doc/html/rfc793>) |
| Domain name system | IETF RFC 1034 — Domain Names Concepts and Facilities (DNS) | [View page: datatracker.ietf.org · rfc1034](<https://datatracker.ietf.org/doc/html/rfc1034>) |
| Next-generation transmission | IETF RFC 9000 — QUIC: A UDP-Based Multiplexed Transport | [View page: datatracker.ietf.org · rfc9000](<https://datatracker.ietf.org/doc/html/rfc9000>) |
| Panoramic view of the submarine cable | TeleGeography Submarine Cable Map (694 global submarine cable dynamic maps) | [View page: www.submarinecablemap.com](<https://www.submarinecablemap.com/>) |
| Root server | Root-Servers.org (Global A–M 13 groups rooted 2,060 free-play mirror real-time graphs) | [View page: root-servers.org](<https://root-servers.org/>) |
| Backbone exchange | DE-CIX Frankfurt Traffic Statistics (21.47 Tbps peak statistics) | [View page: www.de-cix.net · statistics](<https://www.de-cix.net/en/locations/frankfurt/statistics>) |
| Routing forensics | RIPEstat (Global 75,000–80,000 autonomous system AS numbers and BGP prefix lookups) | [View page: stat.ripe.net](<https://stat.ripe.net/>) |
| Flow radar | Cloudflare Radar Year in Review (HTTP/3, PQC, DDoS, and AI Crawlers) | [View page: radar.cloudflare.com](<https://radar.cloudflare.com/>) |
| China's infrastructure | CNNIC China Internet Development Statistical Report (5G, IPv6, and Internet User Scale) | [View page: www.cnnic.net.cn](<https://www.cnnic.net.cn/>) |
| Worldwide popularity | ITU Facts and Figures (Global 6.3 billion online versus 2 billion offline gap) | [View page: www.itu.int · facts-figures](<https://www.itu.int/itu-d/reports/statistics/facts-figures/>) |

> When accessing authoritative overseas sites such as IETF, TeleGeography, RIPE, some regions require an international network environment.

　　From four university hosts in 1969 that crashed after typing the third letter, to today's 1.5 million kilometers of submarine fiber optic cables, 2,060 DNS root mirrors, and 80,000 independent autonomous systems calling each other out, the greatest thing about the internet is not a single supercomputer, but its lack of master switches and dictatorial centers. With just a few publicly readable plain-text protocols for all humanity, it has firmly connected 6.3 billion people to the next generation of AI.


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
