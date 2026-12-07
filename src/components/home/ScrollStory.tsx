import Link from "next/link";

const STAGES = [
  {
    step: "01",
    title: "Solar & Alternator Harvest",
    desc: "Rooftop or portable monocrystalline panels feed an MPPT controller, while a DC-DC charger tops off your bank while driving between US campsites.",
    href: "/rv-solar-panels/",
    linkText: "Explore Solar Guides",
  },
  {
    step: "02",
    title: "Usable LiFePO4 Storage",
    desc: "Unlike AGM batteries limited to 50% Depth of Discharge, LiFePO4 banks safely deliver 80–90% of their rated amp-hours at a flat voltage curve.",
    href: "/rv-batteries/",
    linkText: "Compare RV Batteries",
  },
  {
    step: "03",
    title: "Precision Shunt Monitoring",
    desc: "Voltage alone lies under load. A 500A Bluetooth shunt measures exact amp-hours in and out so you know your remaining boondocking nights to the hour.",
    href: "/power-monitors/",
    linkText: "See Battery Monitors",
  },
  {
    step: "04",
    title: "Pure Sine Inversion & Loads",
    desc: "12V DC appliances run directly with near-zero loss, while a pure sine wave inverter powers Starlink, laptops, CPAPs, and kitchen gear cleanly.",
    href: "/inverters-chargers/",
    linkText: "Inverter Sizing Guides",
  },
];

export default function ScrollStory() {
  return (
    <section className="bg-rvsky/70 py-20">
      <div className="wrap">
        <div className="max-w-2xl" data-reveal>
          <span className="eyebrow">Off-Grid Architecture</span>
          <h2 className="section-title mt-3 text-rvink">How Your RV Power System Buys More Nights</h2>
          <p className="mt-3 text-[var(--muted)]">
            Every off-grid night depends on balancing four links in the chain. Weakening any one link creates voltage sag or premature shutdowns.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {STAGES.map((s, idx) => (
            <div key={s.step} data-reveal data-reveal-delay={idx % 4} className="card spot flex flex-col justify-between p-6">
              <div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-rvink font-display text-sm font-extrabold text-rvsolar">
                  {s.step}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-rvink">{s.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">{s.desc}</p>
              </div>
              <Link href={s.href} className="mt-5 inline-flex items-center text-sm font-bold text-rvtealdeep hover:underline">
                {s.linkText} →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
