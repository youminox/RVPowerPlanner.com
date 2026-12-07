import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CLUSTERS, CLUSTER_MAP, SITE_URL } from "@/lib/site";
import { getCompletedInCluster } from "@/lib/articles";
import Breadcrumbs from "@/components/Breadcrumbs";
import AmazonProductCard from "@/components/AmazonProductCard";
import { getClusterDefaultProduct } from "@/lib/amazon";

export const dynamicParams = false;

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster } = await params;
  const meta = CLUSTER_MAP[cluster];
  if (!meta) return {};
  return {
    title: meta.name,
    description: meta.description,
    alternates: { canonical: `${SITE_URL}/${meta.slug}/` },
  };
}

export default async function ClusterHubPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  const { cluster } = await params;
  const meta = CLUSTER_MAP[cluster];
  if (!meta) notFound();

  const items = getCompletedInCluster(cluster);
  const transactional = items.filter((i) => i.type === "transactional");
  const informational = items.filter((i) => i.type === "informational");
  const featuredProduct = getClusterDefaultProduct(cluster);

  return (
    <div className="pt-28 pb-20">
      <header className="border-b border-[var(--line)] bg-rvsky/60 pb-10">
        <div className="wrap max-w-5xl">
          <Breadcrumbs items={[{ name: meta.shortName, href: `/${meta.slug}/` }]} />
          <span className="eyebrow mt-5">{meta.eyebrow}</span>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-rvink sm:text-5xl">{meta.name}</h1>
          <p className="mt-4 max-w-3xl text-base text-[var(--muted)] sm:text-lg">{meta.description}</p>
        </div>
      </header>

      <div className="wrap mt-10 max-w-5xl">
        <AmazonProductCard
          badge={featuredProduct.badge}
          title={featuredProduct.title}
          subtitle={featuredProduct.subtitle}
          specs={featuredProduct.specs}
          queryUS={featuredProduct.queryUS}
          queryES={featuredProduct.queryES}
          ctaLabel={featuredProduct.ctaLabel}
        />

        {transactional.length > 0 && (
          <section className="mt-12">
            <h2 className="font-display text-2xl font-extrabold text-rvink">
              Buyer&apos;s Guides & Gear Comparisons ({transactional.length})
            </h2>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {transactional.map((a) => (
                <Link key={a.slug} href={`/${a.cluster}/${a.slug}/`} className="card spot block p-5">
                  <span className="rounded-full bg-rvsolar/20 px-2.5 py-0.5 text-[0.68rem] font-bold text-[#92400e]">
                    Buyer&apos;s Guide
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-rvink">{a.title}</h3>
                  <p className="mt-1.5 text-xs text-[var(--muted)]">{a.searchIntentSummary}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {informational.length > 0 && (
          <section className="mt-14">
            <h2 className="font-display text-2xl font-extrabold text-rvink">
              Technical Guides & Watt-Hour Calculators ({informational.length})
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {informational.map((a) => (
                <Link key={a.slug} href={`/${a.cluster}/${a.slug}/`} className="card spot block p-4">
                  <h3 className="font-display text-base font-bold text-rvink">{a.title}</h3>
                  <p className="mt-1.5 text-xs text-[var(--muted)]">{a.searchIntentSummary}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
