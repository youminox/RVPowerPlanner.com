#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const OUT_DIR = path.join(ROOT, "public", "images", "transactional");
const IMAGE_ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/rvpowerplanner-images";
const MAX_BYTES = 100 * 1024; // Strictly < 100 KB

fs.mkdirSync(OUT_DIR, { recursive: true });
if (!fs.existsSync(USED_PROMPTS_PATH)) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify([], null, 2));
}

function loadJson(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function buildUniquePrompt(item, usedPrompts) {
  const brief = item.uniqueVisualBrief || {
    subject: item.amazonProductFocus,
    action: "installed in an off-grid RV power compartment",
    setting: "American Southwest BLM campsite",
    lighting: "natural golden hour sunlight",
    palette: "warm desert earth, brushed aluminum, matte black",
    cameraAngle: "eye-level three-quarter editorial shot",
  };

  // Enforce anti-similarity against previous entries
  const recentCombos = new Set(
    usedPrompts.slice(-25).map((u) => `${u.setting}|${u.lighting}|${u.cameraAngle}`)
  );
  let setting = brief.setting;
  let cameraAngle = brief.cameraAngle;
  if (recentCombos.has(`${setting}|${brief.lighting}|${cameraAngle}`)) {
    cameraAngle = `${cameraAngle}, slightly wider environmental framing`;
  }

  const prompt = [
    `Realistic editorial photograph, ${cameraAngle}.`,
    `Subject: ${brief.subject} ${brief.action}.`,
    `Setting: ${setting}.`,
    `Lighting: ${brief.lighting}. Color palette: ${brief.palette}.`,
    "Sharp focus, authentic textures, realistic RV hardware photography, no text, no watermarks, no overlaid labels, no distorted letters, no AI plastic look.",
  ].join(" ");

  return { prompt, brief: { ...brief, setting, cameraAngle } };
}

async function compressUnder100KB(rawBuffer, outFile) {
  const widths = [800, 720, 640];
  const qualities = [72, 60, 50, 42, 35];

  for (const width of widths) {
    for (const quality of qualities) {
      const buf = await sharp(rawBuffer)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality, effort: 6 })
        .toBuffer();
      if (buf.length < MAX_BYTES) {
        fs.writeFileSync(outFile, buf);
        const meta = await sharp(buf).metadata();
        return { bytes: buf.length, width: meta.width, height: meta.height };
      }
    }
  }
  throw new Error(`Could not compress ${outFile} below 100 KB`);
}

async function main() {
  const args = process.argv.slice(2);
  const slugFilter = args.find((a) => a.startsWith("--slug="))?.split("=")[1];
  const limitArg = Number(args.find((a) => a.startsWith("--limit="))?.split("=")[1] || "0");

  const plan = loadJson(PLAN_PATH);
  const usedPrompts = loadJson(USED_PROMPTS_PATH);

  const candidates = plan.filter((item) => {
    if (item.type !== "transactional" || item.requiresImage !== true) return false;
    if (slugFilter && item.slug !== slugFilter) return false;
    const outFile = path.join(OUT_DIR, `${item.slug}.webp`);
    if (fs.existsSync(outFile) && fs.statSync(outFile).size < MAX_BYTES) return false;
    return true;
  });

  const batch = limitArg > 0 ? candidates.slice(0, limitArg) : candidates;
  if (batch.length === 0) {
    console.log("No pending transactional images to generate.");
    return;
  }

  console.log(`Generating ${batch.length} transactional images (< 100 KB, gpt-image-2.5-flare, quality: low)...`);

  for (const item of batch) {
    // Hard guard: never call API for informational items
    if (item.type !== "transactional" || !item.requiresImage) {
      throw new Error(`Refusing image generation for non-transactional slug: ${item.slug}`);
    }

    const { prompt, brief } = buildUniquePrompt(item, usedPrompts);
    const res = await fetch(IMAGE_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, size: "1536x1024" }),
    });
    const data = await res.json();
    if (!res.ok || !data.ok || !data.b64_json) {
      throw new Error(`Image API failed for ${item.slug} (HTTP ${res.status}): ${data.error || JSON.stringify(data)}`);
    }

    const rawBuf = Buffer.from(data.b64_json, "base64");
    const outFile = path.join(OUT_DIR, `${item.slug}.webp`);
    const stats = await compressUnder100KB(rawBuf, outFile);

    usedPrompts.push({
      slug: item.slug,
      subject: brief.subject,
      action: brief.action,
      setting: brief.setting,
      lighting: brief.lighting,
      palette: brief.palette,
      cameraAngle: brief.cameraAngle,
      bytes: stats.bytes,
      createdAt: new Date().toISOString(),
    });
    fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(usedPrompts, null, 2));

    console.log(`✓ ${item.slug}.webp -> ${(stats.bytes / 1024).toFixed(1)} KB (${stats.width}x${stats.height})`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
