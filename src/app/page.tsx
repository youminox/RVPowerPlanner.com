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
import { CLUSTERS } from "@/lib/site";
import { getCompletedArticlesMeta } from "@/lib/articles";

export default function HomePage() {
  const recentArticles = getCompletedArticlesMeta().slice(0, 6);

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

          {recentArticles.length > 0 && (
            <div className="mt-14">
              <h3 className="font-display text-2xl font-extrabold text-rvink">Latest Published Guides</h3>
              <div className="mt-5 grid gap-5 md:grid-cols-3">
                {recentArticles.map((a) => (
                  <Link key={a.slug} href={`/${a.cluster}/${a.slug}/`} className="card spot block p-5">
                    <span className="text-[0.68rem] font-bold uppercase tracking-wider text-rvsolar">
                      {a.type === "transactional" ? "Buyer's Guide" : "Technical Guide"}
                    </span>
                    <p className="mt-1.5 font-display text-base font-bold text-rvink">{a.title}</p>
                    <p className="mt-2 text-xs text-[var(--muted)]">{a.searchIntentSummary}</p>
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
