import Link from "next/link";
import ClientEffects from "@/components/ClientEffects";
import Hero from "@/components/home/Hero";
import RVPowerCalculator from "@/components/home/RVPowerCalculator";
import DayNightSlider from "@/components/home/DayNightSlider";
import ScrollStory from "@/components/home/ScrollStory";
import PowerOrbit from "@/components/home/PowerOrbit";
import AutonomyCounters from "@/components/home/AutonomyCounters";
import MomentsCarousel from "@/components/home/MomentsCarousel";
import UpgradeBudgetBlock from "@/components/home/UpgradeBudgetBlock";
import AdSenseSlot from "@/components/AdSenseSlot";
import { CLUSTERS, CLUSTER_MAP } from "@/lib/site";
import { getCompletedArticlesMeta } from "@/lib/articles";

export default function HomePage() {
  const allCompleted = getCompletedArticlesMeta();
  const transactionalAll = allCompleted.filter((a) => a.type === "transactional");
  const pickedSlugs = new Set<string>();
  const featuredTransactional = [];

  // Pick 1 featured transactional guide from each of the 10 clusters first
  for (const c of CLUSTERS) {
    const match = transactionalAll.find((a) => a.cluster === c.slug && !pickedSlugs.has(a.slug));
    if (match) {
      featuredTransactional.push(match);
      pickedSlugs.add(match.slug);
    }
  }
  // Fill up to 12 cards for a balanced 3-column grid
  for (const a of transactionalAll) {
    if (featuredTransactional.length >= 12) break;
    if (!pickedSlugs.has(a.slug)) {
      featuredTransactional.push(a);
      pickedSlugs.add(a.slug);
    }
  }

  return (
    <>
      <ClientEffects />
      <Hero />
      <RVPowerCalculator />
      <div className="wrap">
        <AdSenseSlot />
      </div>
      <DayNightSlider />
      <ScrollStory />
      <PowerOrbit />
      <AutonomyCounters />
      <MomentsCarousel />
      <UpgradeBudgetBlock />

      {/* Cluster Directory */}
      <section className="py-20">
        <div className="wrap">
          <div className="max-w-2xl">
            <span className="eyebrow">10 Off-Grid Knowledge Silos</span>
            <h2 className="section-title mt-3 text-rvink">Browse All RV Power & Boondocking Guides</h2>
            <p className="mt-3 text-[var(--muted)]">
              Explore technical tutorials, appliance wattage benchmarks, and side-by-side buyer&apos;s guides across every RV power category.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {CLUSTERS.map((c) => (
              <Link key={c.slug} href={`/${c.slug}/`} className="card spot flex flex-col justify-between p-5">
                <div>
                  <span className="text-[0.68rem] font-bold uppercase tracking-wider text-rvtealdeep">{c.eyebrow}</span>
                  <h3 className="mt-1.5 font-display text-base font-bold text-rvink">{c.shortName}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">{c.description}</p>
                </div>
                <span className="mt-4 text-xs font-bold text-rvtealdeep">Explore →</span>
              </Link>
            ))}
          </div>

          {featuredTransactional.length > 0 && (
            <div className="mt-16">
              <div className="max-w-2xl">
                <span className="eyebrow">Gear Comparisons &amp; Reviews</span>
                <h3 className="mt-2 font-display text-2xl font-extrabold text-rvink sm:text-3xl">
                  Featured RV Power Buyer&apos;s Guides
                </h3>
                <p className="mt-2 text-sm text-[var(--muted)]">
                  Side-by-side comparisons of auxiliary LiFePO4 batteries, portable solar panels, 30A power stations, and shunt monitors.
                </p>
              </div>
              <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {featuredTransactional.map((a) => (
                  <Link
                    key={a.slug}
                    href={`/${a.cluster}/${a.slug}/`}
                    className="card spot group flex flex-col overflow-hidden"
                  >
                    <div className="aspect-[3/2] w-full overflow-hidden bg-rvsky">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`/images/transactional/${a.slug}.webp`}
                        alt={a.title}
                        width={800}
                        height={533}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <span className="inline-block rounded-full bg-rvsolar/20 px-2.5 py-0.5 text-[0.68rem] font-bold uppercase tracking-wider text-[#92400e]">
                          {CLUSTER_MAP[a.cluster]?.shortName || "Buyer's Guide"}
                        </span>
                        <p className="mt-2 font-display text-base font-bold text-rvink group-hover:text-rvtealdeep">
                          {a.title}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">{a.searchIntentSummary}</p>
                      </div>
                      <span className="mt-4 text-xs font-bold text-rvtealdeep">Read Comparison →</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
