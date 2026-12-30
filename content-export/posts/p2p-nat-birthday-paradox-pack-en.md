---
title: "Symmetric NAT Drilling Test: Birthday Paradox 256-port Blind Shooting and Tailscale source code"
slug: p2p-nat-birthday-paradox-pack-en
status: published
lang: en
translation_of: p2p-nat-birthday-paradox-pack
translation_source: machine
source_sha256: c9f9855fcffd375f
date: 2026-12-26
updated: 2026-12-30
summary: "Dismantling 32 years of NAT access control and 30-second status tables, go-libp2p half-range RTT synchronization, Birthday Paradox 256 socket M5 Pro real-machine tests, and uncovering the engineering truth behind the zero-line collision code on Tailscale's mainline."
categories:
  - Tech
tags:
  - AI
  - News
cover: "/obsidian-assets/p2p-nat-birthday-paradox-pack-en/cover-en-9e755e2773.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
article_type: "article"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/p2p-nat-birthday-paradox-pack/) is authoritative.

> [!abstract]
> From the 1994 RFC 1631 temporary patch, go-libp2p half-RTT pairs, M5 Pro real 256 socket collisions, to why the Tailscale mainline still has zero lines of birthday paradox code to date.
> HyphenTech · Underlying Network Testing · 2026-12-26

　　Every day, making HD video calls, engaging in online battles, remotely connecting home to a computer with RustDesk or Parsec, or blasting BitTorrent through several GB of image files—there's an unintuitive reality behind it: devices at both ends of the communication are hidden behind their respective routers, and the firewalls on both sides firmly block all inbound traffic from strangers. Yet they can still connect directly within two seconds, without software vendors paying exorbitant fees to buy relay cloud server bandwidth.

