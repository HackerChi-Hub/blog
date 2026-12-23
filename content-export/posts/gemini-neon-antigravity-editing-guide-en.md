---
title: "Gemini 4 Neon Auto Editing Tutorial: Editroom, HyperFrames, and Net Sensing Voice Playback — three approaches"
slug: gemini-neon-antigravity-editing-guide-en
status: published
lang: en
translation_of: gemini-neon-antigravity-editing-guide
translation_source: machine
source_sha256: 68e4f4f085ed4d02
date: 2026-12-01
updated: 2026-12-03
summary: "Integrate Gemini 4 Neon and Antigravity into editing: Editroom for timeline operation, HyperFrames for code animations, word-by-word timeline plus video benchmarking for web-sensed voice play. Includes prompts, troubleshooting, and permission boundaries."
categories:
  - Thoughts
tags:
  - AI
  - News
cover: "/obsidian-assets/gemini-neon-antigravity-editing-guide-en/cover-en-6f6bae41d1.jpg"
brand_slogan: 让AI成为你的超能力
legacy_paths: []
article_type: "article"
---

> [!info] Machine translation
> This post was machine-translated from the Chinese original. Wording may be rough in places — the [Chinese version](https://hyphentech.top/gemini-neon-antigravity-editing-guide/) is authoritative.

> [!abstract]
> Editroom, HyperFrames, and NetSense Voice Playback — clearly explain how to choose, connect, and accept the solution
> HyphenTech | December 1, 2026

　　You throw in a raw audio clip, the AI reads the footage, cuts, adds subtitles, scores the music, and finally can go back and find faults—these kinds of demos are becoming more and more common lately. But when it comes to your own computer, the first thing to get stuck is often not the model, but who should edit it, what tools to use to connect it, and whether the output is a timeline or an unchangeable MP4**.

　　This article is compiled from Leaf Yeah! (@leaf_sanren) released on November 30 [public tutorial](https://x.com/leaf_sanren/article/2127390179979850070), rearranged against official data from Google, Editroom, HyperFrames, and SeeCut. The original author's demo still belongs to the original author; let's break down reusable processes, common pitfalls, and safer ways to start.

![Original Author's Tutorial Cover](https://hyphentech.top/obsidian-assets/gemini-neon-antigravity-editing-guide/image-original-cover-5a2c7d632e.jpg)

## First, distinguish the four roles to know what to pretend

　　**Gemini 4 Neon is the model, Antigravity is the agent environment that calls models and tools. ** Neon is responsible for understanding footage, analyzing reference pieces, writing code, and determining the next steps; Antigravity is responsible for reading and writing project files, running commands, and connecting to MCPs. None of these are traditional editing software.

　　What truly changes the material are the following two types of tools: Editroom directly controls the multi-track timeline; HyperFrames renders HTML, CSS, JavaScript, video, and audio frame by frame into MP4 over time. One is more like handing the remote control to AI, the other more like letting AI write the visuals into repeatable projects.

| Name | What to do in this chain | What is ultimately handed over to you |
| --- | --- | --- |
| Gemini 4 Neon | Understand references, break down styles, generate code, and make judgments | Analysis, rules, code, or modification suggestions |
| Antigravity | Invoke models, files, commands, and MCP tools | Traceable operational procedures |
| Editroom | Import footage, track up, cut, subtitles, transitions, mix | Clip projects that can still be manually modified |
| HyperFrames | Render web pages and media frame by frame along the timeline | MP4 + modifiable code engineering |

　　There's also a point where transfer bias is common: Gemini does support both video and audio inputs, but... [Official video comprehension document](https://aistudio.google.com/docs/video-understanding) It's written very clearly: the default still mode still pulls frames at **1 FPS**. Neon also supports actively enabled Agentic Video Understanding, allowing the model to view timelines and clips on demand. **Being able to input video doesn't mean watching frame by frame forever; Quick camera cuts and subtle movements still require manual review. **

![Three routes summarized by the original author](https://hyphentech.top/obsidian-assets/gemini-neon-antigravity-editing-guide/image-routes-453b8c9735.jpg)

## Before starting work, do a demo first; don't start with a fully automatic long film

　　For the first time you do it, prepare a **20–30 second** self-produced audio or two sufficiently short comparison clips. Then create a separate project directory and include the original footage, reference videos, code, and output. The goal is not to make a full program immediately, but to first get a small result that can be played, checked, and continuously modified.

　　In the Antigravity CLI, you can first use `agy models` to check the actual available model for your current account, then select Neon via `/model`. For long tasks, it is recommended to keep the sandbox and permission confirmation; The official meaning of `--dangerously-skip-permissions` is automatic approval of all tool requests, and it's not suitable for running directly across the entire working directory for a long time.

```bash
agy models
agy --mode auto --sandbox
# 进入 CLI 后执行：
/model
/permissions
```

First, verify the model, automatic mode, and permissions; If the sandbox is unavailable, confirm item by item as prompted

> [!warning]
> The original text provides one-click aliases with `--dangerously-skip-permissions`. It skips tool approvals, so don't prioritize "saving confirmation" over file security. Prioritize `auto + sandbox` and only open the necessary directories and MCP tools for the current project.

　　If the footage exceeds one minute, first cut out the most representative segment; The reference clip only retains the colors, composition, rhythm, and camera functions you want to learn. **Make 20 seconds pass first, which saves more time than having the entire clip automatically busy in the wrong direction for half an hour. **

## Route 1: Editroom, let the AI change the timeline, keeping the final feel

　　If you already have the original footage, B-roll, subtitles, or music, and hope the AI can drag it out a bit after finishing, Editroom is the most straightforward approach. It's a free, open-source Mac editor with a material library, multi-track timeline, color grading, transitions, automatic subtitles, and audio mixing, and opens editing actions to the Agent via MCP.

![Editroom Official Interface](https://hyphentech.top/obsidian-assets/gemini-neon-antigravity-editing-guide/image-editroom-ui-787db5347f.webp)

　　The current official requirement is **macOS 14 or later, and to use an Apple Silicon Mac**. This system setup is different from running code rendering on an Intel Mac, so don't assume Editroom can be installed on this machine based on others' experience with low memory animations.

### Step 1: Connect to MCP first, then make a small left-right comparison video

　　The current [Editroom official README](https://github.com/robbietilton/Editroom) provides the connection method for Settings › Magic; The original tutorial also provides the stdio MCP startup command for Editroom. If your current version still provides this entry, you can register it in `.agents/mcp_config.json` in the Antigravity workspace, then use `/mcp` to check if the tool is actually found:

```json
{
  "mcpServers": {
    "editroom": {
      "command": "/Applications/Editroom.app/Contents/MacOS/Editroom",
      "args": ["--mcp"]
    }
  }
}
```

MCP configuration example; Based on the entry actually provided by the current version of Editroom

　　After connecting successfully, don't let it open a bunch of clients simultaneously. Use a single connection to complete "original on the left, finished on the right, add title at the top, mute repeat audio track," confirm the timeline can still be edited, then consider multiple connections and division of labor.

```text
连接本地 Editroom MCP，先用 /mcp 或等效方式确认 editroom 已启用。
读取 <素材文件夹>，先列出素材真实时长、帧率和音轨，不要直接上轨。
最小任务：
1. 原片放左、成片放右，顶部加短标题；
2. 原片重复音轨静音，保留一条清晰主音轨；
3. 每段时长对齐到整数帧，转场两侧不能留 1 帧缝隙；
4. 剪完从头播放并截取关键画面给我看，先不要导出；
5. 保留可编辑时间轴，等我确认后再精修。
```

Editroom minimum task prompt

![Original author's demonstration: Different Agent cursors operate on the same timeline](https://hyphentech.top/obsidian-assets/gemini-neon-antigravity-editing-guide/image-editroom-agents-cd093452fc.jpg)

　　The original tutorial showed multiple cursors dragging the material simultaneously. **Multiple cursors mean multiple MCP clients are divided in labor; it does not mean the speed increases linearly with the number of connections. **If material duration, track conflicts, and track linking are not handled properly, the more people there are, the more likely it is to crash.

### Most of these errors are not due to a dumb model, but rather misaligned timeline conditions

- **Transition prompt "Nothing ends where this clip starts"**: First, check if the start and end of the two clips differ by 1 frame, then align the duration to the actual frame rate.
- **Materials Swallowed or Overlapping**: Before placing materials on the same track, measure the actual duration first, clearly write the start time and duration, preventing the Agent from guessing based on the filename.
- **Screen Appears**: Position parameters are filled in according to the current tool definition, first verified with center point and small movement range, without directly applying pixel coordinates.
- **Open it all with old tracks**: Save the current project first, then process automatic recovery; Do not delete the old project directory directly for troubleshooting.
- **Sound Dropping or Repeating**: Extract sounds that need independent control and place them on separate audio tracks, then check the link between video and audio.
- **The visuals are good but not user-friendly**: Have the Agent return the timeline to you and do the final round of rhythm, occlusion, and volume adjustments yourself.

## Route 2: HyperFrames + Animation Libraries, turning visual references into code engineering

　　If you need openings, data animations, product launch videos, or reusable B-rolls, HyperFrames is more suitable. It doesn't "generate a real video" for you; instead, it organizes web pages, text, images, videos, and animations into a project, then deterministically renders them. Changing a word, a color, or a shot can be changed back into code.

　　The official open-source CLI requires **Node.js 22.19+ and FFmpeg**. First, install the official skills, then initialize a standalone project:

```bash
npx skills add heygen-com/hyperframes
npx hyperframes init my-video
cd my-video
npx hyperframes preview
npx hyperframes render
```

The official minimum process for HyperFrames; Check the interaction options for the first install

　　If you want your visuals to break away from the "default AI aesthetic," references are more effective than adjectives. You can check the official examples of [HyperFrames](https://hyperframes.heygen.com/examples), [video-shotcraft lens libraries](https://github.com/Vincentwei1021/video-shotcraft), or [vibe-motion/skills](https://github.com/vibe-motion/skills).

　　The latter page does not clearly list a unified license; before commercial use, it checks each one individually and does not mistake "downloadable" for "freely usable."

![video-shotcraft Official Lens Library Example](https://hyphentech.top/obsidian-assets/gemini-neon-antigravity-editing-guide/image-shotcraft-032b96337f.webp)

　　The original author's 22-second demo crammed 20 types of animations into one film, perfect for showcasing the boundaries of skill; When actually working on a project, there's no need to focus on the number of styles. When drawing frames, you can see one of the half-tone paper collage effects; what really determines whether it can be used is whether it serves the current sentence.

![Original Author's Animation Demo | Effective Frame Pull at 8 Seconds](https://hyphentech.top/obsidian-assets/gemini-neon-antigravity-editing-guide/image-vibe-grid-20b847e079.jpg)

　　**Find references first, then make the first version; Check screenshots first, then render the final version. ** Whether the text overflows, whether the mouse blocks the main body, or whether the loop animation is exactly blank during the screenshot—these are not issues that can be detected by "no code errors."

![Original author's self-check: Fixed mouse occlusion position](https://hyphentech.top/obsidian-assets/gemini-neon-antigravity-editing-guide/image-vibe-review-682af2c24c.jpg)

```text
用 HyperFrames 做一条 <时长> 秒、<画幅> 的动效小样，主题是 <主题>。
视觉参考：<仓库地址或参考视频路径>。先拆它的配色、构图、字体和动效节奏，再说明准备复用哪些规则。
执行要求：
1. 电脑内存有限时优先 2D 画布，一次只渲染一条，不并开多个 3D 场景；
2. 先做预览，不直接出终版；
3. 在关键时刻截图检查文字溢出、元素相撞、遮挡主体和空白帧；
4. 修正后再渲染，保留代码工程和素材；
5. 音效与 BGM 只使用来源和许可清楚的素材，人说话时降低背景音量。
```

HyperFrames sample prompt

　　After completing a stage, save the project version, and when switching tasks, clear the context-free context. The benefits of this approach are practical: if the next version breaks, you can revert it, and when adding voices, you don't have to keep the model memorizing long sequences of previous visuals for discussion.

## Route 3: Internet-inspired live broadcasting, first breaking down "which sentence matches what image"

　　The hardest part of live or digital voice broadcasting isn't just putting on the subtitles, but deciding when to show people on camera, and when to cut out evidence, contrast, collage, or keywords. The original author uses a benchmark video to break down the style, then uses a word-for-word timeline to lock the visuals onto the words actually spoken out loud.

![Original author demonstrates: reference style and remastered final version](https://hyphentech.top/obsidian-assets/gemini-neon-antigravity-editing-guide/image-talking-style-9436716457.jpg)

　　Here, you're replicating rhythm and visual rules, not just copying someone else's content frame by frame. The original film and your copy are different in length; what you really need to learn are color swatches, camera functions, subtitle positioning, image density, and timing for transitions. Faces, voices, music, and video clips still need usage rights.

### Correct order: Timeline → Visual Layout Table → Sample → Full Review

- **Word-by-word timeline**: Use tools like faster-whisper to get word-level time, then use subsequent flicking, sound effects, and camera clips to align keywords instead of being stuck at the beginning of sentences.
- **Reference Breaking Rules**: Record which colors are used in reference videos, which sentences match which images, where character stickers are placed, and how often to change visuals.
- **Start with the visual layout table**: each segment should specify the time range, keywords, A-roll or B-roll, visual content, and sound effects; Editing on the table is cheaper than reworking after rendering.
- **Sample again**: The original clip is connected as the frame's native video playback to avoid mismatched lip-sync after splitting into images; Verify a short segment first, then expand.
- **Watch the full video at the end**: The screenshot only reveals the layout and occlusion, stuttering, misalignment of sound and image, and background volume that can't suppress the voice. You have to check the entire video by playing it.

　　The original author's example parameters are 1080×1920, 60fps portrait, with A-roll and B-roll alternating every **2–3.5 seconds**. You can use this as a starting reference, so you don't have to cut every video to the same frequency; If you cut the message before finishing, viewers will still be tired.

![Original author correction: Red badge moved from covering characters to the top](https://hyphentech.top/obsidian-assets/gemini-neon-antigravity-editing-guide/image-talking-fix-e977270f19.jpg)

```text
1. 用 faster-whisper 把 <口播.mp4> 转成逐字时间轴，标出关键词出口时间。
2. 分析 <对标.mp4> 的色板、构图、字幕、贴纸、镜头功能和切换节奏，不复制其具体文案与素材。
3. 先写《视觉编排表》：每段列出时间范围、关键词、A-roll/B-roll、画面内容与音效；人物镜头不挡脸。
4. 用 HyperFrames 做一小段竖屏小样，原片使用原生视频播放，保证口型同步。
5. 每个镜头截图检查文字溢出、元素相撞、挡脸、黑边和空白帧，修完再渲染。
6. 整条播放复核声画同步与节奏；BGM 和音效在人说话时降低，保留最终工程。
```

Prompt for online impression live broadcast samples

　　If you want to write less about the underlying rules, you can continue to look at the original author's [SeeCut](https://github.com/YeJe-cpu/SeeCut). It has already organized processes for material understanding, evidence screenshots, visual arrangement, HyperFrames rendering, and video rework; But its license is **PolyForm Noncommercial 1.0.0**, so you should check the license before commercial use; the word 'open source' does not equate to arbitrary commercial use.

## How to choose three paths, and how to connect them into a complete workflow

| Your starting point now | Priority route | Why? | Key points of the acceptance process |
| --- | --- | --- | --- |
| It already includes original films, music, and B-roll | Editroom | Directly manipulate materials and tracks, with manual adjustments available later | The timeline remains editable, and audio tracks are not lost |
| Title titles, charts, or animation parts are required | HyperFrames | Code projects can be reused, modified, and rerendered | No blank frames, no text overflow |
| It has already been broadcast by real people or digitally | Timeline + Orchestration Table + HyperFrames | First, translate the rhythm of language into the camera, then proceed | Audio-video synchronization, style service content |
| You need both animation and timeline refinement | Combined use | First, make the parts, then import and broadcast the project to arrange it uniformly | Engineering, materials, sound, and final footage are consistent |

　　If you want to add "Generate Original Footage" as well, you can continue with [Gemini 4 + Antigravity Automatic Output Closed Loop](https://hyphentech.top/gemini-4-antigravity-auto-video-pipeline/). That article solves material generation, this one handles post-generation editing and acceptance. Don't combine two tasks into one "one-click completion."

![Original Author's Pitfall List](https://hyphentech.top/obsidian-assets/gemini-neon-antigravity-editing-guide/image-six-notes-9757cfc8d9.jpg)

　　The first time I tried it, I chose a 20–30 second clip of my own footage and made only one demo. It could be played back in full in the preview, with no blank frames, no text blocking the face, no voice covering the voice, and the project could continue to be modified. This round was considered successful.

　　**AI cuts out repetitive operations; references, aesthetics, and ultimate responsibility remain in human hands. ** Hold onto this point, and automation will truly save labor.

## Main sources of verification

- [Leaf Yeah! Original tutorial: Antigravity + Gemini 4 Automated Editing](https://x.com/leaf_sanren/article/2127390179979850070)
- [Google DeepMind: Gemini 4 Neon Model Card](https://deepmind.google/models/model-cards/gemini-4-neon/)
- [Google: Gemini Video Understanding Documentation](https://aistudio.google.com/docs/video-understanding)
- [Antigravity: CLI Commands and Parameters](https://antigravity.google/docs/cli/reference)
- [Antigravity: MCP Configuration](https://antigravity.google/docs/mcp)
- [Antigravity: Permissions and Sandboxes](https://antigravity.google/docs/permissions)
- [Editroom Official Open Source Repository](https://github.com/robbietilton/Editroom)
- [HyperFrames Official Open Source Repository and Quick Start](https://github.com/heygen-com/hyperframes)
- [SeeCut Online Impression Oral Clipping](https://github.com/YeJe-cpu/SeeCut)
- [video-shotcraft Lens Recipe Library](https://github.com/Vincentwei1021/video-shotcraft)
- [vibe-motion/skills Animation Skill Library](https://github.com/vibe-motion/skills)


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
