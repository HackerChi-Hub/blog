---
title: "Both firewalls block inbound sites; how can P2P intranet penetration be forcibly drilled through by the \"birthday paradox\"? Supporting test source code and the original papers from top conferences"
slug: p2p-nat-birthday-paradox-pack-en
status: published
lang: en
translation_of: p2p-nat-birthday-paradox-pack
date: 2026-12-26
updated: 2026-12-26
summary: "Bundled with zero-dependency 256-socket UDP birthday-paradox hole-punching Python scripts, go-libp2p and Tailscale frontline source excerpts, and direct links to ACM IMC 2026 / IMC 2016 / USENIX ATC 2005 papers and IETF RFCs."
categories:
  - Tech
tags:
  - Networking
  - Open Source
  - Companion Pack
cover: "/obsidian-assets/p2p-nat-birthday-paradox-pack-en/cover-en-16x9-v5.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
---

> [!abstract]
> A real UDP socket collision script that runs out of the box on Python 3.9+, frontline `go-libp2p` and `Tailscale` source excerpts, and six primary IETF standards and conference papers — everything you need to reproduce the exact 1.51-second hole-punching collision curve locally in 10 seconds.
> HyphenTech · 2026-12-26

　　When you use RustDesk or Parsec to remote into your home PC, seed a torrent in qBittorrent, or join a peer-to-peer game lobby, both devices sit behind their own home routers. Both stateful firewalls drop unsolicited inbound traffic by default — yet the two peers still punch straight through in roughly 1.5 seconds without paying a cent for relay server bandwidth.

　　In our full deep-dive video on `@HyphenTechEN`, we broke down NAT traversal and birthday-paradox hole punching from first principles using the "building intercom, room numbers, and 30-second gatekeeper logbook" model. **This companion pack skips the recap and gives you the runnable zero-dependency Python test script, real frontline open-source source excerpts, and every primary IETF RFC and top-tier conference paper cited in the episode**, so you can verify every number on your own machine in 10 seconds.

## Direct Download: English Companion Pack

　　All local paths have been stripped cleanly. Works natively on macOS, Linux, and Windows with Python 3.9+ and **zero `pip install` third-party dependencies**.

- [Download Complete English Companion Pack (ZIP — Python script + Go source excerpts + English README & Paper Index)](/obsidian-assets/p2p-nat-birthday-paradox-pack-en/p2p-nat-birthday-paradox-pack-en-20261226.zip) (`14.2 KB`, SHA-256: `77e47f4faf75`...)
- [Download Standalone Python Reproduction Script (nat_live_udp_256_real.py)](/obsidian-assets/p2p-nat-birthday-paradox-pack-en/nat_live_udp_256_real.py) (`11.8 KB`, SHA-256: `7bf137a0f76a`...)

## 10-Second Local Reproduction: Real 256-Socket Birthday-Paradox Collision

　　This script does not fake probabilities with a spreadsheet — it asks your OS kernel for real `AF_INET` UDP sockets bound on `127.0.0.1` and executes all three phases end to end:

1. **Stage 1 (Unsolicited Inbound Drop)**: Peer A sends cold UDP probes to Peer B. Peer B's strict stateful firewall (APDF) sees no matching outbound entry and drops 100% of packets.
2. **Stage 2 (Dual Easy-NAT Simultaneous Hole Punch)**: Both peers send UDP packets stamped with Tailscale's 6-byte Disco magic header `"TS💬"` (`54 53 f0 9f 92 ac`) simultaneously, writing outbound state on their own routers before the packets cross mid-flight and unlock a direct tunnel.
3. **Stage 3 (Hard Symmetric NAT 256-Socket Birthday-Paradox Collision)**: The Hard Symmetric NAT side opens 256 real OS UDP sockets to carve 256 ephemeral WAN ports, while the Easy side fires blind probes across the `64,512` ephemeral port pool (`1024..65535`), logging the live collision port and saving `p2p_udp_256_result.json`.

　　Unzip the pack and run either command below:

