#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));

const transactional = plan.filter((x) => x.type === "transactional");
const informational = plan.filter((x) => x.type === "informational");

if (transactional.length !== 100) {
  throw new Error(`Expected 100 transactional, found ${transactional.length}`);
}
if (informational.length !== 1500) {
  throw new Error(`Expected 1500 informational, found ${informational.length}`);
}

const ids = new Set();
const slugs = new Set();
const keywords = new Set();
const transSlugs = new Set(transactional.map((t) => t.slug));

for (const item of plan) {
  if (ids.has(item.id)) throw new Error(`Duplicate id: ${item.id}`);
  ids.add(item.id);

  if (slugs.has(item.slug)) throw new Error(`Duplicate slug: ${item.slug}`);
  slugs.add(item.slug);

  const kw = item.primaryKeyword.trim().toLowerCase();
  if (keywords.has(kw)) throw new Error(`Duplicate primaryKeyword: ${kw}`);
  keywords.add(kw);

  if (!transSlugs.has(item.targetTransactionalSlug)) {
    throw new Error(`Invalid targetTransactionalSlug on ${item.slug}: ${item.targetTransactionalSlug}`);
  }

  if (item.type === "transactional") {
    if (item.requiresImage !== true || item.minWords !== 1100 || !item.uniqueVisualBrief) {
      throw new Error(`Invalid transactional config on ${item.slug}`);
    }
  } else {
    if (item.requiresImage !== false || item.minWords !== 850 || item.uniqueVisualBrief !== null) {
      throw new Error(`Invalid informational config on ${item.slug}`);
    }
  }
}

console.log(`✓ Validated data/seo-plan.json: ${transactional.length} transactional, ${informational.length} informational, ${plan.length} total, 0 duplicates, 0 cannibalization.`);
