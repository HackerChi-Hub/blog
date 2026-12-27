---
title: "Can Apple's 3-Second Image-to-3D Generation Really Replace Monthly Software? M5 Pro Five-Level Autopsy and Meta ActionMeshV2 4D Hands-on Test"
slug: apple-flito-mac-local-3d-benchmark-en
status: published
lang: en
translation_of: apple-flito-mac-local-3d-benchmark
translation_source: machine
source_sha256: 0ad29ee33f033fcb
date: 2026-12-26
updated: 2026-12-27
summary: "On the MacBook Pro M5 Pro 64GB, I ran Apple FLiTo (fixed two major errors in macOS 27.3 matplotlib and socksio), ran five rounds of 360° wireframe autopsies with Blender 5.3.1, and then tested Meta ActionMeshV2 ZeroGPU, which generated a 4D dynamic skeleton model in 11.1 seconds, including one-click reproduction scripts and complete data package downloads."
categories:
  - 本地部署
  - 模型实测
tags:
  - Apple FLiTo
  - ActionMeshV2
  - Local deployment
  - MLX
  - Image generation 3D
  - Blender
cover: "/obsidian-assets/apple-flito-mac-local-3d-benchmark-en/cover-en-16x9.jpg"
brand_slogan: 
legacy_paths: []

---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/apple-flito-mac-local-3d-benchmark/) is authoritative.

　　Now, for cloud 3D generation, both Meshy Pro and Tripo Pro cost **$20/month**, Hyper3D Rodin Creator is more expensive, **\$30/month**, and on average, it costs between \$0.10 and \$0.70 per model.

