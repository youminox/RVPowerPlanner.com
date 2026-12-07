import type { Metadata } from "next";
import { SITE_DOMAIN, SITE_EMAIL, SITE_LOCATION, SITE_OWNER, SITE_URL } from "@/lib/site";
import Breadcrumbs from "@/components/Breadcrumbs";
import OpenChatButton from "@/components/OpenChatButton";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${SITE_DOMAIN} (${SITE_OWNER}, ${SITE_EMAIL}).`,
  alternates: { canonical: `${SITE_URL}/contact/` },
};

export default function ContactPage() {
  return (
    <div className="wrap max-w-4xl pt-28 pb-20">
      <Breadcrumbs items={[{ name: "Contact", href: "/contact/" }]} />
      <h1 className="mt-5 font-display text-4xl font-extrabold text-rvink">Contact {SITE_DOMAIN}</h1>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="card card-static p-6">
          <h2 className="font-display text-xl font-bold text-rvink">Publisher &amp; Editorial Inquiries</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
            {SITE_DOMAIN} is owned and operated by <strong>{SITE_OWNER}</strong>, domiciled in <strong>{SITE_LOCATION}</strong>.
          </p>
          <p className="mt-4 text-sm">
            Email:{" "}
            <a href={`mailto:${SITE_EMAIL}`} className="font-bold text-rvtealdeep underline">
              {SITE_EMAIL}
            </a>
          </p>
        </div>

        <div className="card card-static bg-rvsky/50 p-6">
          <h2 className="font-display text-xl font-bold text-rvink">Need Quick RV Power Sizing Help?</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
            Use our 24/7 RV Power AI Assistant to estimate boondocking nights or compare battery vs. solar panel upgrades right away.
          </p>
          <div className="mt-5">
            <OpenChatButton className="btn btn-buy text-sm">Open RV Power AI Chat</OpenChatButton>
          </div>
        </div>
      </div>
    </div>
  );
}
