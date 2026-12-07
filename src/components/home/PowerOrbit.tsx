import Link from "next/link";

const ORBIT_NODES = [
  { label: "LiFePO4 Batteries", sub: "85% Usable DoD", href: "/rv-batteries/", pos: "top-0 left-1/2 -translate-x-1/2 -translate-y-1/2" },
  { label: "Portable Solar", sub: "100W–400W Kits", href: "/rv-solar-panels/", pos: "top-1/2 right-0 translate-x-1/2 -translate-y-1/2" },
  { label: "Power Stations", sub: "30A Shore Ready", href: "/portable-power-stations/", pos: "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2" },
  { label: "500A Shunts", sub: "Exact SoC %", href: "/power-monitors/", pos: "top-1/2 left-0 -translate-x-1/2 -translate-y-1/2" },
];

export default function PowerOrbit() {
  return (
    <section className="py-20">
      <div className="wrap grid items-center gap-12 lg:grid-cols-2">
        <div data-reveal>
          <span className="eyebrow">Core Gear Ecosystem</span>
          <h2 className="section-title mt-3 text-rvink">
            Four Upgrades That Unlock Multi-Week Boondocking
          </h2>
          <p className="mt-4 text-[var(--muted)] leading-relaxed">
            Whether you camp in a Class B camper van, a 28-foot travel trailer, or a fifth wheel, off-grid independence comes down to four
            interconnected gear categories: auxiliary storage, solar harvest, all-in-one backup stations, and precision shunt monitoring.
          </p>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {ORBIT_NODES.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="card spot flex items-center justify-between p-4 text-sm font-bold text-rvink"
              >
                <div>
                  <p>{n.label}</p>
                  <p className="text-xs font-normal text-[var(--muted)]">{n.sub}</p>
                </div>
                <span className="text-rvtealdeep">→</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="mx-auto w-full max-w-[360px] p-10">
          <div className="orbit">
            <div className="orbit-ring" />
            <div className="orbit-ring r2" />
            <div className="absolute inset-0 grid place-items-center">
              <div className="grid h-28 w-28 place-items-center rounded-full bg-rvink text-center text-white shadow-xl">
                <div>
                  <p className="font-display text-xl font-extrabold text-rvsolar">Off-Grid</p>
                  <p className="text-[0.68rem] uppercase tracking-wider text-white/70">RV Hub</p>
                </div>
              </div>
            </div>
            <div className="orbit-spin">
              {ORBIT_NODES.map((n) => (
                <div key={n.href} className={`orbit-item absolute ${n.pos}`}>
                  <Link
                    href={n.href}
                    className="block rounded-2xl border border-[var(--line)] bg-white px-3.5 py-2 text-center shadow-lg transition hover:border-rvteal"
                  >
                    <p className="font-display text-xs font-extrabold text-rvink whitespace-nowrap">{n.label}</p>
                    <p className="text-[0.65rem] text-rvtealdeep whitespace-nowrap">{n.sub}</p>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
