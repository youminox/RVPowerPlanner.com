import type { Metadata } from "next";
import { SITE_DOMAIN, SITE_EMAIL, SITE_LOCATION, SITE_OWNER, SITE_URL } from "@/lib/site";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_DOMAIN}, owned and operated by ${SITE_OWNER}.`,
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="wrap max-w-4xl pt-28 pb-20">
      <Breadcrumbs items={[{ name: "Privacy Policy", href: "/privacy-policy/" }]} />
      <h1 className="mt-5 font-display text-4xl font-extrabold text-rvink">Privacy Policy</h1>
      <p className="mt-2 text-sm text-[var(--muted)]">Effective Date: December 2026</p>

      <div className="prose-fx mt-8 space-y-4">
        <p>
          {SITE_DOMAIN} (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is owned and operated by{" "}
          <strong>{SITE_OWNER}</strong>, domiciled in <strong>{SITE_LOCATION}</strong>. For any privacy inquiries, contact{" "}
          <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>.
        </p>

        <h2>1. Information We Collect</h2>
        <p>
          Our RV Autonomy Calculator runs locally in your browser without requiring registration. When you use our AI chat assistant, your
          messages, a randomly generated anonymous visitor identifier, and page context are stored in our Supabase backend solely to
          generate responses and improve guide accuracy.
        </p>

        <h2>2. Cookies, Analytics &amp; Advertising</h2>
        <p>
          {SITE_DOMAIN} displays advertisements served by Google AdSense (Publisher ID: pub-1070738569472471). Google and its partners may use
          cookies to serve ads based on your prior visits to this or other websites. You may opt out of personalized advertising by visiting
          Google Ads Settings.
        </p>

        <h2>3. Affiliate Links (Amazon Associates)</h2>
        <p>
          When you click an outbound product link to amazon.com or amazon.es, Amazon may place a referral cookie to attribute qualifying
          purchases to our tracking IDs (<code>rvpowerplanner-20</code> for US / <code>rvpowerplanner-21</code> for Spain).
        </p>

        <h2>4. Your Rights &amp; Contact</h2>
        <p>
          You may request deletion of chat session data or ask questions about this policy at any time by emailing{" "}
          <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>.
        </p>
      </div>
    </div>
  );
}
