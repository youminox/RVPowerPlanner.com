"use client";

import { useState } from "react";

export default function DayNightSlider() {
  const [hour, setHour] = useState(13);

  const isDay = hour >= 7 && hour <= 18;
  const solarRatio = hour >= 8 && hour <= 17 ? Math.sin(((hour - 8) / 9) * Math.PI) : 0;
  const solarWatts = Math.round(solarRatio * 340);
  const loadWatts = hour >= 19 || hour <= 6 ? 115 : 85;
  const netWatts = solarWatts - loadWatts;

  const label =
    hour < 6
      ? "Pre-Dawn: CPAP, 12V fridge & furnace drawing from LiFePO4 bank"
      : hour < 10
        ? "Morning: Coffee maker burst + rising solar MPPT harvest"
        : hour < 16
          ? "Solar Peak: 400W array replenishing battery + running Starlink"
          : hour < 20
            ? "Dusk: Solar tapers off, LED lights & laptop workstation active"
            : "Overnight: Zero solar—battery bank carries fridge & overnight loads";

  return (
    <section className="py-16">
      <div className="wrap">
        <div
          className="daynight p-8 sm:p-12 text-white transition-colors duration-500"
          style={{
            background: isDay
              ? "linear-gradient(135deg, #0b4f4e 0%, #103542 55%, #7c4a12 100%)"
              : "linear-gradient(135deg, #071219 0%, #0b1f29 60%, #141c2e 100%)",
          }}
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-bold uppercase tracking-widest text-rvsolar">24-Hour Off-Grid Energy Cycle</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">
                {String(hour).padStart(2, "0")}:00 — {isDay ? "Solar Harvest Window" : "Overnight Battery Draw"}
              </h2>
              <p className="mt-3 text-sm text-white/80 sm:text-base">{label}</p>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-2xl bg-white/10 px-4 py-3">
                <p className="text-[0.7rem] uppercase text-white/65">Solar In</p>
                <p className="font-display text-xl font-extrabold text-rvlime">+{solarWatts}W</p>
              </div>
              <div className="rounded-2xl bg-white/10 px-4 py-3">
                <p className="text-[0.7rem] uppercase text-white/65">RV Load</p>
                <p className="font-display text-xl font-extrabold text-rvsolar">-{loadWatts}W</p>
              </div>
              <div className="rounded-2xl bg-white/15 px-4 py-3">
                <p className="text-[0.7rem] uppercase text-white/65">Net Flow</p>
                <p className="font-display text-xl font-extrabold text-white">
                  {netWatts >= 0 ? `+${netWatts}W` : `${netWatts}W`}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <label htmlFor="daynight-range" className="sr-only">
              Select hour of day
            </label>
            <input
              id="daynight-range"
              type="range"
              min={0}
              max={23}
              value={hour}
              onChange={(e) => setHour(Number(e.target.value))}
            />
            <div className="mt-2 flex justify-between text-xs text-white/60">
              <span>00:00 Midnight</span>
              <span>06:00 Dawn</span>
              <span>12:00 Solar Noon</span>
              <span>18:00 Sunset</span>
              <span>23:00 Night</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
