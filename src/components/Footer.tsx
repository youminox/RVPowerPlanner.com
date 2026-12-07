import Link from "next/link";
import { CLUSTERS, SITE_DOMAIN, SITE_OWNER, SITE_LOCATION, SITE_EMAIL } from "@/lib/site";
import { LogoMark } from "./Logo";

export default function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-[#08131A] text-white/80">
      <div className="pointer-events-none absolute -top-40 left-1/3 h-80 w-[50rem] -translate-x-1/2 rounded-full bg-rvteal/25 blur-3xl" />
      <div className="pointer-events-none absolute -top-40 right-0 h-80 w-[30rem] rounded-full bg-rvsolar/20 blur-3xl" />

      <div className="wrap relative grid gap-12 py-16 lg:grid-cols-[1.2fr_2fr]">
        <div>
          <p className="flex items-center gap-3 font-display text-2xl font-extrabold text-white">
            <LogoMark className="h-10 w-10" />
            <span>
              RVPower<span className="text-rvsolar">Planner</span>.com
            </span>
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
            Independent US RV boondocking autonomy calculator and off-grid power guide. Estimate off-grid nights from usable battery capacity,
            appliance watt-hours, and solar harvest, and compare upgrade ROI before you buy.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/#calculator" className="btn btn-solar shine">
              Open Autonomy Calculator
            </Link>
            <Link href="/rv-batteries/" className="btn btn-glass">
              Browse Gear Guides
            </Link>
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <p className="font-display font-bold text-white">Power Hardware</p>
            <ul className="mt-3 space-y-2 text-sm">
              {CLUSTERS.slice(0, 5).map((c) => (
                <li key={c.slug}>
                  <Link href={`/${c.slug}/`} className="hover:text-rvsolar">
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-display font-bold text-white">Boondocking Guides</p>
            <ul className="mt-3 space-y-2 text-sm">
              {CLUSTERS.slice(5, 10).map((c) => (
                <li key={c.slug}>
                  <Link href={`/${c.slug}/`} className="hover:text-rvsolar">
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-display font-bold text-white">Policies & Contact</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/affiliate-disclosure/" className="hover:text-rvsolar">Amazon Affiliate Disclosure</Link></li>
              <li><Link href="/privacy-policy/" className="hover:text-rvsolar">Privacy Policy</Link></li>
              <li><Link href="/terms-of-service/" className="hover:text-rvsolar">Terms of Service</Link></li>
              <li><Link href="/legal-notice/" className="hover:text-rvsolar">Legal Notice</Link></li>
              <li><Link href="/contact/" className="hover:text-rvsolar">Contact Us</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="wrap relative">
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-xs leading-relaxed text-white/70">
          <p>
            <strong className="text-white/95">Amazon Associates Disclosure:</strong> As an Amazon Associate, {SITE_DOMAIN} earns from qualifying
            purchases made through affiliate links on amazon.com and amazon.es at no extra cost to you.
          </p>
          <p className="mt-2">
            <strong className="text-white/95">Site Ownership:</strong> {SITE_DOMAIN} is owned and operated by {SITE_OWNER}, domiciled in{" "}
            {SITE_LOCATION} ({SITE_EMAIL}). All wattage and autonomy estimates are for planning purposes; always verify wire gauge, fuse sizing,
            and manufacturer BMS ratings for your specific RV.
          </p>
        </div>
      </div>

      <div className="mt-8 border-t border-white/10">
        <div className="wrap flex flex-col gap-3 py-6 text-xs text-white/55 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {SITE_DOMAIN} · Owned by {SITE_OWNER} ({SITE_LOCATION}).</p>
          <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Legal Navigation">
            <Link href="/privacy-policy/" className="hover:text-white">Privacy</Link>
            <Link href="/terms-of-service/" className="hover:text-white">Terms</Link>
            <Link href="/affiliate-disclosure/" className="hover:text-white">Affiliate Disclosure</Link>
            <Link href="/legal-notice/" className="hover:text-white">Legal Notice</Link>
            <Link href="/contact/" className="hover:text-white">Contact</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
