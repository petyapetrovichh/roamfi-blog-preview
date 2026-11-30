import type { Article, ArticleList } from "./types";
import { ARTICLES } from "./data/mock";
import { FAQ_BANK } from "./data/faqBank";

/**
 * DATA LAYER. In the prototype this reads mock data. In production replace the bodies with the real API
 * (GET /api/blog/posts?page=1&category=..., GET /api/blog/posts/:slug) — same shapes (types.ts).
 * IMPORTANT for GEO: pages must be prerendered at build/publish time with this data already inside the HTML.
 */
export async function listArticles(page = 1, category?: string): Promise<ArticleList> {
  const all = ARTICLES.filter((a) => !category || a.category === category)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .map(({ tldr, bodyMd, faq, sources, relatedSlugs, ...summary }) => summary);
  const size = 12; // 4 rows of 3
  return { items: all.slice((page - 1) * size, page * size), page, pages: Math.max(1, Math.ceil(all.length / size)) };
}

export async function getArticle(slug: string): Promise<Article | undefined> {
  const a = ARTICLES.find((x) => x.slug === slug);
  if (!a) return undefined;
  // FAQ picked from the bank goes first, then the article's own Q&A.
  const picked = (a.faqIds ?? []).map((id) => FAQ_BANK.find((f) => f.id === id)).filter((f): f is NonNullable<typeof f> => !!f).map(({ q, a }) => ({ q, a }));
  return { ...a, faq: [...picked, ...a.faq] };
}

export async function getRelated(article: Article) {
  const wanted = article.relatedSlugs ?? [];
  const list = ARTICLES.filter((a) => a.slug !== article.slug && (wanted.includes(a.slug) || a.category === article.category));
  return list.slice(0, 3).map(({ tldr, bodyMd, faq, sources, relatedSlugs, ...s }) => s);
}

export const CATEGORIES = ["Guides", "Comparisons", "Data", "How it works"];
