#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const IMAGES_DIR = path.join(ROOT, "public", "images", "transactional");

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));

function countWords(article) {
  const parts = [article.title, article.metaDescription, article.directAnswer];
  for (const s of article.sections || []) {
    parts.push(s.heading, ...(s.paragraphs || []));
    if (s.list?.items) parts.push(...s.list.items);
  }
  for (const p of article.products || []) {
    parts.push(p.name, p.bestFor, p.review, ...(p.specs || []), ...(p.pros || []), ...(p.cons || []));
  }
  if (article.buyingGuide) {
    parts.push(article.buyingGuide.heading, ...(article.buyingGuide.paragraphs || []));
  }
  for (const f of article.faqs || []) {
    parts.push(f.question, f.answer);
  }
  if (article.dataTable) {
    parts.push(...(article.dataTable.headers || []), ...(article.dataTable.rows || []).flat());
  }
  if (article.comparisonTable) {
    parts.push(...(article.comparisonTable.headers || []), ...(article.comparisonTable.rows || []).flat());
  }
  return parts
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

let checked = 0;
const errors = [];

for (const item of plan) {
  const file = path.join(ARTICLES_DIR, `${item.slug}.json`);
  if (!fs.existsSync(file)) {
    if (item.status === "completed") errors.push(`Missing file for completed item: ${item.slug}`);
    continue;
  }

  const article = JSON.parse(fs.readFileSync(file, "utf8"));
  const words = countWords(article);
  checked++;

  if (item.type === "informational") {
    if (words < 850) errors.push(`Informational too short (${words} < 850): ${item.slug}`);
    if (article.imagePath || JSON.stringify(article).includes("<img")) {
      errors.push(`Informational contains forbidden image: ${item.slug}`);
    }
  } else {
    if (words < 1100) errors.push(`Transactional too short (${words} < 1100): ${item.slug}`);
    const imgFile = path.join(IMAGES_DIR, `${item.slug}.webp`);
    if (!fs.existsSync(imgFile)) {
      errors.push(`Missing transactional image: ${imgFile}`);
    } else if (fs.statSync(imgFile).size >= 100 * 1024) {
      errors.push(`Transactional image >= 100 KB: ${imgFile}`);
    }
  }
}

if (errors.length > 0) {
  console.error(`Audit failed (${errors.length} errors):\n` + errors.slice(0, 20).join("\n"));
  process.exit(1);
}

console.log(`✓ Audited ${checked} articles: 100% pass word-count, image-rule, and < 100 KB constraints.`);
