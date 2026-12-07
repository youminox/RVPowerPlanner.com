import type { Metadata } from "next";
import { SITE_DOMAIN, SITE_EMAIL, SITE_LOCATION, SITE_OWNER, SITE_URL } from "@/lib/site";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${SITE_DOMAIN}, owned by ${SITE_OWNER}.`,
  alternates: { canonical: `${SITE_URL}/terms-of-service/` },
};

export default function TermsPage() {
  return (
    <div className="wrap max-w-4xl pt-28 pb-20">
      <Breadcrumbs items={[{ name: "Terms of Service", href: "/terms-of-service/" }]} />
      <h1 className="mt-5 font-display text-4xl font-extrabold text-rvink">Terms of Service</h1>
      <p className="mt-2 text-sm text-[var(--muted)]">Last Updated: December 2026</p>

      <div className="prose-fx mt-8 space-y-4">
        <p>
          By accessing {SITE_DOMAIN}, operated by <strong>{SITE_OWNER}</strong> ({SITE_LOCATION}), you agree to the following terms.
        </p>

        <h2>1. Informational &amp; Planning Purpose</h2>
        <p>
          All off-grid autonomy estimates, watt-hour calculations, solar yield benchmarks, and upgrade comparisons on {SITE_DOMAIN} are
          provided for general educational and trip-planning purposes. Real-world battery runtime varies with ambient temperature, inverter
          idle draw, wire gauge, shading, and battery age.
        </p>

        <h2>2. Electrical Safety</h2>
        <p>
          Working with 12V/24V/48V DC battery banks and 120V AC RV inverters involves fire and shock hazards. Always verify wire ampacity,
          overcurrent fuse protection, and manufacturer BMS specifications, or consult a certified RVIA/RVTI technician before modifying your
          RV electrical system.
        </p>

        <h2>3. External Links &amp; Pricing</h2>
        <p>
          Product prices, availability, and specifications on Amazon.com and Amazon.es change frequently and are governed by Amazon&apos;s
          own terms of sale.
        </p>

        <h2>4. Contact</h2>
        <p>
          Questions regarding these terms may be sent to <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>.
        </p>
      </div>
    </div>
  );
}
