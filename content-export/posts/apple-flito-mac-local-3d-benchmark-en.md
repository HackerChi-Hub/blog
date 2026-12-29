---
title: "Apple open-source FLiTo hands-on test: M5 Pro five-level wireframe autopsy and 4D skeletal relay"
slug: apple-flito-mac-local-3d-benchmark-en
status: published
lang: en
translation_of: apple-flito-mac-local-3d-benchmark
translation_source: machine
source_sha256: b54a3f3bea69b901
date: 2026-12-28
updated: 2026-12-29
summary: "The M5 Pro 64GB runs Apple FLiTo from Leapmotor and fixes macOS 27.3 double errors. After five rounds of 360° wireframe inspection with Blender 5.3.1, the ActionMeshV2 test generated a 4D skeleton model in 11.1 seconds."
categories:
  - Tech
tags:
  - AI
  - News
cover: "/obsidian-assets/apple-flito-mac-local-3d-benchmark-en/cover-en-3a97976a20.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
article_type: "article"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/apple-flito-mac-local-3d-benchmark/) is authoritative.

> [!abstract]
> Put Apple's open-source 3-second 3D model `FLiTo` into the M5 Pro 64GB real device from scratch: digging into `imeanflow.py` and `sdf_mesh.py` core source code, five levels Blender 5.3.1 360° physical and wireframe autopsy, then connecting the local mech to Meta `ActionMeshV2` Free ZeroGPU to complete 4D skeleton relay testing.
> HyphenTech · Apple M5 Pro 64GB × Blender 5.3.1 Tested · 2026-12-28

　　Throwing a flat photo into the cloud to turn it into a rotatable 3D model has been a significant subscription overhead for years: **Meshy Pro** and **Tripo Pro** both cost **$20/month** annually, **Hyper3D Rodin Creator** is more expensive at **$30/month**, and on average, each model costs `0.10` to `0.70 美元`. Repeatedly pulling cards to fix the back and test materials, the monthly quota quickly runs out.

　　In late December, Apple's AI research team threw out a highly tempting open-source bomb—**FLiTo** (ICLR 2027, paper `arXiv:2612.29504`). The paper revealed a bold number: on an NVIDIA B200 graphics card, it only requires **`0.2 秒`**, and even on Apple's own **M5 Max** laptop, single-step inference can turn a single image into a 3D asset for just **`3.2 秒`**. The official demo even allows it to connect to Claude, automatically assembling a full 3D room filled with furniture in just a few seconds.

　　In the same week, Meta also open-sourced the video-driven 4D dynamic generation model **ActionMeshV2** (`arXiv:2612.29558`), claiming to speed up long sequence 4D animations by **11 to 20 times** and completely curb the increasingly changing faces with movement.

　　Don't rush to cancel your cloud 3D subscription just yet. **The point cloud that appears in 3 seconds in the trailer can be viewed and whether you import it into Blender to see if it works on the back at 180°, whether there are tears or textures, are completely different matters. **I directly installed the Apple FLiTo on my **MacBook Pro M5 Pro 64GB (macOS 27.3)** and ran through Zero Run, leveling two unwritten Mac errors, preparing five sets of extreme test samples covering plush or mascot, vintage metal, transparent refractor, slim hollowed-out design, and dual graphics hardware. I imported all **Blender 5.3.1** for a 360° physical and wireframe autopsy—the result was quite exciting: the four-step retouched version actually sprouted **two red-and-white mechanical fists** out of thin air on the back of the vintage camera!

