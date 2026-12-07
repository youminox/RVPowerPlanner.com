import Link from "next/link";

const SCENARIOS = [
  {
    region: "Quartzsite & Arizona BLM",
    rig: "Travel Trailer · 200Ah LiFePO4 + 400W Solar",
    nights: "14+ Nights",
    summary: "High winter sun hours (5.5–6.0h/day) easily replenish a 12V fridge, Starlink, and evening laptops with zero generator noise.",
    href: "/us-boondocking-regions/",
  },
  {
    region: "Utah National Forest & Moab",
    rig: "Class B Van · 300Ah LiFePO4 + 40A DC-DC",
    nights: "7–10 Nights",
    summary: "Alternator DC-DC charging tops up the house bank between trailheads while rooftop solar covers daytime remote work.",
    href: "/boondocking-setups/",
  },
  {
    region: "Pacific Northwest & Forest Shade",
    rig: "Class C · 200Ah + 200W Portable Suitcase",
    nights: "5–7 Nights",
    summary: "Long 40-foot solar extension cables let you park under cool Douglas firs while placing portable panels in a sunny clearing.",
    href: "/rv-solar-panels/",
  },
];

export default function MomentsCarousel() {
  return (
    <section className="py-20">
      <div className="wrap">
        <div className="max-w-2xl" data-reveal>
          <span className="eyebrow">Real US Boondocking Scenarios</span>
          <h2 className="section-title mt-3 text-rvink">Tested Across American Public Lands</h2>
          <p className="mt-3 text-[var(--muted)]">
            Your off-grid autonomy changes dramatically by season, shade cover, and driving frequency. Explore regional power benchmarks below.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {SCENARIOS.map((s, idx) => (
            <div key={s.region} data-reveal data-reveal-delay={idx} className="card spot flex flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-rvsky px-3 py-1 text-xs font-bold text-rvtealdeep">{s.region}</span>
                  <span className="font-display text-sm font-extrabold text-rvsolar">{s.nights}</span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-rvink">{s.rig}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{s.summary}</p>
              </div>
              <Link href={s.href} className="mt-5 inline-flex text-sm font-bold text-rvtealdeep hover:underline">
                View regional guides →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
