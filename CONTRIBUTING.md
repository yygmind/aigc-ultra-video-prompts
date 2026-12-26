# Contributing to AIGC Ultra Prompt

Contributions of tested, production-ready AI video prompt blueprints, syntax discoveries, and model constraint updates are welcome.

## Guidelines

1. **Concrete over vague**: Avoid generic buzzwords (`masterpiece, 8k, ultra realistic`). Include concrete subject action, physical interactions, camera movement, lighting motivation, and explicit audio/silence rules.
2. **Respect model ceilings**: Verify clip duration, reference asset caps, and default audio behavior against `data/models.json` using the built-in validator before opening a PR:
   ```bash
   node scripts/validate-prompt.mjs --model happywan --duration 25 --images 4 --audio
   ```
3. **No scraped or unlicensed prompts**: Submit original prompts you tested or adapted yourself.
4. **Keep diffs clean**: Follow the Markdown section structure in `prompts/templates.md` or update `data/templates.json` cleanly.

## Ideas for PRs

- Tested 30s single-pass continuity & audio prompts for **Meta Muse Video 2**
- Deterministic multi-shot & lip-sync drama prompts for **Kling 4.5 / 4.0**
- Explicit timestamp-beat & `@Image1`/`@Video1` ad cuts for **Seedance 2.6**
- Tested multi-shot beat patterns for **HappyWan (Wan 4.0)** 30–45s scenes
- Packaging & typography lock prompts for **FLUX 3.1 Video** 4K commercials
- Natural spoken dialogue templates (<18 words) for **Google Veo 3.1**
- Token-0 bracket camera & 2K omni-reference prompts for **MiniMax H3 (Hailuo 3.0)**
- Multi-turn conversational edit & camera-path prompts for **Google Gemini Omni**

Want to test or adapt a prompt across all 8 models interactively? Try the free browser studio at [prompt.aigcultra.com/converter](https://prompt.aigcultra.com/converter).
