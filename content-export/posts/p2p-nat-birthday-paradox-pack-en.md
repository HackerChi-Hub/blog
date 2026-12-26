---
title: "Both firewalls block inbound sites; how can P2P intranet penetration be forcibly drilled through by the \"birthday paradox\"? Supporting test source code and the original papers from top conferences"
slug: p2p-nat-birthday-paradox-pack-en
status: published
lang: en
translation_of: p2p-nat-birthday-paradox-pack
translation_source: machine
source_sha256: 3152273890a50938
date: 2026-12-26
updated: 2026-12-26
summary: "Bundled with zero third-party dependency 256 socket UDP birthday paradox punching Python test scripts, go-libp2p and Tailscale frontline source code comparisons, as well as direct and direct lists of ACM IMC 2026 / IMC 2016 / USENIX 2005 and IETF RFC files."
categories:
  - Tech
tags:
  - The underlying layer of the network
  - Open source for practical use
  - Supporting materials
cover: "/obsidian-assets/p2p-nat-birthday-paradox-pack-en/cover-en-16x9-v5.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/p2p-nat-birthday-paradox-pack/) is authoritative.

> [!abstract]
> A real UDP socket collision script running out of the box with Python 3.9+, two core open-source P2P source code comments, six original IETF standards and conference papers—all organized here, allowing you to run the same collision curve in just 10 seconds after taking it home.
> HyphenTech · 2026-12-26

　　When you use RustDesk or Parsec to connect to your home computer, download QBittorrent, or play online with friends, both devices are actually hidden behind their respective routers. Both firewalls by default strictly block inbound connections from strangers, but they can still connect directly within seconds without spending a single cent to buy relay server bandwidth.

　　In this long video, I used "building access control, room number, and 30-second gatekeeper registration book" to thoroughly dismantle P2P intranet penetration and birthday paradox drilling. **This supporting document will not be repetitive and will directly package the executable Python test scripts, genuine open-source source code excerpts, and all top conference papers/RFC original links mentioned in the video**, making it easy for you to reproduce on your own computer in 10 seconds or continue digging through the original documents.

## Download the accompanying package directly

　　The entire package has removed all absolute local path dependencies. macOS, Linux, and Windows can run directly with Python 3.9 or above installed, without needing any `pip install` third-party libraries.

