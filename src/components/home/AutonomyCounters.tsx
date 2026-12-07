const COUNTERS = [
  { value: "85%", label: "Usable LiFePO4 Capacity", detail: "vs. 50% safe Depth of Discharge on AGM" },
  { value: "1,088 Wh", label: "Usable Per 100Ah 12V", detail: "Powers a 12V fridge + LEDs for ~2 days" },
  { value: "6.0 hrs", label: "Southwest Peak Sun", detail: "Arizona & SoCal winter BLM benchmark" },
  { value: "$0.30/Wh", label: "Modern LiFePO4 Cost", detail: "Down over 60% compared to 5 years ago" },
];

export default function AutonomyCounters() {
  return (
    <section className="bg-[#08131A] py-16 text-white">
      <div className="wrap grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {COUNTERS.map((c, idx) => (
          <div key={c.label} data-reveal data-reveal-delay={idx} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
            <p className="font-display text-3xl font-extrabold text-rvsolar sm:text-4xl">{c.value}</p>
            <p className="mt-2 font-display text-base font-bold text-white">{c.label}</p>
            <p className="mt-1 text-xs text-white/65">{c.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
