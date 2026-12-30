---
title: "Claude: Is the real culprit behind the sudden account ban? Breaking down 255KB ciphertext: 153 scans and 7890 mistaken bans"
slug: claude-umber-finch-audit-pack-en
status: published
lang: en
translation_of: claude-umber-finch-audit-pack
translation_source: machine
source_sha256: da520e1bb9197b4a
date: 2026-12-30
updated: 2026-12-30
summary: "Review of Claude Desktop hidden module Umber Finch: 255KB encrypted text with 30-second cloud unlock, M5 Pro real-world WASM, ^7890$ mislabeled clash, CLI 102 events, and a three-layer anti-power loss solution."
categories:
  - Tech
tags:
  - AI
  - News
cover: "/obsidian-assets/claude-umber-finch-audit-pack-en/cover-en-20798dfa67.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
article_type: "article"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/claude-umber-finch-audit-pack/) is authoritative.

> [!abstract]
> From the endpoint cloud 30-second one-time AES-256-GCM key, M5 Pro offline solution 00 61 73 6d WASM, CLI 102 startup events, to developers' three-layer power-off prevention workflow.
> HyphenTech · Reverse Review and Defense Practice · 2026-12-28

　　At 2 a.m., just as the code was about to be finished, a line suddenly popped up saying "Account permanently banned," without even giving a specific reason. The appeal email only returned with a cold, indifferent template rejection—this sense of helplessness is something almost every developer heavily relying on cloud programming models is cautious about. On December 27, 2026, two unboxing posts about Claude Desktop's hidden encryption module `Umber Finch` exploded the X tech community. Among them, blogger `@WildVariable01`'s reverse post quickly surpassed **2.78 million views**, pushing the open-source research repository **[LiteLoaderCC/claude-risk-control-report](https://github.com/LiteLoaderCC/claude-risk-control-report)** into the spotlight.

　　After following the full report, encryption payload, and offline decryption script back to the local M5 Pro through the repository, I found this matter far more cunning than just calling it a "regular voyeur trojan" in the comments—and many rumors were amplified by emotion. The latest stable version **`20.3155.2`** (released December 28, macOS arm64 installation package 279,048,383 bytes, Windows x64 installation package 283,837,600 bytes) has indeed been completely removed after byte verification `umber-finch.bin` and all related calls; But thoroughly understanding the full structure and boundaries of this risk control black box is the key for ordinary developers to protect their workflows from being powered off with one click.

> [!tip]
> Core evidence and boundary overview: Umber Finch uses a "local 255,597 B four encrypted texts + 30-second login cloud issuance of a 32-byte one-time AES-256-GCM key + memory without disk storage running 61,712 B WASM" terminal cloud interlocking architecture; The outer layer is whitelisted by the server with 26 items, while the inner layer runs 153 system queries / 136 fields in offline Windows tests (packaged as fixed 8,291 billion encrypted texts); The outer layer counts only the number of times with 5 seconds of keyboard and mouse, without recording characters or reading chat records. At the end of the article, a 100% read-only zero-network cross-platform exposure surface self-check script and a three-layer anti-power outage plan are provided.

## 1. Deadlock Safe in the Living Room: 255KB with four encrypted keys and a 30-second cloud one-time key

　　Many people hear that the client hides a scanning module, and their first reaction is old-fashioned rogue software that scans the hard drive in the background and secretly transmits chat records. But when you open the Claude Desktop installation package, it's nothing like that — it's more like an **anti-theft safe** installed in your living room: normally locked and unmovable, no matter how you browse directories on the hard drive or how antivirus software stably scans signatures, all you see is a bunch of high-entropy garbled code that no one can unlock.

![Silent Safe | Local encrypted payload: deadlock, garbled text during normal times, evades static scans](https://hyphentech.top/obsidian-assets/claude-umber-finch-audit-pack/image-vault-locked-3d-14a277a0b0.jpg)

　　The real switch is held in the cloud's hands. When you open the client and log in, about **30 seconds** later, the remote server will send the decryption key into memory like a one-time key handed over by property management; The box door pops open with a click, and a probe is extended to scan your computer's motherboard chip, security status, and local listening ports, then packaged and encrypted back to headquarters, without writing a single line of plaintext to the hard drive.

![Terminal-Cloud Interlock | Unlock local probe via cloud after 30 seconds of login](https://hyphentech.top/obsidian-assets/claude-umber-finch-audit-pack/image-vault-30s-key-ff52ea9be9.jpg)

　　Look directly at the binary proof in the installation package. Under the Claude Desktop resource directory `resources/`, lies an encryption container named `umber-finch.bin`: in the old version **`19.39161.4`**, it was **`191,337` bytes** (split into 3 candidate blocks), and in the new version **`20.3155.1`**, it expands to **`255,597` bytes** (split into 4 mutually exclusive AES-256-GCM cryptographic candidate blocks, each structured as `4 字节大端长度 + 12 字节 Nonce + 密文 + 16 字节认证标签`). The file itself contains no keys at all.

　　After 30 seconds of login, the client sends a request to `POST /api/organizations/{org}/device_check_token`. Once the account hits the server's grayscale policy, the interface returns a **`1,136` byte** JSON instruction containing four items: a 64-character random challenge code `c`, a whitelist `v` containing **`26` outer checks**, tag bit `u: [1]`, and an 894-character base64url-encoded **`670` byte authorization certificate `grant`**.

　　The most critical mechanism of the entire end-cloud interlock is hidden at the very beginning of this string of credentials—the first `32` bytes of **`grant`, which is the AES-256-GCM symmetric key** that unlocks `umber-finch.bin`.

![Instruction Interaction|device_check_token Issue 1,136 bytes of instruction and credential](https://hyphentech.top/obsidian-assets/claude-umber-finch-audit-pack/image-device-check-api-4929849f41.jpg)

　　I directly pulled two version samples from the open-source repository and the 32-byte key extracted from packet capture into the M5 Pro terminal, then ran the offline Node.js reproduction script `decrypt.mjs` (without sending any network requests). The tested output is very straightforward: the script follows the container offset **`53,734` bytes** to candidate block 1 (0-based index `1`), and in less than a second, it authenticates and solves **`62,530` plaintext from the 255,597-byte container**—preceded by `814` bytes of JSON host interface description, followed by **`61,712` bytes** of the complete WebAssembly module (including 10 standard segments including type, import, function, code 27,749 B, data 33,362 B, etc.). Using `xxd` to check the first four bytes of the file header, it prominently says **`00 61 73 6d`** (standard WASM magic number `\0asm`).

![Real Device Decryption | M5 Pro Successfully Run decrypt.mjs Verification 00 61 73 6d Magic Number](https://hyphentech.top/obsidian-assets/claude-umber-finch-audit-pack/image-m5pro-decrypt-live-c8805d5b16.jpg)

　　An even more interesting counterintuitive detail is: ** uses the same 32-byte key to decrypt the old version `19.39161.4` (191,337 B), and similarly decrypts ** at offset `53,734` in one second, exporting 62,265 bytes of plaintext (identical 814 B descriptor + 61,447 B WASM). In other words, the encryption payload updates with the client version, but the key is not hard-bound by version number; it is more like server-side grayscale bucketing or periodic batch dynamic distribution.

![Payload profile | Cross-version resolution of the same 32-byte key 61.7KB WASM](https://hyphentech.top/obsidian-assets/claude-umber-finch-audit-pack/image-wasm-255k-layout-7acc709d36.jpg)

| Candidate block number (0-based) | Old version 19.39161.4 (191,337 B / 3 blocks) | New version 20.3155.1 (255,597 B / 4 blocks) | Authentication results using the capture 32B key |
| --- | --- | --- | --- |
| Block 0 (offset `0`) | Length `53,730 B` (ciphertext `53,702 B`) | Length `53,730 B` (Nonce matches Tag exactly) | Missed (corresponding to other buckets or platform loads) |
| Block 1 (offset `53,734`) | Length `62,293 B` → Plaintext `62,265 B`(`61,447 B` WASM) | Length `62,558 B` → Plaintext `62,530 B`(`61,712 B` WASM) | **Authentication passed! Same key solved instantly across versions `00 61 73 6d`** |
| Block 2 (offset `116,031` / `116,296`) | Length `75,302 B` (old version tail block) | Length `63,440 B` (new version adds independent encryption candidate blocks) | but missed |
| Block 3 (offset `179,740`) | There is no such block | Length `75,853 B` (new version of tail block, zero trailing redundant bytes) | but missed |

> All byte offsets, ciphertext lengths, and authentication status are verified by binary forensic scripts run by the M5 Pro (see binary_forensics_digest.json for details).

　　Opening the internal Worker thread code extracted with the package (`worker-extract.txt`), the entire no-disk execution process is as clear as a textbook, with only four core steps: Step one: First, extract the first 32 bytes from the server `grant` as the key; Step two: use AES-256-GCM to decrypt candidate blocks into pure byte arrays in memory; Step three: skip the 814-byte description header and directly insert the 61.7 KB WebAssembly instance into the memory sandbox and bridge native modules `claude-native-binding.node`; Step four: collect probe results and encrypt them back `device_check_token`. No temporary plaintext files are written throughout, no wonder traditional static security scanning based on disk files never wakes up.

![Memory Sandbox | Internal Worker Four-Step Full Memory Decryption Without Disk Source Code Logic](https://hyphentech.top/obsidian-assets/claude-umber-finch-audit-pack/image-worker-4steps-mem-79e4a6815a.jpg)

## 2. Outer layer 26 items and inner layer 153 queries: Nail down the scan scope and boundaries one by one

　　Discussing Safety and Reverse Engineering: The biggest taboo is to mislead emotions from facts. Before reviewing the 153-item list, first use firsthand source code to nail down two engineering boundaries that are most easily misunderstood:

- **Boundary One (Outer 26 items vs. Inner offline 153 queries / Fixed 8,291 B ciphertext)**: Outer wrapper code `wrapper.js` strictly performs a whitelist check on **`26` by the server-side `v` list names; The inner 61.7 KB WASM is executed under the host environment of Windows offline rebuild (harness), using native bridge `umberFinchAsk` to generate **`153` system queries, generating `136` report fields**, and packaging them into a fixed encrypted output of **`8,291` bytes** `n`. The actual encrypted text returned online for packet capture is also stuck at `8,291` bytes—even if testers stuff all queries into fake data, the output is still exactly 8,291 bytes. Therefore, relying solely on packet length cannot deduce which sub-items are enabled in a single online call.
- **Boundary 2 (5-second keyboard and mouse count does not record typing content or read local chat history)**: Check `wrapper.js` The original text shows a 5-second time window (`O = 5e3`), which only counts how many keyboard and mouse events the main window receives during these 5 seconds. This is used to distinguish whether the screen is a real human operation with varying density or an automated script with mechanical equidistant square waves. **Does not capture any key characters, mouse coordinates, or your conversation content**.

![Behavior Boundary | The outer layer only counts keyboard and mouse counts every 5 seconds, without recording typing](https://hyphentech.top/obsidian-assets/claude-umber-finch-audit-pack/image-input-5s-boundary-9b4c702445.jpg)

　　But even without reading the chat, opening the 153 native system query list `asks.txt` archived line by line in the open-source repository, the depth it extends into the underlying layers of a desktop computer is enough to make any engineer's back feel uneasy. Classifying the 153 calls by system interface, the core is three main sections:

| Query major class (asks.txt 153 calls) | Number of calls | Typical system API / registry key | The actual impact on users |
| --- | --- | --- | --- |
| Underlying hardware, firmware, and TPM chips | **34 times** | `MachineGuid`, `SQM MachineId`, `InstallDate`, SMBIOS/ACPI firmware, `PCP_EKPUB` (TPM endorsement public key), `PCP_SRKPUB` (storage root public key) | Locking the motherboard and physical security chip, reinstalling software, or replacing the account can still strongly associate it with the same machine |
| Anti-cheat processes, virtualization, and cloud hosting | **24 times** | `CheckRemoteDebuggerPresent`, loaded DLL enumerations, `VMTools`, `VBoxGuest`, `QEMU-GA`, `AWSNVMe`, `GCEAgent`, `WindowsAzureGuestAgent` | Inspect Frida/MinHook/Detours/Sandboxie injection with virtual machines and cloud server runtime environments |
| Windows system security and activation status | **13 times** | `BitlockerStatus`, `UEFISecureBootEnabled`, Defender real-time protection and tamper prevention, code integrity policies, KMS, and activation status | Verify whether the device is in a developer test signature, disabled antivirus, or non-standard activation environment |
| Network interface, Hosts, and local listening port | **9 times** | `GetExtendedTcpTable`, `GetIfTable2`, `GetIpAddrTable`, read `etc/hosts` For claude/anthropic/stripe/sentry overwrites, RDP/SSH status | Scan all local listening TCP ports, hit `^7890$`, and directly type the `clash` proxy label |
| User sessions, permissions, and other system profiles | **73 times** | Domain join/Azure AD, token permission group, font sheet, sound card/monitor, system build number, and power role (including 16 identity sessions + 57 system status) | Creates highly unique composite desktop hardware and software profiles |

> The above 153 query statistics come from the LiteLoaderCC open-source warehouse binary_forensics_digest.json an offline forensic list of Claude Desktop 20.3155.1 Windows inner WASM.

　　**The first type is the most ruthless type: the hardcore device fingerprint that locks the motherboard**. Ordinary applications at most read a system version number or randomly generate a local installation ID, but this probe system extracted Windows' `MachineGuid`, `ProductId`, `InstallDate`, motherboard BIOS and SMBIOS firmware lists all at once, and even called the platform's password service to thoroughly check the TPM security chip's endorsement public key (`PCP_EKPUB`) and storage root public key (`PCP_SRKPUB`)**, along with BitLocker, Secure Boot, and Defender tamper-proof status.

　　This means that as long as you still use the same motherboard and chip, whether you uninstall or reinstall, clear the cache, or even switch to a new account, the server still has a hardware anchor that links the machine together at a glance.

![Hardware Fingerprint | Extract MachineGuid, BIOS, and TPM Security Chip Public Key](https://hyphentech.top/obsidian-assets/claude-umber-finch-audit-pack/image-tpm-hw-shield-27c19bd97e.jpg)

　　**The second type directly aligns with the anti-cheat engines of large-scale competitive online games**. It not only calls `CheckRemoteDebuggerPresent` to check if you have a debugger installed, but also enumerates all DLL modules loaded by the current process, using the feature table to check for `Frida`(`frida-agent` / `frida-gadget`), `MinHook`, `EasyHook`, `Detours`, `Sandboxie`, `Proxifier`, or `faketime` with system time changes; It also screens VMware, VirtualBox, QEMU, Parallels, Xen, and even AWS, GCP, and Azure cloud host driver services from start to finish.

　　The problem is that many security researchers, client engineers, and cross-platform developers have their main daily environments running in virtual machines, debuggers, or packet capture agents.

![Anti-cheat Troubleshooting | Enumerate loaded DLL screening Frida, debugger, and virtual machine](https://hyphentech.top/obsidian-assets/claude-umber-finch-audit-pack/image-vm-frida-radar-ba3bb432c2.jpg)

　　**The third category is the most absurd and directly hitting the pain points of ordinary developers in the entire report** and the accidental pitfalls.

　　The inner layer called `iphlpapi` `GetExtendedTcpTable` scanned all local TCP ports on the computer that were listening, and the open-source reverse engineering team dug up a laughable hardcode logic from the rules: **It checks whether you have a Clash proxy enabled, doesn't check process names, only writes one port regex `^7890$`—as long as it detects your local machine listening on `7890` port, it tags you with `clash`! **The `7890` port on the test machine was running other software at the time, and the report still unhesitatingly pasted `clash`.

　　In other words, even if you never installed proxy tools and just casually linked local services to 7890 during development and testing, or modified `hosts` or installed company intranet non-public TLS root certificates, black-box risk control might inexplicably show red flags.

![Ironclad Evidence of Accidental Damage | Report Reveals Only the 7890 Listening Port Labeled as Clash](https://hyphentech.top/obsidian-assets/claude-umber-finch-audit-pack/image-port-7890-clash-43e0dd398c.jpg)

　　Conducting a hardcore reverse review is equally crucial to separate "what was clarified" and "what was not yet clarified."

　　The open-source reporting team has very restrained the boundaries of current public forensics: the 136 inner report fields and 153 system queries have not yet been fully restored 100% item-byte; the specific algorithm fixing the 16-byte checksum at the end of the 8,291-byte ciphertext has not been disclosed; the macOS App Attest/DeviceCheck branch and the Windows side `umberFinchStep` multi-round challenge have no online packet capture comparison; how long the server keeps the data and how much weight each signal carries in the blocking model is unknown in the client code. Clearly marking the unknown is the only way to avoid panic and avoid blindly taking chances with black boxes.

## 3. Not limited to desktop: CLI relay still sends 102 events and a panoramic report across all three platforms

　　Following this open-source report further down, there are two hidden chains that programmers most easily overlook. The first is inside the desktop: besides `device_check_token`, Claude Desktop runs five external channels in parallel—usage statistics controlled by statistical cookies, Datadog RUM for web performance monitoring, **anonymous fault logs sent periodically even after the statistics switch is disabled**, and a Sentry channel that may include **un-desensitized memory snapshots** during crashes.

　　Additionally, in the static web code extracted with the installation package, there is logic where an input box full of 3 characters and pauses for about 0.3 seconds triggers an autocomplete request, and the code draft synchronizes in about 1 second (this project was previously only seen in static packet code and did not confirm for online web packet capture). The desktop side also maintains installation-level random UUID `ant-did` and login state cookie `anthropic-device-id`, and includes a client fingerprint header `anthropic-client-*` by memory bucket with the request.

　　The second directly contradicts the common belief of many command-line hardcore players: **Claude Code CLI doesn't have a `Umber Finch` encryption module, but many people think that pointing `ANTHROPIC_BASE_URL` to their own compliance agent or third-party relay gateway in the terminal completely cuts off direct contact with the official server. Actual packet capture shatters this illusion**: after modifying `ANTHROPIC_BASE_URL` in version `2.1.358`, at the moment `ANTHROPIC_BASE_URL` starts, the CLI still bypasses your custom address and sends **`102` startup events all at once to the rigid `https://api.anthropic.com/api/event_logging/v2/batch`!

![Command Line Underflow | Switching to a relay address to start CLI still reports 102 events](https://hyphentech.top/obsidian-assets/claude-umber-finch-audit-pack/image-cli-102-events-ce439addd3.jpg)

　　Breaking down the core `tengu_init` of these 102 events, each entry carries **`68` environment and engineering feature fields** (about `3,164` `tengu_*` switches and event names in static code), clearly reporting whether you are a Git repository, the first 16 bits of the remote address SHA-256, whether you have Docker/Compose/Devcontainer, whether VS Code, Cursor, or JetBrains are used, whether you have mounted MCP tools, and even guessing from the response header whether you are hosting LiteLLM, Helicone, or Cloudflare AI Gateway—all clearly reported.

　　Pay attention to one detail: even if you configure `DISABLE_TELEMETRY=1` and `DO_NOT_TRACK=1` in the shell, only the peripheral event log is stopped; **Every time `/v1/messages` conversation requests are made, persistent randomness `device_id`, `account_uuid`, `session_id`, the full current working directory path, and Git state are still sent along with the main text** (and when disabled, the variable is "null or effective", written as `0` and counted separately, making it easy to reverse). For which type of outbound traffic each environment variable can be disabled, see the table below for the most time-saving way:

| CLI Reporting Data Types (Claude Code 2.1.308 / 2.1.358) | `DISABLE_TELEMETRY` / `DO_NOT_TRACK` | `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC` | `DISABLE_ERROR_REPORTING` / `DISABLE_GROWTHBOOK` |
| --- | --- | --- | --- |
| First-party 102 event logs, Datadog events, usage metrics | Close | Close | Not covering all first-party events |
| Datadog error logs and exception stack | Close | Close | `DISABLE_ERROR_REPORTING` Can be turned off individually |
| GrowthBook remote feature switch pull | Close | Close | `DISABLE_GROWTHBOOK` Can be turned off individually |
| `/feedback`, bootstrap, and automatic update check | It was retained | Close | It was retained |
| `/v1/messages` The `/v1/messages` within the request body: `device_id`, working directory, Git context, and login email | **Can't Turn Off** | **Can't Turn Off** | **Cannot close** (Only Git commands can be turned off separately with `CLAUDE_CODE_DISABLE_GIT_INSTRUCTIONS`) |

> All of the above switches are determined as "only empty" and not set to 0 to think this switch is off; To completely stop sending your working directory and account ID to the official system, you must switch to the local offline model.

　　Turning to the mobile side, after decompiling the Android version `1.261218.19` (`base.apk` about 74.5 MB, containing 75,447 classes), three major doors were also found: third-party anti-fraud **Sift** that could start before logging in (directly reporting **original Android ID value**); Encryption payload derived from desktop `Umber Finch` **`assets/tables.bin` (59,851 B)** + AndroidKeyStore hardware key aliases **`sync_3`** + Google Play Integrity; and first-party events and diagnostic channels (and when only HTTP proxies are used, voice WebRTC via UDP may bypass proxies and expose the real exit IP). Laying out desktop, CLI, and mobile in one comparison table instantly makes the puzzle clear—desktop looks the deepest, CLI looks the "closest," Android looks the "broadest":

![Three-Platform Panorama | Comparison of Reporting Capabilities on Desktop, Claude Code CLI, and Android](https://hyphentech.top/obsidian-assets/claude-umber-finch-audit-pack/image-three-clients-matrix-cb79fb4b7a.png)

| Contrast dimensions | Claude Desktop (19.39 / 20.3155.1) | Claude Code CLI (2.1.308 / 2.1.358) | Claude for Android (1.261218.19) |
| --- | --- | --- | --- |
| Core hiding/device check | `umber-finch.bin`(255,597 B) + 30s key + 61.7KB WASM (**20.3155.2 removed**) | No encryption device check component | `assets/tables.bin`(59,851 B) + custom VM + `sync_3` hardware proof + Play Integrity |
| Persistent identity identification | `ant-did` Install UUID + `anthropic-device-id` cookie + motherboard/TPM hardware fingerprint | `~/.claude.json` Random `device_id` + `account_uuid` + `session_id` | Install UUID + Sift to report **original Android ID** + device check Android ID SHA-256 |
| Network and proxy detection | Scan all listening TCP ports (`^7890$` marked `clash`), check `hosts`, and non-public TLS roots | Report whether to set up a proxy, customize `baseUrl` domain classification, and identify gateway types by response header | Reporting VPN/proxy boolean status and non-loopback network card IPs; Voice UDP easily bypasses HTTP proxies |
| Controllable switch boundaries | Statistics cookie management uses statistics, but anonymous fault lines, Sentry, and device checks do not have personal switches | `DISABLE_TELEMETRY=1` Can stop 102 events, but the requester identity and path cannot be closed | Only locally accessible for location metadata and other areas; Incognito chat with continuous telemetry, Sift controlled at the organization level |

## 4. 3.45 million views and a difference between $20/$200 scissors: Why isn't closing one the end?

　　After the public opinion exploded online on December 27, Anthropic's engineer in charge of Claude Code, **Addy Osmani**, personally appeared to respond under the `@WildVariable01` post, which quickly surpassed **3.45 million views**.

　　He openly admitted that `Umber Finch` does exist, explaining that this is an anti-abuse test for some Claude Desktop accounts, used to catch bulk account farms and illegal commercial reselling; He also emphasized that **the test did not read users' chat records and had been urgently shut down**—but immediately left a heavy remark: **'If we decide to officially include it in the anti-abuse defense line in the future, we will disclose more operational details.' **A few hours later, he posted again adding that he was unaware of this beforehand, and upon learning of it, immediately pushed for shutdown and asked the team to raise the bar for transparency; The next day, the official `20.3155.2` update package did indeed completely cut off `umber-finch.bin` and all the calling code.

![Official Response | Addy Osmani Confirms Anti-Symbol Pool Test and Announces Emergency Shutdown](https://hyphentech.top/obsidian-assets/claude-umber-finch-audit-pack/image-addy-reply-345w-4ba9406b0d.jpg)

　　Seeing the official team quickly admit fault and take the module offline, don't rush to breathe a sigh of relief. The author of the open source report wrote a very clear truth at the end: **All clients are just clerks sitting at desks taking notes; the real verdict is always held on the cloud server. **You need to understand why an AI giant that constantly talks about security and alignment would risk being labeled as spyware by the entire internet just to stuff a hardware fingerprint probe into the desktop installer, comparable to online game anti-cheat detection, and put the computing cost figures on the table at a glance.

![Computing Power Scissors Difference | 20 versus $200 monthly subscription corresponds to thousands of dollars in real reasoning consumption](https://hyphentech.top/obsidian-assets/claude-umber-finch-audit-pack/image-pricing-scissors-158be2f54d.jpg)

　　Today's cloud monthly subscriptions come with a huge **commercial scissors gap**: ordinary subscribers pay **\$20** per month or high-tier **\$200**, but if someone uses automated agents to continuously restructure the context code 24/7, or splits the monthly account into a transit account pool for resale volume, the real cloud GPU inference cost burned in a month can easily **over **thousands of dollars**.

　　As long as there is a tenfold arbitrage space between fixed monthly pricing and real computing power consumption, account farms, ride-sharing transfers, and script gray production will always be profitable; As long as this huge profit gray market remains, platform risk control teams will never truly stop. This game is more like an endless arms race between online game giants and plugins—today public opinion explodes and one `Umber Finch` shuts down; tomorrow it could easily switch to a more covert name or strengthen the account behavior graph on the server side to make a comeback. The ones most likely to suffer silently are the normal developers who honestly pay monthly and have port 7890 and local debuggers on their computers.

## 5. Don't Pray Black Boxes Don't Kill False Positives: Three-layer "Power Loss-Protective" architecture and read-only exposed surface self-check scripts

　　Faced with this structural game, modifying client binaries or installing adversarial plugins is not advisable—it violates service terms and could trigger even harsher bans at any time. The truly safe approach is to avoid any bypass patches and use a **three-layer anti-power outage architecture** to fully reclaim productivity and privacy in your own hands.

### Layer 1: 3 seconds read-only base probe of the exposed surface of the machine + disable CLI ambient noise

　　I wrote a **100% read-only, zero external requests, no local file modification**** cross-platform exposed surface self-test script `audit_desktop_telemetry_surface.py` using less than 300 lines of pure Python 3.9+ standard library.

　　Running it through my M5 Pro directly in 3 seconds can clearly capture three things: first, the high-sensitivity development and proxy ports that the machine is listening for `7890`, `7897`, `1080`, `10808`, `9222`, `27042`, etc., helping you instantly avoid low-level pitfalls mislabeled by regexes; second, the non-standard payload volume and hash prefix `.bin` / `.wasm` / `.node` in the installed desktop AI client directory; third, the telemetry and transit environment variable toggles in the current shell. At the same time, I casually closed all CLI peripheral events that could be closed in `~/.zshrc` or `~/.bashrc`:

![First Layer of Defense | Configure CLI Telemetry Environment Variables to Close Peripheral Logs First](https://hyphentech.top/obsidian-assets/claude-umber-finch-audit-pack/image-cli-disable-env-72af88cf26.jpg)

```bash
# 1) 在 macOS / Linux / Windows 上运行 100% 只读零联网本机暴露面自检
python3 audit_desktop_telemetry_surface.py

# 2) 可选：导出结构化 JSON 体检报告留档，或追加扫描自定义应用目录
python3 audit_desktop_telemetry_surface.py --json > my_surface_report.json

# 3) 写入 ~/.zshrc 或 ~/.bashrc，先关闭 Claude Code CLI 外围遥测与非必要流量
export DISABLE_TELEMETRY=1
export DO_NOT_TRACK=1
export CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC=1
```

Local exposed surface read-only physical check commands and Claude Code CLI peripheral telemetry disable configuration

　　The complete read-only self-check script and all first-hand links for this incident have been packaged offline, ready to download and run (archived simultaneously on HyphenTech official website special page [View page: hyphentech.top · claude-umber-finch-audit-pack](<https://hyphentech.top/claude-umber-finch-audit-pack/>)) :

- [Download the complete bundle claude-umber-finch-audit-pack-20261228.zip(9.3 KB)](https://hyphentech.top/obsidian-assets/claude-umber-finch-audit-pack/claude-umber-finch-audit-pack-20261228.zip) — Includes read-only POST script, user manual, and full source index (SHA-256:`bf89876f301ac755e174678d08e4682409a3fae7c06a7830fd8ad9ec74dbc159`)
- [Download standalone read-only script audit_desktop_telemetry_surface.py(15.9 KB)](https://hyphentech.top/obsidian-assets/claude-umber-finch-audit-pack/audit_desktop_telemetry_surface.py) — Python 3.9+ zero-dependency cross-platform port, desktop load, and telemetry switch auditing tool (SHA-256:`fd1eb1803cf4b0548345c4bde5ebc5460401c429a2e84d2a6f13375a50dc0de4`)

### Second layer: Multicloud official free and compliant unified routing, never tied to a single account

　　Top-tier cloud large models are still used as needed, but never bet the entire development workflow to a single vendor's subscription account. I personally use the open-source maintenance **HyphenBox `HyphenBox`**, which consolidates official free quotas and compliant APIs from multiple major companies into a single standard local interface, with all real keys stored only in the local system keychain, without any third-party relay servers. If any cloud suddenly throttles traffic, experiences a leak, or even triggers a false block late at night, switching backend routers in 3 seconds can seamlessly finish writing the code.

### Layer 3: Core private code and network disconnection are left on the local hard drive

　　For tasks involving unpublished commercial source code, contracts, legal affairs, financial data, or high-sensitivity intranet troubleshooting, don't take chances and throw them into any cloud-based closed desktop client. I always have **LocalBrain `LocalBrain`** on my main PC, which I maintain myself, combined with a local quantitative open-source model and a local toolbox—all model weights, historical conversations, and file processing remain on my hard drive, and tasks run as usual without the network cable. Since you don't need to log into the cloud, you will never have to experience the passive situation of "remotely sending a key 30 seconds after login and turning your motherboard and ports upside down."

## 6. First-hand open-source reverse warehouses, official responses, and media verification of the original chain index

| Category | Authoritative source | Core verification facts and data | Official original link entry |
| --- | --- | --- | --- |
| Open source reverse main position | `LiteLoaderCC/claude-risk-control-report` | Includes `19.39161.4` / `20.3155.1` payload, `decrypt.mjs`, `asks.txt` (153 query / 136 field / fixed `8,291 B`), CLI `102` event, and `20.3155.2` removal review | [View the full GitHub reverse report](https://github.com/LiteLoaderCC/claude-risk-control-report) |
| The incident triggered the original post | `@WildVariable01` & `@bobopig57` (X) | 2026-12-27 Claude Desktop Hidden Encryption Module and 153 Query Checklists Revealed, Browse Breakthrough `278 万` | [@WildVariable01 Original Post](https://x.com/WildVariable01/status/2137028909870858703) · [@bobopig57 Original Post](https://x.com/bobopig57/status/2137252920085344457) |
| The official response was made public | Addy Osmani (`@addyosmani`, Anthropic) | 2026-12-27 Confirmed to be an anti-abuse test targeting the account pool and reselling accounts, unread chats and already closed (`345 万` views), 12-28 Added prior ignorance | [Official First Response](https://x.com/addyosmani/status/2137276318526148657) · [Follow-up Statement](https://x.com/addyosmani/status/2137377593381032216) |
| Mainstream media tracking | The Next Web / OfficeChai / Anadolu Agency | Independently cross-verified Anthropic's response to the full text and the controversy over transparent boundaries in client risk control | [The Next Web](https://thenextweb.com/news/claude-desktop-hidden-device-check-umber-finch-anthropic) · [OfficeChai](https://officechai.com/ai/anthropic-hid-a-module-called-umber-finch-in-claude-desktop-that-collected-data-about-users/) · [AA Report](https://www.aa.com.tr/en/world/anthropic-admits-to-collecting-extensive-user-data-through-claude-desktop-app/4173377) |

　　Top-tier cloud models can be the sharpest main submachine guns in hand, but your code and privacy bottom line must never be locked away in a black box where others can remotely remove keys at any time. Put this read-only self-test script and the triple-layer anti-power failure backup into your toolbox, no matter what codename the next-generation risk control comes online, the initiative will always be in your own hands.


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
