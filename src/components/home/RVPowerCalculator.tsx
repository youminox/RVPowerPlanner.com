"use client";

import { useMemo, useState } from "react";
import { RV_CATALOG, buildAmazonUrl, detectUserAmazonRegion } from "@/lib/amazon";

interface ApplianceItem {
  id: string;
  name: string;
  watts: number;
  hours: number;
  enabled: boolean;
  isAc: boolean;
}

const INITIAL_APPLIANCES: ApplianceItem[] = [
  { id: "fridge", name: "12V Compressor Fridge (cycling)", watts: 45, hours: 10, enabled: true, isAc: false },
  { id: "starlink", name: "Starlink Standard / Mini", watts: 50, hours: 6, enabled: true, isAc: true },
  { id: "cpap", name: "CPAP Machine (DC / no humidifier)", watts: 35, hours: 8, enabled: false, isAc: false },
  { id: "laptop", name: "Laptop & Phone Charging", watts: 65, hours: 4, enabled: true, isAc: true },
  { id: "lights", name: "RV LED Interior Lights", watts: 18, hours: 4, enabled: true, isAc: false },
  { id: "pump", name: "12V Water Pump & Fan", watts: 60, hours: 0.5, enabled: true, isAc: false },
  { id: "coffee", name: "Drip Coffee Maker (AC)", watts: 900, hours: 0.2, enabled: false, isAc: true },
  { id: "microwave", name: "Microwave (AC)", watts: 1100, hours: 0.15, enabled: false, isAc: true },
  { id: "furnace", name: "Propane Furnace Blower", watts: 75, hours: 3, enabled: false, isAc: false },
  { id: "ac", name: "13.5k BTU Roof A/C (Soft Start)", watts: 1450, hours: 2, enabled: false, isAc: true },
];

const SUN_REGIONS = [
  { label: "Southwest BLM (AZ / SoCal) — 6.0 peak hrs", hours: 6.0 },
  { label: "Mountain West (UT / CO / NV) — 5.2 peak hrs", hours: 5.2 },
  { label: "Midwest & Southeast — 4.2 peak hrs", hours: 4.2 },
  { label: "Pacific Northwest / Winter — 2.8 peak hrs", hours: 2.8 },
];

