import fs from "node:fs";
import path from "node:path";

export interface SeoPlanItem {
  id: number;
  type: "transactional" | "informational";
  cluster: string;
  slug: string;
  primaryKeyword: string;
  searchIntentSummary: string;
  title: string;
  targetTransactionalSlug: string;
  amazonProductFocus: string;
  minWords: number;
  requiresImage: boolean;
  uniqueVisualBrief: {
    subject: string;
    action: string;
    setting: string;
    lighting: string;
    palette: string;
    cameraAngle: string;
  } | null;
  status: "pending" | "completed";
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  list?: { ordered?: boolean; items: string[] };
}

export interface ArticleTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface TransactionalProductReview {
  name: string;
  badge: string;
  bestFor: string;
  specs: string[];
  pros: string[];
  cons: string[];
  review: string;
  asinUS?: string;
  asinES?: string;
  queryUS: string;
  queryES: string;
  ctaLabel: string;
  priceTier: string;
}

export interface ArticleData {
  id: number;
  type: "transactional" | "informational";
  cluster: string;
  slug: string;
  title: string;
  metaDescription: string;
  primaryKeyword: string;
  updatedAt: string;
  readingTimeMinutes: number;
  wordCount: number;
  directAnswer: string;
  sections: ArticleSection[];
  dataTable?: ArticleTable;
  amazonRecommendation: {
    badge: string;
    title: string;
    subtitle: string;
    specs: string[];
    queryUS: string;
    queryES: string;
    ctaLabel: string;
  };
  targetTransactionalSlug: string;
  relatedSlugs: string[];
  faqs: ArticleFaq[];
  // Transactional-only fields:
  imagePath?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  comparisonTable?: {
    headers: string[];
    rows: string[][];
  };
  products?: TransactionalProductReview[];
  buyingGuide?: {
    heading: string;
    paragraphs: string[];
  };
}

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const ARTICLES_DIR = path.join(process.cwd(), "src", "content", "articles");

let cachedPlan: SeoPlanItem[] | null = null;

export function getSeoPlan(): SeoPlanItem[] {
  if (cachedPlan) return cachedPlan;
  if (!fs.existsSync(PLAN_PATH)) return [];
  const raw = fs.readFileSync(PLAN_PATH, "utf8");
  cachedPlan = JSON.parse(raw) as SeoPlanItem[];
  return cachedPlan;
}

export function getCompletedArticlesMeta(): SeoPlanItem[] {
  return getSeoPlan().filter((item) => {
    if (item.status !== "completed") return false;
    return fs.existsSync(path.join(ARTICLES_DIR, `${item.slug}.json`));
  });
}

export function getCompletedInCluster(cluster: string): SeoPlanItem[] {
  return getCompletedArticlesMeta().filter((item) => item.cluster === cluster);
}

export function getArticleBySlug(slug: string): ArticleData | null {
  const file = path.join(ARTICLES_DIR, `${slug}.json`);
  if (!fs.existsSync(file)) return null;
  try {
    return JSON.parse(fs.readFileSync(file, "utf8")) as ArticleData;
  } catch {
    return null;
  }
}

export function getSiblingLinks(article: ArticleData): { slug: string; title: string; cluster: string; type: string }[] {
  const plan = getCompletedArticlesMeta();
  const bySlug = new Map(plan.map((p) => [p.slug, p]));
  const results: { slug: string; title: string; cluster: string; type: string }[] = [];

  if (article.targetTransactionalSlug && article.targetTransactionalSlug !== article.slug) {
    const target = bySlug.get(article.targetTransactionalSlug);
    if (target) {
      results.push({ slug: target.slug, title: target.title, cluster: target.cluster, type: target.type });
    }
  }

  for (const s of article.relatedSlugs || []) {
    if (s === article.slug) continue;
    const item = bySlug.get(s);
    if (item && !results.some((r) => r.slug === item.slug)) {
      results.push({ slug: item.slug, title: item.title, cluster: item.cluster, type: item.type });
    }
  }

  if (results.length < 3) {
    for (const item of plan) {
      if (item.cluster === article.cluster && item.slug !== article.slug && !results.some((r) => r.slug === item.slug)) {
        results.push({ slug: item.slug, title: item.title, cluster: item.cluster, type: item.type });
        if (results.length >= 4) break;
      }
    }
  }

  return results;
}
