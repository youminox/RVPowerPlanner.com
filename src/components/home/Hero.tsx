"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import OpenChatButton from "@/components/OpenChatButton";

export default function Hero() {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
    };
    const onLeave = () => {
      el.style.transform = "";
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <section className="hero pt-28 pb-20 lg:pt-36 lg:pb-28">
      <div className="hero-aurora" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />

      <div className="wrap relative grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <span className="chip text-rvsolar">
            <span className="h-2 w-2 rounded-full bg-rvlime" />
            US RV Boondocking & Off-Grid Autonomy Guide
          </span>

          <h1 className="hero-title mt-5 text-white">
            Know How Many{" "}
            <span className="hw" style={{ animationDelay: "120ms" }}>
              Off-Grid
            </span>{" "}
            <span className="hw" style={{ animationDelay: "220ms" }}>
              Nights
            </span>{" "}
            Your RV Can Run.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            Plan US boondocking trips with real watt-hour math. Calculate autonomy from your usable battery capacity, daily appliance draw, and
            solar harvest—then compare whether adding another auxiliary battery or a portable solar panel buys more nights per dollar.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link href="#calculator" data-magnetic className="btn btn-solar shine">
              Launch Autonomy Calculator
            </Link>
            <OpenChatButton
              prompt="Help me size a LiFePO4 battery and solar setup for 4 nights of boondocking."
              className="btn btn-glass"
            >
              Ask RV Power AI
            </OpenChatButton>
          </div>

          <div className="mt-8 flex flex-wrap gap-2.5 text-xs text-white/80">
            <span className="chip">LiFePO4 vs. AGM DoD Math</span>
            <span className="chip">US Regional Sun Presets</span>
            <span className="chip">Battery vs. Solar ROI</span>
          </div>
        </div>

        <div className="tilt-stage hidden sm:block">
          <div ref={cardRef} className="tilt-card glass float-y p-6 shadow-2xl transition-transform duration-200">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-white/60">Sample BLM Boondock Profile</p>
                <p className="font-display text-xl font-bold text-white">200Ah LiFePO4 + 200W Solar</p>
              </div>
              <span className="rounded-full bg-rvlime/20 px-3 py-1 text-xs font-bold text-rvlime">85% Usable DoD</span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-white/[0.06] p-3.5">
                <p className="text-xs text-white/60">Usable Bank</p>
                <p className="font-display text-2xl font-extrabold text-white">2,176 Wh</p>
              </div>
              <div className="rounded-xl bg-white/[0.06] p-3.5">
                <p className="text-xs text-white/60">Daily Appliances</p>
                <p className="font-display text-2xl font-extrabold text-rvsolar">1,140 Wh</p>
              </div>
              <div className="rounded-xl bg-white/[0.06] p-3.5">
                <p className="text-xs text-white/60">200W Solar Harvest</p>
                <p className="font-display text-2xl font-extrabold text-rvlime">+850 Wh/day</p>
              </div>
              <div className="rounded-xl border border-rvsolar/40 bg-rvsolar/15 p-3.5">
                <p className="text-xs text-white/80">Estimated Autonomy</p>
                <p className="font-display text-2xl font-extrabold text-rvsolar">7.5 Nights</p>
              </div>
            </div>

            <p className="mt-4 text-xs text-white/65">
              Adding one 200W portable solar suitcase cuts net drain from 1,140 Wh to 290 Wh/day—stretching 1.9 nights into 7.5 nights.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
