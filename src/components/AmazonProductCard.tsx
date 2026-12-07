"use client";

import { buildDynamicAmazonSearchUrl, detectUserAmazonRegion } from "@/lib/amazon";

interface AmazonCardProps {
  badge: string;
  title: string;
  subtitle: string;
  specs: string[];
  queryUS: string;
  queryES?: string;
  ctaLabel?: string;
  asinUS?: string;
  asinES?: string;
}

export default function AmazonProductCard({
  badge,
  title,
  subtitle,
  specs,
  queryUS,
  queryES,
  ctaLabel = "Check Price on Amazon",
  asinUS,
  asinES,
}: AmazonCardProps) {
  const region = typeof window !== "undefined" ? detectUserAmazonRegion() : "US";

  let href: string;
  if (region === "ES" && asinES) {
    href = `https://www.amazon.es/dp/${asinES}?tag=rvpowerplanner-21`;
  } else if (region === "US" && asinUS) {
    href = `https://www.amazon.com/dp/${asinUS}?tag=rvpowerplanner-20`;
  } else {
    href = buildDynamicAmazonSearchUrl(queryUS, queryES, region);
  }

  return (
    <aside className="my-8 rounded-2xl border border-rvteal/30 bg-gradient-to-br from-rvsky to-white p-6 shadow-sm">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-xl">
          <span className="inline-block rounded-full bg-rvsolar/20 px-3 py-1 text-xs font-bold text-[#92400e]">
            {badge}
          </span>
          <h3 className="mt-2.5 font-display text-xl font-extrabold text-rvink">{title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">{subtitle}</p>
          {specs.length > 0 && (
            <ul className="mt-3 space-y-1 text-xs text-rvink">
              {specs.map((s) => (
                <li key={s} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-rvteal" aria-hidden />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="shrink-0">
          <a
            href={href}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="btn btn-solar shine text-sm"
          >
            {ctaLabel} →
          </a>
          <p className="mt-1.5 text-center text-[0.68rem] text-[var(--muted)]">
            {region === "ES" ? "Amazon.es (ES/EU)" : "Amazon.com (US)"}
          </p>
        </div>
      </div>
    </aside>
  );
}
