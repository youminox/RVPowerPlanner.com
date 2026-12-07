import Link from "next/link";
import { SITE_URL } from "@/lib/site";

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export default function Breadcrumbs({
  items,
  dark = false,
}: {
  items: { name: string; href: string }[];
  dark?: boolean;
}) {
  const all = [{ name: "Home", href: "/" }, ...items];
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.href}`,
    })),
  };

  return (
    <nav aria-label="Breadcrumb" className={`text-sm ${dark ? "text-white/70" : "text-[var(--muted)]"}`}>
      <JsonLd data={ld} />
      <ol className="flex flex-wrap items-center gap-1.5">
        {all.map((it, i) => (
          <li key={it.href} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden>/</span>}
            {i < all.length - 1 ? (
              <Link href={it.href} className={dark ? "hover:text-white" : "hover:text-rvtealdeep"}>
                {it.name}
              </Link>
            ) : (
              <span aria-current="page" className={dark ? "text-white" : "text-rvink font-medium"}>
                {it.name.length > 62 ? it.name.slice(0, 60) + "…" : it.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
