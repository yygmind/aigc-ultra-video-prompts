#!/usr/bin/env node
/**
 * Zero-dependency pre-flight validator & cost estimator for 8 AI video models.
 * Data synced with https://prompt.aigcultra.com
 *
 * Usage:
 *   node scripts/validate-prompt.mjs --model happywan --duration 35 --images 4 --videos 1 --audio-refs 1 --audio
 *   node scripts/validate-prompt.mjs --compare --duration 10 --images 3
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const modelsPath = path.join(__dirname, "..", "data", "models.json");
const models = JSON.parse(fs.readFileSync(modelsPath, "utf8"));
const byId = Object.fromEntries(models.map((m) => [m.id, m]));

function parseArgs(argv) {
  const args = {
    model: "happywan",
    duration: 8,
    images: 0,
    aspect: "16:9",
    videos: 0,
    audioRefs: 0,
    audio: false,
    compare: false,
    help: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--help" || a === "-h") args.help = true;
    else if (a === "--compare") args.compare = true;
    else if (a === "--audio") args.audio = true;
    else if (a === "--model" && argv[i + 1]) args.model = argv[++i];
    else if (a === "--aspect" && argv[i + 1]) args.aspect = argv[++i];
    else if (a === "--duration" && argv[i + 1]) args.duration = Number(argv[++i]);
    else if (a === "--images" && argv[i + 1]) args.images = Number(argv[++i]);
    else if (a === "--videos" && argv[i + 1]) args.videos = Number(argv[++i]);
    else if (a === "--audio-refs" && argv[i + 1]) args.audioRefs = Number(argv[++i]);
  }
  return args;
}

function formatUsd(n) {
  return `$${n.toFixed(2)}`;
}

function checkModel(spec, args) {
  const issues = [];
  const totalRefs = args.images + args.videos + args.audioRefs;
  const [minD, maxD] = spec.durationRangeSec;
  const [lowRate, highRate] = spec.estCostPerSecUsd;

  const veo = spec.id === "veo-3-1";
  const durations = args.images > 0 ? [8] : [4, 6, 8];
  if (veo && !durations.includes(args.duration)) issues.push("[ERROR] Veo 3.1 standard accepts " + durations.join(", ") + " seconds with these inputs.");
  if (veo && !["9:16", "16:9"].includes(args.aspect)) issues.push("[ERROR] Veo 3.1 supports 16:9 or 9:16.");
  if (veo && (args.videos || args.audioRefs)) issues.push("[ERROR] Veo asset mode accepts only image references.");
  if (args.duration < minD || args.duration > maxD) {
    issues.push(
      `[ERROR] Duration ${args.duration}s is outside ${spec.shortName}'s ${minD}–${maxD}s range.`
    );
  }
  if (totalRefs > spec.maxReferences) {
    issues.push(
      `[ERROR] Total references (${totalRefs}) exceed ${spec.shortName}'s cap of ${spec.maxReferences}.`
    );
  }
  if (spec.id === "happywan" && (args.images > 50 || args.videos > 10 || args.audioRefs > 10)) {
    issues.push(
      `[ERROR] HappyWan per-modality caps are 50 images, 10 videos, 10 audio tracks.`
    );
  }
  if (spec.id === "muse-2" && (args.images > 20 || args.videos > 5 || args.audioRefs > 5)) {
    issues.push(
      `[ERROR] Meta Muse Video 2 per-modality caps are 20 images, 5 videos, 5 audio tracks.`
    );
  }
  if (spec.id === "hailuo" && (args.images > 9 || args.videos > 3 || args.audioRefs > 3)) {
    issues.push(
      `[ERROR] MiniMax H3 per-modality caps are 9 images, 3 videos, 3 audio tracks.`
    );
  }
  if (spec.nativeAudioDefault && !args.audio) {
    issues.push(
      `[WARN] ${spec.shortName} generates native audio by default — pass --audio and define foley/speech or 'room tone only' so the model doesn't invent unwanted music.`
    );
  }
  if (spec.id === "happywan" && args.duration >= 20) {
    issues.push(
      `[TIP] Clips >=20s on HappyWan perform best with 2–3 explicit timestamped beats ([0-12s], [12-24s], [24-${args.duration}s]).`
    );
  }
  if (spec.id === "veo-3-1") {
    issues.push(
      `[TIP] Keep spoken dialogue under 18 words for 8s Veo 3.1 clips and add 'no on-screen subtitles or captions'.`
    );
  }

  const effDur = veo ? (durations.find(n => n >= args.duration) ?? 8) : Math.min(Math.max(args.duration, minD), maxD);
  const low1x = effDur * lowRate;
  const high1x = effDur * highRate;
  const low3x = low1x * 3;
  const high3x = high1x * 3;

  return {
    spec,
    totalRefs,
    effDur,
    singleTake: low1x === high1x ? formatUsd(low1x) : `${formatUsd(low1x)}–${formatUsd(high1x)}`,
    retry3x: low3x === high3x ? formatUsd(low3x) : `${formatUsd(low3x)}–${formatUsd(high3x)}`,
    fitsDuration: args.duration === effDur,
    fitsRefs: totalRefs <= spec.maxReferences && !(veo && (args.videos || args.audioRefs)),
    issues,
  };
}

const args = parseArgs(process.argv.slice(2));
if (![args.duration, args.images, args.videos, args.audioRefs].every(n => Number.isInteger(n) && n >= 0) || args.duration === 0) {
  console.error("Expected a positive whole duration and nonnegative whole reference counts.");
  process.exit(2);
}
if (args.help) {
  console.log(`
AIGC Ultra Prompt — Pre-Flight Validator
Interactive studio: https://prompt.aigcultra.com/converter

Usage:
  node scripts/validate-prompt.mjs --model <id> --duration <sec> [--aspect 16:9] [--images N] [--videos N] [--audio-refs N] [--audio]
  node scripts/validate-prompt.mjs --compare --duration <sec> [--aspect 16:9] [--images N]

Available model IDs:
  ${models.map((m) => `${m.id.padEnd(11)} (${m.name})`).join("\n  ")}
`);
  process.exit(0);
}

if (args.compare) {
  console.log(
    `\nCross-Model Pre-Flight Check (${args.duration}s · ${args.images + args.videos + args.audioRefs} refs)\n`
  );
  console.log(
    "Model".padEnd(22) +
      "Fits Dur".padEnd(11) +
      "Fits Refs".padEnd(11) +
      "1x Take".padEnd(15) +
      "3 Takes Est."
  );
  console.log("-".repeat(74));
  for (const m of models) {
    const r = checkModel(m, args);
    console.log(
      m.shortName.padEnd(22) +
        (r.fitsDuration ? "PASS" : `CLAMP(${r.effDur}s)`).padEnd(11) +
        (r.fitsRefs ? "PASS" : `OVER(${m.maxReferences})`).padEnd(11) +
        r.singleTake.padEnd(15) +
        r.retry3x + (r.issues.some(i => i.startsWith("[ERROR]")) ? "  CHECK SETTINGS" : "")
    );
  }
  console.log("\nInteractive 8-model converter: https://prompt.aigcultra.com/converter\n");
  process.exit(0);
}

const spec = byId[args.model];
if (!spec) {
  console.error(
    `Unknown model "${args.model}". Choose one of: ${models.map((m) => m.id).join(", ")}`
  );
  process.exit(1);
}

const res = checkModel(spec, args);
console.log(`\n=== ${spec.name} Pre-Flight Report ===`);
console.log(`Duration:    ${args.duration}s (allowed: ${spec.id === "veo-3-1" ? (args.images ? "8" : "4, 6 or 8") : spec.durationRangeSec.join("–")}s)`);
console.log(`References:  ${res.totalRefs}/${spec.maxReferences} (${args.images} img, ${args.videos} vid, ${args.audioRefs} aud)`);
console.log(`Resolution:  ${spec.maxResolution}`);
console.log(`1x Take Est: ${res.singleTake}  |  3 Takes Est: ${res.retry3x}`);
console.log(`Builder URL: https://prompt.aigcultra.com/models/${spec.slug}`);
console.log("");
if (res.issues.length === 0) {
  console.log("[PASS] All hard constraints look good.");
} else {
  for (const issue of res.issues) console.log(issue);
}
console.log("");
if (res.issues.some((x) => x.startsWith("[ERROR]"))) {
  process.exitCode = 2;
}
