"use client";

import { RV_CATALOG, buildAmazonUrl, detectUserAmazonRegion } from "@/lib/amazon";

const TIERS = [
  {
    name: "Weekend Boondocker",
    budget: "~$350–$500",
    nights: "2–3 Nights",
    desc: "Drop-in 100Ah LiFePO4 battery + 500A shunt monitor to replace aging lead-acid and track real amp-hours.",
    product: RV_CATALOG.LIFEPO4_100AH,
  },
  {
    name: "Remote-Work Week",
    budget: "~$750–$1,050",
    nights: "5–10 Nights",
    desc: "200Ah LiFePO4 bank + 200W portable solar suitcase for Starlink, laptops, CPAP, and 12V refrigeration.",
    product: RV_CATALOG.PORTABLE_SOLAR_200W,
    featured: true,
  },
  {
    name: "Zero-Rewire Backup",
    budget: "~$1,100–$1,450",
    nights: "3–5 Nights (30A AC)",
    desc: "2048Wh LiFePO4 power station with built-in 30A TT-30R RV outlet—plug your shore cord straight in.",
    product: RV_CATALOG.POWER_STATION_2000WH,
  },
];

export default function UpgradeBudgetBlock() {
  const region = typeof window !== "undefined" ? detectUserAmazonRegion() : "US";

  return (
    <section className="bg-rvsky/60 py-20">
      <div className="wrap">
        <div className="max-w-2xl" data-reveal>
          <span className="eyebrow">Upgrade Tiers</span>
          <h2 className="section-title mt-3 text-rvink">Compare Off-Grid Power Upgrades by Budget</h2>
          <p className="mt-3 text-[var(--muted)]">
            Not sure where your next dollar buys the most nights? Compare the three most cost-effective RV power upgrades.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {TIERS.map((t) => (
            <div
              key={t.name}
              className={`card flex flex-col justify-between p-6 ${
                t.featured ? "border-2 border-rvteal ring-4 ring-rvteal/10" : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-rvtealdeep">{t.nights}</span>
                  {t.featured && (
                    <span className="rounded-full bg-rvsolar px-2.5 py-0.5 text-[0.7rem] font-bold text-[#1c1302]">
                      Best ROI
                    </span>
                  )}
                </div>
                <h3 className="mt-3 font-display text-2xl font-extrabold text-rvink">{t.name}</h3>
                <p className="mt-1 font-display text-lg font-bold text-rvteal">{t.budget}</p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{t.desc}</p>
              </div>
              <a
                href={buildAmazonUrl(t.product, region)}
                target="_blank"
                rel="nofollow sponsored noopener noreferrer"
                className={`mt-6 btn text-sm ${t.featured ? "btn-buy shine" : "btn-ghost"}`}
              >
                {t.product.ctaLabel} →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
