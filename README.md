# AIGC Ultra Prompt — Multi-Model AI Video Prompt Cheat Sheet & Validator

### [Kling 4.0 vs Gemini Omni 1.2 Flash · 33 matched video pairs](https://prompt.aigcultra.com/compare/kling-vs-gemini-omni)

The 167 gallery records contain 33 scenes with both models using the same starting image and prompt. The [doorway shot](https://prompt.aigcultra.com/compare/kling-vs-gemini-omni#beach-door) is a useful timing check. Pause at 1.5 seconds and compare how much of the door is still in view. Try the [snow catch](https://prompt.aigcultra.com/compare/kling-vs-gemini-omni#snow-catch) for object contact or the [cliff descent](https://prompt.aigcultra.com/compare/kling-vs-gemini-omni#surf-dive) for camera height.

[Download the 33 matched pairs](matched-pairs.csv) with both video URLs, the shared prompt and a direct comparison link.

To reproduce the selection, group `gallery.jsonl` by `(start_image_sha256, prompt)` and keep groups containing both exact model names. The player aligns elapsed time and stops at the shorter clip. The source records do not control every setting or seed, so the pairs illustrate individual outputs. For camera choreography, see [19 camera movement prompts and 34 clips](https://prompt.aigcultra.com/videos/collections/camera-moves).

### [宋式美学 · Song Dynasty Aesthetics](https://prompt.aigcultra.com/videos/song)

[Eight film studies](https://huggingface.co/datasets/aigcultra/aigc-ultra-video-prompts/viewer/song/train) · [CSV](song.csv) · [JSONL](song.jsonl)

Watch [a boat cross a snowy river](https://prompt.aigcultra.com/videos/song#winter-crossing), [a dragonfly hover over a lotus](https://prompt.aigcultra.com/videos/song#lotus-wing) or [a guqin player in window light](https://prompt.aigcultra.com/videos/song#qin-and-celadon). The collection pairs one timestamp from each December 2026 film with Chinese and English prompts for a still image and motion.

The films are by [@fadeaway2024](https://x.com/fadeaway2024/status/2134981804453245141) and [@PixelAigc](https://x.com/PixelAigc/status/2135152082298585210). The creators describe using Seedance 2.6 and MiniMax H3 with pi-H3 1.5 respectively. Each row identifies the creator, original post, shot time in seconds and available production notes. We wrote the prompts from the footage. They describe one shot and may give different results. Use an image you have permission to animate. The files contain links and text only. The authors retain their media rights.

### Original-prompt gallery

[Watch 167 image-to-video examples](https://prompt.aigcultra.com/videos) · [CSV](gallery.csv) · [JSONL](gallery.jsonl) · [Dataset viewer](https://huggingface.co/datasets/aigcultra/aigc-ultra-video-prompts/viewer/gallery)

**90 original prompts, 6 models, 56 comparisons.** Pick a scene and select **Compare all**. The clips share a starting image and a prompt. Settings and seeds can differ. A single run cannot establish a model ranking.

| Scene | Models | What to watch |
| --- | --- | --- |
| [A scarlet lantern](https://prompt.aigcultra.com/videos#scarlet-lantern) | Gemini Omni 1.2 Flash, MiniMax H3 Max | Follow the move through the gate and compare where the lens starts to rise. |
| [A beagle on the terrace](https://prompt.aigcultra.com/videos#beagle-view) | HappyWan, Kling 4.0, Gemini Omni 1.2 Flash | Check the view of the garden when the camera changes perspective. |
| [Approaching the Colosseum](https://prompt.aigcultra.com/videos#rome-avenue) | Gemini Omni 1.2 Flash, Kling 4.0, MiniMax H3 Max | Compare the speed of approach and the framing of the arches. |
| [Lighthouse dive](https://prompt.aigcultra.com/videos#surf-dive) | Kling 4.0, HappyWan, Gemini Omni 1.2 Flash | Watch how the camera clears the cliff and descends to the surf. |
| [Doorway to the beach](https://prompt.aigcultra.com/videos#beach-door) | Gemini Omni 1.2 Flash, Kling 4.0, MiniMax H3 Max | Compare how fast the lens passes the door and settles over the sand. |
| [A catch in the snow](https://prompt.aigcultra.com/videos#snow-catch) | Kling 4.0, MiniMax H3 Max, Gemini Omni 1.2 Flash | Follow the frisbee as it reaches the dog's mouth. Does its shape survive contact? |
| [Coffee pour](https://prompt.aigcultra.com/videos#coffee) | Kling 4.0, MiniMax H3 Max | Trace the stream to the rim of the cup. Does it stay connected? |

[Camera paths](https://prompt.aigcultra.com/videos?view=paths) collects 103 clips across 51 scenes. For these scenes, `start_image` opens the evaluation row containing `prompt_asset`. The checksum identifies the original photograph. Third-party photographs remain with their owners and are linked for evaluation only. Use a photo you have permission to use for generation.

Group rows by `scene_id`. Use `view_prompt` to open the exact clip, `start_image` and `prompt` to reproduce the input, and `generate_url` to visit the matching provider. External generation may cost money. Each `video_url` links to a resized, silent MP4, and `poster_url` links to an extracted frame. The index links to the original videos and records their dimensions, durations, source rows, dataset revisions, pair sides and SHA-256 checksums. The media stay on their hosts.

**Attribution.** Rapidata · [Scene-relative camera movement](https://huggingface.co/datasets/Rapidata/image-to-video-relative-camera-movement-human-feedback-benchmark/tree/2ba6eb674ad7a55ae11c4cf6a2555898c3e7f8b2) (Vikat et al., 2026, [DOI](https://doi.org/10.57967/hf/10988)) · Giger et al. (2026) · [Realism](https://huggingface.co/datasets/Rapidata/image-to-video-realism-human-feedback-benchmark/tree/74606a530cb46cea485c0ba5e9f91b482392787c) · [Camera movement](https://huggingface.co/datasets/Rapidata/image-to-video-camera-movement-human-feedback-benchmark/tree/0d80d310babd6b3ab59b2e98076f42d72f9dfcbd) · [Robot manipulation](https://huggingface.co/datasets/Rapidata/image-to-video-robot-manipulation-human-feedback-benchmark/tree/5320c25548ae6bc560a9e50b7c3e08157c2dd5e3). The benchmark data and annotations are [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). We selected examples, added titles and categories, and preserved the original prompts. Model outputs remain subject to provider terms. Camera study inputs retain [Pexels](https://www.pexels.com/license/) and [Pixabay](https://pixabay.com/service/license-summary/) terms. Robotics inputs come from [NVIDIA DreamGen Bench](https://huggingface.co/datasets/nvidia/PhysicalAI-Robotics-GR00T-Eval) (Jang et al., 2025). The 68 editable template prompts below are separate.

For [Veo 3.1 standard](https://docs.cloud.google.com/gemini/platform/models/veo/3-1-generate), use 16:9 or 9:16 and 4, 6 or 8 seconds. Asset reference images require 8 seconds. The HappyWan estimate uses [Alibaba Cloud International 1080p](https://www.alibabacloud.com/blog/from-brief-to-final-cut-happywan-is-now-available_603885) at $0.20 per output second, excluding video inputs. Other prices are planning examples.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Models Covered](https://img.shields.io/badge/Models-8%20Frontier%20Generators-emerald)](https://prompt.aigcultra.com/compare)
[![Templates](https://img.shields.io/badge/Blueprints-34%20Templates%20%2F%2068%20Prompts-violet)](https://prompt.aigcultra.com/#gallery)
[![Interactive Studio](https://img.shields.io/badge/Interactive%20Converter-prompt.aigcultra.com-orange)](https://prompt.aigcultra.com/converter)

A curated, machine-readable prompt engineering cheat sheet, syntax comparison guide, and pre-flight cost validator covering **8 December 2026 frontier AI video generators**: **Meta Muse Video 2**, **Kling AI (4.5 / 4.0)**, **Seedance (2.6 / 2.5)**, **MiniMax H3 (Hailuo 3.0)**, **Google Gemini Omni**, **Google Veo 3.1**, **HappyWan (Wan 4.0)**, and **FLUX 3.1 Video**.

> **Interactive Browser Version (Free, No Login):** Visual 16:9 storyboard previews, live 8-model syntax converter, and take-cost estimator live at **[prompt.aigcultra.com](https://prompt.aigcultra.com)** (Converter: [prompt.aigcultra.com/converter](https://prompt.aigcultra.com/converter)).

---

## Why Pasting the Same Prompt Across Video Models Wastes Credits

Most AI video rerolls happen because creators copy-paste one prompt verbatim across incompatible generators:

1. **Duration Ceilings Diverge 5×**: A 35-second 3-act script works in **HappyWan (Wan 4.0)** (`2–45s`), gets truncated or rushed in **FLUX 3.1 Video** (`5–20s`), and completely collapses inside a 5–8s **Kling** or **Veo 3.1** shot.
2. **Reference Asset Caps Differ Wildly**: **Wan 4.0** supports up to `70` omni-modal assets (`50 img / 10 vid / 10 aud`), **FLUX 3.1 Video** expects `1–8` mixed references, while **Veo 3.1** and **Hailuo** cap at `3`.
3. **Native Audio Defaults Can Ruin Clean Takes**: **HappyWan**, **FLUX 3.1**, **Veo 3.1**, and **Seedance 2.0** synthesize audio by default — leaving the audio block blank often injects unwanted stock music. Conversely, **Kling** charges a `30–50%` API surcharge for optional sound, so leaving audio off during motion tests cuts iteration cost sharply.
4. **Prompt Dialect Matters**: **Veo 3.1** responds to cinematographer structure + explicit `"no on-screen subtitles"`, **Hailuo** responds reliably to `[Bracket]` camera moves and 3-beat facial acting, while **FLUX 3.1** rewards dense physical material descriptions over vague cinematic buzzwords.

---

## Complete 8-Model Constraint & Cost Matrix (December 2026)

| Model | Vendor | Single-Pass Duration | Max Resolution | Reference Cap | Native Audio | Est. API Cost / sec | Interactive Guide |
|---|---|---|---|---|---|---|---|
| **Meta Muse Video 2** | Meta | `4 – 30s` | `720p @ 24fps` | Up to `30` (20 img / 5 vid / 5 aud) | Joint dialogue/SFX/music (On) | `~$0.08` | [Builder →](https://prompt.aigcultra.com/models/meta-muse-video-2) |
| **Kling AI (4.5 / 4.0)** | Kuaishou | `3 – 45s` | `480p / 1080p / 4K HDR` | Up to `10` keyframes + 16k script | 18+ lang lip-sync (Optional) | `$0.05 – $0.20` | [Builder →](https://prompt.aigcultra.com/models/kling-ai-video) |
| **Seedance 2.6** | ByteDance | `4 – 30s` | `Native 4K / 1080p Flash` | Up to `50` (`@Image1`/`@Video1`/`@Audio1`) | Joint audio-video (On) | `$0.05 – $0.14` | [Builder →](https://prompt.aigcultra.com/models/seedance-2-0) |
| **HappyWan (Wan 4.0)** | Alibaba | `2 – 45s` | `1080p` | Up to `70` (50 img / 10 vid / 10 aud) | 30+ lang dialogue + SFX (On) | `$0.20 Intl 1080p` | [Builder →](https://prompt.aigcultra.com/models/happywan-wan-4) |
| **Google Veo 3.1** | Google DeepMind | `4, 6 or 8s` | `1080p / 4K` | Up to `3` asset images (at 8s) | Cinema dialogue + foley (On) | `$0.15 – $0.40` | [Builder →](https://prompt.aigcultra.com/models/google-veo-3-1) |
| **FLUX 3.1 Video** | Black Forest Labs | `5 – 20s` | `4K Ultra HD` | `1 – 8` mixed | Synced SFX/audio (On) | `$0.08 – $0.22` | [Builder →](https://prompt.aigcultra.com/models/flux-3-1-video) |
| **MiniMax H3 (Hailuo 3.0)** | MiniMax | `5 – 15s` | `2K (1440p @ 24fps)` | Up to `12` (9 img / 3 vid / 3 aud) | Open-weight stereo audio (On) | `$0.045 – $0.10` | [Builder →](https://prompt.aigcultra.com/models/hailuo-minimax) |
| **Google Gemini Omni** | Google DeepMind | `3 – 15s` | `360p – 4K` | Up to `6` images + video/audio | Native audio + multi-turn edit (On) | `$0.10 – $0.30` | [Builder →](https://prompt.aigcultra.com/models/gemini-omni-video) |

---

## Quick Syntax Patterns (Copy-Paste Skeletons)

See [guides/model-syntax-cheatsheet.md](guides/model-syntax-cheatsheet.md) for the **same scene translated across all 8 models** plus failure-mode fixes.

### 1. Meta Muse Video 2 — Continuity-First 30s Scene Sheet
```text
Subject & Location: [Subject @image1 + grounded environment].
Action: [Continuous physical action across the take].
Timeline & Cuts: [0-10s] Beat 1 -> [10-20s] Beat 2 -> [20-30s] Beat 3.
Camera Movement: [Steady trajectory, keeping view level].
Audio & Soundscape: [Dialogue / foley / explicit "no background music"].
Consistency & Look: [Lock wardrobe, lighting, and surface textures across cuts].
```

### 2. Kling AI (4.5 / 4.0) — Action-Forward Physical Weight
```text
[Subject @image1], [clear physical action with weight & inertia], set in [environment].
Camera motion: [explicit speed & trajectory, e.g. slow 35mm parallel tracking].
Lighting & Physics: [motivated reflections, stable natural limb motion, realistic gravity].
```
*(Tip: keep native audio OFF during early motion checks to save ~30–50% on API credits.)*

### 3. Seedance 2.6 — Explicit Timestamp Beats + 9:16 Safe Zone
```text
[9:16 Shot · 10s] [Subject @image1] in [Shot 1 setting].
Motion & Beat: [0-4s] Beat 1 -> [4-7s] Transition cue -> [7-10s] Reveal in [Shot 2 setting].
Camera Choreography: [Snappy push-in -> whip-pan match-cut -> orbital reveal].
Rhythmic Audio: [Swoosh transition SFX + beat drop].
```

### 4. HappyWan (Wan 4.0) — 6-Part Plain Sentences + Timed Beats
```text
Subject: [Who + @image1 wardrobe/identity].
Setting: [Where + @image2 plate].
Action & Beats: [0-12s] Beat 1. [12-24s] Beat 2. [24-35s] Beat 3.
Camera: One continuous shot, no cuts, [exact camera trajectory].
Audio: [Dry close-mic speech / language / "no background music" / specific foley].
Look: [35mm lighting, textures, color grade].
```

### 5. Google Veo 3.1 — Cinematographer Blocks + Subtitle Suppression
```text
[Cinematography] [Lens, shot scale, depth of field, aspect ratio].
[Subject & Performance] [Actor + subtle physical acting cue].
[Setting] [Grounded real-world location + motivated light].
[Dialogue & Soundscape] [Layered acoustics + character says: "12–18 words max."].
[Visual Grade] [Filmic lighting, clean cinematic frame, no on-screen subtitles or watermarks].
```

### 6. FLUX 3.1 Video — Dense Surface Physics + Tight 1–8 Refs
```text
[Subject + @image1] in [minimalist setting]. [Concrete physical interaction: water refraction, fabric weight, compression].
Camera & Framing: [100mm macro orbital slider / 9:16 gimbal] keeping exact logo/typography intact.
Audio: [Clean synchronized physical foley, subtle room tone].
[4K studio rim lighting, true material textures, 8s].
```

### 7. MiniMax H3 (Hailuo 3.0) — Token-0 Bracket Camera + 2K Omni Focus
```text
[Push in] [Character @image1 with repeated outfit colors] in [setting].
Character Acting: [Initial expression] -> [reaction beat] -> [punchline gesture].
Art Direction: [Polished 2D cel animation / 2K @ 24fps studio photography, consistent lighting].
Stereo Audio: [Crisp foley or clean silent export].
```

### 8. Google Gemini Omni — Style-First Anchor + Spatial Continuity Lock
```text
Style Frame & Look: [Visual style, palette, lens look anchored first].
Scene Progression: [Concrete spatial path or subject evolution preserving starting geometry].
Shot Sequence: [Single smooth camera move holding the view level].
Native Audio: [Ambient foley + speech, no unwanted music].
```

---

## 34 Production Prompt Blueprints (68 Examples)

Full copy-ready prompts are available in **[prompts/templates.md](prompts/templates.md)** and machine-readable JSON in **[data/templates.json](data/templates.json)**.

| # | Blueprint | Category | Primary Model | Interactive Builder |
|---|---|---|---|---|
| 1 | [45s Multi-Shot Story](prompts/templates.md#happywan-45s-multi-shot-story) | Long-Form Narrative | HappyWan / Wan 4.0 | [Open →](https://prompt.aigcultra.com/templates/happywan-45s-multi-shot-story) |
| 2 | [Native Audio & Dialogue](prompts/templates.md#happywan-native-audio-dialogue) | Audio-Visual Sync | HappyWan / Wan 4.0 | [Open →](https://prompt.aigcultra.com/templates/happywan-native-audio-dialogue) |
| 3 | [70-Ref Consistency](prompts/templates.md#wan-4-70-reference-character-consistency) | Character & World Lock | HappyWan / Wan 4.0 | [Open →](https://prompt.aigcultra.com/templates/wan-4-70-reference-character-consistency) |
| 4 | [4K Product Commercial](prompts/templates.md#flux-3-1-4k-product-commercial) | E-Commerce & Ads | FLUX 3.1 Video | [Open →](https://prompt.aigcultra.com/templates/flux-3-1-4k-product-commercial) |
| 5 | [Fashion Virtual Try-On](prompts/templates.md#flux-3-1-virtual-try-on-fashion) | E-Commerce & Ads | FLUX 3.1 Video | [Open →](https://prompt.aigcultra.com/templates/flux-3-1-virtual-try-on-fashion) |
| 6 | [New Year 2027 Viral](prompts/templates.md#new-year-2027-ai-video-prompts) | Seasonal Trend | FLUX 3.1 Video | [Open →](https://prompt.aigcultra.com/templates/new-year-2027-ai-video-prompts) |
| 7 | [Pet Dance Meme](prompts/templates.md#tiktok-pet-dance-meme-prompts) | Viral Social Memes | HappyWan / Wan 4.0 | [Open →](https://prompt.aigcultra.com/templates/tiktok-pet-dance-meme-prompts) |
| 8 | [UGC Talking Ad](prompts/templates.md#ugc-ad-talking-creator-prompts) | E-Commerce & Ads | HappyWan / Wan 4.0 | [Open →](https://prompt.aigcultra.com/templates/ugc-ad-talking-creator-prompts) |
| 9 | [Lyria 4 Music Video](prompts/templates.md#lyria-4-music-video-sync-prompts) | Music & Audio Sync | HappyWan / Wan 4.0 | [Open →](https://prompt.aigcultra.com/templates/lyria-4-music-video-sync-prompts) |
| 10 | [Kling Action Physics](prompts/templates.md#kling-cinematic-action-physics) | Cinema & VFX | Kling AI | [Open →](https://prompt.aigcultra.com/templates/kling-cinematic-action-physics) |
| 11 | [Veo 3.1 Dialogue](prompts/templates.md#veo-3-1-documentary-dialogue) | Cinema & Dialogue | Google Veo 3.1 | [Open →](https://prompt.aigcultra.com/templates/veo-3-1-documentary-dialogue) |
| 12 | [Seedance 9:16 Hook](prompts/templates.md#seedance-tiktok-transition-hook) | Viral Social Memes | Seedance 2.0 | [Open →](https://prompt.aigcultra.com/templates/seedance-tiktok-transition-hook) |
| 13 | [Hailuo 2D Animation](prompts/templates.md#hailuo-anime-character-drama) | Animation & Short Drama | Hailuo / MiniMax | [Open →](https://prompt.aigcultra.com/templates/hailuo-anime-character-drama) |
| 14 | [Miniature Tilt-Shift](prompts/templates.md#miniature-tilt-shift-diorama) | Viral Visual Effects | FLUX 3.1 Video | [Open →](https://prompt.aigcultra.com/templates/miniature-tilt-shift-diorama) |
| 15 | [SaaS & App Promo](prompts/templates.md#saas-app-promo-motion-video) | E-Commerce & Ads | FLUX 3.1 Video | [Open →](https://prompt.aigcultra.com/templates/saas-app-promo-motion-video) |
| 16 | [ASMR Glass Fruit](prompts/templates.md#asmr-glass-fruit-slicing-prompts) | Viral Visual Effects | Google Veo 3.1 | [Open →](https://prompt.aigcultra.com/templates/asmr-glass-fruit-slicing-prompts) |
| 17 | [Real Estate Tour](prompts/templates.md#real-estate-luxury-walkthrough) | Architecture & Real Estate | Google Veo 3.1 | [Open →](https://prompt.aigcultra.com/templates/real-estate-luxury-walkthrough) |
| 18 | [Gourmet Food Ad](prompts/templates.md#gourmet-food-commercial-slow-motion) | E-Commerce & Ads | Kling AI | [Open →](https://prompt.aigcultra.com/templates/gourmet-food-commercial-slow-motion) |
| 19 | [Start/End Frame Morph](prompts/templates.md#kling-start-end-frame-morph) | Cinema & VFX | Kling AI | [Open →](https://prompt.aigcultra.com/templates/kling-start-end-frame-morph) |
| 20 | [Luxury Car Commercial](prompts/templates.md#luxury-car-night-commercial) | Cinema & VFX | Kling AI | [Open →](https://prompt.aigcultra.com/templates/luxury-car-night-commercial) |
| 21 | [Anime Cityscape](prompts/templates.md#cyberpunk-anime-cityscape-prompts) | Animation & Short Drama | HappyWan / Wan 4.0 | [Open →](https://prompt.aigcultra.com/templates/cyberpunk-anime-cityscape-prompts) |
| 22 | [AI Podcast Clip](prompts/templates.md#ai-podcast-clip-avatar-prompts) | Audio-Visual Sync | HappyWan / Wan 4.0 | [Open →](https://prompt.aigcultra.com/templates/ai-podcast-clip-avatar-prompts) |
| 23 | [4K Unboxing POV](prompts/templates.md#ecommerce-unboxing-hands-pov) | E-Commerce & Ads | FLUX 3.1 Video | [Open →](https://prompt.aigcultra.com/templates/ecommerce-unboxing-hands-pov) |
| 24 | [Jewelry & Watch Macro](prompts/templates.md#jewelry-macro-sparkle-commercial) | E-Commerce & Ads | FLUX 3.1 Video | [Open →](https://prompt.aigcultra.com/templates/jewelry-macro-sparkle-commercial) |
| 25 | [Fitness Energy Reel](prompts/templates.md#seedance-fitness-energy-reel) | Viral Social Memes | Seedance 2.0 | [Open →](https://prompt.aigcultra.com/templates/seedance-fitness-energy-reel) |
| 26 | [Fashion Outfit Swap](prompts/templates.md#seedance-fashion-outfit-swap) | E-Commerce & Ads | Seedance 2.0 | [Open →](https://prompt.aigcultra.com/templates/seedance-fashion-outfit-swap) |
| 27 | [FPV Drone Flythrough](prompts/templates.md#seedance-travel-drone-fpv-flythrough) | Viral Visual Effects | Seedance 2.0 | [Open →](https://prompt.aigcultra.com/templates/seedance-travel-drone-fpv-flythrough) |
| 28 | [3D Blind-Box Toy](prompts/templates.md#hailuo-3d-blind-box-toy-animation) | Animation & Short Drama | Hailuo / MiniMax | [Open →](https://prompt.aigcultra.com/templates/hailuo-3d-blind-box-toy-animation) |
| 29 | [Comedy Pet Reaction](prompts/templates.md#hailuo-comedy-pet-reaction-skit) | Viral Social Memes | Hailuo / MiniMax | [Open →](https://prompt.aigcultra.com/templates/hailuo-comedy-pet-reaction-skit) |
| 30 | [Sci-Fi Film Trailer](prompts/templates.md#veo-3-1-sci-fi-movie-trailer) | Cinema & Dialogue | Google Veo 3.1 | [Open →](https://prompt.aigcultra.com/templates/veo-3-1-sci-fi-movie-trailer) |
| 31 | [Muse 2 30s Audio Scene](prompts/templates.md#muse-video-2-30s-native-audio-scene) | Long-Form Narrative | Meta Muse Video 2 | [Open →](https://prompt.aigcultra.com/templates/muse-video-2-30s-native-audio-scene) |
| 32 | [Seedance 2.6 4K Ad Cut](prompts/templates.md#seedance-2-6-multimodal-ad-cut) | E-Commerce & Ads | Seedance 2.6 | [Open →](https://prompt.aigcultra.com/templates/seedance-2-6-multimodal-ad-cut) |
| 33 | [Kling 4.5 45s Drama](prompts/templates.md#kling-4-5-45s-multi-shot-drama) | Cinema & Dialogue | Kling 4.5 / 4.0 | [Open →](https://prompt.aigcultra.com/templates/kling-4-5-45s-multi-shot-drama) |
| 34 | [MiniMax H3 2K Edit](prompts/templates.md#minimax-h3-2k-omni-reference-edit) | Cinema & VFX | MiniMax H3 | [Open →](https://prompt.aigcultra.com/templates/minimax-h3-2k-omni-reference-edit) |

---

## Head-to-Head Model Decision Guides (17 Matchups)

- **[Meta Muse Video 2 vs Google Veo 3.1](https://prompt.aigcultra.com/compare/muse-video-2-vs-google-veo-3-1)** — 30s Audio Continuity vs 8s Cinema Realism
- **[Meta Muse Video 2 vs Seedance 2.6](https://prompt.aigcultra.com/compare/muse-video-2-vs-seedance-2-6)** — $0.08/s Long Takes vs 50-Ref 4K Ads
- **[Kling 4.5 vs Seedance 2.6](https://prompt.aigcultra.com/compare/kling-4-5-vs-seedance-2-6)** — 45s Multi-Shot Physics vs `@Image1/@Video1` Ad Cuts
- **[Kling 4.5 vs HappyWan (Wan 4.0)](https://prompt.aigcultra.com/compare/kling-4-5-vs-happywan-wan-4)** — 45s Showdown: Lip-Sync Drama vs 70-Ref Casts
- **[MiniMax H3 vs Seedance 2.6](https://prompt.aigcultra.com/compare/minimax-h3-vs-seedance-2-6)** — Open-Weight 2K Omni vs 50-Ref Flagship 4K
- **[Google Gemini Omni vs Google Veo 3.1](https://prompt.aigcultra.com/compare/gemini-omni-vs-google-veo-3-1)** — Conversational Multi-Turn Edits vs Studio Cinema

- **[HappyWan (Wan 4.0) vs FLUX 3.1 Video](https://prompt.aigcultra.com/compare/happywan-vs-flux-3-1-video)** — Dec 2026 Showdown
- **[Kling AI (2.6 / 3.0) vs Google Veo 3.1](https://prompt.aigcultra.com/compare/kling-vs-google-veo-3-1)** — Cinema & Realism
- **[Seedance 2.0 vs Hailuo AI (MiniMax)](https://prompt.aigcultra.com/compare/seedance-2-0-vs-hailuo-minimax)** — Viral Short-Form
- **[HappyWan (Wan 4.0) vs Kling AI](https://prompt.aigcultra.com/compare/happywan-vs-kling-ai)** — Endurance vs Precision
- **[FLUX 3.1 Video vs Google Veo 3.1](https://prompt.aigcultra.com/compare/flux-3-1-video-vs-google-veo-3-1)** — 4K Flagship Battle
- **[Kling AI (2.6 / 3.0) vs FLUX 3.1 Video](https://prompt.aigcultra.com/compare/kling-vs-flux-3-1-video)** — Physics vs 4K Speed
- **[Kling AI vs Hailuo AI (MiniMax)](https://prompt.aigcultra.com/compare/kling-vs-hailuo-minimax)** — Physics vs Margin
- **[Kling AI vs Seedance 2.0](https://prompt.aigcultra.com/compare/kling-vs-seedance-2-0)** — Realism vs Rhythm
- **[Google Veo 3.1 vs HappyWan (Wan 4.0)](https://prompt.aigcultra.com/compare/google-veo-3-1-vs-happywan-wan-4)** — Cinema vs Endurance
- **[HappyWan (Wan 4.0) vs Hailuo AI (MiniMax)](https://prompt.aigcultra.com/compare/happywan-vs-hailuo-minimax)** — Long-Form vs Shorts
- **[FLUX 3.1 Video vs Seedance 2.0](https://prompt.aigcultra.com/compare/flux-3-1-video-vs-seedance-2-0)** — 4K Ads vs Viral Hooks

---

## Local Pre-Flight Validator CLI (Zero Dependencies)

Check clip duration, reference caps, native audio pitfalls, and one-take and three-take cost estimates directly in your terminal before calling any video API:

```bash
# Validate a single model plan
node scripts/validate-prompt.mjs --model happywan --duration 35 --images 4 --videos 1 --audio-refs 1 --audio

# Compare fit & estimated three-take cost across all 8 models at once
node scripts/validate-prompt.mjs --compare --duration 10 --images 3
```

---

## Repository Structure

```text
├── README.md                          # Gallery index, 8-model matrix & quick skeletons
├── gallery.csv / gallery.jsonl        # 167 audited image-to-video examples (90 prompts, 56 comparisons)
├── matched-pairs.csv                  # 33 matched Kling 4.0 vs Gemini Omni 1.2 Flash video pairs
├── song.csv / song.jsonl              # 8 Song Dynasty Aesthetics bilingual film studies
├── guides/
│   └── model-syntax-cheatsheet.md     # Same scene rewritten across all 8 models + cost pitfalls
├── prompts/
│   └── templates.md                   # All 34 production blueprints (68 copy-paste prompts)
├── data/
│   ├── models.json                    # Machine-readable specs for all 8 models
│   ├── templates.json                 # Structured 34-template dataset (presets + examples + tips)
│   └── comparisons.json               # 17 head-to-head comparison datasets
├── scripts/
│   └── validate-prompt.mjs            # Zero-dependency Node.js pre-flight validator & cost table
├── CONTRIBUTING.md
└── LICENSE                            # MIT
```

## Contributing & License

Pull requests for tested prompts, syntax discoveries, and updated model constraints are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md). Released under the [MIT License](LICENSE).
