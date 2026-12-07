import Link from "next/link";
import type { ArticleData } from "@/lib/articles";
import { CLUSTER_MAP, SITE_OWNER, SITE_URL } from "@/lib/site";
import Breadcrumbs, { JsonLd } from "./Breadcrumbs";
import ReadingProgress from "./ReadingProgress";
import AmazonProductCard from "./AmazonProductCard";
import ComparisonTable from "./ComparisonTable";
import AdSenseSlot from "./AdSenseSlot";

export default function TransactionalArticleLayout({
  article,
  siblings,
}: {
  article: ArticleData;
  siblings: { slug: string; title: string; cluster: string; type: string }[];
}) {
  const clusterMeta = CLUSTER_MAP[article.cluster];
  const canonicalUrl = `${SITE_URL}/${article.cluster}/${article.slug}/`;
  const products = article.products || [];

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    image: article.imagePath ? `${SITE_URL}${article.imagePath}` : undefined,
    dateModified: article.updatedAt,
    datePublished: article.updatedAt,
    mainEntityOfPage: canonicalUrl,
    author: { "@type": "Person", name: SITE_OWNER },
    publisher: { "@id": `${SITE_URL}/#org` },
    inLanguage: "en-US",
  };

  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Product",
        name: p.name,
        description: p.review.slice(0, 160),
      },
    })),
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: article.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      <ReadingProgress />
      <JsonLd data={articleLd} />
      <JsonLd data={itemListLd} />
      <JsonLd data={faqLd} />

      <article className="pt-28 pb-16">
        <header className="border-b border-[var(--line)] bg-gradient-to-b from-[#08131A] to-[#0f2430] pb-12 pt-6 text-white">
          <div className="wrap max-w-5xl">
            <Breadcrumbs
              dark
              items={[
                { name: clusterMeta?.shortName || article.cluster, href: `/${article.cluster}/` },
                { name: article.title, href: `/${article.cluster}/${article.slug}/` },
              ]}
            />
            <div className="mt-5 flex flex-wrap items-center gap-2.5 text-xs font-semibold">
              <span className="rounded-full bg-rvsolar/20 px-3 py-1 text-rvsolar">
                Commercial Buyer&apos;s Guide
              </span>
              <span className="text-white/70">{article.readingTimeMinutes} min read</span>
              <span className="text-white/70">· Updated {article.updatedAt}</span>
            </div>
            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              {article.title}
            </h1>
            <p className="mt-4 max-w-3xl text-base text-white/80 sm:text-lg">{article.metaDescription}</p>
            <p className="mt-3 text-xs text-white/60">
              Affiliate Disclosure: We may earn a commission from Amazon purchases made via links on this page at no extra cost to you.
            </p>
          </div>
        </header>

        <div className="wrap mt-10 max-w-5xl">
          {/* Quick Verdict */}
          <div className="rounded-2xl border-l-4 border-rvsolar bg-rvcream/30 p-5 sm:p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#92400e]">Top Recommendation Summary</p>
            <p className="mt-2 text-base font-medium leading-relaxed text-rvink">{article.directAnswer}</p>
          </div>

          {/* Above-the-fold Comparison Table */}
          {article.comparisonTable && (
            <section className="mt-8">
              <h2 className="font-display text-2xl font-extrabold text-rvink">Quick Comparison Table</h2>
              <ComparisonTable
                headers={article.comparisonTable.headers}
                rows={article.comparisonTable.rows}
              />
            </section>
          )}

          {/* Realistic .webp < 100 KB Image (Transactional Only) */}
          {article.imagePath && (
            <figure className="my-8 overflow-hidden rounded-2xl border border-[var(--line)] bg-rvsky">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={article.imagePath}
                alt={article.imageAlt || article.title}
                width={article.imageWidth || 800}
                height={article.imageHeight || 533}
                className="h-auto w-full object-cover"
              />
            </figure>
          )}

          <AdSenseSlot />

          {/* Detailed Product Reviews */}
          <section className="mt-10 space-y-8">
            <h2 className="font-display text-2xl font-extrabold text-rvink sm:text-3xl">
              In-Depth Gear Reviews & Boondocking Benchmarks
            </h2>

            {products.map((p, idx) => (
              <div key={p.name} className="rounded-3xl border border-[var(--line)] bg-white p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-rvteal/10 px-3 py-1 text-xs font-bold text-rvtealdeep">
                    #{idx + 1} · {p.badge}
                  </span>
                  <span className="font-display text-sm font-bold text-rvink">{p.priceTier}</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-extrabold text-rvink">{p.name}</h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                  Best For: {p.bestFor}
                </p>

                <p className="mt-4 text-base leading-relaxed text-[#1f3340]">{p.review}</p>

                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-xl bg-rvsky/60 p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-rvink">Key Specs</p>
                    <ul className="mt-2 space-y-1 text-xs text-[var(--muted)]">
                      {p.specs.map((s) => (
                        <li key={s}>• {s}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl bg-[#f0fdf4] p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#166534]">Pros</p>
                    <ul className="mt-2 space-y-1 text-xs text-[#14532d]">
                      {p.pros.map((pr) => (
                        <li key={pr}>+ {pr}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl bg-[#fef2f2] p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#991b1b]">Cons</p>
                    <ul className="mt-2 space-y-1 text-xs text-[#7f1d1d]">
                      {p.cons.map((c) => (
                        <li key={c}>– {c}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-5">
                  <AmazonProductCard
                    badge={p.badge}
                    title={p.name}
                    subtitle={`Best for: ${p.bestFor}`}
                    specs={p.specs.slice(0, 2)}
                    queryUS={p.queryUS}
                    queryES={p.queryES}
                    asinUS={p.asinUS}
                    asinES={p.asinES}
                    ctaLabel={p.ctaLabel}
                  />
                </div>
              </div>
            ))}
          </section>

          {/* Buying Guide */}
          {article.buyingGuide && (
            <section className="prose-fx mt-12 rounded-3xl border border-[var(--line)] bg-rvsky/40 p-6 sm:p-8">
              <h2 className="!mt-0">{article.buyingGuide.heading}</h2>
              {article.buyingGuide.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </section>
          )}

          {/* Additional Sections if present */}
          {article.sections.length > 0 && (
            <div className="prose-fx mt-8">
              {article.sections.map((sec, idx) => (
                <section key={idx}>
                  <h2>{sec.heading}</h2>
                  {sec.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </section>
              ))}
            </div>
          )}

          <AdSenseSlot />

          {/* Buyer FAQs */}
          <section className="mt-12">
            <h2 className="font-display text-2xl font-extrabold text-rvink">Buyer FAQs</h2>
            <div className="mt-4 space-y-4">
              {article.faqs.map((f) => (
                <div key={f.question} className="rounded-2xl border border-[var(--line)] bg-white p-5">
                  <h3 className="font-display text-base font-bold text-rvink">{f.question}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{f.answer}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Silo Internal Linking */}
          {siblings.length > 0 && (
            <section className="mt-12 border-t border-[var(--line)] pt-8">
              <h2 className="font-display text-xl font-extrabold text-rvink">Related Guides & Deep Dives</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {siblings.map((s) => (
                  <Link key={s.slug} href={`/${s.cluster}/${s.slug}/`} className="card spot block p-4">
                    <span className="text-[0.68rem] font-bold uppercase tracking-wider text-rvtealdeep">
                      {s.type === "transactional" ? "Buyer's Guide" : "Technical Guide"}
                    </span>
                    <p className="mt-1 font-display text-sm font-bold text-rvink">{s.title}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
    </>
  );
}
