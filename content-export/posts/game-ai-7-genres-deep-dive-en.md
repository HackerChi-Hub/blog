---
title: "Is Old Ring really snooping on controllers? 7 major game categories AI core code fully disassembled"
slug: game-ai-7-genres-deep-dive-en
status: published
lang: en
translation_of: game-ai-7-genres-deep-dive
translation_source: machine
source_sha256: 370762419dd31af1
date: 2026-12-19
updated: 2026-12-29
summary: "From Pac-Man's four arithmetic formulas, DOOM and Half-Life open-source C source code, OpenAI Five team spirit parameters, to the truth behind old man's loop commands and the hybrid brain of on-device small models, it uncovers seven major game categories of AI in one go."
categories:
  - Tech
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
> From the four arithmetic formulas of Pac-Man in 1980, the DOOM monster infighting C source code in 1993, the OpenAI Five team spirit switch, to Black Myth dynamic combos and on-device small model hybrid brains—all at once, you can see how the "brains" in seven types of games are actually calculated.
> HyphenTech · Underlying Principles and Source Code Breakdown · 2026-12-29

　　CS2's expert computer shot a headshot through thick smoke, Dota 2's AI team with five players shut down the world champion team, Cao Cao's sudden cavalry cutting off your supply lines in "Romance of the Three Kingdoms XIV," and the Tiger Vanguard in "Black Myth: Wukong" stabbed you in the face with millisecond-level stab just as you raised your hand to drink gourd wine; In recent years, even the roadside uncle in the open-world martial arts novel "Yan Yun Sixteen Sounds" can freely argue with you on the street and be convinced by your verbal sparring.

　　Players usually call these opponents and teammates "game AI." But if you lay out over forty years of source code, GDC presentations, and top journal papers on the table, they are not the same algorithm at all—shooting, real-time strategy, MOBA, grand strategy, card games, action bosses, and large model NPCs. **Each type of game presents completely different exam questions, time spent, and psychological experiences, and the "brains" they develop are worlds apart. **

> [!tip] First, grasp a main engineering thread that runs through the entire text
> The test for academic competitive AI is "not computationally able to beat humans," while commercial game AI must operate within a 16.6-millisecond single-frame budget (60fps) or a few seconds of waiting rounds, balancing "fast calculation, comprehension, control, and fair losing." Some rely on dozens of lines of C language for recursion, some draw potential heat maps for the entire image, some simulate thousands of parallel universes per second in the background, and some don't even write code at all, relying on a single radio call to make your brain fill in the illusion of high intelligence.

## 1. Pac-Man and FPS Tactical Shooting: From Zero Thinking Formulas, C Source Code Infighting, to Physical Muscle

　　Before talking about 3D gunfights, we must first use 1980's Pac-Man as a baseline. Many people have played half their lives thinking the four ghosts in the maze are randomly wandering or that some kind of path-finding algorithm is hidden behind them. On the contrary, designer Toru Iwatani didn't write a single line of "thought code" on the shabby arcade chip back then. He only nailed a target tile to each ghost—at every intersection, the ghost couldn't turn back, only counting the straight-line distance from the few exits to the target slot, and chose the shortest one to turn in:

- **Blinky**: Stares directly at the square right under Pac-Man's feet, chasing him like a close-knit mad dog; In the first level, when there are fewer than 20 beans, he accelerates and applies pressure.
- **Pinky**: Always aim for the position **4 squares** directly in front of Pac-Man, specifically to take a shortcut and block your retreat.
- **Inky (Blue Devil)**: The most insidious—take the two squares in front of Pac-Man as the midpoint, then draw a symmetrical line from the red ghost's coordinates to double as the target square. As soon as the red ghost approaches, the blue ghost will automatically flank and encircle from the other end.
- **Clyde**: Chasing you from 8 blocks away, once within **8 blocks**, immediately turns back to the hometown in the lower left corner, creating the illusion of "timid and hesitant."