```bash
# 1) Use the default seed 20261223 to reproduce the exact Packet #151 collision (:26445) from the video
python3 nat_live_udp_256_real.py

# 2) Test any custom seed plus a 5,000-trial Monte Carlo verification curve
python3 nat_live_udp_256_real.py --seed 42 --monte-carlo 5000
```

　　On an Apple M5 Pro with the default seed, allocating all `256` real OS UDP sockets completes in roughly `5–6 ms`, and the Easy peer hits the Hard peer's live WAN port `:26445` on **Packet `#151`**. At a router-friendly rate of `100 packets/sec`, that takes just **1.51 seconds**, sending `407` total 64-byte probe packets across both peers (~**25.4 KB** total traffic).

　　Below is the exact collision probability curve (without replacement) for port pool `N = 64,512` with `K = 256` Hard-side sockets — compare it directly against `--monte-carlo`:

| Easy-Side Blind Probes (`M`) | Exact Collision Probability | Simulated Time (`100 pkt/s`) | Total Two-Way Traffic (`64 B/pkt`) |
| :---: | :---: | :---: | :---: |
| `174` | `49.98%` | `1.74 s` | `26.9 KB` |
| `256` | `63.94%` | `2.56 s` | `32.0 KB` |
| `512` | `87.05%` | `5.12 s` | `48.0 KB` |
| `1,024` | `98.35%` | `10.24 s` | `80.0 KB` |
| `2,048` | `99.97%` | `20.48 s` | `144.0 KB` |

　　Remember its hard boundary: **the birthday paradox only rescues an asymmetric Easy-vs-Hard pair**. When both peers sit behind random-port symmetric NATs (such as two phones on cellular CGNAT), the search space explodes from `64,512` to `65,535 × 65,535 ≈ 4.29 billion`, collapsing a `256 × 2,048` scan to a `0.0122%` hit rate. Reaching even 50% odds would demand over 50,000 simultaneous connections per side — blowing straight past enterprise firewall limits like the Juniper SRX300's `64,000`-session ceiling.

## Frontline Open-Source Source Excerpts

### 1. `go-libp2p` DCUtR: Synchronizing "Simultaneous Fire" via Half-RTT Instead of Atomic Clocks

　　Tutorials love saying "both sides fire at the exact same millisecond," yet two strangers over the WAN never share synchronized clocks. IPFS's [go-libp2p DCUtR source (`holepuncher.go`)](https://github.com/libp2p/go-libp2p/blob/master/p2p/protocol/holepunch/holepuncher.go) solves it with clean engineering: measure one round-trip (`rtt`) over the relay via `CONNECT`, send `SYNC` ("fire immediately on receipt"), and wait `rtt / 2` before launching local probes so both packets launch simultaneously mid-flight.

```go
// Source: libp2p/go-libp2p -> p2p/protocol/holepunch/holepuncher.go
start := time.Now()
_ = w.WriteMsg(&pb.HolePunch{Type: pb.HolePunch_CONNECT.Enum(), ObsAddrs: addrsToBytes(obsAddrs)})
var msg pb.HolePunch
_ = rd.ReadMsg(&msg)
rtt := time.Since(start)       // 1) Measure full round-trip time via relay

_ = w.WriteMsg(&pb.HolePunch{Type: pb.HolePunch_SYNC.Enum()})
timer := time.NewTimer(rtt / 2) // 2) Wait half an RTT so SYNC reaches the peer right as we fire
<-timer.C
err := holePunchConnect(ctx, hp.host, pi, isClient) // 3) Simultaneous launch: packets cross mid-flight
```

### 2. Tailscale Disco & Production Reality: Why Mainline Still Has Zero Lines of Birthday-Paradox Port Scanning