> [!tip] Real machine testing: let's lay out our core trump cards first
> 1. **Actual time split into two parts**: Official `3.2 秒` runs on the top-spec M5 Max and only counts as pure 3DGS point clouds; Local **M5 Pro 64GB** idle test 1-step 3DGS takes **`8.45–8.68 秒`** (4-step DMD is **`20.86–21.96 秒`**), resident memory is only about **`11 GB`** (16GB–24GB MacBook can fit); However, exporting Blender's editable `.glb` solid mesh is forced back to the CPU to run FlexiCubes, requiring **5⟧** extra `15.1–37.8 秒`**, and **no UV expansion or PBR mapping**.
> 2. **Five-level 360° autopsy conclusion**: Facing a 180° back view not visible in photos, the **4-step retouched version is not more stable than 1-step** (retro camera 1-step honestly adds leather back, 4-step actually grows red and white fists); Transparent glass cups collapse directly into opaque cement cylinders; But **hollow quadruped mecha 1-step uses only `8.68 秒` (532,000 sides) to cut off four suspended legs and zero double-sided ghosts**, delivering a legendary performance.
> 3. **4D Relay and Licensing Red Line**: Meta `ActionMeshV2` locally hardbound CUDA (`diso / gsplat`), Mac cannot run locally yet; But I reduced the local FLiTo mecha to `16,015` vertex access to the official free ZeroGPU, **`11.1 秒`** actually produced `2.3 MB`, 24fps with full skeleton dynamics `.glb`. Both model protocols are **non-commercial research only**.

## 1. Underlying Principle Analysis: Why does Apple forcibly push 188 seconds of 3D generation into 3 seconds?

　　Old-school 3D diffusion generation models—including Apple's previous 25-step teacher model **LiTo**—have a reasoning process like sculpting a clay sculpture in a pitch-black room: every time you cut off a small piece with a carving knife, you have to pause, step back two steps, and re-estimate direction, iterating back and forth for a full **25 steps** to converge from pure noise into a three-dimensional form. Computing power is extremely heavy; running one lap on the M5 Max consumes **`188 秒`**.

