import Link from "next/link";
import type { ArticleData } from "@/lib/articles";
import { CLUSTER_MAP, SITE_OWNER, SITE_URL } from "@/lib/site";
import Breadcrumbs, { JsonLd } from "./Breadcrumbs";
import ReadingProgress from "./ReadingProgress";
import AmazonProductCard from "./AmazonProductCard";
import ComparisonTable from "./ComparisonTable";
import AdSenseSlot from "./AdSenseSlot";

export default function InformationalArticleLayout({
  article,
  siblings,
}: {
  article: ArticleData;
  siblings: { slug: string; title: string; cluster: string; type: string }[];
}) {
  const clusterMeta = CLUSTER_MAP[article.cluster];
  const canonicalUrl = `${SITE_URL}/${article.cluster}/${article.slug}/`;

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    dateModified: article.updatedAt,
    datePublished: article.updatedAt,
    mainEntityOfPage: canonicalUrl,
    author: { "@type": "Person", name: SITE_OWNER },
    publisher: { "@id": `${SITE_URL}/#org` },
    inLanguage: "en-US",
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
      <JsonLd data={faqLd} />

      <article className="pt-28 pb-16">
        {/* Clean typographic header — strictly NO images on informational articles */}
        <header className="border-b border-[var(--line)] bg-gradient-to-b from-rvsky/70 to-white pb-10">
          <div className="wrap max-w-4xl">
            <Breadcrumbs
              items={[
                { name: clusterMeta?.shortName || article.cluster, href: `/${article.cluster}/` },
                { name: article.title, href: `/${article.cluster}/${article.slug}/` },
              ]}
            />
            <div className="mt-5 flex flex-wrap items-center gap-2.5 text-xs font-semibold">
              <span className="rounded-full bg-rvteal/10 px-3 py-1 text-rvtealdeep">
                {clusterMeta?.eyebrow || "Technical Guide"}
              </span>
              <span className="text-[var(--muted)]">{article.readingTimeMinutes} min read</span>
              <span className="text-[var(--muted)]">· Updated {article.updatedAt}</span>
            </div>
            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-rvink sm:text-5xl">
              {article.title}
            </h1>
            <p className="mt-4 text-base text-[var(--muted)] sm:text-lg">{article.metaDescription}</p>
          </div>
        </header>

        <div className="wrap mt-10 max-w-4xl">
          {/* Direct Answer Box (50-60 words for Featured Snippets & AI Overviews) */}
          <div className="rounded-2xl border-l-4 border-rvteal bg-rvsky/60 p-5 sm:p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-rvtealdeep">Quick Answer</p>
            <p className="mt-2 text-base font-medium leading-relaxed text-rvink">{article.directAnswer}</p>
          </div>

          <AdSenseSlot />

          <div className="prose-fx mt-8">
            {article.sections.map((sec, idx) => (
              <section key={idx}>
                <h2>{sec.heading}</h2>
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
                {sec.list &&
                  (sec.list.ordered ? (
                    <ol>
                      {sec.list.items.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ol>
                  ) : (
                    <ul>
                      {sec.list.items.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  ))}
                {idx === 1 && article.dataTable && (
                  <ComparisonTable
                    headers={article.dataTable.headers}
                    rows={article.dataTable.rows}
                    caption={article.dataTable.caption}
                  />
                )}
              </section>
            ))}

            {article.sections.length < 2 && article.dataTable && (
              <ComparisonTable
                headers={article.dataTable.headers}
                rows={article.dataTable.rows}
                caption={article.dataTable.caption}
              />
            )}
          </div>

          {/* Contextual Amazon Product Card */}
          <AmazonProductCard
            badge={article.amazonRecommendation.badge}
            title={article.amazonRecommendation.title}
            subtitle={article.amazonRecommendation.subtitle}
            specs={article.amazonRecommendation.specs}
            queryUS={article.amazonRecommendation.queryUS}
            queryES={article.amazonRecommendation.queryES}
            ctaLabel={article.amazonRecommendation.ctaLabel}
          />

          <AdSenseSlot />

          {/* Calculator CTA */}
          <div className="my-8 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#08131A] p-6 text-white sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-rvsolar">Run Your Exact Numbers</p>
              <p className="mt-1 font-display text-lg font-bold">
                Test this setup in the RVPowerPlanner Autonomy Calculator
              </p>
            </div>
            <Link href="/#calculator" className="btn btn-solar shrink-0 text-sm">
              Open Calculator →
            </Link>
          </div>

          {/* FAQs */}
          <section className="mt-12">
            <h2 className="font-display text-2xl font-extrabold text-rvink">Frequently Asked Questions</h2>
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
              <h2 className="font-display text-xl font-extrabold text-rvink">Related Off-Grid Power Guides</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {siblings.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/${s.cluster}/${s.slug}/`}
                    className="card spot block p-4"
                  >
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