　　Tailscale stamps its NAT traversal probes with a 6-byte UTF-8 magic prefix `"TS💬"` (`54 53 f0 9f 92 ac`) right inside [tailscale/tailscale `disco/disco.go`](https://github.com/tailscale/tailscale/blob/main/disco/disco.go):

```go
// Source: tailscale/tailscale -> disco/disco.go
const Magic = "TS💬" // 6 bytes hex: 0x54 53 f0 9f 92 ac

const (
    TypePing        = MessageType(0x01) // Punch outbound firewall hole & probe peer port
    TypePong        = MessageType(0x02) // Acknowledge peer probe, confirming direct tunnel
    TypeCallMeMaybe = MessageType(0x03) // Coordinate simultaneous punch over DERP control plane
)
```

　　Even more revealing is the production restraint behind the math: although Tailscale's famous blog post popularized the birthday-paradox trick, the `- [ ] implementation of the birthday paradox for NAT probing.` checkbox in [Tailscale Issue #3](https://github.com/tailscale/tailscale/issues/3) remains unchecked as of December 2026, and `wgengine/magicsock` ships zero lines of birthday-paradox port scanning in production. As engineer DentonGentry noted in [Tailscale Issue #5389](https://github.com/tailscale/tailscale/issues/5389), probing even a few dozen ports breaks fragile consumer routers. Real production stacks stick to the ICE priority ladder (direct LAN → STUN/UPnP/DCUtR standard punch → TURN/DERP relay fallback on double-hard walls) to guarantee 100% reliable connectivity.

## Primary Papers, IETF Standards & Open-Source Repositories

- **ACM IMC 2026 (167 Countries, 6.25 Million DCUtR Hole-Punching Trials)**: [Read Dennis Trautwein et al. (arXiv:2604.12484)](https://arxiv.org/html/2604.12484v1) — 86,769 networks measured, `70% ± 7.1%` overall traversal success rate, `97.6%` of successes connecting on the very first attempt, and QUIC hitting `80%` on unrestricted paths.
- **ACM IMC 2016 (3.7 Million Node Carrier CGNAT Study)**: [Download Philipp Richter et al. PDF (Multi-perspective Analysis of CGNAT Deployment)](https://www.prichter.com/imc176-richterA.pdf) — Across 5,000 autonomous systems, documenting ~`40%` randomized symmetric port mapping across mobile CGNAT deployments.
- **USENIX ATC 2005 (Foundational P2P NAT Traversal Paper)**: [View Bryan Ford et al. Abstract (arXiv:cs/0603074)](https://arxiv.org/abs/cs/0603074) | [Download MIT PDOS PDF (p2pnat.pdf)](https://pdos.csail.mit.edu/papers/p2pnat.pdf) — Early home-router benchmarks: ~`82%` UDP traversal and ~`64%` TCP traversal.
- **IETF RFC 1631 (1994 · Original NAT Warning)**: [View RFC 1631 Info Page](https://www.rfc-editor.org/info/rfc1631/) | [Download RFC 1631 PDF](https://docbox.etsi.org/reference/IETF/RFC/RFC1631.pdf) — Explicitly warned that NAT was a short-term IPv4 stopgap that breaks end-to-end Internet connectivity.
- **IETF RFC 5389 (STUN) & RFC 8445 (ICE Priority Ladder)**: [Read RFC 5389](https://www.rfc-editor.org/info/rfc5389/) | [Read RFC 8445](https://datatracker.ietf.org/doc/html/rfc8445).
- **IETF 2026 QUIC NAT Traversal Draft**: [Read draft-seemann-quic-nat-traversal](https://datatracker.ietf.org/doc/draft-seemann-quic-nat-traversal/) (Marten Seemann & Eric Kinnear).
- **Core Open-Source Repositories**: [Tailscale](https://github.com/tailscale/tailscale) | [go-libp2p](https://github.com/libp2p/go-libp2p) | [DCUtR Spec](https://github.com/libp2p/specs/blob/master/relay/DCUtR.md) | [pion/ice (WebRTC ICE in Go)](https://github.com/pion/ice) | [Valve GameNetworkingSockets](https://github.com/valvesoftware/gamenetworkingsockets) | [samyk/pwnat (Zero-Server ICMP Hole Punching)](https://github.com/samyk/pwnat).

　　A textbook probability coincidence meant for "23 people sharing a birthday" really does crush single-sided symmetric NAT blind scanning from 10 minutes down to 1.5 seconds. Yet what decides whether a trick ships in production is never how elegant the math looks on a whiteboard — it is whether the session table inside a $30 consumer router survives the blast. Run the script on your own machine, look back at that still-unchecked box in Tailscale Issue #3, and the engineering trade-off clicks immediately.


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