![Mechanism Overview | Firewalls on both sides completely prohibit simultaneous outgoing outbound communication](https://hyphentech.top/obsidian-assets/p2p-nat-birthday-paradox-pack/image-dual-firewall-door-79e6a9bfdb.jpg)

　　The underlying technology supporting this free high-speed direct connection is called **P2P intranet tunneling (NAT Traversal)**. Even the hard-symmetric router that troubles engineers the most—"randomly changing ports every time outbound packets"—can use the **birthday paradox** from high school probability classes to break through 65,535 port locks in less than two seconds. But when you open the open-source flagship project `Tailscale` mainline repository that has written this technique into textbooks across the internet, you encounter a shocking twist: until December 2026, not even a single line of birthday paradox port scanning code in its production source code `wgengine/magicsock` dared not be uploaded.

> [!tip]
> Core Demonstration Overview: ACM IMC 2026 covers 6.25 million real drilling operations in 167 countries, with a conventional direct connection rate of about 70% (97.6% of successful first launches); Single-sided hard-symmetric NAT can reach 87.05% with 256 sockets + 512 probe packets (48 KB bandwidth), with 2,048 packets reaching 99.97%; Bilateral hard-symmetric space skyrockets to 4.295 billion direct invalidations, exceeding the Juniper SRX300's 64,000 session limit. At the end of the article, zero-dependency Python test scripts and all IETF RFC/top conference papers are provided.

## 1. Why are software vendors so desperate to do P2P? From cloud bills to 32 years of NAT access walls

　　First, lay out the most realistic business motives. In daily high-frequency networking, there are four types of traffic that consume the most bandwidth: real-time audio and video calls like WeChat and Discord, low-latency online battles between PS5/Xbox and Steam, remote desktop connection to the main or home NAS, and BitTorrent large file distribution. If all this traffic, often hundreds or even several gigabytes, goes through the vendor's central data center, packets must first take a long route to cloud servers and make a big loop, causing round-trip latency (RTT) to spike immediately; The outbound bandwidth bill of thousands of concurrent traffic is enough to shut down any free software.

![Cost Contrast | Schematic of Central Cloud Transfer Detour and High Concurrency Bandwidth](https://hyphentech.top/obsidian-assets/p2p-nat-birthday-paradox-pack/image-cloud-vs-p2p-d0439da7f1.jpg)

　　The P2P approach is very straightforward: at the moment of connection, borrow a very lightweight signaling server to pass public network address numbers; Once the two devices hold hands, all subsequent audio, video, frames, and large file packets are connected end-to-end directly, helping manufacturers cut 80-90% of relay bandwidth costs while reducing transmission latency to the speed of light and physical routing thresholds. In 6.25 million real network measurements published in ACM IMC in October 2026, half of the nodes switched from central relays to P2P direct connections, with round-trip latency cut to below 70% of relay levels.

　　But you have to tie two computers behind ordinary broadband directly into a wall built for 32 years. Early ARPANET and the first internet gave each access host a dedicated public IP, allowing everyone to send direct packets point-to-point. But IPv4 has 32-bit addresses, and theoretically the pool is only **4.295 billion** (exact value 4,294,967,296), and by the early 1990s, it was almost all allocated.

　　In 1994, engineers Kjeld Egevang and Paul Francis wrote the world's first NAT protocol proposal, **[RFC 1631](https://www.rfc-editor.org/info/rfc1631/)**, attempting to extend the lifespan of a local area network sharing a very small number of public IPs. The two authors issued a written warning in the document: **NAT must never be a long-term solution**; it will undermine the internet's original end-to-end architecture and cause applications relying on two-way direct connections to hit walls everywhere.

![Historical Originals | RFC 1631 Warning Temporary Patch Continues for 32 Years](https://hyphentech.top/obsidian-assets/p2p-nat-birthday-paradox-pack/image-rfc1631-32years-bb4a56993a.jpg)

　　But this temporary band-aid, originally intended for a few years, was put on for a full 32 years, eventually evolving into a NAPT (Network Address Port Translation, defined by `RFC 3022`) router on every household desk. You can think of this home router as the front desk of an office building: the entire building has only one main address to the public, which is the public IP assigned by the operator; Dozens of phones, computers, and game consoles in the building are distinguished by different room numbers assigned by the front desk, which is the 16-bit port number, from `1` to `65,535`, totaling over 65,000.

![Strict Access Rules | Ports 65,535 only allow proactive exit and block unfamiliar inbound stations](https://hyphentech.top/obsidian-assets/p2p-nat-birthday-paradox-pack/image-ports-65535-rule-b679a91d89.jpg)

　　The front desk strictly enforces a strict rule of status firewalls: ** Sending emails outside the room is allowed freely; any unsolicited data packets from the external network are stopped and discarded at the door on the spot (DROP)**. When you connect on PS5 or Xbox, the screen often shows a red `NAT Type: Strict` warning, blocking the door with this "exit-only, no-entry" door.

　　Here, we need to correct a common specification detail in old tutorials across the web: many people still memorize the 2003 `RFC 3489` four-cone classification of "full cone / restricted cone / port constrained cone / symmetric," but the IETF officially abandoned the old four-cone classification as early as **[RFC 4787 (BCP 127)](https://datatracker.ietf.org/doc/html/rfc4787)** in 2007, splitting NAT behavior into two orthogonal axes: **Mapping** and **Filtering**:

| Behavioral Dimensions (RFC 4787) | Loose / Easy NAT | Medium limit tier | Strict / Hard NAT |
| --- | --- | --- | --- |
| External port mapping behavior (Mapping) | `EIM` Endpoint-Independent Mapping: The same internal network port is sent to any target, while the external network port remains unchanged | `ADM` Address-dependent mapping: Switch external network ports when the target IP changes | `APDM` Dual correlation between address and port: Any change in target IP or port randomly changes to a new port (commonly known as hard symmetry) |
| Inbound packet filtering behavior (Filtering) | `EIF` Endpoint-free filtering: As long as the hole is opened, any host on the external network can infiltrate | `ADF` Address-related filtering: Only allow return requests from target IPs that have been actively contacted | `APDF` Dual-correlation filtering of addresses and ports: only recognizes replies from "exact IP + exact port of the just sent packet." |
| Home routers / carrier real network distribution | Most home broadband devices default to `EIM + APDF`, and conventional two-way drilling can directly penetrate the device | Some enterprise boundary gateways and custom firewall firmware | Cellular 4G/5G operator CGNAT is about **40%** hard-symmetric (tested at ACM IMC 2016) |

> The most common home broadband combination in reality is EIM (Fixed Mapping) + APDF (Strict Filtering); What really locks up conventional holes is hard-symmetric NAT that turns the mapping axis into APDM (Random Flop).

## 2. Simultaneous hole punching and halfway table matching: STUN packet capture, go-libp2p three-line synchronization, and Tailscale magic numbers

　　Both doors strictly forbade strangers from entering, and the first crack was hidden in the temporary visitor logbook with a countdown in the front desk's hand. The router's memory maintained a NAT status transition table, specifically noting "Which machine in the room just sent a message to which IP and port on the external network."

　　Although `RFC 4787 REQ-5` recommends UDP mapping timeouts not less than 120 seconds (300 seconds is recommended), in reality, most home routers and cloud vendor NAT gateways (like Google Cloud NAT) only remember about **30 seconds** by default—which is why many long connection protocols set the keepalive heartbeat to **24 to 29 seconds** according to `RFC 5626`. If you actively send a packet within these few dozen seconds window, the front end will put the other party on a temporary whitelist and conveniently let them recall.

　　The first trick for P2P drilling is to use this registration book to exploit loopholes. Two computers hiding in the intranet first contact a very lightweight "mirror server" on the public network, i.e., **[STUN (RFC 5389)](https://www.rfc-editor.org/info/rfc5389/)**, send a `Binding Request` with fixed magic number `0x2112A442`, and ask, "What is the main gate address and room number I see from outside the public network?"

　　The STUN server glances at the source address and writes the real public IP and mapped port into the `XOR-MAPPED-ADDRESS` field, and it bounces back as is. Look at the screenshot below of Wireshark's real packet capture, and you can clearly see that after the client sends the packet, it immediately shows the public endpoint `203.0.113.42:40001`.

![Packet capture demonstration | Wireshark captures STUN responses and public mapped ports](https://hyphentech.top/obsidian-assets/p2p-nat-birthday-paradox-pack/image-stun-wireshark-8303dfcafc.jpg)

　　Both computers each look in the mirror, exchange public network address numbers through a very lightweight signaling channel, and then simultaneously send UDP packets to each other. Focus on the most precise millisecond: when the first detection packet sent by computer A on the left flies to B's access control door on the right, B's front desk hasn't seen A yet, so the packet is immediately intercepted and discarded; But the moment it leaves A's front door, the front desk has already written an entry record in the 30-second registration book: "Allow B's address number to reply."

　　Almost at the same moment, B flew to A's doorstep with the package sent by A. A's front desk flipped through the registration book, saying "Just contacted, one of us," and immediately raised the bar to let him through! Then A reissued another package and flew to B's door, and B's registration book had already recorded A's name. The two locked iron doors were opened in both directions.

![Simultaneous Drilling | Two Buildings 30-Second Visitor Registration Book Two-Way Pole Lifting Clearance](https://hyphentech.top/obsidian-assets/p2p-nat-birthday-paradox-pack/image-building-punch-fefaf37232.jpg)

　　It sounds smooth and flowing, but when it comes to real WAN projects, a hard problem immediately arises: two unfamiliar computers are half a globe apart, local system clocks differ by hundreds of milliseconds or even seconds, and without an atomic clock, it's impossible to run a high-precision NTP table just to punch a hole. How can you ensure the two probe packets take off at the same time and miss each other in midair? Directly flipping through the open-source code of the decentralized network framework `go-libp2p` **[p2p/protocol/holepunch/holepuncher.go](https://github.com/libp2p/go-libp2p/blob/master/p2p/protocol/holepunch/holepuncher.go)**, its **DCUtR (Direct Connection Upgrade through Relay)** protocol uses less than 500 bytes of relay signaling and offers an extremely clever solution:

```go
// 来源：libp2p/go-libp2p -> p2p/protocol/holepunch/holepuncher.go
start := time.Now()
_ = w.WriteMsg(&pb.HolePunch{Type: pb.HolePunch_CONNECT.Enum(), ObsAddrs: addrsToBytes(obsAddrs)})
var msg pb.HolePunch
_ = rd.ReadMsg(&msg)
rtt := time.Since(start)          // 1) 借中继发一次 CONNECT 往返，精确量出双端来回耗时（如 84ms）

_ = w.WriteMsg(&pb.HolePunch{Type: pb.HolePunch_SYNC.Enum()})
timer := time.NewTimer(rtt / 2)   // 2) 发 SYNC 喊对面“收到即开火”，自己原地干等半个 RTT（42ms）
<-timer.C
err := holePunchConnect(ctx, hp.host, pi, isClient) // 3) 倒计时归零，双方零时钟同步精准空中擦肩
```

go-libp2p DCUtR core half-range RTT synchronous punching logic without global clock synchronization

![Synchronized Ingenuity | go-libp2p Achieves Cross-Oceanic Air Collision by Borrowing Half-Distance RTT/2](https://hyphentech.top/obsidian-assets/p2p-nat-birthday-paradox-pack/image-libp2p-pacific-2efc7b4c2c.jpg)

　　Breaking down the logic, it takes only three steps: first, borrow the relay to send `CONNECT` to measure the total round-trip time (say 84 milliseconds), divide by 2 to get a one-way flight time of 42 milliseconds; Then send a `SYNC` start signal to the other side, and the other side fires with zero delay as soon as it receives it, while you set up a timer locally and wait 42 milliseconds. The moment the signal flies across the Pacific, the local countdown also hits zero, and two packets can precisely pass through the wall right in the center of the public network.

　　Looking at GitHub's open-source networking tool **[Tailscale disco/disco.go](https://github.com/tailscale/tailscale/blob/main/disco/disco.go)** with over **41,489 stars**, its punching protocol is just as neat. The first 6 bytes of the probe packet actually contain a geeky UTF-8 chat bubble magic number `"TS💬"` (hexadecimal `54 53 f0 9f 92 ac`):

```go
// 来源：tailscale/tailscale -> disco/disco.go
const Magic = "TS💬" // 6 bytes hex: 0x54 53 f0 9f 92 ac
const NonceLen = 24

type MessageType byte
const (
    TypePing        = MessageType(0x01) // 往对方公网端口发探测包，并在自家 NAT 登记出站记录
    TypePong        = MessageType(0x02) // 收到对端探测包并回复，确认双向直连建立
    TypeCallMeMaybe = MessageType(0x03) // 经 DERP 控制面喊话，通知双方同步发起双向 UDP 互 Ping
)
```

Tailscale Disco probe package 6-byte magic number with three core control message definitions

　　How much can this conventional approach actually connect on the real global internet? A landmark paper published in October 2026 at the top network measurement conference **ACM IMC 2026** (Dennis Trautwein et al., [arXiv:2604.12484](https://arxiv.org/html/2604.12484v1)) provided the largest first-hand measured data to date: the research team deployed `Punchr` probes across **167 countries**, **859 client networks**, and **86,769 remote networks**, cumulatively tracking over **6.25 million real IPFS/libp2p drilling attempts (including 4.43 million single-network strict confirmations).

　　The results were solid: the comprehensive success rate of conventional DCUtR hole punching conditions remained stable at **`70% ± 7.1%`**; Among all connected connections, **`97.6%`** hit on the first shot; In unrestricted network environments, UDP-based QUIC transmissions outperformed multiple routes by about **`80%`**. Because of this, Apple, IETF engineers Marten Seemann and Eric Kinnear continued advancing the **[draft-seemann-quic-nat-traversal](https://datatracker.ietf.org/doc/draft-seemann-quic-nat-traversal/)** draft in November 2026, planning to directly make `PUNCH_REQUEST` and `PUNCH_GRANT` native QUIC punching frames.

![Global Measurements | ACM IMC 2026 covers 167 countries with 6.25 million drilling statistics](https://hyphentech.top/obsidian-assets/p2p-nat-birthday-paradox-pack/image-imc-625m-globe-f992ab351c.jpg)

## 3. How to tackle the remaining 30% of the hard problems? From 23 people on the same birthday to 256 port 256 breaking through hard symmetric NAT in two seconds

　　Since conventional simultaneous drilling has already consumed 70% of connections, what tough problems have the remaining 30% encountered? The answer is the extremely suspicious **Hard Symmetric NAT (APDM)** type in the far right column of the previous table, which is everywhere in enterprise intranets, university campus networks, and mobile 4G/5G cellular networks. Ordinary home routers (EIM) are straightforward: as long as you send a packet from a fixed socket on your local machine, whether sending it to a STUN mirror or a friend, the external room number is always locked to the same one (e.g., `:40001`).

　　But for a hard symmetric router, every time you change a communication target, it randomly redraws the external network room number on the spot—you just ask the mirror server, and it shows `:40001`, then you send a packet to a friend, and it flips the card and switches it to a brand new port `:58219`. The friend replies with the `:40001` you just reported, but the hard symmetric access control completely ignores it, and the newly exchanged address is invalidated instantly.

![Hard symmetric deadlock | Symmetric NAT randomly flips external port according to target](https://hyphentech.top/obsidian-assets/p2p-nat-birthday-paradox-pack/image-sym-nat-flip-1f88e03b87.jpg)

　　Now let's look at the mathematical scale of the deadlock: assume one side is home broadband with fixed ports (Easy), and the other side is a hard-symmetric router with a random flip each time (Hard). Excluding the `0..1023` system reserved ports, the remaining non-privileged usable ports total **`64,512` (all 16-bit spaces are `65,535`).

　　If the hard symmetric end only opens one port and the fixed end tries to guess by luck and crashes at a friendly rate of 100 packets per second, the hit rate of 512 rounds (5.12 seconds) is less than **`0.8%`**; To safely sweep through 64,512 locks, at worst it takes a full **10 minutes** — before you even hit it, firewalls and intrusion detection systems along the way have already treated you as malicious port scanning and directly blocked you.

　　How do you cut 10 minutes down to less than 2 seconds? Here, we need to bring up the most counterintuitive tool in high school probability theory—the **Birthday Paradox**. How many people need to stand in a room to make the probability of "at least two people having the same birthday" over 50%? Most people instinctively guess about 180 people (half of 365 days in a year), but the strict answer only requires **23 people**. Many people get stuck in intuition because they think of the problem as "take your own birthday and compare it one by one with the other 22 people in the room"—that one-to-many one-way comparison actually only has 22 chances, with a chance of encountering only about **6%**.

　　But the birthday paradox asks about "any two people in the room who collide wins": pull 23 people together to shake hands and check, the first person competes 22 times, the second person compares the remaining 21 times, and over time, a total of **`23 × 22 ÷ 2 = 253` to ** collision opportunities are created! Using 253 independent pairs to crash for 365 days, the probability of no collision has dropped to **49.3%**, so the probability of two people sharing the same birthday instantly surpasses half.

　　Once you understand the essence of "paired pairing" turning linear search into a product explosion, then moving it back to the internal network to drill, everything suddenly becomes clear. Since one-sided blind guessing only has a bleak probability of only `M / N` on one port, we completely reverse offense and defense: **have the hard symmetric side open `K = 256` local UDP sockets simultaneously**, sending one probe packet to each public address on the fixed end. These packets fly to the fixed end and are stopped and discarded by access control, but the moment they leave the hard symmetric router, they simultaneously crack open **`256` random external network hidden doors** on their own firewall. Next, the fixed end randomly sampled and blind-scanned `M` ports from 64,512 ports at a gentle rate of 100 packets per second.

　　Calculate the collision opportunities created this time: fixed to the 5.12-second wave sending `512` probe letters and crashing into the already open `256` hidden doors on the opposite side. Pairing two by two, they create **`256 × 512 = 131,072` collision combinations, which is already more than twice the total capacity of the 64,512-port pool! Inserting the exact hypergeometric probability formula for unsampling \(P(\text{hit}) = 1 - \frac{\binom{N-K}{M}}{\binom{N}{M}}\) (approximate \(1 - e^{-KM/N}\)), a very astonishing engineering curve immediately emerges:

![Probability Jump | 256 Birthday Paradox hit rate jumps to 99.97% under the cave entrance](https://hyphentech.top/obsidian-assets/p2p-nat-birthday-paradox-pack/image-birthday-curve-3d-5092d1fa04.jpg)

| Scene and port pool size N | Hard side openings K × easy side blind scanning M | Exact collision probability (no return) | Total traffic volume for both parties (64B/package) | Simulation time (100 packets/second) |
| --- | --- | --- | --- | --- |
| Single port hard guess (N = 64,512) | 1 × 512 | 0.79% (basically unreachable) | 32.1 KB | 5.12 seconds |
| Unilateral symmetry · 50% threshold (N = 64,512) | 256 × 174 | **49.98%** | 26.9 KB | **1.74 seconds** |
| Unilateral symmetry · Scale of symmetry (N = 64,512) | 256 × 256 | **63.94%** | 32.0 KB | 2.56 seconds |
| Unilateral symmetry · Engineering dessert (N = 64,512) | 256 × 512 | **87.05%** | 48.0 KB | 5.12 seconds |
| Unilateral symmetry · High stability mode (N = 64,512) | 256 × 1,024 | **98.35%** | 80.0 KB | 10.24 seconds |
| Unilateral symmetry · Full configuration sweep piercing (N = 64,512) | 256 × 2,048 | **99.97%** | 144.0 KB | 20.48 seconds |
| If only dynamic high ports are used (N = 16,384) | 256 × 512 | **99.97%** | 48.0 KB | 5.12 seconds |
| Bilateral Hard Symmetry Deadlock (N² ≈ 4.295 billion) | 256 × 2,048 | **0.0122%** (Completely invalid) | 144.0 KB | 20.48 seconds |

> Non-privileged port pool N = 64,512 (1024.. 65535) ; If calculated using all 16 bits as 65,535, the exact probability of K=256 and M=512 is 86.63%, and M=2,048 still reaches 99.97%.

　　Focus on the last few lines of data: as long as one side is a regular fixed port NAT and the other is a hard symmetrical NAT, and the combined traffic is less than 50 KB (not even bigger than a low-definition WeChat sticker pack), you can get a penetration rate of **87.05%** in just over 5 seconds; When sending 2,048 packets, before even the entire port pool is swept of **3.2%**, the success rate has already surged to **99.97%**. If the opposing router follows the IANA dynamic high port range (`49152..65535`, only 16,384 ports), a 1.74-second 174-blind guess can directly achieve a **93.64%** hit rate.

## 4. M5 Pro 10-Second Authentic Reproduction: 256 authentic OS UDP sockets and accompanying script downloads

　　Just calculating formulas on paper wasn't enough, so I wrote a Python 3.9+ real script `nat_live_udp_256_real.py` with zero third-party dependencies on my MacBook Pro (M5 Pro), actually applied to the macOS kernel for `AF_INET` UDP sockets (bound in loop `127.0.0.1`), and ran through three complete workflows from scratch: first stage verifying that unfamiliar inbound packets were 100% discarded by strict state tables (APDF); second stage using bidirectional packets with Tailscale `"TS💬"` magic number (`54 53 f0 9f 92 ac`) to connect double Easy NAT within **`118.5 微秒`**; In the third stage, the hard symmetry side creates **256 operating system UDP sockets**, all facing outward, opening the door latch, and then the fixed side shoots blindly.

![Real device collision | M5 Pro actual open 256 UDP sockets randomly swept and hit](https://hyphentech.top/obsidian-assets/p2p-nat-birthday-paradox-pack/image-m5pro-256-grid-a9c028210b.jpg)

　　Actual test results perfectly match the math curve: on the M5 Pro, I applied to and bound 256 real UDP sockets to the system in one go, completed all outward socket openings, and only took ** `5.18 毫秒` **; The Easy side uses the default reproduction seed `20261223` Blind scanning in the 64,512 port pool to ** `#151` The firing hit hit the virtual WAN port opened on the hard symmetric side `:26445` (Corresponds to the real OS UDP port on the local machine.) `:51464` ), and immediately return the tape `54 53 f0 9f 92 ac 02 00` The Pong bag from the Magic Number Head establishes a two-way direct connection!

　　Converted to a network friendly rate of 100 packets per second, requiring only **`1.51 秒`**, both parties send a total of **407 packets**. Assuming a single packet of 64 bytes, the total traffic is only **`25.4 KB`** (exactly 26,048 bytes). Running the same script consecutively **10,000 Monte Carlo independent retests**, 512 tested hits **`87.25%`** (theoretical `87.05%`), 2,048 tested hits **`99.98%`** (theoretical `99.97%`), with a median of only 144 to 177 hits.

```bash
# 1) 零第三方依赖直接运行（macOS / Linux / Windows，Python 3.9+）
#    使用默认种子 20261223 精确复现第 #151 发命中碰撞并输出 JSON 日志
python3 nat_live_udp_256_real.py

# 2) 换任意随机种子，并加跑 10,000 次蒙特卡洛试验核对理论概率曲线
python3 nat_live_udp_256_real.py --seed 42 --monte-carlo 10000
```

10-second native reproduction of 256 socket birthday paradox collisions and 10,000 Monte Carlo retest commands

　　Here, I conveniently attach the entire set of runnable scripts, selected Go source code, and the original link index of the paper. All files have been completely removed from local path dependencies. After downloading, they can be extracted and run immediately (all offline scripts and archive packages are also hosted on the HyphenTech official website's corresponding special page [View page: hyphentech.top · p2p-nat-birthday-paradox-pack](<https://hyphentech.top/p2p-nat-birthday-paradox-pack/>)) :

- [Download the complete bundle p2p-nat-birthday-paradox-pack-20261226.zip(10.4 KB)](https://hyphentech.top/obsidian-assets/p2p-nat-birthday-paradox-pack/p2p-nat-birthday-paradox-pack-20261226.zip) — Includes Python test scripts, Go source code excerpts, and source link list (SHA-256:`8650732f2a653f4b8be9b414637294b186d05ed26d09226d1e8f656bc1f59893`)
- [Download standalone runnable script nat_live_udp_256_real.py(11.8 KB)](https://hyphentech.top/obsidian-assets/p2p-nat-birthday-paradox-pack/nat_live_udp_256_real.py) — Python 3.9+ pure standard library real UDP socket collision reproduction tool (SHA-256:`7bf137a0f76a6814cf615850a8440d83a87238c8c4844d7e28baaa8f962d9938`)

　　When writing UDP hole punching tools yourself, there are three practical pitfalls you must avoid in advance. **The first pitfall is socket multiplexing**: STUN probes external network address numbers and then actually sends and receives business data to the peer, strictly reusing the same local UDP socket (same local port). Once shut down and restarted, the router's assigned external network mapping port immediately changes.

　　**The second pitfall is the same NAT hairpinning**: As early as Bryan Ford et al.'s **[USENIX ATC 2005](https://pdos.csail.mit.edu/papers/p2pnat.pdf)** foundational tests, home router UDP punching support was about **82%**, TCP about **64%**, but when two devices on the same NAT accessed the public network mapping address, TCP hairpinning support was only **13%** — so engineering always requires first attempting direct LAN internal network connection.

　　**The third hardcore extension is the boundary of geek experiments**: Security researchers Dan Kaminsky and Samy Kamkar once created **[pwnat](https://github.com/samyk/pwnat)** that didn't even need a third-party STUN server, having the server send an ICMP Echo to a non-existent `3.3.3.3` every 30 seconds, and the client forged a nested packet header `ICMP Time Exceeded` to trick the server NAT; Samy Kamkar's subsequent disclosure of *NAT Slipstreaming* attacks relied on splitting minimal `TCP MSS` SIP (`5060`)/H.323 (`1720`) application layer gateways to forcibly open internal ports, forcing Chrome, Safari, and Firefox to permanently block `1719`, `1720`, `5060`, `5061`, `6665–6669`, and `10080` under the WHATWG Fetch standard. This, in turn, explains why modern firewalls are becoming increasingly neurotic about detecting abnormal ports.

## 5. Two Deadly Cliffs and Tailscale Source Code Twist: Why Didn't Textbook Divine Skill Line Dare to Appear?

　　Previously, we hyped up single-sided hard symmetry so much, but now we have to face two physical cliffs it crashes into. **The first cliff is dual-sided hard symmetry NAT**—for example, you can use 5G mobile data to remotely connect to the company internal network.

　　Philipp Richter and Vern Paxson et al., in their large-scale operator measurement paper ([imc176-richterA.pdf](https://www.prichter.com/imc176-richterA.pdf)) published at **ACM IMC 2016**, spanning over 5,000 autonomous systems and analyzing more than **3.7 million ** intranet nodes, found that about **40%** of cellular mobile intranets (CGNAT, using `RFC 6598` `100.64.0.0/10` segments) are hard symmetric maps of random flips.

　　Once both sides hide behind hard symmetry, both sides randomly switch ports for packet dispatch, and the collision search space skyrockets from `65,535` to its square **`4,294,836,225` (about 4.295 billion)**! The previously invincible `256 × 2,048` combination drops to the floor in the 4.295 billion space, leaving only **`0.0122%`**. To forcibly reach nearly 50% encounter probability, both sides would have to simultaneously open **`54,000` ports** and throw over 100,000 packets into each other.

![Hardware Cliff | Dual-sided symmetrical drilling instantly blasts Juniper SRX300 session table](https://hyphentech.top/obsidian-assets/p2p-nat-birthday-paradox-pack/image-srx300-overflow-8b309a0fba.jpg)

　　This immediately hits the second cliff: directly penetrating the memory status tables of routers and enterprise firewalls along the way. The entry-level enterprise firewall **Juniper SRX300** commonly used in company data centers only has a total of **`64,000` concurrent sessions per whole machine as stated in the official hardware specification.

　　You alone rush over 50,000 half-open maps into the status table just to punch a double symmetry hole, paralyzing all your colleagues' normal business on the spot; Switch to mobile 4G/5G and run on the carrier's internal network. **[RFC 6888 (BCP 167)](https://datatracker.ietf.org/doc/html/rfc6888)** It has long been mandated that CGNAT devices must limit the quota of single-user external network ports and the rate of new mappings. Before scanning a few hundred ports, the carrier's gateway will directly throttle and cut off traffic.

　　The **Tailscale source-level major twist** planted at the beginning is right here. Although the entire internet is crazily quoting the birthday paradox formula from Tailscale engineer David Anderson's classic 2020 *[How NAT traversal works](https://tailscale.com/blog/how-nat-traversal-works)* article, if you personally check the **[Issue #3](https://github.com/tailscale/tailscale/issues/3)** and **[Issue #5389](https://github.com/tailscale/tailscale/issues/5389)** in the `tailscale/tailscale` repository, you'll find an extremely calm fact: the `- [ ] implementation of the birthday paradox for NAT probing.` checkbox in the top task list of Issue #3 remains empty and unchecked as of December 2026, and the `wgengine/magicsock` main production line has **0 lines** of the birthday paradox port scan!

![Source code reversal | Tailscale Issue #3 Birthday Paradox checkbox still unchecked](https://hyphentech.top/obsidian-assets/p2p-nat-birthday-paradox-pack/image-tailscale-issue3-bbecc722f0.jpg)

　　Tailscale core engineer DentonGentry directly pointed out engineering concerns in Issue #5389: even implementing the birthday paradox and testing only a few dozen ports would still push a large number of vulnerable firewalls and home routers out of memory and state table failures. Open-source remote desktop `RustDesk` (over 137,000 stars) also encountered the pitfall of TCP and UDP egress public IP splits under 4G CGNAT during a community discussion in October 2026, decisively abandoning the old hole-punching logic and fully transitioning to the standard WebRTC ICE framework.

　　The industry giants truly holding up hundreds of millions of traffic—whether it's Tailscale, WebRTC, or divesting heavy DTLS to keep only ICE UDP holes combined with self-developed encryption ** [Valve GameNetworkingSockets](https://github.com/valvesoftware/gamenetworkingsockets) **——Press all ** [RFC 8445 (ICE)](https://datatracker.ietf.org/doc/html/rfc8445) ** Follow the Solid Four-Step Priority Ladder:

- **Step 1 · LAN Direct Connection (Host candidate, highest priority 126)**: Direct communication when on the same intranet or routable subnet, zero forwarding, zero NAT loss.
- **Step 2 · Politely borrow a fixed port from the gateway (UPnP-IGD / NAT-PMP / PCP)**: Like Tailscale `net/portmapper` by default attempting to borrow UDP `41641`, have a home router that supports the protocol open a fixed mapping port directly to bypass blind guessing.
- **Step 3 · STUN Mirror + Half-Distance RTT Conventional Bidirectional Drilling (Srflx candidate, priority 100)**: Covers about 70%–82% of the entire network connection between home and standard intranet, taking between milliseconds and 100 milliseconds.
- **Step 4 · When encountering dual-sided hard symmetry, never get hung up on battle; instantly switch to TURN / DERP encrypted relay as a safety net (Relay candidate, priority 0)**: About **10% to 20%** of global commercial WebRTC traffic relies on encrypted relays to firmly lock connectivity at 100%.

　　If you usually mess with hosting online, remote desktop, or private home networking, just follow these three practical rules to avoid 90% of pitfalls: safely enable **UPnP** on your home main router or manually perform single-port forwarding, ensuring your end is firmly set to `Easy NAT`; Connecting your phone's hotspot to your home computer is a typical "single-sided hard symmetry" setup. Regular tools and hole-punching scripts have a high success rate. Prioritize checking whether your home optical modem has changed the bridge (avoid applying two layers of dual-layer NAT); If both sides are under strict company firewalls or cellular networks and encounter dual-side hard symmetry, don't waste the weekend tuning the mysterious port parameters. Honestly installing your own lightweight DERP/TURN relay is actually the most worry-free.

## 6. Primary IETF standards, top conference papers, and source source source index index

| Category | Authoritative standards / papers / warehouses | Core verification facts and parameters | Official original link entry |
| --- | --- | --- | --- |
| Large-scale practical testing at the top conference | ACM IMC 2026 (Trautwein, etc.) | 1.67 countries, 86,769 networks, 6.25 million DCUtR tests: success rate `70% ± 7.1%`, `97.6%` Starting shots, QUIC leads by about `80%` | [Read arXiv:2604.12484 Original](https://arxiv.org/html/2604.12484v1) |
| Carrier CGNAT tested | ACM IMC 2016 (Richter & Paxson) | Covering 5,000+ service services and 3.7 million+ intranet nodes, the cellular mobile network CGNAT shows a hard symmetric mapping of approximately `40%` | [Download IMC 2016 Paper PDF](https://www.prichter.com/imc176-richterA.pdf) |
| P2P Drilling Foundation Paper | USENIX ATC 2005 (Bryan Ford, etc.) | Early home routers had a hole punching success rate of about `82%` for UDP, about `64%` for TCP, and only `13%` for TCP same-network loops. | [Download MIT PDOS Original PDF](https://pdos.csail.mit.edu/papers/p2pnat.pdf) |
| NAT birth warning | IETF RFC 1631 (1994) | The first-ever IP NAT solution explicitly warned against long-term solutions, as it would undermine the end-to-end architecture | [View RFC 1631 Official Standards Page](https://www.rfc-editor.org/info/rfc1631/) |
| Modern NAT dual-axis specifications | IETF RFC 4787 (BCP 127) | The old four-cone classification was abolished, and the `EIM/ADM/APDM × EIF/ADF/APDF` dual-axis and timeout standard was established | [View the full RFC 4787 document](https://datatracker.ietf.org/doc/html/rfc4787) |
| STUN / ICE / CGNAT | IETF RFC 5389 / 8445 / 6888 | STUN Magic Number `0x2112A442`, ICE priority ladder, operator CGNAT single-user ports and rate limits | [RFC 5389](https://www.rfc-editor.org/info/rfc5389/) · [RFC 8445](https://datatracker.ietf.org/doc/html/rfc8445) · [RFC 6888](https://datatracker.ietf.org/doc/html/rfc6888) |
| QUIC Hole Punching Draft | IETF draft-seemann-quic-nat-traversal | 2026 Latest QUIC Native Punch Control Frame Draft (`PUNCH_REQUEST` / `PUNCH_GRANT`) | [View the latest IETF draft](https://datatracker.ietf.org/doc/draft-seemann-quic-nat-traversal/) |
| Frontline open source code | Tailscale / go-libp2p / Valve / pwnat | Disco 6 Byte Magic Number, Issue `#3` & `#5389` Truth, DCUtR `RTT/2` Source Code and Zero Server Experiment | [Tailscale](https://github.com/tailscale/tailscale) · [Issue #3](https://github.com/tailscale/tailscale/issues/3) · [go-libp2p](https://github.com/libp2p/go-libp2p/blob/master/p2p/protocol/holepunch/holepuncher.go) · [pwnat](https://github.com/samyk/pwnat) |

　　A set of combinatorial math originally only used in probability textbooks to calculate "23 people on the same birthday" can indeed reduce the blind guessing time of one-sided symmetric NAT from 10 minutes to under 2 seconds; But whether it can actually enter production has never been about how beautiful the formula looks on paper, but whether the status table in that 200-yuan router on your desk can hold up. Take the script back to your machine and run it through the 256 socket for testing, then glance back at the still empty checkbox in Tailscale. The engineering trade-offs in over thirty years of internet evolution become clear.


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
