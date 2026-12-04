#!/usr/bin/env node
/**
 * Builds the scroll-tour frame sequence.
 *
 *   node scripts/build-tour.mjs                 video clips if media/tour/ has any, else stills
 *   node scripts/build-tour.mjs --frames 180    total frames for video mode (default 150)
 *   node scripts/build-tour.mjs --stills        force the stills mode
 *
 * VIDEO MODE (the real thing)
 *   Put one clip per chapter in media/tour/, named so they sort in order:
 *     01-gate.mp4  02-hall.mp4  03-chicken-raan.mp4  04-mutton-raan.mp4  05-thali.mp4
 *   Optional 9:16 versions of the same clips go in media/tour-portrait/ under the same
 *   names; without them the phone frames are cropped from the centre of the wide clips.
 *   Chapter i of content/site.ts is shown over clip i. Needs ffmpeg and ffprobe.
 *
 * STILLS MODE (photographs, until the clips exist)
 *   Reads media/stills/tour.json and renders a slow push-in on each photograph with a
 *   dissolve between them.
 *
 * Output: public/tour/l/0001.webp ... (1440x810), public/tour/p/0001.webp ... (640x1138)
 *         content/tour.json (frame count and chapter boundaries)
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT = path.join(ROOT, "public/tour");
const MANIFEST = path.join(ROOT, "content/tour.json");
const SETS = {
  l: { w: 1440, h: 810, q: 44 },
  p: { w: 640, h: 1138, q: 42 },
};

const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};

const pad = (n) => String(n).padStart(4, "0");
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const smooth = (t) => t * t * (3 - 2 * t);

function listClips(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => /\.(mp4|mov|webm|m4v)$/i.test(f))
    .sort()
    .map((f) => path.join(dir, f));
}

function resetOut() {
  for (const set of Object.keys(SETS)) {
    const dir = path.join(OUT, set);
    fs.rmSync(dir, { recursive: true, force: true });
    fs.mkdirSync(dir, { recursive: true });
  }
}

function writeManifest(source, count, chapters) {
  const manifest = {
    source,
    count,
    sets: Object.fromEntries(Object.entries(SETS).map(([k, s]) => [k, { w: s.w, h: s.h }])),
    chapters,
  };
  fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
  const bytes = (set) =>
    fs
      .readdirSync(path.join(OUT, set))
      .reduce((sum, f) => sum + fs.statSync(path.join(OUT, set, f)).size, 0);
  const mb = (b) => (b / 1024 / 1024).toFixed(1);
  console.log(
    `tour: ${count} frames, ${chapters.length} chapters (${source}); wide ${mb(bytes("l"))} MB, phone ${mb(bytes("p"))} MB`,
  );
}

/* ------------------------------------------------------------------ video */

function duration(file) {
  const out = execFileSync(
    "ffprobe",
    ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file],
    { encoding: "utf8" },
  );
  const d = parseFloat(out);
  if (!Number.isFinite(d) || d <= 0) throw new Error(`cannot read the duration of ${file}`);
  return d;
}

async function extract(clip, frames, set, startIndex) {
  const { w, h, q } = SETS[set];
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "tour-"));
  const d = duration(clip);
  execFileSync("ffmpeg", [
    "-v", "error", "-y", "-i", clip,
    "-vf", `fps=${(frames / d).toFixed(5)},scale=${w}:${h}:force_original_aspect_ratio=increase,crop=${w}:${h}`,
    "-frames:v", String(frames), "-q:v", "2",
    path.join(tmp, "%05d.jpg"),
  ]);
  const got = fs.readdirSync(tmp).sort();
  if (!got.length) throw new Error(`ffmpeg wrote no frames for ${clip}`);
  // fps rounding can leave the clip a frame short: repeat the last one so counts match across sets.
  for (let i = 0; i < frames; i++) {
    const src = path.join(tmp, got[Math.min(i, got.length - 1)]);
    await sharp(src).webp({ quality: q, effort: 5 }).toFile(path.join(OUT, set, `${pad(startIndex + i + 1)}.webp`));
  }
  fs.rmSync(tmp, { recursive: true, force: true });
}

async function fromVideo(clips) {
  const total = parseInt(opt("frames", "150"), 10);
  const portrait = listClips(path.join(ROOT, "media/tour-portrait"));
  const usePortrait = portrait.length === clips.length;
  if (portrait.length && !usePortrait) {
    console.warn(`media/tour-portrait has ${portrait.length} clips, media/tour has ${clips.length}: ignoring the portrait clips`);
  }
  const durations = clips.map(duration);
  const sum = durations.reduce((a, b) => a + b, 0);
  const counts = durations.map((d) => Math.max(12, Math.round((d / sum) * total)));

  resetOut();
  const chapters = [];
  let index = 0;
  for (let i = 0; i < clips.length; i++) {
    console.log(`clip ${i + 1}/${clips.length}: ${path.basename(clips[i])} -> ${counts[i]} frames`);
    await extract(clips[i], counts[i], "l", index);
    await extract(usePortrait ? portrait[i] : clips[i], counts[i], "p", index);
    chapters.push({ start: index, end: index + counts[i] });
    index += counts[i];
  }
  writeManifest("video", index, chapters);
}

/* ----------------------------------------------------------------- stills */

