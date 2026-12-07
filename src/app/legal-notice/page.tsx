import type { Metadata } from "next";
import { SITE_DOMAIN, SITE_EMAIL, SITE_LOCATION, SITE_OWNER, SITE_URL } from "@/lib/site";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Legal Notice",
  description: `Legal ownership and publisher details for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/legal-notice/` },
};

export default function LegalNoticePage() {
  return (
    <div className="wrap max-w-4xl pt-28 pb-20">
      <Breadcrumbs items={[{ name: "Legal Notice", href: "/legal-notice/" }]} />
      <h1 className="mt-5 font-display text-4xl font-extrabold text-rvink">Legal Notice</h1>

      <div className="prose-fx mt-8 space-y-4">
        <p>
          In accordance with applicable transparency and digital publishing standards, the ownership details of{" "}
          <strong>{SITE_DOMAIN}</strong> are provided below:
        </p>
        <ul>
          <li>
            <strong>Website Domain:</strong> {SITE_DOMAIN} ({SITE_URL})
          </li>
          <li>
            <strong>Owner / Publisher:</strong> {SITE_OWNER}
          </li>
          <li>
            <strong>Domicile:</strong> {SITE_LOCATION}
          </li>
          <li>
            <strong>Contact Email:</strong> <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>
          </li>
        </ul>
        <p>
          All original calculators, technical guides, comparison tables, and custom graphics published on {SITE_DOMAIN} are the intellectual
          property of {SITE_OWNER}. Brand names and trademarks mentioned in gear reviews belong to their respective manufacturers.
        </p>
      </div>
    </div>
  );
}