export default function RVPowerCalculator() {
  const [chemistry, setChemistry] = useState<"lifepo4" | "agm">("lifepo4");
  const [voltage, setVoltage] = useState<12 | 24>(12);
  const [capacityAh, setCapacityAh] = useState<number>(200);
  const [inverterEff, setInverterEff] = useState<number>(0.88);
  const [solarWatts, setSolarWatts] = useState<number>(200);
  const [sunHours, setSunHours] = useState<number>(5.2);
  const [controllerEff, setControllerEff] = useState<number>(0.85);
  const [appliances, setAppliances] = useState<ApplianceItem[]>(INITIAL_APPLIANCES);

  const region = typeof window !== "undefined" ? detectUserAmazonRegion() : "US";

  const calc = useMemo(() => {
    const dod = chemistry === "lifepo4" ? 0.85 : 0.5;
    const totalWh = voltage * capacityAh;
    const usableWh = Math.round(totalWh * dod);

    const dailyWh = Math.round(
      appliances.reduce((sum, a) => {
        if (!a.enabled) return sum;
        const raw = a.watts * a.hours;
        return sum + (a.isAc ? raw / inverterEff : raw);
      }, 0)
    );

    const solarDailyWh = Math.round(solarWatts * sunHours * controllerEff);
    const netDrainWh = dailyWh - solarDailyWh;

    const currentNights =
      dailyWh === 0 ? 99 : netDrainWh <= 0 ? 99 : Math.max(0, Number((usableWh / netDrainWh).toFixed(1)));

    // Upgrade 1: Add +100Ah 12V LiFePO4 battery (~$260, +1,088Wh usable)
    const addBatteryUsableWh = Math.round(12 * 100 * 0.85);
    const addBatteryCost = 260;
    const nightsWithBattery =
      dailyWh === 0 || netDrainWh <= 0
        ? 99
        : Number(((usableWh + addBatteryUsableWh) / netDrainWh).toFixed(1));
    const gainBattery = Number(Math.max(0, nightsWithBattery - currentNights).toFixed(1));

    // Upgrade 2: Add +200W Portable Solar Suitcase (~$290)
    const addSolarWh = Math.round(200 * sunHours * 0.88);
    const addSolarCost = 290;
    const netWithSolar = dailyWh - (solarDailyWh + addSolarWh);
    const nightsWithSolar =
      dailyWh === 0 ? 99 : netWithSolar <= 0 ? 99 : Number((usableWh / netWithSolar).toFixed(1));
    const gainSolar =
      nightsWithSolar >= 99 && currentNights < 99
        ? 30
        : Number(Math.max(0, nightsWithSolar - currentNights).toFixed(1));

    // Upgrade 3: Add 1024Wh Portable Power Station (~$650, ~920Wh usable)
    const addStationWh = 920;
    const addStationCost = 650;
    const nightsWithStation =
      dailyWh === 0 || netDrainWh <= 0
        ? 99
        : Number(((usableWh + addStationWh) / netDrainWh).toFixed(1));
    const gainStation = Number(Math.max(0, nightsWithStation - currentNights).toFixed(1));

    return {
      dod,
      totalWh,
      usableWh,
      dailyWh,
      solarDailyWh,
      netDrainWh,
      currentNights,
      nightsWithBattery,
      gainBattery,
      costPerNightBattery: gainBattery > 0 ? Math.round(addBatteryCost / gainBattery) : null,
      addBatteryCost,
      nightsWithSolar,
      gainSolar,
      costPerNightSolar: gainSolar > 0 ? Math.round(addSolarCost / gainSolar) : null,
      addSolarCost,
      nightsWithStation,
      gainStation,
      costPerNightStation: gainStation > 0 ? Math.round(addStationCost / gainStation) : null,
      addStationCost,
    };
  }, [chemistry, voltage, capacityAh, inverterEff, solarWatts, sunHours, controllerEff, appliances]);

  const toggleAppliance = (id: string) => {
    setAppliances((prev) => prev.map((a) => (a.id === id ? { ...a, enabled: !a.enabled } : a)));
  };

  const updateAppliance = (id: string, field: "watts" | "hours", val: number) => {
    setAppliances((prev) =>
      prev.map((a) => (a.id === id ? { ...a, [field]: Math.max(0, val) } : a))
    );
  };

  return (
    <section id="calculator" className="relative py-20">
      <div className="wrap">
        <div className="max-w-3xl">
          <span className="eyebrow">Interactive Autonomy & ROI Tool</span>
          <h2 className="section-title mt-3 text-rvink">
            RV Off-Grid Autonomy & Upgrade Cost Calculator
          </h2>
          <p className="mt-3 text-base text-[var(--muted)]">
            Configure your battery bank, US solar region, and daily RV appliances to estimate how many nights you can camp off-grid—and see
            whether adding a battery, solar panel, or power station gives you the lowest cost per extra night.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Left: Inputs */}
          <div className="space-y-6">
            <div className="card card-static p-6">
              <h3 className="font-display text-lg font-bold text-rvink">1. Battery Bank & Solar Array</h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                    Battery Chemistry
                  </label>
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setChemistry("lifepo4")}
                      className={`rounded-xl border px-3 py-2.5 text-sm font-semibold transition ${
                        chemistry === "lifepo4"
                          ? "border-rvteal bg-rvteal text-white"
                          : "border-[var(--line)] bg-white text-rvink hover:bg-rvsky"
                      }`}
                    >
                      LiFePO4 (85% DoD)
                    </button>
                    <button
                      type="button"
                      onClick={() => setChemistry("agm")}
                      className={`rounded-xl border px-3 py-2.5 text-sm font-semibold transition ${
                        chemistry === "agm"
                          ? "border-rvteal bg-rvteal text-white"
                          : "border-[var(--line)] bg-white text-rvink hover:bg-rvsky"
                      }`}
                    >
                      AGM / Lead (50%)
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                    System Voltage & Capacity (Ah)
                  </label>
                  <div className="mt-1.5 flex gap-2">
                    <select
                      aria-label="System voltage"
                      value={voltage}
                      onChange={(e) => setVoltage(Number(e.target.value) as 12 | 24)}
                      className="rounded-xl border border-[var(--line)] bg-white px-3 py-2.5 text-sm font-semibold text-rvink"
                    >
                      <option value={12}>12V</option>
                      <option value={24}>24V</option>
                    </select>
                    <input
                      type="number"
                      min={20}
                      max={1200}
                      step={10}
                      aria-label="Battery capacity in Ah"
                      value={capacityAh}
                      onChange={(e) => setCapacityAh(Math.max(20, Number(e.target.value) || 0))}
                      className="w-full rounded-xl border border-[var(--line)] bg-white px-3 py-2.5 text-sm font-semibold text-rvink"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                    Solar Array Size (Watts)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={2400}
                    step={50}
                    value={solarWatts}
                    onChange={(e) => setSolarWatts(Math.max(0, Number(e.target.value) || 0))}
                    className="mt-1.5 w-full rounded-xl border border-[var(--line)] bg-white px-3 py-2.5 text-sm font-semibold text-rvink"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                    US Sun Region Preset
                  </label>
                  <select
                    aria-label="US sun region preset"
                    value={sunHours}
                    onChange={(e) => setSunHours(Number(e.target.value))}
                    className="mt-1.5 w-full rounded-xl border border-[var(--line)] bg-white px-3 py-2.5 text-sm font-semibold text-rvink"
                  >
                    {SUN_REGIONS.map((r) => (
                      <option key={r.label} value={r.hours}>
                        {r.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                    Inverter Efficiency
                  </label>
                  <select
                    aria-label="Inverter efficiency"
                    value={inverterEff}
                    onChange={(e) => setInverterEff(Number(e.target.value))}
                    className="mt-1.5 w-full rounded-xl border border-[var(--line)] bg-white px-3 py-2.5 text-sm font-semibold text-rvink"
                  >
                    <option value={0.92}>92% (High-Efficiency Pure Sine)</option>
                    <option value={0.88}>88% (Standard Pure Sine)</option>
                    <option value={0.82}>82% (Older / Modified Sine)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                    Solar Controller & Wiring
                  </label>
                  <select
                    aria-label="Solar controller efficiency"
                    value={controllerEff}
                    onChange={(e) => setControllerEff(Number(e.target.value))}
                    className="mt-1.5 w-full rounded-xl border border-[var(--line)] bg-white px-3 py-2.5 text-sm font-semibold text-rvink"
                  >
                    <option value={0.85}>MPPT Controller (~85% real-world)</option>
                    <option value={0.68}>PWM Controller (~68% real-world)</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="card card-static p-6">
              <h3 className="font-display text-lg font-bold text-rvink">2. Daily RV Appliance Loads</h3>
              <p className="mt-1 text-xs text-[var(--muted)]">
                Toggle appliances on/off and adjust watts or hours per day. AC loads automatically factor in inverter conversion loss.
              </p>

              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-[var(--line)] text-xs uppercase text-[var(--muted)]">
                      <th className="py-2 pr-2">Use</th>
                      <th className="py-2 pr-2">Appliance</th>
                      <th className="py-2 pr-2">Watts</th>
                      <th className="py-2 pr-2">Hrs/Day</th>
                      <th className="py-2 text-right">Wh/Day</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--line)]">
                    {appliances.map((a) => {
                      const effWh = a.enabled ? Math.round((a.watts * a.hours) / (a.isAc ? inverterEff : 1)) : 0;
                      return (
                        <tr key={a.id} className={a.enabled ? "bg-white" : "bg-rvsky/40 opacity-65"}>
                          <td className="py-2.5 pr-2">
                            <input
                              type="checkbox"
                              checked={a.enabled}
                              onChange={() => toggleAppliance(a.id)}
                              aria-label={`Enable ${a.name}`}
                              className="h-4 w-4 accent-rvteal"
                            />
                          </td>
                          <td className="py-2.5 pr-2 font-medium text-rvink">
                            {a.name}
                            {a.isAc && (
                              <span className="ml-1.5 rounded bg-rvcream px-1.5 py-0.5 text-[0.65rem] font-bold text-[#92400e]">
                                AC
                              </span>
                            )}
                          </td>
                          <td className="py-2.5 pr-2">
                            <input
                              type="number"
                              min={0}
                              max={3500}
                              value={a.watts}
                              disabled={!a.enabled}
                              onChange={(e) => updateAppliance(a.id, "watts", Number(e.target.value) || 0)}
                              aria-label={`${a.name} watts`}
                              className="w-20 rounded-lg border border-[var(--line)] px-2 py-1 text-sm"
                            />
                          </td>
                          <td className="py-2.5 pr-2">
                            <input
                              type="number"
                              min={0}
                              max={24}
                              step={0.5}
                              value={a.hours}
                              disabled={!a.enabled}
                              onChange={(e) => updateAppliance(a.id, "hours", Number(e.target.value) || 0)}
                              aria-label={`${a.name} hours per day`}
                              className="w-16 rounded-lg border border-[var(--line)] px-2 py-1 text-sm"
                            />
                          </td>
                          <td className="py-2.5 text-right font-display font-bold text-rvink">{effWh}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right: Live Output + Upgrade ROI */}
          <div className="space-y-6">
            <div className="rounded-3xl bg-[#08131A] p-6 text-white shadow-xl">
              <p className="text-xs font-bold uppercase tracking-wider text-rvsolar">Estimated Off-Grid Autonomy</p>
              <div className="mt-2 flex items-baseline gap-3">
                <span className="font-display text-5xl font-extrabold text-white">
                  {calc.currentNights >= 99 ? "∞" : calc.currentNights}
                </span>
                <span className="font-display text-xl font-bold text-rvlime">
                  {calc.currentNights >= 99 ? "Solar Surplus (Unlimited)" : "Nights Without Shore Power"}
                </span>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-2xl bg-white/[0.06] p-3.5">
                  <p className="text-xs text-white/60">Usable Battery Bank</p>
                  <p className="font-display text-xl font-bold text-white">{calc.usableWh.toLocaleString()} Wh</p>
                  <p className="text-[0.7rem] text-white/50">{Math.round(calc.dod * 100)}% of {calc.totalWh.toLocaleString()} Wh</p>
                </div>
                <div className="rounded-2xl bg-white/[0.06] p-3.5">
                  <p className="text-xs text-white/60">Daily Consumption</p>
                  <p className="font-display text-xl font-bold text-rvsolar">{calc.dailyWh.toLocaleString()} Wh</p>
                  <p className="text-[0.7rem] text-white/50">Includes AC inverter loss</p>
                </div>
                <div className="rounded-2xl bg-white/[0.06] p-3.5">
                  <p className="text-xs text-white/60">Daily Solar Harvest</p>
                  <p className="font-display text-xl font-bold text-rvlime">+{calc.solarDailyWh.toLocaleString()} Wh</p>
                  <p className="text-[0.7rem] text-white/50">{solarWatts}W × {sunHours}h sun</p>
                </div>
                <div className="rounded-2xl bg-white/[0.06] p-3.5">
                  <p className="text-xs text-white/60">Net Daily Drain</p>
                  <p className="font-display text-xl font-bold text-white">
                    {calc.netDrainWh <= 0 ? `+${Math.abs(calc.netDrainWh)} Wh` : `-${calc.netDrainWh.toLocaleString()} Wh`}
                  </p>
                  <p className="text-[0.7rem] text-white/50">{calc.netDrainWh <= 0 ? "Recharges daily" : "Drawn from battery"}</p>
                </div>
              </div>
            </div>

            {/* Upgrade ROI Comparator */}
            <div className="card card-static p-6">
              <h3 className="font-display text-lg font-bold text-rvink">Upgrade ROI: Battery vs. Solar vs. Power Station</h3>
              <p className="mt-1 text-xs text-[var(--muted)]">
                Compare how much each upgrade costs and how many extra off-grid nights it adds to your current setup.
              </p>

              <div className="mt-4 space-y-3">
                {/* Option 1: Battery */}
                <div className="rounded-2xl border border-[var(--line)] bg-rvsky/50 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-display font-bold text-rvink">+100Ah 12V LiFePO4 Battery</p>
                      <p className="text-xs text-[var(--muted)]">Est. ${calc.addBatteryCost} · Adds +1,088Wh usable storage</p>
                    </div>
                    <span className="rounded-full bg-rvteal px-2.5 py-1 text-xs font-bold text-white">
                      {calc.currentNights >= 99 ? "Backup +" : `+${calc.gainBattery} nights`}
                    </span>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs">
                    <span className="font-semibold text-rvink">
                      {calc.costPerNightBattery ? `~$${calc.costPerNightBattery} per extra night` : "Already solar-self-sufficient"}
                    </span>
                    <a
                      href={buildAmazonUrl(RV_CATALOG.LIFEPO4_100AH, region)}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      className="font-bold text-rvtealdeep underline"
                    >
                      Check LiFePO4 on Amazon →
                    </a>
                  </div>
                </div>

                {/* Option 2: Solar */}
                <div className="rounded-2xl border border-rvsolar/50 bg-rvcream/35 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-display font-bold text-rvink">+200W Portable Solar Panel</p>
                      <p className="text-xs text-[var(--muted)]">Est. ${calc.addSolarCost} · Harvests daily while parked in shade</p>
                    </div>
                    <span className="rounded-full bg-rvsolar px-2.5 py-1 text-xs font-bold text-[#1c1302]">
                      {calc.nightsWithSolar >= 99 ? "Unlimited" : `+${calc.gainSolar} nights`}
                    </span>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs">
                    <span className="font-semibold text-rvink">
                      {calc.costPerNightSolar ? `~$${calc.costPerNightSolar} per extra night` : "Reaches solar surplus"}
                    </span>
                    <a
                      href={buildAmazonUrl(RV_CATALOG.PORTABLE_SOLAR_200W, region)}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      className="font-bold text-rvtealdeep underline"
                    >
                      Check 200W Solar on Amazon →
                    </a>
                  </div>
                </div>

                {/* Option 3: Power Station */}
                <div className="rounded-2xl border border-[var(--line)] bg-white p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-display font-bold text-rvink">+1024Wh Portable Power Station</p>
                      <p className="text-xs text-[var(--muted)]">Est. ${calc.addStationCost} · Zero wiring, runs CPAP & Starlink</p>
                    </div>
                    <span className="rounded-full bg-rvink px-2.5 py-1 text-xs font-bold text-white">
                      {calc.currentNights >= 99 ? "Backup +" : `+${calc.gainStation} nights`}
                    </span>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs">
                    <span className="font-semibold text-rvink">
                      {calc.costPerNightStation ? `~$${calc.costPerNightStation} per extra night` : "Portable AC backup"}
                    </span>
                    <a
                      href={buildAmazonUrl(RV_CATALOG.POWER_STATION_1000WH, region)}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      className="font-bold text-rvtealdeep underline"
                    >
                      Check Power Stations →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