/** Load one photograph, graded, large enough that a push-in never upscales visibly. */
async function prepare(still, set, dir) {
  const { w, h } = SETS[set];
  const file = path.join(dir, still.file);
  const meta = await sharp(file).rotate().metadata();
  const sw = meta.autoOrient?.width ?? meta.width;
  const sh = meta.autoOrient?.height ?? meta.height;
  const baseW = Math.min(sw, (sh * w) / h); // widest window of the output's shape
  const scale = clamp((2.2 * w) / baseW, 1, 3);
  const W = Math.round(sw * scale);
  const H = Math.round(sh * scale);
  const g = still.grade ?? {};
  let img = sharp(file).rotate().resize(W, H, { kernel: "lanczos3" }).removeAlpha();
  // "soften" takes the edge off very fine texture, which otherwise triples the frame size.
  if (g.soften) img = img.blur(g.soften);
  const { data } = await img
    .modulate({ brightness: g.brightness ?? 1, saturation: g.saturation ?? 1 })
    .linear(g.contrast ?? 1.08, -(128 * ((g.contrast ?? 1.08) - 1)) + (g.lift ?? -6))
    .recomb([
      [1.05, 0, 0],
      [0, 1.0, 0],
      [0, 0, 0.9],
    ])
    .raw()
    .toBuffer({ resolveWithObject: true });
  return { data, W, H, winW: Math.min(W, (H * w) / h), still, set };
}

/** One frame of a push-in. v runs 0..1 across the still (and below 0 while it dissolves in). */
async function frame(base, v) {
  const { w, h } = SETS[base.set];
  const s = base.still;
  const move = (base.set === "p" && s.portrait) || s;
  const z = Math.max(1, lerp(move.from.z, move.to.z, v));
  const cx = lerp(move.from.x, move.to.x, v);
  const cy = lerp(move.from.y, move.to.y, v);
  const ww = Math.min(base.W, Math.round(base.winW / z));
  const hh = Math.min(base.H, Math.round((ww * h) / w));
  const left = Math.round(clamp(cx * base.W - ww / 2, 0, base.W - ww));
  const top = Math.round(clamp(cy * base.H - hh / 2, 0, base.H - hh));
  return sharp(base.data, { raw: { width: base.W, height: base.H, channels: 3 } })
    .extract({ left, top, width: ww, height: hh })
    .resize(w, h, { kernel: "lanczos3", fit: "fill" })
    .raw()
    .toBuffer();
}

function vignette(set, strength) {
  const { w, h } = SETS[set];
  const map = new Float32Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dx = (x / w - 0.5) * 2;
      const dy = (y / h - 0.5) * 2;
      const r = Math.sqrt(dx * dx + dy * dy) / Math.SQRT2;
      map[y * w + x] = 1 - strength * smooth(clamp((r - 0.35) / 0.65, 0, 1));
    }
  }
  return map;
}

async function fromStills() {
  const dir = path.join(ROOT, "media/stills");
  const cfgFile = path.join(dir, "tour.json");
  if (!fs.existsSync(cfgFile)) throw new Error("no clips in media/tour/ and no media/stills/tour.json: nothing to build");
  const cfg = JSON.parse(fs.readFileSync(cfgFile, "utf8"));
  const X = cfg.dissolve ?? 6;
  const stills = cfg.chapters.flatMap((c, ci) => c.stills.map((s) => ({ ...s, chapter: ci })));
  for (const s of stills) {
    if (!fs.existsSync(path.join(dir, s.file))) throw new Error(`missing ${path.join("media/stills", s.file)}`);
  }

  resetOut();
  const total = stills.reduce((n, s) => n + s.frames, 0);
  for (const set of Object.keys(SETS)) {
    const { w, h, q } = SETS[set];
    const vig = vignette(set, cfg.vignette ?? 0.5);
    let index = 0;
    let current = await prepare(stills[0], set, dir);
    for (let i = 0; i < stills.length; i++) {
      const next = i + 1 < stills.length ? await prepare(stills[i + 1], set, dir) : null;
      const n = stills[i].frames;
      for (let k = 0; k < n; k++) {
        const a = await frame(current, k / n);
        const fade = next && k >= n - X ? smooth((k - (n - X) + 1) / (X + 1)) : 0;
        const b = fade ? await frame(next, (k - n) / next.still.frames) : null;
        const out = Buffer.allocUnsafe(w * h * 3);
        for (let px = 0, i3 = 0; px < w * h; px++, i3 += 3) {
          const m = vig[px];
          for (let c = 0; c < 3; c++) {
            const val = b ? a[i3 + c] * (1 - fade) + b[i3 + c] * fade : a[i3 + c];
            out[i3 + c] = val * m;
          }
        }
        await sharp(out, { raw: { width: w, height: h, channels: 3 } })
          .webp({ quality: q, effort: 5 })
          .toFile(path.join(OUT, set, `${pad(index + 1)}.webp`));
        index++;
      }
      current = next;
      process.stdout.write(`\r${set}: ${index}/${total}`);
    }
    process.stdout.write("\n");
  }

  const chapters = [];
  let start = 0;
  cfg.chapters.forEach((c) => {
    const n = c.stills.reduce((sum, s) => sum + s.frames, 0);
    chapters.push({ start, end: start + n });
    start += n;
  });
  writeManifest("stills", total, chapters);
}

/* ------------------------------------------------------------------- main */

const clips = listClips(path.join(ROOT, "media/tour"));
try {
  if (clips.length && !flag("stills")) await fromVideo(clips);
  else await fromStills();
} catch (err) {
  console.error(`build-tour: ${err.message}`);
  process.exit(1);
}