![Mechanism Comparison | Traditional 25-Step Bending Path vs. Apple FLiTo's Improved MeanFlow One-Step Direct](https://hyphentech.top/obsidian-assets/apple-flito-mac-local-3d-benchmark/image-meanflow-3d-ab4a36d86b.jpg)

　　FLiTo's core weapon for acceleration is the **Improved MeanFlow**. It doesn't save steps during inference, but integrates the instantaneous velocity fields at every point on the 25-step winding curve into an average sum velocity vector pointing directly to the endpoint during the training distillation phase; During local inference, the model no longer needs to fumble around and simply follows the straightened navigation line **1 step**, shattering the 3D Gauss submersible space into shape in one go.

![Source Code Demonstration | Apple imeanflow.py JVP Calculated Straightening Trajectory Achieves 70x Acceleration and 47% FID Reduction](https://hyphentech.top/obsidian-assets/apple-flito-mac-local-3d-benchmark/image-imeanflow-code-a4880f7892.jpg)

　　Opening Apple's official warehouse `apple-aiml-research/ml-flito` `src/lito/flow/imeanflow.py`, the core mathematical engine of the entire algorithm is actually condensed into just a few lines of code: using `jvp` (Jacobian vector product) to directly calculate the time bias `dudr` on the predicted velocity field, then aligning the average velocity with the instantaneous target field via `V = u - (t - r) * stopgrad(dudr)`. These few lines of concise gradient constraints increase the latent space generation speed by **`70 倍`**, while reducing the generation quality index FID by **`47%`** compared to the previous generation single-step model MDT-dist.

　　The other half of the keywords in the paper's title, **Image Supervision**, also contain Apple's engineering ingenuity. In the past, the biggest bottleneck for training high-quality single-image 3D models was the extreme scarcity of clean 3D mesh datasets, and the cost of annotation cleaning remained high.

　　FLiTo directly supervises multi-perspective differentiable rendering of 3D Gaussian sputtering (3DGS) in latent space, allowing the model to align the 2D multi-angle rendered image during training rather than rigidly relying on expensive 3D quadrilateral topology annotations. This approach explains all its dual natures demonstrated in actual tests: it pushes generation speed to the second level and achieves ultra-fast appearance contour restoration, but also guarantees its native best product is the `3DGS` color Gaussian point cloud, rather than the clean, low-modulo and PBR mapping that game art pipelines can directly feed into the engine.

## 2. Pitfalls from zero build, and the second delay hidden in the source code comments

　　No matter how impressive the paper score is, if it can't be installed on my own machine, it's just empty talk. I strictly followed the warehouse README on the **MacBook Pro M5 Pro 64GB (macOS 27.3)** and ran the official installation script `env/setup_mac.sh`, but before I even saw the interface, the terminal immediately hit two real errors that were never mentioned in the documentation:

![Real device troubleshooting | M5 Pro fixes macOS 27.3 matplotlib crashes and socksio proxy dependencies](https://hyphentech.top/obsidian-assets/apple-flito-mac-local-3d-benchmark/image-mac-fix-95ab83fc7f.jpg)

- **Pitfall #1: On macOS 27.3, `matplotlib` font scanning crashed instantly**. When the service started, `matplotlib/font_manager.py` called the system `system_profiler SPFontsDataType` to enumerate fonts, and when the new macOS returned nodes without the `_items` key, they immediately threw `KeyError: '_items'` crashes. Changed `d["_items"]` in the list deduction to `d.get("_items", []) if "path" in entry` for null protection, and the service was instantly revived.
- **Pitfall #2: In the global proxy environment, `httpx` missing `socksio` Weight download gets stuck**. As long as your terminal is running the `ALL_PROXY=socks5://...` proxy environment, `httpx` pulling the `flito_1step.ckpt` weight file from Hugging Face will directly report `ImportError: Using SOCKS proxy, but 'socksio' package is not installed`. In the pixi isolated environment, add a line `pixi run pip install socksio`, and the weight pull will be activated immediately.

　　After filling these two gaps, I immediately focused on the active monitor's memory usage—the result was quite pleasant: pure MLX driver `flito_1step` inference, the peak resident memory for the entire service suite was only about **`11 GB`** (idle resident about `1.3 GB`). This means you don't need to spend a fortune on a top-tier 128GB workstation; a regular Apple Silicon MacBook** with **16GB or 24GB unified memory** can run it comfortably locally.

![Time Comparison | 188 seconds teacher model, 3.2 seconds M5 Max vs M5 Pro tested 8.5s / 21.4s](https://hyphentech.top/obsidian-assets/apple-flito-mac-local-3d-benchmark/image-speed-towers-0349338056.jpg)

　　But when I finished running five sets of samples with a stopwatch, the first layer of the "3-second local 3D output" promotional filter was immediately exposed. Official `3.2 秒` running on the top-tier **M5 Max** with doubled GPU core scale; switching to my **M5 Pro 64GB** at full power without interference, single-step `flito_1step` generating pure 3DGS point clouds (`.spz` about `12.1–15.6 MB`) took **`8.45–8.68 秒`**, while the `flito_4step_dmdinit` four-step refined version took longer to **`20.86–21.96 秒`**.

　　What's even more worth local players paying attention to is the impact of backend resource competition: I specifically recorded a set of wall clock data during backend video transcoding loads. Running `flito_1step`, the total time for sampling, decoding, and compressing the disk was directly extended to **`26.1–33.8 秒`** (with single-step sampling extended from a few idle seconds to `10.3–20.5 秒`, saving and packaging taking up `5.6–10.3 秒`). So when retesting speed on Mac, be sure to disable rendering or large model processes that consume unified memory bandwidth, or else it's easy to mistakenly think the environment hasn't started Metal acceleration.

![Pipeline Breakdown | 8.5-second floating 3DGS point cloud and CPU return to FlexiCubes mesh extraction takes time](https://hyphentech.top/obsidian-assets/apple-flito-mac-local-3d-benchmark/image-3dgs-vs-sdf-3001ab58b3.jpg)

　　The more crucial truth is the output form: ** What spat out in 8.5 seconds was not a solid polygon mesh editable directly by Blender, Unity, or 3D printers, but a colorful Gaussian ellipsoid bubble (3DGS point cloud) floating in 3D space! **You look cool when you spin it in the web preview window, but once you click to export `.glb` solid model, a second, much longer time segment immediately pops up behind you—standalone tests require extra hard calculations `15.06–37.78 秒`** (and even jump to `62–84 秒` under heavy backend), and the exported files are still ultra-dense raw meat meshes with **530,000 to 1.05 million triangular faces** and **17–34 MB** in size.

![Original Notes Ironclad | sdf_mesh.py Exposed MPS Index Unstable Return CPU vs. No UV 8 Proximity Color Matching](https://hyphentech.top/obsidian-assets/apple-flito-mac-local-3d-benchmark/image-sdf-code-d16a0fcffc.jpg)

　　Why is it four times slower to convert a grid than generating the original frame, and after importing Blender, the whole thing looks gray with no metallic highlights? Opening the official Apple repository `src/lito/models/sdf_mesh.py` Lines 13 to 40, Apple engineers themselves have cleaned the bottom pocket in the comments:

- **Reason 1: Mac FlexiCubes was forced to return to CPU bare computation**. The notes were written in black and white `It runs on CUDA, and on the CPU on a Mac (MPS boolean-mask indexing is unreliable at FlexiCubes sizes)`—because the Boolean mask indexing on Apple's Metal MPS backend under FlexiCubes voxel mesh size was unstable, the program could only extract the entire isosurface mesh and throw it back to the Mac CPU to slowly and brute-forced.
- **Reason 2: No UV unfolding, no PBR mapping, colors forced by 8 neighboring point clouds**. Below is an even more striking annotation `# colour channels never entered a training loss` and `NUM_COLOUR_NEIGHBOURS = 8` — the SDF mesh decoder's color channels have never been trained; when exporting `.glb`, each vertex's color is simply applied by using KD-tree to find the nearest **8 Gaussian point clouds** and hard-painted (Vertex Color). No UV unfolding, no normal maps, no metallity or roughness channels, which explains why the actual object appears matte clay texture as soon as it enters the renderer.

| Comparison of solutions / hardware tiers | Test platform | Pure 3DGS point cloud takes time | Turn `.glb` Extra time for the solid grid | Typical topology surface count and single file size | Monthly fee / commercial license boundary |
| --- | --- | --- | --- | --- | --- |
| Cloud Business Benchmarks (Meshy / Tripo / Rodin) | Cloud clustering | 30–90 s (direct out of grid) | Includes PBR maps and UV | Low-poly / quad-face options available | `20–30 美元/月` · **Supports Commercial Use** |
| Apple LiTo 25-Step Teacher Model (Official) | M5 Max | `188 s` | Not included in the reference | 3DGS reference benchmark | Academic research |
| Apple FLiTo 1-step (Official Claim) | M5 Max | `3.2 s` | This does not include publicity time | `.spz` Gaussian point cloud | `0 美元` · `apple-amlr` Non-commercial research only |
| **FLiTo 1-step (Local Idle Test)** | **M5 Pro 64GB** | **`8.45–8.68 s`**(Memory `~11 GB`) | **`+22.7–37.8 s`(CPU hard calculation)** | `53.3万–74.4万` Side / `17.1–23.8 MB` | `0 美元` · No UV vertex coloring |
| **FLiTo 4-step DMD (Tested on This Device)** | **M5 Pro 64GB** | **`20.86–21.96 s`** | **`+15.1–35.0 s`(CPU hard calculation)** | `61.6万–105.1万` Side / `19.7–33.6 MB` | `0 美元` · The back side of the story lets your imagination run wild |

## 3. Blender 5.3.1 Five Levels 360° Physical and Wireframe Autopsy: From Two-Faced Ghost to Red and White Fist Crash Scene

　　Anyone can fool a single front render, but the real test of 3D conversion is pulling `.glb` into **Blender 5.3.1** and simultaneously unfolding the four frames of "original image input | front 0° | back 180° | 32° triangle frame" for a cold autopsy. I picked five types of real samples with increasing difficulty and went through both 1-step and 4-step slices:

### Level 1: LocalBrain mascot—default u2net auto-cutout giant pit vs. transparent PNG to save the day

　　Right from the start, I hit a very hidden preprocessing pitfall. The FLiTo web interface defaults to automatic background removal based on `u2net` (`remove_bg=True`), but facing our channel's light-colored body and mascot LocalBrain with a thin ring on top, `u2net` completely cut off the raised light-colored left hand and smeared the hollowed-out floating halo above into a solid white cake! I switched to a pre-removed **transparent channel PNG original image** and manually disabled auto cutout (`remove_bg=False`) and ran again. Surprisingly, both the raised left hand and the actual suspended hollow ring were completely preserved.

![Removing Backs and Avoiding Pitfalls | Default u2net Cutting off left hand to blur aura Contrast transparent PNG Fully preserving structure](https://hyphentech.top/obsidian-assets/apple-flito-mac-local-3d-benchmark/image-u2net-cmp-bf230fe77a.jpg)

　　But don't get too excited—flip it to **180° back**, and the notorious **Janus effect** in the single-image 3D world immediately shows: the model can't figure out what the back of the robot's head should look like, so it simply sticks a twisted glowing screen and garbled text on the back! In wireframe view, the topology of FlexiCubes is even clearer—the entire model is piled with **`695,390` triangles**, **`347,959` vertices**, and **`434` non-manifold edges**, with files weighing `22.3 MB`.

![Level 1: Autopsy | LocalBrain Transparent Original Image 1-step Four-View Angle with 695,000 Wireframes (Double-Sided Ghost on the Back)](https://hyphentech.top/obsidian-assets/apple-flito-mac-local-3d-benchmark/image-autopsy-boxy-e768fb5010.jpg)

### Level 2: Retro metal camera — 1-step normal leather back patch, 4-step red and white mechanical fist growing on the back

　　This level was originally meant to test whether spending 2.5 times more time running four steps (`flito_4step_dmdinit`) was worth it, but it ended up with the most dramatic twist in the show. First, let's look at the **1-step single-step version that only runs **`8.5 秒`** (`743,536` side, `23.8 MB`): the front lens ring, viewfinder, and dial are clean and neat, then rotated to 180° and the back honestly adds a reasonably textured black lychee-patterned leather back cover, which looks quite similar from a distance.

![Second Level Comparison | Vintage Metal Camera 1-step 8.5 seconds (743,000 faces) complete black lychee-patterned leather back](https://hyphentech.top/obsidian-assets/apple-flito-mac-local-3d-benchmark/image-autopsy-cam1-325f5b2488.jpg)

　　Then I moved the **4-step DMD version**, which took **`21.4 秒`** and increased the number of faces to **`1,050,526` (`33.6 MB`), to the 180° back, and I burst out laughing on the spot—not only did it fail to polish the back buttons, but instead of making the retro camera's back cover centered, it suddenly sprouted **two red-and-white mechanical fists**! This set of comparisons gives all players who want to increase the step count for precision: **For the completely invisible back structure in a single photo, multi-step diffusion only means the model is more intense and the texture sharper. If the direction goes off, the imagination for failure is much bigger than in the single-step version. **For daily FLiTo, the default 1-step lock is fast and stable.

![Second Level Failure | Retro Camera 4-step DMD (1.05 million faces) Two red and white mechanical fists sprouting out of thin air on the back](https://hyphentech.top/obsidian-assets/apple-flito-mac-local-3d-benchmark/image-autopsy-cam4-b2883b116f.jpg)

### Level 3: Transparent Iced Americano Glass—The Optical Material Weakness of Single Image 3D

　　When encountering translucent glass cups, internal floating ice, liquid surface refraction, and penetrating straws, all single-image 3D models extracted from opaque SDF surfaces are immediately disarmed. FLiTo's Ice Americano (`561,536` surface, `18.0 MB`, 16 non-manifold edges) is completely exposed: transparent glass and internal ice cubes are flattened and welded into a solid, opaque graffiti cement cylinder, and all refractive highlights and liquid layers degenerate into two-dimensional painted color spots on the outer wall. For any materials such as glass, crystal, liquid, or strong mirror finish, don't expect any single-image SDF model to be produced directly as a finished product at this time.

![Third Challenge's Fatal Spot | Transparent Iced American-style Glass Collapse Refractive Structure Collapses to 561,000 Opaque Graffiti Cement Cylinders](https://hyphentech.top/obsidian-assets/apple-flito-mac-local-3d-benchmark/image-autopsy-glass-85f97fa738.jpg)

### Level 4: Hollow quadruped mecha—8.68 seconds for the entire arena to become legendary, zero double-sided ghost slash to clear the suspended truss

　　After stepping on three pitfalls in a row, the fourth level, the **Hollow Quadruped Mech**, completely blew the arena up. This complex mechanical truss, with four slender suspended hydraulic legs and a large hollow center penetrating the middle, used to be the easiest to stick together into a black lump. But the **1-step single-step version only uses `8.68 秒`**, and at the lowest **`532,932` triangular faces** (`17.1 MB`, 102 non-manifold edges), the gaps between the four suspended hydraulic legs are cut clean, the joints and linkages are distinctly layered, rotated to 180°, the rear armor is perfectly aligned, **zero double-sided ghost**! (Even the 4-step version firmly holds the structure, with `615,726` faces).

![Level 4: Fengshen | Hollow Quadruped Mecha 1-step 8.68 seconds to cut off four suspended hydraulic legs and zero double-faced ghosts on the back](https://hyphentech.top/obsidian-assets/apple-flito-mac-local-3d-benchmark/image-autopsy-mech-498c8124d9.jpg)

### Level 5: Dual-SIM RTX 3090 Physical Image—Boundary Profile of Industrial Hardware

　　Finally, here are the most frequently photographed dual-GPU RTX 3090 photos from our hardware review. **`8.45 秒`(`656,210` surface, `21.0 MB`)** I sculpted out the precise spacing between the two cards, the top **NVLink bridge**, and the metal PCIe shield cooling holes.

　　Two obvious flaws mark the boundaries of its capabilities: first, the back also applies symmetrical mirror images of the front turbine fan onto the metal backplate; second, due to the vertex color-matching mechanism without PBR mapping, the originally stiff brushed metal casing looks like matte clay in the renderer. Comparing Apple's official demo to the ceramic jar and symmetrical statue reveals its absolute sweet spot: solid or regular hollowed-out, matte materials, highly symmetrical geometric props, sculptures, and hard-surface mechanical parts. **

![Level 5 Industrial Parts | Dual SIM RTX 3090 Restored NVLink Bridge and Bezel Cooling Holes (Backplane Mirrored Fan)](https://hyphentech.top/obsidian-assets/apple-flito-mac-local-3d-benchmark/image-autopsy-gpu-8264810e61.jpg)

| Levels and Samples (Modes) | Number of triangles | Number of vertices | Non-manifold edges | GLB volume | Blender 5.3.1 360° autopsy conclusions |
| --- | --- | --- | --- | --- | --- |
| (1) LocalBrain Transparent Original Image (`1-step`) | `695,390` | `347,959` | `434` | `22.3 MB` | Transparent PNG saved the left hand and the hollow ring, but the 180° back showed double-sided garbled screens |
| (2) Vintage metal camera (`1-step`) | `743,536` | `371,891` | `272` | `23.8 MB` | The front structure is neat, while the back normally completes the black lychee-patterned leather back cover |
| (2) Vintage metal camera (`4-step DMD`) | `1,050,526` | `525,391` | `372` | `33.6 MB` | **Epic Failure**: Two red and white mechanical fists suddenly sprouted out of thin air on the back, costing 2.5 times more time, but actually more absurd |
| (3) Clear iced Americano glass (`1-step`) | `561,536` | `280,807` | `16` | `18.0 MB` | **Material Weaknesses**: Transparent glass, ice blocks, and straws are all welded together into opaque graffiti cement cylinders |
| (4) Hollow Quadruped Mecha (`1-step`) | **`532,932`** | `266,517` | `102` | **`17.1 MB`** | **Legendary Throughout the Arena**: Four suspended hydraulic legs are cleanly cut, the back armor is symmetrical, and there are zero double-faced ghosts |
| (4) Hollow Quadruped Mecha (`4-step DMD`) | `615,726` | `307,914` | `124` | `19.7 MB` | The structure is also complete, but the return is minimal compared to 1-step and the volume increases by 15%. |
| (5) Dual SIM RTX 3090 Real Devices (`1-step`) | `656,210` | `328,249` | `282` | `21.0 MB` | Precisely carved out dual SIM slots and NVLink bridges, but the backplate mirrors mostly fans and gives a matte clay look |

## 4. Meta Action MeshV2 4D Relay Test: Local mech grows bones and runs in 11.1 seconds

　　The static 3D model is running—how can you make it move directly? Coinciding with Apple releasing FLiTo the same week, Meta open-sourced the video-driven 4D dynamic mesh generation model **ActionMeshV2**(`arXiv:2612.29558`). Third-party users tested the kitten and kangaroo running and jumping on a 12GB video card, with smooth movements and almost zero jitter in fur color geometry.

![4D Breakthrough | Meta Action Mesh V2 locks appearance identity plus 128 cable nodes, speeding up 11–20 times](https://hyphentech.top/obsidian-assets/apple-flito-mac-local-3d-benchmark/image-actionmesh-128-776192b028.jpg)

　　Why was it so slow as a snail in the past when converting video to 4D was so slow that the more you moved, the more you changed your face? Because the old method had to completely recalculate every **`2,048` shape token** for every frame, and just 16 frames had to withstand **`32,768` characters**, with tiny deviations between frames snowballing and distorting the characters. This time, Meta has adopted a clever puppet decoupling architecture: **first completely sealing the 3D model's stereoscopic appearance identity without moving, only evenly anchoring `128` Deformation Nodes** on the mesh surface.

　　When generating dozens or hundreds of subsequent animations, the model ignores external geometry and focuses solely on calculating the 3D displacement of these 128 thread-lifting nails—directly speeding up 16-frame inference **`11 倍`**, 270-frame long video speeds up **`20 倍`**, long-sequence benchmark **ActionBench-Long** soaring **`23%`**, completely curing the persistent identity drift problem.

　　Mac users should check the source code boundaries before starting out: I checked the dependency list of `facebookresearch/ActionMeshV2`, and local inference strongly binds NVIDIA CUDA compilation extensions **`diso`** and **`gsplat`**. Apple chips currently don't run locally. Fortunately, Meta officially has a free **ZeroGPU** online experience space on Hugging Face.

　　I directly ran the fourth level of the hollow quadruped mech from the M5 Pro using FLiTo 1-step above, cleaned the surface in Blender to **`16,015` vertices** (exporting lightweight `04_mech_flito_lite.glb`), paired with a 24fps reference video of the quadruped running (`deer_drive.mp4`) and tossed it into `Video + 3D -> 4D` pipeline relay test:

![Cross-platform Hands-on Test | FLiTo Mecha Face-Reduction Relay: Meta ZeroGPU Generates 24 Frames of Bone in 11.1 Seconds 4D Rendering](https://hyphentech.top/obsidian-assets/apple-flito-mac-local-3d-benchmark/image-mech-4d-run-b16b9dec54.jpg)

- **End-to-end total test time `11.1 秒`**: Reference video background removal `1.1 秒` + surface 128 nodes decoupled from appearance identity `0.8 秒` + video motion feature extraction `0.2 秒` + node motion sequence generation `7.3 秒` + skin skeletal animation synthesis `1.6 秒`.
- **Actual 4D Dynamic Assets**: Outputs a standard `.glb` dynamic file with only **`2.3 MB`** (`2,406,636` bytes), 24 frames, soldered `15,966` vertices, and **comes with a complete skeleton (Armature, 34.5 frames @ 24fps action track)**.
- **Blender Live Inspection**: Pull in the viewport and press spacebar to play. The static mecha, which was just being generated locally, has four hydraulic legs smoothly following the running stance, with the hull armor fitting perfectly and deforming! The only practical detail flaw is: because I only did the reduction and didn't completely clear the non-manifold isolated fragments left from the original FLiTo FlexiCubes mesh, when the mecha's legs swing violently, a few tiny fragments flew out from the soles of my feet—before entering the engine, press `L` in Blender to select the largest connected block and delete the fragments, and it was completely cleaned in two seconds.

　　If you also want to smoothly connect the 500,000-face raw meat model generated by your local FLiTo into ActionMeshV2 or the game engine, the simplest Blender three-step preprocessing pipeline in actual tests takes less than a minute: Step 1: First, import `.glb`, then press `Tab` to enter edit mode, hover your mouse over the main unit, press `L` to select the largest connected block, then press `Ctrl+I` to invert and directly delete the surrounding floating isolated fragments and non-manifold debris; Step two: switch back to object mode and apply the `Decimate` collapse modifier, increase the ratio to around `0.06`, and compress the `53 万` area all at once to the vertex level of `1.5 万–2 万` (ActionMeshV2 cloud space decouples vertex grids the fastest and most stable in deformation); Step three: If you want to apply real metallic highlights and roughness texture, perform automatic smart UV projection to bake the original vertex color into a basic diffuse reflection map, then layer procedural metal materials. Most of the matte clay look is immediately eliminated.

## 5. One-click pitfall avoidance deployment scripts for Mac, Blender autopsy tool download, and licensing selection bottom line

　　To avoid repeatedly treading `matplotlib` crashes and proxy missing packets, I have packaged the tested Mac one-click repair deployment script, the standalone Blender 360° wireframe autopsy script with zero hardcode paths, and the complete original JSON metrics for five levels all packaged below (Official account readers can copy the official website archive address [View page: hyphentech.top · apple-flito-mac-local-3d-benchmark](<https://hyphentech.top/apple-flito-mac-local-3d-benchmark/>) Get full attachments):

- [Directly download the complete bundle (ZIP, 9.5 KB, including Mac repair script + Blender autopsy code + five-level JSON data)](https://hyphentech.top/obsidian-assets/apple-flito-mac-local-3d-benchmark/apple-flito-mac-local-3d-pack-20261226.zip)
- [Directly Download Apple Silicon Pitfall Avoidance One-Click Deployment Script (install_flito_mac_fixed.sh, Fixed macOS 27.3 Dual Pitfalls)](https://hyphentech.top/obsidian-assets/apple-flito-mac-local-3d-benchmark/install_flito_mac_fixed.sh)
- [Direct download of the standalone Blender 360° Entity and Wireframe Autopsy Script (blender_360_autopsy_standalone.py)](https://hyphentech.top/obsidian-assets/apple-flito-mac-local-3d-benchmark/blender_360_autopsy_standalone.py)
- [Direct download of the original indicator file for Level 5 Tests and ActionMeshV2 Relay (benchmark_summary.json)](https://hyphentech.top/obsidian-assets/apple-flito-mac-local-3d-benchmark/benchmark_summary.json)

```bash
# 1) 运行自动修复版部署脚本（自动 clone、装环境、补 socksio 并修 macOS 27.3 matplotlib 崩库）
chmod +x install_flito_mac_fixed.sh
./install_flito_mac_fixed.sh ~/ai-labs/ml-flito

# 2) 启动单步推理服务（M5 Pro 约 8.5s 出 3DGS，内存 ~11GB，默认监听 8000 端口）
cd ~/ai-labs/ml-flito
pixi run python demos/flito/fastapi_flito_demo.py \
  --checkpoint_url flito_1step --port 8000

# 3) 实用技巧：尽量先用透明底 PNG 喂图并关闭页面自动去背，避开 u2net 砍断细长结构
```

Apple Silicon Mac installation from scratch, automatic double patching, and launching FLiTo 1-step local service commands

> [!warning] Two open-source licensing red lines you must clearly understand before commercial use
> Apple FLiTo uses the **`apple-amlr`** protocol, Meta ActionMeshV2 uses **`FAIR Noncommercial Research License`**, both models are explicitly limited to non-commercial research use only**. If you are taking commercial outsourcing, listing a paid game asset library, or urgently need clean low-mod topologies and ready-made PBR metal/normal maps, paying directly to use Meshy, Tripo, or Rodin saves a lot of time on retopologizing and remapping, and you won't cross legal red lines.

## Primary references and authoritative source index sources

- [Apple FLiTo Original Paper (ICLR 2027, arXiv:2612.29504)](https://arxiv.org/abs/2612.29504)
- [Apple FLiTo Official Project Demo Homepage](https://apple-aiml-research.github.io/ml-flito/)
- [Apple FLiTo Official GitHub Repository (including imeanflow.py and sdf_mesh.py source codes)](https://github.com/apple-aiml-research/ml-flito)
- [Apple FLiTo Model Weight Page (Hugging Face, apple-amlr license)](https://huggingface.co/apple/FLiTo)
- [Meta ActionMeshV2 Original Paper (arXiv:2612.29558)](https://arxiv.org/abs/2612.29558)
- [Meta ActionMeshV2 Official GitHub Repository (FAIR Non-Commercial Research License)](https://github.com/facebookresearch/ActionMeshV2)
- [Meta Action Mesh V2 Official Free ZeroGPU Online Experience Space](https://huggingface.co/spaces/facebook/ActionMeshV2)

　　Apple's FLiTo didn't abandon paid 3D platforms overnight, but it truly pushed single-image 3D into a regular MacBook's `11 GB` memory and `10 秒` local draft area for the first time. Using it as an indie game for white-model exploration, quick 10-minute 3D composition references, or importing Blender for surface reduction and texture redrawing, this map 3D has truly crossed the threshold of being able to work.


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
