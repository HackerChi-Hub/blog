---
title: "Is Old Ring really snooping on controllers? 7 major game categories AI core code fully disassembled"
slug: game-ai-7-genres-deep-dive-en
status: published
lang: en
translation_of: game-ai-7-genres-deep-dive
translation_source: machine
source_sha256: 46bca84c15f2eac6
date: 2026-12-24
updated: 2026-12-25
summary: "From the monster fighting source code in 1993's Doom, the influence heatmap of Romance of the Three Kingdoms, and the spirit parameters of the OpenAI Five team, to the truth behind commands and the hybrid brain of on-device large models in Elden Ring, it uncovers seven types of game AI in one go."
categories:
  - Thoughts
tags:
  - AI
  - News
cover: "/obsidian-assets/game-ai-7-genres-deep-dive-en/cover-en-63738f8395.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
article_type: "article"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/game-ai-7-genres-deep-dive/) is authoritative.

> [!abstract]
> From the dozen lines of recursion in 1993's Doom, the hot food supply in Romance of the Three Kingdoms, OpenAI Five's sweeping the world championship, to the combo derivation and on-device large model teammates in Black Myth—how exactly is game intelligence calculated?
> HyphenTech · Underlying Principles and Algorithm Breakdown · 2026-12-25

　　In CS2, expert computers take turns shooting headshots through smoke; in Dota 2, five AIs take turns pulling away world champion teams; in Romance of the Three Kingdoms XIV, Cao Cao precisely flanks to cut off your supply lines; in Elden Ring and Black Myth: Wukong, bosses stab you in milliseconds-level faces as soon as you press the potion button; and then in Yan Yun Sixteen Sounds, the large model villagers arguing with you in the street—**we usually call them "game AIs," but if you dig into the underlying source code, you'll find they're not the same creature at all. **

　　Back in 1980, in Pac-Man, developer Toru Iwatani didn't even write a single line of logic, only assigning a target formula for each of the four imps (red ghost chases underfoot, pink ghost blocks 4 squares in front, blue ghost pulls a symmetric trap, orange ghost retreats after 8 squares), fooling players worldwide for forty years. Today, let's dive through seven major categories: shooting, RTS, MOBA, grand strategy, card games, action horror, and large model NPCs**, and see how top-tier "smartness" is built through math and psychological magic.

