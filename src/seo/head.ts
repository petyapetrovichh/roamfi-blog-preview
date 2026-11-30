import type { Article, ArticleSummary } from "../types";

export const SITE = "https://www.roamfi.net";

type HeadTag = { title?: string; name?: string; property?: string; content?: string };
export type HeadResult = {
  meta: HeadTag[];
  links: { rel: string; href: string }[];
  scripts: { type: string; children: string }[];
};

const abs = (path: string) => (path.startsWith("http") ? path : SITE + path);

/** Same {meta, links} shape the site already uses in its route `head` option (see /faq), plus JSON-LD scripts. */
export function buildIndexHead(page = 1): HeadResult {
  const title = "RoamFi Blog: eSIM guides, comparisons and data";
  const description = "Guides, honest comparisons and price data about eSIMs for travel and life abroad, from the RoamFi team.";
  const url = page > 1 ? `${SITE}/blog?page=${page}` : `${SITE}/blog`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "RoamFi Blog",
          url: `${SITE}/blog`,
          publisher: { "@type": "Organization", name: "RoamFi", url: SITE },
        }),
      },
    ],
  };
}

export function buildArticleHead(a: Article): HeadResult {
  const url = `${SITE}/blog/${a.slug}`;
  const image = a.coverUrl ? abs(a.coverUrl) : undefined;
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    mainEntityOfPage: url,
    datePublished: a.publishedAt,
    dateModified: a.updatedAt,
    ...(image ? { image: [image] } : {}),
    author: { "@type": "Person", name: a.author.name, jobTitle: a.author.role, url: `${SITE}/blog/author/${a.author.slug}` },
    publisher: { "@type": "Organization", name: "RoamFi", url: SITE },
  };
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog` },
      { "@type": "ListItem", position: 3, name: a.title, item: url },
    ],
  };
  const scripts = [
    { type: "application/ld+json", children: JSON.stringify(article) },
    { type: "application/ld+json", children: JSON.stringify(breadcrumbs) },
  ];
  if (a.faq.length) {
    scripts.push({
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: a.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }),
    });
  }
  return {
    meta: [
      { title: `${a.title} | RoamFi` },
      { name: "description", content: a.description },
      { property: "og:title", content: a.title },
      { property: "og:description", content: a.description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: url },
      ...(image ? [{ property: "og:image", content: image }] : []),
      { property: "article:published_time", content: a.publishedAt },
      { property: "article:modified_time", content: a.updatedAt },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts,
  };
}

export const summaryUrl = (s: ArticleSummary) => `/blog/${s.slug}`;
