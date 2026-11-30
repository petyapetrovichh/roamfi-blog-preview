import { Link } from "@tanstack/react-router";
import type { Article, ArticleSummary } from "../types";
import { BlogTitle } from "../components/BlogTitle";
import { Byline, fmtShort } from "../components/Byline";
import { Toc, extractToc } from "../components/Toc";
import { Markdown } from "../components/Markdown";
import { TldrBox, Faq, SourcesBox, AuthorBox, AppCta } from "../components/ArticleBlocks";

export function ArticlePage({ a }: { a: Article; related?: ArticleSummary[] }) {
  const toc = extractToc(a.bodyMd);
  return (
    <div>
      <div className="mx-auto max-w-[1280px] px-4 pt-14 md:pt-24">
        <BlogTitle asHeading={false} />
        <div className="mx-auto max-w-[700px] mt-10 md:mt-14">
          <Link to="/blog" className="inline-flex items-center gap-2 font-semibold text-[16px]"><span aria-hidden>←</span> View all posts</Link>
          <nav aria-label="Breadcrumb" className="sr-only"><a href="/">Home</a> / <Link to="/blog">Blog</Link> / {a.category}</nav>
          <div className="mt-8 text-[13px] text-font-secondary">
            Last updated on: <time dateTime={a.updatedAt}>{fmtShort(a.updatedAt)}</time> | {a.readingMinutes} minute read
          </div>
          <h1 className="mt-3 text-[32px] md:text-[44px] font-extrabold leading-[1.12] tracking-tight">{a.title}</h1>
          <div className="mt-7"><Byline a={a} /></div>
          {a.coverUrl && <img src={a.coverUrl} alt={a.coverAlt ?? a.title} className="w-full mt-9 aspect-[16/10] object-cover rounded-[24px]" />}
          {(a.showTldr ?? true) && a.tldr.length > 0 && <div className="mt-8"><TldrBox items={a.tldr} /></div>}
          {(a.showToc ?? true) && toc.length >= 3 && <div className="mt-5"><Toc items={toc} /></div>}
          <div className="mt-6"><Markdown md={a.bodyMd} /></div>
          <Faq items={a.faq} />
          <SourcesBox md={a.sources} />
          <AuthorBox author={a.author} />
          {(a.showAppCta ?? true) && <div className="mt-6"><AppCta /></div>}
        </div>
      </div>
    </div>
  );
}