　　Just recently, Apple's research team open-sourced the single-step 3D model **FLiTo** (ICLR 2027, paper [arXiv:2612.29504](https://arxiv.org/abs/2612.29504)), officially claiming it only takes 0.2 seconds on the NVIDIA B200, and even on Apple's own **M5 Max** laptop, it can turn a single image into a 3D asset in **3.2 seconds**; In the same week, Meta also open-sourced the video-to-4D dynamic model **ActionMeshV2** ([arXiv:2612.29558](https://arxiv.org/abs/2612.29558)), claiming to be 11 times faster than the previous generation with zero long sequence drift.

　　I directly installed Apple FLiTo on my **MacBook Pro M5 Pro 64GB (macOS 27.3)** and tested it from scratch, preparing five sets of samples with different materials and hollow difficulty levels, all imported into **Blender 5.3.1** for 360° physical and wireframe autopsy, and finally fed the locally generated mech mesh directly into Meta's official free ZeroGPU space to complete a 4D skeletal relay test.

## 1. Direct download of the supporting documentation package for actual testing

　　To save you time from repeated pitfalls, I've packed the Mac repair deployment script that passed this time, the standalone Blender 360° autopsy script, and the complete original test data for five levels here:

- [Directly download the complete supporting documentation package (ZIP, including Mac pitfall avoidance scripts, Blender autopsy codes, benchmark data, and original thesis links)](https://hyphentech.top/obsidian-assets/apple-flito-mac-local-3d-benchmark/apple-flito-mac-local-3d-pack-20261226.zip)
- [Directly download Mac Apple Silicon one-click deployment script to avoid pitfalls (.sh, fixed macOS 27.3 matplotlib and socksio errors)](https://hyphentech.top/obsidian-assets/apple-flito-mac-local-3d-benchmark/install_flito_mac_fixed.sh)
- [Direct download of the standalone Blender 360° burr-free wireframe autopsy script (.py, zero hardcode path)](https://hyphentech.top/obsidian-assets/apple-flito-mac-local-3d-benchmark/blender_360_autopsy_standalone.py)

## 2. Why can it reduce 188 seconds to 3 seconds?

　　The old-school 25-step diffusion model (like Apple's previous teacher model LiTo) has a reasoning process like sculpting clay figures in a dark room—each cut requires stepping back to determine direction, taking 25 steps back and forth to take shape, and running one time on the M5 Max takes **188 seconds**.

　　The core mechanism of FLiTo is the **Improved MeanFlow**: during training, the combined velocity of 25 curved trajectories is distilled directly into a straight line vector pointing to the endpoint, enabling inference in one step, increasing the latent space generation speed by **70×**, and reducing the FID metric by 47% compared to the previous generation single-step model MDT-dist. Opening the official repository [apple-aiml-research/ml-flito](https://github.com/apple-aiml-research/ml-flito)'s `src/lito/flow/imeanflow.py`, the core logic is those few lines `jvp` alignment code for differentiation and composite velocity.

## 3. Pitfalls and real time spent on the M5 Pro 64GB build

　　Running `env/setup_mac.sh` on macOS 27.3 according to the official README immediately triggers two practical errors not covered in the documentation:

1. **macOS 27.3 `matplotlib` Font Scanning Crash**: When reading `system_profiler SPFontsDataType` from `font_manager.py`, `KeyError: '_items'` is thrown directly, and `d.get("_items", [])` must be added to dismiss blanks before the service can start;
2. **Global proxy missing `socksio`**: When the terminal is open `ALL_PROXY=socks5://...`, pulling Hugging Face weights from `httpx` directly causes an error interrupt, requiring manual error `pixi run pip install socksio`.

　　After clearing out these two pitfalls, the memory usage is solid: single run `flito_1step` pure MLX inference, with resident memory only about **11GB**, meaning a regular MacBook with **16GB–24GB** can fit.

　　But the actual test time consumption directly exposed the second bill behind the "3-second model output":

| Engine / gear | Test the hardware | Pure 3DGS point cloud takes time | Turn `.glb` Extra time for the solid grid | Typical number of faces / volume |
| :--- | :--- | :---: | :---: | :---: |
| LiTo 25-Step Teacher Model (Official) | M5 Max | 188 s | — | Reference benchmark |
| FLiTo 1-step (Official) | M5 Max | 3.2 s | This does not include publicity time | `.spz` Point clouds |
| **FLiTo 1-step (Tested on This Machine)** | **M5 Pro 64GB** | **8.45 – 8.68 s** | **+22.7 – 37.8 s** (CPU) | 530,000–740,000 pages / 17–24 MB |
| **FLiTo 4-step DMD (Tested on This Device)** | **M5 Pro 64GB** | **20.86 – 21.96 s** | **+15.1 – 35.0 s** (CPU) | 610,000–1,050,000 pages / 20–34 MB |

　　Why is exporting the `.glb` solid mesh that Blender can edit so slowly, and the surface is gray and lacks metallic sheen? Opening Apple's own `src/lito/models/sdf_mesh.py`, the engineers clearly state it in the top notes: **First, the Boolean mask index of MPS on Mac is unstable at FlexiCubes size, forcing mesh extraction to be reverted to CPU hard calculations; Second, the mesh decoder's color channels were never trained; each vertex's color was weighted and forced from the 8 nearest Gaussian point clouds (KD-trees) on the side, with no UV unfolding or PBR metal/roughness mapping. **

## 4. Blender 5.3.1 Five Levels 360° Solid and Wireframe Autopsy

### Level 1: LocalBrain mascot (`u2net` Cutout Big Pit vs Transparent PNG to save the day)

　　When using the default `u2net` auto cutout, it cropped away the lightly raised left hand and turned the hollowed-out floating halo above into a solid white pancake; After switching to a pre-removed transparent background PNG and turning off auto cutout, both the left hand and the actual suspended ring were restored. However, when you turn the back 180°, you can still see the typical **Janus effect** — the back suddenly creates a distorted screen and garbled text with a wireframe of **695,390** triangles and 434 non-manifold edges.

![LocalBrain Transparent Original Image 1-step Four-Perspective and Wireframe Autopsy](https://hyphentech.top/obsidian-assets/apple-flito-mac-local-3d-benchmark/autopsy-boxy-rgba.jpg)

### Level 2: Vintage Metal Camera (1-step vs 4-step epic failure)

　　Many people instinctively think the 4-step version is definitely more stable than the 1-step version, and this challenge is a direct rebuttal. **8.5-second 1-step (743,000 faces)** honestly adds a black lychee-patterned leather back cover on the back of the camera; while the **4-step DMD version (1,050,000 faces, 33.6 MB)**, which takes 2.5 times longer to rotate to the back, actually sproutes **two red-and-white mechanical fists** out of thin air on the camera back cover. For the back side, which is completely invisible in the input image, the more steps it takes, the more unchecked the imagination.

![Retro Camera 1-step Normal Leather Back Cover Autopsy](https://hyphentech.top/obsidian-assets/apple-flito-mac-local-3d-benchmark/autopsy-camera-1step.jpg)

![Retro camera 4-step Red and white mechanical fist grows from the back, crash autopsy](https://hyphentech.top/obsidian-assets/apple-flito-mac-local-3d-benchmark/autopsy-camera-4step-fists.jpg)

### Level 3: Transparent Iced Americano Glass (Material Weakness)

　　This level directly exposed the optical shortcomings of single-image 3D: transparent glass, internal ice blocks, and refractive pipettes were flattened and welded into an opaque graffiti cement tube (561,000 sides), with all transparent refraction information reduced to two-dimensional painted stripes on the outer wall.

![Autopsy of a transparent iced Americano glass cup accident](https://hyphentech.top/obsidian-assets/apple-flito-mac-local-3d-benchmark/autopsy-glass-fail.jpg)

### Level 4: Hollow Quadruped Mecha (Highlight of the Entire Event)

　　Facing four slender suspended hydraulic legs and a large hollowed-out mechanical truss in the middle, **1-step** cleaned the gaps between the four suspended legs in just 8.68 seconds and 532,000 faces**, with 180° rear armor fitting seamlessly, **zero double-sided ghost**.

![Hollow Quadruped Mecha 1-step Investiture of the Gods Autopsy](https://hyphentech.top/obsidian-assets/apple-flito-mac-local-3d-benchmark/autopsy-mech-win.jpg)

### Level 5: Dual-SIM RTX 3090 Physical Images (Industrial Hardware Boundaries)

　　**8.45 seconds (656,000 views)** Accurately reproduces dual card pitch, top NVLink bridge, and metal shield ventilation holes; The flaw lies in applying the front turbine fan mirror onto the backplate, and due to the lack of UV vertex coloring, the brushed metal case appears matte clay.

![Dual SIM RTX 3090 Real Machine 1-step autopsy](https://hyphentech.top/obsidian-assets/apple-flito-mac-local-3d-benchmark/autopsy-gpu3090.jpg)

## 5. Meta ActionMesh V2 4D Relay Test: Can Mac Run?

　　Traditional video-to-4D solutions recalculate the entire set of 2,048 shape tokens per frame, and 16 frames have to handle 32,768 characters. Not only is it extremely slow, but the longer the video moves, the more it changes. Meta's new open-source **ActionMeshV2** decouples the model into **fixed appearance identity + only 128 Deformation Nodes on the surface**. When generating animations, only these 128 nodes are displaced, resulting in a 16-frame acceleration of **11×**, a 270-frame long-video acceleration of **20×**, a 23% improvement in ActionBench-Long, and completely eliminating identity drift.

　　However, checking the [facebookresearch/ActionMeshV2](https://github.com/facebookresearch/ActionMeshV2) source code shows that local operation heavily relies on NVIDIA CUDA extensions (`diso` and `gsplat`), so Apple chips currently cannot run locally. I uploaded the FLiTo locally generated hollow quadruped mech with a reduced surface of 16,015 vertices, then uploaded it directly to [Meta's official free ZeroGPU online demo space](https://huggingface.co/spaces/facebook/ActionMeshV2), accompanied by a quadrupedal running video for real-world testing:

- **Total time**:**11.1 seconds** (Video background removal 1.1 s + identity/node decoupling 0.8 s + node sequence generation 7.3 s + skin animation compositing 1.6 s)
- **Product**:* *2.3 MB, 24 frames with full armature dynamics `.glb`**
- **Objective conclusion**: After importing to Blender, the mech's four legs move smoothly and the armor deforms zero; However, because FLiTo's original non-manifold fragments were not cleaned in advance, several fragments of fragments flew out from under the legs during the large swing.

![Meta ActionMeshV2 ZeroGPU 11.1-second relay test screenshot](https://hyphentech.top/obsidian-assets/apple-flito-mac-local-3d-benchmark/actionmeshv2-zerogpu-live.webp)

## 6. Bottom line for model selection

　　First, **License red lines must be clearly understood**: Apple FLiTo uses the `apple-amlr` protocol, Meta ActionMeshV2 uses `FAIR Noncommercial Research License`, both strictly limited to non-commercial research**. For commercial outsourcing, listing game assets, or requiring clean UV/PBR mapping, directly using commercial licensing tools like Meshy or Tripo saves a lot of retopology work.

　　Second, Apple's real breakthrough is the first time usable-grade single-image 3D has been packed into **11 GB of unified memory and a MacBook's local draft area under 10 seconds**. For indie game white model exploration, quickly generating 3D composition references, or importing Blender for reduced and retextured personal workflows, it has already crossed from toys to the threshold of being able to work.

---

## Main sources of verification

- [Apple FLiTo Original Paper (arXiv:2612.29504)](https://arxiv.org/abs/2612.29504)
- [Apple FLiTo Official Project Homepage](https://apple-aiml-research.github.io/ml-flito/)
- [Apple FLiTo Official Open Source Repository (GitHub)](https://github.com/apple-aiml-research/ml-flito)
- [Apple FLiTo Model Weight Page (Hugging Face)](https://huggingface.co/apple/FLiTo)
- [Meta ActionMeshV2 Original Paper (arXiv:2612.29558)](https://arxiv.org/abs/2612.29558)
- [Meta ActionMeshV2 Official Open Source Repository (GitHub)](https://github.com/facebookresearch/ActionMeshV2)
- [Meta Action Mesh V2 Official Free ZeroGPU Online Experience Space](https://huggingface.co/spaces/facebook/ActionMeshV2)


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
