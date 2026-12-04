#!/usr/bin/env node
/**
 * Crops, grades and resizes the section photographs listed in media/stills/photos.json
 * into public/img/<name>-<width>.webp.
 *
 *   node scripts/build-photos.mjs
 *
 * To swap in the hotel's own photographs: drop the file in media/stills/, point the
 * entry's "file" at it, set "focal" to the subject (0..1 from the top left) and run again.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const DIR = path.join(ROOT, "media/stills");
const OUT = path.join(ROOT, "public/img");
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

const list = JSON.parse(fs.readFileSync(path.join(DIR, "photos.json"), "utf8"));
fs.mkdirSync(OUT, { recursive: true });

for (const p of list) {
  const file = path.join(DIR, p.file);
  const meta = await sharp(file).rotate().metadata();
  const sw = meta.autoOrient?.width ?? meta.width;
  const sh = meta.autoOrient?.height ?? meta.height;
  const [aw, ah] = p.aspect;
  const zoom = p.zoom ?? 1;
  let cw = Math.min(sw, (sh * aw) / ah) / zoom;
  let ch = (cw * ah) / aw;
  cw = Math.round(cw);
  ch = Math.min(sh, Math.round(ch));
  const left = Math.round(clamp(p.focal.x * sw - cw / 2, 0, sw - cw));
  const top = Math.round(clamp(p.focal.y * sh - ch / 2, 0, sh - ch));
  const g = p.grade ?? {};
  const contrast = g.contrast ?? 1.06;

  for (const w of p.widths) {
    const h = Math.round((w * ah) / aw);
    let img = sharp(file)
      .rotate()
      .extract({ left, top, width: cw, height: ch })
      .resize(w, h, { kernel: "lanczos3", fit: "fill" })
      .removeAlpha()
      .modulate({ brightness: g.brightness ?? 1, saturation: g.saturation ?? 1 })
      .linear(contrast, -(128 * (contrast - 1)) + (g.lift ?? 0))
      .recomb([
        [1.04, 0, 0],
        [0, 1.0, 0],
        [0, 0, 0.93],
      ]);
    if (p.vignette) {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs><radialGradient id="v" cx="${p.focal.vx ?? 0.5}" cy="${p.focal.vy ?? 0.5}" r="0.75"><stop offset="0.35" stop-color="#120d0a" stop-opacity="0"/><stop offset="1" stop-color="#120d0a" stop-opacity="${p.vignette}"/></radialGradient></defs><rect width="100%" height="100%" fill="url(#v)"/></svg>`;
      img = sharp(await img.png().toBuffer()).composite([{ input: Buffer.from(svg) }]);
    }
    const out = path.join(OUT, `${p.name}-${w}.webp`);
    await img.webp({ quality: 78, effort: 5 }).toFile(out);
    console.log(`${p.name}-${w}.webp  ${w}x${h}  ${(fs.statSync(out).size / 1024).toFixed(0)} KB`);
  }
}

// The share image for link previews.
const lead = list[0];
await sharp(path.join(DIR, lead.file))
  .rotate()
  .resize(1200, 630, { fit: "cover", position: "centre" })
  .modulate({ brightness: 0.95, saturation: 1.06 })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(path.join(ROOT, "public/share.jpg"));
console.log("share.jpg  1200x630");