- [Directly download the complete supporting documentation package (ZIP, including Python script + Go source code excerpts + original list of thesis links)](https://hyphentech.top/obsidian-assets/p2p-nat-birthday-paradox-pack/p2p-nat-birthday-paradox-pack-20261226.zip)(`10.4 KB`, SHA-256:`8650732f2a653f4b8be9b414637294b186d05ed26d09226d1e8f656bc1f59893`)
- [Directly Download Standalone Python Test Script (nat_live_udp_256_real.py)](https://hyphentech.top/obsidian-assets/p2p-nat-birthday-paradox-pack/nat_live_udp_256_real.py)(`11.8 KB`, SHA-256:`7bf137a0f76a6814cf615850a8440d83a87238c8c4844d7e28baaa8f962d9938`)

## 10-second native reproduction: 256 socket birthday paradox real collision

　　The script is not a paper formula but a real request to the operating system for the `AF_INET` UDP socket (bound to `127.0.0.1`), running the entire three experiments from start to finish:

1. **Stage 1 (Stranger Inbound Interception)**: Side A sends detection packets unidirectionally to end B, and the strict state firewall (APDF) on end B cannot find outbound registration records, so 100% of the data is discarded;
2. **Stage 2 (Double Easy NAT Punching Holes Simultaneously)**: Both sides simultaneously send UDP packages with Tailscale Disco magic number `"TS💬"`(`54 53 f0 9f 92 ac`) to each other, each leaving an outbound record on their own firewall, then passing through in midair to complete a two-way pass;
3. **Stage 3 (Hard symmetric NAT 256 socket birthday paradox collision)**: On the symmetrical NAT side, the real binding of `256` operating system UDP sockets opens a temporary door opening `256` outbound, while the Easy side completely guesses and sprays on `64,512` available ports (`1024..65535`). Actual detection of real collision ports is detected and the result is set to `p2p_udp_256_result.json`.

　　After extraction, run the following two commands in the terminal to restore the issue:

```bash
# 1) 使用默认种子 20261223，精确复现视频里第 #151 发命中碰撞的实测数据
python3 nat_live_udp_256_real.py

# 2) 换任意随机种子，顺便跑 5,000 次蒙特卡洛试验核对理论概率曲线
python3 nat_live_udp_256_real.py --seed 42 --monte-carlo 5000
```

　　The tested output I got from running the M5 Pro with the default seed is as follows: Open `256` The actual OS socket takes only about a few hours `5–6 ms` , Easy side blind guess to ** position `#151` The ** is precisely hit by the WAN port opened on the hard side `:26445` ; Converted to network-friendly speed `100 包/秒` , it only took **1.51 seconds**, with both sides sending a total of times `407` Detection packets (per package). `64 字节` Total traffic is approximately **25.4 KB**).

　　The table below shows the exact non-recoil collision probability when port pool `N = 64,512` and hard side-open `K = 256` holes. You can directly compare the measured numbers with `--monte-carlo` in the script:

| Easy side blind guess number of packets `M` | Exact collision probability | Simulation time (100 packets/second) | Total traffic for both parties (64 bytes/packet) |
| :---: | :---: | :---: | :---: |
| `174` | `49.98%` | `1.74 秒` | `26.9 KB` |
| `256` | `63.94%` | `2.56 秒` | `32.0 KB` |
| `512` | `87.05%` | `5.12 秒` | `48.0 KB` |
| `1,024` | `98.35%` | `10.24 秒` | `80.0 KB` |
| `2,048` | `99.97%` | `20.48 秒` | `144.0 KB` |

　　Note its hard boundary: **The birthday paradox can only save one side of the harder and the other simple one-sided symmetric NAT**. If both sides hide behind randomly switched symmetrical NATs (for example, two phones running cellular CGNAT), the search space will skyrocket from `64,512` to `65,535 × 65,535 ≈ 42.9 亿`, and the hit rate for consecutive scans `256 × 2,048` is only `0.0122%`; To reach nearly half the chance, each side would need over 50,000 simultaneous connections, directly blowing up enterprise-level firewalls (like Juniper SRX300's `64,000` session limit).

## Excerpts from authentic frontline open-source source code

### 1. go-libp2p DCUtR: Achieves "simultaneous firing" without relying on atomic clocks, relying on half RTT

　　Many tutorials talk about simultaneous punching always saying "both sides align at the same millisecond packet," but on a real WAN network, it's impossible to synchronize the clocks of two strange computers at absolute time. IPFS underlying `go-libp2p`'s [DCUtR protocol source code (holepuncher.go)](https://github.com/libp2p/go-libp2p/blob/master/p2p/protocol/holepunch/holepuncher.go) uses a very straightforward engineering ingenuity: first send `CONNECT` through the relay to measure the round-trip time `rtt`, then send `SYNC` to tell the other party "send the packet immediately upon receipt," and precisely wait `rtt / 2` before sending the packet—just as the signal hits the other party's hand, both ends attack simultaneously.

```go
// 来源：libp2p/go-libp2p -> p2p/protocol/holepunch/holepuncher.go
start := time.Now()
_ = w.WriteMsg(&pb.HolePunch{Type: pb.HolePunch_CONNECT.Enum(), ObsAddrs: addrsToBytes(obsAddrs)})
var msg pb.HolePunch
_ = rd.ReadMsg(&msg)
rtt := time.Since(start)       // 1) 量出经中继走一趟来回的总时间

_ = w.WriteMsg(&pb.HolePunch{Type: pb.HolePunch_SYNC.Enum()})
timer := time.NewTimer(rtt / 2) // 2) 等半个来回（信号刚好飞到对方手里）
<-timer.C
err := holePunchConnect(ctx, hp.host, pi, isClient) // 3) 两边同时开枪，空中擦肩直通
```

### 2. Tailscale Disco and the Production Environment Truth: Why Has the Mainline Zero Lines of Birthday Paradox Code So Far?

　　Tailscale's probe to penetrate NAT contains a geek-twisted 6-byte UTF-8 magic number `"TS💬"` (hexadecimal `54 53 f0 9f 92 ac`), written at [Tailscale open-source warehouse disco/disco.go](https://github.com/tailscale/tailscale/blob/main/disco/disco.go) Top:

```go
// 来源：tailscale/tailscale -> disco/disco.go
const Magic = "TS💬" // 6 bytes hex: 0x54 53 f0 9f 92 ac

const (
    TypePing        = MessageType(0x01) // 往对方端口打洞并在自家防火墙登记出站状态
    TypePong        = MessageType(0x02) // 收到对方的探测包，确认双向直连打通
    TypeCallMeMaybe = MessageType(0x03) // 经 DERP 控制面喊话，通知双方同步开打
)
```

　　Even more interesting is the engineering restraint outside the source code: many people online treat the birthday paradox in Tailscale's science blog as a standard online feature, but when I checked the main code and public discussions, I found that the `- [ ] implementation of the birthday paradox for NAT probing.` checkbox in [Tailscale Issue #3](https://github.com/tailscale/tailscale/issues/3) was still unchecked as of December 2026, and the `wgengine/magicsock` production code still hasn't included a single line of birthday paradox port scanning. Engineer DentonGentry made it clear in [Tailscale Issue #5389](https://github.com/tailscale/tailscale/issues/5389): Even if you really use the birthday paradox and only test a few dozen ports, it will still cause issues on many fragile firewalls. The industry's final practical landing point remains the ICE priority ladder (direct LAN → STUN/UPnP/DCUtR conventional hole punching → switching to TURN/DERP relays for backup when encountering double hard walls) in exchange for 100% stable connectivity.

## All verified primary papers, IETF standards, and open-source source chains

- **ACM IMC 2026 (167 countries, 6.25 million DCUtR drilling large-scale tests)**: [Read the original paper by Dennis Trautwein et al. (arXiv:2604.12484)](https://arxiv.org/html/2604.12484v1) — Tested coverage of 86,769 networks, with a comprehensive hole drilling success rate of about `70% ± 7.1%` , among successful cases `97.6%` The first time they broke through, QUIC won the game in an unrestricted environment `80%`.
- **ACM IMC 2016 (3.7 million node operator CGNAT testing)**: [Download Philipp Richter et al.'s paper PDF (Multi-perspective Analysis of CGNAT Deployment)](https://www.prichter.com/imc176-richterA.pdf) — Across 5,000 autonomous systems, recording approximately `40%` symmetric maps of random port switching in cellular CGNAT.
- **USENIX ATC 2005 (P2P NAT Penetration Foundation Paper)**: [View abstracts from Bryan Ford et al.'s paper (arXiv:cs/0603074)](https://arxiv.org/abs/cs/0603074) | [Download MIT PDOS paper PDF (p2pnat.pdf)](https://pdos.csail.mit.edu/papers/p2pnat.pdf) — Early home router UDP hole drilling success rate about `82%`, TCP about `64%`.
- **IETF RFC 1631 (1994 · NAT Birth Original Warning)**:[View RFC 1631 Standard Page](https://www.rfc-editor.org/info/rfc1631/) | [Download RFC 1631 Original PDF](https://docbox.etsi.org/reference/IETF/RFC/RFC1631.pdf) — Explicit Warning NAT is only a short-term temporary patch before IPv4 exhaustion and will undermine the end-to-end internet architecture.
- **IETF RFC 5389 (STUN standard) and RFC 8445 (ICE priority ladder)**: [See STUN standard RFC 5389](https://www.rfc-editor.org/info/rfc5389/) | [See ICE standard RFC 8445](https://datatracker.ietf.org/doc/html/rfc8445).
- **IETF 2026 QUIC NAT Traversal Draft**: [See draft-seemann-quic-nat-traversal](https://datatracker.ietf.org/doc/draft-seemann-quic-nat-traversal/) (Marten Seemann & Eric Kinnear).
- **Core Open Source Project Source Code**: [Tailscale Open Source Repository](https://github.com/tailscale/tailscale) | [go-libp2p Open Source Repository](https://github.com/libp2p/go-libp2p) | [DCUtR Protocol Specification Documentation](https://github.com/libp2p/specs/blob/master/relay/DCUtR.md) | [pion/ice (WebRTC ICE Go implementation)](https://github.com/pion/ice) | [Valve GameNetworkingSockets](https://github.com/valvesoftware/gamenetworkingsockets) | [samyk/pwnat (zero-server ICMP hole drilling experiment)](https://github.com/samyk/pwnat).

　　A set of probability coincidents originally used only in textbooks to calculate "23 people on the same birthday" can indeed reduce the one-sided symmetric NAT blind guessing cost from 10 minutes to 2 seconds; But what truly decides whether it makes it to production is never whether the math is beautiful, but whether the session table in that 200-yuan router can hold up. You get the script and run it on your own machine, then look back at the still empty checkbox in Tailscale, and the engineering trade-off becomes clear.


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
