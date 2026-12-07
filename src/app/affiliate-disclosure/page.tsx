import type { Metadata } from "next";
import { SITE_DOMAIN, SITE_EMAIL, SITE_LOCATION, SITE_OWNER, SITE_URL } from "@/lib/site";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Amazon Affiliate Disclosure",
  description: `Amazon Associates affiliate disclosure for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/affiliate-disclosure/` },
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="wrap max-w-4xl pt-28 pb-20">
      <Breadcrumbs items={[{ name: "Affiliate Disclosure", href: "/affiliate-disclosure/" }]} />
      <h1 className="mt-5 font-display text-4xl font-extrabold text-rvink">Amazon Affiliate Disclosure</h1>

      <div className="prose-fx mt-8 space-y-4">
        <div className="rounded-2xl border-l-4 border-rvsolar bg-rvcream/30 p-5">
          <p className="font-semibold text-rvink">
            As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases.
          </p>
        </div>

        <p>
          {SITE_DOMAIN} is an independent publication owned by <strong>{SITE_OWNER}</strong>, domiciled in{" "}
          <strong>{SITE_LOCATION}</strong> (<a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>). To keep our RV autonomy calculator and
          technical guides free to use, we participate in the Amazon Services LLC Associates Program and Amazon EU Associates Programme.
        </p>

        <h2>How Affiliate Links Work</h2>
        <p>
          When you click a product link or &quot;Check Price on Amazon&quot; button on {SITE_DOMAIN}, you are routed to{" "}
          <strong>amazon.com</strong> (tracking ID: <code>rvpowerplanner-20</code>) or <strong>amazon.es</strong> (tracking ID:{" "}
          <code>rvpowerplanner-21</code>) depending on your region. If you make a qualifying purchase, we may receive a small commission at
          zero additional cost to you.
        </p>

        <h2>Editorial Independence</h2>
        <p>
          Affiliate commissions never dictate our watt-hour math, battery Depth-of-Discharge benchmarks, or upgrade ROI recommendations. We
          compare LiFePO4 batteries, portable solar panels, power stations, and shunt monitors based on real-world RV boondocking performance.
        </p>
      </div>
    </div>
  );
}
