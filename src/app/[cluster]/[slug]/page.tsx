import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import { getArticleBySlug, getCompletedArticlesMeta, getSiblingLinks } from "@/lib/articles";
import InformationalArticleLayout from "@/components/InformationalArticleLayout";
import TransactionalArticleLayout from "@/components/TransactionalArticleLayout";

export const dynamicParams = false;

export function generateStaticParams() {
  return getCompletedArticlesMeta().map((item) => ({
    cluster: item.cluster,
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string; slug: string }>;
}): Promise<Metadata> {
  const { cluster, slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article || article.cluster !== cluster) return {};
  const url = `${SITE_URL}/${article.cluster}/${article.slug}/`;
  return {
    title: article.title,
    description: article.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: article.title,
      description: article.metaDescription,
      images: article.type === "transactional" && article.imagePath ? [{ url: `${SITE_URL}${article.imagePath}` }] : undefined,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ cluster: string; slug: string }>;
}) {
  const { cluster, slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article || article.cluster !== cluster) notFound();

  const siblings = getSiblingLinks(article);

  if (article.type === "transactional") {
    return <TransactionalArticleLayout article={article} siblings={siblings} />;
  }

  return <InformationalArticleLayout article={article} siblings={siblings} />;
}