![pacman_1980](https://hyphentech.top/obsidian-assets/game-ai-7-genres-deep-dive/image-pacman-1980-70f66ebae2.jpg)

## 1. Evolution of Shooting Games: From monster fights in Doom to a single empty shout that fooled players for twenty years

　　Opening the 1993 id Software open-source [DOOM official C language repository](https://github.com/id-Software/DOOM), monsters only hear dozens of lines of recursion from the gunfire: when you fire, the sound floods out along the connected sectors and only stops when it hits two soundproof lines.

　　The most brilliant part was the aggro overlay code in `P_DamageMobj`—**Whoever hurts me, I change the target to whom, even if the one who accidentally hits me is another monster**. The little devil fireball hits Hellboy and instantly wrestles in a ball. "Monster infighting" became a classic gameplay. By 1998, when Valve's Half-Life source code was released, the Marines had their first squad schedule: one person witnessed the whole team sharing aggro, and before throwing grenades, they would specifically scan the landing point to see if there were teammates in **`256` unit**. The programmer left a plain annotation beside it: `糟了，我可能会炸到自己人`.

![doom_code](https://hyphentech.top/obsidian-assets/game-ai-7-genres-deep-dive/image-doom-code-e1de9303c6.webp)

![hl_grenade](https://hyphentech.top/obsidian-assets/game-ai-7-genres-deep-dive/image-hl-grenade-281c6185e2.webp)

　　The modern CS2 base has been replaced with **convex polygonal navigation grid (NavMesh) + behavior tree**—for computers, 0 millisecond locks are the easiest to write; the real challenge is deliberately adding delay and reticle scattering to "pretend to be a nervous real person."

　　And in 2005, 'F.E.A.R.', which elevated rule-based shooting AI to the pedestal, lead programmer Jeff Orkin revealed two trump cards in his GDC paper: half relying on **GOAP goal-oriented action planning** (using the A* algorithm to flip the table to cover tactical chains on the spot), and the other half on page 15 of the paper was impressive—** when the squad was down to the last member, shouting 'Request reinforcements,' but in fact, there wasn't a single line of reinforcement code! **It's purely because players move forward to spawn another wave of minions, and their minds fill in the terrifying illusion of 'it just called for a man.' Until 2025~2026 in ARC Raiders, reinforcement learning takes over the physical joint motor, breaking a mechanical spider's leg with a single shot. No preset animations needed, the neural network calculates the center of gravity in real time and continues crawling onto your face.

![cs2_nav](https://hyphentech.top/obsidian-assets/game-ai-7-genres-deep-dive/image-cs2-nav-c80e1e302e.jpg)

## 2. After winning the RTS and MOBA titles: the challenge was not just sweeping world championships, but "acting so hard that your palms sweat"

　　Zooming in, DeepMind's `AlphaStar` internal league focused on feeding a group of "bug hunters" who only picked the main team's weak points, anonymously reaching Grandmaster status on the StarCraft 2 European ladder, surpassing **99.8%** of active players; In April 2019, OpenAI Five (180 days of training, 150 million parameters) beat world champion OG** 2-0 in Dota 2, winning **99.4%** in open challengers. Its most ingenious design is a superparameter that slides from `0` to `1` **`Team Spirit` (Team Spirit)**: Early training lowers the level to force each hero to learn selfish finishing attacks to save life, then raises it later so the whole team shares the benefits. Five brains haven't read a single line of human tactics, but they themselves have mastered low-health rotation and buying life to counterattack.

　　**But after beating the human champion, the entire gaming industry actually cooled down. **After work, no one wants to be crushed daily by machines with a 99% win rate to play a game of Honor of Kings or tactical competition. Today, Tencent's "Juewu" commercial-grade learning AI is the most valuable skill in "precise score control"**—after developing a master's brain, deliberately downsampling to leave flaws, cutting through Bronze to Honor of Kings levels to create a well-matched match.

## 3. The Hot Grain Cutting Road in the Records of the Three Kingdoms and the Unsolved Case of the 'Secretly Reading the Handle' in The Old Man Ring

　　In games like "Romance of the Three Kingdoms XIV" and "Civilization 7," where a single game lasts over ten hours, it's impossible to run hundreds of millions of reinforcement rounds. Programmers rely on two impressive mathematical tools: the **Influence Map** stacks each city and army as a source of positive and negative potential energy to form a full-map heat network. The computer can cut through your supply lines with the weakest light blue gradient with a single slash; **Utility AI** assigns different weight curves to offense, city building, and alliances. Adjusting these three curves can simulate Cao Cao's aggressive tactics like fire and the steadfast faction's step-by-step construction of arrow towers. As for hidden card games like Hearthstone and Slay Spire, where you can't see the trump cards, advanced AI relies on the Monte Carlo Tree Search (IS-MCTS)**—it first randomly guesses 100 decks of cards based on deck probabilities and stuffs them into your opponent, then fast-forwards thousands of steps in memory to pick the move with the highest expected win rate.

![rotk14_map](https://hyphentech.top/obsidian-assets/game-ai-7-genres-deep-dive/image-rotk14-map-0592657067.jpg)

　　And the most heated case among action players — **"Did the Godskin Apostle and Crucible Knight in Elden Ring secretly read my controller keys?" "After unpacking, data miner Zullie the Witch gave a definitive answer: **The boss didn't read your hardware controller at all; it read the "animated event markers" on the character. **You press the first frame of the Blood Drinking Vial, but before the bottle even reaches your chest, the state machine has already displayed a potion tag. The boss's behavior tree triggers a black flame or thrust penalty every frame when it hits the tag; Conversely, spells like "Night Comet," which deliberately leave the standard casting mark, cause the boss to take full damage on the spot as if blind.

　　Similarly, the reason the more than a hundred demon kings in "Black Myth: Wukong" are so cunning is that they measure your distance, staff stance, and whether you're panicking and rolling early in real time when you swing your first strike, using **Combo Branching** to slow down and catch your roll after rolling; The "AI Director" in "Left 4 Dead" and the mutually non-communicating "Omniscient Director Brain + Patrol Alien Brain" in "Alien: Isolation" calculate players' heart rate curves down to the millimeter.

![wukong_boss](https://hyphentech.top/obsidian-assets/game-ai-7-genres-deep-dive/image-wukong-boss-63b9bcb95b.jpg)

## 4. From Stanford's 25-person small town to the "hybrid brain" on the end-side: Why can't large models enter gaming in one go?

　　The traditional rules ecosystem has hit its ceiling in Red Dead Redemption 2 and the 2025 hit Kingdom Rescue 2 (where the entire village is precise down to hours and the chain of reputation for eyewitnesses), but dialogue still can't escape the three options the developers wrote to death.

　　2023 Stanford [Generative Agents Small Town Paper (arXiv:2304.03442)](https://arxiv.org/abs/2304.03442) Kicked open the door with **"Memory Flow + Reflection + Planning**: just shoved a single resident into their head: "Want to throw a Valentine's Day party"—within two days, the message went from 1 to 13, and 5 characters arrived at the café on time. Soon after, the mobile game "Justice Online" and "Sixteen Voices of Yan Yun" were the first to bring the free-style debate into online games with tens of millions of subscribers.

![stanford_town](https://hyphentech.top/obsidian-assets/game-ai-7-genres-deep-dive/image-stanford-town-ca67999fcf.webp)

　　By 2025~2026, the industry's real watershed will be shifting from "cloud chatting" to **"device-side small model hybrid brain"**. NVIDIA ACE plugs lightweight small language models directly into players' local graphics cards, driving PUBG teammates `Ally` to understand mic commands and automatically search for supplies and report points, and "inZOI" citizens live by memory—** seeing through the engineering trump card will see that what can be implemented is far from a pure large model shuttle, but that the upper layer uses on-device small models to understand human speech and fix intent, while the underlying layer still leaves pathfinding, shelter finding, and firing to deterministic navigation grids and behavior trees to cover the bottom. This not only prevents large model hallucinations from dismantling main quests but also evades the fatal flaw of millions of players simultaneously chatting and burning through cloud server bills.

![nvidia_ace](https://hyphentech.top/obsidian-assets/game-ai-7-genres-deep-dive/image-nvidia-ace-55a3a1b184.webp)

| Game categories | Core algorithm foundation | Representative works | The most critical engineering trade-off |
| --- | --- | --- | --- |
| Tactical shooting FPS | Navigation grid + behavior tree / GOAP / physics reinforcement learning | DOOM / Half-Life / CS2 / F.E.A.R. / ARC Raiders | Controlling lock accuracy, relying on voice revealing intent to create a sense of cleverness |
| Real-time strategy / MOBA | Multi-agent league reinforcement learning + Team Spirit reward distribution | Starry 2 AlphaStar / Dota2 OpenAI Five / Absolute Enlightenment | After winning the championship, you must lower the sample to "control the score" and keep players entertained |
| Grand Strategy 4X / Card Game | Impact heatmap + utility scoring / IS-MCTS Monte Carlo | Romance of the Three Kingdoms 14 / Civilization 7 / Hearthstone / Slaughter Spire | Calculate the highest expected solution within the budget of several seconds of turns |
| Action Souls / Horror | Animation Mark Perception + Combo Derivation / Dual-Brain Isolation Director System | Elden Ring / Dark Myth: Wukong / Left 4 Dead / Alien | Strictly adhere to the red line of fairness, replacing real cheating with rhythmic waves |
| A new generation of intelligent NPCs | Endpoint lightweight small language model (intent) + traditional behavior tree (execution) | Stanford Town / Yanyun Sixteen Sounds / PUBG Ally | Suppressing cloud computing power bills, memory illusions, and dubbing copyright costs |

　　Over more than forty years of evolution, game AI has never been a one-way street where new algorithms eliminate old code: too free breaks down levels, too invincible discourages players, too expensive drags down the lab. The highest intelligence in gaming has never been about training Einstein on a graphics card, but being just smart enough to control boundaries—when you hold a controller and think there's a temperamental real opponent sitting across from you, this skill works.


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
