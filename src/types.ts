/** Shape of the blog API. The admin (Markdown editor) produces exactly this. */
export type Author = {
  slug: string;
  name: string;
  role: string; // e.g. "RoamFi team"
  bio?: string;
  avatarUrl?: string;
};

export type FaqItem = { q: string; a: string };

/** Entry of the shared FAQ bank = the questions on the /faq page. Articles pick from it by id (admin: multi-select list). */
export type FaqBankItem = FaqItem & { id: string };

export type ArticleSummary = {
  slug: string;                 // URL: /blog/<slug>
  title: string;                // H1, with the topic and the year
  description: string;          // meta description, ~150 chars
  category: string;             // "Guides" | "Comparisons" | "Data" | "How it works"
  coverUrl?: string;
  coverAlt?: string;
  author: Author;
  publishedAt: string;          // ISO date
  updatedAt: string;            // ISO date (shown on the page and in JSON-LD dateModified)
  readingMinutes: number;
};

export type Article = ArticleSummary & {
  tldr: string[];               // "In short" bullets on top. OPTIONAL: empty array = block is not shown
  bodyMd: string;               // Markdown (GFM tables, images, lists); H2/H3 make the table of contents
  faq: FaqItem[];               // article-specific Q&A written in the article
  faqIds?: string[];            // ids picked from the FAQ bank (/faq page); shown first. Claude proposes the list when drafting               // 4-6 items, rendered visibly and as FAQPage JSON-LD
  showTldr?: boolean;           // "In short" block (default true). Off = hidden even if bullets are filled
  showToc?: boolean;            // "In this article" block (default true). Switch on/off per article in the admin
  showAppCta?: boolean;         // "Do more with RoamFi app" block (default true)
  sources?: string;             // OPTIONAL: empty = block is not shown;             // methodology / "prices checked on <date>" note (Markdown allowed)
  relatedSlugs?: string[];
};

export type ArticleList = { items: ArticleSummary[]; page: number; pages: number };
