# 6-Model Prompt Syntax Cheat Sheet (Same Scene, 6 Dialects)

> Want to convert your own rough scene idea into all 6 dialects automatically? Use the free browser converter at **[prompts.aigcultra.com/converter](https://prompts.aigcultra.com/converter)**.

---

## One Scene Translated Into All 6 AI Video Models

**Base Scene Idea:**
> A sleek frosted amber glass skincare serum bottle on a wet dark basalt stone, surrounded by light mist, as a slow arc of clear water sweeps behind it and a golden droplet slides down the glass.

Watch how the exact same creative brief changes structurally for each generator so you avoid wasted rerolls:

### 1. HappyWan (Wan 4.0) — Structured 6-Part Plain English (Best at 15–45s Multi-Beat)
```text
Subject: A frosted amber glass serum bottle (@image1) with crisp gold foil label typography resting on wet dark basalt stone.
Setting: Minimalist dark slate studio tabletop surrounded by cool drifting mist.
Action: [0-8s] A fine ribbon of clear water sweeps smoothly behind the bottle in slow motion. [8-16s] A single golden oil droplet glides steadily down the glass shoulder as condensation beads catch the rim light.
Camera: One continuous shot, no cuts, slow 100mm macro orbital slider arc from front-left to centered hero frame.
Audio: Crisp slow-motion water shimmer, gentle glass resonance, quiet airy studio ambience, no background music.
Look: Cinematic rim lighting, crisp label legibility, deep studio contrast. Format: 16:9, 16s, 1080p.
```
- **Why this works**: Explicitly locks `One continuous shot, no cuts` (prevents automatic scene switching), divides >15s length into timestamped beats, and suppresses unwanted background music.

### 2. FLUX 3.1 Video — Dense Material Physics + 4K Commercial Clarity (Best at 5–20s 4K)
```text
A frosted amber glass serum bottle (@image1) with gold foil typography resting on wet dark basalt stone in a minimalist dark slate studio. A fine wave of crystal-clear water arcs cleanly behind the bottle in slow motion while a golden oil drop glides down the glass shoulder, preserving exact label text and caustic refraction. Camera & Framing: Ultra-smooth motorized 100mm macro slider arc from front-left to hero center (16:9). Audio: Crisp slow-motion water shimmer, soft glass resonance, subtle airy luxury synth swell. 4K studio rim lighting, sharp glass edges, zero label warping, 8s.
```
- **Why this works**: Stays tightly inside the `1–8` reference budget (`@image1` + optional lighting plate), front-loads physical optics (`caustic refraction`, `rim highlights`), and explicitly defines the default-on audio layer.

### 3. Kling AI (2.6 / 3.0) — Single Physical Action Arc + Silent-First Testing (Best at 5–10s)
```text
A frosted amber glass serum bottle (@image1), hit from behind by a single sweeping slow-motion arc of crystal-clear water that splashes tiny droplets across wet dark basalt stone while a golden oil bead slides down the shoulder, set in a misty dark slate studio. Camera motion: Slow steady 100mm macro arc from left to center (16:9). Lighting & Physics: Crisp white rim highlights, realistic water gravity and splash inertia, stable stationary bottle base.
```
- **Why this works**: Isolates ONE dramatic fluid physics arc for a 5-second clip and leaves audio off during motion tests (saving `~30–50%` on Kling API credits).

### 4. Google Veo 3.1 — Cinematographer Blocks + Explicit Subtitle Guard (Best at 4, 6 or 8s)
```text
[Cinematography] 100mm macro cinema lens on a motorized slider, shallow depth of field, slow orbital move (16:9).
[Subject & Performance] Frosted amber glass skincare serum bottle (@image1) standing steady on wet basalt stone.
[Setting] Dimly lit minimalist slate studio with soft drifting mist and cool key light.
[Action] A delicate ribbon of water arcs behind the bottle in slow motion while a single golden drop rolls down the glass neck.
[Dialogue & Soundscape] Layered close-mic studio foley: crisp slow-motion water sweep, soft crystalline resonance, faint airy room tone.
[Visual Grade] Motivated studio rim lighting, realistic glass refraction, clean cinematic frame, no on-screen subtitles or watermarks.
```
- **Why this works**: Matches Veo 3.1's film-direction conditioning and guards against accidental floating text (`no on-screen subtitles or watermarks`). Prototype at `$0.15/s` (Fast) before paying `$0.40/s` (Standard).

### 5. Seedance 2.0 — Rhythmic Vertical Hook & Dynamic Velocity (Best at 5–12s 9:16)
```text
[9:16 Dynamic Cut · 8s] Frosted amber glass serum bottle (@image1) on wet dark basalt stone in a misty studio. Motion & Beat: [0-3s] Snappy macro whip-push toward the golden droplet sliding down the bottle neck -> [3-8s] Smooth orbital reveal as a luminous water arc sweeps cleanly behind the silhouette. Camera Choreography: Energetic gimbal push-in accelerating into a silky orbital finish, subject locked inside vertical 9:16 center safe zone. Rhythmic Audio: Crisp swoosh transition into shimmering slow-motion splash foley. Style: High-contrast commercial sheen, clean uncluttered dark backdrop.
```
- **Why this works**: Replaces a static tripod shot with kinetic pacing and clean center-safe 9:16 framing where Seedance 2.0 outperforms static models.

### 6. Hailuo AI (MiniMax 2.3 / H3) — Bracketed Camera + Clean Visual Focus (Best at 6–10s)
```text
[Orbit right] Frosted amber glass serum bottle (@image1) with gold foil label resting on wet dark basalt stone. Background: Minimalist misty dark slate studio surface. Action: A clear arc of water sweeps smoothly behind the bottle while a single golden droplet slides steadily down the glass shoulder. Framing: Smooth 100mm macro orbital push-in (16:9). Art Direction: Clean commercial studio photography, crisp rim highlights, rich specular reflections on wet stone. Audio / Voice Note: Clean silent export ready for custom sound design.
```
- **Why this works**: Uses MiniMax's reliable `[Orbit right]` bracket camera convention and keeps costs tight (`$0.045–$0.09/s`, roughly `$0.27–$0.54` per 6s clip).

---

## 5 Highest-ROI Credit-Saving Habits

1. **Test on Fast / Silent Tiers First**: Prototype framing and motion on **Veo Fast (`$0.15/s`)** or **Kling Silent (`~$0.05/s`)** before paying `$0.40/s` Standard or audio surcharges.
2. **Never Leave Audio Blank on Default-Audio Models**: On HappyWan, FLUX 3.1, Veo 3.1, and Seedance 2.0, explicitly write `"no background music, subtle room tone only"` if you plan to add your own soundtrack in post.
3. **Use Hybrid Multi-Model Timelines**: Shoot a crisp 5–8s **FLUX 3.1 4K** hook, cut to a 20–30s **HappyWan (Wan 4.0)** talking presenter, and splice in 5s **Kling** action B-roll or **Hailuo** comedic character reactions.
4. **Cap Spoken Dialogue Strictly by Clip Length**: Budget roughly `2–2.5 words/sec` — for an 8-second Veo 3.1 clip, stay strictly under `16–18 words` so speech never cuts off mid-syllable.
5. **Pre-Flight Check Before Calling APIs**: Run `node scripts/validate-prompt.mjs --compare --duration 10 --images 3` or paste into [prompts.aigcultra.com/converter](https://prompts.aigcultra.com/converter) to spot duration and reference overflows before spending GPU credits.