![Arcade Origin | 1980 Pac-Man arcade live shot: zero-line thinking code, all relying on four target lattice formulas to perform the encirclement](https://hyphentech.top/obsidian-assets/game-ai-7-genres-deep-dive/image-pacman-1980-faeb02dc01.jpg)

　　Stack another global spread/chase breathing timer—the first level strictly follows the rhythm of "spread 7 seconds→ chase 20 seconds→ spread out 7 seconds→ chase 20 seconds→ spread out 5 seconds→ chase 20 seconds→ spread out 5 seconds→ permanent chase." Just four elementary school geometry formulas and zero search codes were performed in 1980 to create the chilling Four Ghosts Alliance that sent chills down players' spines.

### 1993 DOOM and 1998 Half-Life: Senses and Squad Contracts in open-source C/C++ code

　　Once you step into first-person shooter (FPS), the 2D tiles instantly become invalid. The 3D levels feature high platforms, walls, corners, and cover; enemies must first grow ears, eyes, and legs.

　　Open id Software's open-source 1993 [DOOM source code repository](https://github.com/id-Software/DOOM/blob/master/linuxdoom-1.10/p_enemy.c#L106-L147), monsters "hear gunfire" without any physical acoustic simulation, just dozens of lines of extremely straightforward recursive functions `P_RecursiveSound` in `p_enemy.c`: When you pull the trigger, gunfire floods into adjacent map sectors like a flood, cutting off when it hits a closed door, and stopping after passing through two consecutive `ML_SOUNDBLOCK` soundproof lines; Any room flooded by floods wakes up the monsters crouching inside. And monsters only scan the front **180 degrees**; if you press close to the wall and circle their backs, it really can't see.

![Open source ironclad evidence | 1993 DOOM p_inter.c real C source code: rewriting target pointer triggers infighting among monsters](https://hyphentech.top/obsidian-assets/game-ai-7-genres-deep-dive/image-doom-code-e1de9303c6.png)

　　The most stunning Easter eggs in DOOM source code are hidden [p_inter.c lines 886–917](https://github.com/id-Software/DOOM/blob/master/linuxdoom-1.10/p_inter.c#L886-L917) Injury handling function `P_DamageMobj` Li: The programmer wrote a minimalist rule—if a monster gets beaten and the aggro counter drops to zero, it points to its enemy `target->target` Rewrite it to the one who just hurt herself `source` , regardless of whether the attacker is the player or another monster. So during battle, whenever the imp's fireball hits Hellboy, the two monsters immediately switch guns and fight, creating the most classic "Monster Infighting" in game history.

```cpp
// 1) id-Software/DOOM/linuxdoom-1.10/p_inter.c (L898-L907)
if ((!target->threshold || target->type == MT_VILE)
    && source && source != target && source->type != MT_VILE) {
    // 只要不是同归于尽或受保护恶魔，谁打疼我就把仇恨指针改成谁
    target->target = source;
    target->threshold = BASETHRESHOLD; // 锁定仇恨 100 ticks
}

// 2) ValveSoftware/halflife/dlls/hgrunt.cpp (L530-L539)
if (InSquad()) {
    if (SquadMemberInRange(vecTarget, 256)) {
        // crap, I might blow my own guy up. Don't throw a grenade.
        m_flNextGrenadeCheck = gpGlobals->time + 1;
        m_fThrowGrenade = FALSE;
    }
}
```

DOOM (1993) Monster Infighting and Half-Life (1998) Squad Friendly Damage Prevention Core Source Code Intensive Reading

　　By 1998's Half-Life, Marine soldiers at Black Mountain base made players worldwide suspect a real squad was sitting on the other side for the first time. Opening Valve's public source code [Half-Life SDK](https://github.com/ValveSoftware/halflife/blob/master/dlls/hgrunt.cpp#L503-L549), soldiers had a "Schedule" in their minds lined up by crisis level: grenades dropped at their feet had the highest priority, shouting swear before rushing cover; When new enemies were spotted, they called [squadmonster.cpp's SquadMakeEnemy](https://github.com/ValveSoftware/halflife/blob/master/dlls/squadmonster.cpp#L239-L276) instantly causing the whole team to share aggro, with the captain firing to suppress and the flanks to fight for firing positions.

　　Before throwing grenades, it scans the landing radius of **256 units** to see if there are any comrades; if there are, cancel on the spot—the programmer left that classic annotation beside him: `// crap, I might blow my own guy up` (Oh no, I might blow up my own people).

![Squad Friendly Damage Prevention | 1998 Half-Life hgrunt.cpp Source Code: Drop Point 256 Destroy Spoilers if there are teammates in the unit](https://hyphentech.top/obsidian-assets/game-ai-7-genres-deep-dive/image-hl-grenade-281c6185e2.png)

### CS2 navigation grid, F.E.A.R. motion planning, and ARC Raiders physical muscles

　　With modern tactical shooters, CS:GO and CS2 have completely switched to industrial-grade standard components: **NavMesh + Behavior Tree**. Level designers first cut the 3D map floor into thousands of convex polygonal grids, with each tile fixed on attributes: whether you can move, whether to crouch and jump, whether to set up sniper positions or cover points. The behavior tree acts like a top-down decision funnel: whether you have enough time to unpack, whether to hold fire when low on health or to fight head-on, how to navigate minefields—the entire logic diagram is clear and controllable, making it easy for planners to adjust parameters at any time.

![Modern Tactical Shooting | CS2 Convex Polygon Navigation Grid and Behavior Tree Hierarchical Decision-Making: The Challenge Is Making the Computer Look Like a Human](https://hyphentech.top/obsidian-assets/game-ai-7-genres-deep-dive/image-cs2-nav-38e6e6a3bc.jpg)

　　Many players think CS2 expert computers have gotten smarter, but the truth is the opposite: **For machines, 0 milliseconds to pass through a cigarette lock only requires three lines of vector subtraction, and the real effort to write code is all about "how to make it reasonably dumb like a real person." **Simple bots and expert bots mostly share the same tactical framework at their core. What truly sets the difficulty gradient apart are the manually injected visual reaction delay, first firing sight shake, and the maximum speed of the angle.

　　The traditional FPS was elevated to legendary status by 2005's "F.E.A.R.". Lead editor Jeff Orkin caused a sensation in the industry the following year [GDC 2006 Classic Paper: "Three States and a Plan"](https://alumni.media.mit.edu/~jorkin/gdc2006_orkin_jeff_fear.pdf) He directly revealed his trump card: the soldier's finite state machine was reduced to only **3 underlying states** — Goto, Animate, and UseSmartObject.

　　So how did soldiers flip conference tables as cover, smash glass to flank through windows, throw grenades to force you to move, and how did they come to appear? It's all thanks to **Goal-Directed Action Planning (GOAP)**.

![Planning Legend | 2005 Extreme Panic F.E.A.R. uses 3 states combined with A* reverse reversal GOAP tactical chain](https://hyphentech.top/obsidian-assets/game-ai-7-genres-deep-dive/image-fear-goap-3fc743a9bf.jpg)

　　GOAP breaks down each tactical action into "prerequisites" and "execution effects": the prerequisite for firing is that there are bullets in the gun; reloading means the gun has bullets, and flipping tables can switch to cover status. As long as soldiers are given an ultimate goal of "eliminate the enemy," AI immediately uses the **reverse A* algorithm** to push backward in the action space, instantly assembling a whole tactical chain that fits the terrain in front of you—no need for planning to write the script in advance.

　　The most impressive revelation is hidden on page **15** of the paper: when the squad is beaten down to just one lone wolf, soldiers exclaim over the radio, "I need reinforcements!" ”. Orkin laughed and admitted in his speech that the **team never wrote a reinforcement system from start to finish**—after all, players pushing forward along the corridor would encounter the next group of defenders, and upon hearing that cry for help, the human brain automatically imagined, "The enemy really has called for reinforcements." Intelligence in shooting games relies half on search and planning, and half on calling out intentions to create psychological resonance.

　　The popular shooter new title ARC Raiders, set for 2025 to 2026, has already pushed FPS AI to the physical muscle level. The development team Embark tossed a multi-legged mechanical spider with a jointed servo motor directly into the physics engine, using **reinforcement learning** to practice walking from scratch—stepping forward as a positive reward, falling to the ground deducting points, and layering imitation learning to make gait natural.

　　On the battlefield, if you break one leg with a rifle bullet, the artist doesn't need to create dozens of "three-legged limping" keyframe animations in advance. The neural network recalculates the center of gravity and remaining joint moments in real time in each frame, limping and dragging the body toward you. **The upper layer of behavioral trees governs tactical routes, the lower layer of neural networks manage physical muscles—this is the clear dividing line for the new generation of shooting AI. **

## 2. RTS and MOBA: From Map Cheating and Multi-Agent Leagues to 'Scoring Control and Practice Partners'

　　Zooming the camera from the gun barrel to several hundred meters above the ground, entering real-time strategy (RTS) games like StarCraft 2 and Age of Empires 4, the difficulty instantly skyrockets. The computer must simultaneously manage dozens of mining farmers, a dozen production buildings, and hundreds of units within a second, with three dead mountains looming overhead: **The fog of war across the map** (unable to see what technology opponents are holding at home), **massive parallel operation space**, and extremely long **delay feedback** — mining two fewer rounds at the first 2 minutes often only collapses when the main team fights lose two tanks at 12 minutes.

　　Traditional commercial RTS native bots are basically built around "layered scripts + economic distributors": the lowest layer is a recipe-like starting build chart (minutes and seconds to farm barracks, promotion to tier two), and the middle tier allocates resources based on simple thresholds (more mines, more troops, more energy climbing technology). But anyone who has played old-fashioned "crazy/cheat level" computers knows this: you just send a farmer out to scout, and the enemy has just cut in a counter unit waiting for you at the intersection. Handcrafted scripts rarely guess human psychology in the fog of war, so high-difficulty RTS PCs often have to rely on resource gathering multipliers or covertly opening full maps to cover the area.

![RTS League Breaks Through | AlphaStar locks down human perspective and hand speed limits, reaching the European server master with the Bug Hunter League](https://hyphentech.top/obsidian-assets/game-ai-7-genres-deep-dive/image-rts-alphastar-180b9e1360.jpg)

　　The one that truly broke through the century-old RTS wall was DeepMind's StarCraft 2 agent, **AlphaStar** ([Nature 2019 paper](https://www.nature.com/articles/s41586-019-1724-z) and [DeepMind's official technical blog](https://deepmind.google/discover/blog/alphastar-grandmaster-level-in-starcraft-ii-using-multi-agent-reinforcement-learning/)). DeepMind completely abandoned handwritten opening charts and made two extremely aggressive moves: first, use massive human expert footage for supervised imitation learning, allowing neural networks to quickly grasp basic mining, formation, and reconnaissance rhythms; the second step was the winning move—**League Training** within multi-agent organizations.

　　If only one AI fights left and right, it will quickly fall into a dead end, instantly snatching humans who change tactics. Therefore, besides the main players, DeepMind has specially trained a group of "Exploiters" in the league, with the sole reward being to target the main players' weaknesses and force them to fix all weaknesses.

　　At the end of 2018, in a closed-door tournament, AlphaStar defeated professional players TLO and MaNa twice in a row **5:0**; Early prototypes were criticized for viewing full images and instant speed superhumans, but in October 2019, when the official version of Nature was released, it immediately locked the limits of human perspective and hand speed, anonymously admitted to the European server ladder master, with over **99.8%** active players. Even so, today, commercial blockbusters like Age of Empires IV still prefer behavior trees combined with dynamic opening libraries: balancing patch frequency changes and ensuring players run smoothly and lightly on their local CPU.

### Dota 2 Team Spirit Switch and Honor of Kings' "Absolute Insight": Why Do Players Learn to "Manage Points" After Winning a Championship?

　　RTS is a brain commanding thousands of troops. In 5v5 MOBAs like Dota 2, League of Legends, and Honor of Kings, the challenge immediately becomes **How can five independent brains coordinate seamlessly without speaking**. Ten players, hundreds of mutually countering skills, forty minutes of long matches pushing towers, controlling dragons, and buying live to entangle together.

　　In the early days, MOBA bots were often mocked by players as "cash machines," charging towers with low health and only lining up mid to get killed; Riot Company even shared a redesign in the League of Legends developer log: cutting out the solo death script and switching to a modular behavior tree paired with global tactical controller—combat, retreat, jungle farming, and recall for items each form their own roles. The new bot that actually runs on servers already knows how to coordinate with junglers, support side lanes, and group control Baron.

![Five-Brain Collaboration Switch | OpenAI Five Team Spirit Hyper Parameter τ: 0.3 for basic skills in the early stage, later to 1.0](https://hyphentech.top/obsidian-assets/game-ai-7-genres-deep-dive/image-moba-teamspirit-470b27f3f6.jpg)

　　The historic moment that made the entire esports world gasp was on **April 13, 2019**: OpenAI Five swept the Dota 2 world champion OG with a **2:0** score.

　　Open it [OpenAI Five Full Paper (arXiv:1912.06680)](https://arxiv.org/abs/1912.06680) , model parameters exceed **150 million**, with a span of 10 months and a cumulative training span of **180 days**. But its most impressive design is not the computing power stack, but a sliding hyperparameter called **Team Spirit (denoted τ)**.

　　In the world of reinforcement learning, how the reward function is cut determines the AI's personality. If only kills and finishing blows are awarded, the five AIs instantly become orphan teammates, stealing all the economy and selling supports. OpenAI has τ dynamically slide between **0 and 1**: 0 represents complete selfishness and only recognizes personal gains, 1 means the team's earnings are split evenly among five people.

　　In the early stages of training, they kept τ low (like 0.3), forcing the five champions to practice solid laning last-hits, skill dodging, and low-health survival basics; Later, they maxed out τ to 1.0, and the five neural networks instantly developed an astonishing team spirit—supports actively gave way to farm gold for the big boss, took turns taking damage in team fights to protect cores, and pushed counterattacks at low health limits to the limit. All these were learned from tens of thousands of matches, without writing a single human tactical lesson. In the subsequent global challenge, OpenAI Five achieved a **99.4%** win rate in over 7,000 ** matches, but the boundaries were still clear: out of more than 110 champions in the game, it only supported **17** and disabled summons and clone mechanics.

　　Domestically, Tencent AI Lab and TiMi's "Absolute Wisdom" have filled gaps: in 2019, they beat multiple KPL pro players in 1v1, defeated elite pro teams 5v5 in August, and [NeurIPS 2020 paper (arXiv:2011.12692)](https://arxiv.org/abs/2011.12692) used courses for self-play and strategy distillation to open up all hero pools and pre-match BPs. After winning the world championship, the industry actually calmed down—after work, no one wants to be crushed by machines with a 99.4% win rate.

　　Just like Sony [Nature 2022《GT Sophy》](https://www.nature.com/articles/s41586-021-04357-7) Just like 45,000 hours of training specifically include "track etiquette and sportsmanship" as rewards, the most valuable skill of the reinforcement learning AI in today's "Honor of Kings" practice arena is **score control**: after developing a master brain, it uses downsampling and deliberately leaving flaws to break through to different Kings ranks. The real threshold for competitive AI is to accompany you in a well-matched match.

## 3. Grand Strategy 4X and Hidden Card Cards: Influence Heatmap, Utility Curve, and Hundreds of Parallel Universes

　　Cut into the favorites of strategy enthusiasts—Romance of the Three Kingdoms XIV, Romance of the Three Kingdoms VIII Remake, and the 2025 release of Civilization VII. Unfolding a large map covering dozens of factions, hundreds of cities, and tying together domestic affairs, diplomacy, tech trees, and supply routes, you can't calculate everything like in Go, nor play hundreds of millions of self-games like MOBA (each game can last over ten hours), and you must ensure that within seconds after the player clicks "next turn," it's their turn. Within an extremely demanding calculation time budget, Grand Strategy AI relies on two extremely elegant mathematical tools.

![Grand Strategy Heatmap | Influence map overlays positive and negative values of allies and enemies, marking defensive gaps and supply shortages in real time](https://hyphentech.top/obsidian-assets/game-ai-7-genres-deep-dive/image-slg-influence-d23dd806b3.jpg)

　　**The first tool is called the Influence Map. **Programmers lay out the entire vast territory into a dense grid, with every city and every field corps acting like a radiation source, radiating "potential energy" outward based on distance. Positive values stacked on allies, negative values on enemies, and the entire map was summarized frame by frame. A newly updated strategic heatmap immediately appeared before the computer: the deep red high positive zone was the enemy's heavily armed iron barrel, the deep blue high negative zone was the enemy's main meat grinder, and the light band at the red-blue boundary with weak potential energy was the weakest defensive gap.

　　In Romance of the Three Kingdoms XIV, the "smudges" and "light cavalry cut off supplies" that countless players complain about, the computer doesn't need to read through "The Art of War" at all. Instead, it follows the influence gradient to find the enemy's supply slots with the lowest potential and momentum, then sends a mobile squad to stab them diagonally in, and your frontline army will immediately run out of supplies and collapse.

![Tu Gezi Cut-off of Grains | Romance of the Three Kingdoms 14 Big Map Practice: Tyranny, Kingly Way, and Etiquette Behind Different Utility Weight Curves](https://hyphentech.top/obsidian-assets/game-ai-7-genres-deep-dive/image-rotk14-map-ab954f5085.jpg)

　　**The second tool is called Utility Scoring (Utility AI). **This idea first shone in Will Wright's The Sims in 2000: the Sim Guy's mind is actually pretty empty, relying on the fridge, bed, and pinball machine in the room constantly broadcasting "How much hunger, energy, and entertainment I can restore." The Guy combines eight diminishing demand slots with time to create a weighted addition, picking the highest-scoring furniture to go over and use—cleverly hidden within environmental objects. Moved into the mind of the grand strategy monarch, attacking, building cities, farming, forming alliances, ceding territory, and seeking peace all become real-time scoring options; In Romance of the Three Kingdoms XIV, Cao Cao's "dominance," Liu Bei's "kingly way," and conservative forces' "ritual and morality" are essentially three sets of scoring weight curves with different slopes—the domineering curve gives high scores to offense and surpasses the entire army; the ritual curve always tops the main road and repairs arrow towers.

　　In recent years, "Romance of the Three Kingdoms 8 Remake" has reworked the tactical scoring for the hexagonal battlefield. Defenders no longer foolishly rush out to die; instead, they rely on arrow towers for support and actively avoid fire and poison blocks; "Civilization 7" simply turned "influence" into a cross-era diplomatic hard currency. Of course, the limitations are also stark: when facing cross-sea landings, multi-line containment, or hundred-turn diplomatic backattacks, local weighting and scoring struggle to consider the big picture. Therefore, in the most difficult "God-level Civilization" or "Super Three Kingdoms" games, the computer still feels a lot of pressure and still rely on the initial bonus of troops and resource multipliers—this is not because programmers are lazy; within just a few seconds of turns, the influence map and utility curve remain the safest compromise.

### Cards and Incomplete Information Game: From Millisecond-Level Clone Valuation to IS-MCTS Information Set Search

　　In grand strategy, most cards are the big picture. Once you enter card battles like Hearthstone or Slayer Spire, the three hard hurdles instantly stack up: **Information Hiding** (you can't see the opponent's trump cards or guess the secrets hanging overhead), **Strong randomness** (what card to draw next, who you randomly hit three times in the face differently), plus **Explosive Turn-to-Play Order**—7 cards in hand, 5 monsters on the field, 10 mana crystals in hand. Whether you add attack or clear first, draw cards first or hit faces first, legal combinations easily break 10,000.

![Mist Game Solving | Information Set Monte Carlo Tree Search IS-MCTS: Guessing 100 sets of hidden cards based on probability to find the expected optimal solution](https://hyphentech.top/obsidian-assets/game-ai-7-genres-deep-dive/image-card-ismcts-127b54415c.jpg)

　　Blizzard's former chief AI engineer Brian Schwab dismantled the foundation of the official Hearthstone innkeeper and the Adventure mode bot in his GDC speech. The server's requirements are just two words: speed and saving—the server must handle thousands of bot battles simultaneously at the same second, and players will never have to wait ten seconds each turn.

　　So Blizzard didn't use a heavy game tree at all, but instead wrote an extremely lightweight **"memory table clone + heuristic valuation function"**: when it was the computer's turn, it first copied a copy of the current table in memory without side effects, quickly listed legal combos, then used a manually tuned scoring formula to evaluate the final board—which could directly kill and give infinite points. Next, it was weighted by minions size, taunt face protection, hand size, and board clearance gain, and played in milliseconds with the highest score sequence. This playstyle was extremely fast and CPU-efficient, with obvious weaknesses: after almost two or three rounds, complex mysteries and cross-turn OTK combos easily got confused by players.

　　How do academia and advanced competitive card AI break through this wall of fog? An incomplete evolution of Monte Carlo tree search—**IS-MCTS (Information Collection Monte Carlo Tree Search)**. Its intuition is exactly like that of a human card master: since you can't see your opponent's hole cards, it randomly 'guesses' **100 possible cards** into a parallel universe based on their class and played records; For each guess, it fast-forwards thousands of moves in memory, using the `UCT` formula to dynamically balance 'digging deep into current high-win moves' and 'testing for unpredictable moves.' Then, layering a layer of neural networks, the referee glances at the table to estimate the winning rate, ultimately selecting the step with the highest average expected win rate among all unknown hands.

　　From roguelike builds like "Killing the Spire" to auto chess positioning games, the core is state abstraction, heuristic pruning, and random simulation—card AI isn't about predicting a dead end, but about grasping the most stable mathematical move amid layers of fog.

## 4. Action Bosses and Stealth Horror Directors: Command-reading mystery, dual-brain magic, and runaway towns

　　The first five categories all competed for "accurate calculations," but once players moved into action Souls, stealth horror, and open world, players' demands completely shifted—no one wanted to play chess against a cold math machine; what we wanted was the pressure of a knife licking blood, sweaty breathing rhythms, and a city-wide scent of living people.

　　First, let's solve the long-debated top mystery among action players: **Did the Godskin Apostles and Crucible Knights in Elden Ring actually secretly read your controller keys? **As soon as you press the Blood Potion, the opponent almost instantly throws a black flame or spear stab into your face—bizarre as if cheating. Data mining expert Zullie the Witch opened the game package and revealed a crisp truth: **The boss doesn't read your controller input at all; it reads the "Animation Flag" hanging on the character. **

![Read Command Mystery Truth | Elden Ring Boss Does Not Read Controllers, Scans Every Frame to Trigger DrinkFlag Animation Tags to Trigger Thrusts](https://hyphentech.top/obsidian-assets/game-ai-7-genres-deep-dive/image-er-anim-flag-61ef2d564b.jpg)

　　On the first frame of your potion button, before your character even touches the health bottle at their waist or the health bar takes dozens of frames to recover, the system has already marked the character's state machine with a `DrinkFlag` mark; The boss's behavior tree polls the list of markers in the field of view every frame, and upon scanning the second frame, it immediately triggers a ranged punishment skill—even if you cast a regular spell with your back to it, as long as the animation applies the spell mark, it still dodges sideways in place. The reverse verification is also very exciting: invisibility spells like "Night Comet" that deliberately leave the standard spell mark unapplied, the boss will suddenly take the full burst as if blind.

![Action Derivative Power | Black Myth: Wukong boss dynamic combo derivative: Grab early roll to slow strike, retreat and close the distance](https://hyphentech.top/obsidian-assets/game-ai-7-genres-deep-dive/image-wukong-boss-a6a774fc4d.jpg)

　　The same action engineering skills were also refined to perfection in the domestic AAA blockbuster "Black Myth: Wukong." Among the more than 100 bosses and demon kings in the entire game, why do Tiger Vanguard and Yang Jian fight with cunning and true martial arts tactics? It relies on the **Fine Behavior Tree + Dynamic Combo Branching**.

　　The moment the boss swings its first strike, the script measures the distance to it in real time, whether you are charging a chopping staff or a standing staff, and even catches you if you panic and press a roll in advance—if it grabs you early roll, it immediately switches the next strike into a slow blade to catch your roll and then rolls; When it sees you pull back to get ready to take a gourd, it immediately derives a high-dash displacement skill to close the distance. It doesn't need any neural networks to understand martial arts; it just needs to write all the most common human players' conditioned reflexes into dynamic derivative branches, instantly maximizing the sense of pressure of "every move being seen through."

### Left 4 Dead AI director, alien brains decoupling, and The "drug trafficker's tragedy" in The Elder Scrolls IV

　　Now look at stealth and horror games, how to turn the suffocating feeling of being hunted into a work of art. In 1998's "Thief: Dark Project," the guard's "see" was changed for the first time from a stiff 0/1 switch to a continuous floating-point scale from 0.0 to 1.0, with overhead light brightness, moving sounds, and distance increasing alertness step by step; By 2008's "Left 4 Dead," Valve engineer Michael Booth, on page 81 of the [GDC 2009 paper](https://steamcdn-a.akamaihd.net/apps/valve/2009/ai_systems_of_l4d_mike_booth.pdf), simply extracted "intelligence" from a single zombie's brain and hovered over the entire map as the **AI Director**.

　　The director constantly calculates the "emotional tension value" for the four survivors: when injured, downed, or in close combat, the stats skyrocket; when disengaged and moving, the numbers slowly drop; The system uses the highest values of the four members as the standard, strictly following the four-phase breathing curve of "Pressure Accumulation Zombie Tide→ Maintaining high pressure after crossing the line for **3 to 5 seconds** → forcibly removing special effects to make you pant and lick the pack, → Pressure Recharge" dynamically placing monsters and first aid kits, so you can never get bored playing the same map a hundred times. The 2024-2025 hit "Bad Boy 2" even turned the "director" into performance art: the battlefield is filled with scripts for Zerg and robot encirclement reinforcements, while behind the scenes sits a human gaming master named Joel, manually pressuring and releasing the global players' front lines.

　　The textbook pinnacle of horror AI was 2014's Alien: Quarantine—if you feed the player's coordinates directly to the Alien, that's disgusting cheating; if you don't give them at all, you can't find anyone on the ship. So the developers installed **two hidden brains** on the alien: the all-knowing "director brain" in the background always knows which locker you're hiding in, but is strictly forbidden to kill directly, only watching the threat meter to lure the alien to a nearby corridor or recall the ventilation duct; The "alien brain" patrolling the front desk can't get coordinates at all, so it can only rely on real audio and sound to search the behavior tree of over a hundred nodes** on its own, locking most branches at the start—only after repeatedly hiding in lockers to escape does the game quietly unlock the node for "violent hacking." You might be so scared you that you might think the aliens have truly evolved, but in reality, it's a psychological magic trick that weighs fairness down to the finest margin.

　　So what if you spread all the intricate rules across an open-world town? In 2006, Radiant AI in The Elder Scrolls IV ran a completely unleashed experiment: equipping all town NPCs with 24-hour real hunger, shopping, and social needs. During internal testing, NPCs addicted to Skuma, out of pocket, killed the drug dealer responsible for the main quest — when players arrived at the assassination mission, the target was already dead on the ground. The overly free AI would tear carefully crafted scripts apart, forcing the team to urgently reinforce NPCs before release.

　　It wasn't until Red Dead Redemption 2 and the 2025 hit Heaven: Rescue 2 that the traditional rule-based ecosystem truly reached its peak: Heaven: Rescue 2 doesn't use cloud-based large models at all. Every medieval villager has a clockwise schedule, combined with crime witness reasoning and a ripple effect of local reputation—if you sneak in at night and steal something, someone will catch your back, and the next day the sheriff and all the village vendors will instantly change their expressions and prices, weaving an incredibly authentic human life through airtight rules.

## 5. Large Models and On-Device Small Models NPCs: Stanford Town, Hybrid Brain, and Four Real-World Thresholds

　　No matter how tightly woven the rules weave, traditional open worlds still have an insurmountable deadlock: when you step forward and talk to NPCs, only the three options the developers wrote in advance always pop up at the bottom of the screen. The 2023 Stanford team published the [Generative Agents paper (arXiv:2304.03442)](https://arxiv.org/abs/2304.03442), kicking open this door tightly shut for forty years.

![Generative memory flow | Original paper image from Stanford 25-person town: Valentine's Day party ideas spontaneously spread in the first two days 13 people](https://hyphentech.top/obsidian-assets/game-ai-7-genres-deep-dive/image-stanford-town-ca67999fcf.png)

　　The researchers placed **25** pixelated residents driven by large language models into the town of Smallville, with only three core components in their minds: **memory stream** (a journal of daily observations written in plain language, scored comprehensively by refreshness, importance, and relevance during retrieval), **regular reflection** (distilling scattered experiences into higher-level life insights), and **dynamic programming** (breaking down into daily hourly action schedules). At the start of the experiment, the researchers put only one sentence into the head of the café proprietress Isabella: "You want to throw a Valentine's Day party." "Zero script intervention throughout."

　　Two days later, the number of residents who knew about the party had spread from one person to 13 people (52%)**, and those who knew Sam was running for mayor also rose from 1 to 8 people**; By 5 p.m. on the day of the party, 5 residents had indeed entered the café on time, and some even casually invited their crushes. That same year, NVIDIA and Caltech launched the Minecraft agent [Voyager (arXiv:2305.16291)](https://arxiv.org/abs/2305.16291) further, allowing large models to write learned survival actions into reusable JavaScript code stored in a growing skill library, unlocking the tech tree with zero-parameter fine-tuning up to **15.3 times** compared to traditional baselines.

　　The fastest way to bring large model NPCs into million-user online commercial combat is precisely domestic online games. "Justice Online Mobile" launched intelligent NPCs in 2023, and the "Frozen Festival" argued with you based on martial arts character designs. Before the public beta, the official team even issued an extremely candid announcement: "NPCs occasionally ignoring you during the evening rush hour are not just cold settings, it's the backend large model's reasoning and computing power queuing up." On the other side, "Yan Yun Sixteen Voices" took a self-developed localized custom route, with development logs openly stating they tested overseas closed-source models but gave up due to incompatibility with ancient-style Chinese contexts and high billing fees; Now, in the Yan Yun Jianghu, players can truly persuade roadside NPCs by reasoning, making tough threats, or even using quotes.

![Hybrid Brain Watershed | NVIDIA ACE Stuffs on-device small models into local graphics cards, coordinating intent and executed by behavior trees](https://hyphentech.top/obsidian-assets/game-ai-7-genres-deep-dive/image-nvidia-ace-55a3a1b184.png)

　　Chatting and banter alone is far from enough; the real turning point from 2025 to 2026 will be the transition from "chatting" to "actually working." In January 2025, NVIDIA fully advanced [NVIDIA ACE](https://developer.nvidia.com/ace-for-games) to the stage of independent game characters at CES, switching to a **on-device small language model (SLM)** that runs directly on the player's local graphics card: PUBG's AI teammate Ally can understand tactical commands you call on your mic in real time, searching for supplies, reporting points, and coordinating with gun fighting; The new Sims game inZOI's Smart Zoi lives according to life goals and daily memories; In October of the same year, the AI retainer in "Justice Online Mobile" also upgraded its environmental senses, allowing users to enter dungeons and explore maps directly after understanding commands.

　　Once you see through their real architecture, no one uses pure large models to calculate positioning frame by frame—all are 'hybrid brains': upper-layer on-device small models understand human speech and break down high-level tactical intent, while millisecond-level navigation navigation, cover finding, and firing are still reliably backed by navigation grids and behavior trees honed over thirty years.

> [!warning] The real-world threshold that large model NPCs must overcome to scale up
> (1) Hallucinations and memory battle: In a Stanford paper, residents remember the details of the party but doubt whether the party exists; (2) Latency and reasoning costs: Cloud term-based billing can't handle the casual chats of millions of players; many pure AI narrative games have shut down and transitioned due to low cost and retention; (3) Gameplay disconnect: Once the novelty wears off, free dialogue is no longer tied to core combat strategies, and players quickly stop clicking on dialogue boxes; (4) Voice copyright red line: In 2025, the Screen Actors Guild of America (SAG-AFTRA) new agreement strictly requires written authorization and high commission to generate NPC lines in real time using actors' voiceprints.

## Panoramic comparison of AI for Categories 6 and 7 and authoritative original chain indexes for games

　　Laying out seven technical routes in one table makes the evolution of over forty years clear at a glance: game intelligence has never been a one-way street where new algorithms replace old code, but rather an engineering toolbox that is increasingly filled and each performs its role.

| Game categories | Core algorithm foundation | Real-time budgets and boundaries | Milestone masterpiece |
| --- | --- | --- | --- |
| Arcade / Early 3D | Target lattice formula + sector recursive flood + hatred pointer | Extremely low CPU overhead, zero search and encirclement | Pac-Man / DOOM |
| Tactical shooting FPS | Priority schedule + NavMesh + behavior tree + GOAP + physical RL | Single frame 16.6ms; Artificially adding delay "makes it dumber" | Half-Life / CS2 / F.E.A.R. / ARC Raiders |
| Real-time strategy RTS | Business: Behavior tree + starting library; Academic: Imitation + League RL | Fog of War + delayed returns + patch maintenance | StarCraft 2 / Age of Empires 4 |
| MOBA 5v5 | Modular behavior tree master / Team Spirit τ reinforcement learning | From a crushing 99.4% to "reduced sampling and score control" | Dota 2 / Honor of Kings · Absolute Enlightenment / LoL |
| Grand strategy and 4X | Impact heatmap + utility scoring curve Utility AI | Wait for a few seconds; Struggle to manage a hundred rounds across the sea | Romance of the Three Kingdoms 14 / Romance of the Three Kingdoms 8 Remake / Civilization 7 |
| Card and Hidden Card Competition | Memory cloning heuristic / IS-MCTS + neuroadjudicator | Thousands of millisecond concurrency; Withstands concealment and randomness | Hearthstone / Slay Spire / Golden Spatula |
| Action and directing ecology | Animation marker + combo derivatives + emotional director + dual brains | Strictly uphold fairness and the main safety red line | Elden Ring / Dark Myth / Left 4 / Alien |
| A new generation of intelligent NPCs | End-side small model SLM (intent) + behavior tree (execution) | Balancing illusions, on-device video memory, and voice acting copyrights | Stanford Town / Justice Online / Yan Yun / PUBG Ally |

| Authoritative Originals / Papers / Open Source Repository | Key technical contributions | Official direct access to the original chain |
| --- | --- | --- |
| DOOM (1993) open source code | p_enemy.c Recursive Sound Listening, p_inter.c Monster Infighting | [DOOM Warehouse](https://github.com/id-Software/DOOM) |
| Half-Life SDK (1998) | hgrunt.cpp 256 units of bomb defense teammates share aggro with the squad | [Half-Life SDK](https://github.com/ValveSoftware/halflife) |
| F.E.A.R. GDC 2006 paper | 3 State Machine + GOAP + Page 15 Reinforcement Not Implemented | [GDC 2006 PDF](https://alumni.media.mit.edu/~jorkin/gdc2006_orkin_jeff_fear.pdf) |
| AlphaStar (Nature 2019) | Multi-agent league and bug hunter, with over 99.8% of players | [Nature Original Paper](https://www.nature.com/articles/s41586-019-1724-z) |
| OpenAI Five (arXiv:1912.06680) | 150 million parameters for self-game and Team Spirit τ switches | [OpenAI Five Paper](https://arxiv.org/abs/1912.06680) |
| Honor of Kings · Absolute Insight (NeurIPS 2020) | The course integrates self-strategy and strategy distillation to unlock the full hero pool | [Absolute Insight NeurIPS Paper](https://arxiv.org/abs/2011.12692) |
| GT Sophy (Nature 2022) | 45,000 hours of training coded track etiquette and sportsmanship | [GT Sophy Paper](https://www.nature.com/articles/s41586-021-04357-7) |
| Left 4 Dead GDC 2009 | Page 81 AI directs the emotional four-phase breathing curve | [Valve GDC Original File](https://steamcdn-a.akamaihd.net/apps/valve/2009/ai_systems_of_l4d_mike_booth.pdf) |
| Generative Agents (UIST 2023) | 25 People Town Memory Flow, Reflection Planning, and Party Communication | [Stanford Town Essay](https://arxiv.org/abs/2304.03442) |
| Minecraft Voyager (2023) | Executable JS code skill library, unlocking 15.3 times faster | [Voyager Paper](https://arxiv.org/abs/2305.16291) |
| NVIDIA ACE autonomous role | Terminal SLM deploys PUBG Ally and inZOI hybrid brains | [NVIDIA ACE](https://developer.nvidia.com/ace-for-games) |

　　Too much freedom will tear down the main storyline, too invincible will discourage players, too much computing power will crash the server. The highest level of game AI has never been forging an all-knowing and all-powerful Einstein on the graphics card, but being just smart enough, understanding intentions, and controlling boundaries—the moment you grip the controller or mouse, you truly feel like there's a temperamental, cunning opponent or partner sitting across from you, and that skill is mastered.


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
