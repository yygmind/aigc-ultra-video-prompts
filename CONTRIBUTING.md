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

- Tested multi-shot beat patterns for **HappyWan (Wan 4.0)** 30–45s scenes
- Packaging & typography lock prompts for **FLUX 3.1 Video** 4K commercials
- Deterministic start/end keyframe prompts for **Kling AI (2.6 / 3.0)**
- Natural spoken dialogue templates (<18 words) for **Google Veo 3.1**
- Kinetic 9:16 transition prompts for **Seedance 2.0**
- Expressive 2D cel & character comedy beats for **Hailuo AI (MiniMax 2.3 / H3)**

Want to test or adapt a prompt across all 6 models interactively? Try the free browser studio at [prompts.aigcultra.com/converter](https://prompts.aigcultra.com/converter).
